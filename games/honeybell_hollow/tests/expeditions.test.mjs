import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../core.js';
import {validState,normalizeState,canReplace} from '../contract.js';
const setup=(role='scout')=>{const s=g.emptyState();g.startShift(s,role);return s;};
const move=(s,p)=>Object.assign(s.run,{x:p.x,z:p.z,cooldown:0,hurt:0});
const quiet=s=>{s.run.enemies.forEach(e=>Object.assign(e,{hp:0,rest:25}));s.run.threats.wasps.forEach(w=>Object.assign(w,{hp:0,phase:'rest',timer:25}));s.run.threats.birds.forEach(b=>b.timer=30);s.run.threats.toddler.timer=30;};
test('all roles can discover distant flowers and settle their colony reward exactly once',()=>{
 for(const role of Object.keys(g.ROLES)){
  const s=setup(role);let honey=0,growth=0;
  for(let i=0;i<3;i++){
   s.world.elapsed=i===2?120:0;assert.ok(g.selectExpedition(s,i));assert.equal(g.selectExpedition(s,i),false);
   move(s,g.EXPEDITIONS[i]);assert.equal(g.interact(s).type,'discover');assert.equal(s.honey,honey,'map must be returned');assert.ok(g.expeditionGoal(s).name.includes('home'));s.run.cooldown=0;assert.notEqual(g.interact(s)?.type,'discover');
   // Role changes preserve discovered samples and world time.
   const time=s.world.elapsed;g.startShift(s,role);assert.equal(s.world.elapsed,time);move(s,g.HIVE);const e=g.interact(s);assert.equal(e.type,'expedition_return');honey+=g.EXPEDITIONS[i].honey;growth+=g.EXPEDITIONS[i].growth;assert.equal(s.honey,honey);assert.equal(s.colony.growth,growth);assert.equal(s.world.selected,-1);
   s.run.cooldown=0;assert.notEqual(g.interact(s)?.type,'expedition_return');assert.equal(s.honey,honey);assert.equal(g.selectExpedition(s,i),false);assert.ok(validState(s));
  }
  assert.equal(s.colony.quests,3);assert.equal(s.merit,525);assert.equal(s.jobs,0);
 }
});
test('day flowers and night flowers have distinct opening windows and resumable world time',()=>{
 const s=setup();quiet(s);move(s,g.EXPEDITIONS[2]);assert.equal(g.prompt(s).kind,'closed');g.interact(s);assert.deepEqual(s.world.found,[]);
 s.world.elapsed=109.98;const events=g.tick(s,.05);assert.equal(g.environment(s).night,true);assert.equal(events.filter(e=>e.type==='daylight').length,1);assert.equal(g.tick(s,.05).filter(e=>e.type==='daylight').length,0);s.run.cooldown=0;assert.equal(g.interact(s).type,'discover');
 move(s,g.EXPEDITIONS[0]);assert.equal(g.prompt(s).kind,'closed');s.world.elapsed=210;assert.equal(g.environment(s).night,false);assert.equal(g.prompt(s).kind,'discover');const saved=structuredClone(s);assert.deepEqual(normalizeState(JSON.parse(JSON.stringify(s))),saved);s.run.phase='complete';const t=s.world.elapsed;g.tick(s,1);assert.equal(s.world.elapsed,t);g.nextShift(s);g.tick(s,1);assert.equal(s.world.elapsed,t);
});
test('rain slows flight, distant cold wings tire sooner, and cover restores energy',()=>{
 const flight=(time,p)=>{const s=setup('worker');quiet(s);s.world.elapsed=time;move(s,p);s.run.energy=50;const x=s.run.x;g.tick(s,.05,{x:1});return {s,flight:s.run.x-x};};
 const sunny=flight(0,{x:37,z:5}),rain=flight(140,{x:37,z:5});assert.ok(rain.flight<sunny.flight*.85);assert.ok(rain.s.run.energy<sunny.s.run.energy);
 const near=flight(120,{x:0,z:20}),far=flight(120,{x:60,z:-60});assert.equal(g.rangeInfo(far.s).tier,3);assert.ok(far.s.run.energy<near.s.run.energy);
 const s=far.s;move(s,g.SHELTERS.at(-1));s.world.elapsed=280;s.run.energy=5;g.toggleHide(s);g.tick(s,.05);assert.ok(s.run.energy>5);assert.equal(g.hidden(s),true);
 const breeze=flight(50,{x:37,z:5});assert.ok(breeze.s.run.z<5,'wind drifts sideways');
 const nectar=setup('worker');quiet(nectar);nectar.run.flowers[0]=10;g.tick(nectar,.05);const day=nectar.run.flowers[0];nectar.run.flowers[0]=10;nectar.world.elapsed=120;g.tick(nectar,.05);assert.ok(nectar.run.flowers[0]>day,'night nectar refills slowly');
});
test('weather transitions warn once, clamp long frames, and do not run in completed shifts',()=>{
 const s=setup();s.world.elapsed=134.98;const events=g.tick(s,3);assert.ok(s.world.elapsed<=135.031);assert.equal(events.filter(e=>e.type==='weather').length,1);assert.equal(g.environment(s).weather.id,'rain');assert.equal(g.tick(s,.05).filter(e=>e.type==='weather').length,0);assert.ok(validState(s));
});
test('the wilds add predators and stronger pursuit; birds stop starting hunts at night',()=>{
 const s=setup();assert.equal(s.run.threats.wasps.length,23);assert.equal(s.run.threats.birds.length,18);move(s,{x:47,z:-55});assert.equal(g.rangeInfo(s).tier,3);const w=s.run.threats.wasps[4];Object.assign(w,{x:48,z:-55,phase:'chase',timer:3});g.tick(s,.05);assert.ok(w.timer<.95,'outer wasps telegraph faster');
 const night=setup();quiet(night);move(night,{x:19,z:7});night.world.elapsed=120;const b=night.run.threats.birds[0];b.timer=0;g.tick(night,.05);assert.equal(b.phase,'perch');night.world.elapsed=0;g.tick(night,.05);assert.equal(b.phase,'watch');
});
test('v3 migration preserves active encounters and earns no discoveries; malformed world data is rejected',()=>{
 const s=setup();s.version=3;delete s.colonies;delete s.life;delete s.training;delete s.run.ability;delete s.world;s.run.threats.wasps.length=2;s.run.threats.birds.length=2;Object.assign(s.run.threats.wasps[0],{phase:'warn',timer:.7});s.honey=81;s.colony.growth=18;const legacy=structuredClone(s);assert.ok(validState(s));const next=normalizeState(s);assert.equal(next.version,9);assert.deepEqual(s,legacy);assert.deepEqual(next.run.threats.wasps[0],s.run.threats.wasps[0]);assert.equal(next.honey,81);assert.equal(next.colony.growth,18);assert.deepEqual(next.world.found,[]);assert.equal(canReplace(next,s),false);assert.ok(validState(next));
 for(const change of [s=>s.world.elapsed=Infinity,s=>s.world.found=[0,0],s=>s.world.returned=[2],s=>s.world.found=[g.EXPEDITIONS.length],s=>s.world.selected=.5,s=>s.world.uid='private',s=>s.run.x=241]){const bad=structuredClone(next);change(bad);assert.equal(validState(bad),false);}
});

test('sleeping flowers do not prevent a nearby defensive wing burst',()=>{const s=setup('fighter');quiet(s);move(s,g.EXPEDITIONS[2]);assert.equal(g.prompt(s).kind,'closed');Object.assign(s.run.threats.wasps[4],{x:s.run.x,z:s.run.z,hp:2,phase:'chase',timer:3});assert.equal(g.interact(s).type,'burst');assert.equal(s.run.threats.wasps[4].hp,1);assert.deepEqual(s.world.found,[]);});
