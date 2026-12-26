import {captainOf} from './captains.js';
import {SYSTEMS} from './content.js';
import {efficiency,has,maxHull} from './ship.js';
import {glow,machine} from './flight-effects.js';
const TAU=Math.PI*2,ids=['reactor','engines','shields','weapons','lab','sensors','support','workshop'];
const outline=[[174,178],[260,178],[285,42],[432,28],[587,46],[615,106],[711,109],[808,191],[831,240],[777,294],[613,302],[588,423],[310,434],[266,305],[174,305]];
function poly(c,points,fill,stroke,width=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}}
function box(c,x,y,w,h,fill,stroke,r=2){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=1;c.strokeStyle=stroke;c.stroke();}}
const station=room=>{const r=SYSTEMS[room];return {x:r.x+r.w*.52,y:r.y+r.h*.76};};
const door=room=>{const r=SYSTEMS[room];return {x:r.x+r.w*.5,y:r.y+r.h+2};};
const hall=room=>room==='sensors'?301:SYSTEMS[room].y<100?175:SYSTEMS[room].y<300?301:414;
export function crewRoute(from,to){const a=door(from),b=door(to);return [station(from),a,{x:a.x,y:hall(from)},{x:453,y:hall(from)},{x:453,y:hall(to)},{x:b.x,y:hall(to)},b,station(to)];}
export function alongRoute(points,q){
 const lengths=points.slice(1).map((p,i)=>Math.hypot(p.x-points[i].x,p.y-points[i].y));let distance=lengths.reduce((a,b)=>a+b,0)*Math.min(1,Math.max(0,q));
 for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]&&lengths[i]>0){const a=points[i],b=points[i+1],f=distance/lengths[i];return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,angle:Math.atan2(b.y-a.y,b.x-a.x)};}distance-=lengths[i];}return {...points.at(-1),angle:-Math.PI/2};
}
export function crewFigure(c,x,y,size,color,t,walking=false,working=false,angle=-Math.PI/2){
 c.save();c.translate(x,y);c.scale(size/15,size/15);c.rotate(angle+Math.PI/2);
 c.fillStyle='#0009';c.beginPath();c.ellipse(1,3,7,8,0,0,TAU);c.fill();
 const stride=walking?Math.sin(t*12)*2.7:0;c.fillStyle='#102331';c.fillRect(-4,2+stride,3,6);c.fillRect(1,2-stride,3,6);
 c.fillStyle=color;c.beginPath();c.roundRect(-5,-3,10,9,3);c.fill();c.fillStyle='#d7e6e6';c.fillRect(-6,-2+stride*.4,2,6);c.fillRect(4,-2-stride*.4,2,6);
 c.fillStyle='#203649';c.fillRect(-3,0,6,4);c.fillStyle='#e1e8d8';c.beginPath();c.ellipse(0,-5,3.7,3.8,0,0,TAU);c.fill();c.fillStyle='#69d9e8';c.fillRect(-2.8,-6.5,5.6,2.2);
 if(working){c.strokeStyle='#ffd7a3';c.lineWidth=1;c.beginPath();c.moveTo(6,-1);c.lineTo(10,-8);c.stroke();glow(c,10,-8,7,'#ffdd8b99');}
 c.restore();
}
export class InteriorDeck{
 constructor(){this.atlas=new Image();this.atlas.src=new URL('./assets/interior-deck.webp',import.meta.url).href;}
 draw(c,s,t,selected){
  // An armored chassis wraps a continuous walkable service spine.
  const metal=c.createLinearGradient(160,40,760,430);metal.addColorStop(0,'#d2ded9');metal.addColorStop(.25,'#809ca6');metal.addColorStop(.52,'#283f51');metal.addColorStop(.8,'#63838c');metal.addColorStop(1,'#c1d0c5');
  c.save();c.shadowColor='#000d';c.shadowBlur=25;c.shadowOffsetY=13;poly(c,outline,metal,'#bacdcf',2);c.restore();
  c.save();c.translate(480,235);c.scale(.965,.955);c.translate(-480,-235);poly(c,outline,'#101f2a','#09131a',3);c.restore();
  c.save();poly(c,outline,'#162a3700');c.clip();
  for(let x=180;x<800;x+=42)for(let y=40;y<430;y+=28){box(c,x,y,40,26,'#293b46','#70899128',1);c.fillStyle='#8eabb02a';c.fillRect(x+3,y+3,1.5,1.5);c.fillRect(x+35,y+21,1.5,1.5);c.fillStyle='#0c20232b';c.fillRect(x+5,y+7,30,1);}
  const lines=[[[453,48],[453,417]],[[250,175],[650,175]],[[250,301],[650,301]],[[388,414],[516,414]],[[650,230],[650,301]]];
  for(const line of lines){c.strokeStyle='#0a121b';c.lineWidth=12;c.beginPath();c.moveTo(...line[0]);c.lineTo(...line[1]);c.stroke();c.strokeStyle='#617984';c.lineWidth=1;c.stroke();c.setLineDash([2,9]);c.strokeStyle='#b4dacf';c.lineWidth=2;c.stroke();c.setLineDash([]);}
  // Traveling pulses show energy routing; a dead reactor leaves emergency strips.
  for(let i=0;i<14;i++){const y=59+i*25;box(c,449,y,2,7,s.systems.reactor.health<=12?'#ff896c':'#76d4ce');}
  for(const [id,r]of Object.entries(SYSTEMS)){const d=door(id);c.strokeStyle='#102331';c.lineWidth=18;c.beginPath();c.moveTo(d.x,d.y);c.lineTo(d.x,hall(id));c.stroke();this.room(c,s,id,r,t,selected===id);}
  c.restore();
  const power=efficiency(s,'engines');for(const y of [146,335]){
   box(c,134,y-22,126,44,metal,'#9bbdc1',8);box(c,145,y-17,94,34,'#142936','#425e6d',4);
   if(this.atlas.complete&&this.atlas.naturalWidth){const w=this.atlas.naturalWidth/4,h=this.atlas.naturalHeight/2;c.drawImage(this.atlas,w*1.08,h*.15,w*.78,h*.29,145,y-17,94,34);}
   if(power>0){const length=(45+Math.min(this.speed||0,3)*55)*power,g=c.createLinearGradient(142,y,142-length,y);g.addColorStop(0,'#c5fcffcc');g.addColorStop(.3,'#4caeff70');g.addColorStop(1,'#3278ee00');c.fillStyle=g;c.beginPath();c.ellipse(142-length/2,y,length/2,10+Math.sin(t*9)*1.5,0,0,TAU);c.fill();box(c,138,y-12,3,24,'#acf7ff');}
  }
  // New equipment is physically fitted along the hull rim, not placed as icons.
  if(has(s,'drones')||has(s,'swarmbots')){box(c,208,81,100,78,'#293f49','#9caa9a',7);for(let i=0;i<3;i++){box(c,218+i*26,101,22,37,'#0c1b27','#526f74');machine(c,'drone:repair',{x:229+i*26,y:119},24,0,t,{working:true});}}
  if(has(s,'habitat')){box(c,193,326,118,84,'#273d3d','#91b69b',7);for(let i=0;i<4;i++){box(c,202+i*25,340,19,50,'#6e8880','#b8c9b3');box(c,204+i*25,342,15,13,'#d6caa6');box(c,204+i*25,360,15,25,'#375c67');}}
  if(has(s,'lance')){box(c,722,255,148,14,metal,'#c3d7db');for(let i=0;i<9;i++)box(c,728+i*14,258,4,8,'#18334a');glow(c,867,262,15,'#ddbaff88');}
  const damage=1-s.hull/maxHull(s);for(let i=0;i<Math.floor(damage*16);i++){const x=306+(i*79)%270,y=i%2?420:44;c.strokeStyle='#d88c6677';c.lineWidth=2;c.beginPath();c.moveTo(x-7,y-3);c.lineTo(x,y+3);c.lineTo(x+6,y-4);c.stroke();}
  for(let i=0;i<9;i++){const x=329+i*25;box(c,x,425,9,2,s.oxygen<35?'#ff8c75':'#edcf9a');}
  c.fillStyle='#d7e6de';c.font='8px ui-monospace,monospace';c.textAlign='center';c.fillText((captainOf(s)?.ship||'Peregrine').toUpperCase().split('').join(' '),444,42);c.fillStyle='#78989f';c.fillText('DECK 01',750,242);
  if(s.shield>2){c.strokeStyle='#8fd5ff2b';c.lineWidth=1;c.beginPath();c.ellipse(465,235,374,220,0,0,TAU);c.stroke();}
 }
 room(c,s,id,r,t,selected){
  const v=s.systems[id],output=efficiency(s,id),offline=output<=0,closed=s.deck.sealed[id],cx=r.x+r.w/2,cy=r.y+r.h*.46;
  c.save();c.shadowColor='#000b';c.shadowBlur=7;c.shadowOffsetY=3;box(c,r.x-3,r.y-3,r.w+6,r.h+6,'#788e96','#b0c0c4',3);c.restore();
  c.save();c.beginPath();c.rect(r.x,r.y,r.w,r.h);c.clip();
  if(this.atlas.complete&&this.atlas.naturalWidth){const i=ids.indexOf(id),w=this.atlas.naturalWidth/4,h=this.atlas.naturalHeight/2;c.drawImage(this.atlas,i%4*w,Math.floor(i/4)*h,w,h,r.x,r.y,r.w,r.h);}else box(c,r.x,r.y,r.w,r.h,'#263b48',r.color);
  if(!offline){
   c.save();c.globalCompositeOperation='screen';glow(c,cx,cy,r.w*.38,r.color+'2a');c.strokeStyle=r.color+'a0';c.lineWidth=1;
   if(['reactor','shields'].includes(id)){c.beginPath();c.arc(cx,cy,r.w*.23,t*(id==='reactor'?.5:-.3),t*(id==='reactor'?.5:-.3)+2.5);c.stroke();glow(c,cx,cy,r.w*(.12+Math.sin(t*2)*.015),r.color+'88');}
   if(id==='engines')for(const y of [.25,.65]){c.globalAlpha=.35+.15*Math.sin(t*7+y);c.fillStyle='#70e5ff';c.fillRect(r.x+r.w*.25,r.y+r.h*y,r.w*.33,2);}
   if(id==='weapons'&&s.encounter?.phase==='combat'){const charge=1-Math.min(1,s.encounter.weaponClock/2.5);c.fillStyle='#ffc186';c.globalAlpha=charge*.8;for(const y of [.34,.64])c.fillRect(r.x+r.w*.3,r.y+r.h*y,r.w*.52,2+s.fired*3);}
   if(id==='sensors'){c.globalAlpha=.6;c.beginPath();c.moveTo(cx,cy+r.h*.1);c.arc(cx,cy+r.h*.1,r.w*.19,t*.8,t*.8+.4);c.closePath();c.fillStyle='#6ef7da55';c.fill();}
   if(id==='lab'){const p=s.research?Math.min(1,s.research.progress/60):.2;c.globalAlpha=.5;c.strokeStyle='#a7e6ff';c.strokeRect(cx-10,cy-9-Math.sin(t)*2,20,18);c.fillStyle='#9ce6ff';c.fillRect(cx-12,cy+17,24*p,2);}
   if(id==='support')for(let i=0;i<5;i++){const q=(t*.22+i/5)%1;c.globalAlpha=(1-q)*.6;c.fillStyle='#c6f9a9';c.fillRect(r.x+r.w*.32+i*4,r.y+r.h*.38-q*16,1.5,2);}
   if(id==='workshop'&&(s.deck.build||s.deck.orders.length||Object.values(s.systems).some(a=>a.health<99))){const q=(t*6)%1;glow(c,cx+8,cy,12,'#ffe1a080');c.globalAlpha=1-q;c.fillStyle='#ffe6a2';c.fillRect(cx+8+q*15,cy-q*8,2,2);}
   c.restore();
  }
  if(v.health<75){const n=Math.ceil((100-v.health)/18);for(let i=0;i<n;i++){const x=r.x+15+(i*37)%Math.max(20,r.w-25),y=r.y+20+(i*29)%Math.max(20,r.h-30);c.fillStyle='#100e17a8';c.beginPath();c.ellipse(x,y,8+i,4+i*.6,i,0,TAU);c.fill();c.strokeStyle='#ea9d7166';c.lineWidth=.6;c.beginPath();c.moveTo(x-6,y);c.lineTo(x+4,y-4);c.stroke();}if(!offline)glow(c,r.x+16,r.y+r.h*.38,17,'#ff9e4b55');}
  if(offline){c.fillStyle='#030a16ba';c.fillRect(r.x,r.y,r.w,r.h);glow(c,r.x+10,r.y+10,18,'#ff70585a');}
  const modules=s.deck.installed.filter(m=>m.room===id).length;for(let i=0;i<Math.min(5,modules);i++){box(c,r.x+9+i*9,r.y+7,7,8,'#d6b982','#fff2c288',1);box(c,r.x+11+i*9,r.y+9,3,3,offline?'#304550':r.color);}
  c.restore();
  // The door opens into a common corridor; sealed hatches show actual leaves.
  box(c,cx-9,r.y+r.h-1,18,5,closed?'#c3a16c':'#101f2b',closed?'#ffe1a6':'#647e87',1);
  if(closed){for(let i=0;i<4;i++){c.strokeStyle='#534634';c.beginPath();c.moveTo(cx-8+i*5,r.y+r.h);c.lineTo(cx-5+i*5,r.y+r.h+3);c.stroke();}}
  c.strokeStyle=selected?'#b8f4e1':offline?'#df8a6999':'#90adb63b';c.lineWidth=selected?1.8:1;c.strokeRect(r.x-2,r.y-2,r.w+4,r.h+4);
  c.font='8px ui-monospace,monospace';c.textAlign='center';const label=closed?'SEALED':offline?'OFFLINE':r.short;c.fillStyle='#0a1826cc';c.fillRect(cx-25,r.y-2,50,11);c.fillStyle=offline||closed?'#ffb78d':r.color;c.fillText(label,cx,r.y+6);
  for(let i=0;i<(id==='reactor'?4:v.power);i++)box(c,r.x+r.w-5,r.y+15+i*6,2,4,offline?'#495a65':r.color);
 }
}
