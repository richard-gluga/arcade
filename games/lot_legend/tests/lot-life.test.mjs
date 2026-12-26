import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,emptyState,walkable,walkTo,tick,greet} from '../core.js';
import {validState,normalize} from '../progress.js';
import {lotThings,thingAt,thingDistance,nearbyThing,thingContent,beginLotExchange,answerLotExchange} from '../lot-life.js';
const payload=s=>({...emptyState(),career:s});
const visit=(s,id)=>{const o=lotThings(s).find(o=>o.id===id);Object.assign(s.player,{x:o.sx,y:o.sy,tx:o.sx,ty:o.sy,target:0});return beginLotExchange(s,id);};
test('every car and prop has a reachable approach point, accurate hit target and actual walk route',()=>{
 const s=newCareer(123),things=lotThings(s);assert.equal(things.length,23);assert.equal(new Set(things.map(o=>o.id)).size,23);
 for(const o of things){assert(walkable(o.sx,o.sy),o.id+' destination');assert.equal(thingAt(s,{x:o.x,y:o.y})?.id,o.id);assert(thingDistance({x:o.sx,y:o.sy},o)<=48,o.id+' reachable');
  const route=newCareer(123);route.customers=[];route.expansion.parties=[];assert(walkTo(route,o.sx,o.sy));let frames=0;while(thingDistance(route.player,o)>48&&frames++<1200)tick(route,.025);assert(frames<1200,o.id+' route completes');assert.equal(route.dialog,null);assert(validState(payload(route)),o.id+' walking saves');
 }
});
test('all exchanges have multiple distinct authored actions and exhaust reply pools before repeating across saves',()=>{
 const s=newCareer(123),texts=new Set();let actions=0;
 for(const o of lotThings(s).filter(o=>o.kind!=='tradein')){const e=visit(s,o.id);assert(e,o.id);assert(e.actions.length>=2);for(const a of e.actions){actions++;const first=answerLotExchange(s,e,a.id);assert(first&&first.text.length<250);texts.add(first.text);const saved=normalize(payload(s)).career,restored=visit(saved,o.id),second=answerLotExchange(saved,restored,a.id);assert.notEqual(second.text,first.text,o.id+'/'+a.id);assert(validState(payload(saved)));assert.deepEqual(saved.rng,s.rng,'jokes do not consume sales RNG');}}
 assert(actions>=60);assert(texts.size>=48,'car duplicates share model-specific writing');
});
test('scenery never changes money, time, inventory, commitments, XP or scores and invalid interactions do nothing',()=>{
 const s=newCareer(123),before=structuredClone(s);for(const o of lotThings(s).filter(o=>o.kind!=='tradein')){const e=visit(s,o.id);for(const a of e.actions)answerLotExchange(s,e,a.id);}
 const after=structuredClone(s);delete before.spoken;delete after.spoken;delete before.player;delete after.player;assert.deepEqual(after,before);assert(s.spoken.length<=96);
 const same=structuredClone(s);assert.equal(beginLotExchange(s,'made-up'),null);assert.equal(answerLotExchange(s,null,'invent'),null);assert.deepEqual(s,same);
 Object.assign(s.player,{x:1600,y:1000,tx:1600,ty:1000});assert.equal(beginLotExchange(s,'fern'),null);
 const c=s.customers[0];Object.assign(s.player,{x:c.x,y:c.y,tx:c.x,ty:c.y});assert(greet(s,c.id));assert.equal(beginLotExchange(s,'car-0'),null);
});
test('empty displays and the player car describe actual inventory and earned lifestyle',()=>{
 const s=newCareer(123);s.daily.stock[5]=1;const empty=thingContent(s,lotThings(s).find(o=>o.id==='car-6'));assert.match(empty.opening,/empty.*1 .*available/);assert(!empty.actions.some(a=>a.id==='seat'));
 s.daily.stock[0]=0;const sold=visit(s,'car-0');assert.match(sold.opening,/sold out/);assert(!sold.actions.some(a=>a.id==='tyres'));assert(nearbyThing(s));
 const starter=visit(s,'personal');s.totalEarned=s.wallet=100000;s.totalSales=100;s.awards=5;const rich=visit(s,'personal');assert.notEqual(rich.thing.title,starter.thing.title);assert.match(rich.opening,/42\/100/);assert.match(answerLotExchange(s,rich,'home').text,/skyline|route home/);
});
test('skills, persona, awards and remembered sales unlock relevant optional exchanges',()=>{
 const s=newCareer(123);assert(!visit(s,'fern').actions.some(a=>a.id==='trained'));s.rpg.xp=10450;s.rpg.ranks[5]=1;assert(visit(s,'fern').actions.some(a=>a.id==='trained'));
 s.rpg.ranks[4]=3;s.rpg.ranks[7]=1;assert(visit(s,'sign').actions.some(a=>a.id==='summon'));s.persona=3;assert(visit(s,'car-0').actions.some(a=>a.id==='spec'));
 s.awards=1;assert(visit(s,'trophy').actions.some(a=>a.id==='winner'));assert(!visit(s,'finance').actions.some(a=>a.id==='regret'));s.daily.antics.complaints=1;assert(visit(s,'finance').actions.some(a=>a.id==='regret'));assert(validState(payload(s)));
});
