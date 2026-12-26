import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,greet,choose,finishConversation,tick,endDay,nextDay,beginEvening,advanceEvening,spawnCustomer,estimatedCommission,availableStock} from '../core.js';
import {validState,normalize,canReplace} from '../progress.js';
import {currentChaos,complaint,bluffRisk,memoryQuote,anticsRecap} from '../shenanigans.js';
import {complaintStory,rememberedCar} from '../customer-fallout.js';
const state=career=>({version:10,records:{month:0,sales:0,career:0},career});
const time=m=>m/480*210;
function talk(s,c=s.customers[0]){s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));return c;}
function night(s){assert(endDay(s));assert(beginEvening(s,'home'));while(advanceEvening(s)){}assert(nextDay(s));}
function sale(s,shady=false){talk(s);for(const id of shady?['mirror','nest','payment','manager','bank','air','assume']:['listen','bean','needs','numbers','none','close'])assert(choose(s,id));assert.equal(s.dialog.result,'sold');}
function manager(){const s=newCareer(123);talk(s);for(const id of ['mirror','nest','payment','manager'])assert(choose(s,id));s.time=210;return s;}
function returner(s,reason='air'){const c=spawnCustomer(s,{callback:{name:4,type:0,budget:21000,car:1,reason}});talk(s,c);return c;}

