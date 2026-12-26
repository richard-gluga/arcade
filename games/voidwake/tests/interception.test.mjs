import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,command,tick,queueProjectile,beginCrisis} from '../core.js';
import {incomingThreats,interceptAssigned,freeDrones} from '../operations.js';
import {emptyState,validState,normalize} from '../progress.js';

function battle(){const s=newRun(42);beginCrisis(s,'ambush');command(s,'respond','fight');s.systems.weapons.power=0;s.encounter.enemyClock=5;s.director.clock=60;return s;}
const advance=(s,seconds)=>{for(let i=0;i<seconds*20;i++)tick(s,.05);};

test('one intercept order covers a volley in impact order without stealing working or destroyed drones',()=>{
 const s=battle();s.systems.engines.health=20;assert(command(s,'drone',{task:'repair',room:'engines',id:0}));s.deck.drones[1].health=0;
 const far=queueProjectile(s,20,'pod'),near=queueProjectile(s,20,'beam'),mid=queueProjectile(s,20);
 const before=structuredClone(s.deck.drones.slice(0,2)),events=[];
 assert(command(s,'intercept',null,(type)=>events.push(type)));
 assert.deepEqual(s.deck.drones.slice(0,2),before);assert.equal(s.deck.drones[2].target,near.id);assert.equal(s.deck.drones[3].target,mid.id);
 assert.deepEqual(incomingThreats(s).map(p=>p.id),[far.id]);assert.equal(freeDrones(s).length,0);assert.equal(events.filter(t=>t==='checkpoint').length,1);
 assert(validState({...emptyState(),run:s}));
});

test('repeated orders and direct clicks never assign two interceptors to the same threat',()=>{
 const s=battle(),p=queueProjectile(s,20);assert(command(s,'drone',{task:'intercept',target:p.id}));
 const before=structuredClone(s.deck);assert(!command(s,'intercept'));assert(!command(s,'drone',{task:'intercept',target:p.id}));assert.deepEqual(s.deck,before);
 assert(command(s,'recall',0));assert(!interceptAssigned(s,p.id));assert(command(s,'intercept'));assert.equal(s.deck.drones[1].target,p.id);assert.equal(s.deck.drones[0].phase,'returning');
});

test('smart interception still travels, absorbs drone wear, awards each interception once and resumes exactly',()=>{
 const s=battle();for(let i=0;i<3;i++)queueProjectile(s,20);const score=s.score,shield=s.shield;assert(command(s,'intercept'));assert.equal(s.deck.projectiles.length,3);
 advance(s,.5);const loaded=normalize({...emptyState(),run:structuredClone(s)}).run;advance(s,1);advance(loaded,1);
 assert.deepEqual(loaded,s);assert.equal(s.deck.projectiles.length,0);assert.equal(s.shield,shield);assert.equal(s.score,score+36);assert.equal(s.deck.drones.filter(d=>d.health===92).length,3);
 assert(!command(s,'intercept'));advance(s,2.1);assert.equal(s.score,score+36);assert.equal(freeDrones(s).length,4);assert(validState({...emptyState(),run:s}));
});

test('intercept respects tutorial gates and is available for the combat lesson',()=>{
 const s=battle();s.tutorial={step:0};queueProjectile(s,20);assert(!command(s,'intercept'));assert.equal(freeDrones(s).length,4);
 s.tutorial.step=7;assert(command(s,'intercept'));assert.equal(freeDrones(s).length,3);
});
