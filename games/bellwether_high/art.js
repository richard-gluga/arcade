import {dressed} from './clothing-content.js';
import {traffic} from './objects.js';
import {drawOddities} from './oddities-art.js';
import {drawCurios} from './curios-art.js';
import {drawZone,drawSagaCampus,drawSagaRoom,drawCompanion} from './saga-art.js';
import {ZONES,ZONE_SIZE} from './saga-content.js';
import {drawWeather,drawSurprises,drawUmbrella} from './weather-art.js';
import {drawExploration} from './exploration-art.js';
import {drawCampus,drawClub} from './campus-art.js';
import {drawCity,drawCityRoom} from './leisure-art.js';
import {WORLD,BUILDINGS,TREES} from './world.js';
import {date,weather} from './core.js';
import {rect,ellipse,path,line,text,gradient,shadow,leaf,pot} from './paint.js';
import {person} from './characters.js';
import {tree,buildGround,LAMPS,car} from './environment.js';
import {room as drawRoom} from './interiors.js';
export {portrait,person} from './characters.js';

function goose(c,x,y,hat=false){
 shadow(c,x+1,y+4,12,4,.2);
 for(const dx of [-4,4])path(c,`M${x+dx} ${y+2} l0 5 l4 1`,null,'#c99c5d',1.4);
 path(c,`M${x-11} ${y-5} Q${x-4} ${y-1} ${x+4} ${y-8} L${x+5} ${y-17} Q${x+10} ${y-23} ${x+13} ${y-16} L${x+10} ${y-5} Q${x+8} ${y+5} ${x-2} ${y+4} Q${x-9} ${y+2} ${x-11} ${y-5} Z`,gradient(c,x,y-18,10,23,'#fff7df','#dddac5'),'#9ba89a',.65);
 path(c,`M${x-5} ${y-2} Q${x} ${y+3} ${x+5} ${y-5}`,null,'#becab5',.7);
 path(c,`M${x+12} ${y-16} l6 2 l-6 2 Z`,'#d5a166');ellipse(c,x+10,y-17,1,1,'#42544c');
 if(hat){rect(c,x+3,y-25,12,7,'#faf0d6',3,'#d2c5aa',.5);ellipse(c,x+5,y-25,4,3,'#faf0d6');ellipse(c,x+10,y-27,4,3,'#faf0d6');ellipse(c,x+14,y-25,3,3,'#faf0d6');line(c,[[x+4,y-20],[x+14,y-20]],'#d4c6a6',.7);}
}
function garden(c,s){for(let i=0;i<6;i++){
 const p=s.plots[i],x=110+i%3*48,y=696+Math.floor(i/3)*64;if(!p.planted)continue;
 for(const a of [-8,7]){const growth=3+p.growth*1.2;line(c,[[x+a,y+8],[x+a,y-3]],'#49765c',1);for(const angle of [-.8,.15,.85])leaf(c,x+a,y+1,growth,'#79a773',angle);
 if(p.growth>=2){ellipse(c,x+a,y+7,4.6,5.2,gradient(c,x+a-3,y+3,7,8,p.growth===3?'#ebafad':'#d2d6a5',p.growth===3?'#c67f90':'#9eae79'));path(c,`M${x+a} ${y+11} q1 4 -1 5`,null,'#e1d5b2',.7);ellipse(c,x+a-1,y+5,1.3,2,'#fff0d055');}}
 if(p.watered===s.day)path(c,`M${x-14} ${y+19} q13 -2 27 0`,null,'#83b5b1',1.8);
}}
function homeDecor(c,s){
 if(s.upgrades.includes('plants'))for(const x of [240,412])pot(c,x+9,320,1.6);
 if(s.upgrades.includes('bed')){rect(c,485,139,68,49,gradient(c,485,139,0,49,'#c4a6bf','#9f809e'),4);for(let y=144;y<185;y+=9)path(c,`M490 ${y} q26 -3 58 0`,null,'#edd6d455',.6);rect(c,486,139,66,8,'#e5cbd1',2);}
 if(s.upgrades.includes('desk')){rect(c,286,151,23,17,'#f4e6c4',1);line(c,[[297,152],[297,167]],'#bdb594',.6);rect(c,316,151,21,17,'#94ad9a',2);rect(c,319,154,15,10,'#d4dbc0',1);pot(c,347,155,.65);}
}

