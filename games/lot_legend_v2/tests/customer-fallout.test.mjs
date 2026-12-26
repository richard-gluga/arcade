import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,emptyState,greet,choose,finishConversation,spawnCustomer,endDay,beginEvening,advanceEvening,nextDay} from '../core.js';
import {normalize,validState,freshDossier} from '../progress.js';
import {COMPLAINT_STORIES,complaintStory,complaintLines,complaintCause,rememberedCar} from '../customer-fallout.js';
import {openingLine,speechLine} from '../dialogue.js';
import {memoryLabel,memoryQuote} from '../shenanigans.js';
import {conversationMarkup} from '../conversation-view.js';
import {NAMES} from '../content.js';
import {SPECIALS} from '../expansion.js';
import {choiceMinutes} from '../shift.js';
const payload=s=>({...emptyState(),career:s});
function callbackFor(id,special=0){
 const q=COMPLAINT_STORIES.find(q=>q.id===id);
 for(let name=0;name<NAMES.length;name++)for(let budget=20000;budget<=24000;budget+=100){
  const cb={name,type:0,budget,car:q.reason==='fault'?SPECIALS[special].base:1,skin:1,reason:q.reason,special:q.reason==='fault'?special:-1,day:2,dossier:{...freshDossier(),case:0}};
  if(complaintStory({...cb,memory:cb})?.id===id)return cb;
 }
 throw Error('Unreachable story '+id);
}
function setup(id){const s=newCareer(123),cb=callbackFor(id);s.wallet=s.totalEarned=s.monthEarned=1000;const c=spawnCustomer(s,{callback:cb});s.player.x=s.player.tx=c.x;s.player.y=s.player.ty=c.y;assert(greet(s,c.id));return {s,c,cb};}
function night(s){assert(endDay(s));assert(beginEvening(s,'home'));while(advanceEvening(s)){}assert(nextDay(s));}

