import {collectEmeralds,checkSuper} from './emeralds.js';
import {resetPlatforming,advancePlatforming,platformsFor,supportFor,platformingField,usePlatformPads} from './platforming.js';
import {movementField,updateEncounters,resetEncounterAttacks} from './encounters.js';
import {makeSpecial,updateSpecial,settleSpecial} from './special.js';
import {emptyPowers,makePowerups,tickPowers,collectPowerups,attractRings,clearPowers} from './powerups.js';
import {PALM_COAST} from './level.js';
import {makeBoss,updateBoss,bossActive} from './bosses.js';
export const STEP=1/120;
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const approach=(v,target,amount)=>v<target?Math.min(v+amount,target):Math.max(v-amount,target);
export class Game {
  constructor(onEvent=()=>{},level=PALM_COAST){this.onEvent=onEvent;this.reset(level);this.status='title';}
  reset(level=this.level||PALM_COAST,emeraldMask=this.emeraldMask??0){
    this.emeraldMask=Number.isInteger(emeraldMask)&&emeraldMask>=0&&emeraldMask<=127?emeraldMask:0;this.superActive=false;this.superFlash=0;
    this.level=level;const {groundY,GROUND,makeRings,makeEnemies}=level;
    resetPlatforming(this);
    this.boss=makeBoss(level);
    this.special=null;this.specialUsed=new Set();
    this.powers=emptyPowers();this.powerItems=makePowerups(level);
    this.status='playing';this.time=0;this.score=0;this.rings=0;this.collected=0;this.deaths=0;this.checkpoint=180;this.maxX=180;this.finished=false;
    this.player={x:180,y:groundY(180)-25,px:180,py:groundY(180)-25,vx:0,vy:0,facing:1,grounded:true,support:GROUND,jumpCut:false,rolling:false,charge:0,airJumpUsed:false,invincible:0,coyote:.1,buffer:0,loop:null,angle:0};
    this.ringItems=makeRings();this.enemies=makeEnemies();this.obstacles=level.makeObstacles();this.projectiles=[];this.particles=[];this.popups=[];this.trail=[];this.looseRings=[];this.springTimers={};this.boostTimers={};this.loopCompleted=false;this.cameraSnap=true;this.previousJump=false;this.previousRoll=false;this.respawnTimer=0;
  }
  event(type,detail={}){this.onEvent(type,detail);}
  availableCheckpoint(){
    if(this.status!=='playing'||this.special||this.respawnTimer||this.player.loop||!this.player.grounded||bossActive(this.boss)||this.player.x>=this.boss.left)return null;
    return this.level.CHECKPOINTS.find(x=>x<=this.checkpoint&&!this.specialUsed.has(x)&&Math.abs(this.player.x-x)<180&&Math.abs(this.player.y+25-this.level.groundY(x))<95)??null;
  }
  enterSpecial(){const checkpoint=this.availableCheckpoint();if(checkpoint===null)return false;this.special=makeSpecial(this.level,checkpoint);this.event('special_ready');return true;}
  beginSpecial(){const s=this.special;if(this.status!=='playing'||!s||s.phase!=='ready')return false;s.phase='running';this.specialUsed.add(s.checkpoint);this.event('special_start',{mode:this.level.id,checkpoint:s.index});return true;}
  leaveSpecial(){
    const s=this.special;if(!s)return false;
    if(s.phase==='running')settleSpecial(this,'quit');
    const p=this.player,x=s.checkpoint+30,y=this.level.groundY(x)-25;
    Object.assign(p,{x,px:x,y,py:y,vx:0,vy:0,grounded:true,support:this.level.GROUND,rolling:false,charge:0,buffer:0,coyote:.1,jumpCut:false,loop:null,angle:0,invincible:Math.max(1.5,p.invincible)});
    this.special=null;this.previousJump=false;this.previousRoll=false;this.cameraSnap=true;checkSuper(this);this.event('special_return');return true;
  }
  burst(x,y,color,count=12,speed=160){for(let i=0;i<count;i++){const a=i/count*Math.PI*2;this.particles.push({x,y,vx:Math.cos(a)*speed*(.5+Math.random()*.5),vy:Math.sin(a)*speed-40,life:.55,max:.55,color,size:2+Math.random()*4});}}
  popup(x,y,text,color='#fff7bf'){this.popups.push({x,y,text,color,life:1.2});}
  hurt(sourceX){
    const p=this.player;if(p.invincible>0||this.respawnTimer||this.powers.star>0||this.superActive)return;
    if(this.powers.shield){this.powers.shield=0;p.invincible=1.25;this.burst(p.x,p.y,'#8deeff',24,210);this.event('shield_break');return;}
    if(this.rings>0){const count=Math.min(this.rings,24);for(let i=0;i<count;i++){const a=-Math.PI+.2+i/count*(Math.PI-.4);this.looseRings.push({x:p.x,y:p.y,vx:Math.cos(a)*(210+(i%2)*150),vy:Math.sin(a)*420-120,life:4,age:0});}this.rings=0;p.invincible=2.2;p.vx=p.x<sourceX?-280:280;p.vy=-430;p.grounded=false;p.loop=null;this.event('hurt');}
    else this.die();
  }
  die(){if(this.respawnTimer)return;clearPowers(this);this.superActive=false;this.superFlash=0;this.deaths++;this.respawnTimer=.55;this.event('death');this.burst(this.player.x,this.player.y,'#b3efff',24,230);}
  respawn(){clearPowers(this);resetPlatforming(this);this.superActive=false;this.superFlash=0;const {groundY,GROUND}=this.level,p=this.player;if(bossActive(this.boss))this.boss=makeBoss(this.level);Object.assign(p,{x:this.checkpoint,y:groundY(this.checkpoint)-25,vx:0,vy:0,grounded:true,support:GROUND,jumpCut:false,invincible:2,loop:null,charge:0,rolling:false,buffer:0,coyote:.1,angle:0});p.px=p.x;p.py=p.y;resetEncounterAttacks(this);this.rings=0;this.looseRings=[];this.cameraSnap=true;this.event('respawn');}
  update(dt,input={}){
    const {LEVEL_END,FALL_LIMIT,TIME_BONUS_LIMIT,LOOP,GROUND,groundY,slopeAt,surfaceY,covers,objectY,SPRINGS,BOOSTS,SPIKES,CHECKPOINTS}=this.level;
    if(this.status!=='playing')return;
    if(this.special){updateSpecial(this,dt,input);return;}
    this.time+=dt;const p=this.player;p.px=p.x;p.py=p.y;
    const jump=!!input.jump,roll=!!input.roll,pressed=jump&&!this.previousJump,released=!jump&&this.previousJump;
    this.previousJump=jump;this.previousRoll=roll;
    p.invincible=Math.max(0,p.invincible-dt);p.buffer=Math.max(0,p.buffer-dt);p.coyote=Math.max(0,p.coyote-dt);
    for(const key of Object.keys(this.springTimers))this.springTimers[key]=Math.max(0,this.springTimers[key]-dt);
    for(const key of Object.keys(this.boostTimers))this.boostTimers[key]=Math.max(0,this.boostTimers[key]-dt);
    this.effects(dt);
    if(this.respawnTimer){this.respawnTimer=Math.max(0,this.respawnTimer-dt);if(!this.respawnTimer)this.respawn();return;}
    advancePlatforming(this,dt);const PLATFORMS=platformsFor(this);
    tickPowers(this,dt);checkSuper(this);this.superFlash=Math.max(0,this.superFlash-dt);
    if(pressed)p.buffer=.13;
    if(p.loop){
      const l=p.loop;l.a+=l.speed/LOOP.radius*dt;
      p.x=LOOP.x+Math.sin(l.a)*LOOP.radius;p.y=LOOP.y+Math.cos(l.a)*LOOP.radius-25;p.angle=-l.a;p.rolling=true;
      if(l.a>=Math.PI*2){p.x=LOOP.x+40;p.y=groundY(p.x)-25;p.vx=l.speed;p.vy=0;p.loop=null;p.angle=0;p.grounded=true;p.support=GROUND;this.loopCompleted=true;this.score+=1000;this.popup(p.x,p.y-70,'LOOP BONUS +1000');this.event('loop');}
    }else{
      const axis=clamp(input.axis||0,-1,1);
      if(axis)p.facing=Math.sign(axis);
      p.support=p.grounded?supportFor(this,p.x,p.y+25):null;
      if(p.grounded&&!p.support)p.grounded=false;
      if(p.grounded)p.coyote=.1;
      const field=platformingField(this,movementField(this));
      const charging=p.grounded&&roll&&(Math.abs(p.vx)<140&&!axis||p.charge>0);
      if(charging){p.vx=approach(p.vx,0,2000*dt);if(pressed){p.charge=clamp(p.charge+.45,0,1);p.buffer=0;this.event('charge');}if(p.charge>0)p.charge=clamp(p.charge+dt*.5,0,1);}
      if(p.charge>0&&!roll){p.vx=p.facing*(720+p.charge*400);p.charge=0;p.rolling=true;this.burst(p.x-p.facing*15,p.y+20,'#fff4c0',16,130);this.event('dash');}
      p.rolling=p.grounded?(roll||p.rolling&&Math.abs(p.vx)>270):true;
      if(!charging){
        const accel=p.grounded?1550:1050;
        if(axis){const opposing=p.vx*axis<0;p.vx=approach(p.vx,axis*(roll?1050:850),dt*(opposing?3500:accel)*field.traction);}
        else if(p.grounded)p.vx=approach(p.vx,0,dt*(p.rolling?180:1150)*field.drag);
        if(p.grounded)p.vx+=slopeAt(p.x,p.support)*(p.rolling?1150:530)*dt;
      }
      if(!p.grounded)p.vx+=(field.wind||0)*dt;
      p.vx=clamp(p.vx,-1200,1200);
      if(p.buffer>0&&p.coyote>0&&!charging){p.vy=-700*(this.superActive?Math.SQRT2:1);p.grounded=false;p.support=null;p.jumpCut=true;p.coyote=0;p.buffer=0;p.rolling=true;this.event('jump');}
      else if(pressed&&!p.grounded&&this.powers.feather>0&&!p.airJumpUsed){p.vy=-620*(this.superActive?Math.SQRT2:1);p.jumpCut=true;p.buffer=0;p.coyote=0;p.airJumpUsed=true;p.rolling=true;this.burst(p.x,p.y+20,'#b4ffd3',16,170);this.event('air_jump');}
      if(released&&p.jumpCut&&p.vy<-280)p.vy*=.48;
      if(released)p.jumpCut=false;
      const oldX=p.x,oldY=p.y,wasGrounded=p.grounded;
      p.x=clamp(p.x+(p.vx+field.belt)*dt,30,LEVEL_END+120);
      if(wasGrounded&&p.support&&covers(p.support,p.x)){p.y=surfaceY(p.support,p.x)-25;p.vy=0;}
      else{p.vy=Math.min(1400,p.vy+field.gravity*dt);p.y+=p.vy*dt;p.grounded=false;p.support=null;}
      const bottom=p.y+25,oldBottom=oldY+25;
      // Test the swept feet against the surface, including hills rising into a jump.
      // A world-space downward-velocity check lets fast uphill jumps tunnel into terrain.
      if(!p.grounded){
        let landing=Infinity,support=null;
        for(const surface of [GROUND,...PLATFORMS]){
          const y=surfaceY(surface,p.x),oldSurfaceY=surface.motion?surface.py:surfaceY(surface,oldX);
          if(covers(surface,p.x)&&oldBottom<=oldSurfaceY+6&&bottom>=y&&bottom-oldBottom>=y-oldSurfaceY&&y<landing){landing=y;support=surface;}
        }
        if(support){p.y=landing-25;p.vy=0;p.grounded=true;p.support=support;p.jumpCut=false;p.rolling=roll;if(!wasGrounded)this.burst(p.x,p.y+24,'#e5ffb5',5,55);}
      }
      p.angle=p.grounded?Math.atan(slopeAt(p.x,p.support)):0;
      for(const spring of SPRINGS)if(!this.springTimers[spring.x]&&Math.abs(p.x-spring.x)<30&&p.y+25>=objectY(spring)-28&&p.y<objectY(spring)&&p.vy>=0){p.vy=-spring.power;p.grounded=false;p.support=null;p.jumpCut=false;p.coyote=0;this.springTimers[spring.x]=.6;this.event('spring');this.popup(p.x,p.y-35,'BOING!');}
      for(const b of BOOSTS)if(!this.boostTimers[b.x]&&p.grounded&&Math.abs(p.x-b.x)<35&&Math.abs(p.y+25-objectY(b))<20){p.vx=1170;p.facing=1;this.boostTimers[b.x]=1;this.event('dash');}
      usePlatformPads(this);
      if(LOOP&&!this.loopCompleted&&p.grounded&&p.support===GROUND&&oldX<LOOP.entry&&p.x>=LOOP.entry&&p.vx>540){p.loop={a:-.25,speed:Math.max(760,p.vx)};p.grounded=false;p.support=null;p.coyote=0;}
      collectEmeralds(this);collectPowerups(this);checkSuper(this);
      for(const s of SPIKES)if(p.x+12>s.x&&p.x-12<s.x+s.w&&p.y+23>objectY(s,p.x)-20&&p.y<objectY(s,p.x)+20)this.hurt(s.x+s.w/2);
      if(p.y>FALL_LIMIT)this.die();
    }
    this.maxX=Math.max(this.maxX,p.x);
    for(const x of CHECKPOINTS)if(p.x>x&&this.checkpoint<x){this.checkpoint=x;this.event('checkpoint');this.popup(x,groundY(x)-125,'CHECKPOINT');this.burst(x,groundY(x)-80,'#fff3a4',24,180);}
    attractRings(this,dt);
    for(const ring of this.ringItems)if(!ring.taken&&Math.abs(ring.x-p.x)<32&&Math.abs(ring.y-p.y)<40){ring.taken=true;this.rings++;this.collected++;this.score+=100;this.burst(ring.x,ring.y,'#ffe56c',6,80);this.event('ring');}
    for(const ring of this.looseRings){ring.age+=dt;ring.life-=dt;ring.vy+=1300*dt;const oldX=ring.x,oldY=ring.y;ring.x+=ring.vx*dt;ring.y+=ring.vy*dt;if(ring.vy>0){let floor=Infinity;for(const surface of [GROUND,...PLATFORMS]){const y=surfaceY(surface,ring.x)-12;if(covers(surface,ring.x)&&oldY<=surfaceY(surface,oldX)-10&&ring.y>=y)floor=Math.min(floor,y);}if(floor!==Infinity){ring.y=floor;ring.vy*=-.6;}}if(ring.age>.65&&Math.abs(ring.x-p.x)<28&&Math.abs(ring.y-p.y)<35){ring.life=0;this.rings++;this.event('ring');}}
    this.looseRings=this.looseRings.filter(r=>r.life>0);
    checkSuper(this);updateEncounters(this,dt);
    if(!this.respawnTimer)updateBoss(this,dt);checkSuper(this);
    if(p.x>=LEVEL_END&&!this.finished&&!this.respawnTimer&&this.boss.phase==='defeated'){this.finished=true;this.score+=this.rings*100+Math.max(0,Math.floor(TIME_BONUS_LIMIT-this.time))*50;this.status='complete';this.event('complete');}
    if(Math.abs(p.vx)>560&&this.trail.length<18)this.trail.push({x:p.x,y:p.y,life:.15,rolling:p.rolling});
  }
  effects(dt){
    for(const p of this.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;}this.particles=this.particles.filter(p=>p.life>0);
    for(const p of this.popups){p.life-=dt;p.y-=35*dt;}this.popups=this.popups.filter(p=>p.life>0);
    for(const p of this.trail)p.life-=dt;this.trail=this.trail.filter(p=>p.life>0);
  }
}
