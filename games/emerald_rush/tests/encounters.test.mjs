import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,STEP} from '../engine.js';
import {LEVELS} from '../level.js';
import {ENEMY_TYPES,OBSTACLE_TYPES,spawnEnemy,spawnObstacles,updateEncounters,movementField,sweptHit} from '../encounters.js';
const fresh=level=>{const events=[],g=new Game(t=>events.push(t),level);g.reset();return {g,events};};
const place=(g,x,y,extra={})=>Object.assign(g.player,{x,px:x,y,py:y,vx:0,vy:0,invincible:0,grounded:true,rolling:false,...extra});
function enemyFixture(type){const level=LEVELS.find(l=>l.FIELD_GUIDE.enemies.includes(type)),{g,events}=fresh(level);g.enemies=[spawnEnemy({type,x:900},level)];g.obstacles=[];place(g,200,level.groundY(200)-25);return {g,events,e:g.enemies[0]};}
function obstacleFixture(type){const level=LEVELS.find(l=>l.FIELD_GUIDE.obstacles.includes(type)),{g,events}=fresh(level);g.enemies=[];g.obstacles=spawnObstacles([{...OBSTACLE_TYPES[type],id:'fixture',type,x:900,y:level.groundY(900),offset:0}]);return {g,events,o:g.obstacles[0],floor:level.groundY(900)};}
for(const level of LEVELS){
 test(`${level.name}: two new enemy and obstacle types occupy safe authored surfaces`,()=>{
  const {g}=fresh(level),other=fresh(level).g;
  assert.equal(level.FIELD_GUIDE.enemies.length,2);assert.equal(level.FIELD_GUIDE.obstacles.length,2);
  for(const type of level.FIELD_GUIDE.enemies)assert(g.enemies.some(e=>e.type===type));
  for(const type of level.FIELD_GUIDE.obstacles)assert(g.obstacles.some(o=>o.type===type));
  for(const o of g.obstacles){assert(o.x<level.BOSS.left-800);if(level.LOOP)assert(o.x>level.LOOP.x+500);assert(Number.isFinite(o.y));if(!o.surface)for(const [a,b]of level.GAPS)assert(o.x+o.w/2+90<=a||o.x-o.w/2-90>=b);else{const s=level.objectSurface(o);assert(o.x-o.w/2>s.x);assert(o.x+o.w/2<s.x+s.w);}}
  assert.notEqual(g.enemies,other.enemies);assert.notEqual(g.obstacles,other.obstacles);g.obstacles[0].broken=true;assert(!other.obstacles[0].broken);
 });
 test(`${level.name}: pause freezes attacks and death clears transient hazards without farming rewards`,()=>{
  const {g}=fresh(level);g.enemies[1].dead=true;g.obstacles[0].broken=true;g.projectiles.push({x:100,y:100,vx:200,vy:0,life:2});g.status='paused';const snapshot=structuredClone({enemies:g.enemies,obstacles:g.obstacles,projectiles:g.projectiles});g.update(1,{axis:1});assert.deepEqual({enemies:g.enemies,obstacles:g.obstacles,projectiles:g.projectiles},snapshot);
  g.status='playing';g.score=800;g.enemies[2].state='attack';g.enemies[2].timer=.4;g.checkpoint=level.CHECKPOINTS[1];g.respawn();assert.equal(g.projectiles.length,0);assert(g.enemies[1].dead);assert.equal(g.enemies[2].state,'idle');assert(g.obstacles[0].broken);assert.equal(g.score,800);
  g.reset();assert(g.enemies.every(e=>!e.dead));assert(g.obstacles.every(o=>!o.broken));assert.equal(g.score,0);
 });
}
test('each enemy has distinct motion or attack behavior and one bounded defeat reward',()=>{
 assert.equal(new Set(Object.values(ENEMY_TYPES).map(e=>e.behavior)).size,Object.keys(ENEMY_TYPES).length);
 for(const type of Object.keys(ENEMY_TYPES).filter(t=>t!=='crab')){
  const {g,e,events}=enemyFixture(type);updateEncounters(g,STEP);const y=e.y;
  place(g,e.x,y-8,{grounded:false,rolling:true,vy:120,py:y-60});g.rings=10;updateEncounters(g,STEP);
  assert(e.dead,type+' is defeatable by a descending spin');assert.equal(g.score,e.points);assert.equal(events.filter(t=>t==='enemy').length,1);
  for(let i=0;i<30;i++)updateEncounters(g,STEP);assert.equal(g.score,e.points);
 }
});
test('closed armor resists ground rolls; an exposed shell or a descending stomp defeats it',()=>{
 for(const type of ['snail','beetle']){
  const {g,e,events}=enemyFixture(type);g.rings=3;updateEncounters(g,STEP);place(g,e.x,e.y,{rolling:true,vx:500});updateEncounters(g,STEP);assert(!e.dead);assert(events.includes('hurt'));assert.equal(g.score,0);
  e.clock=2.8;e.state='recovery';e.timer=0;place(g,e.x,e.y,{rolling:true,vx:500});updateEncounters(g,STEP);assert(e.dead);assert.equal(g.score,e.points);
 }
});
test('ranged enemies warn before firing and never aim between separated routes',()=>{
 for(const type of ['wasp','bloom']){
  const {g,e}=enemyFixture(type);place(g,e.x-300,g.level.objectY(e)-25);updateEncounters(g,STEP);assert.equal(e.state,'warning');assert.equal(g.projectiles.length,0);
  for(let i=0;i<80;i++)updateEncounters(g,STEP);assert.equal(g.projectiles.length,0);
  for(let i=0;i<24;i++)updateEncounters(g,STEP);assert.equal(g.projectiles.length,type==='bloom'?3:1);
  place(g,3000,100);for(let i=0;i<400;i++)updateEncounters(g,STEP);assert.equal(g.projectiles.length,0);
  e.state='idle';place(g,e.x,e.y+600);updateEncounters(g,STEP);assert.equal(e.state,'idle');assert.equal(g.projectiles.length,0);
 }
});
test('sliding, conveyors and gravity fields apply only inside their own surface or volume',()=>{
 for(const type of ['ice','conveyor','gravity']){
  const {g,o,floor}=obstacleFixture(type);place(g,o.x,floor-25);const field=movementField(g);
  if(type==='ice')assert(field.traction<1&&field.drag<1);if(type==='conveyor')assert.equal(Math.abs(field.belt),190);if(type==='gravity')assert.equal(field.gravity,850);
  place(g,o.x,floor+400);assert.deepEqual(movementField(g),{traction:1,drag:1,gravity:1900,belt:0});
  place(g,o.x+o.w+20,floor-25);assert.deepEqual(movementField(g),{traction:1,drag:1,gravity:1900,belt:0});
 }
});
test('breakable logs award once per run and the updraft responds to an airborne jump',()=>{
 const {g,o,floor}=obstacleFixture('driftwood');place(g,o.x,floor-25,{rolling:true,vx:800});updateEncounters(g,STEP);assert(o.broken);assert.equal(g.score,100);updateEncounters(g,STEP);assert.equal(g.score,100);g.respawn();assert.equal(g.score,100);
 const gust=obstacleFixture('gust');gust.o.timer=2;place(gust.g,gust.o.x,gust.floor-25);updateEncounters(gust.g,STEP);assert(gust.g.player.grounded);place(gust.g,gust.o.x,gust.floor-65,{grounded:false,vy:-250});updateEncounters(gust.g,STEP);assert.equal(gust.g.player.vy,-680);assert(!gust.g.player.jumpCut);
});
test('every damaging obstacle harms only its active shape; warnings and other elevations are safe',()=>{
 for(const type of ['geyser','crystal','stalactite','pendulum','boulder','press','laser']){
  const {g,o,floor,events}=obstacleFixture(type);g.rings=10;place(g,o.x,floor-25);
  if(o.period){o.clock=o.period-o.active-.1;updateEncounters(g,STEP);assert.equal(o.state,'warning');assert(!events.includes('hurt'));o.clock=o.period-o.active+.4;}
  else if(o.behavior==='fall'){o.state='active';o.dropY=floor-245;o.timer=.52;}
  else if(o.behavior==='boulder'){o.state='active';o.timer=.52;}
  else o.clock=0;
  // Determine the live shape with the player at a safe elevation, then collide with it.
  place(g,o.x,floor-600);updateEncounters(g,STEP);assert(!events.includes('hurt'),type+' cannot hurt another elevation');
  place(g,o.hitX,o.hitY,{grounded:false});updateEncounters(g,STEP);assert(events.includes('hurt'),type+' active collision');assert.equal(g.rings,0);
 }
});
test('swept contact catches fast crossings but rejects vertical and reverse-time misses',()=>{
 assert(sweptHit({px:0,py:100,x:200,y:100},100,100,10,10));assert(!sweptHit({px:0,py:0,x:200,y:0},100,100,10,10));assert(!sweptHit({px:150,py:100,x:200,y:100},100,100,10,10));assert(sweptHit({px:100,py:100,x:100,y:100},0,100,10,10,200,100));
});
test('a nearby snowball changes speed without teleporting',()=>{
 const {g,e}=enemyFixture('roller');e.clock=31;e.rollAngle=12;updateEncounters(g,STEP);const x=e.x;place(g,e.x-300,g.level.objectY(e)-25);updateEncounters(g,STEP);assert(Math.abs(e.x-x)<2);
});
test('entering a boss arena discards outside projectiles and suspends its route enemies',()=>{
 const {g}=fresh(LEVELS[0]);place(g,g.boss.left+50,g.boss.floor-25);g.projectiles.push({x:g.player.x,y:g.player.y,vx:0,vy:0,gravity:0,life:2});const before=structuredClone(g.enemies);updateEncounters(g,STEP);assert.equal(g.projectiles.length,0);assert.deepEqual(g.enemies,before);assert.equal(g.deaths,0);
});

test('an airborne defeat preserves a rising long jump and still bounces a falling stomp',()=>{
 for(const vy of [-700,-990,200]){const {g,e}=enemyFixture('bloom');updateEncounters(g,STEP);place(g,e.x,e.y,{grounded:false,rolling:true,vy,py:e.y-20});updateEncounters(g,STEP);assert(e.dead);assert.equal(g.player.vy,Math.min(vy,-440));}
});
