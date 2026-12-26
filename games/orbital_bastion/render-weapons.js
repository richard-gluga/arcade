import {art} from './render-art.js';
import {WEAPONS} from './core.js';

const TAU=Math.PI*2;
const clamp=v=>Math.max(0,Math.min(1,v));
const tips={pulse:32,flak:35,rail:38,siege:44,beam:29,tesla:28,cryo:27,missile:20,artillery:39,plasma:27,gravity:21,interceptor:28,drones:0};
const polygon=(c,points)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();};
function glow(c,x,y,r,color,alpha=1,sx=1,sy=1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=alpha;c.drawImage(art.glow(color),x-r*sx,y-r*sy,r*2*sx,r*2*sy);c.restore();}
function line(c,x,y,tx,ty,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();}
function ring(c,x,y,rx,ry,color,width=1,angle=0){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.stroke();}
function beamRibbon(color){return art.get('beam-ribbon:'+color,64,c=>{
 const g=c.createLinearGradient(0,-32,0,32);g.addColorStop(0,color+'00');g.addColorStop(.3,color+'12');g.addColorStop(.5,color+'90');g.addColorStop(.7,color+'12');g.addColorStop(1,color+'00');
 c.fillStyle=g;c.fillRect(-32,-32,64,64);
});}

// Every sprite faces +X. The cache is keyed by the finite weapon catalogue,
// never by projectile IDs, clocks, positions or random values.
function shotSprite(type,color){return art.get('ordnance:'+type,96,c=>{
 if(type==='missile'||type==='artillery'||type==='starfall'){
  const heavy=type==='artillery'||type==='starfall',length=heavy?17:11,width=heavy?4:2.6;
  glow(c,-length-6,0,18,heavy?'#ffd28a':'#ff9470',.4,1.3,.45);
  polygon(c,[[-length-20,0],[-length,-width],[-length+2,0],[-length,width]]);c.fillStyle='#ff9d54';c.fill();
  polygon(c,[[-length-12,0],[-length,-width*.55],[-length+2,0],[-length,width*.55]]);c.fillStyle='#fff0bf';c.fill();
  polygon(c,[[-length,0],[-length-3,-width-4],[-length+5,-width-1],[length-6,-width],[length,0],[length-6,width],[-length+5,width+1],[-length-3,width+4]]);
  c.fillStyle='#788c9b';c.fill();c.strokeStyle='#15283a';c.lineWidth=1;c.stroke();
  const metal=c.createLinearGradient(0,-width,0,width);metal.addColorStop(0,'#5c778b');metal.addColorStop(.35,'#eef0d9');metal.addColorStop(.6,'#b1c5c9');metal.addColorStop(1,'#40566d');
  polygon(c,[[-length,-width],[length-6,-width],[length,0],[length-6,width],[-length,width]]);c.fillStyle=metal;c.fill();
  c.fillStyle=color;c.fillRect(-length+4,-width,3,width*2);line(c,length-4,-1,length-1,0,'#fff4d0',1);
 }else if(type==='gravity'){
  glow(c,0,0,25,color,.6,1,.7);ring(c,0,0,13,5,'#9571ef',2,-.3);ring(c,0,0,9,3,'#e4ceff',1,-.3);
  c.fillStyle='#080b21';c.beginPath();c.arc(0,0,5.5,0,TAU);c.fill();
 }else if(type==='plasma'){
  glow(c,-4,0,24,color,.65,1.2,.7);glow(c,0,0,11,'#ff652b',.9);
  polygon(c,[[-24,0],[-8,-4],[-3,-7],[5,-5],[9,0],[5,5],[-3,7],[-8,4]]);c.fillStyle='#ffae52';c.fill();
  glow(c,1,0,7,'#fff7ce',.9);ring(c,0,0,10,6,'#ffe2ad',.8,.4);
 }else if(type==='cryo'){
  glow(c,0,0,19,color,.4);polygon(c,[[12,0],[0,-7],[-12,0],[0,7]]);c.fillStyle='#60b6e0';c.fill();
  polygon(c,[[12,0],[0,-7],[1,0],[-12,0],[0,7],[1,0]]);c.fillStyle='#d8ffff';c.fill();
  line(c,-9,0,7,0,'#ffffff',1);line(c,0,-6,0,6,'#baffff',.8);
 }else if(type==='flak'){
  glow(c,-5,0,15,color,.35,1.4,.6);polygon(c,[[-14,0],[-6,-3],[7,-3],[11,0],[7,3],[-6,3]]);c.fillStyle='#f8bc58';c.fill();
  c.fillStyle='#735235';c.fillRect(-5,-3,3,6);line(c,0,-1,8,-1,'#fff4c6',1.3);
 }else if(type==='drones'){
  glow(c,0,0,13,color,.35,1.6,.5);
  for(const y of [-2,2]){line(c,-12,y,5,y,color,2);line(c,-4,y,7,y,'#d7fff1',.8);}
 }else if(type==='fragment'){
  glow(c,0,0,8,color,.4);polygon(c,[[-9,-1],[6,-2],[3,2],[-7,1]]);c.fillStyle='#ffdda2';c.fill();
 }else if(type==='hostile'){
  glow(c,0,0,13,'#ff856d',.5,1.3,.6);polygon(c,[[-10,0],[-2,-4],[7,0],[-2,4]]);c.fillStyle='#ff765f';c.fill();line(c,-3,0,5,0,'#ffe4c4',1.7);
 }else{
  glow(c,-4,0,16,color,.42,1.4,.5);polygon(c,[[-24,0],[-6,-2],[5,-2],[10,0],[5,2],[-6,2]]);c.fillStyle=color;c.fill();
  line(c,-10,0,7,0,'#efffff',1.4);line(c,-16,-3,-9,-3,color,.8);line(c,-20,3,-13,3,color,.8);
 }
});}

