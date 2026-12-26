import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../engine.js';
import * as V from '../business.js';
import {WORLD,SPOTS,EVENTS,cityEvents,eventFor,eventAt} from '../data.js';
import {NEW_DISTRICTS,VENUE_RUSHES,venueRush,regionFor} from '../districts.js';
import {emptyState,validState,validCareer,upgradeState,canReplace,mergeRecords} from '../progress.js';
import {guideCards} from '../city-guide.js';
test('the expanded city has 80 connected blocks and 32 unique playable pitches',()=>{
 assert.equal(WORLD.cols*WORLD.rows,80);assert.equal(SPOTS.length,32);assert.equal(NEW_DISTRICTS.length,16);assert.equal(new Set(SPOTS.map(p=>p.x+','+p.y)).size,32);
 assert.equal(WORLD.xs.length,WORLD.cols+1);assert.equal(WORLD.ys.length,WORLD.rows+1);
 for(const [i,p]of SPOTS.entries()){
  assert(p.x>50&&p.x<WORLD.w-50&&p.y>70&&p.y<WORLD.h-70);assert(WORLD.ys.includes(p.y+90));assert(regionFor(p)>=1&&regionFor(p)<=4);
  const s=E.newCareer();assert(E.travel(s,i));let previous={x:s.x,y:s.y};for(const q of s.route){assert(q.x===previous.x||q.y===previous.y,'Routes stay on perpendicular streets');previous=q;}
  for(let t=0;t<1000&&s.phase==='travel';t++)E.tick(s,.1);assert.equal(s.location,i);assert.equal(s.phase,'planning');assert.equal(s.clock,0);assert(E.open(s));E.addOrder(s);assert(validCareer(s));
 }
});
test('two daily events cover every pitch while preserving the original event and weather forever',()=>{
 const covered=new Set();for(let day=1;day<=96;day++){const events=cityEvents(day);assert.equal(events.length,2);assert.deepEqual(events[0],EVENTS[(day-1)%16]);assert.deepEqual(eventFor(day),events[0]);assert.notEqual(events[0].spot,events[1].spot);for(const e of events){assert(SPOTS[e.spot]);assert.equal(eventAt(day,e.spot),e);covered.add(e.spot);}}
 assert.equal(covered.size,32);const s=E.newCareer();s.day=1;const busy=E.demand(s,16);s.day=2;assert(busy>E.demand(s,16)*1.8);
});
test('venue rush windows change real demand only inside their published boundaries',()=>{
 for(const [kind,rule]of Object.entries(VENUE_RUSHES)){const i=SPOTS.findIndex(p=>p.kind===kind);assert(i>=0);const s=E.newCareer();s.location=i;s.x=SPOTS[i].x;s.y=SPOTS[i].y;E.open(s);
  for(const [start,end]of rule.windows){s.clock=start-.01;const quiet=E.demand(s,i);assert.equal(venueRush(kind,s.clock).active,false);s.clock=start;assert.equal(venueRush(kind,s.clock).active,true);assert(Math.abs(E.demand(s,i)/quiet-rule.factor)<1e-9);s.clock=end;assert.equal(venueRush(kind,s.clock).active,false);}
 }
 assert.equal(venueRush('park',10),null);const s=E.newCareer();s.training.xp=400;s.location=s.destination=5;s.x=SPOTS[5].x;s.y=SPOTS[5].y;s.rivals.wins[0]=1;assert(E.enterRival(s,1));s.clock=14;const quiet=E.demand(s,5);s.clock=15;assert.equal(E.demand(s,5),quiet,'Venue surges cannot alter a boss event');
});
test('morning drives are faster without eliminating mid-shift relocation consequences',()=>{
 const s=E.newCareer();const morning=E.travelSeconds(s,31);assert(morning>0&&morning<35);E.open(s);E.addOrder(s);s.grills[0]={food:0,heat:1};assert(E.travelSeconds(s,31)>morning);assert(E.travel(s,31));assert.equal(s.shift.lost,1);assert.equal(s.orders.length,0);assert(s.grills.every(g=>g===null));E.tick(s,.1);assert.equal(s.clock,.1);assert(validCareer(s));
});
test('profile 6 migrates an entire active business without losing choices, timers, routes or rewards',()=>{
 const old=emptyState();old.career=E.newCareer('career',5);const s=old.career;s.cash=12000;s.training.xp=4600;s.upgrades.truck=1;V.signature(s);V.station(s,0);V.hire(s,0);s.venture.stories[0]={chapter:1,count:0,accepted:false,choices:[1,-1,-1]};s.venture.brand.name='The Good Plate';s.venture.restaurant=true;E.open(s);E.addOrder(s);E.grill(s,0);E.usePower(s);E.tick(s,.1);old.version=s.v=6;delete s.estate;delete s.ambition;s.fans.length=s.visits.length=16;s.fans[15]=25;const before=structuredClone(old);assert(validState(old));
 const migrated=upgradeState(old);assert.equal(migrated.version,9);assert(validState(migrated));assert.deepEqual(old,before);assert.deepEqual(migrated.career.fans.slice(16),Array(16).fill(0));assert.deepEqual(migrated.career.visits.slice(16),Array(16).fill(0));const recovered=structuredClone(migrated);recovered.version=recovered.career.v=6;delete recovered.career.estate;delete recovered.career.ambition;recovered.career.fans.length=recovered.career.visits.length=16;assert.deepEqual(recovered,old);assert.deepEqual(upgradeState(migrated),migrated);assert(!canReplace(migrated,old));assert.deepEqual(mergeRecords(migrated,old).career,migrated.career);
 const travelling=structuredClone(old);E.pack(travelling.career);E.travel(travelling.career,15);assert(validState(travelling));assert.deepEqual(upgradeState(travelling).career.route,travelling.career.route);
 for(const [v,count]of [[1,8],[2,16],[3,16],[4,16],[5,16],[6,16]]){const p=emptyState();p.career=E.newCareer();p.version=p.career.v=v;delete p.career.estate;delete p.career.ambition;p.career.fans.length=p.career.visits.length=count;if(v<6)delete p.career.venture;if(v<5)delete p.career.rivals;if(v<4)delete p.career.training;if(v<3){delete p.career.chef;delete p.career.lesson;delete p.career.power;}assert(validState(p));assert(validState(upgradeState(p)));const bad=structuredClone(p);bad.career.location=31;assert.equal(validState(bad),false,'Historical bounds stay strict: '+v);}
});
test('new-district careers preserve loyalty and radio origins but reject positions beyond the world',()=>{
 const p=emptyState();p.career=E.newCareer();const s=p.career;s.location=s.destination=31;s.x=SPOTS[31].x;s.y=SPOTS[31].y;s.fans[31]=5;s.visits[31]=3;s.venture.town.phase=1;E.open(s);assert(V.radioChoice(s,1).ok);assert.equal(s.venture.town.origin,31);assert(validState(p));
 for(const change of [s=>s.location=32,s=>s.destination=32,s=>s.x=WORLD.w+1,s=>s.y=WORLD.h+1,s=>s.route=[{x:1,y:WORLD.h+1}],s=>s.venture.town.origin=32,s=>s.fans.pop(),s=>s.visits.push(0)]){const bad=structuredClone(p);change(bad.career);assert.equal(validState(bad),false);}
});
test('guide search, regions and daily-event filters find actionable pitches without altering the career',()=>{
 const s=E.newCareer(),before=structuredClone(s);assert.equal(guideCards(s).count,32);assert.equal(guideCards(s,{events:true}).count,2);assert.equal(guideCards(s,{query:'concert'}).count,1);assert.match(guideCards(s,{query:'concert'}).html,/data-travel="16"/);assert.equal(guideCards(s,{query:'<script>'}).count,0);assert.doesNotMatch(guideCards(s,{query:'<script>'}).html,/<script>/);assert(guideCards(s,{region:4}).count>=8);assert.deepEqual(s,before);
});
