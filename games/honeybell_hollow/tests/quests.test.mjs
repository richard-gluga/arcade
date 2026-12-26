import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../core.js';
import {validState,normalizeState,canReplace} from '../contract.js';
const move=(s,p)=>Object.assign(s.run,{x:p.x,z:p.z,cooldown:0,hurt:0});
const quiet=s=>s.run.enemies.forEach(e=>Object.assign(e,{x:23,z:23}));
test('each role gets varied authored requests with deterministic resumable progress',()=>{
 const seen=new Set();for(const role of Object.keys(g.ROLES))for(let day=1;day<=3;day++){
  const s=g.emptyState();s.day=day;g.startShift(s,role);quiet(s);
  for(const request of s.run.requests){seen.add(request.id);const q=g.QUESTS[request.id];assert.ok(!q.role||q.role===role);
   const r=s.run;if(q.kind==='harvest')r.harvest[q.patch]=q.goal;if(q.kind==='variety')r.harvest=[1,1,1,0,0];if(q.kind==='survey')r.surveyed=[...q.patches];if(q.kind==='protect')r.repelled=q.goal;if(q.kind==='guard')r.guarded=q.goal;if(q.kind==='help')r.helped=Array.from({length:q.goal},(_,i)=>i);if(q.kind==='clear')r.cleared=Array.from({length:q.goal},(_,i)=>i);
   assert.equal(g.questProgress(s,request.id),q.goal);
  }
  assert.equal(g.readyRequests(s).length,3);assert.ok(validState(s));assert.deepEqual(normalizeState(s),s);
  move(s,g.HIVE);const event=g.interact(s);assert.ok(['quest','complete'].includes(event.type));assert.equal(event.quests.length,3);assert.equal(s.colony.quests,3);
  const before={honey:s.honey,merit:s.merit,growth:s.colony.growth};s.run.cooldown=0;g.interact(s);assert.deepEqual({honey:s.honey,merit:s.merit,growth:s.colony.growth},before,'no duplicate settlement');assert.ok(validState(s));
 }
 assert.equal(seen.size,15);
});
test('helping and untangling are playable for every bee, credited once, and grow a visible colony milestone',()=>{
 for(const role of Object.keys(g.ROLES)){
  const s=g.emptyState();g.startShift(s,role);quiet(s);move(s,g.FRIENDS[0]);assert.equal(g.interact(s).type,'help');assert.equal(s.run.helped.length,1);s.run.cooldown=0;assert.notEqual(g.interact(s)?.type,'help');
  move(s,g.WEBS[0]);assert.equal(g.dangerAt(s).kind,'web');assert.equal(g.interact(s).type,'clear');assert.equal(g.dangerAt(s),null);assert.equal(s.run.cleared.length,1);
  move(s,g.HIVE);const event=g.interact(s);assert.equal(event.type,'quest');assert.equal(s.colony.growth,4);assert.deepEqual(event.milestones,['The cozy nursery']);assert.equal(g.colonyInfo(s).bees,8);assert.equal(s.jobs,0);assert.ok(validState(s));
 }
});
test('rain warns first, hurts outside the hive, and rescues without erasing quest progress',()=>{
 const s=g.emptyState();g.startShift(s,'scout');quiet(s);s.run.helped=[0];move(s,g.CLOUDS[0]);assert.equal(g.dangerAt(s).kind,'warning');g.tick(s,.05);assert.equal(s.run.health,3);
 s.run.elapsed=3.1;assert.equal(g.dangerAt(s).kind,'rain');g.tick(s,.05);assert.equal(s.run.health,2);g.tick(s,.05);assert.equal(s.run.health,2,'hurt grace period');s.run.hurt=0;s.run.health=1;const events=g.tick(s,.05);assert.ok(events.some(e=>e.type==='rescue'));assert.deepEqual(s.run.helped,[0]);assert.equal(s.run.health,3);assert.ok(g.distance(s.run,g.HIVE)<4);assert.ok(validState(s));
});
test('webs slow flight until cleared, dash resists gusts, and non-fighters can defend themselves',()=>{
 const s=g.emptyState();g.startShift(s,'worker');quiet(s);move(s,g.WEBS[0]);const x=s.run.x;g.tick(s,.05,{x:1});const slow=s.run.x-x;move(s,g.WEBS[0]);g.interact(s);const cx=s.run.x;g.tick(s,.05,{x:1});assert.ok(s.run.x-cx>slow*2);
 move(s,g.WIND);s.run.elapsed=0;g.tick(s,.05);const wind=s.run.x-g.WIND.x;move(s,g.WIND);g.tick(s,.05,{z:1,boost:true});assert.ok(s.run.x-g.WIND.x<wind);
 move(s,{x:18,z:17});Object.assign(s.run.enemies[0],{x:18,z:18});assert.equal(g.interact(s).hit,1);s.run.cooldown=0;assert.equal(g.interact(s).kills,1);assert.ok(validState(s));
});
test('legacy saves migrate without rewards or losing the active shift; v3 cannot be replaced by v1',()=>{
 const old=g.emptyState();g.startShift(old,'scout');old.version=1;delete old.colonies;delete old.life;delete old.training;delete old.run.ability;delete old.world;delete old.colony;for(const k of ['harvest','helped','cleared','guarded','requests','threats'])delete old.run[k];Object.assign(old,{jobs:5,honey:123,merit:456});old.run.surveyed=[1,4];
 assert.ok(validState(old));const migrated=normalizeState(old);assert.equal(migrated.version,9);assert.equal(migrated.colony.growth,10);assert.equal(migrated.honey,123);assert.equal(migrated.merit,456);assert.deepEqual(migrated.run.surveyed,[1,4]);assert.equal(old.version,1);assert.ok(validState(migrated));assert.deepEqual(normalizeState(migrated),migrated);assert.equal(canReplace(migrated,old),false);assert.equal(canReplace(old,migrated),true);
});
test('quest and colony save bounds reject duplicate IDs, foreign-role requests and malformed progress',()=>{
 const s=g.emptyState();g.startShift(s,'worker');const corrupt=[v=>v.colony.growth=-1,v=>v.colony.quests=1e9,v=>v.run.helped=[0,0],v=>v.run.cleared=[3],v=>v.run.harvest[0]=NaN,v=>v.run.requests[1].id=v.run.requests[0].id,v=>v.run.requests[0].id='meadow_atlas',v=>v.run.requests[0].claimed=1,v=>v.run.requests.push({id:'help_three',claimed:false})];for(const change of corrupt){const bad=structuredClone(s);change(bad);assert.equal(validState(bad),false);assert.equal(normalizeState(bad),null);}
});
