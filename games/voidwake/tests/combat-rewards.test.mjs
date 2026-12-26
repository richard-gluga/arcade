import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,command,tick} from '../core.js';
import {normalize,validState,emptyState} from '../progress.js';
import {encounterLoot,veterancy,FACTION_SALVAGE} from '../combat-rewards.js';
import {TECH} from '../content.js';
import {defaultBay} from '../operations.js';

function meet(s,kind){
 s.nodes[1].type='hostile';s.nodes[1].enemy=kind;s.nodes[1].resolved=false;s.director.crisis=null;s.encounter=null;s.travel=null;s.location=0;
 assert(command(s,'course',1));s.travel.progress=.99999;s.director.clock=60;tick(s,.05);assert.equal(s.encounter.kind,kind);assert(command(s,'encounter','fight'));
}
function win(s,kind){meet(s,kind);s.encounter.hp=0;const events=[];tick(s,.05,(type,data)=>events.push({type,data}));return events.find(e=>e.type==='victory').data;}
test('each faction pays a real victory, recovers a usable blueprint and opens its hidden discipline',()=>{
 for(const kind of Object.keys(FACTION_SALVAGE)){
  const s=newRun(731),forecast=encounterLoot(s,kind),receipt=win(s,kind);
  assert.equal(receipt.blueprint,forecast.blueprint);assert(s.deck.blueprints.includes(receipt.blueprint));assert.equal(receipt.xp,100);assert.equal(veterancy(s).name,'Blooded');assert.equal(veterancy(s).xp,100);assert.equal(receipt.promoted,true);
  if(forecast.discovery)assert(s.discoveries.includes(forecast.discovery));assert.equal(s.relics.length,forecast.relic?1:0);
  const alloy=s.alloy;assert(command(s,'construct',{id:receipt.blueprint,room:defaultBay(receipt.blueprint)}));assert(s.alloy<alloy);assert(!s.tech.includes(receipt.blueprint),'salvage is not a free installed upgrade');
  for(let i=0;i<3000&&!s.tech.includes(receipt.blueprint);i++){s.director.clock=60;tick(s,.05);}assert(s.tech.includes(receipt.blueprint));assert(validState({...emptyState(),run:s}));
 }
});
test('blueprints never duplicate installed, active research or construction; exhausted salvage becomes data',()=>{
 const s=newRun(2);s.research={id:'lasers',progress:1};assert.equal(encounterLoot(s,'raider').blueprint,'missiles');
 s.deck.blueprints.push('missiles');assert(command(s,'construct',{id:'missiles',room:'weapons'}));assert.equal(encounterLoot(s,'raider').blueprint,'flak');
 s.deck.blueprints.push('flak');const before=s.data,r=win(s,'raider');assert.equal(r.blueprint,null);assert(r.data>=105);assert(s.data>=before+105);assert.equal(s.research.id,'lasers');assert.equal(s.deck.build.id,'missiles');assert(validState({...emptyState(),run:s}));
});
test('victory settles once, reports capped resources honestly and escape grants no combat XP or loot',()=>{
 const s=newRun(8);meet(s,'raider');s.alloy=99999;s.data=99999;s.fuel=150;s.encounter.hp=0;const events=[];tick(s,.05,(type,data)=>events.push({type,data}));const receipt=events.find(e=>e.type==='victory').data;
 assert.deepEqual([receipt.alloy,receipt.data,receipt.fuel],[0,0,0]);assert.equal(s.victories,1);const b=[...s.deck.blueprints],score=s.score;for(let i=0;i<50;i++)tick(s,.05,(type,data)=>events.push({type,data}));assert.equal(events.filter(e=>e.type==='victory').length,1);assert.deepEqual(s.deck.blueprints,b);assert.equal(s.score,score);
 const fled=newRun(8);meet(fled,'wraith');assert(command(fled,'encounter','flee'));fled.encounter.escape=.99999;for(let i=0;i<10&&fled.encounter;i++)tick(fled,.05);assert.equal(fled.encounter,null);assert.equal(veterancy(fled).xp,0);assert.deepEqual(fled.deck.blueprints,[]);
});
test('veterancy improves actual batteries, repair work and research and survives the existing save format',()=>{
 const rookie=newRun(123),veteran=newRun(123);veteran.victories=7;
 const saved={...emptyState(),run:veteran};assert(validState(saved));assert.deepEqual(veterancy(normalize(saved).run),veterancy(veteran));assert.equal(veterancy(veteran).name,'Veteran');
 for(const s of [rookie,veteran]){s.systems.reactor.health=50;command(s,'research','alloy');for(let i=0;i<100;i++){s.director.clock=60;tick(s,.05);}}
 assert(veteran.systems.reactor.health>rookie.systems.reactor.health);assert(veteran.research.progress>rookie.research.progress);
 const losses=[];for(const victories of [0,7]){const s=newRun(123);s.victories=victories;meet(s,'titan');s.encounter.shield=0;s.encounter.weaponClock=0;const hp=s.encounter.hp;tick(s,.05);losses.push(hp-s.encounter.hp);}assert(losses[1]>losses[0]);
 assert.equal(veterancy({...veteran,victories:2178}).level,5);
 for(const f of Object.values(FACTION_SALVAGE))for(const id of f.blueprints)assert(TECH[id]);
});
