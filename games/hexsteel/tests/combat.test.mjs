import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../engine.js';
import {UNITS} from '../data.js';
import {createCombat,combatFrame,combatCues,weaponFor} from '../combat.js';
function exchange({indirect=false,lethal=false}={}){const s=E.newBattle({map:'rift',fog:false});s.units=[];const a=E.spawn(s,indirect?'mortar':'guardian',0,4,4),b=E.spawn(s,'guardian',1,indirect?6:5,4);if(lethal)b.hp=10;const result=E.attack(s,a.id,b.id);assert(result.ok);return {s,result};}
test('health and return fire follow impacts without changing the settled battle',()=>{
 const {s,result}=exchange(),before=E.copy(s),seq=createCombat(result),hit=seq.strikes[0].impact,back=seq.strikes[1].impact;
 assert(result.counter>0);assert.deepEqual(combatFrame(seq,hit-1).units.map(u=>u.hp),[100,100]);
 const mid=combatFrame(seq,hit+140);assert(mid.units[1].hp<100&&mid.units[1].hp>result.b.hp);assert.equal(mid.units[0].hp,100);
 assert.equal(combatFrame(seq,back-1).units[0].hp,100);assert.deepEqual(combatFrame(seq,seq.duration).units.map(u=>u.hp),[result.a.hp,result.b.hp]);
 assert.equal(combatFrame(seq,seq.duration).done,true);assert.deepEqual(s,before);
});
test('indirect and lethal hits never invent counterattacks; destruction finishes after impact',()=>{
 for(const options of [{indirect:true},{lethal:true}]){const {result}=exchange(options),seq=createCombat(result);assert.equal(seq.strikes.length,1);assert.equal(seq.strikes[0].destroyed,!!options.lethal);assert.equal(combatFrame(seq,0).units[1].vanish,0);if(options.lethal){const f=combatFrame(seq,seq.duration);assert.equal(f.units[1].hp,0);assert.equal(f.units[1].vanish,1);assert.equal(f.units[1].destroyed,true);}}
});
test('a lethal counterattack destroys the initiating unit only after return fire',()=>{
 const s=E.newBattle({map:'rift',fog:false});s.units=[];
 const a=E.spawn(s,'adept',0,4,4),b=E.spawn(s,'guardian',1,5,4);a.hp=10;
 const result=E.attack(s,a.id,b.id),seq=createCombat(result);
 assert.equal(s.winner,1);assert.equal(seq.strikes.length,2);assert.equal(seq.strikes[1].destroyed,true);
 assert.equal(combatFrame(seq,seq.strikes[1].impact-1).units[0].hp,10);
 const final=combatFrame(seq,seq.duration);assert.equal(final.units[0].destroyed,true);assert.equal(final.units[1].destroyed,false);
});
test('cue intervals deliver each cue once across pauses, stalls and resumed frames',()=>{
 const seq=createCombat(exchange({lethal:true}).result),seen=[];let previous=-1;
 for(const time of [0,180,180,500,800,800,1200,seq.duration]){seen.push(...combatCues(seq,previous,time));previous=time;}
 assert.deepEqual(seen,seq.events);assert.equal(seen.filter(e=>e.kind==='destroy').length,1);
 assert.deepEqual(combatCues(seq,seq.duration,seq.duration+1000),[]);
});
test('reduced motion shortens the same outcome and preserves strike/counter ordering',()=>{
 const result=exchange().result,normal=createCombat(result),reduced=createCombat(result,true);
 assert(reduced.duration<normal.duration);assert(reduced.strikes[1].start>reduced.strikes[0].impact);
 assert.deepEqual(combatFrame(normal,normal.duration).units.map(u=>u.hp),combatFrame(reduced,reduced.duration).units.map(u=>u.hp));
});
test('every armed roster class has a named faction weapon; transport targets need no attack',()=>{
 const kinds=new Set();for(const [type,d]of Object.entries(UNITS))if(Object.keys(d.damage).length){const a=weaponFor({type,team:0}),b=weaponFor({type,team:1});assert.notEqual(a.label,'Return fire');assert.notEqual(b.label,'Return fire');assert.notEqual(a.label,b.label);kinds.add(a.kind);kinds.add(b.kind);}
 assert(kinds.size>=9);assert.equal(weaponFor({type:'frigate',team:1},{type:'submarine'}).kind,'torpedo');
});
