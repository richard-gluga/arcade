import test from 'node:test';
import assert from 'node:assert/strict';
import '../balance.js';
import '../progression.js';
const B=globalThis.StrikeBalance,P=globalThis.StrikeProgression;
const fresh=()=>({supplyKills:0,level:1,pickups:[],player:{hp:3,maxHp:5},bombs:2,bombMax:4});
test('the opening is stable, then combat pressure increases smoothly and stays bounded',()=>{
 assert.deepEqual(B.pressure(0),B.pressure(18));
 for(let t=0;t<100;t++){const a=B.pressure(t),b=B.pressure(t+1);for(const k of ['fire','bullets','armor']){assert(b[k]>=a[k]);assert(b[k]-a[k]<.005);}}
 assert.deepEqual(B.pressure(80),{fire:1.3,bullets:1.12,armor:1.12});assert.deepEqual(B.pressure(800),B.pressure(80));
});
test('difficulty and incursion raise challenge and rewards with stronger late armor growth',()=>{
 for(let depth=1;depth<=8;depth++){const modes=['easy','normal','hard'].map(m=>B.settings(m,depth));for(const k of ['armor','fire','bullets','boss','credits'])assert(modes[0][k]<modes[1][k]&&modes[1][k]<modes[2][k]);
 if(depth>1){const a=B.settings('normal',depth-1),b=B.settings('normal',depth);for(const k of ['armor','fire','bullets','credits'])assert(b[k]>a[k]);}}
 assert(B.settings('normal',8).armor-B.settings('normal',7).armor>B.settings('normal',2).armor-B.settings('normal',1).armor);
 assert.equal(B.clearBonus('normal',1),100);assert.equal(B.clearBonus('hard',1),120);
});
test('supplies are finite milestones, cargo gives one item, and healthy full ships get no waste',()=>{
 const g=fresh(),drops=[];
 for(let i=1;i<=120;i++){
  const type=B.supplyForKill(g,'scout');if(type)drops.push(type);
  if([22,50,80].includes(i)){const cargo=B.supplyForKill(g,'cargo');if(cargo)drops.push(cargo);}
  for(const item of drops.splice(0)){g.collected??=[];g.collected.push(item);if(item==='power')g.level++;if(item==='heal')g.player.hp++;if(item==='bomb')g.bombs++;}
 }
 assert.equal(g.collected.filter(t=>t==='power').length,4);assert(g.collected.length<=7);assert.equal(g.level,5);
 g.player.hp=g.player.maxHp;g.bombs=g.bombMax;assert.equal(B.supplyForKill(g,'cargo'),null);assert.equal(B.supplyForKill(g,'boss'),null);
 const burst=fresh();let count=0;for(let i=0;i<400;i++){const type=B.supplyForKill(burst,'scout');if(type){count++;burst.pickups.push({type,life:11});}}assert(count<=4);
});
test('uncollected cores reserve missing levels; expired cores allow a later cargo recovery',()=>{
 const g=fresh();g.level=4;g.player.hp=5;g.bombs=4;
 assert.equal(B.supplyForKill(g,'cargo'),'power');g.pickups=[{type:'power',life:11}];assert.equal(B.supplyForKill(g,'cargo'),null);
 g.pickups[0].life=0;assert.equal(B.supplyForKill(g,'cargo'),'power');
});
test('a strong first clear buys one damage rank; top ranks require several early clears',()=>{
 const store=new P.Store(null),reactor=P.upgrades.find(u=>u.id==='reactor');assert.equal(store.profile.credits,0);assert(!store.purchase(0,'reactor').ok);
 store.earn(600);assert(store.purchase(0,'reactor').ok);assert(!store.purchase(0,'reactor').ok);assert(reactor.costs.at(-1)>600*3);
 assert(P.upgrades.every(u=>u.costs[0]>=140&&u.costs.every((cost,i)=>!i||cost>u.costs[i-1])));
});
