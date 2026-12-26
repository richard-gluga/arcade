import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,addTrack,addTown,addTrain,quoteTrack,removeTrack,bypassTrack,route,tick,chooseUpgrade,townCapacity} from '../core.js';
import {buySupply,buildStructure,upgradeTown,expansionPlan,foundTown,connectTown} from '../economy.js';
import {emptyState,validState,normalize,mergeRecords,canReplace} from '../progress.js';
const connected=()=>{const s=newRun('standard',21);addTrack(s,0,1);addTrack(s,0,2);return s;};
const unchanged=(s,action)=>{const before=structuredClone(s);assert.equal(action().ok,false);assert.deepEqual(s,before);};
test('deliveries earn income exactly once, with prompt, town and trading-hall bonuses',()=>{
  for(const [age,level,hall,income] of [[5,1,false,8],[30,1,false,6],[5,3,true,13],[30,2,true,10]]){
    const s=connected();s.towns[0].level=level;s.towns[0].buildings=hall?['trading_hall']:[];s.trains[0].cargo=[{to:0,age}];const before=s.coins;
    const events=tick(s,.05);assert.equal(s.coins,before+income);assert.equal(events.find(e=>e.type==='arrival').income,income);
    const loaded=normalize({...emptyState(),run:s}).run;tick(loaded,.05);assert.equal(loaded.coins,s.coins);assert(validState({...emptyState(),run:loaded}));
  }
});
test('cash rewards are part of the saved contract, streak and weekly transitions',()=>{
  const s=connected();s.combo=7;s.delivered=7;s.contract={start:0,target:8,reward:false};s.trains[0].cargo=[{to:0,age:0}];const before=s.coins;
  tick(s,.05);assert.equal(s.coins,before+8+20+30);const loaded=normalize({...emptyState(),run:s}).run;tick(loaded,.05);assert.equal(loaded.coins,s.coins);
  loaded.phase='upgrade';assert(chooseUpgrade(loaded,'bridge'));assert.equal(loaded.coins,s.coins+40);assert(!chooseUpgrade(loaded,'bridge'));assert.equal(loaded.coins,s.coins+40);
});
test('track quotes buy only missing materials and failed construction spends nothing',()=>{
  const s=connected();addTown(s);s.rails=1;s.bridges=0;s.coins=1000;const quote=quoteTrack(s,1,3),before=s.coins;
  assert(quote.ok&&quote.bridge);assert.equal(quote.cashCost,(quote.cost-1)*5+65);assert(addTrack(s,1,3).ok);assert.equal(s.coins,before-quote.cashCost);assert.equal(s.rails,0);assert.equal(s.bridges,0);
  const paid=s.coins,id=s.tracks.at(-1).id;assert(removeTrack(s,id).ok);assert.equal(s.coins,paid);assert.equal(s.rails,quote.cost);assert.equal(s.bridges,1);assert(addTrack(s,1,3).ok);assert.equal(s.coins,paid,'rebuilding reuses refunded supplies');
  s.bypasses=0;assert(bypassTrack(s,s.tracks[0].id).ok);assert.equal(s.coins,paid-55);unchanged(s,()=>bypassTrack(s,s.tracks[0].id));
  addTown(s);s.coins=0;s.rails=0;unchanged(s,()=>addTrack(s,0,4));
});
test('workshop purchases are atomic, bounded, and cannot duplicate buildings',()=>{
  const s=connected();s.coins=10000;assert(buySupply(s,'engine').ok);assert.equal(s.trains.length,3);assert.equal(s.coins,9905);
  for(const kind of ['warehouse','depot','trading_hall']){assert(buildStructure(s,0,kind).ok);unchanged(s,()=>buildStructure(s,0,kind));}
  assert(upgradeTown(s,0).ok);assert(upgradeTown(s,0).ok);assert.equal(townCapacity(s.towns[0]),32);assert(upgradeTown(s,0).ok);assert(upgradeTown(s,0).ok);assert.equal(townCapacity(s.towns[0]),44);unchanged(s,()=>upgradeTown(s,0));
  s.rails=250;unchanged(s,()=>buySupply(s,'rails'));while(s.trains.length<64)addTrain(s);unchanged(s,()=>buySupply(s,'engine'));
  unchanged(s,()=>buySupply(s,'__proto__'));unchanged(s,()=>buildStructure(s,1,'constructor'));
  s.coins=0;unchanged(s,()=>buySupply(s,'bridge'));unchanged(s,()=>upgradeTown(s,1));unchanged(s,()=>buildStructure(s,1,'warehouse'));
  s.phase='upgrade';s.coins=1000;unchanged(s,()=>buySupply(s,'bridge'));assert(validState({...emptyState(),run:s}));
});
test('warehouses and town expansion relieve queue pressure, depots improve travel and dwell',()=>{
  const s=newRun('standard',21),town=s.towns[0];town.parcels=Array.from({length:12},()=>({to:1,age:0}));town.pressure=20;
  assert(buildStructure(s,0,'warehouse').ok);tick(s,.1);assert(town.pressure<20);assert.equal(townCapacity(town),20);assert(validState({...emptyState(),run:s}));
  const plain=connected(),depot=structuredClone(plain);depot.towns[0].buildings=['depot'];tick(plain,.05);tick(depot,.05);tick(plain,.1);tick(depot,.1);assert(Math.abs(depot.trains[0].progress/plain.trains[0].progress-1.15)<.0001);
  const t=depot.trains[0];t.progress=.999;depot.towns[t.to].buildings=['depot'];tick(depot,.05);assert.equal(t.wait,.25);
});
test('found and connect quotes the complete cost without spending RNG, money or supplies',()=>{
  const s=connected();s.coins=1000;s.rails=0;s.bridges=0;const before=structuredClone(s),plan=expansionPlan(s);assert(plan.ok);assert.deepEqual(expansionPlan(s),plan);assert.deepEqual(s,before);
  assert.equal(plan.cashCost,plan.townPrice+plan.cost*5+65);const rejected=structuredClone(s);rejected.coins=plan.cashCost-1;unchanged(rejected,()=>foundTown(rejected));
  const receipt=foundTown(s);assert(receipt.ok);assert.equal(s.coins,before.coins-plan.cashCost);assert.equal(s.towns.length,4);assert.equal(s.tracks.length,3);assert(route(s,0,3));assert.equal(s.towns[3].x,plan.town.x);assert(validState({...emptyState(),run:s}));
  const unconnected=newRun();unconnected.coins=10000;unchanged(unconnected,()=>foundTown(unconnected));assert(connectTown(unconnected,1).ok);assert(connectTown(unconnected,2).ok);assert(foundTown(unconnected).ok);
  while(unconnected.towns.length<64){unconnected.coins=10000;assert(foundTown(unconnected).ok);}unchanged(unconnected,()=>foundTown(unconnected));
});
test('currency and buildings remain a coherent snapshot, and old profiles cannot overwrite newer profiles',()=>{
  const a={...emptyState(),run:connected()},b=structuredClone(a);assert(buildStructure(a.run,0,'warehouse').ok);b.records.standard=20;
  const merged=mergeRecords(a,b);assert.deepEqual(merged.run,a.run);assert.equal(merged.records.standard,20);assert.equal(merged.run.coins,60);assert.equal(b.run.coins,120);
  assert.equal(canReplace(a,{version:1}),false);assert.equal(canReplace({version:1},a),true);
  for(const mutate of [s=>s.run.coins=-1,s=>s.run.coins=1.5,s=>s.run.coins=10000001,s=>s.run.towns[0].level=6,s=>s.run.towns[0].buildings=['warehouse','warehouse'],s=>s.run.towns[0].buildings=['bank'],s=>s.version=1]){const bad=structuredClone(a);mutate(bad);assert.equal(validState(bad),false);}
});
