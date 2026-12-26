import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../core.js';
import {validState,normalizeState,canReplace} from '../contract.js';
const setup=role=>{const s=g.emptyState();g.startShift(s,role||'scout');return s;};
const move=(s,p)=>Object.assign(s.run,{x:p.x,z:p.z,cooldown:0,hurt:0});
test('expanded world offers reachable destinations, safe shelters and more than twice the previous area',()=>{
 assert.ok((g.WORLD_EDGE/144)**2>2.7);assert.equal(g.EXPEDITIONS.length,20);assert.equal(g.LANDMARKS.length,30);assert.equal(g.TRAILS.length,10);
 for(const p of [...g.EXPEDITIONS,...g.LANDMARKS,...g.SHELTERS])assert.ok(Math.abs(p.x)<g.WORLD_EDGE&&Math.abs(p.z)<g.WORLD_EDGE);
 for(const p of [...g.EXPEDITIONS,...g.LANDMARKS])assert.ok(Math.min(...g.SHELTERS.map(l=>g.distance(l,p)))<10,p.name+' has nearby cover');
 const s=setup();move(s,{x:239.99,z:-239.99});for(let i=0;i<100;i++)g.tick(s,.05,{x:1,z:-1,boost:true});assert.ok(s.run.x<=240&&s.run.z>=-240);assert.ok(validState(s));
});
test('every role can settle all new flowers and landmarks, with one-time rewards and repeatable camp healing',()=>{
 for(const role of Object.keys(g.ROLES)){const s=setup(role);for(const [i,p]of g.LANDMARKS.entries()){move(s,p);assert.ok(g.selectLandmark(s,i));assert.equal(g.landmarkGoal(s).id,p.id);const e=g.interact(s);assert.equal(e.type,'landmark',p.name);assert.equal(e.xp,25);assert.equal(s.world.landmark,-1);const before=[s.honey,s.merit,s.training.xp,s.colony.growth];s.run.cooldown=0;s.run.health=1;s.run.energy=3;assert.equal(g.interact(s).type,'rest');assert.deepEqual([s.honey,s.merit,s.training.xp,s.colony.growth],before);if(p.kind==='camp'){assert.equal(s.run.health,g.maxHealth(s));assert.equal(s.run.energy,100);}}
  for(const [i,p]of g.EXPEDITIONS.entries()){s.world.elapsed=p.bloom==='night'?120:0;move(s,p);g.selectExpedition(s,i);assert.equal(g.interact(s).type,'discover',p.id);}
  move(s,g.HIVE);assert.equal(g.interact(s).expeditions.length,g.EXPEDITIONS.length);assert.equal(g.readyTrails(s).length,g.TRAILS.length);s.run.cooldown=0;const e=g.interact(s);assert.equal(e.type,'trail_return');assert.equal(e.trails.length,g.TRAILS.length);assert.equal(e.xp,60*g.TRAILS.length);assert.equal(s.world.trails.length,g.TRAILS.length);const before=structuredClone(s);s.run.cooldown=0;assert.notEqual(g.interact(s).type,'trail_return');assert.equal(s.honey,before.honey);assert.equal(s.training.xp,before.training.xp);assert.ok(validState(s));assert.deepEqual(normalizeState(before),before);
 }
});
test('trail rewards require all landmarks and returned flowers; choosing another route clears the old route',()=>{
 const s=setup();s.world.visited=[0,1,2];s.world.found=[3];assert.deepEqual(g.readyTrails(s),[]);assert.deepEqual(g.trailProgress(s,0),{done:3,total:4});g.selectLandmark(s,0);g.selectExpedition(s,3);assert.equal(s.world.landmark,-1);g.selectLandmark(s,2);assert.equal(s.world.selected,-1);move(s,g.HIVE);g.interact(s);assert.deepEqual(g.readyTrails(s),[0]);s.run.cooldown=0;assert.equal(g.interact(s).trails[0],'orchard');assert.equal(g.selectLandmark(s,NaN),false);assert.equal(g.selectLandmark(s,g.LANDMARKS.length),false);assert.ok(validState(s));
});
test('v5 migration preserves exact original progress and active attacks without granting new rewards',()=>{
 const s=setup('fighter');s.version=5;delete s.colonies;delete s.life;for(const k of ['visited','trails','landmark'])delete s.world[k];s.run.threats.wasps.length=6;s.run.threats.birds.length=4;s.world.found=[0,1,2];s.world.returned=[0];s.world.selected=2;s.world.elapsed=432;s.training.xp=450;s.training.skills.burst=2;s.run.ability={cooldown:17,remaining:3,shield:true};Object.assign(s.run.threats.wasps[4],{phase:'warn',timer:.43});s.run.x=72;s.run.z=-70;s.honey=200;s.merit=700;s.colony.growth=18;const old=structuredClone(s);assert.ok(validState(s));const next=normalizeState(s);assert.deepEqual(s,old);assert.equal(next.version,9);assert.equal(next.honey,200);assert.equal(next.merit,700);assert.equal(next.colony.growth,18);assert.deepEqual(next.training,s.training);assert.deepEqual(next.run.ability,s.run.ability);assert.deepEqual(next.run.threats.wasps.slice(0,6),s.run.threats.wasps);assert.deepEqual(next.run.threats.birds.slice(0,4),s.run.threats.birds);assert.deepEqual(next.world,{...s.world,visited:[],trails:[],landmark:-1});assert.deepEqual(normalizeState(next),next);assert.equal(canReplace(next,s),false);assert.ok(validState(next));
 const impossible=structuredClone(s);impossible.run.x=73;assert.equal(validState(impossible),false,'legacy bounds remain fixed');impossible.run.x=72;impossible.world.found.push(3);assert.equal(validState(impossible),false,'legacy IDs remain fixed');
});
test('strict exploration schema rejects duplicate, unearned, private and out-of-range data',()=>{
 for(const corrupt of [s=>s.world.visited=[0,0],s=>s.world.visited=[g.LANDMARKS.length],s=>s.world.trails=[0],s=>s.world.landmark=g.LANDMARKS.length,s=>s.world.landmark=.5,s=>{s.world.landmark=0;s.world.selected=0;},s=>s.world.note='private',s=>s.world.found=[g.EXPEDITIONS.length],s=>s.run.x=240.01,s=>s.run.threats.hidden=g.SHELTERS.length]){const s=setup();corrupt(s);assert.equal(validState(s),false);assert.equal(normalizeState(s),null);}
});

test('landmarks never block a defensive wing burst',()=>{const s=setup('fighter');move(s,g.LANDMARKS[0]);Object.assign(s.run.threats.wasps[6],{x:s.run.x+1,z:s.run.z,hp:2,phase:'chase',timer:2});assert.equal(g.interact(s).type,'burst');assert.equal(s.run.threats.wasps[6].hp,1);assert.deepEqual(s.world.visited,[]);});
