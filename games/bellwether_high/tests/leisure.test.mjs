import test from 'node:test';
import assert from 'node:assert/strict';
import * as c from '../core.js';
import * as l from '../leisure.js';
import {Pastime} from '../pastimes.js';
import {place} from '../world.js';
import {emptyState,validState,normalize,canReplace,mergeRecords} from '../progress.js';
const snapshot=s=>({...emptyState(),life:s});
const valid=s=>assert(validState(snapshot(s)));
function go(s,id,minute=960){const p=place(id);if(p.type==='door')c.enter(s,id);else{s.room=null;s.x=p.x;s.y=p.y;}s.minute=minute;s.energy=100;}
function outside(s,id,minute){const p=place(id);s.room=null;s.x=p.x;s.y=p.y;s.minute=minute;s.energy=100;}
function rich(){const s=c.newLife(0,1);s.cash=900;s.knowledge=s.creativity=s.fitness=50;s.stats.harvests=3;for(const k in s.inventory)s.inventory[k]=10;s.done=['roof'];s.upgrades=['roof'];s.school.builds.roof=s.school.builds.mural=1;return s;}
test('profile 2 migrates coherently to city life and older clients cannot replace it',()=>{
 const old=snapshot(rich());old.version=2;delete old.life.leisure;delete old.life.exploration;delete old.life.atmosphere;delete old.life.saga;delete old.life.curios;delete old.life.oddities;delete old.life.wardrobe;old.life.school.skills.band.xp=65;assert(validState(old));const next=normalize(old);assert.equal(next.version,9);assert.equal(next.life.school.skills.band.xp,65);assert.equal(next.life.cash,900);assert.deepEqual(normalize(next),next);assert(canReplace(old,next));assert(!canReplace(next,old));
 const other=structuredClone(next);other.life.leisure.jobs.radio={step:1,choice:2,ready:2};other.life.cash=3;other.records.merit=500;const merged=mergeRecords(next,other);assert.deepEqual(merged.life,next.life);assert.equal(merged.records.merit,500);assert.equal(old.life.leisure,undefined);
 for(const mutate of [s=>s.life.leisure.photos=['clock','clock'],s=>s.life.leisure.photos=['unknown'],s=>s.life.leisure.outings.chess.count=10001,s=>s.life.leisure.outings.chess.last=1,s=>s.life.leisure.jobs.radio.step=3,s=>s.life.leisure.jobs.radio.ready=-1,s=>s.life.leisure.recipes.cookie=1,s=>s.life.leisure.games.photo.best=101,s=>s.life.leisure.games.memory.played=1,s=>s.life.leisure.festivals.poetry=2,s=>s.life.leisure.stamps=['unknown'],s=>s.life.leisure.token='private']){const bad=structuredClone(next);mutate(bad);assert(!validState(bad));}
});
test('all eighteen outings have two playable outcomes, place/time gates and daily limits',()=>{
 assert.equal(Object.keys(l.OUTINGS).length,18);
 for(const [id,a] of Object.entries(l.OUTINGS))for(const choice of [0,1]){
  const s=rich();go(s,a.place,a.start);const original=structuredClone(s);s.minute=a.start-1;const early=structuredClone(s);assert(!l.outing(s,id,choice).ok);assert.deepEqual(s,early);Object.assign(s,original);const result=l.outing(s,id,choice);assert(result.ok,`${id}: ${result.msg}`);assert(result.msg.includes(a.results[choice]));assert.equal(s.leisure.outings[id].count,1);assert.equal(s.minute,a.start+a.time);const after=structuredClone(s);assert(!l.outing(s,id,choice).ok);assert.deepEqual(s,after);valid(s);
  c.sleep(s);go(s,a.place,a.start);if(id!=='stars'||c.weather(s)==='sun'){assert(l.outing(s,id,choice).ok);assert.equal(s.leisure.outings[id].count,2);valid(s);}
 }
});
test('outings refuse remote use, bad choices, full backpacks and exhausted students without spending',()=>{
 const s=rich();for(const [id,choice]of [['chess',0],['missing',0],['skate',3]]){const before=structuredClone(s);assert(!l.outing(s,id,choice).ok);assert.deepEqual(s,before);}
 go(s,'shop');s.inventory.pin=99;let before=structuredClone(s);assert(!l.outing(s,'thrift',1).ok);assert.deepEqual(s,before);s.energy=0;before=structuredClone(s);assert(!l.outing(s,'deliveries',0).ok);assert.deepEqual(s,before);
 go(s,'garden',1200);s.school.builds.roof=0;assert.match(l.outingReason(s,'stars'),/Furnish/);s.school.builds.roof=1;s.day=3;assert.match(l.outingReason(s,'stars'),/Clouds/);
});
test('six recipes consume the listed resources, produce usable items and reject overflow atomically',()=>{
 assert.equal(Object.keys(l.RECIPES).length,6);
 for(const[id,r]of Object.entries(l.RECIPES)){const s=rich();go(s,r.place);const before=structuredClone(s);assert(l.craft(s,id).ok,id);assert.equal(s.inventory[r.output],before.inventory[r.output]+r.amount);assert.equal(s.cash,before.cash-r.cost);for(const[k,v]of Object.entries(r.ingredients))assert.equal(s.inventory[k],before.inventory[k]-v);assert.equal(s.leisure.recipes[id],1);valid(s);
 s.inventory[r.output]=99;const full=structuredClone(s);assert(!l.craft(s,id).ok);assert.deepEqual(s,full);s.inventory[r.output]=0;s.inventory[Object.keys(r.ingredients)[0]]=0;const missing=structuredClone(s);assert(!l.craft(s,id).ok);assert.deepEqual(s,missing);}
});
test('all twelve festivals recur once per year and enforce date, location and hours',()=>{
 assert.equal(l.FESTIVALS.length,12);for(const e of l.FESTIVALS)for(const choice of [0,1]){const s=rich();s.day=e.season*28+e.day;go(s,e.place,e.start);assert.equal(l.todayFestival(s).id,e.id);assert.equal(l.termFestivals(s).length,3);s.minute=e.start-1;assert(!l.attendFestival(s,e.id,choice).ok);s.minute=e.start;assert(l.attendFestival(s,e.id,choice).ok,e.id);assert.equal(s.leisure.festivals[e.id],1);assert(!l.attendFestival(s,e.id,choice).ok);valid(s);s.day+=112;go(s,e.place,e.start);assert(l.attendFestival(s,e.id,choice).ok);assert.equal(s.leisure.festivals[e.id],2);valid(s);s.day++;assert(!l.attendFestival(s,e.id,choice).ok);}
});
test('four neighbourhood stories require later days, meaningful preparation and preserve either ending',()=>{
 for(const[id,j]of Object.entries(l.JOBS))for(const choice of [1,2]){const s=rich();go(s,j.steps[0].place);assert(l.job(s,id,choice).ok);assert.equal(s.leisure.jobs[id].choice,choice);go(s,j.steps[1].place);assert(!l.job(s,id).ok,'must wait for later day');c.sleep(s);go(s,j.steps[1].place);assert(!l.job(s,id).ok,'must prepare');
  for(const activity of ({radio:['poetry'],books:['deliveries'],repairs:['coding','coding'],sports:['skate','petwalk']})[id]){const a=l.OUTINGS[activity];go(s,a.place,a.start);assert(l.outing(s,activity,0).ok);if(activity==='coding'){c.sleep(s);}}
  go(s,j.steps[1].place);assert(l.job(s,id).ok);go(s,j.steps[2].place);assert(!l.job(s,id).ok);c.sleep(s);go(s,j.steps[2].place);const result=l.job(s,id);assert(result.ok,result.msg);assert(result.msg.includes(j.end[choice-1]));const done=structuredClone(s);assert(!l.job(s,id).ok);assert.deepEqual(s,done);valid(s);
  if(id==='radio'){outside(s,'hall',540);const t=l.beginPastime(s,'photo','clock');assert(t.ok);l.finishPastime(s,t.ticket,50);assert(s.leisure.photos.includes('clock'));}
  if(id==='books')assert.equal(l.recipeCost(s,'zine'),4);
  if(id==='repairs')assert.equal(l.recipeYield(s,'seeds'),6);
  if(id==='sports')assert.equal(l.outingEnergy(s,'skate'),10);
 }
});
test('eight photo assignments enforce their setting, charge entry and settle each ticket once',()=>{
 for(const[id,p]of Object.entries(l.PHOTOS)){const s=rich();outside(s,p.place,p.start);assert.equal(l.photoReason(s,id),'');const start=l.beginPastime(s,'photo',id);assert(start.ok);assert.equal(s.leisure.games.photo.played,0);assert.equal(s.minute,p.start+25);assert(l.finishPastime(s,start.ticket,80).ok);assert(s.leisure.photos.includes(id));const done=structuredClone(s);assert(!l.finishPastime(s,start.ticket,80).ok);assert.deepEqual(s,done);assert(!l.beginPastime(s,'photo',id).ok);valid(s);}
 const s=rich();go(s,'hall',540);assert(l.photoReason(s,'clock'));outside(s,'hall',540);let t=l.beginPastime(s,'photo','clock').ticket;l.finishPastime(s,t,30);assert.equal(s.leisure.photos.length,0);t=l.beginPastime(s,'photo','clock').ticket;assert(!l.finishPastime(s,t,NaN).ok);assert(l.finishPastime(s,t,60).ok);valid(s);
});
test('memory shifts cost time even when abandoned, pay only when finished and refresh tomorrow',()=>{
 const s=rich();go(s,'library');const before=structuredClone(s),ticket=l.beginPastime(s,'memory').ticket;assert.equal(s.minute,before.minute+35);assert.equal(s.merit,before.merit);assert(!l.beginPastime(s,'memory').ok);assert(l.finishPastime(s,ticket,100).ok);assert.equal(s.cash,before.cash+20);assert(!l.finishPastime(s,ticket,100).ok);valid(s);c.sleep(s);go(s,'library');assert(l.beginPastime(s,'memory').ok);assert(!l.finishPastime(s,ticket,100).ok);valid(s);
});
test('passport rewards require varied experiences and never double pay or change school projects',()=>{
 const s=rich();for(const id of Object.keys(l.STAMPS))assert(!l.claimStamp(s,id).ok);
 for(const[id,a]of Object.entries(l.OUTINGS).slice(0,6)){go(s,a.place,a.start);assert(l.outing(s,id,0).ok);c.sleep(s);}
 assert.equal(l.stampProgress(s,'explorer'),6);const before=structuredClone(s);assert(l.claimStamp(s,'explorer').ok);assert.equal(s.cash,before.cash+30);assert.equal(s.merit,before.merit+80);assert.deepEqual(s.done,before.done);const after=structuredClone(s);assert(!l.claimStamp(s,'explorer').ok);assert.deepEqual(s,after);valid(s);
});
test('photography scores real framing, limits shutters and counts missing shots as misses',()=>{
 const g=new Pastime('photo');for(let i=0;i<3;i++){g.frame={...g.subjectAt};assert(g.input('shutter'));if(i<2){assert.equal(g.input('shutter'),null);for(let n=0;n<4;n++)g.update(.25);}}assert(g.done);assert.equal(g.quality,100);assert.equal(g.input('shutter'),null);
 const missed=new Pastime('photo');missed.frame={x:65,y:75};assert.equal(missed.input('shutter'),false);for(let i=0;i<130;i++)missed.update(.25);assert(missed.done);assert.equal(missed.quality,0);const bounded=new Pastime('photo');bounded.update(100);assert.equal(bounded.time,.25);
});
test('memory uses distinct pairs, bounded attempts, mismatch reveals and completed input',()=>{
 const g=new Pastime('memory',{day:5});assert.deepEqual(g.cards,new Pastime('memory',{day:5}).cards);assert.notDeepEqual(g.cards,new Pastime('memory',{day:6}).cards);for(let id=0;id<6;id++){const pair=g.cards.flatMap((n,i)=>n===id?[i]:[]);assert.equal(pair.length,2);assert.equal(g.input(pair[0]),null);assert.equal(g.input(pair[0]),null);assert(g.input(pair[1]));for(let n=0;n<3;n++)g.update(.25);}assert(g.done);assert.equal(g.quality,100);assert.equal(g.input(0),null);
 const misses=new Pastime('memory'),a=0,b=misses.cards.findIndex(x=>x!==misses.cards[0]);for(let n=0;n<18;n++){misses.input(a);assert.equal(misses.input(b),false);assert.equal(misses.input(2),null);for(let i=0;i<3;i++)misses.update(.25);}assert(misses.done);assert.equal(misses.quality,0);assert.equal(misses.moves,18);
});
