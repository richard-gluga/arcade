import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,greet,choose,endDay,nextDay,beginEvening,advanceEvening,buyUpgrade,walkable,findPath,standings,tick} from '../core.js';
import {lifestyleFor,lifestyleAtDawn,lifestyleProgress,LIFESTYLES,HAPPINESS} from '../lifestyle.js';
import {eveningScript,eveningArt} from '../after-hours.js';
import {validState,normalize} from '../progress.js';
import {STAFF_BAY} from '../content.js';
const payload=career=>({version:10,records:{month:0,sales:0,career:0},career});
const atTier=i=>Object.assign(newCareer(123),{totalEarned:LIFESTYLES[i].earned,totalSales:LIFESTYLES[i].sales,awards:0});

test('lifestyle milestones require earned money and durable sales or award achievements',()=>{
 assert.equal(lifestyleFor(null).tier,0);assert.equal(lifestyleFor(newCareer()).happiness,HAPPINESS);
 for(let i=1;i<LIFESTYLES.length;i++){
  const s=atTier(i),l=LIFESTYLES[i];assert.equal(lifestyleFor(s).tier,i);
  s.totalEarned=l.earned-1;assert(lifestyleFor(s).tier<i,'income threshold is real');
  s.totalEarned=l.earned;s.totalSales=l.sales-1;assert(lifestyleFor(s).tier<i,'performance threshold is real');
  s.totalSales=0;s.awards=l.awards;assert.equal(lifestyleFor(s).tier,i,'monthly awards are an alternate proof');
  s.totalEarned=l.earned-1;assert(lifestyleFor(s).tier<i,'awards cannot replace the income requirement');
 }
 const rich=newCareer();rich.wallet=999999;rich.monthEarned=999999;assert.equal(lifestyleFor(rich).tier,0,'wallet and monthly/account bests cannot invent career achievements');
});

test('clothes, cars, addresses and nights advance while happiness stays flat',()=>{
 const looks=LIFESTYLES.map((_,i)=>lifestyleFor(atTier(i)));
 for(const key of ['outfit','jacket','car','carColor','home','barActivity','homeActivity'])assert.equal(new Set(looks.map(l=>l[key])).size,5,key);
 assert.deepEqual(looks.map(l=>l.happiness),[42,42,42,42,42]);assert.equal(looks[4].next,null);
 for(let i=0;i<4;i++){const progress=lifestyleProgress(atTier(i));assert(progress.earnings>=0&&progress.earnings<100);assert(progress.proof>=0&&progress.proof<=100);}
});

test('earned possessions survive spending, month rollover, old saves and rendering without a schema change',()=>{
 const s=atTier(3);s.day=8;s.monthSales=6;s.wallet=3000;endDay(s);assert(buyUpgrade(s,'charm'));s.wallet=0;
 const before=structuredClone(s);assert.equal(lifestyleFor(s).tier,3);assert.deepEqual(s,before);
 assert(validState(payload(s)));const restored=normalize(payload(s));assert.equal(lifestyleFor(restored.career).tier,3);assert(!Object.hasOwn(restored.career,'lifestyle'));
 beginEvening(s,'home');for(let i=0;i<4;i++)advanceEvening(s);assert(nextDay(s));assert.equal(s.month,2);assert.equal(s.monthSales,0);assert.equal(lifestyleFor(s).tier,3);assert.equal(lifestyleFor(s).leader,false);
 const reset=payload(newCareer());reset.records={month:90000,sales:80,career:100};assert.equal(lifestyleFor(reset.career).tier,0,'retained personal bests do not restore a reset lifestyle');
});

test('the gold pin follows the actual monthly sales and commission tiebreak',()=>{
 const s=atTier(2);s.monthSales=5;s.monthEarned=5000;s.rivals[0].sales=5;s.rivals[0].earned=5000;
 assert.equal(standings(s)[0].id,0);assert.equal(lifestyleFor(s).leader,false);
 s.monthEarned++;assert.equal(lifestyleFor(s).leader,true);assert.equal(lifestyleFor(s).position,1);
 s.rivals[0].sales++;assert.equal(lifestyleFor(s).leader,false);assert.equal(lifestyleFor(s).tier,2);
 const empty=newCareer();empty.monthEarned=999;assert.equal(lifestyleFor(empty).leader,false,'no pin for a zero-sale month');
});

test('a genuine sale crosses a lifestyle milestone without extra debits or sale bonuses',()=>{
 const s=newCareer(123);s.totalSales=3;s.totalEarned=2900;s.wallet=100;s.monthSales=3;
 const c=s.customers[0];s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));
 for(const id of ['listen','bean','needs','numbers','none','close'])assert(choose(s,id));
 assert.equal(s.dialog.result,'sold');assert.equal(s.wallet,720);assert.equal(s.totalEarned,3520);assert.equal(lifestyleFor(s).tier,1);assert.equal(lifestyleAtDawn(s).tier,0);
 const snapshot=structuredClone(s);for(let i=0;i<10;i++){lifestyleFor(s);lifestyleProgress(s);}assert.deepEqual(s,snapshot,'appearance never changes the simulation or RNG');
});

test('the closing report detects bonuses and monthly awards as lifestyle progress once',()=>{
 const s=newCareer(123);s.day=8;s.totalEarned=11000;s.totalSales=14;s.monthSales=14;s.daily.sales=3;s.daily.earned=900;s.awards=0;
 assert.equal(lifestyleFor(s).tier,1);endDay(s);assert.equal(s.totalEarned,12850);assert.equal(s.awards,1);assert.equal(lifestyleFor(s).tier,2);assert.equal(lifestyleAtDawn(s).tier,1);
 const paid=s.totalEarned;assert.equal(endDay(s),false);assert.equal(s.totalEarned,paid);
});

test('luxury changes scenes and materialism jokes without fabricating customer sales or altering saved evenings',()=>{
 for(let i=0;i<5;i++)for(const venue of ['bar','home']){
  const s=atTier(i);endDay(s);beginEvening(s,venue);const before=structuredClone(s),story=eveningScript(s),art=eveningArt(venue,s);
  assert.equal(story.beats.length,4);assert.match(story.beats[1].text,/Zero sales/);assert.equal(story.lifestyle.happiness,42);
  if(i){assert.match(story.beats[3].text,/Happiness: still 42\/100/);assert(art.includes(`data-lifestyle-art="${i}"`));assert(art.includes(venue==='bar'?LIFESTYLES[i].bar:LIFESTYLES[i].home));}
  assert.deepEqual(s,before);assert(validState(payload(s)));assert.deepEqual(eveningScript(normalize(payload(s)).career),story);
 }
});

test('personal parking is physical scenery with a clear walking route, not sale stock',()=>{
 assert.equal(walkable(STAFF_BAY.x,STAFF_BAY.y),false);const path=findPath(650,710,240,960);assert(path.length);assert(path.every(p=>walkable(p.x,p.y)));
 const s=newCareer();assert.deepEqual(s.daily.stock,[3,3,3,3,3,3,...Array(12).fill(0)]);assert(!s.customers.some(c=>c.car>=6));
});

test('a legacy save standing in the new parking bay is moved onto a clear route',()=>{
 const s=newCareer(123);Object.assign(s.player,{x:STAFF_BAY.x,y:STAFF_BAY.y,tx:250,ty:960,target:0});
 tick(s,.016);assert(walkable(s.player.x,s.player.y),'the new parked car cannot trap an existing player');
 for(let i=0;i<120;i++)tick(s,.016);assert(s.player.x>200);
});
