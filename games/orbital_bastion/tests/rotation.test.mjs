import test from 'node:test';
import assert from 'node:assert/strict';
import {Battle,newRun,position,clone} from '../core.js';
import {StationRotation} from '../rotation.js';
import {emptyState,validState,migrateState} from '../progress.js';
import {researchFromLegacy,unlockedWeapons} from '../orbital-research.js';
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
const tick=(b,seconds,speed=1)=>{for(let i=0;i<Math.round(seconds/.02)*speed;i++)b.update(.02,.02/speed);};
function arena(){const r=newRun(99),b=new Battle(r);b.plan=[{type:'drone',time:99999,x:60}];return {r,b};}

test('half-turns ease through 90 degrees in two seconds, finish at four and allow another turn',()=>{
 const t=new StationRotation();assert(t.start());assert(!t.start());t.update(1);assert(t.angle>0&&t.angle<Math.PI/4);t.update(1);near(t.angle,Math.PI/2);
 t.update(1.9);assert(t.turning);t.update(.1);near(t.angle,Math.PI);assert(!t.turning);assert(t.start());t.update(4);near(t.angle,0);assert(!t.turning);
});
test('combat and timed research continue during turns, with four active seconds at either speed',()=>{
 for(const speed of [1,2]){
  const {r,b}=arena();r.research.active={id:'magnetics',remaining:20000};const budget=clone(b.difficulty),layout=clone(r.modules);b.rotate();tick(b,2,speed);
  near(b.rotation.angle,Math.PI/2);near(b.time,2*speed);assert(r.research.active.remaining<20000-1900*speed);
  const paused=clone(b.rotation.inspect());b.update(0);assert.deepEqual(b.rotation.inspect(),paused);
  tick(b,2,speed);near(b.rotation.angle,Math.PI);assert(!b.rotation.turning);assert.deepEqual(r.modules,layout);assert.deepEqual(b.difficulty,budget);
  b.ended=true;assert(!b.rotate());const stopped=clone(b.rotation.inspect());b.update(.05);assert.deepEqual(b.rotation.inspect(),stopped);
 }
});
test('turrets keep firing from rotated mounts and keep aiming in world coordinates',()=>{
 const {b}=arena(),enemy=b.spawn('armor',360,430);enemy.hp=enemy.maxHp=1e6;enemy.speed=0;b.rotate();tick(b,2);
 assert(b.events.filter(e=>e.name==='weapon_pulse').length>=6);assert(enemy.hp<1e6);
 // Force a fresh shot at a known attitude.
 b.cooldowns.clear();b.update(0);const m=b.run.modules.find(m=>m.type==='pulse'),p=b.position(m),a=b.angles.get(m.x+','+m.y);
 near(p.x,360);near(p.y,602);near(a,Math.atan2(enemy.y-p.y,enemy.x-p.x));
 assert(b.effects.some(e=>e.type==='muzzle'&&Math.hypot(e.x-p.x-Math.cos(a)*20,e.y-p.y-Math.sin(a)*20)<1e-7));
 assert.equal(b.run.modules[1].x,-1);
});
test('rotated hull collisions use local square geometry, not the old sockets',()=>{
 const {r,b}=arena();r.modules.push({x:2,y:0,type:null,level:0,aim:'first'},{x:3,y:0,type:null,level:0,aim:'first'});
 b.rotation.angle=Math.PI/2;const m=r.modules.at(-1),p=b.position(m);near(p.x,360);near(p.y,818);assert.equal(b.moduleAt(p.x,p.y),m);assert(!b.moduleAt(position(m).x,position(m).y));
 b.rotation.angle=Math.PI/4;const corner=b.position({x:3+.45,y:.45});assert.equal(b.moduleAt(corner.x,corner.y),m);
 const outside=b.position({x:3+.51,y:0});assert.notEqual(b.moduleAt(outside.x,outside.y),m);
 b.damageHull(1,true);b.damageHull(1,true);b.rotation.angle=Math.PI;const impact=b.position(m),hull=r.hull;b.projectiles.push({x:impact.x,y:impact.y,vx:0,vy:0,damage:10,hostile:true,life:1,color:'#fff'});b.update(0);assert.equal(r.hull,hull-10);
});
test('turning away from a marked beam or jammer can dodge it, but occupied marks still hit',()=>{
 const {r,b}=arena();const mount={x:2,y:0,type:'pulse',level:1,aim:'first'};r.modules.push(mount);const enemy=b.spawn('lancer',360,200),mark=position(mount),hull=r.hull;
 enemy.charge={kind:'beam',targets:[mark]};b.rotation.angle=Math.PI;b.resolveCharge(enemy);assert.equal(r.hull,hull);
 enemy.charge={kind:'jam',targets:[mark]};b.resolveCharge(enemy);assert.equal(b.doctrines.jammed.size,0);
 b.damageHull(1,true);b.damageHull(1,true);const current=b.position(mount);enemy.charge={kind:'beam',targets:[current]};b.resolveCharge(enemy);assert.equal(r.hull,hull-14);
 enemy.charge={kind:'jam',targets:[current]};b.resolveCharge(enemy);assert.equal(b.doctrines.rate(mount),.5);
});
test('drone deployment, cooling links and burnouts follow rotated hardpoints',()=>{
 const r=newRun(44);r.research=researchFromLegacy(['drones','cooler']);r.unlocked=unlockedWeapons(r.research);r.modules[1].type='drones';r.modules[3].type='cooler';r.modules[3].level=1;
 const b=new Battle(r);b.plan=[{type:'drone',time:99999,x:50}];b.rotation.angle=Math.PI;
 b.update(0);const home=b.position(r.modules[1]);assert.equal(b.drones.length,2);for(const d of b.drones){near(d.x,home.x);near(d.y,home.y);}
 const gun=r.modules[2],state=b.thermal.states.get('1,0');state.load=b.thermal.settings.grace+80/b.thermal.settings.heating;state.heat=80;state.burning=true;b.thermal.update(.05);
 const link=b.effects.find(f=>f.type==='cooling');assert(link);const source=b.position(r.modules[3]),target=b.position(gun);near(link.x,source.x);near(link.y,source.y);near(link.tx,target.x);near(link.ty,target.y);assert(state.heat<80);
 const hangar=r.modules[1],site=b.position(hangar);b.thermal.destroy(hangar,b.thermal.states.get('-1,0'));assert.equal(b.drones.length,0);const burst=b.effects.find(f=>f.event==='burnout');near(burst.x,site.x);near(burst.y,site.y);
});
test('rotation is repeatable without combat RNG draws and never enters wave-entry saves',()=>{
 const r=newRun(2),entry=clone(r),a=new Battle(r),b=new Battle(clone(entry));a.rotate();a.rotation.update(4);a.rotate();a.rotation.update(4);near(a.rotation.angle,0);near(a.random(),b.random());
 const state={...emptyState(),run:entry};assert(validState(state));assert(!('rotation' in state.run));const restored=new Battle(migrateState(state).run);near(restored.rotation.angle,0);assert(!restored.rotation.turning);
});
