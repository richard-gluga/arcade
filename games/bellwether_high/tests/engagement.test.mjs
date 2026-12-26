import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../core.js';
import * as saga from '../saga.js';
import * as d from '../direction.js';
import {PROJECTS} from '../content.js';
import {place} from '../world.js';
import {emptyState,validState,normalize} from '../progress.js';
const valid=s=>assert(validState({...emptyState(),life:s}));
const inside=(s,room)=>Object.assign(s,{room,x:320,y:212,minute:900,energy:100});
const spot=(s,id)=>{const p=saga.ZONES[saga.CHALLENGES[id].place].spots.find(p=>p.action==='challenge'&&p.value===id);Object.assign(s,{room:saga.CHALLENGES[id].place,x:p.x,y:p.y,minute:700,energy:100});};

test('plans derive real progress, remain pure, prioritize recovery and keep every route valid',()=>{
 const s=core.newLife(0,1),before=structuredClone(s);let list=d.recommendations(s);assert(list.length>=4);assert.deepEqual(s,before);assert.equal(list[0].key,'project:orientation');
 for(const p of PROJECTS){const t=d.projectStep(s,p);assert(t.text.includes(p.name));if(t.action==='route')assert(place(t.id),t.id);}
 s.energy=s.hunger=s.cash=0;s.inventory.sandwich=s.inventory.tea=0;list=d.recommendations(s);assert.equal(list[0].key,'food');assert.equal(list[0].id,'hall');assert.equal(list[1].key,'energy');
 for(let day=1;day<=448;day+=13){s.day=day;for(const t of d.recommendations(s))if(t.action==='route')assert(place(t.id),t.id);}
 s.room='pines';s.minute=1300;assert(d.recommendations(s).some(t=>t.id==='map'));
});

test('project follow steps match requirements and completion rewards cannot repeat',()=>{
 const s=core.newLife(0,1);s.friends.slice(0,3).forEach(f=>f.points=10);s.stats.met=3;
 assert.match(d.projectStep(s,PROJECTS[0]).title,/Mathematics|Science|Arts/);s.stats.classes=1;
 const t=d.projectStep(s,PROJECTS[0]);assert.equal(t.action,'project');assert.equal(t.id,'orientation');assert(core.completeProject(s,t.id).ok);const snapshot=structuredClone(s);assert(!core.completeProject(s,t.id).ok);assert.deepEqual(s,snapshot);
 assert(!d.recommendations(s).some(t=>t.key==='project:orientation'));valid(s);
});

test('zero cash, food and energy always have a recovery path with no item or reward farm',()=>{
 for(const room of ['home','hall','library']){const s=core.newLife(0,1);inside(s,room);s.hunger=s.energy=s.cash=0;s.inventory.sandwich=0;assert(core.pantry(s).ok);assert.equal(s.hunger,65);assert.equal(s.energy,12);assert.equal(s.cash,0);assert.equal(s.merit,0);assert.equal(s.inventory.sandwich,0);const before=structuredClone(s);assert(!core.pantry(s).ok);assert.deepEqual(s,before);if(room==='home'){assert(core.action(s,'rest').ok);assert(core.action(s,'chore').ok);assert.equal(s.cash,10);}valid(s);}
 const s=core.newLife();s.hunger=0;let before=structuredClone(s);assert(!core.pantry(s).ok);assert.deepEqual(s,before);inside(s,'home');s.minute=1430;before=structuredClone(s);assert(!core.pantry(s).ok);assert.deepEqual(s,before);
});

test('garden can sustain replanting without shopping and full seed bags remain bounded',()=>{
 const s=core.newLife(0,1);s.inventory.seeds=1;s.cash=0;
 for(let harvest=0;harvest<4;harvest++){assert(core.garden(s,0).ok);for(let night=0;night<3;night++){if(night)assert(core.garden(s,0).ok);core.sleep(s);}assert(core.garden(s,0).ok);assert.equal(s.inventory.seeds,1);valid(s);}
 assert.equal(s.stats.harvests,4);assert.equal(s.cash,0);s.plots[0]={growth:3,planted:true,watered:s.day};s.inventory.seeds=99;assert(core.garden(s,0).ok);assert.equal(s.inventory.seeds,99);valid(s);
});

test('school events welcome underqualified helpers and pay only once per day',()=>{
 for(const day of [7,14,21,28]){const s=core.newLife(0,1);s.day=day;s.minute=960;s.x=320;s.y=212;s.room=day===7?'lab':day===14?'hall':day===21?'studio':null;if(!s.room){s.x=160;s.y=752;}const before=structuredClone(s);assert(!core.attendEvent(s).ok);assert.deepEqual(s,before);assert(core.attendEvent(s,'help').ok);assert.equal(s.cash,43);assert.equal(s.merit,25);assert.equal(s.minute,1005);const after=structuredClone(s);assert(!core.attendEvent(s,'help').ok);assert(!core.attendEvent(s).ok);assert.deepEqual(s,after);valid(s);}
});

test('fitness milestones make running cheaper and free bus passes cannot farm spirit',()=>{
 const spent=[];for(const fitness of [0,25,60]){const s=core.newLife(0,1);s.fitness=fitness;core.move(s,1,0,1,true);spent.push(100-s.energy);}assert(Math.abs(spent[1]/spent[0]-.75)<.0001);assert(Math.abs(spent[2]/spent[0]-.5)<.0001);
 const s=core.newLife();Object.assign(s.oddities.court,{evidence:7,round:3,verdict:1});assert(core.action(s,'bus').ok);assert.equal(s.merit,0);valid(s);
});

