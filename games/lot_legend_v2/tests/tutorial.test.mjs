import test from 'node:test';
import assert from 'node:assert/strict';
import {greet,choose,walkTo,finishConversation,serveCoffee} from '../core.js';
import {newPractice,preparePractice,tickPractice,lesson} from '../tutorial.js';

test('practice waits indefinitely without losing shoppers, while real pathfinding still reaches the buyer',()=>{
 const {game:s,tutorial:t}=newPractice(),events=[];
 for(let i=0;i<6000;i++)tickPractice(s,.1,e=>events.push(e));
 assert.equal(s.time,0);assert.equal(s.customers.length,2);assert(s.customers.every(c=>c.status==='browsing'));
 assert.equal(s.customers[1].patience,35);assert.deepEqual(events,[]);
 const c=s.customers[0];walkTo(s,c.x,c.y,c.id);
 for(let i=0;i<100&&!s.dialog;i++)tickPractice(s,.1,e=>events.push(e));
 assert.equal(s.dialog?.customer,t.customer);assert.equal(s.dialog.stage,'greet');assert.equal(s.time,0);
 assert.deepEqual(events,['greet']);assert(s.rivals.every(r=>r.sales===0));
});

test('training uses actual prices, choice time, commitment, stock and coffee rules',()=>{
 const {game:s,tutorial:t}=newPractice();s.player.x=800;greet(s,t.customer);
 for(const id of ['listen','bean','drive','coast','boot','straight','numbers','care','close']){
  preparePractice(s);assert(choose(s,id),id);assert(lesson(t,s).title);
 }
 assert.equal(s.dialog.result,'sold');assert.equal(s.daily.stock[0],2);assert.equal(s.wallet,790);assert(s.time>0);
 const time=s.time;for(let i=0;i<100;i++)tickPractice(s,.1);assert.equal(s.time,time);
 finishConversation(s);const buyer=s.customers.find(c=>c.id===t.coffee),before=buyer.patience;
 assert(serveCoffee(s,t.coffee));assert.equal(s.daily.coffees,2);assert.equal(buyer.patience,before+30);
 assert(Math.abs(s.time-time-5/480*210)<1e-6);assert(buyer.coffeeUntil>s.time);
 assert.equal(newPractice().game.wallet,0,'replays start a separate fresh rehearsal');
});

test('experiments can fail or defer without trapping the tutorial or losing its waiting coffee customer',()=>{
 for(const ending of ['close','followup']){
  const {game:s,tutorial:t}=newPractice();s.player.x=800;greet(s,t.customer);
  for(const id of ['mirror','velvet','payment','manager','rehearse','phone','air',ending]){
   preparePractice(s);
   // A caught bluff exits the office; continue at extras rather than pretending otherwise.
   if(['rehearse','phone'].includes(id)&&s.dialog.stage!=='manager')continue;
   if(id==='air'&&s.dialog.stage==='manager')assert(choose(s,'bank'));
   assert(choose(s,id),id);
   for(let i=0;i<50;i++)tickPractice(s,.1);
  }
  assert.equal(s.dialog.stage,'result');assert.notEqual(s.dialog.result,'sold');assert(lesson(t,s).selector==='#finish-deal');
  assert(finishConversation(s));assert(serveCoffee(s,t.coffee));assert.equal(s.customers.find(c=>c.id===t.coffee).status,'browsing');
 }
});
