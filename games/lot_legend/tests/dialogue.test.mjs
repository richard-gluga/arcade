import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,greet,choose,spawnCustomer,finishConversation,serveCoffee} from '../core.js';
import {temperament,openingLine,speechLine,objectionLine,adaptiveOffer,choiceOrder,conversationNotes} from '../dialogue.js';
import {BUYER_LINES,COMMON_LINES,TEMPERAMENTS} from '../dialogue-copy.js';
import {GREETINGS,PITCHES,OBJECTIONS} from '../content.js';
import {choiceMinutes} from '../shift.js';
import {validState,normalize} from '../progress.js';
const payload=career=>({version:10,records:{month:0,sales:0,career:0},career});
const talk=(s,c=s.customers[0])=>{s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));return c;};
const actions=(s,ids)=>ids.forEach(id=>assert(choose(s,id),id));
const menu=(s,c)=>GREETINGS.map(o=>speechLine(s,c,s.dialog,o.id));
function withTemperament(id){const s=newCareer(123),c=s.customers[0];for(let budget=19000;budget<=23000;budget+=100){c.budget=budget;if(temperament(c).id===id)return {s,c};}throw Error(id);}

test('authored dialogue has broad buyer-specific variety and all six persistent temperaments',()=>{
 const total=Object.values(COMMON_LINES).flat().length+BUYER_LINES.flatMap(b=>Object.values(b).flat()).length;assert(total>=220);
 const s=newCareer(123),c=s.customers[0],seen=new Set(),openings=new Set(),greetings=new Set();
 for(let type=0;type<8;type++)for(let name=0;name<24;name++){Object.assign(c,{type,name,budget:21000+name*100});seen.add(temperament(c).id);openings.add(openingLine(s,c));greetings.add(speechLine(s,c,{stage:'greet',car:-1,extra:-1,rapport:0,tactics:[],drive:null,bluff:null},'listen'));}
 assert.equal(seen.size,6);assert(openings.size>70);assert(greetings.size>25);assert.equal(TEMPERAMENTS.length,6);
});

test('reading, ticking and rendering do not reroll choices, consume gameplay RNG or change state',()=>{
 const s=newCareer(123),c=talk(s),before=structuredClone(s),lines=menu(s,c),order=choiceOrder(s,c,s.dialog,GREETINGS),offer=adaptiveOffer(s);
 for(let n=0;n<20;n++){assert.deepEqual(menu(s,c),lines);assert.deepEqual(choiceOrder(s,c,s.dialog,GREETINGS),order);assert.deepEqual(adaptiveOffer(s),offer);objectionLine(s,c,s.dialog);conversationNotes(c,s.dialog);}
 assert.deepEqual(s,before);s.rng=1;s.time=110;c.patience=1;c.thought=3;assert.deepEqual(menu(s,c),lines);assert.deepEqual(adaptiveOffer(s),offer);assert.deepEqual(choiceOrder(s,c,s.dialog,GREETINGS),order);
 const saved=normalize(payload(s));assert.deepEqual(menu(saved.career,saved.career.customers[0]),lines);assert.deepEqual(adaptiveOffer(saved.career),offer);
});

test('a returning lead keeps their temperament but gets a new greeting and explicit unfinished-business choice',()=>{
 const s=newCareer(123),c=talk(s),first=menu(s,c),personality=temperament(c);
 actions(s,['listen','bean','needs','numbers','none','followup']);const lead=s.leads[0];finishConversation(s);const returning=spawnCustomer(s,{lead});talk(s,returning);
 assert.deepEqual(temperament(returning),personality);assert.notDeepEqual(menu(s,returning),first);assert.equal(adaptiveOffer(s).id,'adapt:welcome-back');assert.match(s.dialog.feedback,/slept|partner|back|follow-up/);assert(validState(payload(s)));
});

test('coffee and actual referral/complaint memories produce truthful contextual conversations',()=>{
 const s=newCareer(123),c=s.customers[0];assert(serveCoffee(s,c.id));talk(s);assert.equal(adaptiveOffer(s).id,'adapt:coffee');assert.match(speechLine(s,c,s.dialog,'joke'),/coffee/);
 for(const reason of ['honest','air','budget','fit','pressure']){const r=newCareer(77),customer=r.customers[0];customer.memory={car:1,reason};talk(r,customer);assert.match(r.dialog.feedback,/Nest Wagon/);if(reason==='honest')assert.equal(adaptiveOffer(r).id,'adapt:referral');else{assert.equal(r.dialog.stage,'return');assert(speechLine(r,customer,r.dialog,'repair').length>20);assert.equal(adaptiveOffer(r),null);}}
});

test('prior listening, price fog and invented cousins change both available options and dialogue',()=>{
 const s=newCareer(123),c=talk(s);actions(s,['listen','bean']);assert.equal(adaptiveOffer(s).id,'adapt:remember-priorities');assert.match(speechLine(s,c,s.dialog,'needs'),/said|wrote/);assert(conversationNotes(c,s.dialog).includes('You listened to their priorities'));
 choose(s,'payment');assert.equal(adaptiveOffer(s).id,'adapt:unfog');assert.match(objectionLine(s,c,s.dialog),/monthly|payments/);assert.match(speechLine(s,c,s.dialog,'numbers'),/monthly|payments/);
 const q=newCareer(123),other=talk(q);actions(q,['mirror','bean']);assert.equal(adaptiveOffer(q).id,'adapt:cousin-encore');assert.match(speechLine(q,other,q.dialog,'hype'),/cousin/);assert(!conversationNotes(other,q.dialog).includes('You listened to their priorities'));
});

