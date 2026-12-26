import test from 'node:test';
import assert from 'node:assert/strict';
import {Battle,newRun,ENEMIES,BOSSES,bossForWave,wavePlan,clone} from '../core.js';

function arena(wave=1){
 const r=newRun(872);r.wave=wave;r.cleared=wave-1;
 for(const m of r.modules)if(m.type==='pulse'){m.type=null;m.level=0;}
 const b=new Battle(r);b.plan=[{type:'drone',time:999999,x:70}];return {b,r};
}
const tick=(b,seconds)=>{for(let i=0;i<Math.ceil(seconds/.05);i++)b.update(.05);};

test('six specialist enemies enter on their advertised waves; escorts never enter the scheduled pool',()=>{
 for(const id of ['rammer','splitter','wraith','mender','minelayer','lancer']){
  const e=ENEMIES[id];assert(wavePlan(e.wave).some(p=>p.type===id),id);
  assert(!wavePlan(e.wave-1).some(p=>p.type===id),id);assert(e.description&&e.counter&&e.role);
 }
 for(let wave=1;wave<=99;wave++){
  const plan=wavePlan(wave);assert.deepEqual(plan,wavePlan(wave));assert(!plan.some(p=>ENEMIES[p.type].spawnOnly));
  const capitals=plan.filter(p=>ENEMIES[p.type].boss);assert.equal(capitals.length,wave%5===0?1:0);
  if(capitals.length)assert.equal(capitals[0].type,bossForWave(wave));
 }
 assert.deepEqual([5,10,15,20,25,30,35,40].map(bossForWave),BOSSES);
});

test('Wraith cloak blocks turret locks, leaves area damage effective, and Overdrive reveals it',()=>{
 const {b,r}=arena(7),m=r.modules.find(m=>m.x===-1);m.type='pulse';m.level=1;
 const e=b.spawn('wraith',330,430);e.hp=e.maxHp=1000;b.update(.05);
 assert(e.cloaked);assert.equal(b.projectiles.length,0);
 b.hurt(e,20,'plasma');assert.equal(e.hp,980);
 b.pulse();assert(!e.cloaked);b.update(.05);assert(b.projectiles.some(p=>!p.hostile));
 e.slow=0;e.t=6.1;b.projectiles=[];b.update(.05);assert(e.cloaked);
 e.t=8.1;b.update(.05);assert(!e.cloaked);
});

test('repair tenders heal at most three escorts without healing self, capitals or dead ships',()=>{
 const {b}=arena(),m=b.spawn('mender',360,300);m.hp=50;m.ability=0;
 const escorts=[320,340,380,400].map(x=>{const e=b.spawn('armor',x,300);e.hp=40;return e;});
 const boss=b.spawn('boss',360,320);boss.hp=100;const dead=b.spawn('drone',350,290);dead.hp=0;
 b.update(.05);assert.equal(escorts.filter(e=>e.hp===58).length,3);assert.equal(m.hp,50);assert.equal(boss.hp,100);assert.equal(dead.hp,0);
 assert.equal(b.effects.filter(f=>f.type==='repairLink').length,3);assert.equal(b.run.score,0);
});

test('Splitters release exactly three non-recursive fragments and pay rewards only once',()=>{
 const {b,r}=arena(),e=b.spawn('splitter',360,320);b.hurt(e,10000);
 const children=b.enemies.filter(v=>v.type==='shard');assert.equal(children.length,3);assert.equal(r.kills,1);
 const credits=r.credits;b.hurt(e,10000);assert.equal(r.credits,credits);assert.equal(b.enemies.filter(v=>v.type==='shard').length,3);
 for(const child of children)b.hurt(child,10000);assert.equal(r.kills,4);assert.equal(b.enemies.length,4);
 assert.equal(r.credits-credits,9);
});

test('rammers telegraph a target before accelerating, and cryo slows their dash',()=>{
 const {b}=arena(),e=b.spawn('rammer',360,230);e.ability=0;b.update(.05);
 assert.equal(e.charge.kind,'ram');assert.equal(e.charge.targets.length,1);assert(!e.dashing);
 tick(b,1.3);assert(e.dashing);const y=e.y;b.update(.05);const fast=e.y-y;
 e.slow=4;const slowed=e.y;b.update(.05);assert(e.y-slowed<fast*.5);
});

test('lancer warnings freeze at zero dt, resolve once, and dead lancers cannot fire',()=>{
 const {b,r}=arena(),e=b.spawn('lancer',360,280);e.ability=0;b.update(.05);
 const hull=r.hull,remaining=e.charge.remaining;for(let i=0;i<10;i++)b.update(0);
 assert.equal(e.charge.remaining,remaining);assert.equal(r.hull,hull);
 tick(b,1.7);assert.equal(r.hull,hull);assert.equal(b.forceField.charges,1);assert.equal(b.effects.filter(f=>f.type==='hostileBeam').length,1);
 e.ability=0;b.update(.05);assert(e.charge);b.hurt(e,10000);tick(b,2);assert.equal(r.hull,hull);assert.equal(b.forceField.charges,1);
});

