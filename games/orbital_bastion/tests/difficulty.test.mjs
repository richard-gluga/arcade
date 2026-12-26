import test from 'node:test';
import assert from 'node:assert/strict';
import {Battle,newRun,build,clone,fleetStats,waveDifficulty,wavePlan,forecast,WEAPONS,turretStats,maxHull,expansions} from '../core.js';
import {TECHNOLOGIES,unlockedWeapons} from '../orbital-research.js';
import {emptyState,validState} from '../progress.js';

function station(type='pulse',level=1,wave=10){
 const r=newRun(123);r.wave=wave;r.cleared=wave-1;
 for(const m of r.modules)if(m.type!=='core'){m.type=null;m.level=0;}
 Object.assign(r.modules[1],{type,level});return r;
}
function finish(b){for(let i=0;i<10000&&!b.ended;i++){b.update(.05);if(b.emp&&b.enemies.length>14)b.pulse();}assert(b.ended);}

test('aggregate sustained DPS uses actual damage, fire interval, level and fighter counts for every weapon',()=>{
 for(const type of Object.keys(WEAPONS))for(const level of [1,2,3]){
  const r=station(type,level),w=turretStats(r.modules[1],r),f=fleetStats(r);
  assert(Math.abs(f.sustainedDps-w.damage/w.rate*(w.drones?(w.fighters||2):w.shots||1))<1e-9,type);
  assert(Number.isFinite(f.effectiveDps));assert(f.effectiveDps>=0);
  if(w.repair){assert.equal(f.sustainedDps,0);assert.equal(f.effectiveDps,0);assert.equal(f.offensiveTurrets,0);assert.equal(f.repairPerSecond,Math.round(w.repair)/w.rate);}
 }
 const r=newRun(1);assert(Math.abs(fleetStats(r).sustainedDps-2*13/.36)<1e-9);
});

test('fleet impact values splash, chain, fields and support without counting repairs as damage',()=>{
 for(const type of ['flak','rail','tesla','plasma','gravity','artillery']){
  const f=fleetStats(station(type));assert(f.effectiveDps>f.sustainedDps,type);
 }
 const r=station('pulse'),before=fleetStats(r);Object.assign(r.modules[2],{type:'nanites',level:1});const after=fleetStats(r);
 assert.equal(after.sustainedDps,before.sustainedDps);assert(after.effectiveDps>before.effectiveDps);
 assert(after.supportDps<=before.effectiveDps*.18);assert.equal(after.turrets,2);
});

test('completed research and adjacent support affect the estimate; queued research does not',()=>{
 const r=station('drones'),base=fleetStats(r);r.research.active={id:'swarm',remaining:1};assert.deepEqual(fleetStats(r),base);
 r.research.active=null;r.research.completed=['robotics','swarm','machine_intellect','wings','hive'];
 assert(Math.abs(fleetStats(r).sustainedDps-turretStats(r.modules[1],r).damage/turretStats(r.modules[1],r).rate*4*1.3)<1e-9);
 const pair=station('pulse');pair.research.completed=['crossfire','coolant'];Object.assign(pair.modules[3],{type:'rail',level:1,x:-1,y:-1});
 const unlinked=turretStats(pair.modules[1]).damage/turretStats(pair.modules[1]).rate;
 assert(Math.abs(fleetStats(pair).weapons[0].dps-unlinked*1.2)<1e-9);
 pair.modules[3].type='nanites';assert(Math.abs(fleetStats(pair).weapons[0].dps-unlinked*1.15)<1e-9);
});

test('wave floors rise independently of hull damage, money, research spending and empty hardpoints',()=>{
 const r=station(null,0),floor=waveDifficulty(r);r.hull=1;r.planet=1;r.credits=0;r.score=999999;
 r.modules.push({x:1,y:1,type:null,level:0,aim:'first'});
 assert.deepEqual(waveDifficulty(r),floor);
 for(const wave of [1,5,10,20,40]){
  r.wave=wave;const d=waveDifficulty(r);assert.equal(d.adaptation,1);assert.equal(d.count,Math.min(100,10+wave*4));
  if(wave>1){const previous=waveDifficulty({...r,wave:wave-1});assert(d.health>previous.health);assert(d.bossHealth>previous.bossHealth);}
 }
});

test('more firepower attracts more and tougher enemies but total pressure grows sublinearly',()=>{
 const r=station('beam',1,4);r.modules[2].type='beam';r.modules[2].level=1;
 const a=waveDifficulty(r);for(const m of r.modules)if(m.type==='beam')m.level=3;const b=waveDifficulty(r);
 assert(b.fleet.sustainedDps>a.fleet.sustainedDps);assert(b.adaptation>a.adaptation);assert(b.count>a.count);assert(b.health>a.health);assert(b.bossHealth>a.bossHealth);assert(b.interval<a.interval);
 const incoming=d=>d.count*d.health/d.interval;
 assert(incoming(b)/incoming(a)<b.fleet.effectiveDps/a.fleet.effectiveDps,'upgrade advantage survives adaptive pressure');
});

