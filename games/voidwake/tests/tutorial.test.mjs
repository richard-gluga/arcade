import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,command,tick,courseReason,abilityReason,load} from '../core.js';
import {guided,unlocked} from '../tutorial.js';
import {emptyState,validState,normalize,canReplace} from '../progress.js';
import {applyPreset} from '../bridge.js';
const run=()=>newRun(321,'expedition',{tutorial:true});
const advance=(s,n,emit=()=>{})=>{for(let i=0;i<n*20;i++)tick(s,.05,emit);};
const until=(s,p,emit=()=>{})=>{for(let i=0;i<2400&&!p();i++)tick(s,.05,emit);assert(p(),'guided stage progresses');assert(validState({...emptyState(),run:s}));};
function reachContact(s,emit=()=>{}){
 assert(command(s,'course',3,emit));until(s,()=>s.tutorial.step===1,emit);
 assert(command(s,'drone',{task:'salvage',target:0},emit));until(s,()=>s.tutorial.step===2,emit);
 assert(command(s,'dispatch',{room:'workshop'},emit));until(s,()=>s.tutorial.step===3,emit);
 const cells=load(s);assert(command(s,'redirect',['weapons','lab'],emit));assert.equal(load(s),cells);
 assert(command(s,'research','alloy',emit));until(s,()=>s.tutorial.step===5,emit);
 assert(command(s,'construct',{id:'alloy',room:'workshop'},emit));until(s,()=>s.tutorial.step===6,emit);
 assert(command(s,'ability','pulse',emit));assert.equal(s.tutorial.step,6);assert.equal(s.encounter,null);until(s,()=>s.tutorial.step===7,emit);
}
test('guided voyage teaches real orders and unlocks the full game after combat',()=>{
 const s=run(),steps=[],emit=(type,data)=>{if(type==='tutorial-step')steps.push(data.step);};
 reachContact(s,emit);assert.equal(s.tech[0],'alloy');assert.equal(s.deck.installed[0].room,'workshop');assert(s.nodes[3].searched);assert.equal(s.deck.contact,6);
 assert(command(s,'encounter','fight',emit));until(s,()=>s.deck.projectiles.length>0,emit);const p=s.deck.projectiles[0];assert.equal(p.total,8);assert(command(s,'drone',{task:'intercept',target:p.id},emit));until(s,()=>!s.deck.projectiles.some(x=>x.id===p.id),emit);
 until(s,()=>s.tutorial.step===8,emit);assert.equal(s.victories,1);assert(s.hull>180);assert(!guided(s));assert(unlocked(s,'advanced'));assert.deepEqual(steps,[1,2,3,4,5,6,7,8]);assert.equal(s.director.clock,30);assert(command(s,'tutorial','finish'));assert.equal(s.tutorial,null);
});
test('novices can think indefinitely without surprise attacks, spreading fire or contact deadlines',()=>{
 const s=run();advance(s,200);assert.equal(s.director.count,0);assert.equal(s.tutorial.step,0);
 command(s,'course',3);until(s,()=>s.tutorial.step===1);advance(s,200);assert.equal(s.hull,180);assert.equal(s.deck.site.heat,0);assert.equal(s.encounter,null);
 command(s,'investigate');until(s,()=>s.tutorial.step===2);advance(s,200);assert.equal(s.deck.hazards.length,1);assert.equal(s.hull,180);assert.equal(s.oxygen,100);
 const other=run();reachContact(other);advance(other,100);assert.equal(other.encounter.phase,'decision');assert.equal(other.deck.contact,6);command(other,'encounter','flee');until(other,()=>other.tutorial.step===8);assert.equal(other.victories,0);
});
test('locked tools cannot bypass lessons; skip preserves the exact campaign and opens every tool',()=>{
 const s=run();assert(courseReason(s,2));assert(!command(s,'course',2));assert(!command(s,'power',['support',-1]));assert(!command(s,'research','alloy'));assert(!command(s,'ability','pulse'));assert(abilityReason(s,'pulse'));assert(!applyPreset(s,'battle'));assert(!command(s,'tutorial','finish'));
 const before=structuredClone(s);assert(command(s,'tutorial','skip'));assert.equal(s.tutorial,null);before.tutorial=null;before.director.clock=30;assert.deepEqual(s,before);assert(command(s,'research','alloy'));assert(command(s,'course',2));assert(unlocked(s,'crew'));assert(!command(s,'tutorial','skip'));
 assert.equal(newRun(1).tutorial,null);assert.equal(newRun(1,'explorer',{tutorial:false}).tutorial,null);
});
test('each guided stage resumes deterministically and v4 ships migrate fully unlocked',()=>{
 const s=run();reachContact(s);const snapshot={...emptyState(),run:s};assert(validState(snapshot));const copy=normalize(snapshot).run;command(s,'encounter','fight');command(copy,'encounter','fight');advance(s,5);advance(copy,5);assert.deepEqual(s,copy);
 for(let step=0;step<=8;step++){const state={...emptyState(),run:run()};state.run.tutorial.step=step;assert.deepEqual(normalize(state),state);}
 const old={...emptyState(),version:4,run:newRun(912)};delete old.run.tutorial;delete old.run.captain;assert(validState(old));const migrated=normalize(old);assert.equal(migrated.version,6);assert.equal(migrated.run.tutorial,null);const fields=structuredClone(migrated.run);delete fields.tutorial;delete fields.captain;assert.deepEqual(fields,old.run);assert(!canReplace(migrated,old));assert(canReplace(old,migrated));
 for(const tutorial of [{step:-1},{step:9},{step:1.5},{step:'1'},{step:0,secret:'invalid'},{enabled:true}])assert(!validState({...emptyState(),run:{...run(),tutorial}}));
});

test('every captain can complete the full guided voyage with their starting module intact',()=>{
 for(const [captain,module]of [['voss','missiles'],['vale','drive'],['kade','drones']]){const s=newRun(321,'expedition',{tutorial:true,captain});reachContact(s);assert(s.tech.includes(module));assert(s.tech.includes('alloy'));assert(command(s,'encounter','fight'));until(s,()=>s.tutorial.step===8);assert.equal(s.captain.id,captain);assert.equal(s.captain.cooldown,0);assert(command(s,'tutorial','finish'));assert(validState({...emptyState(),run:s}));}
});
