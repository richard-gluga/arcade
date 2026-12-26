import test from 'node:test';
import assert from 'node:assert/strict';
import {newLife,completeProject,followPath} from '../core.js';
import {quests,selectedQuest,readPin,writePin} from '../quests.js';
import {waypoint,placeTarget,navigator} from '../navigation.js';
import {worldNodes,localMarkers,viewport} from '../atlas.js';
import {route,place,walkable} from '../world.js';
import {validState,emptyState} from '../progress.js';

test('quest checklists follow real progress, select ready rewards, and finish without additional payouts',()=>{const s=newLife(0,1),before=structuredClone(s);assert.equal(selectedQuest(s).id,'project:orientation');quests(s);assert.deepEqual(s,before);s.stats.met=3;s.stats.classes=1;s.friends.slice(0,3).forEach(f=>f.points=10);assert(selectedQuest(s).ready);const cash=s.cash;assert(completeProject(s,'orientation').ok);assert.equal(s.cash,cash+30);assert(quests(s).find(q=>q.id==='project:orientation').done);assert.notEqual(selectedQuest(s,'project:orientation').id,'project:orientation');assert(validState({...emptyState(),life:s}));});
test('unknown discoveries stay out of journal and maps; recorded clues and visited regions appear',()=>{const s=newLife(0,1);assert(!quests(s).some(q=>q.id.startsWith('secret:')||q.id.startsWith('curio:')));assert(!worldNodes(s).some(n=>n.id==='station'||n.id==='crumborough'||n.id==='lostroom'));assert(!localMarkers(s).some(p=>p.id==='dial'));s.exploration.clues.push('dial');s.curios.clues.push('receipt');s.saga.hidden.visited.push('station');assert(quests(s).some(q=>q.id==='secret:dial'));assert(quests(s).some(q=>q.id==='curio:receipt'));assert(worldNodes(s).some(n=>n.id==='station'));assert(localMarkers(s).some(p=>p.id==='dial'));assert(worldNodes(s).find(n=>n.id==='rival').locked);});
test('quest pin is bounded, isolated by identity and story seed, and optional storage never blocks play',()=>{const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},s=newLife(0,1);writePin(storage,'guest',s,'project:robot');assert.equal(readPin(storage,'guest',s),'project:robot');assert.equal(readPin(storage,'other',s),'');assert.equal(readPin(storage,'guest',newLife(0,2)),'');writePin(storage,'guest',s,'not-a-quest');assert.equal(readPin(storage,'guest',s),'');assert.doesNotThrow(()=>writePin({setItem(){throw Error();}},'guest',s,'career'));});
test('navigation uses the current interior exit, destination door and interior interaction in sequence',()=>{const s=newLife(0,1),task={action:'route',id:'library'};Object.assign(s,{room:'home',x:320,y:212});let p=waypoint(s,task);assert.equal(p.id,'exit');assert.equal(p.room,'home');Object.assign(s,{room:null,x:392,y:1340});p=waypoint(s,task);assert.equal(p.id,'library');assert.equal(p.verb,'Enter');Object.assign(s,{room:'library',x:320,y:388});p=waypoint(s,task);assert.equal(p.id,'activity');assert.equal(p.room,'library');const path=navigator()(s,p);assert(path.reachable&&path.points.length);assert.equal(s.room,'library');});
test('regional navigation guides via transit, connected passages and special exits without changing game state',()=>{const s=newLife(0,1),task={action:'route',id:'hall'};for(const [room,id]of [['harbor','transit'],['clubhouse','homegate'],['station','back'],['mall','station-door'],['stormfloor','lift'],['lostroom','curio-exit'],['crumborough','odd-exit']]){Object.assign(s,{room,x:500,y:370});assert.equal(waypoint(s,task).id,id,room);}Object.assign(s,{room:null,x:880,y:470});const before=structuredClone(s);assert.equal(waypoint(s,{target:placeTarget('harbor')}).id,'bus');assert.deepEqual(s,before);});
test('live classmate positions, menu-only steps and map bounds remain coherent',()=>{const s=newLife(0,1),task={action:'find-friend',id:'maya'};assert.equal(waypoint(s,task,[{id:'maya',x:100,y:100}]).x,100);assert.equal(waypoint(s,task,[{id:'maya',x:200,y:200}]).x,200);assert.equal(waypoint(s,{action:'open',id:'bag'}),null);Object.assign(s,{x:2870,y:2040});const v=viewport(s);assert(v.x+v.w<=2880&&v.y+v.h<=2048);s.room='home';assert.equal(viewport(s).w,640);s.room='harbor';assert.equal(viewport(s).w,1024);});