test('forecast, threat totals and combat agree, and launch freezes HP, shield, plan and power',()=>{
 const r=station('beam',3,15),preview=wavePlan(r),expected=waveDifficulty(r),b=new Battle(r);
 assert.deepEqual(b.plan,preview);assert.deepEqual(b.difficulty,expected);assert.deepEqual(forecast(r),forecast(b.plan));
 const first=b.spawn('shield',300),boss=b.spawn('eclipse',360);
 assert.equal(first.maxHp,100*expected.health);assert.equal(first.maxShield,110*expected.shield);assert.equal(boss.maxHp,1550*expected.bossHealth);
 r.research.completed=TECHNOLOGIES.map(t=>t.id);r.modules[1].level=1;r.hull=1;r.wave=20;
 const second=b.spawn('shield',400);assert.equal(second.maxHp,first.maxHp);assert.equal(second.maxShield,first.maxShield);
 assert.deepEqual(b.plan,preview);assert.deepEqual(b.difficulty,expected);
});

test('maximum fleets and endless waves stay finite, bounded and deterministic',()=>{
 const r=newRun(12);r.credits=999999;while(r.modules.length<25)assert(build(r,{kind:'expand',...expansions(r)[0]}).ok);
 r.research.completed=TECHNOLOGIES.map(t=>t.id);r.unlocked=unlockedWeapons(r.research);
 for(const m of r.modules)if(m.type!=='core'){m.type='beam';m.level=3;}
 for(const wave of [1,5,20,50,99]){
  r.wave=wave;const d=waveDifficulty(r),plan=wavePlan(r);assert(d.count<=120);assert(plan.length<=121);assert(d.interval>=.16);
  for(const key of ['health','bossHealth','shield','adaptation'])assert(Number.isFinite(d[key])&&d[key]>0,key);
  assert.deepEqual(plan,wavePlan(clone(r)));assert.deepEqual(forecast(plan),forecast(r));
 }
});

test('wave-entry restore reproduces the same fleet and budget without persisting the adaptive budget',()=>{
 const r=newRun(28);build(r,{kind:'mount',x:0,y:-1,type:'flak'});const entry=clone(r),a=new Battle(r),b=new Battle(clone(entry));
 for(let i=0;i<400;i++){a.update(.05);b.update(.05);}
 assert.deepEqual(a.enemies,b.enemies);assert.deepEqual(a.run,b.run);assert.deepEqual(a.difficulty,b.difficulty);
 assert(validState({...emptyState(),run:entry}));assert.equal(entry.difficulty,'normal');assert(!('fleet' in entry));
});

test('neglecting weapon development loses even with free full repairs between waves',()=>{
 const r=newRun(123);
 for(let wave=1;wave<=5&&r.status!=='lost';wave++){r.hull=maxHull(r);r.planet=100;finish(new Battle(r));}
 assert.equal(r.status,'lost');assert(r.cleared<5);
});

test('upgrades can turn defeat into victory despite the larger adaptive assault',()=>{
 const results=[];
 for(const level of [1,3]){
  const r=newRun(123);r.wave=10;r.cleared=9;
  let i=0;for(const m of r.modules)if(m.type!=='core'){m.type=['beam','rail','tesla','flak'][i++];m.level=level;}
  const b=new Battle(r);finish(b);results.push({status:r.status,difficulty:b.difficulty});
 }
 assert.equal(results[0].status,'lost');assert.equal(results[1].status,'dock');
 assert(results[1].difficulty.adaptation>results[0].difficulty.adaptation);
});

test('neglecting hull repairs loses even when buying available weapon upgrades',()=>{
 const r=newRun(123);
 for(let wave=1;wave<=10&&r.status!=='lost';wave++){
  for(let i=0;i<16;i++){
   const empty=r.modules.find(m=>!m.type),upgrade=r.modules.find(m=>WEAPONS[m.type]&&m.level<3),socket=expansions(r)[0];
   const action=empty?{kind:'mount',...empty,type:r.modules.filter(m=>m.type==='flak').length<2?'flak':'pulse'}:upgrade?{kind:'upgrade',...upgrade}:socket?{kind:'expand',...socket}:null;
   if(!action||!build(r,action).ok)break;
  }
  finish(new Battle(r));
 }
 assert.equal(r.status,'lost');
});
