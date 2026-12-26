import {newRun as historicalRun,newCareerRun as historicalCareer} from '../sunset-slipstream-v6/core.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,newCareerRun,newClubRun,step} from '../core.js';
import {driveVehicle} from '../vehicle-physics.js';
import {driveVehicle as oldDrive} from '../vehicle-physics-v1.js';
import {newBuild} from '../sunset-slipstream-garage.js';
import {emptyState,validState,validRun,recordsFromState,migrateState,mergeRecords,canReplace} from '../progress.js';
import * as v5 from '../sunset-slipstream-v5.js';
import {carPose} from '../vehicle-motion.js';
const drive=(r,input,seconds,curve=0,hz=120)=>{for(let i=0;i<Math.round(seconds*hz);i++)driveVehicle(r,input,1/hz,{curve},0);return r;};
test('new arcade, free-drive, career and Club runs share momentum without moving a parked car sideways',()=>{
 for(const r of [newRun(),newRun('cruise'),newCareerRun(0,0),newClubRun('trial',0)]){
  assert.equal(r.handling,2);drive(r,{steer:1},1);assert.equal(r.x,0);assert.equal(r.speed,0);assert(validRun(r));
 }
});
test('steering release carries momentum and countersteering progressively catches the slide',()=>{
 const r=newRun('cruise');r.speed=9500;drive(r,{throttle:1,steer:1},.4,.8);
 const start=r.x,lateral=r.dynamics.lateral;drive(r,{throttle:.4},.12,.8);
 assert(r.x>start+.06);assert(r.dynamics.lateral>lateral*.5);
 const before=r.dynamics.lateral;drive(r,{throttle:.4,steer:-1},1/120,.8);assert(r.dynamics.lateral>0);assert(r.dynamics.lateral<before);
 drive(r,{throttle:.4,steer:-1},.4,.8);assert(r.dynamics.lateral<0);assert(Math.abs(r.x)<1.03);
});
test('hard cornering breaks rear grip, brake taps rotate it and countersteer settles yaw',()=>{
 const r=newRun('cruise');r.speed=9800;drive(r,{throttle:1,steer:1},.45,1.2);
 assert(r.dynamics.slip>.18);assert(carPose(r).sliding);assert(carPose(r).turn>.3);
 const brake=structuredClone(r),coast=structuredClone(r);drive(brake,{brake:1,steer:1},.12,.8);drive(coast,{steer:1},.12,.8);assert(brake.dynamics.yaw>coast.dynamics.yaw);
 const released=structuredClone(brake);drive(brake,{steer:-1,throttle:.2},.2,.8);drive(released,{throttle:.2},.2,.8);assert(Math.abs(brake.dynamics.yaw)<Math.abs(released.dynamics.yaw));
});
test('lighter builds settle lateral momentum sooner and integration is stable across frame rates',()=>{
 const light=newBuild(4);light.parts.weight=light.fitted.weight=3;
 const heavy=newCareerRun(0,0,newBuild(4)),lean=newCareerRun(0,0,light);
 for(const r of [heavy,lean]){r.speed=8000;r.dynamics.lateral=1.2;drive(r,{throttle:.5},.2);}
 assert(lean.dynamics.lateral<heavy.dynamics.lateral);
 const a=newRun('cruise'),b=structuredClone(a);a.speed=b.speed=9000;
 for(const [input,t]of [[{throttle:1,steer:.65},.5],[{throttle:.4},.2],[{throttle:.4,steer:-.5},.3]]){drive(a,input,t,.5,60);drive(b,input,t,.5,120);}
 assert(Math.abs(a.x-b.x)<.025);assert(Math.abs(a.speed-b.speed)<30);
});
test('v6 saves keep all three run slots and exact dynamics, reject downgrade writes and retain old handling',()=>{
 const s=emptyState();s.run=newRun();s.career.cup={id:0,results:[],paid:false,run:newCareerRun(0,0)};s.career.club.run=newClubRun('trial',0);
 for(const r of [s.run,s.career.cup.run,s.career.club.run])for(let i=0;i<100;i++)step(r,{throttle:1,steer:.2},1/60);
 s.records=recordsFromState(s);assert(validState(s));assert(!v5.validState(s));const copy=migrateState(JSON.parse(JSON.stringify(s)));assert.deepEqual(copy,s);assert.deepEqual(mergeRecords(s,emptyState()),s);
 for(const bad of [r=>r.handling=3,r=>r.dynamics.lateral=Infinity,r=>delete r.dynamics,r=>r.dynamics.extra=1,r=>r.extra=true]){const c=structuredClone(s);bad(c.run);assert(!validState(c));}
 const old=v5.emptyState();old.run=historicalRun();delete old.run.handling;delete old.run.dynamics;old.career.cup={id:0,results:[],paid:false,run:historicalCareer(0,0)};delete old.career.cup.run.handling;
 assert(v5.validState(old));const next=migrateState(old);assert.deepEqual(next.run,old.run);assert.deepEqual(next.career.cup,old.career.cup);assert.equal(next.career.wallet,old.career.wallet);assert(!canReplace(next,old));
 const a=old.career.cup.run,b=structuredClone(a);a.speed=b.speed=8000;for(let i=0;i<90;i++){driveVehicle(a,{steer:.7,throttle:1},1/60,{curve:.8},0);oldDrive(b,{steer:.7,throttle:1},1/60,{curve:.8},0);}assert.deepEqual(a,b);
 for(let i=0;i<90;i++){const input={throttle:1,steer:.1};step(old.run,input,1/60);step(next.run,input,1/60);}assert.deepEqual(next.run,old.run);
});
