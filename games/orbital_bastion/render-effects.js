import {seeded,ENEMIES,WEAPONS} from './core.js';
import {art} from './render-art.js';
const TAU=Math.PI*2;
// Visual state stays here: neither particles nor camera feedback enter a save.
export class Effects {
 constructor(graphics){this.graphics=graphics;this.particles=[];this.seen=new WeakSet();this.trails=new WeakMap();this.battle=null;this.shake=0;this.damage=0;this.flash=0;this.serial=0;this.bossDown=-100;}
 reset(battle){this.battle=battle;this.seen=new WeakSet();this.trails=new WeakMap();this.particles=[];this.shake=0;this.flash=0;this.damage=0;this.lastHull=battle?.run.hull;this.lastPlanet=battle?.run.planet;this.bossDown=-100;}
 add(p){if(this.particles.length>=this.graphics.particles)return;this.particles.push({vx:0,vy:0,rotation:0,spin:0,size:2,alpha:1,color:'#ffd4a0',...p,maxLife:p.life});}
 burst(f){if(f.weapon&&f.event!=='death'){this.weaponBurst(f);return;}const random=seeded(++this.serial*8191+Math.floor(f.x*31+f.y)),death=f.event==='death',big=!!(f.boss||ENEMIES[f.enemy]?.boss),radius=Math.max(10,f.radius||20),count=this.graphics.compact?(big?30:death?13:8):(big?72:death?30:14);
  this.add({kind:'ring',x:f.x,y:f.y,size:radius*(big?2:1.2),color:death?'#ffc58b':f.color,life:big?1.1:.6});
  if(death){this.add({kind:'shock',x:f.x,y:f.y,size:radius*(big?5:2.4),color:'#9ddfff',life:big?1.3:.65});this.add({kind:'streak',x:f.x,y:f.y,size:radius*(big?7:3),color:'#ffe3b3',life:big?.85:.27});}
  this.add({kind:'flare',x:f.x,y:f.y,size:radius*(big?2.8:1.9),color:death?'#ffb56c':f.color,life:big?.75:.3});
  for(let i=0;i<count;i++){const a=random()*TAU,speed=(30+random()*155)*(big?1.5:1);this.add({kind:i%5===0&&death?'shard':i%3===0?'ember':'spark',x:f.x+(random()-.5)*8,y:f.y+(random()-.5)*8,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,size:i%5===0?2+random()*3:1+random()*1.5,rotation:a,spin:(random()-.5)*9,color:i%3?'#ffd49c':f.color,life:.3+random()*(death?1.25:.55)});}
  if(death)for(let i=0;i<(big?12:5);i++){const a=random()*TAU;this.add({kind:'smoke',x:f.x+Math.cos(a)*radius*.2,y:f.y+Math.sin(a)*radius*.2,vx:Math.cos(a)*(10+random()*30),vy:Math.sin(a)*20+10,size:radius*(.4+random()*.5),rotation:a,spin:(random()-.5),color:'#273544',life:1.2+random()*1.1,alpha:.4});}
  if(big){this.shake=Math.max(this.shake,6);this.flash=Math.max(this.flash,.17);this.bossDown=this.battle?.time||0;}
 }
 weaponBurst(f){
  const random=seeded(++this.serial*8191),color=WEAPONS[f.weapon]?.color||f.color;
  const ice=f.weapon==='cryo',heavy=['artillery','starfall'].includes(f.weapon),radius=Math.min(165,f.radius||50);
  this.add({kind:'ring',x:f.x,y:f.y,size:radius,color,life:ice?.7:.5});
  this.add({kind:'flare',x:f.x,y:f.y,size:radius*(ice?.45:.7),color,life:heavy?.45:.25,alpha:ice?.5:.85});
  if(heavy||f.weapon==='missile')this.add({kind:'shock',x:f.x,y:f.y,size:radius*1.15,color:'#ffd4a3',life:.7,alpha:.7});
  const count=this.graphics.compact?(heavy?14:9):(heavy?28:18);
  for(let i=0;i<count;i++){
   const a=i/count*TAU+(random()-.5)*.25,speed=(ice?30:60)+random()*(heavy?160:110);
   this.add({kind:ice?'ice':f.weapon==='flak'&&i%3===0?'shard':'spark',x:f.x,y:f.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,rotation:a,spin:(random()-.5)*4,size:ice?2+random()*3:1+random()*2,color:i%3===0?'#fff1cb':color,life:.25+random()*(ice?.6:.4)});
  }
  if(!ice)for(let i=0;i<(this.graphics.compact?2:5);i++)this.add({kind:'smoke',x:f.x+(random()-.5)*20,y:f.y+(random()-.5)*15,vx:(random()-.5)*25,vy:-10-random()*20,size:radius*.2,color:'#475064',life:.7+random()*.5,alpha:.22});
 }
 impact(f){
  const random=seeded(++this.serial),color=f.shield?'#c3b7ff':WEAPONS[f.weapon]?.color||f.color||'#ffe1b0';
  this.add({kind:'hit',weapon:f.weapon,x:f.x,y:f.y,size:f.shield?12:['siege','artillery'].includes(f.weapon)?20:12,color,rotation:random()*TAU,life:.22,alpha:.85});
  for(let i=0;i<(this.graphics.compact?2:5);i++){
   const a=random()*TAU,speed=25+random()*85;
   this.add({kind:f.weapon==='cryo'?'ice':'spark',x:f.x,y:f.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,color,life:.15+random()*.25,size:1+random(),rotation:a});
  }
  if(f.shield)this.add({kind:'ring',x:f.x,y:f.y,size:(f.radius||12)+8,color:'#bab4ff',life:.2});
 }
 muzzle(f){
  if(!this.graphics.motion||!['pulse','flak','rail','siege','missile','artillery'].includes(f.weapon))return;
  const angle=f.angle||0,heavy=['siege','artillery'].includes(f.weapon);
  this.add({kind:'smoke',x:f.x,y:f.y,vx:Math.cos(angle)*18,vy:Math.sin(angle)*18,size:heavy?9:4,color:'#8293a5',alpha:.14,life:heavy?.5:.25});
  if(['pulse','flak','artillery'].includes(f.weapon))this.add({kind:'shard',x:f.x-Math.cos(angle)*12,y:f.y-Math.sin(angle)*12,vx:Math.cos(angle+Math.PI/2)*45,vy:Math.sin(angle+Math.PI/2)*45,size:1.3,color:'#e5c891',rotation:angle,spin:7,life:.4});
 }
 trail(p){
  const old=this.trails.get(p)||{x:p.x-p.vx*.016,y:p.y-p.vy*.016};
  if(Math.hypot(p.x-old.x,p.y-old.y)<(this.graphics.compact?9:5))return;
  this.trails.set(p,{x:p.x,y:p.y});
  const heavy=['missile','artillery','starfall'].includes(p.type),energy=['gravity','plasma','cryo'].includes(p.type);
  const color=p.hostile?'#ff8067':p.color,life=heavy?.24:energy?.22:p.hostile?.09:.12;
  this.add({kind:'wake',x:p.x,y:p.y,tx:old.x,ty:old.y,color,life,size:heavy?2.5:energy?2:1,alpha:heavy?.38:energy?.4:.28});
  if(heavy){
   this.add({kind:'smoke',x:old.x,y:old.y,vx:-p.vx*.04,vy:-p.vy*.04,size:p.type==='artillery'?6:3,color:'#72808d',alpha:.18,life:.5});
   this.add({kind:'ember',x:p.x,y:p.y,size:1.6,color:'#ffd394',alpha:.5,life:.16});
  }else if(energy&&!this.graphics.compact){
   this.add({kind:p.type==='cryo'?'ice':'ember',x:old.x,y:old.y,size:p.type==='gravity'?1:1.8,color,alpha:.4,life:.25,rotation:Math.atan2(p.vy,p.vx)});
  }
 }
 update(battle,dt){if(battle&&battle!==this.battle)this.reset(battle);dt=Math.min(.1,Math.max(0,dt));this.shake*=Math.exp(-dt*8);this.damage=Math.max(0,this.damage-dt*1.4);this.flash=Math.max(0,this.flash-dt);
  if(battle){if(battle.run.hull<this.lastHull||battle.run.planet<this.lastPlanet){this.shake=Math.max(this.shake,3.8);this.damage=.6;}this.lastHull=battle.run.hull;this.lastPlanet=battle.run.planet;
   for(const f of battle.effects){if(this.seen.has(f))continue;this.seen.add(f);
    if(f.type==='burst')this.burst(f);
    else if(f.type==='stellarNova'){this.shake=Math.max(this.shake,5);this.flash=Math.max(this.flash,.15);this.weaponBurst({...f,weapon:'dawnstar'});}
    else if(f.type==='riftCollapse')this.weaponBurst({...f,weapon:'riftsun'});
    else if(f.type==='pulse'){this.shake=Math.max(this.shake,4);this.flash=.12;const random=seeded(774);for(let i=0;i<(this.graphics.compact?32:70);i++){const a=random()*TAU,speed=80+random()*500;this.add({kind:'spark',x:f.x,y:f.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,color:'#b2fff1',life:.6+random()*.6,size:1.6});}}
    else if(f.type==='impact')this.impact(f);
    else if(f.type==='muzzle')this.muzzle(f);
    else if(f.intercepted)this.impact({...f,x:f.tx,y:f.ty,radius:8});
   }
   if(dt>0)for(const p of battle.projectiles)if(p.type!=='mine')this.trail(p);
  }
  for(const p of this.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rotation+=p.spin*dt;const drag=Math.exp(-dt*(p.kind==='smoke'?.6:1.5));p.vx*=drag;p.vy*=drag;}
  this.particles=this.particles.filter(p=>p.life>0);if(this.particles.length>this.graphics.particles)this.particles.length=this.graphics.particles;
 }
 draw(c,layer){c.save();if(layer==='light')c.globalCompositeOperation='lighter';for(const p of this.particles){const under=p.kind==='smoke'||p.kind==='shard';if(under!==(layer==='smoke'))continue;const t=1-p.life/p.maxLife,a=p.life/p.maxLife;c.globalAlpha=a*p.alpha;
   if(p.kind==='smoke'){const size=p.size*(1+t*2.5);c.globalAlpha=p.alpha*Math.sin(t*Math.PI);c.drawImage(art.glow(p.color),p.x-size,p.y-size,size*2,size*2);}
   else if(p.kind==='shard'){c.save();c.translate(p.x,p.y);c.rotate(p.rotation);c.fillStyle='#8c8b8e';c.fillRect(-p.size,-p.size*.5,p.size*2,p.size);c.fillStyle='#e2b68a';c.fillRect(-p.size,-p.size*.5,p.size*2,.8);c.restore();}
   else if(p.kind==='wake'){c.strokeStyle=p.color;c.lineWidth=p.size*a;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.tx,p.ty);c.stroke();c.lineCap='butt';}
   else if(p.kind==='ice'){c.save();c.translate(p.x,p.y);c.rotate(p.rotation);c.fillStyle=p.color;c.beginPath();c.moveTo(-p.size*2,0);c.lineTo(0,-p.size*.65);c.lineTo(p.size*2,0);c.lineTo(0,p.size*.65);c.closePath();c.fill();c.restore();}
   else if(p.kind==='hit'){
    c.save();c.translate(p.x,p.y);c.rotate(p.rotation);const size=p.size*(.3+t);c.strokeStyle=p.color;c.lineWidth=a*1.4;
    if(['beam','plasma','gravity'].includes(p.weapon)){const r=p.weapon==='gravity'?p.size*(1-t):size;c.beginPath();c.ellipse(0,0,r,r*.6,0,0,TAU);c.stroke();c.drawImage(art.glow(p.color),-size,-size,size*2,size*2);}
    else for(let i=0;i<(p.weapon==='cryo'?6:4);i++){c.rotate(TAU/(p.weapon==='cryo'?6:4));c.beginPath();c.moveTo(size*.25,0);if(p.weapon==='tesla'){c.lineTo(size*.55,3);c.lineTo(size*.7,-2);}c.lineTo(size,0);if(p.weapon==='cryo'){c.moveTo(size*.65,0);c.lineTo(size*.45,-3);c.moveTo(size*.65,0);c.lineTo(size*.45,3);}c.stroke();}
    c.restore();
   }
   else if(p.kind==='ring'){c.strokeStyle=p.color;c.lineWidth=(1-t)*2;c.beginPath();c.ellipse(p.x,p.y,p.size*t,p.size*t*.8,0,0,TAU);c.stroke();}
   else if(p.kind==='shock'){const r=p.size*(1-Math.pow(1-t,3));c.strokeStyle=p.color;c.lineWidth=(1-t)*3;c.globalAlpha=a*a*.45;c.beginPath();c.ellipse(p.x,p.y,r,r*.55,0,0,TAU);c.stroke();}
   else if(p.kind==='streak'){const size=p.size*(.5+t);c.globalAlpha=a*a*.6;c.drawImage(art.glow(p.color),p.x-size,p.y-3,size*2,6);}
   else if(p.kind==='flare'){const size=p.size*(.25+t);c.drawImage(art.glow(p.color),p.x-size,p.y-size,size*2,size*2);c.globalAlpha=a*.65;c.drawImage(art.glow('#fff1d0'),p.x-size*.4,p.y-size*.18,size*.8,size*.36);}
   else if(p.kind==='ember'){const size=p.size*3;c.drawImage(art.glow(p.color),p.x-size,p.y-size,size*2,size*2);}
   else{c.strokeStyle=p.color;c.lineWidth=p.size*a;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);c.stroke();}
  }c.restore();}
}
