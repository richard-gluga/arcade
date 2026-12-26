import test from 'node:test';
import assert from 'node:assert/strict';
import '../progression.js';
const P=globalThis.StrikeProgression;
const memory=()=>{const data=new Map();return{getItem:key=>data.get(key),setItem:(key,value)=>data.set(key,value)};};
test('new pilots must earn their first upgrade; payment, ranks, and ship ownership persist',()=>{
 const storage=memory(),s=new P.Store(storage);assert.equal(s.profile.credits,0);assert.equal(s.purchase(0,'reactor').ok,false);s.earn(250);
 assert.deepEqual(s.purchase(0,'reactor'),{ok:true,cost:220,rank:1});assert.equal(s.profile.credits,30);
 assert.equal(s.purchase(0,'reactor').ok,false);assert.equal(s.profile.ships[0].reactor,1);
 const loaded=new P.Store(storage);assert.equal(loaded.profile.credits,30);assert.equal(P.stats(loaded.profile,0).damage,1.1);assert.equal(P.stats(loaded.profile,1).damage,1);
});
test('every permanent upgrade charges exact tier prices and refuses rank overflow',()=>{
 for(const u of P.upgrades){const s=new P.Store(memory());s.earn(10000);if(u.requires)s.profile.ships[2][u.requires]=1;
  const before=s.profile.credits;for(let rank=0;rank<u.costs.length;rank++){const r=s.purchase(2,u.id);assert(r.ok);assert.equal(r.rank,rank+1);}
  assert.equal(s.profile.credits,before-u.costs.reduce((a,b)=>a+b,0));const wallet=s.profile.credits;assert.equal(s.purchase(2,u.id).ok,false);assert.equal(s.profile.credits,wallet);
 }
});
test('shield dependencies, invalid actions and malformed saves cannot create funds or invalid stats',()=>{
 const s=new P.Store(memory());assert.equal(s.purchase(0,'capacitor').ok,false);
 for(const ship of [-1,6,NaN,'0',.5])assert.equal(s.purchase(ship,'reactor').ok,false);
 assert.equal(s.purchase(0,'__proto__').ok,false);assert.equal(s.earn(-100),0);assert.equal(s.earn(NaN),0);
 const dirty=P.sanitize({version:1,credits:-10,lifetime:Infinity,highest:100,ships:[{reactor:99,plating:-4,aegis:'3'}],discovered:['arc','arc','unknown']});
 assert.equal(dirty.credits,0);assert.equal(dirty.highest,8);assert.equal(dirty.ships[0].reactor,5);assert.equal(dirty.ships[0].plating,0);assert.equal(dirty.ships[0].aegis,0);assert.deepEqual(dirty.discovered,['arc']);
 for(const raw of ['{broken','null','[]']){const storage=memory();storage.setItem(P.KEY,raw);const repaired=new P.Store(storage);assert.equal(repaired.profile.credits,0);repaired.earn(250);assert(repaired.purchase(0,'reactor').ok);assert.equal(new P.Store(storage).profile.credits,30);}
});
test('blocked storage keeps a working session; cleared incursions unlock sequentially',()=>{
 const s=new P.Store({getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}});assert.equal(s.persistent,false);s.earn(250);assert(s.purchase(1,'plating').ok);s.earn(50);assert.equal(s.profile.credits,100);
 s.finish(false,1);assert.equal(s.profile.highest,1);s.finish(true,1);assert.equal(s.profile.highest,2);s.finish(true,8);assert.equal(s.profile.highest,8);assert.equal(s.profile.flights,3);assert.equal(s.profile.wins,2);
});
test('all engineering ranks contribute to launch stats with meaningful upper bounds',()=>{
 const profile=P.fresh();for(const u of P.upgrades)profile.ships[1][u.id]=u.costs.length;const s=P.stats(profile,1);
 assert.deepEqual(s,{damage:1.5,rate:1.32,hull:4,shield:3,recharge:8.25,repair:2,speed:1.21,magnet:250,bounty:1.45,bombs:4,bombMax:6,level:3,signature:3});
});
test('refits offer three distinct unowned choices, reproduce a seed, and vary between seeds',()=>{
 const a=P.offers([],P.random(123)).map(r=>r.id),b=P.offers([],P.random(123)).map(r=>r.id);assert.deepEqual(a,b);
 assert.notDeepEqual(a,P.offers([],P.random(456)).map(r=>r.id));
 const seen=new Set();for(let seed=1;seed<=100;seed++){const choices=P.offers(['arc','chrono','aegis'],P.random(seed));assert.equal(choices.length,3);assert.equal(new Set(choices.map(r=>r.id)).size,3);assert(choices.every(r=>!['arc','chrono','aegis'].includes(r.id)));choices.forEach(r=>seen.add(r.id));}assert.equal(seen.size,15);
});

test('balance update preserves saved credits, installed ranks and unlocked incursions',()=>{
 const storage=memory(),old={version:1,credits:975,lifetime:3400,flights:12,wins:5,highest:6,ships:[{reactor:4,plating:3,signature:2},{aegis:2},{}],discovered:['arc','chrono']};storage.setItem(P.KEY,JSON.stringify(old));
 const s=new P.Store(storage);assert.equal(s.profile.credits,975);assert.equal(s.profile.highest,6);assert.equal(s.profile.ships[0].reactor,4);assert.equal(s.profile.ships[0].signature,2);assert.equal(s.profile.ships[1].aegis,2);assert.deepEqual(s.profile.discovered,old.discovered);
 assert.equal(s.purchase(0,'reactor').ok,false);assert.equal(s.profile.credits,975);
});
