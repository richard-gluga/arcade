import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,VEHICLES,vehicle,buyVehicle,equip,tick} from '../core.js';
import {integrateDriving,driving} from '../driving.js';
import {validCareer} from '../progress.js';
function ride(id='hatchback'){const s=newCareer('2026-10-21');s.cash=500000;s.delivered=100;s.license=true;for(const l of Object.values(s.licences))l.status='valid';if(id!=='bicycle'){buyVehicle(s,id);equip(s,id);}s.position={x:920,y:840,angle:0,speed:0};return s;}
function run(s,input,seconds){const cfg=VEHICLES.find(v=>v.id===s.vehicle);for(let n=0;n<Math.round(seconds*60);n++)integrateDriving(s,cfg,vehicle(s),1/60,input);return s;}
test('vehicles accelerate progressively, coast with momentum and stop decisively on the brake',()=>{
 const s=ride();run(s,{x:1},.2);assert(s.position.speed>20&&s.position.speed<60);run(s,{x:1},1.2);assert(s.position.speed>180);const speed=s.position.speed;run(s,{},.5);assert(s.position.speed>speed*.75&&s.position.speed<speed);run(s,{brake:true},.5);assert(s.position.speed<1);assert(validCareer(s));
});
test('handbrake steering retains lateral momentum and produces a recoverable slide',()=>{
 const grip=ride();grip.position.speed=170;const slide=structuredClone(grip);run(grip,{y:1},.2);run(slide,{y:1,brake:true},.2);
 assert(Math.cos(slide.position.angle)*slide.position.speed>Math.cos(grip.position.angle)*grip.position.speed,'braking turn retains more sideways travel');assert(driving(slide).drifting);assert(Math.abs(driving(slide).bodyAngle-slide.position.angle)>.3);
 run(slide,{y:1},1);assert(Math.abs(slide.position.angle-Math.PI/2)<.12,'release brake to recover directional grip');assert(validCareer(slide));
});
test('bikes respond quickly, heavy freight accelerates slowly, and analog steering sets a lower cruise speed',()=>{
 const bike=run(ride('roadbike'),{x:1},.5),truck=run(ride('truck'),{x:1},.5);assert(bike.position.speed>truck.position.speed*2);
 const gentle=run(ride(),{x:.25},3),full=run(ride(),{x:1},3);assert(gentle.position.speed<full.position.speed*.3);const coastBike=bike.position.speed,coastTruck=truck.position.speed;run(bike,{},1);run(truck,{},1);assert(truck.position.speed/coastTruck>bike.position.speed/coastBike);
});
test('speed upgrades improve acceleration, and boost spends energy only while driving without braking',()=>{
 const stock=ride(),tuned=ride();vehicle(tuned).upgrades[0]=3;run(stock,{x:1},.5);run(tuned,{x:1},.5);assert(tuned.position.speed>stock.position.speed*1.25);run(stock,{x:1,boost:true},1);assert(stock.stamina<80);const energy=stock.stamina;run(stock,{x:1,boost:true,brake:true},.1);assert(stock.stamina>energy);
});
test('a saved drifting velocity resumes the exact next simulation trajectory without transient fields',()=>{
 const s=ride();s.position.speed=150;tick(s,1/60,{y:1,brake:true});const restored=JSON.parse(JSON.stringify(s));
 for(let i=0;i<45;i++){tick(s,1/60,{y:1});tick(restored,1/60,{y:1});}assert.deepEqual(s,restored);assert(validCareer(s));assert.deepEqual(Object.keys(s.position).sort(),['angle','speed','x','y']);
});
test('collisions and low fuel remain bounded with momentum for every vehicle class',()=>{
 for(const cfg of VEHICLES){const s=ride(cfg.id);vehicle(s).fuel=0;s.position={x:2130,y:840,angle:0,speed:150};for(let i=0;i<120;i++)tick(s,1/60,{x:1,boost:true});assert(s.position.x<2141,cfg.id);assert(validCareer(s),cfg.id);}
});
