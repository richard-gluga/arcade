import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../engine.js';
import * as O from '../operations.js';
import {emptyState,validBattle} from '../progress.js';
import {readPlayPrefs,writePlayPrefs,medalProgress,missionTargets,fieldStatus,PLAY_PREFS_KEY} from '../briefing.js';

test('ability availability explains actual money, ammo, cooldown, heat and installation limits without mutation',()=>{
 const s=E.enableOperations(E.newBattle({map:'rift',fog:false}));s.units=[];const mage=E.spawn(s,'mage',0,5,4);E.spawn(s,'guardian',1,7,4);const before=E.copy(s);
 assert(E.abilityStatus(s,mage,'chain').ready);assert.deepEqual(s,before);
 s.credits[0]=100;assert.match(E.abilityStatus(s,mage,'chain').reason,/700 more/);s.credits[0]=10000;mage.ammo=0;assert.match(E.abilityStatus(s,mage,'chain').reason,/ammunition/);mage.ammo=3;mage.cooldown=1;assert.match(E.abilityStatus(s,mage,'chain').reason,/1 own turn/);
 s.turn=1;const builder=E.spawn(s,'supply',1,10,4);assert(E.ability(s,builder.id,'shield',10,3).ok);builder.acted=false;assert(E.ability(s,builder.id,'shield',10,5).ok);builder.acted=false;assert.match(E.abilityStatus(s,builder,'shield').reason,/Both shield/);
 const tank=s.units.find(u=>u.type==='guardian');tank.heat=2;assert.match(E.abilityStatus(s,tank,'overclock').reason,/primed/);tank.acted=true;assert.match(E.abilityStatus(s,tank,'overclock').reason,/Cooling/);
});
test('special installations and boss parts cannot absorb or join ordinary troops',()=>{
 const s=E.enableOperations(E.newBattle({map:'rift',fog:false}));s.units=[];const unit=E.spawn(s,'sentinel',0,5,4),turret=E.spawn(s,'sentinel',0,6,4);turret.kind='turret';turret.hp=40;E.spawn(s,'adept',1,16,4);
 assert(!E.canJoin(unit,turret));assert(!E.reachable(s,unit).has('6,4'));assert(!E.move(s,unit.id,6,4).ok);turret.kind='regular';assert(E.canJoin(unit,turret));assert(E.move(s,unit.id,6,4).ok);assert(validBattle(s));
});
test('automatic repairs count toward the economy medal while repair-all is atomic and respects deployment',()=>{
 const s=O.newOperation({seed:44});s.units=[];const u=E.spawn(s,'guardian',0,2,7);u.hp=50;E.spawn(s,'adept',1,21,7);s.turn=1;s.ops.spent=11900;E.endTurn(s);assert.equal(u.hp,70);assert(s.ops.spent>12000);assert.equal(medalProgress(s)[2].status,'Missed');assert(validBattle(s));
 const c=O.createCampaign(emptyState());c.roster[0].hp=0;c.roster[0].deployed=false;c.roster[1].hp=20;c.reserve=1;const old=E.copy(c);assert(!O.repairArmy(c).ok);assert.deepEqual(c,old);c.reserve=12000;assert(O.repairArmy(c).ok);assert(c.roster.every(u=>u.hp===100));assert(!c.roster[0].deployed);assert(!O.repairArmy(c).ok);c.active='breach';c.roster[0].hp=40;assert(!O.repairArmy(c).ok);
});
test('mission navigation and medal status distinguish objectives, live goals and settled rewards',()=>{
 for(const team of [0,1]){const c=O.createCampaign(emptyState(),team);c.cleared=['breach'];let s=O.newOperation({mode:'campaign',mission:'rescue',campaign:c});assert.equal(missionTargets(s).length,3);assert.match(missionTargets(s)[0].label,/awaiting rescue/);assert.equal(missionTargets(s)[2].x,team?21:2);assert.match(fieldStatus(s).value,/0\/2/);assert.equal(medalProgress(s)[2].status,'On track');s.units.find(u=>u.kind==='prisoner').hp=30;assert.equal(medalProgress(s)[2].status,'Missed');s.winner=1-team;s.reason='Rescue failed';assert(medalProgress(s).every(m=>m.status==='Not earned'));}
 const s=O.newOperation({seed:72,modifier:'storm'});assert.equal(fieldStatus(s),null);s.day=2;assert.match(fieldStatus(s).value,/day 3/);assert.equal(fieldStatus(s).urgent,true);
});
test('device pace preference is bounded, storage failure tolerant and isolated from saves and audio',()=>{
 const data=new Map([['hexsteel:audio:v1','preserved'],['hexsteel:guest:v1','untouched']]),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
 assert.equal(readPlayPrefs(storage).pace,'standard');data.set(PLAY_PREFS_KEY,'broken');assert.equal(readPlayPrefs(storage).pace,'standard');writePlayPrefs(storage,{pace:'swift'});assert.equal(readPlayPrefs(storage).pace,'swift');assert.equal(data.get('hexsteel:audio:v1'),'preserved');assert.equal(data.get('hexsteel:guest:v1'),'untouched');writePlayPrefs(storage,{pace:'invalid'});assert.equal(readPlayPrefs(storage).pace,'standard');const blocked={getItem:()=>{throw Error();},setItem:()=>{throw Error();}};assert.equal(readPlayPrefs(blocked).pace,'standard');assert.doesNotThrow(()=>writePlayPrefs(blocked,{pace:'swift'}));
});
