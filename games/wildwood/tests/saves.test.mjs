import test from 'node:test';
import assert from 'node:assert/strict';
import {WorldSaves} from '../saves.js';
import {World,newWorld} from '../core.js';
function delayedCheckpoint(){
 let release,started;const gate=new Promise(r=>release=r),begun=new Promise(r=>started=r),auth={currentUser:()=>({uid:'first'})},written=[];
 const sdk={createGameSaves:options=>({uid:'first',epoch:1,ready:true,auth,row:{},transport:async()=>{},stage:async state=>{if(options.slotId==='world-1'){started();await gate;}written.push({slot:options.slotId,state:structuredClone(state)});return true;}}),createGameScores:()=>({checkpoint:async()=>{}})};
 const saves=new WorldSaves(sdk);saves.opened=true;return{saves,release,begun,written};
}
test('a selection change during a local write retains the captured slot and the newer selection',async()=>{
 const {saves,release,begun,written}=delayedCheckpoint(),world=new World(newWorld('First world'));world.state.inventory[8]=123;
 const other=newWorld('Second world');saves.worlds[1]=other;const pending=saves.checkpoint(world);await begun;saves.progress.activeSlot=2;release();await pending;
 assert.equal(saves.worlds[0].inventory[8],123);assert.deepEqual(saves.worlds[1],other);assert.equal(saves.progress.activeSlot,2);assert.equal(written.find(w=>w.slot==='progress').state.activeSlot,2);
});
test('an account change during a local write never adopts the previous account snapshot',async()=>{
 const {saves,release,begun,written}=delayedCheckpoint(),pending=saves.checkpoint(new World(newWorld('Private world')));await begun;saves.meta.uid='second';saves.clients[0].uid='second';saves.clients[0].epoch++;release();await assert.rejects(pending,/account changed/);assert.equal(saves.worlds[0],null);assert.equal(written.some(w=>w.slot==='progress'),false);
});
test('reset refuses a changed selection while the final score checkpoint is pending',async()=>{
 const {saves}=delayedCheckpoint();let release,started;const gate=new Promise(r=>release=r),begun=new Promise(r=>started=r),reset=[];
 saves.scores.checkpoint=async()=>{started();await gate;};saves.clients.forEach((c,i)=>c.reset=async()=>reset.push(i));
 const pending=saves.removeSelected();await begun;saves.progress.activeSlot=2;release();await assert.rejects(pending,/selected world changed/);assert.deepEqual(reset,[]);
});

function removalFixture(){
 const removed=[],changes=[],auth={currentUser:()=>({uid:'first'})};let savedBest=false;
 const sdk={createGameSaves:options=>({uid:'first',epoch:1,ready:true,auth,row:{generation:1,snapshot:{},baseline:{revision:1}},transport:async()=>{},stage:async function(state){this.row={...this.row,snapshot:structuredClone(state),generation:this.row.generation+1};return true;},reset:async function(){assert.equal(savedBest,true,'account best is acknowledged before removal');removed.push(options.slotId);this.row={generation:2,snapshot:null,baseline:{revision:2,deleted:true}};}}),createGameScores:()=>({checkpoint:async()=>{},prepareReset:async()=>{savedBest=true;}})};
 const saves=new WorldSaves(sdk,{onChange:e=>changes.push(e)});saves.opened=true;saves.worlds=Array.from({length:5},(_,i)=>newWorld('World '+i,i));return {saves,removed,changes};
}
test('confirmed inactive-world removal preserves selection, all other worlds and retained records',async()=>{
 const {saves,removed,changes}=removalFixture(),before=structuredClone(saves.worlds);saves.progress.records.built=123;
 await saves.removeSlot(saves.removalContext(3));assert.deepEqual(removed,['world-4']);assert.equal(saves.selected,0);assert.equal(saves.worlds[3],null);for(const i of [0,1,2,4])assert.deepEqual(saves.worlds[i],before[i]);assert.equal(saves.progress.records.built,123);assert.equal(changes.filter(e=>e.applied===3).length,1);
});
test('confirmation cannot remove a world changed since review or belonging to a new account',async()=>{
 for(const change of ['generation','identity','selection','conflict']){const {saves,removed}=removalFixture(),context=saves.removalContext(2);if(change==='generation')saves.clients[2].row.generation++;if(change==='identity')saves.meta.epoch++;if(change==='selection')saves.progress.activeSlot=4;if(change==='conflict')saves.clients[2].row.conflict={};await assert.rejects(saves.removeSlot(context),/changed/);assert.deepEqual(removed,[]);}
});
test('pending checkpoints are drained before removal and new checkpoints cannot race the tombstone',async()=>{
 const {saves,removed}=removalFixture();let release,started;const gate=new Promise(r=>release=r),begun=new Promise(r=>started=r);
 saves.scores.checkpoint=async()=>{started();await gate;};const write=saves.checkpoint(new World(saves.worlds[0]));await begun;const deletion=saves.removeSlot(saves.removalContext(2));await assert.rejects(saves.checkpoint(new World(saves.worlds[0])),/deletion/);await assert.rejects(saves.switchTo(1,null),/already/);assert.deepEqual(removed,[]);release();await write;await deletion;assert.deepEqual(removed,['world-3']);
});
test('an ambiguous reset retires the running copy and blocks reuse until its original acknowledgement',async()=>{
 const {saves}=removalFixture(),c=saves.clients[0];c.reset=async()=>{c.row={...c.row,snapshot:null,flight:{reset:true,operationId:'unchanged'},dirty:true};throw Error('Cloud reset is not confirmed.');};
 await assert.rejects(saves.removeSlot(saves.removalContext(0)),/not confirmed/);assert.equal(saves.worlds[0],null);assert.equal(saves.deleting(0),true);await assert.rejects(saves.checkpoint(new World(newWorld('Old world'))),/deletion/);await assert.rejects(saves.switchTo(0,null,newWorld('New world')),/deletion/);assert.equal(c.row.flight.operationId,'unchanged');
 c.row={generation:2,snapshot:null,flight:null,dirty:false,baseline:{revision:2,deleted:true}};saves.notify();assert.equal(saves.deleting(0),false);await saves.switchTo(0,null,newWorld('New world'));assert.equal(saves.worlds[0].name,'New world');
});
test('failed deletion before a tombstone keeps the world intact and permits a fresh review',async()=>{
 const {saves}=removalFixture(),before=structuredClone(saves.worlds);saves.scores.prepareReset=async()=>{throw Error('Best score is not synced.');};await assert.rejects(saves.removeSlot(saves.removalContext(2)),/not synced/);assert.deepEqual(saves.worlds,before);assert.equal(saves.busy,false);assert.equal(saves.removing,null);
});
