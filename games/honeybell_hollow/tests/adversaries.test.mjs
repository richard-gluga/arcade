import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../core.js';
import * as a from '../adversaries.js';
import {validState,normalizeState,canReplace} from '../contract.js';
function setup(role='worker'){const s=g.emptyState();g.startShift(s,role);Object.assign(s.run,{x:19,z:7});s.run.enemies.forEach(e=>Object.assign(e,{x:-23,z:23,hp:0,rest:25}));s.run.threats.wasps.forEach(w=>Object.assign(w,{hp:0,phase:'rest',timer:25}));s.run.threats.birds.forEach(b=>b.timer=30);s.run.threats.toddler.timer=30;return s;}
const advance=(s,seconds,input={})=>{const events=[];for(let i=0;i<Math.ceil(seconds/.05);i++)events.push(...g.tick(s,.05,input));return events;};
test('wasps telegraph a fixed lunge, can be dodged, and settle one shoo reward',()=>{
 const s=setup('fighter'),r=s.run,w=r.threats.wasps[0];Object.assign(w,{x:19,z:4,hp:2,phase:'chase',timer:4});g.tick(s,.05);assert.equal(w.phase,'warn');const locked={x:w.tx,z:w.tz};r.x-=5;const events=advance(s,1.6);assert.deepEqual({x:w.tx,z:w.tz},locked);assert.equal(r.health,3);assert.equal(events.filter(e=>e.type==='evade'&&e.threat==='wasp').length,1);
 Object.assign(r,{x:19,z:7,cooldown:0});Object.assign(w,{x:19,z:7});assert.equal(g.interact(s).hit,1);r.cooldown=0;assert.equal(g.interact(s).wasps,1);assert.equal(r.repelled,1);assert.equal(s.merit,25);r.cooldown=0;assert.equal(g.interact(s).kills,0);assert.equal(s.merit,25);assert.ok(validState(s));
});
test('birds lose a hidden bee; movement leaves cover and danger can resume',()=>{
 const s=setup(),r=s.run,b=r.threats.birds[0];Object.assign(r,{x:16,z:2});Object.assign(b,{phase:'watch',timer:2,tx:r.x,tz:r.z});assert.equal(g.dangerAt(s).kind,'bird');assert.equal(g.interact(s).type,'hide');assert.equal(a.hidden(s),true);const events=g.tick(s,.05);assert.equal(b.phase,'recover');assert.equal(events.filter(e=>e.type==='evade'&&e.threat==='bird').length,1);assert.equal(r.health,3);assert.equal(g.dangerAt(s).kind,'shelter');g.tick(s,.05,{x:1});assert.equal(a.hidden(s),false);Object.assign(b,{phase:'perch',timer:0});g.tick(s,.05);assert.equal(b.phase,'watch');assert.ok(validState(s));
});
test('an exposed bee gets a warning before a bird dive, with one hit per pass',()=>{
 const s=setup(),r=s.run,b=r.threats.birds[0];Object.assign(b,{phase:'perch',timer:0});const events=g.tick(s,.05);assert.equal(b.phase,'watch');assert.ok(events.some(e=>e.type==='bird_warning'));advance(s,2.8);assert.equal(r.health,3);advance(s,1.1);assert.equal(r.health,2);assert.equal(b.phase,'recover');advance(s,1);assert.equal(r.health,2);assert.ok(validState(s));
});
test('legacy toddler encounters stay inert after restore in every phase, by day and night',()=>{
 for(const phase of ['wander','stalk','warn','strike','recover'])for(const kind of ['stomp','swat'])for(const elapsed of [0,120]){
  const original=setup();original.world.elapsed=elapsed;Object.assign(original.run.threats.toddler,{phase,kind,timer:.01,x:19,z:7,tx:19,tz:7});original.honey=123;original.colony.growth=18;original.training.xp=150;
  const s=normalizeState(JSON.parse(JSON.stringify(original))),legacy=structuredClone(s.run.threats.toddler);assert.deepEqual(s,original);assert.equal(g.dangerAt(s),null);
  const events=advance(s,5);assert.equal(s.run.health,3);assert.deepEqual(s.run.threats.toddler,legacy);assert.equal(s.honey,123);assert.equal(s.colony.growth,18);assert.equal(s.training.xp,150);assert.equal(g.dangerAt(s),null);
  assert.ok(!events.some(e=>/toddler|stomp|swat/.test(e.type)||e.threat==='toddler'));assert.ok(validState(s));assert.deepEqual(normalizeState(JSON.parse(JSON.stringify(s))),s);
 }
});
test('a bird rescue returns the bee home and retains completed quests',()=>{
 const s=setup(),r=s.run;r.helped=[0];r.health=1;Object.assign(r.threats.birds[0],{phase:'dive',timer:.01,tx:r.x,tz:r.z});
 const events=advance(s,.15);assert.ok(events.some(e=>e.type==='rescue'));assert.ok(g.distance(r,g.HIVE)<4);assert.equal(r.threats.hidden,-1);assert.deepEqual(r.helped,[0]);assert.ok(validState(s));
});
test('the hive protects against every adversary, including already locked attacks',()=>{
 const s=setup(),r=s.run;Object.assign(r,g.HIVE);Object.assign(r.threats.wasps[0],{...g.HIVE,hp:2,phase:'lunge',timer:.05,tx:r.x,tz:r.z});Object.assign(r.threats.birds[0],{phase:'dive',timer:.05,tx:r.x,tz:r.z});advance(s,.15);assert.equal(r.health,3);assert.equal(g.dangerAt(s),null);assert.ok(validState(s));
});
test('v2 saves upgrade once and paused encounter snapshots stay exact through JSON',()=>{
 const old=setup();old.version=2;delete old.colonies;delete old.life;delete old.training;delete old.run.ability;delete old.world;delete old.run.threats;old.colony.growth=18;old.honey=123;assert.ok(validState(old));const next=normalizeState(old);assert.equal(next.version,9);assert.equal(next.honey,123);assert.equal(next.colony.growth,18);assert.equal(next.run.threats.wasps.length,23);assert.equal(canReplace(next,old),false);assert.deepEqual(normalizeState(next),next);
 Object.assign(next.run.threats.toddler,{phase:'warn',kind:'swat',timer:1.234,tx:19,tz:7});assert.deepEqual(normalizeState(JSON.parse(JSON.stringify(next))),next);assert.ok(validState(next));
});
test('adversary schemas reject malformed IDs, phases, timers and positions',()=>{
 const s=setup();for(const change of [t=>t.hidden=g.SHELTERS.length,t=>t.hidden=.5,t=>t.wasps[0].x=NaN,t=>t.wasps[0].timer=31,t=>t.birds[0].phase='attack_forever',t=>t.birds.push(t.birds[0]),t=>t.toddler.kind='anything',t=>t.toddler.tx=999,t=>t.toddler.step=-1,t=>t.toddler.uid='private']){const bad=structuredClone(s);change(bad.run.threats);assert.equal(validState(bad),false);assert.equal(normalizeState(bad),null);}
});
