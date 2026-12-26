import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../core.js';
import {validState,normalizeState} from '../contract.js';
const bee=()=>{const s=g.emptyState();g.startShift(s,'worker');return s;};
test('hive entry requires an active bee at home and keeps a safe, valid save anchor',()=>{
 const s=bee();s.run.x=50;assert.equal(g.enterHive(s),null);s.run.x=-5;s.run.z=2;s.run.bag=4;
 const v=g.enterHive(s);assert.ok(v);assert.equal(s.run.bag,4);assert.ok(g.distance(s.run,g.HIVE)<3.6);assert.ok(validState(s));assert.deepEqual(normalizeState(JSON.parse(JSON.stringify(s))),s);
 s.run.phase='complete';assert.equal(g.enterHive(s),null);
});
test('rest heals over time once, pauses outdoor clocks, and never creates progression rewards',()=>{
 const s=bee(),v=g.enterHive(s);s.run.health=1;s.run.energy=2;g.colonyAction(s,'ramble_start',0);v.x=-8;v.z=2;
 const before=structuredClone(s);assert.equal(g.hiveAction(s,v).type,'hive_rest');assert.equal(s.run.health,1);
 const events=[];for(let i=0;i<200;i++)events.push(...g.tickHive(s,v,.05));
 assert.equal(s.run.health,g.maxHealth(s));assert.equal(s.run.energy,100);assert.equal(events.filter(e=>e.type==='hive_recovered').length,1);
 for(const key of ['world','life','training','colony','merit','honey','jobs'])assert.deepEqual(s[key],before[key],key+' stays unchanged');
 assert.equal(s.run.elapsed,before.run.elapsed);assert.deepEqual(s.run.threats,before.run.threats);assert.deepEqual(s.run.enemies,before.run.enemies);assert.ok(validState(s));
 g.tickHive(s,v,.05,{x:1});assert.equal(v.resting,false);assert.equal(g.hiveAction(s,v).type,'hive_rest');
});
test('every room is reachable, movement is bounded and a long frame cannot instantly heal',()=>{
 const s=bee(),v=g.enterHive(s);
 for(const room of g.HIVE_ROOMS){for(let i=0;i<400&&g.distance(v,room)>.2;i++){const d=g.distance(v,room);g.tickHive(s,v,.05,{x:(room.x-v.x)/d,z:(room.z-v.z)/d});}assert.ok(g.distance(v,room)<.3);assert.ok(g.hivePrompt(s,v));}
 for(let i=0;i<600;i++)g.tickHive(s,v,.05,{x:1,z:-1});assert.ok(v.x<=13&&v.z>=-10);
 for(const point of [{x:100,z:100},{x:-100,z:-100},{x:13,z:-9}]){const target=g.clampHivePoint(point);Object.assign(v,target);g.tickHive(s,v,.05);assert.equal(v.x,target.x);assert.equal(v.z,target.z);}
 v.x=-8;v.z=2;s.run.health=1;s.run.energy=0;g.hiveAction(s,v);g.tickHive(s,v,100);assert.equal(s.run.health,1);assert.ok(s.run.energy<=1.3);
});
test('all residents offer contextual conversations, without XP or repeatable rewards',()=>{
 const s=bee(),v=g.enterHive(s),before=structuredClone(s);
 for(const resident of g.HIVE_RESIDENTS){Object.assign(v,{x:resident.x,z:resident.z});for(let i=0;i<4;i++){const e=g.hiveAction(s,v);assert.equal(e.type,'hive_chat');assert.equal(e.bee,resident.id);assert.equal(e.turn,i%3);assert.ok(g.hiveDialogue(s,e.bee,e.turn));}}
 assert.deepEqual(s,before);assert.match(g.hiveDialogue(s,'queen'),/5 bees/);s.colony.growth=42;assert.match(g.hiveDialogue(s,'queen'),/32 bees/);s.life.buildings.kitchen=true;assert.match(g.hiveDialogue(s,'bumble'),/Fresh honey cakes/);
});
