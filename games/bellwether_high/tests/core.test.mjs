import test from 'node:test';
import assert from 'node:assert/strict';
import * as c from '../core.js';
import {validState,validLife,emptyState,mergeRecords,mergeAllTime} from '../progress.js';
import {PLACES,BUILDINGS,walkable,route,roomSpots} from '../world.js';
import {CAST,PROJECTS,ITEMS} from '../content.js';
const state=s=>({...emptyState(),life:s});
test('new story is bounded; every destination and interior interaction can be reached',()=>{
 const s=c.newLife(0,1);assert(validState(state(s)));
 for(const p of PLACES){assert(walkable(p.x,p.y),p.id+' must be walkable');assert(route(s,p).length,p.id+' must have a walking route');}
 for(const b of BUILDINGS){c.enter(s,b.id);for(const spot of roomSpots(b.id)){assert(walkable(spot.x,spot.y,s.room),b.id+' '+spot.id);assert(route(s,spot,s.room).length,b.id+' route to '+spot.id);}c.leave(s);assert(validLife(s));}
});
test('lessons enforce time, room, weekday and one attendance; correct answers and effort both count',()=>{
 const s=c.newLife(0,1);assert(!c.lesson(s,0,0).ok);c.enter(s,'hall');s.minute=520;assert(c.lesson(s,0,0).ok);assert.equal(s.minute,630);assert.equal(s.knowledge,8);assert.equal(s.stats.classes,1);assert(!c.lesson(s,0,0).ok);s.minute=680;c.enter(s,'lab');assert(c.lesson(s,1,2).ok);assert.equal(s.knowledge,12);assert.equal(s.stats.labs,1);s.day=6;s.minute=550;c.enter(s,'hall');assert(!c.lesson(s,0,0).ok);assert(validLife(s));
});
test('relationships have daily bounds, favourite gifts, after-school time, story scenes and optional crushes',()=>{
 const s=c.newLife(0,1);assert(c.talk(s,'maya').ok);assert.equal(s.stats.met,1);assert.equal(s.friends[0].points,10);c.talk(s,'maya');assert.equal(s.friends[0].points,10);assert(c.talk(s,'maya','gift').ok);assert.equal(s.friends[0].points,26);assert(!c.talk(s,'maya','gift').ok);assert(!c.talk(s,'maya','hang').ok);s.minute=930;assert(c.talk(s,'maya','hang').ok);assert.equal(c.friendCount(s),1);assert(!c.talk(s,'maya','hang').ok);assert(!c.talk(s,'maya','scene').ok);
 for(let d=0;d<7;d++){c.sleep(s);c.talk(s,'maya');s.minute=950;c.talk(s,'maya','hang');}assert(c.talk(s,'maya','scene').ok);assert(!c.talk(s,'maya','scene').ok);assert(c.talk(s,'maya','crush').ok);assert(s.friends[0].crush);assert(c.talk(s,'maya','crush').ok);assert(!s.friends[0].crush);assert(validLife(s));
});
test('garden grows only on watered nights, rain helps, harvesting cannot duplicate rewards',()=>{
 const s=c.newLife(0,1);assert(c.garden(s,0).ok);assert.equal(s.inventory.seeds,2);assert(!c.garden(s,0).ok);c.sleep(s);assert.equal(s.plots[0].growth,1);c.sleep(s);assert.equal(s.plots[0].growth,1);assert.equal(c.weather(s),'rain');c.sleep(s);assert.equal(s.plots[0].growth,2);c.garden(s,0);c.sleep(s);assert.equal(s.plots[0].growth,3);assert(c.garden(s,0).ok);assert.equal(s.stats.harvests,1);assert.equal(s.inventory.radish,1);assert(!s.plots[0].planted);assert(validLife(s));
});
test('work, food, upgrades and long-term projects keep their economic tradeoffs',()=>{
 const s=c.newLife(0,1);assert(!c.action(s,'shift').ok);c.enter(s,'cafe');s.minute=700;assert(c.action(s,'shift').ok);assert.equal(s.cash,59);assert(!c.action(s,'shift').ok);c.enter(s,'home');assert(c.action(s,'chore').ok);assert.equal(s.cash,69);assert(c.upgrade(s,'desk').ok);assert.equal(s.cash,9);assert(!c.upgrade(s,'desk').ok);const before=s.knowledge;c.sleep(s);assert.equal(s.knowledge,before+2);s.hunger=10;s.energy=20;assert(c.eat(s,'sandwich').ok);assert.equal(s.hunger,50);assert.equal(s.energy,48);assert(!c.eat(s,'seeds').ok);s.stats.classes=1;for(const n of CAST.slice(0,3))c.talk(s,n.id);assert(c.completeProject(s,'orientation').ok);assert(!c.completeProject(s,'orientation').ok);assert(validLife(s));
});
test('calendar, festivals, forced sleep and term reports retain coherent time',()=>{
 const s=c.newLife(0,1);s.day=7;s.minute=1000;s.knowledge=25;c.enter(s,'lab');assert(c.attendEvent(s).ok);assert(!c.attendEvent(s).ok);s.day=28;const report=c.sleep(s,true);assert(report.term);assert.equal(s.day,29);assert.equal(c.date(s).season,'Summer');assert.equal(s.minute,540);assert.equal(s.energy,58);assert.equal(s.term,1);s.day=112;c.sleep(s);assert.equal(c.date(s).year,2);assert.equal(c.date(s).season,'Spring');assert(validLife(s));
});
test('snapshots reject malformed, unknown, excessive and credential-bearing state; merges never combine spendable progress',()=>{
 const a=state(c.newLife(0,1)),b=state(c.newLife(0,1));a.records={merit:80,friendships:1,projects:1};b.records={merit:120,friendships:0,projects:3};a.life.cash=4;b.life.cash=400;const merged=mergeRecords(a,b);assert.equal(merged.life.cash,4);assert.deepEqual(merged.records,{merit:120,friendships:1,projects:3});assert.deepEqual(mergeAllTime(a.records,b.records),mergeAllTime(b.records,a.records));assert(validState(merged));
 for(const change of [s=>s.version=99,s=>s.life.inventory.seeds=100,s=>s.life.cash=-1,s=>s.life.minute=Infinity,s=>s.life.token='private',s=>s.life.friends[0].points=201,s=>s.life.events=[4],s=>s.life.upgrades=['roof'],s=>s.life.friends[0].crush=true,s=>s.life.stats.met=2]){const bad=structuredClone(a);change(bad);assert(!validState(bad));}
 assert(JSON.stringify(a).length<12000);
});
test('a whole school year can be lived without breaking the save contract',()=>{
 const s=c.newLife(0,1);for(let day=0;day<112;day++){
  for(const n of CAST.slice(day%8,day%8+2))c.talk(s,n.id);
  if(!c.date(s).weekend){s.minute=530;c.enter(s,'hall');c.lesson(s,0,0);s.minute=665;c.enter(s,'lab');c.lesson(s,1,0);s.minute=785;c.enter(s,'studio');c.lesson(s,2,0);}
  c.enter(s,'cafe');s.minute=930;c.action(s,'shift');c.eat(s,'sandwich');c.enter(s,'home');c.action(s,'chore');if(s.cash>8&&s.inventory.sandwich<5)c.buy(s,'sandwich');for(const p of PROJECTS)if(c.readyProject(s,p))c.completeProject(s,p.id);assert(validLife(s),'day '+s.day);c.sleep(s);assert(validLife(s),'morning '+s.day);
 }assert.equal(c.date(s).year,2);assert.equal(s.term,4);assert(s.stats.classes>200);assert(s.cash>1000);assert(s.done.includes('honours'));
});
test('long-running stories saturate earned counters instead of invalidating the next save',()=>{const s=c.newLife(0,1);s.day=8;s.cash=999990;s.merit=999999;s.stats.shifts=100000;s.stats.classes=100000;s.minute=700;c.enter(s,'cafe');assert(c.action(s,'shift').ok);assert.equal(s.cash,999999);assert.equal(s.merit,999999);assert.equal(s.stats.shifts,100000);s.minute=550;c.enter(s,'hall');assert(c.lesson(s,0,0).ok);assert.equal(s.stats.classes,100000);assert.equal(s.merit,999999);assert(validLife(s));});
