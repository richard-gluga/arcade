import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,step,roadAt,LENGTH,MAX_SPEED,PLAYER_Z} from '../core.js';
import {validState,emptyState,mergeRecords,recordsFromState} from '../progress.js';
const state=run=>({...emptyState(),run});
test('a clean sprint crosses two checkpoints and finishes once with a valid resumable snapshot',()=>{
 const r=newRun();r.traffic.forEach(c=>c.z+=1000000);const events=[];
 for(let i=0;i<10000&&r.status==='racing';i++){const pace=r.speed/MAX_SPEED;events.push(...step(r,{throttle:true,boost:true,steer:roadAt(r.distance+PLAYER_Z).curve*pace*pace*.65/(1.1+pace*1.05)-r.x*2},1/60));assert(validState(state(r)));}
 assert.equal(r.status,'won');assert.equal(r.distance,LENGTH);assert.equal(events.filter(x=>x==='checkpoint').length,2);assert.equal(events.filter(x=>x==='finish').length,1);assert.deepEqual(step(r,{throttle:true},.05),[]);assert(r.time>0);
});
test('clock expires, Free Drive has no countdown, braking and off-road travel cost speed',()=>{
 const r=newRun();for(let i=0;i<700;i++)step(r,{},.05);assert.equal(r.status,'lost');assert(validState(state(r)));
 const free=newRun('cruise');for(let i=0;i<700;i++)step(free,{},.05);assert.equal(free.status,'racing');assert.equal(free.time,32);
 free.speed=9000;step(free,{brake:true},.05);assert(free.speed<9000);free.x=1.7;const before=free.speed;step(free,{throttle:true},.05);assert(free.speed<before);
 free.speed=0;step(free,{},.05);assert.equal(free.speed,0,'The shoulder must never accelerate a stopped car');
});
test('collision slows the car once, and overtaking does not award points repeatedly',()=>{
 const r=newRun();r.speed=9000;r.traffic.forEach(c=>c.z+=1000000);r.traffic[0]={z:PLAYER_Z+100,x:0,speed:3600,color:0,passed:false};
 assert(step(r,{throttle:true},.05).includes('crash'));assert(r.speed<5000);assert.equal(r.passed,1);const passed=r.passed;step(r,{throttle:true},.05);assert.equal(r.passed,passed);
});
test('restoring an in-flight save is deterministic and free-drive does not enter arcade boards',()=>{
 const a=newRun();for(let i=0;i<900;i++)step(a,{throttle:true,steer:.12,boost:i%60<20},1/60);const b=JSON.parse(JSON.stringify(a));
 assert(validState(state(b)));for(let i=0;i<900;i++){const input={throttle:true,brake:i%180>150,steer:-.12};step(a,input,1/60);step(b,input,1/60);}assert.deepEqual(a,b);
 const free=newRun('cruise');free.score=5000;free.passed=10;assert.deepEqual(recordsFromState(state(free)),{arcade:0,overtakes:0,earnings:0,titles:0,license:0,trial:0,events:0});
 const s=state(a),t=emptyState();t.records={arcade:99999,overtakes:100,earnings:0,titles:0,license:0,trial:0,events:0};const merged=mergeRecords(s,t);assert.deepEqual(merged.run,a);assert.deepEqual(merged.records,t.records);
});
test('save schema rejects unknown fields, invalid traffic, non-finite numbers and impossible outcomes',()=>{
 for(const change of [r=>r.x=Infinity,r=>r.traffic.push({...r.traffic[0]}),r=>r.time=-1,r=>r.mode='custom',r=>r.status='won',r=>r.uid='private']){const r=newRun();change(r);assert(!validState(state(r)));}
 assert(!validState({...emptyState(),version:99}));assert(!validState({...emptyState(),records:{arcade:1e15,overtakes:0}}));
});
