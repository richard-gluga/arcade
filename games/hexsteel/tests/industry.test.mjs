import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../engine.js';
import {UNITS,MAPS,production} from '../data.js';
import {CRYSTAL_FIELDS,STARTING_REFINERIES,buildTerrain,emptyState,validState,validBattle,canReplace,recordsFromState} from '../progress.js';
const sandbox=(x=4,y=11)=>{const s=E.newBattle({fog:false});s.units=[];s.nextId=1;const u=E.spawn(s,'supply',0,x,y);E.spawn(s,'adept',1,27,6);return {s,u};};
const cycle=s=>{assert(E.endTurn(s).ok);assert(E.endTurn(s).ok);assert(validBattle(s));};
const valid=s=>assert(validState({...emptyState(),battle:s}));

test('new frontiers have symmetric finite seams, collectors and refineries without free income',()=>{
 for(const player of [0,1]){const s=E.newBattle({player});valid(s);assert.equal(s.industry.deposits.length,10);assert.equal(s.properties.length,28);assert.equal(E.income(s,player),5000);assert.equal(E.income(s,1-player),5000);assert.equal(s.units.filter(u=>u.type==='supply'&&u.team===player).length,1);
  for(const n of s.industry.deposits)assert(s.industry.deposits.some(m=>m.x===29-n.x&&m.y===n.y&&m.remaining===n.remaining));
  assert.equal(s.properties.filter(p=>p.type==='refinery'&&p.owner===player).length,1);
 }
 assert.equal(E.newBattle({map:'rift'}).industry,undefined);assert.equal(E.newBattle({industry:false}).industry,undefined);
});
test('move, harvest, carry, deliver: finite cargo becomes spendable only at a friendly drop-off',()=>{
 const {s,u}=sandbox(),credits=s.credits[0],node=E.depositAt(s,4,10);
 assert(!E.harvest(s,u.id).ok);assert(E.move(s,u.id,4,10).ok);assert.equal(E.harvest(s,u.id).amount,3000);assert(u.acted);assert.equal(node.remaining,15000);assert.equal(E.cargoAmount(s,u),3000);assert.equal(s.credits[0],credits);assert(!E.harvest(s,u.id).ok);assert(!E.deliver(s,u.id).ok);valid(s);
 cycle(s);assert.equal(E.harvest(s,u.id).amount,3000);assert.equal(E.cargoAmount(s,u),6000);cycle(s);assert.equal(E.harvestAmount(s,u),0);assert(E.move(s,u.id,3,10).ok);assert(E.canDeliver(s,u));const before=s.credits[0];assert.equal(E.deliver(s,u.id).amount,6000);assert.equal(s.credits[0],before+6000);assert.equal(E.cargoAmount(s,u),0);assert.equal(s.industry.loads.length,0);assert.deepEqual(s.merit,[0,0]);valid(s);
});
test('harvest scales with HP, stops at cargo capacity and permanently depletes seams',()=>{
 const {s,u}=sandbox(4,10);u.hp=41;assert.equal(E.harvest(s,u.id).amount,1500);u.acted=false;s.industry.loads[0].amount=5900;assert.equal(E.harvest(s,u.id).amount,100);u.acted=false;assert(!E.harvest(s,u.id).ok);s.industry.loads=[];E.depositAt(s,4,10).remaining=73;assert.equal(E.harvest(s,u.id).amount,73);assert.equal(E.depositAt(s,4,10).remaining,0);u.acted=false;assert(!E.harvest(s,u.id).ok);valid(s);
});
test('delivery obeys ownership, bank cap, action state, embarkation and actual occupancy',()=>{
 const {s,u}=sandbox(3,10);s.industry.loads.push({unit:u.id,amount:3000});const refinery=E.propertyAt(s,3,11);
 refinery.owner=1;assert(!E.canDeliver(s,u));refinery.owner=0;const enemy=E.spawn(s,'adept',1,3,11);assert(!E.canDeliver(s,u));s.units=s.units.filter(a=>a!==enemy);
 s.turn=1;assert(!E.deliver(s,u.id).ok);s.turn=0;u.embarked=99;assert(!E.deliver(s,u.id).ok);u.embarked=null;s.credits[0]=999999;assert(!E.deliver(s,u.id).ok);s.credits[0]=999950;assert.equal(E.deliver(s,u.id).amount,49);assert.equal(E.cargoAmount(s,u),2951);assert.equal(s.credits[0],999999);assert(!E.deliver(s,u.id).ok);valid(s);
 u.acted=false;u.x=2;u.y=6;s.credits[0]=100;assert(E.canDeliver(s,u));assert.equal(E.deliver(s,u.id).amount,2951);valid(s);
});
test('placement is pure, charges only the committed foundation and rejects illegal plans',()=>{
 const {s,u}=sandbox(6,10),before=E.copy(s),targets=E.buildTargets(s,u,'factory');assert(targets.some(p=>p.x===6&&p.y===11));assert.deepEqual(s,before);
 for(const [type,x,y]of [['hq',6,11],['__proto__',6,11],['factory',6,9],['factory',6,10],['factory',4,10],['port',6,11],['factory',-1,10],['factory',20,10]]){assert(!E.construct(s,u.id,type,x,y).ok);assert.deepEqual(s,before);}
 const blocker=E.spawn(s,'adept',0,6,11);assert(!E.construct(s,u.id,'factory',6,11).ok);s.units=s.units.filter(a=>a!==blocker);s.credits[0]=7999;assert(!E.construct(s,u.id,'factory',6,11).ok);s.credits[0]=15000;
 assert(E.construct(s,u.id,'factory',6,11).ok);assert.equal(s.credits[0],7000);assert(u.acted);assert.equal(s.industry.sites[0].remaining,2);assert(!E.construct(s,u.id,'factory',5,10).ok);assert.equal(s.credits[0],7000);assert.equal(E.recruit(s,'adept',6,11).ok,false);assert.deepEqual(s.merit,[0,0]);valid(s);
});
test('construction advances on owner turns; finished foundries produce, earn income and repair',()=>{
 const {s,u}=sandbox(6,10);E.construct(s,u.id,'factory',6,11);E.endTurn(s);assert.equal(s.industry.sites[0].remaining,2);E.endTurn(s);assert.equal(s.industry.sites[0].remaining,1);assert(!E.propertyAt(s,6,11));
 assert(E.move(s,u.id,9,10).ok);E.wait(s,u.id);E.endTurn(s);assert.equal(s.industry.sites[0].remaining,1);const before=s.credits[0],r=E.endTurn(s);assert.equal(r.completed[0].type,'factory');assert.equal(s.industry.sites.length,0);assert.equal(E.income(s,0),6000);assert.equal(s.credits[0],before+6000);assert.equal(E.terrainAt(s,6,11),'factory');
 const recruit=E.recruit(s,'guardian',6,11);assert(recruit.ok);const tank=s.units.find(u=>u.id===recruit.unit);assert(tank.acted);tank.hp=50;tank.fuel=5;tank.ammo=0;cycle(s);assert.equal(tank.hp,70);assert.equal(tank.fuel,70);assert.equal(tank.ammo,9);valid(s);
});
test('refineries finish in one own turn, accept cargo and repair without adding passive income',()=>{
 const {s,u}=sandbox(6,10);assert(E.construct(s,u.id,'refinery',6,11).ok);cycle(s);assert.equal(E.income(s,0),5000);assert.equal(E.terrainAt(s,6,11),'refinery');assert.equal(production('refinery').length,0);s.industry.loads.push({unit:u.id,amount:2000});assert(E.deliver(s,u.id).ok);cycle(s);assert(E.move(s,u.id,6,11).ok);E.wait(s,u.id);u.hp=50;cycle(s);assert.equal(u.hp,70);valid(s);
});
test('sky gates and harbors enforce terrain, unlock their rosters and update naval pathfinding',()=>{
 for(const [type,x,y,tx,ty,recruit]of [['airport',6,10,6,11,'fighter'],['port',8,18,9,18,'submarine']]){
  const {s,u}=sandbox(x,y);assert.equal(buildTerrain(type,tx,ty),true);const before=E.moveCost(recruit,tx,ty,s);if(type==='port')assert.equal(before,Infinity);
  assert(E.construct(s,u.id,type,tx,ty).ok);cycle(s);cycle(s);s.credits[0]=50000;assert.equal(E.moveCost(recruit,tx,ty,s),1);assert(E.recruit(s,recruit,tx,ty).ok);valid(s);
 }
 for(const [type,x,y]of [['port',8,17],['port',8,19],['factory',8,18],['airport',6,9],['refinery',5,11]])assert(!buildTerrain(type,x,y));
});
test('enemy occupation overruns foundations; finished structures can be captured',()=>{
 const {s,u}=sandbox(6,10);assert(E.construct(s,u.id,'factory',6,11).ok);const enemy=E.spawn(s,'adept',1,7,11);E.endTurn(s);assert(E.move(s,enemy.id,6,11).ok);assert.equal(s.industry.sites.length,0);assert.equal(s.credits[0],7000);valid(s);
 const next=sandbox(6,10);E.construct(next.s,next.u.id,'refinery',6,11);cycle(next.s);const capturer=E.spawn(next.s,'adept',1,6,11);next.s.turn=1;assert(E.capture(next.s,capturer.id).ok);capturer.acted=false;assert(E.capture(next.s,capturer.id).complete);assert.equal(E.propertyAt(next.s,6,11).owner,1);valid(next.s);
});
test('destroyed collectors and carrier casualties remove their cargo without crediting it',()=>{
 const {s,u}=sandbox(6,10);s.industry.loads.push({unit:u.id,amount:6000});const enemy=E.spawn(s,'guardian',1,7,10);u.hp=1;s.turn=1;const bank=[...s.credits];assert(E.attack(s,enemy.id,u.id).ok);assert.equal(s.industry.loads.length,0);assert.deepEqual(s.credits,bank);valid(s);
 const next=sandbox(8,18),carrier=E.spawn(next.s,'barge',0,9,18);next.s.industry.loads.push({unit:next.u.id,amount:6000});assert.equal(E.move(next.s,next.u.id,9,18).type,'load');carrier.fuel=0;next.s.turn=1;E.endTurn(next.s);assert(!next.s.units.includes(next.u));assert.equal(next.s.industry.loads.length,0);valid(next.s);
});
test('a collector can carry crystals aboard a barge, but cannot nest a passenger transport',()=>{
 const {s,u}=sandbox(8,18),barge=E.spawn(s,'barge',0,9,18),passenger=E.spawn(s,'adept',0,8,17);s.industry.loads.push({unit:u.id,amount:2500});assert(E.move(s,passenger.id,8,18).ok);assert(!E.canLoad(s,u,barge));assert(!E.move(s,u.id,9,18).ok);assert.equal(E.cargoAmount(s,u),2500);valid(s);
});

