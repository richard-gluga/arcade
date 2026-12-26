import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,offer,buyVehicle,equip,acceptJob,interact,toggleFlight,tick} from '../core.js';
import {PLACES,W,H,route,dist,road,districtAt} from '../world.js';
import {cityTraffic,pedestriansAt} from '../streets.js';
import {boatsAt,gullsAt,townPulse} from '../town.js';
import {emptyState,validState,normalize,canReplace} from '../progress.js';
import {reportOffence,beginTest} from '../civic.js';
const snapshot=career=>({...emptyState(),career});
test('expanded careers migrate historical saves exactly and cannot be downgraded',()=>{
 const old={...emptyState(),version:2,career:newCareer()};old.records.deliveries=35;acceptJob(old.career,'newspaper');delete old.career.extras;const next=normalize(old);assert.equal(next.version,4);const {extras,...migrated}=next.career;assert.deepEqual(migrated,old.career);assert.deepEqual(next.records,old.records);assert.equal(canReplace(next,old),false);
 next.career.position={x:1280,y:2940,angle:0,speed:0};next.career.job={type:'freight',pickup:33,stops:[30,31,32],index:1,loaded:true,elapsed:31,limit:170,pay:920,quality:85};assert(validState(next));assert(!validState({...next,version:2}));assert.deepEqual(normalize(next),next);
 for(const mutate of [s=>s.career.position.y=H,s=>s.career.position.x=W,s=>s.career.job.stops[0]=38,s=>s.career.job.pickup=38]){const bad=structuredClone(next);mutate(bad);assert(!validState(bad));}
});
test('all new addresses appear in work, while the opening route stays familiar',()=>{
 const s=newCareer(),first=offer(s,'newspaper');assert.equal(first.pickup,0);assert.deepEqual(first.stops,[1,2,3]);
 s.cash=100000;s.delivered=100;for(const id of ['hatchback','van'])s.licences[id].status='valid';buyVehicle(s,'van');equip(s,'van');s.vehicles.find(v=>v.id==='van').upgrades[1]=3;
 const seen=new Set();for(let rotation=12;rotation<100;rotation++){s.delivered=rotation;s.position.y=2440;for(const type of ['newspaper','food','parcel','fragile','freight']){const q=offer(s,type);seen.add(q.pickup);q.stops.forEach(id=>seen.add(id));assert.equal(new Set(q.stops).size,q.stops.length);assert(!q.stops.includes(q.pickup));assert(validState(snapshot({...s,job:q})));const stops=[q.pickup,...q.stops].map(id=>PLACES[id]);for(let i=1;i<stops.length;i++){const path=route(stops[i-1],stops[i]),length=path.reduce((n,p,k)=>n+(k?dist(p,path[k-1]):0),0);assert(q.limit>=length/(180*.5)+34,'generous deadline for the longest leg');}}}
 for(const p of PLACES.slice(24,37))assert(seen.has(p.id),p.name);assert(PLACES.length===38);assert.equal(districtAt({x:1600,y:2900}),'DAYBREAK HEIGHTS');
});
test('southern traffic, pedestrians and harbour activity restore deterministically and never accrue away time',()=>{
 const s=newCareer();s.trafficClock=270;assert(cityTraffic(270).some(c=>c.y>2900));assert(pedestriansAt(270).some(p=>p.y>2900));assert(cityTraffic(270).every(road));assert(townPulse(s).rain);
 const restored=normalize(snapshot(s)).career;for(const fn of [cityTraffic,pedestriansAt,boatsAt,gullsAt])assert.deepEqual(fn(s.trafficClock),fn(restored.trafficClock));
 const frozen=structuredClone(s);tick(s,1200);assert.deepEqual(s,frozen);tick(s,.05);assert.notDeepEqual(boatsAt(s.trafficClock),boatsAt(frozen.trafficClock));
});
test('patrols and saved licence-test return positions work beyond the old map edge',()=>{
 const s=newCareer();s.position={x:1640,y:2940,angle:Math.PI/2,speed:0};reportOffence(s,'collision');assert(s.law.pursuit.y>2080);assert(validState(snapshot(s)));const start=dist(s.position,s.law.pursuit);for(let i=0;i<60;i++)tick(s,1/60,{brake:true});assert(dist(s.position,s.law.pursuit)<start);assert(validState(snapshot(s)));
 s.law.pursuit=null;s.extras.search=null;s.cash=500;s.delivered=12;assert(beginTest(s,'hatchback').ok);assert(s.exam.returnPosition.y>2080);assert(validState(snapshot(s)));assert(!validState({...snapshot(s),version:2}));
});
test('Pelican Cay receives aircraft deliveries and has a working landing strip',()=>{
 const s=newCareer();s.cash=100000;s.delivered=100;s.license=true;s.licences.plane.status='valid';s.licences.hatchback.status='valid';buyVehicle(s,'plane');equip(s,'plane');const reached=new Set();for(let n=0;n<6;n++){s.day=n+1;offer(s,'air').stops.forEach(id=>reached.add(id));}assert(reached.has(37));
 acceptJob(s,'air');s.job.stops=[37];assert(interact(s).ok);assert(toggleFlight(s).ok);s.position={x:2650,y:2780,angle:0,speed:0};assert(toggleFlight(s).ok);assert(interact(s).ok);assert(validState(snapshot(s)));
});