test('two scheduled events occur once, survive restore and stop changing play when expired',()=>{
 const s=newCareer(123),events=[];s.time=time(120)-.01;tick(s,.1,e=>events.push(e));assert.equal(s.chaos.id,0);assert.equal(s.daily.antics.events,1);assert(currentChaos(s));assert.equal(s.chaos.until,time(190));
 const restored=normalize(state(s)).career;tick(restored,.1,e=>events.push(e));assert.equal(events.filter(e=>e==='chaos_start').length,1);
 restored.time=time(190)-.01;tick(restored,.1);assert.equal(currentChaos(restored),null);restored.time=time(300)-.01;tick(restored,.1,e=>events.push(e));assert.equal(restored.chaos.id,2);assert.equal(restored.daily.antics.events,2);assert(validState(state(restored)));
 const before=structuredClone(restored.chaos);endDay(restored);assert.equal(currentChaos(restored),null);assert.deepEqual(restored.chaos,before);beginEvening(restored,'bar');while(advanceEvening(restored)){}nextDay(restored);assert.deepEqual(restored.chaos,{slot:0,id:-1,until:0});
});
test('Golden Key pays only a featured sale closed inside its window, and checkpoints the bonus once',()=>{
 const s=newCareer(123);s.time=time(120)-.01;tick(s,.1);sale(s);assert.equal(s.wallet,920);assert.equal(s.daily.deals[0].earned,920);assert.equal(s.callbacks.length,1);assert.equal(choose(s,'close'),false);assert.equal(s.wallet,920);
 const late=newCareer(123);talk(late);for(const id of ['listen','bean','needs','numbers','none'])choose(late,id);late.time=time(189);late.chaos={slot:1,id:0,until:time(190)};assert.equal(estimatedCommission(late,late.dialog),920);choose(late,'close');assert.equal(late.wallet,620);assert.equal(currentChaos(late),null);
});
test('food changes patience and greetings, inflatable training slows rivals, and cameras reward honest answers',()=>{
 const a=newCareer(123),b=structuredClone(a);a.chaos={slot:1,id:1,until:time(190)};tick(a,.1);tick(b,.1);assert(Math.abs((100-a.customers[0].patience)*2-(100-b.customers[0].patience))<1e-8);const ca=talk(a),cb=talk(b);assert.equal(ca.commitment-cb.commitment,8);
 const slow=newCareer(123),normal=structuredClone(slow);slow.chaos={slot:1,id:2,until:time(190)};tick(slow,.1);tick(normal,.1);assert(Math.abs((22-slow.rivals[0].timer)*2.5-(22-normal.rivals[0].timer))<1e-8);
 for(const [answer,delta] of [['listen',6],['mirror',-10]]){const s=newCareer(123),other=structuredClone(s);s.chaos={slot:1,id:3,until:time(190)};talk(s);talk(other);choose(s,answer);choose(other,answer);assert.equal(s.customers[0].commitment-other.customers[0].commitment,delta);}
});
test('manager theatre banks winnings once and a restored performance has the identical result',()=>{
 const s=manager(),before=s.customers[0].commitment;s.rng=0;assert.equal(bluffRisk(s.dialog,'rehearse'),20);choose(s,'rehearse');assert.equal(s.dialog.stage,'manager');assert.equal(s.dialog.bluff.bonus,14);assert.equal(s.customers[0].commitment,before);assert.equal(s.dialog.bluff.heat,42);
 const restored=normalize(state(s)).career;choose(s,'bank');choose(restored,'bank');assert.deepEqual(s,restored);assert.equal(s.dialog.stage,'extras');assert.equal(s.customers[0].commitment,Math.min(100,before+29));assert.equal(s.daily.antics.bluffs,1);const frozen=structuredClone(s);assert.equal(choose(s,'bank'),false);assert.deepEqual(s,frozen);assert.match(anticsRecap(s),/fern wants an agent/);
});
test('a risky bluff can expose the fern, lose commitment and reputation, without any payout',()=>{
 const s=manager(),c=s.customers[0],commit=c.commitment,rep=s.reputation;s.rng=0;assert.equal(bluffRisk(s.dialog,'phone'),45);let checkpoint;choose(s,'phone',e=>{if(e==='bluff_caught')checkpoint=structuredClone(s);});assert.equal(s.dialog.bluff.outcome,'caught');assert.equal(c.commitment,commit-25);assert.equal(s.reputation,rep-4);assert.equal(s.wallet,0);assert.equal(s.daily.antics.busts,1);assert.equal(s.dialog.stage,'extras');assert(validState(state(checkpoint)));assert.match(s.dialog.feedback,/HOUSEPLANT/);
});
test('two performances is the limit; the player must bank before upselling',()=>{
 const s=manager();s.rng=1234;choose(s,'rehearse');assert.equal(s.dialog.stage,'manager');s.rng=1234;choose(s,'rehearse');assert.equal(s.dialog.stage,'manager');assert.equal(s.dialog.bluff.round,2);const before=structuredClone(s);assert.equal(choose(s,'rehearse'),false);assert.equal(choose(s,'phone'),false);assert.equal(choose(s,'air'),false);assert.deepEqual(s,before);assert(choose(s,'bank'));assert(validState(state(s)));
});
test('real sales produce bounded personal callbacks; honest buyers bring referrals and air buyers bring complaints',()=>{
 for(const shady of [false,true]){const s=newCareer(123);sale(s,shady);const remembered=structuredClone(s.callbacks[0]);assert.equal(remembered.reason,shady?'air':'honest');assert.equal(remembered.name,s.daily.deals[0].name);assert.equal(remembered.car,s.daily.deals[0].car);finishConversation(s);while(s.day<remembered.day)night(s);const c=s.customers.find(c=>c.name===remembered.name&&c.memory);assert(c);assert.equal(c.memory.reason,remembered.reason);assert.equal(c.skin,remembered.skin);assert.equal(s.callbacks.length,0);talk(s,c);assert.equal(s.dialog.stage,shady?'return':'greet');assert(memoryQuote(c).includes(rememberedCar(c)));if(shady){assert.equal(complaintStory(c).reason,'air');assert.match(memoryQuote(c),/air|atmosphere/);}else assert.match(memoryQuote(c),/brought my cousin/);assert.equal(s.daily.antics.referrals,shady?0:1);assert(validState(state(s)));}
});
test('a complaint repair pays from the wallet once, retains earned bests and schedules a real referral',()=>{
 const s=newCareer(123);s.wallet=s.totalEarned=s.monthEarned=1000;returner(s);assert.equal(availableStock(s,1),3,'complaints do not reserve showroom inventory');const rep=s.reputation;let checkpoint;choose(s,'repair',e=>{if(e==='comeback')checkpoint=structuredClone(s);});assert.equal(s.wallet,820);assert.equal(s.totalEarned,1000);assert.equal(s.monthEarned,1000);assert.equal(s.reputation,rep+10);assert.equal(s.totalSales,0);assert.equal(s.callbacks.length,1);assert.equal(s.callbacks[0].reason,'honest');assert.equal(s.dialog.result,'resolved');assert(validState(state(checkpoint)));assert.equal(choose(s,'repair'),false);assert.equal(s.wallet,820);finishConversation(s);night(s);assert(s.customers.some(c=>c.memory?.reason==='honest'));
 const poor=newCareer(123);returner(poor);const before=structuredClone(poor);assert.equal(choose(poor,'repair'),false);assert.deepEqual(poor,before);
});
test('complaints cannot be poached; a failed spin upsets actual bystanders and neglect costs reputation',()=>{
 const s=newCareer(123),c=returner(s);s.time=210;s.rng=1234;const bystander=s.customers[0],patience=bystander.patience,rep=s.reputation;choose(s,'spin');assert.equal(s.dialog.result,'lost');assert.equal(s.reputation,rep-8);assert.equal(bystander.patience,patience-20);assert.equal(c.status,'leaving');assert.equal(s.daily.antics.complaints,1);
 const ignored=newCareer(123);ignored.customers=[];const angry=spawnCustomer(ignored,{callback:{name:4,type:0,budget:21000,car:1,reason:'budget'}});assert(complaint(angry));for(const r of ignored.rivals){r.x=angry.x;r.y=angry.y;r.timer=0;}tick(ignored,.1);assert(ignored.rivals.every(r=>r.target===0));angry.patience=.01;tick(ignored,.1);assert.equal(angry.status,'leaving');assert.equal(ignored.reputation,55);
});
test('a busy callback book reserves room for repairs and honors a next-day referral ahead of the backlog',()=>{
 const s=newCareer(123);s.callbacks=Array.from({length:23},(_,i)=>({dossier:structuredClone(s.customers[0].dossier),name:i,type:0,budget:21000,car:0,skin:0,reason:'budget',special:-1,day:2}));
 const angry=spawnCustomer(s,{callback:{name:23,type:0,budget:21000,car:1,skin:3,reason:'air'}});sale(s);assert.equal(s.callbacks.length,23,'a new sale cannot consume a repair’s reserved slot');finishConversation(s);talk(s,angry);choose(s,'repair');assert.equal(s.callbacks.length,24);assert.equal(s.callbacks[0].reason,'honest');finishConversation(s);night(s);assert.equal(s.callbacks.length,21);const referral=s.customers.find(c=>c.memory?.reason==='honest');assert(referral);assert.equal(referral.name,23);assert.equal(referral.skin,3);assert(validState(state(s)));
});
test('v3 migration adds no fictional callbacks, does not replay missed events, and prevents downgrade',()=>{
 const old=state(newCareer(123));old.version=3;delete old.career.daily.lineup;old.career.daily.stock=old.career.daily.stock.slice(0,6);delete old.career.rpg;delete old.career.spoken;for(const person of [...old.career.customers,...old.career.leads,...old.career.callbacks])delete person.dossier;delete old.career.persona;delete old.career.expansion;delete old.career.daily.coffees;delete old.career.daily.bingo;for(const c of old.career.customers)delete c.coffeeUntil;old.career.time=time(200);delete old.career.chaos;delete old.career.callbacks;delete old.career.daily.antics;for(const c of old.career.customers)delete c.memory;assert(validState(old));const p=normalize(old);assert.equal(p.version,11);assert.deepEqual(p.career.callbacks,[]);assert.equal(p.career.chaos.slot,1);assert.equal(p.career.chaos.id,-1);tick(p.career,.1);assert.equal(p.career.daily.antics.events,0);assert(canReplace(old,p));assert.equal(canReplace(p,old),false);
});
test('strict contracts reject private callback data, impossible manager stages and oversized queues',()=>{
 const s=manager();s.callbacks=[{name:0,type:0,budget:20000,car:0,skin:0,reason:'air',day:2}];
 for(const edit of [p=>p.career.callbacks[0].email='private',p=>p.career.callbacks[0].reason='free text',p=>p.career.callbacks=Array(25).fill(p.career.callbacks[0]),p=>p.career.chaos.id=4,p=>p.career.chaos.until=211,p=>p.career.daily.antics.events=3,p=>p.career.dialog.bluff=null,p=>p.career.dialog.bluff.round=3,p=>p.career.dialog.bluff.outcome='caught',p=>p.career.dialog.bluff.bonus=100,p=>p.career.customers[0].memory={car:6,reason:'air'}]){const p=state(structuredClone(s));edit(p);assert.equal(validState(p),false);assert.throws(()=>normalize(p));}
});
