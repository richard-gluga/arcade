import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,STEP} from '../engine.js';
import {LEVELS} from '../level.js';
import {POWER_TYPES,collectPower,attractRings} from '../powerups.js';
import {spawnEnemy,updateEncounters} from '../encounters.js';
import {updateBoss} from '../bosses.js';
const fresh=level=>{const events=[],g=new Game((type,data)=>events.push({type,...data}),level);g.reset();return {g,events};};
const give=(g,type)=>collectPower(g,{type,x:g.player.x,y:g.player.y,taken:false});
const advance=(g,time,input={})=>{for(let i=0;i<Math.round(time/STEP);i++)g.update(STEP,input);};
for(const level of LEVELS)test(`${level.name}: five rare capsules reward platforming and exploration`,()=>{
 const {g}=fresh(level),other=fresh(level).g;assert.equal(g.powerItems.length,5);assert.equal(new Set(g.powerItems.map(p=>p.id)).size,5);
 const ordered=[...g.powerItems].sort((a,b)=>a.x-b.x);assert(ordered[0].x>=2400);assert(ordered.at(-1).x<=level.BOSS.left-1000);for(let i=1;i<ordered.length;i++)assert(ordered[i].x-ordered[i-1].x>=1000);assert(g.powerItems.filter(p=>p.surface).length>=4);
 for(const type of Object.keys(POWER_TYPES))assert(g.powerItems.some(p=>p.type===type));
 for(const route of level.ROUTES)assert(g.powerItems.some(p=>p.surface===(route.rewardSurface||route.id+'-b')));
 for(const p of g.powerItems){assert.equal(p.y,level.objectY(p)-40);assert(!level.isGap(p.x)||p.surface);assert(!level.SPIKES.some(s=>s.surface===p.surface&&p.x>s.x-100&&p.x<s.x+s.w+100));}
 const item=g.powerItems[0];Object.assign(g.player,{x:item.x-55,y:level.objectY(item,item.x-55)-25,support:level.objectSurface(item),vx:1200,grounded:true});g.update(.1,{axis:1,roll:true});assert(item.taken,'swept high-speed pickup');assert.equal(g.powers.shield,1);assert.equal(other.powerItems[0].taken,false);
});
test('shield absorbs one hit without ring loss, has a short grace window, and does not protect falls',()=>{
 const {g,events}=fresh();g.rings=12;give(g,'shield');g.hurt(200);assert.equal(g.rings,12);assert.equal(g.powers.shield,0);assert(g.player.invincible>1);assert.equal(g.looseRings.length,0);g.hurt(200);assert.equal(g.rings,12);
 g.player.invincible=0;g.hurt(200);assert.equal(g.rings,0);assert.equal(g.looseRings.length,12);assert.equal(events.filter(e=>e.type==='shield_break').length,1);
 give(g,'shield');give(g,'star');g.player.y=g.level.FALL_LIMIT+1;g.player.vy=300;g.player.grounded=false;g.update(STEP,{});assert.equal(g.deaths,1);assert.equal(g.powers.shield,0);assert.equal(g.powers.star,0);
});
test('star protects against damage and armored enemies without bypassing boss attack windows',()=>{
 const {g}=fresh();give(g,'star');g.rings=8;g.hurt(500);assert.equal(g.rings,8);
 g.enemies=[spawnEnemy({type:'snail',x:180},g.level)];g.obstacles=[];g.player.rolling=false;updateEncounters(g,STEP);assert(g.enemies[0].dead);assert.equal(g.score,400);updateEncounters(g,STEP);assert.equal(g.score,400);
 Object.assign(g.boss,{phase:'warning',timer:0,duration:1,supplies:[]});Object.assign(g.player,{x:g.boss.x,y:g.boss.y,vx:0,vy:0,grounded:true,rolling:false});const hp=g.boss.hp;updateBoss(g,STEP);assert.equal(g.boss.hp,hp);assert.equal(g.rings,8);
 g.powers.star=.001;g.update(STEP,{});assert.equal(g.powers.star,0);g.hurt(g.player.x+20);assert.equal(g.rings,0);
});
test('magnet attracts rings with ordinary once-only scoring, expires, and never re-scores loose rings',()=>{
 const {g}=fresh();g.ringItems=[{x:330,y:480,taken:false},{x:700,y:480,taken:false}];give(g,'magnet');advance(g,1);assert(g.ringItems[0].taken);assert.equal(g.ringItems[1].x,700);assert.equal(g.rings,1);assert.equal(g.collected,1);assert.equal(g.score,100);advance(g,.2);assert.equal(g.score,100);
 g.looseRings=[{x:300,y:480,vx:0,vy:0,life:4,age:.7}];advance(g,.8);assert.equal(g.rings,2);assert.equal(g.collected,1);assert.equal(g.score,100);
 g.powers.magnet=.001;g.ringItems.push({x:330,y:480,taken:false});g.update(STEP,{});assert.equal(g.powers.magnet,0);assert.equal(g.ringItems.at(-1).x,330);
});
test('magnet cannot pull rings through terrain or a platform deck',()=>{
 const {g}=fresh();const p=g.level.PLATFORMS.find(p=>p.id==='canopy-a'),x=p.x+300,y=g.level.surfaceY(p,x);
 Object.assign(g.player,{x,y:y+50});g.ringItems=[{x:x+20,y:y-48,taken:false}];give(g,'magnet');attractRings(g,1);assert.equal(g.ringItems[0].y,y-48);
 Object.assign(g.player,{x:180,y:515});g.ringItems=[{x:200,y:570,taken:false}];attractRings(g,1);assert.equal(g.ringItems[0].y,570);
});
test('feather gives one extra jump per landing and respects jump edges, release and expiry',()=>{
 const {g}=fresh();give(g,'feather');g.update(STEP,{jump:true});assert.equal(g.player.airJumpUsed,false);advance(g,.15,{jump:true});g.update(STEP,{});g.update(STEP,{jump:true});assert(g.player.airJumpUsed);assert(g.player.vy<-550);
 advance(g,.1,{jump:true});g.update(STEP,{});const vy=g.player.vy;g.update(STEP,{jump:true});assert(g.player.vy>vy,'third press cannot restart ascent');advance(g,1.5);assert(g.player.grounded);assert.equal(g.player.airJumpUsed,false);
 g.powers.feather=.001;g.update(STEP,{jump:true});g.update(STEP,{});const next=g.player.vy;g.update(STEP,{jump:true});assert.equal(g.powers.feather,0);assert(g.player.vy>next);
});
test('cache grants exactly ten rings and 1,000 points once; retries retain consumed capsules',()=>{
 const {g,events}=fresh();const item=g.powerItems.find(p=>p.type==='cache');assert(collectPower(g,item));assert(!collectPower(g,item));assert.equal(g.rings,10);assert.equal(g.collected,10);assert.equal(g.score,1000);assert.equal(events.filter(e=>e.type==='powerup').length,1);
 g.die();g.respawn();assert(item.taken);assert(!collectPower(g,item));assert.equal(g.score,1000);g.reset();assert(g.powerItems.every(p=>!p.taken));assert.equal(g.score,0);
});
test('powers combine, refresh within their duration, pause in special stages, and clear on reset',()=>{
 const {g}=fresh();for(const type of ['shield','magnet','star','feather'])give(g,type);advance(g,1);assert(g.powers.magnet<10);give(g,'magnet');assert.equal(g.powers.magnet,10);give(g,'magnet');assert.equal(g.powers.magnet,10);
 g.status='paused';const powers={...g.powers};advance(g,2);assert.deepEqual(g.powers,powers);g.status='playing';
 const x=g.level.CHECKPOINTS[0]+1;Object.assign(g.player,{x,y:g.level.groundY(x)-25,vx:0,grounded:true});g.checkpoint=g.level.CHECKPOINTS[0];assert(g.enterSpecial());g.beginSpecial();advance(g,2);assert.deepEqual(g.powers,powers);g.leaveSpecial();g.update(STEP,{});assert(g.powers.magnet<powers.magnet);
 g.reset(LEVELS[5]);assert.deepEqual(g.powers,{shield:0,magnet:0,star:0,feather:0});assert.equal(g.player.airJumpUsed,false);
});

test('magnet respects moving decks and can reach through a collapsed deck',()=>{
 const {g}=fresh(LEVELS[3]),deck=g.platforming.platforms[0],x=deck.x+deck.w/2;
 Object.assign(g.player,{x,y:deck.y-25});g.ringItems=[{x:x+20,y:deck.y+30,taken:false}];give(g,'magnet');attractRings(g,.1);assert.equal(g.ringItems[0].y,deck.y+30);deck.inactive=true;attractRings(g,.1);assert(g.ringItems[0].y<deck.y+30);
});