function muzzleSprite(type,color){return art.get('muzzle:'+type,112,c=>{
 const heavy=['siege','artillery'].includes(type),energy=['beam','tesla','cryo','plasma','gravity','interceptor'].includes(type);
 glow(c,2,0,heavy?37:22,color,.6,1.2,.65);
 if(type==='gravity'){
  for(let i=0;i<3;i++)ring(c,i*5,0,5+i*3,12-i*2,color,1,-.3);
 }else if(type==='tesla'){
  for(let i=0;i<5;i++){const a=(i/4-.5)*2.7;const x=Math.cos(a),y=Math.sin(a);c.beginPath();c.moveTo(-3,0);c.lineTo(x*7-y*4,y*7+x*4);c.lineTo(x*13,y*13);c.lineTo(x*21-y*3,y*21+x*3);c.strokeStyle=i%2?'#f5eaff':color;c.lineWidth=i%2?1:1.8;c.stroke();}
 }else if(energy){
  for(let i=0;i<6;i++){const a=i*TAU/6;c.save();c.rotate(a);polygon(c,[[0,0],[8,-2],[17,0],[8,2]]);c.fillStyle=i%2?color:'#eaffff';c.fill();c.restore();}
  ring(c,0,0,8,8,color,1);line(c,0,0,28,0,'#ffffff',2);
 }else{
  const length=heavy?45:type==='rail'?36:type==='drones'?15:25;
  polygon(c,[[-5,-3],[6,-4],[length*.5,-2],[length,0],[length*.5,2],[6,4],[-5,3]]);c.fillStyle=color;c.fill();
  polygon(c,[[-2,-1.6],[10,-2],[length*.8,0],[10,2],[-2,1.6]]);c.fillStyle='#fff8df';c.fill();
  for(const side of [-1,1]){polygon(c,[[0,side*2],[6,side*(heavy?15:9)],[10,side*2]]);c.fillStyle=color;c.fill();}
  if(type==='rail'||heavy)ring(c,8,0,3,heavy?17:11,color,1.2);
 }
 glow(c,0,0,7,'#f8fff0',.8);
});}

