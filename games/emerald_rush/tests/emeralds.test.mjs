import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,STEP} from '../engine.js';
import {LEVELS} from '../level.js';
import {EMERALDS,emeraldCount,checkSuper,collectEmeralds} from '../emeralds.js';
import {collectPower} from '../powerups.js';
import {spawnEnemy,updateEncounters} from '../encounters.js';
import {updateBoss} from '../bosses.js';
const advance=(g,n,input={})=>{for(let i=0;i<n;i++)g.update(STEP,input);};
const fresh=(mask=0)=>{const events=[],g=new Game((type,detail)=>events.push({type,...detail}));g.reset(undefined,mask);return {g,events};};
test('seven unique emeralds belong to six stages, with two in Orbit Gardens',()=>{
 assert.deepEqual(LEVELS.flatMap(l=>l.EMERALDS.map(e=>e.id)).sort((a,b)=>a-b),[1,2,3,4,5,6,7]);
 assert.equal(LEVELS[5].EMERALDS.length,2);assert.equal(EMERALDS.length,7);
});
for(const level of LEVELS)for(const id of level.EMERALDS.map(e=>e.id))test(`${level.name}: hidden emerald ${id} is reachable with an ordinary held jump`,()=>{
 const {g,events}=fresh();g.reset(level);const e=level.EMERALDS.find(e=>e.id===id),base=level.PLATFORMS.find(p=>p.id===e.base),y=level.surfaceY(base,e.x)-25;
 Object.assign(g.player,{x:e.x,px:e.x,y,py:y,vx:0,vy:0,grounded:true,support:base});for(let i=0;i<480;i++){g.update(STEP,{jump:true,axis:Math.max(-1,Math.min(1,(e.x-g.player.x)*.02))});if(g.player.grounded&&g.player.support===e.ledge)break;}
 assert.equal(emeraldCount(g.emeraldMask),1);assert.equal(g.deaths,0);assert.equal(events.filter(e=>e.type==='emerald_collected').length,1);assert.equal(g.player.support.id,e.ledge.id);
 const mask=g.emeraldMask;advance(g,80);assert.equal(g.emeraldMask,mask);assert.equal(events.filter(e=>e.type==='emerald_collected').length,1);
 g.die();g.respawn();assert.equal(g.emeraldMask,mask);g.reset();assert.equal(g.emeraldMask,mask);assert.equal(g.superActive,false);
});
test('discoveries accumulate across stages, and fifty rings plus the final emerald transform once',()=>{
 const {g,events}=fresh();g.rings=50;checkSuper(g);assert(!g.superActive);
 for(const e of EMERALDS){g.reset(LEVELS.find(l=>l.id===e.stage));g.rings=50;const item=g.level.EMERALDS.find(i=>i.id===e.id);Object.assign(g.player,{x:item.x,px:item.x,y:item.y,py:item.y});collectEmeralds(g);if(e.id<7)assert(!g.superActive);}
 assert.equal(g.emeraldMask,127);assert(g.superActive);assert.equal(events.filter(e=>e.type==='emerald_collected').length,7);assert.equal(events.filter(e=>e.type==='super_transform').length,1);checkSuper(g);collectEmeralds(g);assert.equal(events.filter(e=>e.type==='super_transform').length,1);
 g.reset(LEVELS[0]);assert.equal(g.emeraldMask,127);assert(!g.superActive);g.reset(LEVELS[0],0);assert.equal(g.emeraldMask,0);
});
test('normal rings, cache rewards and special-stage returns all respect the fifty-ring threshold',()=>{
 const {g,events}=fresh(127);g.rings=49;g.update(STEP,{});assert(!g.superActive);
 g.ringItems=[{x:g.player.x,y:g.player.y,taken:false}];g.update(STEP,{});assert(g.superActive);assert.equal(g.rings,50);assert.equal(g.score,100);advance(g,60);assert.equal(g.rings,50);assert.equal(events.filter(e=>e.type==='super_transform').length,1);
 g.reset();g.rings=40;collectPower(g,{type:'cache',x:180,y:500});g.update(STEP,{});assert(g.superActive);assert.equal(g.rings,50);
 g.reset();const x=g.level.CHECKPOINTS[0]+1;Object.assign(g.player,{x,px:x,y:g.level.groundY(x)-25,grounded:true});g.checkpoint=g.level.CHECKPOINTS[0];assert(g.enterSpecial());g.rings=50;assert(!checkSuper(g));assert(!g.superActive);g.leaveSpecial();assert(g.superActive);
});
test('Super Sonic jumps twice as high, rather than doubling launch velocity',()=>{
 const height=superMode=>{const {g}=fresh(superMode?127:0);g.rings=50;g.update(STEP,{});const start=g.player.y;let high=start;g.update(STEP,{jump:true});for(let i=0;i<180&&!g.player.grounded;i++){g.update(STEP,{jump:true});high=Math.min(high,g.player.y);}return start-high;};
 const normal=height(false),superHeight=height(true);assert(normal>120&&normal<135);assert(superHeight/normal>1.98&&superHeight/normal<2.03);
});
test('Super Sonic ignores regular damage and armor but preserves boss attack windows and fatal falls',()=>{
 const {g}=fresh(127);g.rings=50;g.update(STEP,{});g.powers.shield=1;g.hurt(190);assert.equal(g.rings,50);assert.equal(g.powers.shield,1);assert.equal(g.player.invincible,0);
 g.enemies=[spawnEnemy({type:'snail',x:180},g.level)];g.obstacles=[];g.player.rolling=false;updateEncounters(g,STEP);assert(g.enemies[0].dead);assert.equal(g.score,400);
 Object.assign(g.boss,{phase:'warning',duration:3,timer:0,supplies:[]});Object.assign(g.player,{x:g.boss.x,y:g.boss.y,vx:0,vy:0,grounded:true,rolling:false});const hp=g.boss.hp;updateBoss(g,STEP);assert.equal(g.boss.hp,hp);assert.equal(g.rings,50);
 Object.assign(g.player,{y:g.level.FALL_LIMIT+50,vy:300,grounded:false});g.update(STEP,{});assert.equal(g.deaths,1);assert(!g.superActive);assert.equal(g.emeraldMask,127);advance(g,70);assert.equal(g.rings,0);g.update(STEP,{});assert(!g.superActive);g.rings=50;g.update(STEP,{});assert(g.superActive);
});
test('pause and checkpoint courses suspend transformation effects without losing the unlock',()=>{
 const {g}=fresh(127);g.rings=50;g.status='paused';advance(g,20);assert(!g.superActive);g.status='playing';g.update(STEP,{});const flash=g.superFlash;
 g.status='paused';advance(g,120);assert.equal(g.superFlash,flash);assert(g.superActive);g.status='playing';
 const x=g.level.CHECKPOINTS[0]+1;Object.assign(g.player,{x,y:g.level.groundY(x)-25,vx:0,grounded:true});g.checkpoint=g.level.CHECKPOINTS[0];assert(g.enterSpecial());g.beginSpecial();advance(g,120);assert.equal(g.superFlash,flash);g.leaveSpecial();assert(g.superActive);
});
