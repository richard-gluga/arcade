import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,acceptJob,interact,target,upgrade,vehicle,rival,tick,cancelJob} from '../core.js';
import {coaching} from '../tutorial.js';
import {validCareer} from '../progress.js';
import {obstructed} from '../world.js';
const stop=s=>{Object.assign(s.position,{...target(s),angle:0,speed:0});delete s.position.name;delete s.position.id;delete s.position.district;return interact(s,'2026-10-21');};
const round=()=>{const s=newCareer('2026-10-21');acceptJob(s,'newspaper');interact(s);return s;};
test('first handoff is unopposed; subsequent races move on the streets and preserve their clock on restore',()=>{
 const s=round();assert.equal(rival(s),null);stop(s);const beginning=rival(s);assert.equal(beginning.name,'Juno');assert.equal(beginning.headStart,6);assert.equal(beginning.progress,0);
 for(let i=0;i<480;i++)tick(s,1/60,{});const racing=rival(s);assert(racing.progress>0&&racing.progress<1);assert(!obstructed(racing.position,9));assert.deepEqual(rival(JSON.parse(JSON.stringify(s))),racing);const paused=structuredClone(s);tick(s,600);assert.deepEqual(s,paused);assert(validCareer(s));
});
test('winning pays one bounded bonus through the same delivery and lease accounting',()=>{
 const s=round();stop(s);const cash=s.cash,pay=s.job.pay;const r=stop(s),delivery=r.events.find(e=>e.type==='delivery'),win=r.events.find(e=>e.type==='rival-result');assert.equal(win.result,'won');assert.equal(win.amount,18);assert.equal(delivery.gross,pay+delivery.tip+delivery.streak+delivery.early+18);assert.equal(s.cash,cash+delivery.gross);assert(!interact(s).ok,'a second press cannot repeat this handoff');assert(validCareer(s));
});
test('a lost race and damaged cargo keep normal delivery pay, and the next stop starts a fresh race',()=>{
 const s=round();stop(s);s.job.elapsed=rival(s).duration;const pay=s.job.pay,result=stop(s);assert.equal(result.events.find(e=>e.type==='rival-result').result,'lost');const d=result.events.find(e=>e.type==='delivery');assert.equal(d.gross,pay+d.tip+d.streak+d.early-d.penalty);assert.equal(d.bonus,0);assert.equal(rival(s).progress,0);s.job.quality=69;const damaged=stop(s);assert.equal(damaged.events.find(e=>e.type==='rival-result').result,'damaged');assert.equal(damaged.events.find(e=>e.type==='delivery').bonus,0);assert.equal(s.job,null);assert.equal(rival(s),null);assert(validCareer(s));
});
test('race result is identical after a mid-race cloud-shaped restore; cancelling removes the opponent',()=>{
 const s=round();stop(s);s.job.elapsed=7;const restored=JSON.parse(JSON.stringify(s));assert.deepEqual(stop(s),stop(restored));assert.deepEqual(s,restored);cancelJob(restored);assert.equal(rival(restored),null);
});
test('the guided opening follows genuine pickups, deliveries, the first upgrade and the food unlock',()=>{
 const s=newCareer('2026-10-21');acceptJob(s,'newspaper');assert.equal(coaching(s,target(s)).id,'pickup');interact(s);assert.equal(coaching(s,target(s)).id,'move');Object.assign(s.position,{x:target(s).x,y:target(s).y});assert.equal(coaching(s,target(s)).id,'deliver');stop(s);assert.equal(coaching(s,target(s)).id,'rival');stop(s);assert.equal(coaching(s,target(s)).id,'care');stop(s);assert.equal(coaching(s,target(s)).id,'upgrade');assert(s.cash>=45);assert(upgrade(s,0).ok);assert.equal(vehicle(s).upgrades[0],1);assert.equal(coaching(s,target(s)).id,'dispatch');acceptJob(s,'food');assert.equal(coaching(s,target(s)).id,'food');stop(s);assert.equal(coaching(s,target(s)).id,'graduate');stop(s);assert.equal(coaching(s,target(s)),null);assert(coaching(s,target(s),{force:true}));assert(validCareer(s));
});
test('coaching uses the active input device without requiring keyboard controls on touch or controller',()=>{
 const s=round();assert.match(coaching(s,target(s),{input:'touch'}).copy,/thumbstick/);assert.match(coaching(s,target(s),{input:'controller'}).copy,/left stick/);stop(s);assert.match(coaching(s,target(s),{input:'touch'}).copy,/Hold ↟/);assert.match(coaching(s,target(s),{input:'controller'}).copy,/right bumper/);
});
test('returning a tutorial route guides the rider back through dispatch and collection',()=>{
 const s=round();stop(s);cancelJob(s);assert.equal(coaching(s,target(s)).action,'dispatch');acceptJob(s,'newspaper');assert.equal(coaching(s,target(s)).id,'pickup');assert.equal(coaching(s,target(s)).action,null);Object.assign(s.position,{x:target(s).x,y:target(s).y});assert.equal(coaching(s,target(s)).action,'collect');stop(s);assert.equal(coaching(s,target(s)).id,'rival');
});