test('structure limits include pending foundations and recalculate after loss',()=>{
 const {s,u}=sandbox(6,10),base=s.properties.length;
 for(let y=0;y<20&&s.properties.length<base+8;y++)for(let x=0;x<30&&s.properties.length<base+8;x++)if(buildTerrain('factory',x,y)&&!E.propertyAt(s,x,y)&&!E.depositAt(s,x,y))s.properties.push({x,y,type:'factory',owner:0,capture:20,capturer:null});
 assert.equal(E.ownedConstruction(s,0),8);assert.equal(E.buildTargets(s,u,'factory').length,0);s.properties.at(-1).owner=1;assert.equal(E.ownedConstruction(s,0),7);assert(E.construct(s,u.id,'factory',6,11).ok);assert.equal(E.ownedConstruction(s,0),8);valid(s);
});
test('v3 snapshots strictly validate nodes, cargo and construction; old battles remain readable and cannot downgrade v3',()=>{
 const {s,u}=sandbox(6,10);E.construct(s,u.id,'factory',6,11);s.industry.loads.push({unit:u.id,amount:3000});const state={...emptyState(),battle:s};assert(validState(state));
 const corrupt=[a=>a.version=4,a=>a.version=2,a=>a.battle.industry.extra=true,a=>a.battle.industry.deposits[0].remaining=18001,a=>a.battle.industry.deposits[0].x=7,a=>a.battle.industry.deposits.pop(),a=>a.battle.industry.loads[0].amount=6001,a=>a.battle.industry.loads[0].amount=0,a=>a.battle.industry.loads[0].unit=999,a=>a.battle.industry.loads.push({...a.battle.industry.loads[0]}),a=>a.battle.industry.sites[0].remaining=3,a=>a.battle.industry.sites[0].remaining=0,a=>a.battle.industry.sites[0].owner=-1,a=>a.battle.industry.sites[0].type='hq',a=>Object.assign(a.battle.industry.sites[0],{x:4,y:10}),a=>Object.assign(a.battle.industry.sites[0],{x:4,y:6}),a=>a.battle.industry.sites.push({...a.battle.industry.sites[0]}),a=>a.battle.properties.push({x:6,y:11,type:'hq',owner:0,capture:20,capturer:null})];
 for(const change of corrupt){const bad=E.copy(state);change(bad);assert(!validState(bad),change.toString());}
 for(const [version,map]of [[1,'rift'],[2,'rift'],[2,'frontier']]){const old={...emptyState(),version,battle:E.newBattle({map,industry:false})};assert(validState(old));assert(canReplace(old,state));assert(!canReplace(state,old));assert(validState({...old,version:3}));}
 assert.deepEqual(recordsFromState(state),{merit:0,victories:0});
});
test('AI collects, delivers and builds using shared turn and resource rules',()=>{
 for(const team of [0,1]){const {s,u}=sandbox(team?25:4,10);u.team=team;s.units[1].team=1-team;s.units[1].x=team?2:27;s.player=team;s.turn=team;s.day=2;const orders=[];
  for(let n=0;n<200&&!orders.includes('construct');n++){if(s.turn!==team){E.endTurn(s);continue;}const r=E.aiStep(s);assert(r.ok);orders.push(r.type);valid(s);}
  assert(orders.includes('harvest'),orders.join(','));assert(orders.includes('deliver'),orders.join(','));assert(orders.includes('construct'),orders.join(','));
 }
});
test('maximum industry snapshot stays inside the guarded 64 KiB limit',()=>{
 const s=E.newBattle();s.units=[];s.nextId=1;s.industry.loads=[];
 for(let i=0;i<100;i++){const u=E.spawn(s,'supply',i<50?0:1,i%30,Math.floor(i/30));s.industry.loads.push({unit:u.id,amount:6000});}
 for(let y=0;y<20&&s.industry.sites.length<16;y++)for(let x=0;x<30&&s.industry.sites.length<16;x++)if(buildTerrain('factory',x,y)&&!E.propertyAt(s,x,y)&&!E.depositAt(s,x,y))s.industry.sites.push({x,y,type:'factory',owner:s.industry.sites.length<8?0:1,remaining:2});
 valid(s);assert(Buffer.byteLength(JSON.stringify({...emptyState(),battle:s}))<64*1024);
});
