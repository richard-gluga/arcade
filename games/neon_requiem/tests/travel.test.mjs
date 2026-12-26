import test from 'node:test';
import assert from 'node:assert/strict';
import {WORLD,ROUTES,TOWNS,routesFrom,planTravel,routeTo,destinationStatus,movedProfile} from '../travel.js';
import {AREAS,walkable} from '../core.js';
import {contract,readCheckpoint,checkpointAt} from '../checkpoints.js';
const legacy=quest=>readCheckpoint({...contract.legacyEmptyState(),started:true,quest,credits:321,potions:7});

test('world catalogue contains all five settlements, six main dungeons and optional Memorial Line',()=>{
  assert.equal(TOWNS.length,5);assert.equal(Object.keys(WORLD).length,26);
  for(const route of Object.values(ROUTES)){
    assert(WORLD[route.from]&&WORLD[route.to]);assert(route.point&&route.arrival);
    const reached=new Set([route.to]),queue=[route.to];for(const area of queue)for(const next of Object.values(ROUTES).filter(r=>r.from===area))if(!reached.has(next.to)){reached.add(next.to);queue.push(next.to);}
    assert(reached.has(route.from),`${route.id} has a return path through the manual graph`);
  }
  for(const [id,scene]of Object.entries(AREAS))for(const pos of [scene.spawn,...Object.values(scene.entries??{})])assert(walkable(id,pos.x,pos.y),`${id} arrival is on its floor`);
});

test('travel rechecks the actual departure and changes only the settled location',()=>{
  const profile=legacy(2),original=structuredClone(profile),route=planTravel(profile,'gate',AREAS);
  const moved=movedProfile(profile,route,AREAS);assert.equal(moved.profile.area,'reactor');assert.deepEqual(profile,original);
  const {area,x,y,...rest}=moved.profile,{area:oldArea,x:oldX,y:oldY,...old}=profile;assert.deepEqual(rest,old);
  const saved=checkpointAt(moved.profile,moved.profile),restored=readCheckpoint(JSON.parse(JSON.stringify(saved)));
  assert.deepEqual(restored,moved.profile);assert.equal(planTravel(restored,'exit',AREAS).spawn.x,1250);
  assert.match(movedProfile({...profile,area:'clinic'},route,AREAS).reason,/not here/);
});

test('manual returns work without lift power and arrive beside the correct door',()=>{
  const ready=legacy(2);ready.campaign.power='off';
  for(const [area,id]of [['clinic','clinic_exit'],['reactor','exit'],['reactor_gallery','gallery_exit'],['reactor_heart','heart_exit']])assert.equal(planTravel({...ready,area},id,AREAS).reason,undefined);
  const fromHeart=planTravel({...ready,area:'reactor_heart'},'heart_exit',AREAS);assert.deepEqual(fromHeart.spawn,AREAS.reactor_gallery.entries.lift);
  assert.match(planTravel({...ready,area:'reactor_gallery'},'lift',AREAS).reason,/LIFT/);
  assert.equal(routeTo({...ready,area:'reactor_heart'},'clinic',AREAS).at(-1).id,'clinic');
});

test('journal paths use unlocked shortcuts and unavailable destinations explain their gates',()=>{
  const fresh=readCheckpoint(null);assert.equal(routeTo(fresh,'reactor_heart',AREAS),null);assert.match(destinationStatus(fresh,'switchyard',AREAS).reason,/clinic/);
  const ready=legacy(3);assert.equal(planTravel(ready,'switchyard',AREAS).area,'switchyard');assert.match(destinationStatus(ready,'brinewake',AREAS).reason,/rail connection/);
  assert.deepEqual(routeTo({...ready,area:'reactor_heart'},'clinic',AREAS).map(r=>r.id),['heart_exit','shortcut','exit','clinic']);
  assert.equal(planTravel({...ready,area:'reactor_gallery'},'shortcut',AREAS).spawn.x,1190);
  assert.equal(destinationStatus(ready,'__proto__',AREAS).available,false);
});

test('tram and ferry requirements are independent and cannot travel out of a dungeon',()=>{
  // Reserved future facts exercise graph semantics; NR-018 owns their save contract.
  const scenes=Object.fromEntries(Object.keys(WORLD).map(id=>[id,{spawn:{x:500,y:700}}])),ready=legacy(3);
  ready.journey={events:['tram_restored'],encounters:[]};
  assert.equal(planTravel(ready,'tram:switchyard',scenes).area,'switchyard');
  assert.equal(planTravel(ready,'tram:brinewake',scenes).area,'brinewake');
  assert.match(planTravel(ready,'tram:crownward',scenes).reason,/district/);
  assert.match(planTravel(ready,'ferry:brinewake',scenes).reason,/floodworks/);
  ready.journey.events.push('floodworks_restored');
  assert.equal(planTravel(ready,'ferry:glassroot',scenes).area,'glassroot');
  const reloaded=JSON.parse(JSON.stringify(ready));assert.deepEqual(planTravel(reloaded,'ferry:glassroot',scenes),planTravel(ready,'ferry:glassroot',scenes));
  assert(!routesFrom({...ready,area:'reactor_gallery'}).some(r=>r.mode!=='walk'));
  assert.match(planTravel(ready,'tram:unknown',scenes).reason,/not here/);
});