test('the cousin encore rewards a receptive temperament but backfires on a receipt collector',()=>{
 const outcomes=[];for(const id of ['chatty','skeptic']){const {s,c}=withTemperament(id);talk(s,c);actions(s,['mirror','bean']);c.commitment=50;s.time=210;
  const offer=adaptiveOffer(s),before=c.commitment,base=structuredClone(s);choose(base,'hype');assert(choose(s,offer.id));assert.equal(c.commitment-base.customers[0].commitment,offer.bonus);assert.match(s.dialog.feedback,id==='skeptic'?/catch the angle/:/approach lands/);outcomes.push(c.commitment-before);assert(validState(payload(s)));}
 assert(outcomes[0]>outcomes[1]);
});

test('adaptive choices spend advertised time and cannot be replayed or injected into another stage',()=>{
 const s=newCareer(123);talk(s);const offer=adaptiveOffer(s),time=s.time;assert.equal(offer.cost,choiceMinutes('greet',offer.action)+offer.minutes);assert(choose(s,offer.id));assert(Math.abs(s.time-time-offer.cost/480*210)<1e-7);
 const snapshot=structuredClone(s);assert.equal(choose(s,offer.id),false);assert.equal(choose(s,'adapt:unfog'),false);assert.equal(choose(s,'adapt:nonexistent'),false);assert.deepEqual(s,snapshot);assert(validState(payload(s)));
});

test('weak test drives and exposed manager theatre open distinct recovery options',()=>{
 const s=newCareer(123),c=talk(s);actions(s,['listen','bean','drive','ramp','valet','boast']);assert(s.dialog.drive.score<8);assert.equal(adaptiveOffer(s).id,'adapt:own-drive');assert.match(objectionLine(s,c,s.dialog),/test drive/);assert(choose(s,adaptiveOffer(s).id));assert.match(s.dialog.feedback,/personal approach/);
 const q=newCareer(123);talk(q);actions(q,['listen','bean','needs','manager']);q.rng=1;assert(choose(q,'phone'));assert.equal(q.dialog.bluff.outcome,'caught');assert.equal(adaptiveOffer(q).id,'adapt:drop-act');assert.match(speechLine(q,q.customers[0],q.dialog,'none'),/fern|manager/);choose(q,adaptiveOffer(q).id);assert.equal(adaptiveOffer(q).id,'adapt:cool-off');assert(validState(payload(q)));
});

test('adaptive air and closing still charge real prices, record tactics and settle exactly once before checkpoints',()=>{
 const s=newCareer(123),c=talk(s);actions(s,['mirror','nest','payment','manager','bank']);assert.equal(adaptiveOffer(s).id,'adapt:bury-air');assert(choose(s,adaptiveOffer(s).id));assert.equal(s.dialog.extra,3);assert.equal(adaptiveOffer(s).id,'adapt:read-back');c.commitment=100;
 let checkpoint;assert(choose(s,adaptiveOffer(s).id,e=>{if(e==='sale')checkpoint=structuredClone(s);}));assert.equal(s.dialog.result,'sold');assert.equal(s.wallet,1140);assert.equal(s.daily.deals[0].price,30200);assert.deepEqual(s.daily.deals[0].tactics,['mirror','payment','manager']);assert.equal(checkpoint.dialog.feedback,s.dialog.feedback);assert(validState(payload(checkpoint)));assert.equal(choose(s,'adapt:read-back'),false);assert.equal(s.wallet,1140);
});

test('every adaptive route round-trips under the unchanged contract and preserves future outcomes',()=>{
 for(let seed=1;seed<=16;seed++){const s=newCareer(seed),c=talk(s);actions(s,[adaptiveOffer(s).id,'bean']);
  for(let step=0;step<4;step++){const restored=normalize(payload(s)).career,offer=adaptiveOffer(s),id=offer?.id||({pitch:'needs',objection:'numbers',extras:'none',close:'close'})[s.dialog.stage];assert(id);assert.deepEqual(adaptiveOffer(restored),offer);assert(choose(s,id));assert(choose(restored,id));assert.deepEqual(s,restored);assert(validState(payload(s)));assert(s.dialog.feedback.length<=500);}
  assert.equal(s.dialog.stage,'result');assert(c.commitment>=0&&c.commitment<=100);
 }
});

test('choice labels and ordering vary by customer while all standard approaches remain available',()=>{
 const s=newCareer(123),c=talk(s),orders=new Set(),lines=new Set();for(let id=1;id<=12;id++){c.id=id;s.dialog.customer=id;orders.add(choiceOrder(s,c,s.dialog,OBJECTIONS).map(o=>o.id).join());lines.add(speechLine(s,c,s.dialog,'mirror'));}
 assert(orders.size>4);assert(lines.size>2);for(const options of [GREETINGS,PITCHES,OBJECTIONS]){const ordered=choiceOrder(s,c,s.dialog,options);assert.deepEqual(new Set(ordered.map(o=>o.id)),new Set(options.map(o=>o.id)));assert.equal(ordered[0].id,options[0].id);}
});
