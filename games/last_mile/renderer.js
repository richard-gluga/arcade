import {bakeRoutes,drawExpansion} from './expansion-art.js';
import {PAINTS} from './expansion.js';
import {bakeTown,drawTown,drawWeather} from './town-art.js';
import {townPulse} from './town.js';
import {DESTINATIONS,deliveryDetails} from './deliveries.js';
import {drawEmblem} from './delivery-art.js';
import {drawVehicle} from './vehicle-art.js';
export {drawVehicle} from './vehicle-art.js';
import {CROSSINGS,pedestriansAt} from './streets.js';
import {drivenId,examStep} from './civic.js';
import {W,H,XS,YS,PLACES,DISTRICTS,buildings,trees,props,random,dist,clamp,route,trafficAt} from './world.js';
import {VEHICLES,target,rival} from './core.js';
import {driving} from './driving.js';
const TAU=Math.PI*2;
function box(c,x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
function circle(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
function line(c,points,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
function label(c,text,x,y,size=12,color='#576c62',weight=700){c.font=`${weight} ${size}px "DM Sans",sans-serif`;c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y);}
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();}
function tree(c,t){const {x,y,r}=t;ellipse(c,x+8,y+10,r*.9,r*.65,'#243d3620');box(c,x-2,y,4,r,'#827554');circle(c,x,y-r*.35,r,'#658b63');circle(c,x-r*.25,y-r*.65,r*.75,'#85a876');circle(c,x+r*.18,y-r*.9,r*.45,'#a4bd84');}
function building(c,b){
 const {x,y,w,h,height:d,color}=b,r=random(b.seed);
 c.fillStyle='#314b4620';c.beginPath();c.moveTo(x+6,y+9);c.lineTo(x+w+25,y+21);c.lineTo(x+w+25,y+h+d+21);c.lineTo(x+22,y+h+d+21);c.closePath();c.fill();
 box(c,x-3,y+4,w+6,h+d,'#f0dfbe',3);box(c,x,y+h,w,d,'#c5b697');box(c,x-5,y-4,w+10,h+7,'#5f665642',3);box(c,x-3,y-5,w+6,h+7,color,3);
 if(b.roof==='tile'){
  box(c,x+w*.5,y-4,w*.5,h+5,'#202b3420');line(c,[[x+w/2,y-4],[x+w/2,y+h]],'#eac39a80',3);
  for(let yy=y+7;yy<y+h;yy+=8)line(c,[[x,yy],[x+w,yy]],'#3f453224',1);
  for(let xx=x+8;xx<x+w;xx+=15)line(c,[[xx,y],[xx,y+h]],'#f8deb22b',1);
  box(c,x+12,y+12,13,16,'#364f51',2);box(c,x+13,y+12,10,11,'#b9d0c4',1);
 }else{
  box(c,x+5,y+3,w-10,h-10,'#dae0c545',2);box(c,x+w-28,y+14,18,19,'#5e7270',3);circle(c,x+w-19,y+23,6,'#c0c6b3');line(c,[[x+w-23,y+23],[x+w-15,y+23]],'#5b7471',2);
  if(w>130)for(let i=0;i<3;i++){box(c,x+18+i*42,y+20,30,55,'#728c92',2);for(let k=1;k<5;k++)line(c,[[x+18+i*42,y+20+k*10],[x+48+i*42,y+20+k*10]],'#b7ccd0',1);}
 }
 for(let xx=x+12;xx<x+w-9;xx+=26){box(c,xx,y+h+3,13,9,'#637e79',1);line(c,[[xx+6,y+h+3],[xx+6,y+h+12]],'#eee3c5',1);}
 if(b.kind!=='warehouse'){
  const awning=['#c26e55','#e1ba67','#799a8a'][Math.floor(r()*3)];box(c,x+w/2-17,y+h+12,34,10,awning,1);for(let i=0;i<4;i++)box(c,x+w/2-16+i*8,y+h+12,4,10,'#f5e8cb');
  box(c,x+w/2-9,y+h+17,18,13,'#61726a',2);box(c,x+w/2-20,y+h+31,40,4,'#d4c5a1',2);
 }
 box(c,x+w-17,y-10,9,15,'#9a8b78',1);box(c,x+w-18,y-11,11,4,'#dfcfaf',1);
}
export class Renderer{
 constructor(canvas,mini){this.canvas=canvas;this.c=canvas.getContext('2d');this.mini=mini;this.mc=mini.getContext('2d');this.camera={x:1030,y:980,scale:.7};this.effects=[];this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.mapMode=false;this.path=[];this.pathClock=0;this.scenery=this.bake();this.miniBase=document.createElement('canvas');this.miniBase.width=mini.width;this.miniBase.height=mini.height;const mc=this.miniBase.getContext('2d'),ms=Math.min(mini.width/W,mini.height/H);box(mc,0,0,mini.width,mini.height,'#83b7b6');mc.drawImage(this.scenery,(mini.width-W*ms)/2,(mini.height-H*ms)/2,W*ms,H*ms);this.resize();new ResizeObserver(()=>this.resize()).observe(canvas);}
 resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.width=r.width;this.height=r.height;this.canvas.width=r.width*d;this.canvas.height=r.height*d;this.dpr=d;}
 bake(){const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d'),rand=random(7245);
  box(c,0,0,W,H,'#83b7b6');
  for(let i=0;i<950;i++){const x=rand()*W,y=rand()*H;line(c,[[x,y],[x+8+rand()*20,y]],'#d9e9cf28',1);}
  box(c,65,65,2110,3180,'#e8d8ae',88);box(c,82,82,2076,3146,'#a6bd8d',72);
  for(const [x,y,rx,ry]of [[2630,610,280,245],[2650,1620,290,255],[2650,2780,260,235]]){ellipse(c,x,y,rx+20,ry+16,'#a4cec0');ellipse(c,x,y,rx,ry,'#e6d5a5');ellipse(c,x,y,rx-17,ry-17,'#a3bb89');for(let i=0;i<14;i++)tree(c,{x:x+(rand()-.5)*rx*1.6,y:y+(rand()-.5)*ry*1.6,r:13+rand()*13});box(c,x-135,y-25,270,50,'#6c7d79',4);c.setLineDash([16,14]);line(c,[[x-125,y],[x+125,y]],'#e3e0c0',3);c.setLineDash([]);box(c,x-65,y-93,90,44,'#c69066',4);box(c,x-60,y-90,80,35,'#ecd2a2',2);}
  // Connected streets and pavements.
  for(const x of XS){box(c,x-62,135,124,3020,'#c7c9b1',4);box(c,x-48,145,96,3000,'#7e8c85',2);line(c,[[x-49,150],[x-49,3140]],'#edf0d033',2);}
  for(const y of YS){box(c,135,y-62,1930,124,'#c7c9b1',4);box(c,145,y-48,1910,96,'#7e8c85',2);}
  c.setLineDash([13,15]);for(const x of XS)line(c,[[x,160],[x,3130]],'#e0d7aeaa',2);for(const y of YS)line(c,[[160,y],[2040,y]],'#e0d7aeaa',2);c.setLineDash([]);
  for(const x of XS)for(const y of YS){box(c,x-49,y-49,98,98,'#7e8c85');for(let i=-3;i<=3;i++){box(c,x+i*9-3,y-46,5,15,'#e9e4c7',1);box(c,x-46,y+i*9-3,15,5,'#e9e4c7',1);}circle(c,x-56,y-56,4,'#e0bd68');box(c,x-58,y-54,4,17,'#4e7065',1);}
  // Airport, sea wall and working docks.
  box(c,1350,92,735,260,'#bcc4a7',14);box(c,1360,159,700,82,'#6e7e7a',8);c.setLineDash([26,18]);line(c,[[1380,200],[2040,200]],'#eee4bb',3);c.setLineDash([]);
  for(const x of [1375,2020])for(let i=-2;i<=2;i++)box(c,x,200+i*11-3,21,5,'#eee4bb');label(c,'09',1418,206,18,'#eee4bb');label(c,'27',1985,206,18,'#eee4bb');box(c,1420,280,110,55,'#e4d7b4',3);box(c,1420,276,110,48,'#af8d71',3);box(c,1450,266,25,19,'#7c9894',2);label(c,'SALTWIND AIRFIELD',1700,316,15,'#566e61');
  box(c,2090,920,30,960,'#ddd3b4',4);for(const y of [1090,1300,1510,1740]){box(c,2110,y,175,40,'#9b987e',3);for(let x=2120;x<2280;x+=12)line(c,[[x,y+2],[x,y+38]],'#e3d0a34a',2);}
  for(const p of props){box(c,p.x-10,p.y-9,p.w+20,p.h+18,'#92b07f',12);if(p.kind==='park'){box(c,p.x+p.w/2-9,p.y,18,p.h,'#e2d1a7');box(c,p.x,p.y+p.h/2-9,p.w,18,'#e2d1a7');circle(c,p.x+p.w/2,p.y+p.h/2,45,'#e4d4ad');circle(c,p.x+p.w/2,p.y+p.h/2,31,'#80b4af');circle(c,p.x+p.w/2,p.y+p.h/2,10,'#d4ddbc');}else if(p.kind==='court'){box(c,p.x+12,p.y+8,p.w-24,p.h-16,'#cb9d77',4);c.strokeStyle='#f1dfb4';c.lineWidth=2;c.strokeRect(p.x+21,p.y+19,p.w-42,p.h-38);line(c,[[p.x+p.w/2,p.y+19],[p.x+p.w/2,p.y+p.h-19]],'#f1dfb4',2);}}
  // Tiny roadside details reward looking closely.
  for(let i=0;i<170;i++){const x=XS[i%6]+(i%2?58:-58),y=235+(i*113)%2830;box(c,x-3,y-6,6,12,'#6e8c6a',2);if(i%3===0){box(c,x-6,y-17,12,7,'#b48b61',2);line(c,[[x-5,y-15],[x+5,y-15]],'#e6c68d',1);}}
  for(const b of buildings)building(c,b);for(const t of [...trees].sort((a,b)=>a.y-b.y))tree(c,t);
  bakeTown(c,props);bakeRoutes(c);
  // The dispatch depot gets a hand-painted sign and parcel stacks.
  box(c,484,421,63,44,'#e6ca96',3);box(c,480,415,71,31,'#ba7454',3);box(c,490,448,48,15,'#f7e5ba',2);label(c,'DISPATCH',514,459,9,'#596a55');for(let i=0;i<3;i++){box(c,492+i*15,470,12,12,'#b78d54',1);line(c,[[498+i*15,470],[498+i*15,482]],'#e8c484',2);}
  // Each address gets a hand-painted emblem and its own doorstep details.
  for(const p of PLACES){const d=DESTINATIONS[p.id],vertical=XS.some(x=>Math.abs(x-p.x)<48),x=p.x+(vertical?-58:0),y=p.y+(vertical?0:-58);
   ellipse(c,x+3,y+9,25,12,'#294d3924');box(c,x-21,y-18,42,36,'#f1e3bc',5);box(c,x-24,y-22,48,10,d.accent,3);
   if(['bread','coffee','market','flower','book'].includes(d.icon)){for(let k=0;k<5;k++)box(c,x-23+k*10,y-22,5,12,d.tint,1);box(c,x-28,y+16,56,5,'#b28d60',2);}
   drawEmblem(c,d.icon,x,y-2,32,d.accent,d.tint);
   if(['flower','home','hotel','palette'].includes(d.icon)){for(const side of [-1,1]){box(c,x+side*30-4,y+6,8,9,'#b9855c',2);circle(c,x+side*30,y+4,7,'#6d996a');circle(c,x+side*30+2,y+1,3,d.accent);}}
   else if(['crate','box','anchor','snowflake'].includes(d.icon)){for(let k=0;k<2;k++){box(c,x+26+k*10,y+7-k*4,10,12,'#c29a60',1);line(c,[[x+31+k*10,y+7-k*4],[x+31+k*10,y+19-k*4]],'#efd7a6',2);}}
  }
  label(c,'MORROW BAY',2440,1060,33,'#e3edcf9c',600);label(c,'TAKE THE SCENIC ROUTE.',2440,1088,10,'#edf1d1a6');
  for(const d of DISTRICTS)label(c,d.name,d.x,d.y+7,13,'#425f5178',800);
  // Grain is deterministic and baked once.
  for(let i=0;i<22000;i++){const x=rand()*W,y=rand()*H;box(c,x,y,1,1,rand()>.5?'#fff9dc16':'#234e4510');}
  return canvas;
 }
 effect(x,y,text,color='#fff4d1'){this.effects.push({x,y,text,color,life:2});}
 impact(){if(!this.reduced)this.shake=.18;}
 drawDriving(s,dt,paused){
  const c=this.c,m=driving(s),p=s.position,bike=drivenId(s)==='bicycle'||drivenId(s)==='roadbike';this.skids??=[];this.smoke??=[];
  if(!paused){
   for(const mark of this.skids)mark.life-=dt;for(const puff of this.smoke){puff.life-=dt;puff.r+=dt*7;}
   if(!s.airborne&&m.drifting&&p.speed>40){
    if(this.lastSkid&&dist(this.lastSkid,p)<28&&dist(this.lastSkid,p)>1.4){const side=bike?0:8;for(const offset of bike?[0]:[-side,side]){const x=Math.sin(m.bodyAngle)*offset,y=-Math.cos(m.bodyAngle)*offset;this.skids.push({a:[this.lastSkid.x+x,this.lastSkid.y+y],b:[p.x+x,p.y+y],life:7});}if(!this.reduced&&this.smoke.length<28)this.smoke.push({x:p.x-Math.cos(m.bodyAngle)*16,y:p.y-Math.sin(m.bodyAngle)*16,r:3,life:.65});}
    this.lastSkid={x:p.x,y:p.y};
   }else this.lastSkid=null;
  }
  this.skids=this.skids.filter(t=>t.life>0).slice(-240);this.smoke=this.smoke.filter(t=>t.life>0);
  c.save();c.lineCap='round';for(const t of this.skids){c.globalAlpha=Math.min(.28,t.life*.06);line(c,[t.a,t.b],'#30483c',bike?2:3);}
  if(!this.reduced)for(const t of this.smoke){c.globalAlpha=t.life*.17;circle(c,t.x,t.y,t.r,'#f4ecd2');}c.restore();
 }
 screen(p){return {x:(p.x-this.camera.x)*this.camera.scale+this.width/2,y:(p.y-this.camera.y)*this.camera.scale+this.height/2};}
 draw(s,{playing=false,time=0,dt=.016,paused=false}={}){
  const c=this.c,w=this.width,h=this.height,cam=this.camera;this.pathClock+=dt;
  const overview=this.mapMode||!playing,scale=overview?Math.min(w/(playing?W+160:2400),h/(playing?H+160:1850)):Math.min(1.5,Math.max(.85,w/1120))*(s.airborne?.66:1);
  const tx=overview?(playing?W/2:1110):s.position.x,ty=overview?(playing?H/2:1020):s.position.y;
  const ease=this.reduced?1:Math.min(1,dt*5);cam.x+=(tx-cam.x)*ease;cam.y+=(ty-cam.y)*ease;cam.scale+=(scale-cam.scale)*ease;
  this.shake=Math.max(0,(this.shake||0)-dt);const jolt=this.shake&&!paused?Math.sin(time*90)*this.shake*18:0;
  c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,w,h);box(c,0,0,w,h,'#83b7b6');c.save();c.translate(w/2+jolt,h/2);c.scale(cam.scale,cam.scale);c.translate(-cam.x,-cam.y);const sx=Math.max(0,cam.x-w/cam.scale/2-4),sy=Math.max(0,cam.y-h/cam.scale/2-4),sw=Math.min(W-sx,w/cam.scale+8),sh=Math.min(H-sy,h/cam.scale+8);if(sw>0&&sh>0)c.drawImage(this.scenery,sx,sy,sw,sh,sx,sy,sw,sh);
  // Ripples, gulls and warm window lights animate without changing the game.
  if(!this.reduced){for(let i=0;i<38;i++){const x=2220+i*19,y=120+((i*227+s.trafficClock*7)%3100);line(c,[[x,y],[x+13+Math.sin(s.trafficClock+i)*5,y]],'#f0f5d54d',1.2);}}
  const night=playing?townPulse(s).night*.23:0;
  if(night){box(c,0,0,W,H,`rgba(40,60,80,${night})`);}
  const visible=(x,y,pad=80)=>Math.abs(x-cam.x)<w/cam.scale/2+pad&&Math.abs(y-cam.y)<h/cam.scale/2+pad;
  drawTown(c,s,{reduced:this.reduced,visible});
  drawExpansion(c,s,{visible,map:this.mapMode,scale:cam.scale,aim:this.aim,reduced:this.reduced});
  this.drawStreetLife();
  if(playing)this.drawDriving(s,dt,paused);
  for(const p of PLACES){const d=DESTINATIONS[p.id];circle(c,p.x,p.y,7,d.tint);circle(c,p.x,p.y,3,d.accent);if(this.mapMode)drawEmblem(c,d.icon,p.x,p.y-30,44,d.accent,d.tint);}
  if(playing&&s.job){if(this.pathClock>.4||!this.path.length){this.path=route(s.position,target(s),s.vehicle==='plane',drivenId(s));this.pathClock=0;}c.lineJoin='round';c.lineCap='round';line(c,this.path.map(p=>[p.x,p.y]),'#faf0d0b0',10);c.setLineDash([9,12]);c.lineDashOffset=this.reduced?0:-time*22;line(c,this.path.map(p=>[p.x,p.y]),'#d5814e',3.5);c.setLineDash([]);
   const t=target(s),details=deliveryDetails(s),d=details.destination,pulse=this.reduced?0:Math.sin(time*3)*5;circle(c,t.x,t.y,43+pulse,details.tint+'65');c.strokeStyle=d.accent;c.lineWidth=3;c.beginPath();c.arc(t.x,t.y,33+pulse,0,TAU);c.stroke();
   const bob=this.reduced?0:Math.sin(time*3)*3;drawEmblem(c,d.icon,t.x,t.y-65+bob,59,d.accent,d.tint);drawEmblem(c,details.icon,t.x+27,t.y-43+bob,29,details.accent,details.tint);
   c.fillStyle=d.accent;c.beginPath();c.moveTo(t.x-6,t.y-35+bob);c.lineTo(t.x+6,t.y-35+bob);c.lineTo(t.x,t.y-27+bob);c.fill();
   c.font='700 12px "DM Sans"';const tw=c.measureText(t.name).width;box(c,t.x-tw/2-13,t.y-122,tw+26,27,'#fff4df',8);label(c,t.name,t.x,t.y-104,12,d.accent);
   const action=s.job.loaded?'DELIVER HERE':'PICK UP HERE';box(c,t.x-47,t.y+49,94,19,d.accent,5);label(c,action,t.x,t.y+62,8,'#fff4df');

  }
  for(const car of trafficAt(s.trafficClock))if(visible(car.x,car.y))drawVehicle(c,car.vehicle,car.x,car.y,car.angle,1,car.color);
  const opponent=playing?rival(s):null;
  if(opponent){const p=opponent.position;c.save();c.globalAlpha=opponent.finished?.62:1;circle(c,p.x,p.y,30,'#9261b02b');c.strokeStyle='#bc8bd3';c.lineWidth=2;c.setLineDash([5,5]);c.beginPath();c.arc(p.x,p.y,30,0,TAU);c.stroke();c.setLineDash([]);drawVehicle(c,opponent.vehicle,p.x,p.y,p.angle,s.airborne?1.2:1.1,opponent.color,s.airborne,time);box(c,p.x-37,p.y-62,74,23,'#705184',7);label(c,opponent.name.toUpperCase(),p.x,p.y-46,10,'#fff0e6',800);c.restore();}
  for(const p of pedestriansAt(s.trafficClock)){if(!visible(p.x,p.y))continue;const stride=p.walking&&!this.reduced?Math.sin(s.trafficClock*12+p.id)*2:0;c.save();c.translate(p.x,p.y);c.rotate(p.angle);ellipse(c,2,3,6,5,'#29493b35');line(c,[[-3,-3],[-5+stride,-3]],'#344c48',3);line(c,[[-3,3],[-5-stride,3]],'#344c48',3);ellipse(c,0,0,5,6,p.color);circle(c,2,0,3.4,'#e3bc91');box(c,-3,5,5,4,'#c6a174',1);c.restore();}
  if(s.law?.pursuit){const q=s.law.pursuit;drawVehicle(c,'hatchback',q.x,q.y,q.angle,1.12,'#dbe4d5');c.save();c.translate(q.x,q.y);c.rotate(q.angle);box(c,-5,-11,12,22,'#304e54',2);box(c,-1,-8,4,7,'#ed725b',1);box(c,-1,1,4,7,'#7bc6ef',1);if(!this.reduced){const side=Math.sin(s.trafficClock*9)>0?-1:1;circle(c,1,side*7,12,side<0?'#ff846b55':'#83cfff55');}c.restore();label(c,'PATROL',q.x,q.y-27,9,'#fff5d8');}
  if(playing&&s.extras.activity?.id==='parking'){if(this.pathClock>.4||!this.path.length){this.path=route(s.position,target(s),false,drivenId(s));this.pathClock=0;}c.setLineDash([8,8]);line(c,this.path.map(p=>[p.x,p.y]),'#9be6f5',4);c.setLineDash([]);}
  if(playing&&s.exam){const t=examStep(s);const path=route(s.position,t,s.exam.class==='plane',drivenId(s));c.setLineDash([8,8]);line(c,path.map(p=>[p.x,p.y]),'#9be6f5',4);c.setLineDash([]);circle(c,t.x,t.y,t.air?60:32,'#91dceb30');c.strokeStyle='#bcf3ff';c.lineWidth=3;c.beginPath();c.arc(t.x,t.y,t.air?60:32,0,TAU);c.stroke();label(c,String(s.exam.step+1),t.x,t.y+6,19,'#effaff');label(c,t.name.toUpperCase(),t.x,t.y-45,11,'#ecfbff');if(t.stop){c.strokeStyle='#b7f4ff';c.strokeRect(t.x-30,t.y-28,60,56);}}
  if(playing&&!paused&&!this.reduced&&s.position.speed>VEHICLES.find(v=>v.id===drivenId(s)).speed*1.13){const p=s.position;c.save();c.translate(p.x,p.y);c.rotate(p.angle);for(let i=0;i<3;i++)line(c,[[-22-i*9,-9+i*9],[-43-i*9-Math.sin(time*22+i)*6,-9+i*9]],'#ffecb699',2);c.restore();}
  if(playing){if(!s.airborne){circle(c,s.position.x,s.position.y,25,'#fff1ce40');c.strokeStyle='#fff0c9';c.lineWidth=2;c.beginPath();c.arc(s.position.x,s.position.y,26,0,TAU);c.stroke();}const motion=driving(s);drawVehicle(c,drivenId(s),s.position.x,s.position.y-(motion.jump||0),motion.bodyAngle,s.airborne?1.2:1,PAINTS[s.extras?.paint||'original'].color||undefined,s.airborne,time);if(!s.airborne&&motion.braking&&!['bicycle','roadbike'].includes(drivenId(s))){c.save();c.translate(s.position.x,s.position.y);c.rotate(motion.bodyAngle);for(const y of [-7,7]){circle(c,-(s.vehicle==='truck'?28:s.vehicle==='van'?22:17),y,3,'#ffc283');}c.restore();}}
  else drawVehicle(c,'bicycle',560,520,-.4,1.4);
  this.paperFlights??=[];for(const flight of this.paperFlights){if(!paused)flight.age+=dt;const u=Math.min(1,flight.age/.5),x=flight.from.x+(flight.end.x-flight.from.x)*u,y=flight.from.y+(flight.end.y-flight.from.y)*u-Math.sin(u*Math.PI)*35;c.save();c.translate(x,y);c.rotate(this.reduced?0:u*7);box(c,-7,-4,14,8,'#fff4d2',2);line(c,[[-5,-1],[5,-1]],'#66836e',1);c.restore();if(u===1&&flight.hit)circle(c,flight.end.x,flight.end.y,13,'#f4dd8f66');}this.paperFlights=this.paperFlights.filter(f=>f.age<.7).slice(-6);
  for(const e of this.effects){e.life-=dt;c.globalAlpha=clamp(e.life,0,1);label(c,e.text,e.x,e.y-(2-e.life)*30,16,e.color,800);}c.globalAlpha=1;this.effects=this.effects.filter(e=>e.life>0);
  if(this.mapMode){for(const d of [...DISTRICTS,...PLACES.filter(p=>p.district==='island').map(p=>({name:p.name.replace(' airstrip','').toUpperCase(),x:p.x,y:p.y+145}))]){const size=10/cam.scale;c.font=`800 ${size}px "DM Sans",sans-serif`;const tw=c.measureText(d.name).width;box(c,d.x-tw/2-7/cam.scale,d.y-14/cam.scale,tw+14/cam.scale,21/cam.scale,'#f9edcfed',5/cam.scale);label(c,d.name,d.x,d.y, size,'#385e53',800);}}
  c.restore();
  const gradient=c.createRadialGradient(w/2,h/2,h*.22,w/2,h/2,w*.7);gradient.addColorStop(0,'#213e3800');gradient.addColorStop(1,'#213e381c');c.fillStyle=gradient;c.fillRect(0,0,w,h);
  if(playing&&(s.job||s.extras.activity)&&!this.mapMode){const p=this.screen(target(s));if(p.x<55||p.x>w-55||p.y<105||p.y>h-100){const centre={x:w/2,y:h/2},a=Math.atan2(p.y-centre.y,p.x-centre.x),r=Math.min((w/2-50)/Math.max(.01,Math.abs(Math.cos(a))),(h/2-130)/Math.max(.01,Math.abs(Math.sin(a)))),x=centre.x+Math.cos(a)*r,y=centre.y+Math.sin(a)*r;c.save();c.translate(x,y);circle(c,0,0,22,'#fcf2d7');c.rotate(a);c.fillStyle='#b87046';c.beginPath();c.moveTo(10,0);c.lineTo(-5,-7);c.lineTo(-2,0);c.lineTo(-5,7);c.fill();c.restore();}}
  if(playing&&!this.mapMode)drawWeather(c,s,w,h,this.reduced);
  this.drawMini(s,opponent);
 }
 drawStreetLife(){const c=this.c;for(const l of CROSSINGS){
  for(const axis of ['x','y']){c.save();c.translate(l.x,l.y);if(axis==='y')c.rotate(Math.PI/2);for(const sign of [-1,1])for(let k=-3;k<=3;k++)box(c,sign*58-4,k*12-4,8,8,'#e3e3c8b3');c.restore();}
 }for(const p of [{x:704,y:896},{x:344,y:576},{x:1064,y:1216}]){box(c,p.x-2,p.y,3,19,'#536c61');circle(c,p.x,p.y,11,'#e8dcc0');c.strokeStyle='#be6d56';c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,10,0,TAU);c.stroke();label(c,'50',p.x,p.y+3,9,'#34564d');}}
 drawMini(s,opponent){const c=this.mc,w=this.mini.width,h=this.mini.height;c.clearRect(0,0,w,h);c.drawImage(this.miniBase,0,0);const scale=Math.min(w/W,h/H);c.save();c.translate((w-W*scale)/2,(h-H*scale)/2);c.scale(scale,scale);if(s.job){line(c,this.path.map(p=>[p.x,p.y]),'#ffe8a8',26);const d=deliveryDetails(s).destination;circle(c,target(s).x,target(s).y,45,d.accent);}if(opponent){circle(c,opponent.position.x,opponent.position.y,47,'#edd7f2');circle(c,opponent.position.x,opponent.position.y,29,'#8c5da2');}if(s.extras.activity?.id==='parking')circle(c,target(s).x,target(s).y,55,'#b5f2f2');if(s.exam)circle(c,examStep(s).x,examStep(s).y,52,'#a8ecff');if(s.law?.pursuit)circle(c,s.law.pursuit.x,s.law.pursuit.y,43,'#f9816f');circle(c,s.position.x,s.position.y,44,'#fff7da');circle(c,s.position.x,s.position.y,24,'#335b50');c.restore();}
}
