import test from 'node:test';
import assert from 'node:assert/strict';
import {RecentTrail,TRAIL_LIFETIMES,MAX_TRAIL_SEGMENTS} from '../trail.js';

function play(trail,ms,{active=true,reduced=false}={}){
  let time=trail.previous??0;trail.tick(time,active,reduced);
  while(ms>0){const delta=Math.min(100,ms);time+=delta;ms-=delta;trail.tick(time,active,reduced);}
}
test('easy footprints hold, gradually fade and expire; harder modes have no recent trail',()=>{
  for(const [mode,lifetime] of Object.entries(TRAIL_LIFETIMES)){
    const trail=new RecentTrail(mode);trail.record(0,1);play(trail,5000);assert.equal(trail.sample()[0].opacity,1);
    play(trail,(lifetime-5000)/2);assert.equal(trail.sample()[0].opacity,.25);
    play(trail,(lifetime-5000)/2);assert.deepEqual(trail.sample(),[]);
  }
  for(const mode of ['tricky','expert',undefined]){const trail=new RecentTrail(mode);trail.record(0,1);assert.deepEqual(trail.sample(),[]);}
});
test('menus and suspension preserve footprints without counting the gap on resume',()=>{
  const trail=new RecentTrail('stroll');trail.record(0,1);play(trail,9000);const before=trail.sample();
  play(trail,60000,{active:false});assert.deepEqual(trail.sample(),before);
  play(trail,1000);assert.ok(trail.sample()[0].opacity<before[0].opacity);
  const age=trail.elapsed;trail.pause();trail.tick(900000,true);assert.equal(trail.elapsed,age);
  trail.tick(900016,true);assert.equal(trail.elapsed,age+16);
});
test('backtracking refreshes and reverses a footprint instead of layering duplicates',()=>{
  const trail=new RecentTrail('tiny');trail.record(0,1);play(trail,12000);trail.record(1,2);trail.record(1,0);
  assert.deepEqual(trail.sample().map(s=>[s.from,s.to,s.opacity]),[[1,2,1],[1,0,1]]);
  trail.record(0,0);assert.equal(trail.sample().length,2);
  for(let cell=2;cell<200;cell++)trail.record(cell,cell+1);
  assert.equal(trail.sample().length,MAX_TRAIL_SEGMENTS);
  trail.reset('stroll');assert.equal(trail.elapsed,0);assert.deepEqual(trail.sample(),[]);
});
test('reduced motion fades older prints with successful steps and stays still when idle',()=>{
  const trail=new RecentTrail('stroll');trail.record(0,1,true);const initial=trail.sample();
  play(trail,60000,{reduced:true});assert.deepEqual(trail.sample(),initial);
  for(let cell=1;cell<5;cell++)trail.record(cell,cell+1,true);
  assert.ok(trail.sample()[0].opacity<1);const still=trail.sample();play(trail,60000,{reduced:true});assert.deepEqual(trail.sample(),still);
  for(let cell=5;cell<=20;cell++)trail.record(cell,cell+1,true);
  assert.ok(trail.sample().every(s=>s.from!==0));assert.equal(trail.sample().at(-1).opacity,1);
});
