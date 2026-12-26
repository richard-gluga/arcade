import {supportStats,SUPPORT} from './support-config.js';
import {targetable} from './enemies.js';
const key=m=>m.x+','+m.y;
const move=(v,p,speed,dt)=>{const dx=p.x-v.x,dy=p.y-v.y,d=Math.hypot(dx,dy),step=Math.min(d,speed*dt);if(d){v.angle=Math.atan2(dy,dx);v.x+=dx/d*step;v.y+=dy/d*step;}return d;};
function segment(p,a,z){const dx=z.x-a.x,dy=z.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);}
export class SupportSystems{
 constructor(battle,{maxHull}){this.b=battle;this.maxHull=maxHull;this.stats=supportStats(battle.techRun);this.fighters=[];this.crew=null;this.shield=null;this.nextId=1;}
 needsRepair(){const b=this.b;return b.run.hull<this.maxHull(b.run)||b.doctrines.jammed.size>0||[...b.thermal.states.values()].some(s=>(s.destroyed?this.stats.repair.rebuild:s.burning||s.heat>5));}
 available(id){return Object.hasOwn(SUPPORT,id)&&this.stats[id].unlocked&&!this.b.ended&&this.b.run.status==='battle'&&this.b.run.support[id]===0&&!this.active(id)&&(id!=='repair'||this.needsRepair());}
 active(id){return id==='wing'?this.fighters.some(f=>f.hp>0):id==='repair'?!!this.crew:!!this.shield;}
 cast(id){
  if(!this.available(id))return false;const b=this.b,s=this.stats[id];b.run.support[id]=s.cooldown;
  if(id==='wing')for(let i=0;i<s.count;i++){const mounts=b.run.modules.filter(m=>m.type&&m.type!=='core'),p=b.position(mounts[i%mounts.length]||b.run.modules[0]);this.fighters.push({id:this.nextId++,slot:i,x:p.x,y:p.y,hp:s.hp,maxHp:s.hp,angle:-Math.PI/2,shot:i*.18,contact:0});}
  if(id==='repair'){const p=b.position({x:0,y:0});this.crew={time:s.duration,healed:0,healing:0,rebuilt:false,bots:[-1,1].map(side=>({side,x:p.x+side*10,y:p.y,angle:-Math.PI/2,work:0,target:null}))};}
  if(id==='shield'){const p=b.position({x:0,y:0});this.shield={x:p.x,y:p.y,time:s.duration,capacity:s.capacity,maxCapacity:s.capacity};}
  b.events.push('summon_'+id);b.effect('deploy',360,656,SUPPORT[id].color,{radius:80,life:.8,maxLife:.8});return true;
 }
 absorb(amount){if(!this.shield||amount<=0)return amount;const taken=Math.min(amount,this.shield.capacity);this.shield.capacity-=taken;this.b.effect('phase',360,656,'#a5d8ff',{radius:140,life:.2,maxLife:.2});if(this.shield.capacity<=0)this.shield=null;return amount-taken;}
 hitFighter(f,damage){if(f.hp<=0)return;f.hp=Math.max(0,f.hp-damage);if(!f.hp){this.b.effect('burst',f.x,f.y,'#9eecdc',{radius:24});this.b.events.push('support_loss');}}
 intercept(p,old){if(!p.hostile||p.life<=0||p.type==='mine'&&p.arm>0)return false;const f=this.fighters.find(f=>f.hp>0&&segment(f,old,p)<12);if(!f)return false;this.hitFighter(f,p.damage);p.life=0;return true;}
 aimTarget(e){return this.fighters.filter(f=>f.hp>0&&Math.hypot(f.x-e.x,f.y-e.y)<480).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0];}
 repairTarget(){const b=this.b,spec=this.stats.repair;return b.run.modules.filter(m=>m.type!=='core').map(m=>{const s=b.thermal.states.get(key(m));return {m,s,score:s?.burning?100:s?.destroyed&&spec.rebuild&&!this.crew.rebuilt?80:b.doctrines.jammed.has(key(m))?70:s?.heat>5?40:0};}).sort((a,z)=>z.score-a.score).find(t=>t.score>0)||{m:b.run.modules.find(m=>m.type==='core')};}
 update(dt){
  if(dt<=0||this.b.ended)return;const b=this.b;for(const id of Object.keys(SUPPORT))b.run.support[id]=Math.max(0,b.run.support[id]-Math.round(dt*1000));
  const wing=this.stats.wing;
  for(const f of this.fighters){
   if(f.hp<=0)continue;f.contact=Math.max(0,f.contact-dt);f.shot-=dt;
   const targets=b.enemies.filter(targetable).sort((a,z)=>Math.hypot(a.x-f.x,a.y-f.y)-Math.hypot(z.x-f.x,z.y-f.y)),target=targets[0],phase=b.time*1.2+f.slot*2.1;
   const goal=target?{x:Math.max(b.arena.left+30,Math.min(b.arena.right-30,target.x+Math.cos(phase)*60)),y:Math.min(b.arena.breach-35,target.y+80+Math.sin(phase)*20)}:b.position({x:(f.slot-(wing.count-1)/2)*.8,y:-2});move(f,goal,185,dt);
   const collision=b.enemies.find(e=>e.hp>0&&Math.hypot(e.x-f.x,e.y-f.y)<e.radius+10);if(collision&&f.contact<=0){f.contact=.8;this.hitFighter(f,Math.max(10,collision.damage*.5));b.hurt(collision,8,'drones');}if(f.hp<=0)continue;
   if(target&&f.shot<=0&&Math.hypot(target.x-f.x,target.y-f.y)<260){const a=Math.atan2(target.y-f.y,target.x-f.x);f.angle=a;f.shot=wing.rate;b.projectiles.push({x:f.x,y:f.y,vx:Math.cos(a)*480,vy:Math.sin(a)*480,speed:480,damage:wing.damage,type:'drones',color:'#92f3da',target:target.id,homing:true,life:2});b.effect('muzzle',f.x,f.y,'#92f3da',{angle:a,weapon:'drones',radius:5,life:.1,maxLife:.1});b.events.push({name:'weapon_drones',x:f.x});}
  }
  this.fighters=this.fighters.filter(f=>f.hp>0);
  if(this.shield){this.shield.time-=dt;move(this.shield,b.position({x:0,y:-1.9}),240,dt);if(this.shield.time<=0)this.shield=null;}
  if(!this.crew)return;const crew=this.crew,spec=this.stats.repair;crew.time-=dt;let working=false;
  for(const bot of crew.bots){const {m,s}=this.repairTarget(),p=b.position(s?.destroyed?{...m,type:b.thermal.blueprints.get(key(m))?.type}:m),id=key(m);if(bot.target!==id){bot.target=id;bot.work=0;}if(move(bot,{x:p.x+bot.side*14,y:p.y-12},210,dt)>24)continue;working=true;bot.work+=dt;
   if(s&&!s.destroyed){s.load=Math.max(0,s.load-spec.cooling*dt/b.thermal.settings.heating);b.thermal.heat(s);if(s.burning&&bot.work>=.8)b.thermal.extinguish(s);}
   if(bot.work>=.8)b.doctrines.jammed.delete(id);
   if(s?.destroyed&&spec.rebuild&&!crew.rebuilt&&bot.work>=3){crew.rebuilt=b.thermal.restore(m);bot.work=0;}
  }
  if(working&&crew.healed<spec.healing&&b.run.hull>0){crew.healing+=spec.healing/spec.duration*dt;const amount=Math.min(Math.floor(crew.healing),spec.healing-crew.healed,this.maxHull(b.run)-b.run.hull);if(amount>0){b.run.hull+=amount;crew.healed+=amount;}crew.healing-=Math.floor(crew.healing);}
  if(crew.time<=0)this.crew=null;
 }
 inspect(){return {abilities:Object.fromEntries(Object.keys(SUPPORT).map(id=>[id,{...this.stats[id],remaining:this.b.run.support[id],ready:this.available(id),active:this.active(id)}])),fighters:this.fighters.map(f=>({id:f.id,x:f.x,y:f.y,hp:f.hp,maxHp:f.maxHp})),crew:this.crew?{time:this.crew.time,healed:this.crew.healed,rebuilt:this.crew.rebuilt}:null,shield:this.shield?{time:this.shield.time,capacity:this.shield.capacity,maxCapacity:this.shield.maxCapacity}:null};}
}
