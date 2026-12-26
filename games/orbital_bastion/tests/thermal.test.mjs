import test from 'node:test';
import assert from 'node:assert/strict';
import {Battle,newRun,clone,build,fleetStats,waveDifficulty,turretStats} from '../core.js';
import {thermalHazard,thermalSettings} from '../thermal.js';
import {TECH,THERMAL_IDS,unlockedWeapons,beginResearch,advanceResearch} from '../orbital-research.js';
import {emptyState,validState,migrateState,canReplace} from '../progress.js';

function grant(r,...ids){const set=new Set(r.research.completed);function add(id){for(const p of TECH[id].requires)add(p);set.add(id);}ids.forEach(add);r.research.completed=[...set];r.unlocked=unlockedWeapons(r.research);}
function arena(seed=5){const r=newRun(seed),b=new Battle(r);b.plan=[{type:'drone',time:99999,x:50}];return {r,b};}
function tick(b,seconds,dt=.05){for(let i=0;i<Math.round(seconds/dt);i++)b.update(dt);}

test('Overdrive gives fifty percent faster fire immediately without charges, heat or a cooldown gate',()=>{
 const counts=[];
 for(const boost of [false,true]){const {b}=arena();const e=b.spawn('boss',360,430);e.hp=e.maxHp=1e9;e.speed=0;e.fire=0;
  if(boost)assert(b.toggleOverdrive());assert.equal(b.fireRate(),boost?1.5:1);tick(b,2,.01);
  counts.push(b.events.filter(e=>e.name==='weapon_pulse').length);assert.equal(b.thermal.inspect().maxHeat,0);assert.equal(b.emp,1);
 }
 assert.equal(counts[1],counts[0]*1.5);
});
test('heat appears after 2.5 seconds, cools visibly after shutdown, and quick toggles cannot reset it',()=>{
 const {b}=arena();b.toggleOverdrive();tick(b,2.5);assert(b.thermal.inspect().maxHeat<1e-8);tick(b,2);
 const warm=b.thermal.inspect().maxHeat;assert(warm>20);b.toggleOverdrive();tick(b,.3);assert(b.thermal.inspect().maxHeat<warm);assert(b.thermal.inspect().maxHeat>0);
 for(let i=0;i<10;i++){b.toggleOverdrive();b.toggleOverdrive();}const before=clone([...b.thermal.states]);b.update(0);assert.deepEqual([...b.thermal.states],before);
 b.toggleOverdrive();tick(b,.3);assert(b.thermal.inspect().maxHeat>20);b.toggleOverdrive();tick(b,5);assert.equal(b.thermal.inspect().maxHeat,0);
});
test('ignition and explosion hazards rise exponentially with exposure, with finite probability rates',()=>{
 const s=thermalSettings(newRun(1));assert.equal(thermalHazard(59,20,false,s),0);
 assert.equal(thermalHazard(80,9,false,s),thermalHazard(70,9,false,s)*2);
 assert.equal(thermalHazard(80,11,false,s),thermalHazard(80,9,false,s)*2);
 assert(Math.abs(thermalHazard(90,3.6,true,s)/thermalHazard(90,1.8,true,s)-2)<1e-9);
 assert(thermalHazard(100,999,true,s)<=4);assert(thermalHazard(100,999,false,s)<=4);
});
test('saturated heat cools immediately while continued boost keeps increasing ignition risk',()=>{
 const {b}=arena();for(const s of b.thermal.states.values())s.fuse=1000000;b.toggleOverdrive();tick(b,22);
 const s=b.thermal.states.get('-1,0');assert.equal(s.heat,100);assert(s.exposure>21);
 b.toggleOverdrive();tick(b,.5);assert(s.heat<93&&s.heat>90);assert(s.exposure<22);
});
test('unsafe continuous boost creates real fires and permanently empties burned mounts at wave settlement',()=>{
 const {b,r}=arena();const entry=clone(r);let sawFire=false;b.toggleOverdrive();
 for(let i=0;i<600;i++){b.update(.05);sawFire||=b.thermal.inspect().fires>0;}
 assert(sawFire);assert.equal(b.thermal.destroyed,2);assert.equal(r.modules.filter(m=>m.type==='pulse').length,0);assert.equal(r.modules.length,5);assert(r.hull<entry.hull);
 b.plan=[];b.spawned=0;b.update(.05);assert.equal(r.status,'dock');assert(validState({...emptyState(),run:r}));
 const empty=r.modules.find(m=>!m.type);r.credits=200;assert(build(r,{kind:'mount',...empty,type:'pulse'}).ok);
});
test('burned drone hangars remove their fighters safely before the next combat update',()=>{
 const r=newRun(5);grant(r,'drones');r.modules[1].type='drones';const b=new Battle(r);b.plan=[{time:99999,type:'drone',x:50}];b.update(.05);assert.equal(b.drones.length,2);
 const s=b.thermal.states.get('-1,0');s.burning=true;s.load=20;s.exposure=20;s.fuse=0;b.toggleOverdrive();b.update(.05);
 assert.equal(r.modules[1].type,null);assert.equal(b.drones.length,0);b.update(.05);
});
test('suppression arrays prioritize nearby fires, extinguish them and sustain cooled weapons',()=>{
 const r=newRun(5);grant(r,'cooler');Object.assign(r.modules[3],{type:'cooler',level:3});const b=new Battle(r);b.plan=[{time:99999,type:'drone',x:50}];
 const s=b.thermal.states.get('-1,0');s.load=8;s.heat=71.5;s.burning=true;s.fuse=1000;tick(b,1.5);
 assert(!s.burning);assert(s.heat<71.5);assert(b.events.includes('extinguish'));assert(b.effects.some(f=>f.type==='cooling'));
 b.toggleOverdrive();tick(b,35);assert.equal(b.thermal.destroyed,0);assert(b.thermal.inspect().maxHeat<20);
 assert.equal(turretStats(r.modules[3],r).targets,3);assert.equal(fleetStats(r).offensiveTurrets,2);
});
test('distant suppression does not cool guns; mount upgrades and foam improve actual coverage',()=>{
 const r=newRun(5);grant(r,'cooler');Object.assign(r.modules[3],{type:'cooler',level:1,x:4,y:-2});const b=new Battle(r);b.plan=[{time:99999,type:'drone',x:50}];b.toggleOverdrive();tick(b,6);assert(b.thermal.inspect().maxHeat>40);
 const old=turretStats(r.modules[3],r);grant(r,'suppression');r.modules[3].level=3;const upgraded=turretStats(r.modules[3],r);assert(upgraded.range>old.range);assert(upgraded.cooling>old.cooling);assert.equal(upgraded.targets,4);
});
test('thermal research takes time and only changes combat settings at the next launch',()=>{
 const r=newRun(4);grant(r,'fabrication');r.credits=1000;assert(beginResearch(r,'thermal_buffer').ok);assert.equal(r.research.active.remaining,30000);
 r.research.active.remaining=50;const b=new Battle(r);b.plan=[{time:99999,type:'drone',x:50}];b.update(.05);assert.equal(b.thermal.settings.grace,2.5);assert.equal(thermalSettings(r).grace,4);
 grant(r,...THERMAL_IDS);const s=thermalSettings(r);assert.equal(s.boost,1.65);assert.equal(s.heating,10.4);assert.equal(s.cooling,22.4);assert.equal(s.ignition,.5);assert.equal(s.explosion,.5);
});
test('difficulty budgets bounded safe bursts and installed cooling without following the combat toggle',()=>{
 const r=newRun(5),f=fleetStats(r);assert.equal(f.overdriveDps,f.sustainedDps*1.5);assert(f.overdriveAllowance>1&&f.overdriveAllowance<1.5);
 grant(r,'cooler');Object.assign(r.modules[3],{type:'cooler',level:3});const cooled=fleetStats(r);assert(cooled.overdriveAllowance>f.overdriveAllowance);assert.equal(cooled.sustainedDps,f.sustainedDps);
 const profile=waveDifficulty(r),b=new Battle(r);b.toggleOverdrive();tick(b,20);assert.deepEqual(b.difficulty,profile);b.toggleOverdrive();assert.deepEqual(b.difficulty,profile);
});
test('thermal randomness is deterministic, independent of renderer and enemy random stream, and pause freezes hazards',()=>{
 const a=arena(19),b=arena(19);a.b.toggleOverdrive();b.b.toggleOverdrive();tick(a.b,16);tick(b.b,16);
 assert.deepEqual(a.b.thermal.inspect(),b.b.thermal.inspect());assert.deepEqual(a.r,b.r);assert.equal(a.b.random(),b.b.random());
 const snap=clone([...a.b.thermal.states]);tick(a.b,0);for(let i=0;i<100;i++)a.b.update(0);assert.deepEqual([...a.b.thermal.states],snap);
});
test('version four stores thermal research and suppression mounts but never transient heat, with strict downgrade protection',()=>{
 const r=newRun(8);grant(r,...THERMAL_IDS);Object.assign(r.modules[3],{type:'cooler',level:2});const s={...emptyState(),run:r};assert.equal(s.version,11);assert(validState(s));
 for(const version of [1,2,3])assert(!validState({...s,version}));
 const old={...emptyState(),version:3,run:newRun(9)};delete old.run.support;delete old.run.mode;delete old.run.difficulty;assert(validState(old));const migrated=migrateState(old);assert.equal(migrated.version,11);assert.deepEqual(migrated.run,{...old.run,mode:'campaign',difficulty:'normal',support:{wing:0,repair:0,shield:0}});assert(!canReplace(migrated,old));
 assert(!validState({...s,run:{...r,heat:0}}));const invalid=clone(s);invalid.run.research.active={id:'suppression',remaining:65001};assert(!validState(invalid));
 const battle=new Battle(clone(r));battle.toggleOverdrive();tick(battle,3);assert(!('thermal' in battle.run));
});
