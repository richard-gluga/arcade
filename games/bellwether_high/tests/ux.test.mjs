import test from 'node:test';
import assert from 'node:assert/strict';
import * as guide from '../onboarding.js';
import {changes} from '../feedback.js';
import {newLife,talk,talkReason,eat,action,garden,sleep} from '../core.js';
import {emptyState,validState,normalize,mergeRecords} from '../progress.js';

test('action receipts report actual capped gains, costs and fractional friendship progress',()=>{
 const s=newLife(0,1),before=structuredClone(s);assert(talk(s,'maya').ok);
 assert.deepEqual(changes(before,s).find(d=>d.label==='Maya · friendship'),{label:'Maya · friendship',value:'+10',positive:true});
 assert(changes(before,s).some(d=>d.label==='Time'&&d.value==='10 min spent'));
 const again=structuredClone(s);talk(s,'maya');assert.deepEqual(changes(again,s),[]);
 s.energy=99;s.hunger=100;s.mood=100;const snack=structuredClone(s);eat(s,'sandwich');
 assert(changes(snack,s).some(d=>d.label==='Energy'&&d.value==='+1'));
 assert(!changes(snack,s).some(d=>d.label==='Hunger'));
 assert(changes(snack,s).some(d=>d.value==='−1'));
});
test('social availability matches rules, preserves resources on failure and refreshes tomorrow',()=>{
 const s=newLife(0,1);for(const choice of ['hang','scene','crush']){const before=structuredClone(s);assert(talkReason(s,'maya',choice));assert(!talk(s,'maya',choice).ok);assert.deepEqual(s,before);}
 assert(talk(s,'maya','gift').ok);assert.match(talkReason(s,'maya','gift'),/today/);const before=structuredClone(s);assert(!talk(s,'maya','gift').ok);assert.deepEqual(s,before);
 sleep(s);s.inventory.flower=1;assert.equal(talkReason(s,'maya','gift'),'');s.minute=900;assert.equal(talkReason(s,'maya','hang'),'');
});
test('guided actions advance once, unsuccessful actions do not, and all cursors fit the released contract',()=>{
 const s=newLife(0,1);guide.begin(s);assert.equal(guide.step(s),1);guide.next(s);
 let before=structuredClone(s);talk(s,'maya','hang');assert.equal(guide.observe(s,before),false);talk(s,'maya');assert(guide.observe(s,before));assert.equal(s.tutorial,3);
 assert(guide.canReview(s,'bag'));assert(!guide.canReview(s,'planner','projects'));guide.next(s);
 s.room='library';before=structuredClone(s);action(s,'study');assert(guide.observe(s,before));assert.equal(s.tutorial,5);
 assert(!guide.canReview(s,'planner','town'));assert(guide.canReview(s,'planner','projects'));guide.next(s);
 before=structuredClone(s);garden(s,0);assert(guide.observe(s,before));assert.equal(s.tutorial,7);assert(guide.canReview(s,'calendar'));guide.next(s);
 before=structuredClone(s);sleep(s);assert(guide.observe(s,before));assert.equal(s.tutorial,9);assert(!guide.next(s));
 for(const cursor of [0,1,2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,20]){s.tutorial=cursor;const snapshot={...emptyState(),life:structuredClone(s)};assert(validState(snapshot));assert.deepEqual(normalize(snapshot).life,s);assert.deepEqual(mergeRecords(snapshot,snapshot).life,s);}
});
test('pausing, resuming and replaying the guide never change story resources',()=>{
 const s=newLife(0,1);s.tutorial=6;s.cash=80;s.stats.classes=4;const original=structuredClone(s);guide.pause(s);assert.equal(s.tutorial,16);assert.equal(guide.step(s),0);guide.begin(s);assert.equal(s.tutorial,6);s.tutorial=9;guide.begin(s);assert.equal(s.tutorial,1);s.tutorial=original.tutorial;assert.deepEqual(s,original);
});
test('experienced players can learn the loop even with capped stats or a collected daily chat bonus',()=>{
 const s=newLife(0,1);s.friends[0].points=200;s.friends[0].talked=s.day;s.tutorial=2;
 let before=structuredClone(s);assert(talk(s,'maya').ok);assert(guide.observe(s,before,{action:'talk',id:'chat'}));assert.equal(s.tutorial,3);
 s.energy=100;s.hunger=100;s.mood=100;before=structuredClone(s);assert(eat(s,'sandwich').ok);assert(guide.observe(s,before,{action:'eat',id:'sandwich'}));assert.equal(s.tutorial,4);
 s.knowledge=100;s.room='library';before=structuredClone(s);assert(action(s,'study').ok);assert(guide.observe(s,before,{action:'activity',id:'study'}));assert.equal(s.tutorial,5);
});
