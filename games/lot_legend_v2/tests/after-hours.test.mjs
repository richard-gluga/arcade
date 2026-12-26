import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,greet,choose,tick,finishConversation,endDay,nextDay,beginEvening,advanceEvening,fit} from '../core.js';
import {DAY_SECONDS,CARS,NAMES,RIVALS} from '../content.js';
import {choiceMinutes,shiftClock} from '../shift.js';
import {eveningScript} from '../after-hours.js';
import {validState,normalize,canReplace} from '../progress.js';
const payload=career=>({version:10,records:{month:0,sales:0,career:0},career});
const time=minutes=>minutes/480*DAY_SECONDS;
function talk(s){const c=s.customers[0];s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));return c;}
function sell(s,shady=true,emit=()=>{}){talk(s);for(const id of shady?['mirror','nest','payment','manager','bank','air','assume']:['listen','bean','needs','numbers','none','close'])assert(choose(s,id,emit));assert.equal(s.dialog.result,'sold');}
function finishNight(s,venue='bar'){assert(beginEvening(s,venue));for(let i=0;i<4;i++)assert(advanceEvening(s));}

test('shift clock shows 9–5, lunch, last hour, closed doors and the last customer',()=>{
 const s=newCareer(1);assert.equal(shiftClock(s).label,'9:00 AM');assert.equal(shiftClock(s).left,'8h 00m left');
 for(const [m,label,phase] of [[180,'12:00 PM','AFTERNOON HUSTLE'],[420,'4:00 PM','FINAL HOUR'],[450,'4:30 PM','DOORS CLOSED'],[480,'5:00 PM','CLOCKED OUT']]){s.time=time(m);assert.equal(shiftClock(s).label,label);assert.equal(shiftClock(s).phase,phase);}
 s.dialog={};assert.equal(shiftClock(s).phase,'LAST CUSTOMER');assert.equal(shiftClock(s).remaining,0);
});
test('each accepted action spends its displayed minutes and advances the other shoppers and rivals',()=>{
 const s=newCareer(123),c=talk(s),other=s.customers[1],timer=s.rivals[0].timer,patience=other.patience;let total=0;
 for(const id of ['mirror','nest','payment','manager','bank','air','assume']){const cost=choiceMinutes(s.dialog.stage,id),before=s.time;assert(choose(s,id));assert(Math.abs(s.time-before-time(cost))<1e-8);total+=cost;}
 assert.equal(total,44);assert.equal(s.daily.deals[0].minute,44);assert(other.patience<patience);assert(s.rivals[0].timer<timer);assert.equal(c.patience,100);assert(choiceMinutes('pitch','drive')+3*choiceMinutes('drive','school')>choiceMinutes('pitch','hype'));
 const frozen=structuredClone(s);assert.equal(choose(s,'assume'),false);tick(s,.1);assert.deepEqual(s,frozen,'receipt freezes the complete simulation');
});
test('invalid and unavailable choices cannot spend time, and the last selected car is reserved during its cost',()=>{
 const s=newCareer(123);talk(s);const before=structuredClone(s);assert.equal(choose(s,'imaginary'),false);assert.deepEqual(s,before);choose(s,'listen');s.daily.stock=Array(18).fill(0);s.daily.stock[0]=1;const at=s.time;assert.equal(choose(s,'nest'),false);assert.equal(s.time,at);
 const c=s.customers[1],r=s.rivals[0];c.status='rival';c.owner=r.id;c.budget=100000;r.target=c.id;r.timer=.1;assert(choose(s,'bean'));assert.equal(s.daily.stock[0],1);assert.equal(s.daily.rivalDeals.length,0);
});
test('4 PM and 4:30 PM warnings fire once and the doors stop admitting customers',()=>{
 const s=newCareer(3),events=[];talk(s);s.time=time(420)-.01;tick(s,.1,e=>events.push(e));tick(s,.1,e=>events.push(e));assert.equal(events.filter(e=>e==='last_hour').length,1);
 s.time=time(450)-.01;s.daily.spawn=0;const serial=s.serial;tick(s,.1,e=>events.push(e));for(let i=0;i<20;i++)tick(s,.1,e=>events.push(e));assert.equal(events.filter(e=>e==='doors_closing').length,1);assert.equal(s.serial,serial);
});
test('a final negotiation reaches 5 PM, freezes the floor, and settles before after-hours',()=>{
 const s=newCareer(123),events=[];talk(s);s.time=DAY_SECONDS-.01;choose(s,'mirror',e=>events.push(e));assert.equal(s.time,DAY_SECONDS);assert.equal(s.status,'playing');assert.equal(events.filter(e=>e==='closing').length,1);
 const floor=structuredClone({customers:s.customers,rivals:s.rivals,rng:s.rng});for(let i=0;i<10;i++)tick(s,.1,e=>events.push(e));assert.deepEqual({customers:s.customers,rivals:s.rivals,rng:s.rng},floor);
 for(const id of ['nest','payment','manager','bank','air','assume'])choose(s,id);assert.equal(s.dialog.result,'sold');assert.equal(s.daily.deals[0].minute,480);assert.equal(s.time,DAY_SECONDS);finishConversation(s);const c=s.customers.find(c=>c.status==='browsing');s.player.x=c.x;s.player.y=c.y;assert.equal(greet(s,c.id),false);tick(s,.1,e=>events.push(e));assert.equal(s.status,'report');assert.equal(events.filter(e=>e==='day_end').length,1);assert.equal(s.lastReport.earned,1140);assert(validState(payload(s)));
});
test('sale details are checkpointed exactly once before the sale event and drive the evening joke',()=>{
 const s=newCareer(123);let checkpoint;sell(s,true,e=>{if(e==='sale')checkpoint=structuredClone(s);});const d=checkpoint.daily.deals[0],c=checkpoint.customers.find(c=>c.id===checkpoint.dialog.customer);assert.equal(checkpoint.daily.deals.length,1);assert.equal(d.name,c.name);assert.equal(d.budget,c.budget);assert.equal(d.fit,fit(c,CARS[d.car]));assert.equal(d.earned,1140);assert.equal(d.price,CARS[1].price+1200);assert.notEqual(s.daily.deals[0].tactics,s.dialog.tactics);assert.equal(choose(checkpoint,'assume'),false);assert.equal(checkpoint.daily.deals.length,1);
 endDay(s);beginEvening(s,'bar');const saved=structuredClone(s),story=eveningScript(s);assert.match(story.beats[1].text,/artisanal tyre air/);assert(story.beats[1].text.includes(NAMES[d.name]));assert(story.beats[1].text.includes(CARS[d.car].name));assert.match(story.beats[1].text,/\$1,140/);assert.deepEqual(s,saved,'rendering jokes changes neither money nor RNG');
});
test('honest deals, no sales and follow-ups get truthful distinct recaps at home',()=>{
 const honest=newCareer(123);sell(honest,false);endDay(honest);beginEvening(honest,'home');const a=eveningScript(honest);assert.match(a.beats[1].text,/without inventing a single emergency/);assert.match(a.beats[2].text,/got what they needed/);assert.doesNotMatch(a.beats[1].text,/tyre air/);
 const empty=newCareer(123);talk(empty);for(const id of ['listen','bean','needs','numbers','none','followup'])choose(empty,id);assert.equal(empty.daily.followups,1);endDay(empty);beginEvening(empty,'home');const b=eveningScript(empty);assert.match(b.beats[1].text,/Zero sales/);assert.match(b.beats[1].aside,/1 follow-up/);assert.match(b.beats[2].text,/unsold inventory/);const zero=newCareer(5);endDay(zero);beginEvening(zero,'bar');assert.match(eveningScript(zero).beats[2].text,/no signatures/);
});
test('rival bragging uses a recorded sale and ledgers reset at the next 9 AM',()=>{
 const s=newCareer(45);for(let i=0;i<2110&&s.status==='playing';i++)tick(s,.1);assert(s.daily.rivalDeals.length>0);const d=[...s.daily.rivalDeals].sort((a,b)=>b.earned-a.earned)[0];beginEvening(s,'bar');const story=eveningScript(s);assert.equal(story.beats[2].speaker,RIVALS[d.rival].name);assert(story.beats[2].text.includes(NAMES[d.name]));assert(story.beats[2].text.includes(CARS[d.car].name));for(let i=0;i<4;i++)advanceEvening(s);assert(nextDay(s));assert.equal(shiftClock(s).label,'9:00 AM');assert.deepEqual(s.daily.deals,[]);assert.deepEqual(s.daily.rivalDeals,[]);assert.equal(s.daily.followups,0);
});
test('evenings persist each beat, gate the next shift and never pay the bonus or award twice',()=>{
 for(const venue of ['bar','home']){const s=newCareer(123);s.day=8;s.daily.sales=3;s.monthSales=3;s.totalSales=3;endDay(s);assert.equal(s.wallet,1850);assert.equal(s.awards,1);assert.equal(nextDay(s),false);assert.equal(advanceEvening(s),false);assert.equal(beginEvening(s,'unknown'),false);assert(beginEvening(s,venue));assert.equal(beginEvening(s,venue==='bar'?'home':'bar'),false);
 for(let i=0;i<3;i++){assert(advanceEvening(s));const restored=normalize(payload(s));assert.equal(restored.career.lastReport.evening.beat,i+1);assert.deepEqual(eveningScript(restored.career),eveningScript(s));assert.equal(nextDay(restored.career),false);assert.equal(endDay(restored.career),false);}
 assert(advanceEvening(s));assert.equal(advanceEvening(s),false);assert.equal(s.wallet,1850);assert.equal(s.awards,1);assert(nextDay(s));assert.equal(s.month,2);assert.equal(s.day,1);assert.equal(s.wallet,1850);assert.equal(beginEvening(s,'bar'),false);assert(validState(payload(s)));}
});
test('version-2 reports migrate without inventing sales details or re-paying their bonuses',()=>{
 const s=newCareer(123);s.daily.sales=3;s.monthSales=3;s.totalSales=3;endDay(s);const old=payload(s);old.version=2;delete old.career.daily.lineup;old.career.daily.stock=old.career.daily.stock.slice(0,6);delete s.rpg;delete s.spoken;for(const person of [...s.customers,...s.leads,...s.callbacks])delete person.dossier;delete s.persona;delete s.expansion;delete s.daily.coffees;delete s.daily.bingo;for(const c of s.customers)delete c.coffeeUntil;delete s.callbacks;delete s.chaos;delete s.daily.antics;for(const c of s.customers)delete c.memory;delete s.daily.deals;delete s.daily.rivalDeals;delete s.daily.followups;delete s.lastReport.evening;assert(validState(old));const upgraded=normalize(old);assert.equal(upgraded.version,11);assert.equal(upgraded.career.wallet,350);assert.deepEqual(upgraded.career.daily.deals,[]);assert(canReplace(old,upgraded));assert.equal(canReplace(upgraded,old),false);beginEvening(upgraded.career,'bar');assert.match(eveningScript(upgraded.career).beats[1].text,/coffee stain/);assert.match(eveningScript(upgraded.career).beats[2].text,/details are missing/);assert.equal(endDay(upgraded.career),false);assert.equal(upgraded.career.wallet,350);
});
test('save contract rejects oversized/private ledger entries and impossible evening cursors',()=>{
 const s=newCareer(123);sell(s);endDay(s);finishNight(s);
 for(const edit of [p=>p.career.daily.deals[0].minute=481,p=>p.career.daily.deals[0].tactics.push('mirror'),p=>p.career.daily.deals[0].customerEmail='private',p=>p.career.daily.deals[0].name='free text',p=>p.career.daily.deals=Array(19).fill(p.career.daily.deals[0]),p=>p.career.daily.rivalDeals=[{rival:3,name:0,car:0,earned:400}],p=>p.career.lastReport.evening.venue='casino',p=>p.career.lastReport.evening.beat=4,p=>p.career.lastReport.evening.venue=null,p=>p.career.lastReport.evening.beat=0]){const p=payload(structuredClone(s));edit(p);assert.equal(validState(p),false);assert.throws(()=>normalize(p));}
});