export class WeaponFire {
 constructor(graphics){this.graphics=graphics;}
 stamp(c,sprite,x=0,y=0,scale=1){const size=sprite.size*scale;c.drawImage(sprite.canvas,x-size/2,y-size/2,size,size);}
 projectile(c,p,time){
  const t=this.graphics.motion?time:0,type=p.hostile?'hostile':p.type,color=p.color||'#91e9e0';
  c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(p.vy,p.vx));
  if(p.type==='mine'){
   c.rotate(t*.6);c.fillStyle='#253748';polygon(c,Array.from({length:6},(_,i)=>[Math.cos(i*TAU/6)*8,Math.sin(i*TAU/6)*8]));c.fill();
   for(let i=0;i<6;i++){c.rotate(TAU/6);line(c,7,0,11,0,'#b8a389',2);}
   ring(c,0,0,5,5,p.arm>0?'#889caa':color,1.4);glow(c,0,0,12,color,p.arm>0?.12:.45);
  }else{
   this.stamp(c,shotSprite(type,color),0,0,type==='starfall'?1.45:type==='hiveforge'?1.25:1);
   if(p.type==='cryo'){
    c.rotate(t*.9);for(let i=0;i<3;i++){c.rotate(TAU/3);polygon(c,[[11,0],[15,-2],[19,0],[15,2]]);c.fillStyle='#b9f8ff';c.fill();}
   }else if(p.type==='gravity'){
    ring(c,0,0,12,4,'#e0c5ff',.8,t*.65);ring(c,0,0,16,5,color,.7,-t*.45);
   }else if(p.type==='plasma'){
    c.strokeStyle='#ffe9bb';c.lineWidth=1;c.beginPath();c.arc(0,0,9,t*2,t*2+2.8);c.stroke();
   }else if(p.type==='artillery'){
    ring(c,-24,0,2,7,color,.7);ring(c,-33,0,1.5,4,color,.5);
   }
  }c.restore();
 }
 muzzle(c,f,a){
  const type=f.weapon||'pulse',color=f.color||WEAPONS[type]?.color||'#93e9e0';
  const angle=f.angle??-Math.PI/2,offset=f.source==='turret'?(tips[type]||20)-20:0;
  c.save();c.translate(f.x+Math.cos(angle)*offset,f.y+Math.sin(angle)*offset);c.rotate(angle);
  c.globalAlpha=a;this.stamp(c,muzzleSprite(type,color),0,0,.72+a*.28);c.restore();
 }
 beam(c,f,time,a){
  const dx=f.tx-f.x,dy=f.ty-f.y,length=Math.hypot(dx,dy)||1;
  const type=f.weapon||(f.type==='rail'?'rail':f.type==='chain'?'tesla':'beam');
  const start=f.source==='turret'?Math.min(tips[type]||25,length*.45):0;
  const t=this.graphics.motion?time:0,age=1-a,heavy=type==='siege',hostile=f.type==='hostileBeam',repair=f.type==='repairLink',intercept=type==='interceptor';
  c.save();c.translate(f.x,f.y);c.rotate(Math.atan2(dy,dx));c.lineCap='round';c.globalCompositeOperation='lighter';
  if(f.type==='chain'){
   const count=Math.min(18,Math.max(5,Math.ceil(length/23))),points=[[start,0]];
   for(let i=1;i<count;i++)points.push([start+(length-start)*i/count,Math.sin(i*2.4+f.x*.17+t*24)*(7+Math.sin(i*4.1)*4)]);
   points.push([length,0]);
   for(const [width,alpha,color]of [[10,.12,f.color],[3,.65,f.color],[1,1,'#f7efff']]){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width*(type==='tempest'?2.5:1);c.globalAlpha=a*alpha;c.stroke();
   }
   if(!this.graphics.compact){c.globalAlpha=a*.4;for(let i=2;i<count;i+=4){const [x,y]=points[i],side=i%3?1:-1;c.beginPath();c.moveTo(x,y);c.lineTo(x+6,y+side*10);c.lineTo(x+18,y+side*6);c.lineTo(x+25,y+side*16);c.strokeStyle=f.color;c.lineWidth=.8;c.stroke();}}
  }else{
   const width=hostile?17:heavy?18:f.type==='rail'?9:intercept?4:repair?3:8;
   c.globalAlpha=a*(repair?.2:.4);c.drawImage(beamRibbon(f.color).canvas,start,-width*2,length-start,width*4);
   c.globalAlpha=a*.7;line(c,start,0,length,0,f.color,hostile?5:heavy?4.5:intercept?1.3:2.5);
   c.globalAlpha=a;line(c,start,0,length,0,repair?'#caffdf':'#f4fbff',hostile?1.5:heavy?1.8:.8);
   if(f.type==='rail'){
    c.globalAlpha=a*a*.5;
    const step=heavy?48:65;
    for(let x=start+18;x<length;x+=step)ring(c,x+age*18,0,2+age*3,(heavy?11:6)+age*10,f.color,.8);
    if(heavy){c.globalAlpha=a*.45;line(c,start,5,length,5,'#b8bcff',.6);line(c,start,-5,length,-5,'#b8bcff',.6);}
   }else if(repair||intercept){
    c.globalAlpha=a*.6;c.setLineDash(repair?[3,9]:[8,14]);c.lineDashOffset=-t*45;
    line(c,start,0,length,0,repair?'#d4ffdf':'#aaffce',repair?2:3);c.setLineDash([]);
   }else if(!hostile&&!this.graphics.compact){
    c.globalAlpha=a*.42;for(const side of [-1,1]){c.beginPath();for(let i=0;i<=20;i++){const x=start+(length-start)*i/20,y=Math.sin(i*.85-t*8)*2.5*side;i?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle=side>0?'#f4c2ff':'#a5c6ff';c.lineWidth=.65;c.stroke();}
   }
  }
  c.globalAlpha=a;glow(c,start,0,heavy?28:12,f.color,.45,.7,1.1);
  glow(c,length,0,hostile?24:intercept?13:18,f.color,.5);
  if(intercept){ring(c,length,0,4+age*10,4+age*10,'#baffda',1);for(let i=0;i<4;i++){const angle=i*TAU/4;line(c,length+Math.cos(angle)*6,Math.sin(angle)*6,length+Math.cos(angle)*12,Math.sin(angle)*12,f.color,.8);}}
  c.restore();
 }
 field(c,f,time){
  const t=this.graphics.motion?time:0,a=clamp(f.life),gravity=f.type==='gravity'||f.type==='riftsun';
  c.save();c.translate(f.x,f.y);c.globalAlpha=a;c.globalCompositeOperation='lighter';
  glow(c,0,0,f.radius,gravity?'#8753cc':'#ff752e',gravity?.17:.22,1,.75);
  c.globalAlpha=a*.2;c.setLineDash([3,9]);ring(c,0,0,f.radius,f.radius,f.color,.65);c.setLineDash([]);
  if(gravity){
   for(let arm=0;arm<(this.graphics.compact?3:5);arm++){
    c.beginPath();for(let i=0;i<=24;i++){const q=i/24,r=10+q*f.radius*.83,angle=arm*TAU/5-q*3.3+t*.6,x=Math.cos(angle)*r,y=Math.sin(angle)*r*.65;i?c.lineTo(x,y):c.moveTo(x,y);}
    c.globalAlpha=a*.45;c.strokeStyle=arm%2?'#ddc2ff':f.color;c.lineWidth=arm%2?.7:1.3;c.stroke();
   }
   c.globalAlpha=a*.7;ring(c,0,0,22,10,'#ba8fff',2,-.25);ring(c,0,0,16,7,'#e4cfff',1,-.25);
   c.globalCompositeOperation='source-over';c.fillStyle='#070b1d';c.beginPath();c.ellipse(0,0,11,7,-.25,0,TAU);c.fill();
  }else{
   for(let i=0;i<(this.graphics.compact?6:10);i++){
    const angle=i*2.4,r=f.radius*(.15+.65*((i*7%11)/11)),x=Math.cos(angle)*r,y=Math.sin(angle)*r*.8;
    const lift=10+Math.sin(t*2.5+i)*4;c.globalAlpha=a*.55;glow(c,x,y,13,'#ff9d4f',.35);
    c.beginPath();c.moveTo(x-7,y+3);c.quadraticCurveTo(x-3,y-5,x+2,y-lift);c.quadraticCurveTo(x+9,y-3,x+7,y+3);c.strokeStyle=i%2?'#ffcf89':'#ff9854';c.lineWidth=1.2;c.stroke();
    glow(c,x+2,y-lift,3,'#ffe7ad',.6);
   }
  }c.restore();
 }
 repair(c,f,a){
  const age=1-a,r=f.radius||40;c.save();c.translate(f.x,f.y);c.globalCompositeOperation='lighter';c.globalAlpha=a;
  glow(c,0,0,r*.7,f.color,.2);ring(c,0,0,r*age,r*age*.65,f.color,.8);
  for(let i=0;i<6;i++){
   const angle=i*TAU/6,x=Math.cos(angle)*r*(.85-age*.6),y=Math.sin(angle)*r*(.85-age*.6)*.7-age*8;
   c.strokeStyle=f.color;c.lineWidth=.8;polygon(c,Array.from({length:6},(_,j)=>[x+Math.cos(j*TAU/6)*3,y+Math.sin(j*TAU/6)*3]));c.stroke();
   line(c,x-1.7,y,x+1.7,y,'#dafff0',.7);line(c,x,y-1.7,x,y+1.7,'#dafff0',.7);
  }c.restore();
 }
 effect(c,f,time){
  const a=clamp(f.life/f.maxLife);
  if(f.type==='muzzle')this.muzzle(c,f,a);
  else if(['beam','rail','chain','hostileBeam','repairLink'].includes(f.type))this.beam(c,f,time,a);
  else if(f.type==='repair')this.repair(c,f,a);
  else return false;
  return true;
 }
}
