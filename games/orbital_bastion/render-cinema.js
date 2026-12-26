import {hullBounds,hullType} from './orbital-hull.js';
import {CELL, SHIP_Y, seeded} from './core.js';
import {art, metal, cut, vent, light} from './render-art.js';

const TAU = Math.PI * 2;

// Decorative machinery never participates in collisions, saves or combat RNG.
// Keep one layout raster, rebuilt only when the connected hull changes.
export class Cinema {
 constructor(graphics) { this.graphics = graphics; this.layoutKey = ''; this.layoutBuilds = 0; }

 chassis(c,modules,visible=()=>true){
  const key=modules.map(m=>m.x+','+m.y+':'+hullType(m)).join(';');if(key!==this.layoutKey){this.layoutKey=key;this.layoutBuilds++;}
  const coords=new Set(modules.map(m=>m.x+','+m.y));
  for(const m of modules){if(!visible(m)||hullType(m)==='scaffold')continue;
   const mask=(coords.has(m.x+','+(m.y-1))?1:0)|(coords.has((m.x+1)+','+m.y)?2:0)|(coords.has(m.x+','+(m.y+1))?4:0)|(coords.has((m.x-1)+','+m.y)?8:0);
   const sprite=art.get('hull-keel:'+mask,130,p=>{
    // A continuous deep keel supports the removable hardpoint decks.
    metal(p, cut(-30, -28, 60, 65, 10), {top:'#65777e',mid:'#283b49',bottom:'#0a1725',depth:7});
    for (const [dx,dy,a] of [[0,-1,0],[1,0,Math.PI/2],[0,1,Math.PI],[-1,0,-Math.PI/2]]) {
     if(mask & (dy<0?1:dx>0?2:dy>0?4:8)) continue;
     p.save(); p.rotate(a);
     // Pointed perimeter armor and ribbed radiators break up the square grid.
     metal(p, [[-25,-24],[-25,-37],[-15,-48],[11,-44],[25,-31],[25,-24]], {top:'#d0cdc0',mid:'#88999c',bottom:'#314956',depth:6,edge:'#ebe1c7'});
     metal(p, [[-21,-28],[-17,-38],[-7,-42],[13,-38],[18,-30]], {top:'#96a5a6',mid:'#546c79',bottom:'#1e3545',depth:1});
     vent(p,-14,-36,24,7); light(p,-19,-30,5,1,'#ffd39b');
     p.fillStyle='#0a1724'; p.fillRect(10,-30,10,3);
     p.fillStyle='#ce9e57'; for(let i=0;i<3;i++) { p.beginPath();p.moveTo(10+i*3,-30);p.lineTo(12+i*3,-30);p.lineTo(10+i*3,-27);p.lineTo(8+i*3,-27);p.fill(); }
     p.strokeStyle='#bec7c5'; p.lineWidth=.7;p.beginPath();p.moveTo(-22,-34);p.lineTo(-28,-43);p.stroke();
     light(p,-29,-44,2,2,dx<0?'#ff786e':'#8bffdc');
     p.restore();
    }

   });c.drawImage(sprite.canvas,360+m.x*CELL-65,SHIP_Y+m.y*CELL-65,130,130);
  }
 }

 reactor(c, t, active) {
  c.save(); c.translate(360, SHIP_Y);
  c.globalCompositeOperation='lighter';
  c.globalAlpha=active?.3:.18;
  c.drawImage(art.glow('#4bdcff'),-47,-47,94,94);
  c.globalAlpha=.8; c.lineWidth=.9;
  for(let i=0;i<3;i++) {
   const angle=i*TAU/3+(this.graphics.motion?t*.35:0);
   c.strokeStyle=i===0?'#ffe0a3':'#9eefff';
   c.beginPath();c.arc(0,0,26,angle,angle+1.1);c.stroke();
  }
  c.restore();
 }

 dock(c, run, t) {
  const b=hullBounds(run.modules),cx=(b.minX+b.maxX)*CELL/2,cy=(b.minY+b.maxY)*CELL/2,span=(b.maxX-b.minX)*CELL/2+88,vertical=(b.maxY-b.minY)*CELL/2+99;
  c.save();c.translate(360+cx,SHIP_Y+cy);c.strokeStyle='#8de4ee25';c.lineWidth=.7;
  c.beginPath();c.ellipse(0,10,span+14,vertical,0,0,TAU);c.stroke();
  // Technical arc ticks and a slow sweep, outside the clickable ship decks.
  for(let i=0;i<72;i++) {
   const a=i/72*TAU;
   c.beginPath();c.moveTo(Math.cos(a)*(span+14),10+Math.sin(a)*vertical);
   c.lineTo(Math.cos(a)*(span+(i%6===0?22:17)),10+Math.sin(a)*(vertical+(i%6===0?8:3)));c.stroke();
  }
  c.strokeStyle='#9cf5ec80';c.lineWidth=1.5;
  const a=this.graphics.motion?t*.12:-1;
  c.beginPath();c.ellipse(0,10,span+14,vertical,0,a,a+.35);c.stroke();
  c.textAlign='center';c.fillStyle='#8dbcc9';c.font='6px monospace';
  c.fillText('A E G I S   /   O R B I T A L   F O R T R E S S',0,-vertical-18);
  c.fillStyle='#638a9c';c.font='5px monospace';
  c.fillText(`${String(run.modules.length).padStart(2,'0')} HULL SECTIONS     •     REACTOR NOMINAL`,0,-vertical-7);
  c.restore();
 }

