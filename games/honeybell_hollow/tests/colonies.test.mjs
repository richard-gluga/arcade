import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../core.js';
import {validState,normalizeState,canReplace} from '../contract.js';
import {freshColonies} from '../honeybell-colonies.js';
const setup=(role='worker')=>{const s=g.emptyState();g.startShift(s,role);s.honey=1000;s.life.seeds=50;s.world.found=[12,14,16,18];s.world.returned=[12,14,16,18];Object.assign(s.run,{x:g.COLONY_SITES[0].x,z:g.COLONY_SITES[0].z});return s;};
const action=(s,a,i=0)=>g.frontierColonyAction(s,a,i);
const seconds=(s,n)=>{const events=[];for(let t=0;t<n*20;t++)events.push(...g.tickColonies(s,.05));return events;};
test('founding spends honey and seeds exactly once, requires a returned flower and caps young colonies',()=>{
 const s=setup(),start=structuredClone(s);s.world.returned=[];assert.equal(action(s,'found'),null);s.world.returned=start.world.returned;s.life.seeds=5;assert.equal(action(s,'found'),null);s.life.seeds=50;s.run.x=0;assert.equal(action(s,'found'),null);// Only positions belong in the run.
 s.run=start.run;assert.equal(action(s,'found').type,'colony_found');assert.equal(s.honey,860);assert.equal(s.life.seeds,44);assert.equal(action(s,'found'),null);assert.equal(s.merit,0);assert.equal(s.training.xp,0);
 for(const i of [1,2]){s.run.x=g.COLONY_SITES[i].x;s.run.z=g.COLONY_SITES[i].z;assert.equal(!!action(s,'found',i),i===1);}assert.ok(validState(s));
});
test('every class can gather frontier nectar and deliver supplies; reserves and resources have bounds',()=>{
 for(const role of ['worker','scout','fighter']){const s=setup(role);action(s,'found');s.run.x=g.colonyGarden(0).x;s.run.z=g.colonyGarden(0).z;assert.equal(g.prompt(s).kind,'colony_forage');assert.equal(g.interact(s).amount,2);s.run.cooldown=0;assert.equal(g.interact(s),null);seconds(s,26);s.run.cooldown=0;assert.equal(g.interact(s).amount,2);s.run.x=g.COLONY_SITES[0].x;s.run.z=g.COLONY_SITES[0].z;assert.equal(action(s,'supply').type,'colony_supply');assert.equal(s.run.bag,0);assert.equal(s.colonies.sites[0].deliveries,1);assert.equal(action(s,'supply'),null);assert.ok(validState(s));}
});
test('warned raids can be guarded, fighter guards cost less, and missed raids damage the new colony',()=>{
 for(const role of ['worker','fighter']){const s=setup(role);action(s,'found');const p=s.colonies.sites[0];assert.equal(action(s,'guard'),null);const events=seconds(s,76);assert.equal(events.filter(e=>e.type==='colony_warning').length,1);s.run.energy=100;assert.equal(action(s,'guard').type,'colony_guard');assert.equal(s.run.energy,role==='fighter'?85:70);assert.equal(action(s,'guard'),null);seconds(s,111);assert.equal(p.health,65);assert.ok(p.food<35);assert.ok(validState(s));}
});
test('rain and night consume more supplies; neglect evacuates bees without refund or repeated loss events',()=>{
 const day=setup(),wet=setup();action(day,'found');action(wet,'found');wet.world.elapsed=270;seconds(day,10);seconds(wet,10);assert.ok(day.colonies.sites[0].food>wet.colonies.sites[0].food);
 const events=seconds(day,650);assert.equal(day.colonies.sites[0].phase,'evacuated');assert.equal(events.filter(e=>e.type==='colony_evacuate').length,1);assert.equal(day.honey,860);assert.equal(day.life.seeds,44);assert.equal(seconds(day,100).length,0);assert.ok(validState(day));
});
test('settlement needs three physical deliveries and healthy shelter; first establishment alone earns XP and growth',()=>{
 const s=setup();action(s,'found');const p=s.colonies.sites[0];p.age=240;p.health=39;p.raid=100;g.tickColonies(s,.05);assert.equal(p.phase,'settling');for(let n=0;n<3;n++){s.run.bag=4;action(s,'supply');}assert.equal(p.deliveries,3);const before={merit:s.merit,xp:s.training.xp,growth:s.colony.growth};
 // Tick through the actual core so score/XP settlement takes the normal event path.
 const events=g.tick(s,.05);assert.equal(events.filter(e=>e.type==='colony_establish').length,1);assert.equal(p.phase,'established');assert.equal(s.merit,before.merit+150);assert.equal(s.training.xp,before.xp+80);assert.equal(s.colony.growth,before.growth+8);assert.ok(g.colonyRefuge(s));assert.ok(validState(s));
 seconds(s,600);assert.equal(p.surplus,40);const merit=s.merit;assert.equal(action(s,'collect').type,'colony_collect');assert.equal(s.merit,merit);assert.equal(action(s,'collect'),null);action(s,'evacuate');action(s,'found');p.age=240;p.deliveries=3;g.tick(s,.05);assert.equal(s.merit,merit);assert.equal(s.training.xp,before.xp+80);assert.equal(s.colony.growth,before.growth+8);assert.ok(validState(s));
});
test('rest has an early food cost; independent colonies offer guarded travel only from their own door or home',()=>{
 const s=setup();action(s,'found');const p=s.colonies.sites[0];s.run.health=1;s.run.energy=1;action(s,'rest');assert.equal(p.food,45);assert.equal(s.run.health,3);assert.equal(action(s,'travel'),null);p.age=240;p.deliveries=3;g.tick(s,.05);assert.equal(action(s,'travel').type,'colony_travel');assert.equal(s.run.x,-5);action(s,'travel');assert.equal(s.run.x,g.COLONY_SITES[0].x);s.run.x=0;s.run.z=0;assert.equal(action(s,'travel'),null);assert.ok(validState(s));
});
test('v8 migration preserves all progress, freezes clocks across restore and rejects malformed or downgraded colony saves',()=>{
 const old=setup();old.version=8;delete old.colonies;const original=structuredClone(old),s=normalizeState(old);assert.equal(s.version,9);assert.deepEqual(old,original);assert.deepEqual(s.colonies,freshColonies());assert.equal(canReplace(s,old),false);action(s,'found');seconds(s,60);const saved=structuredClone(s);assert.deepEqual(normalizeState(saved),saved);assert.deepEqual(normalizeState(normalizeState(saved)),saved);
 for(const mutate of [v=>v.colonies.sites.push({}),v=>v.colonies.focus=4,v=>v.colonies.sites[0].food=101,v=>v.colonies.sites[0].health=NaN,v=>v.colonies.sites[0].phase='established',v=>v.colonies.sites[0].deliveries=4,v=>v.colonies.sites[0].raid=-1,v=>v.colonies.sites[0].extra='private',v=>v.world.returned=[]]){const b=structuredClone(saved);mutate(b);assert.equal(validState(b),false);}
 s.run.phase='complete';const frozen=structuredClone(s.colonies);g.tick(s,1000);assert.deepEqual(s.colonies,frozen);assert.ok(validState(s));
});

