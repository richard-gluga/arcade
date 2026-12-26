import test from 'node:test';
import assert from 'node:assert/strict';
import '../progression.js';
import '../drones.js';
const P=globalThis.StrikeProgression,D=globalThis.StrikeDrones;
const memory=()=>{const data=new Map();return{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};};
test('old saves retain their economy and ship upgrades without gaining a free companion',()=>{
 const old={version:1,credits:975,lifetime:3400,highest:6,flights:12,wins:5,ships:[{reactor:4},{signature:2},{}],discovered:['drone','overclock']};
 const p=P.sanitize(old);assert.equal(p.credits,975);assert.equal(p.highest,6);assert.equal(p.ships[0].reactor,4);assert.equal(p.ships[1].signature,2);assert.deepEqual(new Set(p.discovered),new Set(old.discovered));
 assert.deepEqual(p.droneLoadouts,[null,null,null,null,null,null]);assert(Object.values(p.drones).every(r=>r===0));assert.equal(D.create(p,0,{x:300,y:740}),null);
});
test('drone purchases charge each tier once, share ownership, and persist independent ship loadouts',()=>{
 const storage=memory(),s=new P.Store(storage);assert.equal(s.purchaseDrone(0,'wasp').ok,false);s.earn(20000);
 let spent=0;
 for(const d of P.droneTypes){for(const [i,cost]of d.costs.entries()){assert.deepEqual(s.purchaseDrone(0,d.id),{ok:true,cost,rank:i+1});spent+=cost;}
  assert.equal(s.purchaseDrone(0,d.id).ok,false);
 }
 assert.equal(s.profile.credits,20000-spent);assert.equal(s.profile.droneLoadouts[0],'wasp','buying another drone should not replace an occupied bay');
 assert(s.equipDrone(1,'prism'));assert(s.equipDrone(2,'halo'));assert(s.equipDrone(0,null));
 const loaded=new P.Store(storage);assert.deepEqual(loaded.profile.droneLoadouts,[null,'prism','halo',null,null,null]);assert.equal(loaded.profile.drones.comet,3);assert.equal(loaded.profile.credits,20000-spent);
 const d=D.create(loaded.profile,1,{x:300,y:740});assert.equal(d.id,'prism');assert.equal(d.rank,3);
});
test('unowned equipment, invalid requests, and malformed drone saves are rejected',()=>{
 const s=new P.Store(memory());s.earn(5000);const wallet=s.profile.credits;
 for(const ship of[-1,6,.5,NaN,'0']){assert.equal(s.purchaseDrone(ship,'wasp').ok,false);assert.equal(s.equipDrone(ship,'wasp'),false);}
 for(const id of['unknown','__proto__','constructor',null])assert.equal(s.purchaseDrone(0,id).ok,false);
 assert.equal(s.equipDrone(0,'wasp'),false);assert.equal(s.profile.credits,wallet);
 const p=P.sanitize({version:1,drones:{wasp:99,prism:-2,halo:'3',comet:2.9},droneLoadouts:['wasp','halo','__proto__']});
 assert.deepEqual(p.drones,{wasp:3,prism:0,comet:2,halo:0});assert.deepEqual(p.droneLoadouts,['wasp',null,null,null,null,null]);
});
test('limited storage still allows session purchases; combat snapshots cannot change midflight',()=>{
 const s=new P.Store({getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}});s.earn(5000);s.purchaseDrone(0,'halo');
 const d=D.create(s.profile,0,{x:300,y:740});s.purchaseDrone(0,'halo');s.equipDrone(0,null);
 assert.equal(d.rank,1);assert.equal(d.id,'halo');assert.equal(d.timer,8);assert.equal(s.persistent,false);
});
