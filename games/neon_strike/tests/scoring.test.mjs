import test from 'node:test';
import assert from 'node:assert/strict';
import '../scoring.js';
const S=globalThis.StrikeScoring;
const flight=()=>({scoring:S.create(),score:0,kills:0,chain:0,bestChain:0,chainTimer:0,multiplier:1,grazes:0,bombs:2,player:{hp:5,invuln:0},shipIndex:0,difficulty:'normal',depth:1,time:95});
const bullet=()=>({grazed:false,life:2});
const record=(extra={})=>({rules:1,ship:0,difficulty:'normal',depth:1,score:10000,rank:'B',won:true,chain:12,grazes:20,hits:3,novas:1,timeMs:100000,...extra});
const memory=()=>{const data=new Map();return{data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};};
test('tiers arrive every 8 kills; grazes sustain an existing chain without increasing its kill count',()=>{
 const g=flight();for(let i=0;i<8;i++)S.kill(g,100);assert.equal(g.score,900);assert.equal(g.multiplier,2);
 S.tick(g,4);const b=bullet();assert.equal(S.graze(g,b),50);assert.equal(g.chainTimer,1.2);assert.equal(g.chain,8);assert.equal(S.graze(g,b),0);
 for(let i=0;i<20;i++)S.graze(g,bullet());assert.equal(g.chainTimer,S.WINDOW);assert.equal(g.multiplier,2);
 S.tick(g,5);assert.equal(g.chain,0);assert.equal(g.multiplier,1);assert.equal(S.graze(g,bullet()),25);assert.equal(g.chainTimer,0);
 for(let i=0;i<80;i++)S.kill(g,100);assert.equal(g.multiplier,5);assert.equal(g.bestChain,80);
 assert.equal(g.score,Object.values(g.scoring.ledger).reduce((a,b)=>a+b,0));
});
test('dead rounds, invulnerability and completed fights cannot award repeat graze points',()=>{
 const g=flight();g.player.invuln=1;assert.equal(S.graze(g,bullet()),0);g.player.invuln=0;assert.equal(S.graze(g,{life:0}),0);g.victoryAt=99;assert.equal(S.graze(g,bullet()),0);g.victoryAt=0;S.finish(g,false);assert.equal(S.graze(g,bullet()),0);assert.equal(g.grazes,0);
});
test('shield impacts keep chains but void untouched; repairs cannot restore an S rank',()=>{
 const g=flight();S.kill(g,100);S.hit(g,true);assert.equal(g.chain,1);assert.equal(g.scoring.shieldHits,1);assert.equal(S.finish(g,true).rank,'B');assert.equal(g.scoring.ledger.clean,0);
 const hurt=flight();for(let i=0;i<16;i++)S.kill(hurt,100);S.hit(hurt,false);hurt.player.hp=5;assert.equal(hurt.chain,0);assert.equal(S.finish(hurt,true).rank,'A');assert.equal(hurt.scoring.ledger.clean,0);
});
test('the report accounts for every point and settlement cannot pay twice',()=>{
 const g=flight();for(let i=0;i<24;i++)S.kill(g,100);for(let i=0;i<25;i++)S.graze(g,bullet());g.foundry={precisionKills:2};S.award(g,'precision',800);S.award(g,'supplies',350);S.award(g,'nova',75);
 const result=S.finish(g,true),score=g.score;assert.equal(result.rank,'S');assert.equal(result.medals.length,5);assert.equal(g.scoring.ledger.clean,5000);assert.equal(g.scoring.ledger.clear,8500);assert.equal(score,Object.values(g.scoring.ledger).reduce((a,b)=>a+b,0));assert.equal(S.finish(g,true),result);assert.equal(S.award(g,'kills',999),0);assert.equal(g.score,score);
 const lost=flight();S.award(lost,'supplies',150);assert.equal(S.finish(lost,false).rank,'D');assert.equal(lost.score,150);
});
test('record validation rejects wrong versions, modes, negative/nonfinite/overflow scores and invalid timing',()=>{
 assert(S.valid(record()));for(const score of[0,-1,NaN,Infinity,1.5,1_000_000_001])assert(!S.valid(record({score})));
 for(const timeMs of[0,-1,NaN,Infinity,86400001])assert(!S.valid(record({timeMs})));
 for(const values of[{rules:2},{ship:6},{difficulty:'impossible'},{depth:9},{rank:'<script>'},{won:false},{grazes:-1}])assert(!S.valid(record(values)));
 assert.throws(()=>S.better(record(),record({depth:2})),/Incompatible/);assert.equal(S.better(null,null),null);
});
test('record comparison is deterministic, associative, commutative and idempotent, keeping winning metadata together',()=>{
 const runs=[record(),record({score:13000,rank:'D',won:false,hits:5}),record({score:13000,chain:30,timeMs:110000}),record({score:13000,chain:30,timeMs:95000})];
 for(const a of runs)for(const b of runs)for(const c of runs){assert.deepEqual(S.better(a,b),S.better(b,a));assert.deepEqual(S.better(a,a),a);assert.deepEqual(S.better(S.better(a,b),c),S.better(a,S.better(b,c)));}
 assert.deepEqual(runs.reduce(S.better,null),runs[3]);
});
test('local records refresh before writes, separate all route modes, preserve other progress and respect removal',()=>{
 const storage=memory();storage.setItem('neonstrike-best','999999');const a=new S.Records(storage),b=new S.Records(storage);a.submit(record({score:20000}));b.submit(record());assert.equal(a.get(0,'normal',1).score,20000);
 for(const ship of[0,1,2,3,4,5])for(const difficulty of['easy','normal','hard'])for(const depth of[1,2,8])a.submit(record({ship,difficulty,depth}));assert.equal(Object.keys(a.data.records).length,54);assert.equal(storage.getItem('neonstrike-best'),'999999');
 storage.data.delete(S.KEY);assert.equal(a.get(0,'normal',1),null);b.submit(record({score:5000}));assert.equal(a.get(0,'normal',1).score,5000);
 storage.setItem(S.KEY,'{broken');assert.equal(a.get(0,'normal',1),null);assert.equal(a.submit(record({score:NaN})),null);
});
test('storage denied or quota full keeps personal records available for the session',()=>{
 for(const storage of[{getItem(){throw Error('denied');},setItem(){throw Error('denied');}},{getItem(){return null;},setItem(){throw Error('quota');}}]){const s=new S.Records(storage);s.submit(record());assert.equal(s.persistent,false);assert.equal(s.get(0,'normal',1).score,10000);s.submit(record({score:12000}));assert.equal(s.get(0,'normal',1).score,12000);}
});