test('Overdrive cancels every charged attack and clears both armed and unarmed mines',()=>{
 const {b,r}=arena();
 const fleet=['rammer','lancer','eclipse','harvester'].map(type=>{
  const e=b.spawn(type,360,300);e.hp=e.maxHp=10000;b.charge(e,type==='rammer'?'ram':type==='eclipse'?'shield':'beam',1,1);return e;
 });
 b.mines(fleet[0]);b.projectiles[0].arm=0;const hull=r.hull;assert(b.pulse());
 assert(fleet.every(e=>e.charge===null&&e.ability===3));assert.equal(b.projectiles.length,0);assert.equal(r.hull,hull);
 tick(b,.5);assert.equal(r.hull,hull);assert(fleet.every(e=>e.charge===null));
});

test('mines arm before causing damage and can be destroyed by interceptors',()=>{
 const {b,r}=arena(),e=b.spawn('minelayer',360,100);b.mines(e,1);
 const mine=b.projectiles[0];mine.x=360;mine.y=590;const hull=r.hull;
 tick(b,.5);assert.equal(r.hull,hull);tick(b,.6);assert.equal(r.hull,hull);assert.equal(b.forceField.charges,1);
 const m=r.modules.find(m=>m.y===-1);m.type='interceptor';m.level=1;b.mines(e,1);b.projectiles.at(-1).y=450;
 b.update(.05);assert.equal(b.projectiles.filter(p=>p.hostile).length,0);assert.equal(r.hull,hull);assert.equal(b.forceField.charges,1);
});

test('all capital ships enter their second phase once, with a shared boss-defeat cue',()=>{
 for(const type of BOSSES){
  const {b}=arena(ENEMIES[type].wave),e=b.spawn(type,360,325);e.hp=e.maxHp*.49;
  b.update(.05);assert.equal(e.stage,2,type);tick(b,.3);assert.equal(b.events.filter(v=>v==='phase').length,1,type);
  b.hurt(e,100000,'rail');assert.equal(b.events.filter(v=>v==='boss').length,1);
  assert(b.effects.some(f=>f.event==='death'&&f.boss&&f.enemy===type));
 }
});

test('Brood Sovereign changes its reinforcements after enrage and bounds live escorts',()=>{
 const {b}=arena(10),e=b.spawn('brood',360,325);e.ability=0;b.update(.05);
 assert.equal(b.enemies.filter(v=>v.owner===e.id&&v.type==='drone').length,3);
 e.hp=e.maxHp*.4;e.ability=0;b.update(.05);assert(b.enemies.some(v=>v.owner===e.id&&v.type==='rammer'));
 for(let i=0;i<30;i++){e.ability=0;b.update(.01);}
 assert.equal(b.enemies.filter(v=>v.owner===e.id&&v.hp>0).length,12);
});

test('Eclipse shield charging is bounded and interruption prevents restoration',()=>{
 const {b}=arena(15),e=b.spawn('eclipse',360,325);e.shield=0;e.ability=0;b.update(.05);
 assert.equal(e.charge.kind,'shield');tick(b,1.9);assert.equal(e.shield,180);
 e.shield=e.maxShield-10;e.ability=0;b.update(.05);tick(b,1.9);assert.equal(e.shield,e.maxShield);
 e.shield=0;e.ability=0;b.update(.05);b.pulse();tick(b,1.9);assert.equal(e.shield,0);
});

test('Void Harvester marks three distinct hardpoints before its beam volley',()=>{
 const {b,r}=arena(20),e=b.spawn('harvester',360,325);e.ability=0;b.update(.05);
 assert.equal(e.charge.targets.length,3);assert.equal(new Set(e.charge.targets.map(p=>p.x+','+p.y)).size,3);
 const hull=r.hull;tick(b,1);assert.equal(r.hull,hull);tick(b,1.1);assert.equal(r.hull,hull-12);assert.equal(b.forceField.charges,0);
 e.hp=e.maxHp*.49;e.ability=0;b.update(.05);assert.equal(e.charge.duration,1.4);
 tick(b,1.5);assert.equal(r.hull,hull-12-54);
});

test('new enemy mechanics remain deterministic through cloak, support, phase changes and summons',()=>{
 const a=arena(20),b=arena(20);
 for(const f of [a,b])for(const type of Object.keys(ENEMIES))f.b.spawn(type,160+f.b.nextId*22,240);
 for(let i=0;i<180;i++){a.b.update(.05);b.b.update(.05);if(i===70){a.b.pulse();b.b.pulse();}}
 assert.deepEqual(clone(a.r),clone(b.r));assert.deepEqual(a.b.enemies,b.b.enemies);assert.deepEqual(a.b.projectiles,b.b.projectiles);
});