export class Renderer{
 constructor(canvas){this.canvas=canvas;this.c=canvas.getContext('2d',{alpha:false});this.rooms=new Map();this.camera={x:880,y:400};this.phase=0;this.left=0;this.top=0;this.resize();this.buildGround('Spring');}
 resize(){
  // World units stay independent of the backing buffer and display density.
  const bounds=this.canvas.getBoundingClientRect();this.width=bounds.width||innerWidth;this.height=bounds.height||innerHeight;
  this.zoom=this.width<600?1.35:this.width<1000?1.6:1.85;this.dpr=Math.min(devicePixelRatio||1,2);
  this.canvas.width=Math.ceil(this.width*this.dpr);this.canvas.height=Math.ceil(this.height*this.dpr);
  this.viewWidth=this.width/this.zoom;this.viewHeight=this.height/this.zoom;
  this.c.imageSmoothingEnabled=true;this.c.imageSmoothingQuality='high';
 }
 buildGround(season){this.season=season;this.ground=buildGround(season);}
 room(id){if(!this.rooms.has(id)){if(this.rooms.size>=4)this.rooms.delete(this.rooms.keys().next().value);this.rooms.set(id,drawRoom(id));}return this.rooms.get(id);}
 screenToWorld(x,y){const bounds=this.canvas.getBoundingClientRect();return {x:(x-bounds.left)/this.zoom+this.left,y:(y-bounds.top)/this.zoom+this.top};}
 draw(s,npcs,near,route,time,title=false){
  const c=this.c,w=this.viewWidth,h=this.viewHeight;this.phase=time;const d=date(s);if(this.season!==d.season)this.buildGround(d.season);
  const target=s.room&&!ZONES[s.room]?{x:320,y:250}:{x:s.x,y:s.y-45};if(title){target.x=880+Math.sin(time*.05)*36;target.y=423;}
  this.camera.x+=(target.x-this.camera.x)*.09;this.camera.y+=(target.y-this.camera.y)*.09;
  if(ZONES[s.room]){this.left=Math.max(0,Math.min(Math.max(0,ZONE_SIZE.w-w),this.camera.x-w/2));this.top=Math.max(0,Math.min(Math.max(0,ZONE_SIZE.h-h),this.camera.y-h/2));}else if(s.room){this.left=320-w/2;this.top=245-h/2;}else{this.left=Math.max(0,Math.min(Math.max(0,WORLD.w-w),this.camera.x-w/2));this.top=Math.max(0,Math.min(Math.max(0,WORLD.h-h),this.camera.y-h/2));}
  c.setTransform(this.dpr*this.zoom,0,0,this.dpr*this.zoom,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';rect(c,0,0,w,h,s.room?'#304c46':'#96b798');
  c.save();c.translate(-this.left,-this.top);
  if(ZONES[s.room]){drawZone(c,s,time);drawCurios(c,s,time);drawOddities(c,s,time);person(c,s.x,s.y,dressed(s),s.walk||0,s.dir||'down');if(ZONES[s.room].outdoor)drawUmbrella(c,s);}
  else if(s.room){c.drawImage(this.room(s.room),0,0,640,480);drawClub(c,s);drawCityRoom(c,s,time);if(s.room==='home')homeDecor(c,s);drawSagaRoom(c,s);drawCurios(c,s,time);drawOddities(c,s,time);person(c,s.x,s.y,dressed(s),s.walk||0,s.dir||'down');}
  else{
   c.drawImage(this.ground,0,0,WORLD.w,WORLD.h);
   for(let i=0;i<3;i++){const wave=(time*.45+i/3)%1;ellipse(c,880,583,18+wave*30,7+wave*13,null,`rgba(233,246,222,${(1-wave)*.5})`,.8);}
   for(let i=0;i<5;i++){const phase=(time*1.7+i*.2)%1;ellipse(c,880+Math.sin(i*2)*phase*16,540+phase*39,1.1,1.7,'#e7f6e1aa');}
   garden(c,s);
   if(s.upgrades.includes('roof')&&!s.school?.builds.roof){path(c,'M85 548 Q165 565 245 548',null,'#6d7d69',.65);for(let x=90;x<250;x+=17)ellipse(c,x,550+Math.sin((x-85)/160*Math.PI)*7,1.7,2.5,'#ffedb2');}
   drawCampus(c,s,time);
   drawCity(c,s,time);drawExploration(c,s,time);drawSagaCampus(c,s);drawSurprises(c,s,time);drawCurios(c,s,time);drawOddities(c,s,time);
   const objects=[...traffic.cars.map(v=>({...v,vehicle:v,y:v.y+v.h})),...TREES.map((t,i)=>({...t,tree:true,variant:i%3})),...npcs.map(n=>({...n,npc:true})),{x:s.x,y:s.y,player:true},{x:970+Math.sin(time*.2)*34,y:655+Math.cos(time*.16)*15,goose:true}].sort((a,b)=>a.y-b.y);
   for(const o of objects){
    if(o.x<this.left-80||o.x>this.left+w+80||o.y<this.top-20||o.y>this.top+h+125)continue;
    if(o.vehicle){const v=o.vehicle;c.save();if(v.speed>0){c.translate(v.x+v.w,v.y);c.scale(-1,1);car(c,0,0,v.color);}else car(c,v.x,v.y,v.color);c.restore();if(v.stopped){ellipse(c,v.x+(v.speed>0?2:v.w-2),v.y+5,2,2,'#f5ab88');ellipse(c,v.x+(v.speed>0?2:v.w-2),v.y+20,2,2,'#f5ab88');}}
    else if(o.tree)tree(c,o.x,o.y,o.size,d.season,o.variant);
    else if(o.goose)goose(c,o.x,o.y,s.school?.drama.choices[0]===2);
    else if(o.npc){person(c,o.x,o.y,o,o.walk||0,o.dir||'down');if(near?.id===o.id){const width=o.name.length*5.3+16;rect(c,o.x-width/2,o.y-70,width,17,'#fff5e6',7,'#a2b59c',.6);text(c,o.name,o.x,o.y-61,8.5);}}
    else{person(c,s.x,s.y,dressed(s),s.walk||0,s.dir||'down');drawUmbrella(c,s);}
   }
  }
  if(ZONES[s.room])drawCompanion(c,s);
  if(route?.length){const end=route.at(-1);ellipse(c,end.x,end.y,10+Math.sin(time*4)*1.5,5.5,null,'#fff6d7cc',1.3);ellipse(c,end.x,end.y,2,1.2,'#fff6d7bb');}
  if(near&&near.type!=='npc'){const y=near.y-43+Math.sin(time*3)*2;shadow(c,near.x+1,y+2,10,6,.12);ellipse(c,near.x,y,8,8,'#fff0ca','#c2b48e',.6);text(c,'!',near.x,y+.3,10,'#597761');}
  c.restore();if(!s.room)this.atmosphere(c,s,d,time,w,h);else if(ZONES[s.room]?.outdoor)drawWeather(c,s,time,w,h);
 }
 atmosphere(c,s,d,time,w,h){
  const night=s.minute>=1140?Math.min(.52,(s.minute-1140)/400):s.minute<420?.35:0;
  if(s.minute>1020&&s.minute<1260){const glow=Math.sin((s.minute-1020)/240*Math.PI)*.18;rect(c,0,0,w,h,gradient(c,0,0,w,h,`rgba(244,185,113,${glow})`,`rgba(188,119,143,${glow*.5})`));}
  if(night){rect(c,0,0,w,h,`rgba(33,48,78,${night})`);c.save();c.globalCompositeOperation='screen';
   const glow=(x,y,r,alpha)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,216,141,${alpha})`);g.addColorStop(.35,`rgba(245,193,115,${alpha*.45})`);g.addColorStop(1,'rgba(245,193,115,0)');ellipse(c,x,y,r,r,g);};
   for(const[x,y]of LAMPS){glow(x-this.left,y-this.top-48,58,night*.85);ellipse(c,x-this.left,y-this.top-52,3.5,5.5,`rgba(255,228,158,${night*1.4})`);}
   for(const b of BUILDINGS){const y=b.y+b.h-47-this.top;if(y< -60||y>h+60)continue;for(let x=b.x+36;x<b.x+b.w-15;x+=52){if(Math.abs(x-b.door.x)<33)continue;if(x-this.left< -30||x-this.left>w+30)continue;const city=['cafe','shop','arcade'].includes(b.id),yy=y-(city?3:15),hh=city?18:30;glow(x-this.left,y,31,night*.5);rect(c,x-this.left-11,yy,22,hh,`rgba(251,199,112,${night*.7})`,1);}}
   c.restore();
  }
  drawWeather(c,s,time,w,h);
  if(weather(s)==='sun'&&d.season==='Spring')for(let i=0;i<13;i++){const x=(i*129+time*12)%w,y=(i*41+Math.sin(time*.4+i)*35+time*4+h)%h;c.save();c.translate(x,y);c.rotate(time*.4+i);ellipse(c,0,0,2.2,1.1,'#f3d3c2b3');c.restore();}
 }
}