test('all twenty sale-specific stories are reachable, varied, bounded and retain the actual car/fault',()=>{
 assert.equal(COMPLAINT_STORIES.length,20);assert.equal(new Set(COMPLAINT_STORIES.map(q=>q.id)).size,20);
 assert.deepEqual(new Set(COMPLAINT_STORIES.map(q=>q.kind)),new Set(['home','job','breakup','divorce','remorse']));
 const openings=new Set(),pitches=new Set();
 for(const q of COMPLAINT_STORIES){
  const {s,c}=setup(q.id);assert.equal(complaintStory(c),q);assert.equal(s.dialog.stage,'return');assert(validState(payload(s)),q.id);
  assert(s.dialog.feedback.includes(rememberedCar(c)));assert(memoryLabel(c).includes(q.label));assert(memoryQuote(c).includes(rememberedCar(c)));assert(complaintCause(c));
  for(const line of complaintLines(c,'opening')){assert(line.length<400,q.id);assert(!/[{}]/.test(line));openings.add(line);if(q.reason==='fault')assert(line.includes(SPECIALS[c.memory.special].bad));}
  for(const id of ['repair','spin','pass']){const line=speechLine(s,c,s.dialog,id);assert(line.startsWith('“'));assert(line.length>25);if(id==='repair')assert(line.includes('$180'));if(id==='spin')pitches.add(line);}
 }
 assert.equal(openings.size,40);assert.equal(pitches.size,20);
});
test('fallout keeps its identity across delayed callbacks, reload, new actor IDs and wording rotation',()=>{
 for(const q of COMPLAINT_STORIES){
  const {s,c,cb}=setup(q.id),id=complaintStory(c).id,menu=['repair','spin','pass'].map(a=>speechLine(s,c,s.dialog,a));
  const saved=normalize(payload(s));assert(saved);assert.equal(complaintStory(saved.career.customers.at(-1)).id,id);assert.deepEqual(saved.career.dialog,s.dialog);
  assert.deepEqual(['repair','spin','pass'].map(a=>speechLine(saved.career,saved.career.customers.at(-1),saved.career.dialog,a)),menu);
  const delayed=newCareer(98765);delayed.serial=87;delayed.day=5;delayed.month=2;const returned=spawnCustomer(delayed,{callback:cb});returned.patience=27;returned.commitment=73;
  assert.equal(complaintStory(returned).id,id);const before=structuredClone(delayed);for(let i=0;i<20;i++){complaintLines(returned,'opening');memoryLabel(returned);openingLine(delayed,returned);}assert.deepEqual(delayed,before,'display copy consumes no simulation RNG');
 }
});
test('all six one-off faults cause their own incidents instead of invented engine failures',()=>{
 const heard=new Set();
 for(let special=0;special<SPECIALS.length;special++)for(const q of COMPLAINT_STORIES.filter(q=>q.reason==='fault')){
  const cb=callbackFor(q.id,special),s=newCareer(123),c=spawnCustomer(s,{callback:cb});s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));assert(validState(payload(s)));
  for(const line of complaintLines(c,'opening')){assert(line.includes(SPECIALS[special].bad));assert(line.includes(SPECIALS[special].name));assert.doesNotMatch(line,/\{.*\}|engine|broke down|car died/);assert(line.length<=498);heard.add(line);}
  assert.equal(complaintStory(normalize(payload(s)).career.customers.at(-1)).id,q.id);
 }
 assert.equal(heard.size,48);
});
test('honest referrals and unsold follow-ups never receive fabricated disasters',()=>{
 const s=newCareer(123);for(const c of s.customers){assert.equal(complaintStory(c),null);assert.equal(complaintLines(c,'opening'),null);}
 const cb={...callbackFor('rent'),reason:'honest'},c=spawnCustomer(s,{callback:cb});assert.equal(complaintStory(c),null);s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));assert.equal(s.dialog.stage,'greet');assert.match(s.dialog.feedback,/cousin/);assert.doesNotMatch(s.dialog.feedback,/lost|divorc|dumped/);
});
test('old neutral dossiers do not invent a new original need on greeting, while known needs remain in complaints',()=>{
 const s=newCareer(123),cb={...callbackFor('wrong-purpose'),dossier:freshDossier()},c=spawnCustomer(s,{callback:cb});const story=complaintStory(c).id;s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));assert.equal(c.dossier.case,-1);assert.equal(complaintStory(c).id,story);assert(validState(payload(s)));
 const known=newCareer(123),buyer=spawnCustomer(known,{callback:{...cb,type:1,dossier:{...freshDossier(),case:6,known:2}}});assert(complaintLines(buyer,'opening').every(line=>line.includes('space 5/5')));
});
test('every complaint outcome checkpoints once, tells the same story and never pays another commission',()=>{
 for(const q of COMPLAINT_STORIES)for(const action of ['repair','deflected','lost','pass']){
  const {s,c}=setup(q.id),original=structuredClone(s.daily.stock),wallet=s.wallet,earned=s.totalEarned,rep=s.reputation;
  s.time=210;s.rng=action==='lost'?1234:0;const bystander=s.customers[0],patience=bystander.patience;let checkpoint,count=0;
  const id=['deflected','lost'].includes(action)?'spin':action;
  assert(choose(s,id,event=>{if(event==='comeback'){checkpoint=structuredClone(s);count++;}}));assert.equal(count,1);assert(validState(payload(checkpoint)),q.id+'/'+action);
  assert.equal(s.dialog.result,action==='repair'?'resolved':action==='pass'?'deflected':action);assert(s.dialog.feedback.startsWith('“'+q[action]+'”'));
  assert.equal(s.wallet,wallet-(id==='repair'?180:0));assert.equal(s.totalEarned,earned);assert.equal(s.totalSales,0);assert.deepEqual(s.daily.stock,original);
  assert.equal(s.reputation,rep+({repair:10,deflected:-2,lost:-8,pass:-5})[action]);assert.equal(bystander.patience,patience-(action==='lost'?20:0));assert.equal(s.daily.antics.complaints,1);
  assert.equal(complaintStory(c).id,q.id);assert(s.log[0].includes(q.label));assert(s.dialog.feedback.length<=500);assert.deepEqual(normalize(payload(s)).career,s);
  const settled=structuredClone(s);assert.equal(choose(s,id),false);assert.deepEqual(s,settled);
  if(action==='repair'){assert.equal(s.callbacks.length,1);assert.equal(s.callbacks[0].reason,'honest');assert.match(s.dialog.feedback,/consequences remain/);}else assert.equal(s.callbacks.length,0);
 }
});
test('handling a complaint spends real shift time; unaffordable goodwill is rejected without mutation',()=>{
 for(const id of ['repair','spin','pass']){const {s}=setup('mortgage'),before=s.time;assert(choose(s,id));assert(Math.abs(s.time-before-choiceMinutes('return',id)/480*210)<1e-7);}
 const {s}=setup('joint-account');s.wallet=179;const before=structuredClone(s);assert.equal(choose(s,'repair'),false);assert.deepEqual(s,before);
});
test('a real over-budget sale returns with its original deal, and goodwill produces a cousin without claiming the disaster vanished',()=>{
 const s=newCareer(123),c=s.customers[0];s.player.x=c.x;s.player.y=c.y;assert(greet(s,c.id));s.expansion.parties=[];
 for(const id of ['mirror','nest','payment','space','none'])assert(choose(s,id));c.commitment=100;assert(choose(s,'assume'));assert.equal(s.dialog.result,'sold');assert.equal(s.callbacks[0].reason,'budget');
 const cb=structuredClone(s.callbacks[0]),story=complaintStory({...cb,memory:cb}).id;finishConversation(s);while(s.day<cb.day)night(s);
 const returning=s.customers.find(c=>c.memory&&c.name===cb.name);assert(returning);assert.equal(complaintStory(returning).id,story);s.player.x=returning.x;s.player.y=returning.y;assert(greet(s,returning.id));assert(choose(s,'repair'));finishConversation(s);night(s);
 const cousin=s.customers.find(c=>c.memory?.reason==='honest');assert(cousin);assert.equal(complaintStory(cousin),null);s.player.x=cousin.x;s.player.y=cousin.y;assert(greet(s,cousin.id));assert.match(s.dialog.feedback,/cousin/);assert.doesNotMatch(s.dialog.feedback,/actually works|fixed|repaired/);
});
test('complaint interface shows the remembered consequence, not a new sales meter or commission',()=>{
 const {s,c}=setup('late-again'),html=conversationMarkup(s,c,{choices:'',stage:'AFTER-SALES'});assert(html.includes(rememberedCar(c)));assert.match(html,/Lost the job/);assert.match(html,/Open complaint/);assert.doesNotMatch(html,/Customer commitment|You earn|deal-receipt|Over their limit/);
 assert(choose(s,'repair'));const result=conversationMarkup(s,c,{choices:'',stage:''});assert.match(result,/Goodwill paid/);assert.match(result,/Complaint filed/);
});