test('project meters advance with partial requirements and next steps update at a threshold',()=>{const s=newLife(0,1);s.knowledge=6;let q=selectedQuest(s,'project:robot');assert.equal(q.progress,.12);assert.equal(q.task.id,'library');s.knowledge=25;q=selectedQuest(s,'project:robot');assert.equal(q.progress,.5);assert.equal(q.task.id,'lab');});

test('unexpected affairs enter the journal only after discovery and track existing endings',()=>{const s=newLife(0,1);assert(!quests(s).some(q=>q.id.startsWith('odd:')));s.oddities.court.evidence=1;s.oddities.copy.phase=1;s.oddities.copy.task=1;s.oddities.copy.day=1;s.oddities.copy.minute=480;s.oddities.city.visited=true;assert.equal(quests(s).filter(q=>q.id.startsWith('odd:')).length,3);assert.equal(selectedQuest(s,'odd:copy').task.target.room,null);s.day=2;assert.equal(selectedQuest(s,'odd:copy').task.target.room,'lab');s.oddities.court.verdict=1;assert(quests(s).find(q=>q.id==='odd:court').done);});

test('completed projects retain a completed checklist after spending their required savings',()=>{const s=newLife(0,1);s.done.push('roof');s.cash=0;const q=quests(s).find(q=>q.id==='project:roof');assert(q.steps.every(t=>t.done));assert.equal(q.progress,1);});

test('walking guidance retains a valid route as the player advances along it',()=>{const s=newLife(0,1);Object.assign(s,{room:'home',x:320,y:212});const task={action:'route',id:'library'},nav=navigator(),first=nav(s,waypoint(s,task));assert(first.points.length>2);const end=first.points.at(-1);Object.assign(s,first.points[1]);const next=nav(s,waypoint(s,task));assert(next.reachable);assert(next.points.length<=first.points.length);assert.deepEqual(next.points.at(-1),end);});

test('known clues explain unmet weather, time and earlier-ticket conditions without changing progress',()=>{const s=newLife(0,1);s.curios.clues=['trolley','platform'];s.exploration.clues=['dome'];const before=structuredClone(s);for(const id of ['curio:trolley','curio:platform','secret:dome'])assert(selectedQuest(s,id).task.waiting,id);assert.deepEqual(s,before);});


test('automatic walking reaches building corners exactly at different frame rates without snagging',()=>{
 for(const dt of [1/60,1/30,.05,.016,.023])for(const sprint of [false,true]){
  const s=newLife(0,1);Object.assign(s,{x:392,y:1340});
  const path=route(s,place('library')),end={...path.at(-1)};
  for(let frame=0;frame<2400&&path.length;frame++){followPath(s,path,dt,sprint);assert(walkable(s.x,s.y,s.room),`collision at ${dt}, sprint ${sprint}`);}
  assert.equal(path.length,0,`snag at ${dt}, sprint ${sprint}`);assert.equal(s.x,end.x);assert.equal(s.y,end.y);
 }
});
test('automatic walking handles a current waypoint and a short final step without overshooting',()=>{
 const s=newLife(0,1);Object.assign(s,{room:'home',x:320,y:388});const path=[{x:320,y:388},{x:321,y:388}];followPath(s,path,.05);assert.equal(path.length,1);followPath(s,path,.05);assert.equal(path.length,0);assert.equal(s.x,321);assert.equal(s.y,388);
});