test('indoor rest freezes a young colony and all four sites can establish through real supplies and guards',()=>{const s=setup();action(s,'found');s.run.x=-5;s.run.z=2;const v=g.enterHive(s),before=structuredClone(s.colonies);for(let n=0;n<400;n++)g.tickHive(s,v,.05);assert.deepEqual(s.colonies,before);for(let i=0;i<4;i++){const site=g.COLONY_SITES[i];s.run.x=site.x;s.run.z=site.z;if(i)action(s,'found',i);const c=s.colonies.sites[i];for(let n=0;n<(site.seconds+1)*20;n++){s.world.elapsed+=.05;if(c.deliveries<3||c.food<45||c.health<70){s.run.bag=4;action(s,'supply',i);}if(c.raid<=25){s.run.energy=100;action(s,'guard',i);}g.tickColonies(s,.05);}assert.equal(c.phase,'established');assert.ok(validState(s));}assert.equal(s.colonies.sites.filter(c=>c.phase==='established').length,4);});

test('reviewed evacuation can recall remote pioneers without refunding supplies',()=>{const s=setup();action(s,'found');s.run.x=-5;s.run.z=2;assert.equal(action(s,'evacuate').type,'colony_evacuate');assert.equal(s.colonies.sites[0].phase,'evacuated');assert.equal(s.honey,860);assert.equal(action(s,'evacuate'),null);assert.ok(validState(s));});