test('free rehearsals are repeatable, state-neutral and cannot settle on another save',()=>{
 for(const id of Object.keys(saga.CHALLENGES)){const s=core.newLife(0,1);spot(s,id);s.energy=s.cash=0;const before=structuredClone(s);for(let i=0;i<3;i++){const r=saga.beginChallenge(s,id,'rehearsal');assert(r.ok);assert.deepEqual(s,before);assert(!saga.finishChallenge(structuredClone(s),r.ticket,100).ok);assert(saga.finishChallenge(s,r.ticket,100).ok);assert(!saga.finishChallenge(s,r.ticket,100).ok);assert.deepEqual(s,before);}valid(s);}
});

test('missed or abandoned tournaments allow retries, successful prizes remain weekly',()=>{
 const s=core.newLife(0,1);spot(s,'cook');s.cash=100;Object.assign(s.saga.trips.games.cook,{xp:40,plays:1,last:1,tournament:1});
 let r=saga.beginChallenge(s,'cook','tournament');assert(r.ok);assert(saga.finishChallenge(s,r.ticket,20).ok);assert.equal(s.saga.trips.games.cook.medal,0);assert.equal(saga.challengeReason(s,'cook','tournament'),'');
 r=saga.beginChallenge(s,'cook','tournament');assert(r.ok);assert(saga.beginChallenge(s,'cook','tournament').ok,'abandoning costs resources but never blocks retry');assert(saga.finishChallenge(s,r.ticket,85).ok);const before=structuredClone(s);assert(!saga.beginChallenge(s,'cook','tournament').ok);assert.deepEqual(s,before);assert(saga.beginChallenge(s,'cook','rehearsal').ok);valid(s);
});

test('calendar jumps require completed chapters and protect pending promises without mutation',()=>{
 const s=core.newLife(0,1);inside(s,'home');let before=structuredClone(s);assert(!saga.advanceYear(s).ok);assert.deepEqual(s,before);s.saga.career.projects[0]=1;
 for(const mutate of [s=>Object.assign(s.school.stories[0],{step:1,choice:1,due:4,promise:'waiting'}),s=>Object.assign(s.saga.social.invite,{from:1,kind:0,issued:1,due:3,status:2}),s=>Object.assign(s.oddities.copy,{phase:1,task:1,day:1,minute:800})]){const q=structuredClone(s);mutate(q);before=structuredClone(q);assert(!saga.advanceYear(q).ok);assert.deepEqual(q,before);valid(q);}
});

test('earned chapter jumps reach graduation with no repeated daily income or fabricated practice',()=>{
 const s=core.newLife(0,1);inside(s,'home');s.friends.slice(0,3).forEach(f=>f.points=30);s.stats.met=3;s.upgrades=['desk'];s.plots[0]={growth:0,planted:true,watered:1};
 Object.assign(s.saga.clubs.band,{founded:true,built:true,plan:1,theme:1});s.saga.hidden.solved=['valves','relay','archive'];s.saga.trips.visits=['harbor','pines','fairground'];Object.assign(s.saga.trips.games.cook,{plays:1,last:1,xp:50,medal:1});
 for(let y=0;y<4;y++){inside(s,'hall');assert(saga.elective(s,y,1).ok);for(let i=0;i<3;i++){inside(s,saga.ELECTIVES[0].room);assert(saga.study(s,y).ok);if(i<2)core.sleep(s);s.saga.social.invite.status=s.saga.social.invite.status?5:0;}
 inside(s,'hall');assert(saga.capstone(s,y,1).ok);s.saga.social.invite.status=s.saga.social.invite.status?5:0;
 const before=structuredClone(s),r=saga.advanceYear(s);assert(r.ok,r.msg);assert.equal(s.day,[113,225,337,448][y]);assert.equal(s.cash,before.cash);assert.equal(s.stats.classes,before.stats.classes);assert.equal(s.saga.career.credits[y],3);assert.equal(s.knowledge,Math.min(100,before.knowledge+2));assert.deepEqual(s.inventory,before.inventory);assert(r.report.skipped>1);assert.deepEqual(normalize({...emptyState(),life:s}).life,s);valid(s);}
 inside(s,'hall');assert(saga.graduate(s,4).ok);const before=structuredClone(s);assert(!saga.advanceYear(s).ok);assert.deepEqual(s,before);valid(s);
});

test('sleep previews explain commitments and unlock notices fire only on actual thresholds',()=>{
 const s=core.newLife(0,1),before=structuredClone(s);s.friends[0].points=20;s.stats.met=1;s.fitness=25;assert(d.unlocks(before,s).some(t=>t.includes('companion')));assert(d.unlocks(before,s).some(t=>t.includes('25%')));assert.deepEqual(d.unlocks(s,s),[]);
 Object.assign(s.school.stories[0],{step:1,choice:1,due:1,promise:'waiting'});s.plots[0]={growth:1,planted:true,watered:0};const notes=d.beforeSleep(s);assert(notes.some(t=>t.includes('due today')));assert(notes.some(t=>t.includes('never die')));valid(s);
});


test('daily and calendar waits move behind activities that can progress today',()=>{
 const s=core.newLife(0,1);s.day=6;s.friends.slice(0,3).forEach(f=>f.points=10);s.stats.met=3;
 const waiting=d.projectStep(s,PROJECTS[0]);assert.equal(waiting.waiting,true);assert.notEqual(d.recommendations(s)[0].key,waiting.key);
 s.saga.career.electives[0]=1;s.saga.career.lastStudy=6;assert.equal(d.careerStep(s).waiting,true);assert.equal(d.recommendations(s)[0].waiting,undefined);
 const before=structuredClone(s);d.recommendations(s,'orientation');assert.deepEqual(s,before);
});
