import test from 'node:test';import assert from 'node:assert/strict';
import * as E from '../engine.js';import * as O from '../operations.js';
import {emptyState,validState,validBattle,canReplace,operationRows,operationDeposits,buildTerrain} from '../progress.js';import {UNITS,mapFor,key} from '../data.js';
function field(){const s=E.enableOperations(E.newBattle({map:'rift',fog:false}));s.units=[];return s;}
const state=b=>({...O.ensureExpansion(emptyState()),battle:b});
test('seeded fronts reproduce terrain, resources and enemies; every seed retains connected crossings',()=>{
 for(const seed of [1,2,3,123,20261025,4294967295]){const a=O.newOperation({seed}),b=O.newOperation({seed});assert.deepEqual(a,b);assert(validState(state(a)));const rows=operationRows(seed);assert.equal(rows.length,16);assert(rows.every(r=>r.length===24));assert.equal(operationDeposits(seed).length,8);const scout=E.spawn(a,'scout',0,9,7);assert(E.reachable(a,scout).has(key(14,7)));}
 assert.notDeepEqual(operationRows(100),operationRows(101));assert.notDeepEqual(operationDeposits(100),operationDeposits(101));assert.notDeepEqual(O.newOperation({seed:100}).units,O.newOperation({seed:101}).units);
 const a=O.newOperation({mode:'daily',seed:20261025,player:1,fog:false,modifier:'scarcity'}),b=O.newOperation({mode:'daily',seed:20261025});assert.deepEqual(a,b);assert.equal(O.dailySeed(new Date('2026-10-25T23:59:59Z')),20261025);assert.equal(O.dailySeed(new Date('2026-10-26T00:00:00Z')),20261026);
});
test('chain preview matches three actual hits; costs and cooldown prevent duplicate casts',()=>{
 const s=field(),mage=E.spawn(s,'mage',0,3,4),foes=[E.spawn(s,'guardian',1,5,4),E.spawn(s,'adept',1,6,4),E.spawn(s,'mage',1,7,4)];E.spawn(s,'adept',1,16,4);
 const before=E.copy(s),p=E.previewAbility(s,mage.id,'chain',5,4);assert.equal(p.impacts.length,3);assert.deepEqual(s,before);
 const r=E.ability(s,mage.id,'chain',5,4);assert(r.ok);for(const hit of r.impacts)assert.equal(s.units.find(u=>u.id===hit.id).hp,100-hit.damage);assert.equal(mage.hp,100);assert.equal(mage.ammo,2);assert.equal(s.credits[0],14200);assert.equal(mage.cooldown,2);assert(!E.ability(s,mage.id,'chain',5,4).ok);assert(validBattle(s));
 E.endTurn(s);E.endTurn(s);assert.equal(E.abilityTargets(s,mage,'chain').length,0);E.endTurn(s);E.endTurn(s);assert(E.abilityTargets(s,mage,'chain').length>0);
});
test('overclock trades stronger fire for HP and a full cooling turn',()=>{
 const s=field();s.turn=s.player=1;const a=E.spawn(s,'guardian',1,5,5),b=E.spawn(s,'titan',0,6,5);E.spawn(s,'adept',0,1,4);const plain=E.forecast(s,a,b).dealt;
 assert(E.ability(s,a.id,'overclock',a.x,a.y).ok);assert(!a.acted);assert(E.forecast(s,a,b).dealt>plain);assert(!E.ability(s,a.id,'overclock',a.x,a.y).ok);assert(E.attack(s,a.id,b.id).ok);assert.equal(a.heat,3);const hp=a.hp;E.endTurn(s);E.endTurn(s);assert.equal(a.heat,2);assert(a.acted);assert.equal(a.hp,Math.max(1,hp-8));E.endTurn(s);E.endTurn(s);assert.equal(a.heat,1);assert(!a.acted);assert(validBattle(s));
});
test('shield networks reduce damage without stacking; turrets use ammo and cannot move',()=>{
 const s=field();s.turn=s.player=1;const builder=E.spawn(s,'supply',1,5,4),ally=E.spawn(s,'guardian',1,6,4),enemy=E.spawn(s,'guardian',0,7,4);const before=E.damage(s,enemy,ally);
 assert(E.ability(s,builder.id,'shield',5,3).ok);assert(E.damage(s,enemy,ally)<before);builder.acted=false;assert(E.ability(s,builder.id,'shield',4,4).ok);const shielded=E.damage(s,enemy,ally);assert.equal(shielded,Math.max(1,Math.round(before*.7)));builder.acted=false;assert.equal(E.abilityTargets(s,builder,'shield').length,0);
 s.credits[1]=15000;assert(E.ability(s,builder.id,'turret',5,5).ok);const turret=s.units.find(u=>u.kind==='turret');turret.acted=false;assert.equal(E.reachable(s,turret).size,1);assert(E.canAttack(s,turret,enemy));const ammo=turret.ammo;assert(E.attack(s,turret.id,enemy.id).ok);assert.equal(turret.ammo,ammo-1);assert(validBattle(s));
});
test('freezing, fire, demolished bridges, rebuilding and cover alter actual terrain rules',()=>{
 const s=field(),mage=E.spawn(s,'mage',0,7,3),tank=E.spawn(s,'guardian',0,7,4);E.spawn(s,'adept',1,16,4);
 assert.equal(E.moveCost('guardian',8,3,s),Infinity);assert(E.ability(s,mage.id,'freeze',8,3).ok);assert.equal(E.moveCost('guardian',8,3,s),1);assert.equal(E.moveCost('frigate',8,3,s),Infinity);assert(E.move(s,tank.id,8,3).ok);
 for(let i=0;i<4;i++)E.endTurn(s);assert.equal(E.terrainAt(s,8,3),'ice');assert(validBattle(s));
 tank.acted=tank.moved=false;assert(E.move(s,tank.id,7,3).ok===false); // occupied mage
 assert(E.move(s,tank.id,9,3).ok===false); // unfrozen water
 assert(E.move(s,tank.id,8,4).ok);E.endTurn(s);assert.equal(E.terrainAt(s,8,3),'water');
 s.turn=0;tank.acted=false;tank.moved=false;assert(!E.ability(s,tank.id,'demolish',8,4).ok);tank.x=7;tank.y=4;assert(E.ability(s,tank.id,'demolish',8,4).ok);assert.equal(E.moveCost('guardian',8,4,s),Infinity);
 const builder=E.spawn(s,'supply',0,8,5);assert(E.ability(s,builder.id,'rebuild',8,4).ok);assert.equal(E.moveCost('guardian',8,4,s),1);builder.acted=false;builder.x=6;builder.y=5;assert(E.ability(s,builder.id,'fortify',7,5).ok);assert.equal(E.terrainAt(s,7,5),'barricade');assert.equal(E.moveCost('guardian',7,5,s),2);assert(validBattle(s));
 const pyro=E.spawn(s,'gunship',0,3,5),victim=E.spawn(s,'adept',1,4,5);assert(E.ability(s,pyro.id,'demolish',4,5).ok);E.endTurn(s);assert.equal(victim.hp,90);assert.equal(E.terrainAt(s,4,5),'fire');for(let i=0;i<3;i++)E.endTurn(s);assert.equal(E.terrainAt(s,4,5),'rubble');assert(validBattle(s));
});
test('rift previews are free, transport cargo follows, and salvage can be paid only once',()=>{
 const s=field(),mage=E.spawn(s,'mage',0,4,4),ally=E.spawn(s,'guardian',0,5,4),enemy=E.spawn(s,'adept',1,6,4);E.spawn(s,'adept',1,16,4);
 assert(E.abilityTargets(s,mage,'rift').some(p=>p.unit===ally.id));const snapshot=E.copy(s);assert(E.previewAbility(s,mage.id,'rift',7,5,ally.id));assert.deepEqual(s,snapshot);assert(E.ability(s,mage.id,'rift',7,5,ally.id).ok);assert.equal(ally.x,7);assert(ally.moved&&!ally.acted);
 enemy.hp=1;ally.x=5;ally.y=4;assert(E.attack(s,ally.id,enemy.id).ok);const wreck=s.ops.wrecks[0],builder=E.spawn(s,'supply',0,6,5),bank=s.credits[0];assert(wreck);assert(E.ability(s,builder.id,'salvage',wreck.x,wreck.y).ok);assert(s.credits[0]>bank);builder.acted=false;assert(!E.ability(s,builder.id,'salvage',wreck.x,wreck.y).ok);assert(validBattle(s));
});
test('campaign branches, mission objectives and boss wards work for either faction',()=>{
 for(const team of [0,1]){const p=emptyState(),c=O.createCampaign(p,team);assert(!O.unlocked(c,'hold'));assert(!O.newOperation({mode:'campaign',mission:'citadel',campaign:c}));
  c.cleared=['breach'];assert(O.unlocked(c,'convoy')&&O.unlocked(c,'rescue'));assert(!O.unlocked(c,'hold'));
  p.battle=O.newOperation({mode:'campaign',mission:'convoy',campaign:c});let s=p.battle;const crew=s.units.find(u=>u.kind==='civilian');assert(validState(p));crew.x=team?2:21;crew.y=11;E.checkVictory(s);assert.equal(s.winner,team);O.settleOperation(p,s);assert(O.unlocked(c,'hold'));
  s=p.battle=O.newOperation({mode:'campaign',mission:'rescue',campaign:c});const prisoners=s.units.filter(u=>u.kind==='prisoner');for(const [i,u]of prisoners.entries()){u.kind='civilian';s.ops.rescued.push(u.id);u.x=team?21:2;u.y=i?8:6;}E.checkVictory(s);assert.equal(s.winner,team);O.settleOperation(p,s);
  s=p.battle=O.newOperation({mode:'campaign',mission:'hold',campaign:c});s.day=7;E.checkVictory(s);assert.equal(s.winner,null);s.day=8;E.checkVictory(s);assert.equal(s.winner,team);O.settleOperation(p,s);
  s=p.battle=O.newOperation({mode:'campaign',mission:'citadel',campaign:c});const core=s.units.find(u=>u.kind==='boss-core'),ward=s.units.find(u=>u.kind==='boss-shield'),attacker=s.units.find(u=>u.team===team&&u.type==='sentinel');const protectedDamage=E.damage(s,attacker,core);E.remove(s,ward,team);assert(E.damage(s,attacker,core)>protectedDamage*3);E.remove(s,core,team);E.checkVictory(s);assert.equal(s.winner,team);assert(validState(p));O.settleOperation(p,s);assert(validState(p));
 }
});
test('mission failure, retreat recovery, veteran upgrades and settlement are durable and idempotent',()=>{
 const p=emptyState(),c=O.createCampaign(p),s=p.battle=O.newOperation({mode:'campaign',mission:'breach',campaign:c});const u=s.units.find(u=>u.roster===1);u.hp=41;u.xp=65;const lost=s.units.find(u=>u.roster===2);E.remove(s,lost,1);s.winner=0;s.reason='Command spire captured';const reserve=c.reserve;
 const r=O.settleOperation(p,s);assert(r.won);assert(c.reserve>reserve);assert.equal(c.roster[0].hp,41);assert.equal(c.roster[0].xp,65);assert.equal(c.roster[1].hp,0);const settled=E.copy(p);assert.equal(O.settleOperation(p,s),null);assert.deepEqual(p,settled);assert(O.manageVeteran(c,'bulwark',1).ok);assert(O.manageVeteran(c,'repair',2).ok);assert.equal(c.roster[1].hp,100);assert(O.manageVeteran(c,'hire','mage').ok);assert(validState(p));
 c.cleared=['breach'];p.battle=O.newOperation({mode:'campaign',mission:'convoy',campaign:c});E.remove(p.battle,p.battle.units.find(u=>u.kind==='civilian'),1);E.checkVictory(p.battle);assert.equal(p.battle.winner,1);const money=c.reserve;O.settleOperation(p,p.battle);assert.equal(c.reserve,money+6000);assert(!c.cleared.includes('convoy'));assert(validState(p));
});
test('storm forecast damages the same squares; limited supplies and bounded daily medals persist',()=>{
 const p=O.ensureExpansion(emptyState()),s=p.battle=O.newOperation({mode:'warfront',seed:22,modifier:'storm'});s.day=2;const [danger]=E.hazardTiles(s),u=s.units[0];s.units=s.units.filter(v=>v.id===u.id||v.x!==danger.x||v.y!==danger.y);u.x=danger.x;u.y=danger.y;u.hp=100;s.turn=1;E.endTurn(s);assert.equal(s.day,3);assert.equal(u.hp,85);assert(validBattle(s));
 const lean=O.newOperation({modifier:'scarcity'});assert.equal(lean.credits[0],9000);assert.equal(E.income(lean,0),2500);
 for(let seed=1;seed<=18;seed++){p.battle=O.newOperation({mode:'daily',seed});p.battle.winner=0;p.battle.reason='Army eliminated';p.battle.merit[0]=seed*100;O.settleOperation(p,p.battle);assert.equal(O.settleOperation(p,p.battle),null);}assert.equal(p.warfront.history.length,14);assert.equal(p.warfront.best,1800);assert(validState(p));
});
test('v4 preserves legacy saves, rejects downgrades and malformed operation data without throwing',()=>{
 const legacy=emptyState();legacy.battle=E.newBattle();assert(validState(legacy));const p=O.ensureExpansion(E.copy(legacy));assert(validState(p));assert(!canReplace(p,legacy));p.battle=O.newOperation({seed:81});assert(validState(p));
 for(const mutate of [s=>s.battle.ops=null,s=>s.battle.ops.edits=[null],s=>s.battle.properties=[null],s=>s.battle.ops.seed=NaN,s=>s.battle.units[0].xp=1000,s=>s.battle.units[0].kind='cheat',s=>s.warfront.history=[{}],s=>s.campaign={team:0},s=>s.battle.ops.wrecks=[{x:99,y:0,amount:1}]]){const broken=E.copy(p);mutate(broken);assert.equal(validState(broken),false);}
});
test('ice over a demolished bridge melts back to water; cover cannot become a foundation',()=>{
 const s=field(),tank=E.spawn(s,'guardian',0,7,4),mage=E.spawn(s,'mage',0,7,3);E.spawn(s,'adept',1,16,4);
 assert(E.ability(s,tank.id,'demolish',8,4).ok);assert(E.ability(s,mage.id,'freeze',8,4).ok);assert(validBattle(s));for(let n=0;n<4;n++)E.endTurn(s);assert.equal(E.terrainAt(s,8,4),'water');assert(validBattle(s));
 const b=O.newOperation({seed:1,fog:false}),builder=b.units.find(u=>u.type==='supply'&&u.team===0),cell=E.buildTargets(b,builder,'factory')[0];assert(cell);assert(E.ability(b,builder.id,'fortify',cell.x,cell.y).ok);builder.acted=false;assert(!E.buildTargets(b,builder,'factory').some(p=>p.x===cell.x&&p.y===cell.y));assert(validBattle(b));
});
test('rift carries embarked infantry and overcomes enemy foundations through the normal rules',()=>{
 const s=O.newOperation({seed:1,fog:false});s.units=[];const mage=E.spawn(s,'mage',0,4,7),carrier=E.spawn(s,'supply',0,5,7),cargo=E.spawn(s,'adept',0,5,7);cargo.embarked=carrier.id;E.spawn(s,'adept',1,21,7);s.industry.sites=[{x:6,y:7,type:'factory',owner:1,remaining:2}];assert(validBattle(s));
 assert(E.ability(s,mage.id,'rift',6,7,carrier.id).ok);assert.deepEqual([cargo.x,cargo.y],[6,7]);assert.equal(cargo.embarked,carrier.id);assert.equal(s.industry.sites.length,0);assert(validBattle(s));
});
test('disembarking a caravan on extraction completes the escort immediately',()=>{
 const p=emptyState(),c=O.createCampaign(p);c.cleared=['breach'];const s=p.battle=O.newOperation({mode:'campaign',mission:'convoy',campaign:c,fog:false}),crew=s.units.find(u=>u.kind==='civilian');s.units=s.units.filter(u=>u.id===crew.id||u.x!==21||u.y!==11);const carrier=E.spawn(s,'barge',0,21,12);crew.x=21;crew.y=12;crew.embarked=carrier.id;assert(E.unload(s,carrier.id,crew.id,21,11).ok);assert.equal(s.winner,0);assert(validState(p));
});
test('challenge records distinguish all settings and recreate the complete battle',()=>{
 const p=O.ensureExpansion(emptyState());for(const commander of ['hunter','warden']){const s=p.battle=O.newOperation({seed:77,commander,modifier:'scarcity',player:1,fog:false,difficulty:'relaxed'});s.winner=1;s.reason='Army eliminated';O.settleOperation(p,s);}assert.equal(p.warfront.history.length,2);assert(validState(p));const r=p.warfront.history[0];assert.deepEqual(O.newOperation({...r}),O.newOperation({seed:77,commander:'warden',modifier:'scarcity',player:1,fog:false,difficulty:'relaxed'}));
});
test('maximum expansion snapshot fits the guarded 64 KiB limit with full armies and histories',()=>{
 const p=O.ensureExpansion(emptyState()),c=O.createCampaign(p);c.reserve=999999;while(c.roster.length<16)assert(O.manageVeteran(c,'hire','supply').ok);
 for(let seed=1;seed<=14;seed++){const b=p.battle=O.newOperation({seed});b.winner=0;b.reason='Army eliminated';O.settleOperation(p,b);}
 const s=p.battle=O.newOperation({seed:4294967295});s.units=[];s.nextId=999000;s.industry.loads=[];
 for(let i=0;i<100;i++){const u=E.spawn(s,'supply',i<50?0:1,i%24,Math.floor(i/24));Object.assign(u,{xp:999,roster:99999,specialty:'pathfinder'});s.industry.loads.push({unit:u.id,amount:6000});s.ops.wrecks.push({x:u.x,y:u.y,amount:5000});}
 for(let y=0;y<16;y++)for(let x=0;x<24;x++){if(E.propertyAt(s,x,y))continue;if(s.industry.sites.length<16&&buildTerrain('factory',x,y,s.map,s.ops.seed)&&!E.depositAt(s,x,y)){s.industry.sites.push({x,y,type:'factory',owner:s.industry.sites.length<8?0:1,remaining:2});continue;}if(s.ops.edits.length<128)s.ops.edits.push({x,y,type:'barricade',ttl:0});}
 assert(validState(p));assert(Buffer.byteLength(JSON.stringify(p))<65536);
});
test('seeded AI matches finish with legal orders and restorable snapshots',()=>{
 for(const seed of [31,72,901]){const s=O.newOperation({seed,modifier:seed===72?'storm':'clear'});let count=0;while(s.winner===null&&count++<3500){const r=E.aiStep(s);assert(r.ok,`${seed}: ${count}`);assert(validBattle(s),`${seed}: ${count} ${r.type}`);}assert.notEqual(s.winner,null);}
});