 sky(c,w,h,level) {
  level??={id:'endless',sky:'#367a96'};
  // Distant moon, crater detail and atmospheric optics are baked into the sky.
  const x=w*.84,y=h*.19,r=Math.min(w,h)*.053;
  c.save();
  const halo=c.createRadialGradient(x,y,r*.6,x,y,r*2);
  halo.addColorStop(0,level.sky+'50');halo.addColorStop(1,level.sky+'00');c.fillStyle=halo;c.fillRect(x-r*2,y-r*2,r*4,r*4);
  c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
  const g=c.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'#b1bcc5');g.addColorStop(.25,'#455563');g.addColorStop(.65,'#0e1b2c');g.addColorStop(1,'#030914');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  const random=seeded(224);for(let i=0;i<80;i++){const cx=x+(random()-.5)*r*2,cy=y+(random()-.5)*r*2,cr=1+random()*r*.1;c.fillStyle='#050b1633';c.beginPath();c.arc(cx,cy,cr,0,TAU);c.fill();c.strokeStyle='#b8ccd213';c.lineWidth=.5;c.stroke();}
  c.restore();
  if(level.id==='cinder') {
   const debris=seeded(671);
   // A broken moon forms a diagonal belt behind the readable combat plane.
   for(let i=0;i<36;i++) {
    const f=debris(),rx=f*w,ry=h*(.12+f*.32)+(debris()-.5)*h*.15;
    const size=3+Math.pow(debris(),3)*21;
    c.save();c.translate(rx,ry);c.rotate(debris()*TAU);
    const points=Array.from({length:7},(_,j)=>{const a=j/7*TAU,r=size*(.65+debris()*.35);return [Math.cos(a)*r,Math.sin(a)*r];});
    metal(c,points,{top:'#b99b79',mid:'#554a49',bottom:'#121b2a',depth:2,edge:'#bea084'});
    c.strokeStyle='#201d2888';c.lineWidth=.7;c.beginPath();c.moveTo(-size*.5,-size*.2);c.lineTo(size*.2,size*.3);c.lineTo(size*.5,-size*.3);c.stroke();c.restore();
   }
  }
  c.save();c.globalCompositeOperation='lighter';
  const sunY=h*.69;
  c.globalAlpha=.17;c.drawImage(art.glow('#ffb875'),-w*.16,sunY-h*.16,w*.38,h*.32);
  c.globalAlpha=.25;c.drawImage(art.glow('#8adfff'),-w*.25,sunY-2,w*.75,4);
  c.restore();
 }

 shield(c, run, battle, t) {
  const radius=70+run.modules.length*4;
  c.save();c.beginPath();c.ellipse(360,SHIP_Y,radius,110,0,0,TAU);c.clip();
  c.globalCompositeOperation='lighter';c.strokeStyle='#8cdfff';c.lineWidth=.65;
  for(let row=-4;row<=4;row++)for(let col=-7;col<=7;col++) {
   const x=360+col*24+(row%2)*12,y=SHIP_Y+row*21;
   c.globalAlpha=.035+.05*Math.max(0,Math.sin((this.graphics.motion?t*1.8:0)+row*.5+col*.35));
   c.beginPath();for(let i=0;i<6;i++){const a=(i+.5)/6*TAU;const px=x+Math.cos(a)*13,py=y+Math.sin(a)*13;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.stroke();
  }
  c.restore();
 }

 transit(c,w,h,t) {
  if(this.graphics.compact)return;
  c.save();c.globalAlpha=.4;
  for(let i=0;i<3;i++) {
   const phase=this.graphics.motion?t*.004:0,x=((i*.37+phase)%1)*w,y=h*(.73+i*.055);
   c.fillStyle='#06121c';c.beginPath();c.moveTo(x-7,y);c.lineTo(x+3,y-2);c.lineTo(x+9,y+1);c.lineTo(x-3,y+2);c.fill();
   c.fillStyle='#8edbee';c.fillRect(x-7,y,1,1);
  }
  c.restore();
 }

 arrival(c,w,h,battle,t) {
  const boss=battle.enemies.find(e=>e.boss&&e.hp>0);
  if(!boss)return;
  if(this.boss!==boss){this.boss=boss;this.arrivalAt=t;}
  const age=t-this.arrivalAt;
  if(age<0||age>3.5)return;
  const alpha=Math.min(1,age*3,(3.5-age)*2),cy=h*.31;
  c.save();c.globalAlpha=alpha;
  const width=Math.min(w*.87,470),x=(w-width)/2;
  c.fillStyle='#100e1de8';c.fillRect(x,cy-34,width,86);
  c.fillStyle=boss.color;c.fillRect(x,cy-34,3,86);
  c.strokeStyle=boss.color+'70';c.strokeRect(x,cy-34,width,86);
  c.textAlign='center';c.fillStyle='#f3b4b3';c.font='8px monospace';c.fillText('WARNING  /  CAPITAL CLASS CONTACT',w/2,cy-14);
  c.fillStyle='#fff0df';c.font=`${w<450?23:32}px Barlow, sans-serif`;c.fillText(boss.name.toUpperCase(),w/2,cy+16);
  c.fillStyle='#a9b6ca';c.font='8px monospace';c.fillText('ALL BATTERIES · ENGAGE PRIORITY TARGET',w/2,cy+36);
  c.restore();
 }
}
