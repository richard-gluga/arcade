import {drawUnit} from './art.js';
import {artwork,cover} from './art-assets.js';
import {FACTIONS,nameOf} from './data.js';
import {combatFrame} from './combat.js';
const TAU=Math.PI*2,colors=['#80ffe0','#ffb274'];
const clamp=v=>Math.max(0,Math.min(1,v)),random=(i,k=0)=>{const n=Math.sin(i*127.1+k*311.7)*43758.5453;return n-Math.floor(n);};
function glow(c,x,y,r,color,alpha=1){if(r<=0)return;c.save();c.globalAlpha*=alpha;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();}
function line(c,points,color,width=2){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
function ring(c,x,y,r,color,width=2,flatten=1){c.beginPath();c.ellipse(x,y,r,r*flatten,0,0,TAU);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function diamond(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.55,y);c.lineTo(x,y+r);c.lineTo(x-r*.55,y);c.closePath();c.fill();}
function rune(c,x,y,r,angle,color){c.save();c.translate(x,y);c.rotate(angle);ring(c,0,0,r,color,2);ring(c,0,0,r*.76,color,1);for(let i=0;i<6;i++){const a=i*TAU/6;line(c,[[Math.cos(a)*r*.45,Math.sin(a)*r*.45],[Math.cos(a+TAU/3)*r*.45,Math.sin(a+TAU/3)*r*.45]],color,1.5);diamond(c,Math.cos(a)*r,Math.sin(a)*r,4,color);}c.restore();}
function charge(c,s,elapsed,reduced){
 if(!s.started||s.flight>0||s.hit>=0)return;
 const dir=s.side?-1:1,x=s.side?682:318,y=266,{color,magic}=s.weapon,q=s.charge;
 glow(c,x,y,25+q*65,color,.16+q*.18);
 c.save();c.globalAlpha=.3+q*.6;
 if(magic)rune(c,x,y,24+q*26,reduced?0:elapsed*.001,color);
 else{ring(c,x,y,28+q*15,color,2);for(const sign of [-1,1])line(c,[[x+sign*45,y-22],[x+sign*45,y+22]],color,2);}
 if(!reduced)for(let i=0;i<10;i++){const a=i*TAU/10+elapsed*.001,r=24+(1-q)*70;diamond(c,x+Math.cos(a)*r,y+Math.sin(a)*r,2+q*2,color);}
 line(c,[[x,y],[x+dir*q*22,y]],'#fff6d9',3);c.restore();
}
function projectile(c,s,elapsed,reduced){
 if(!s.started||s.flight<=0||s.hit>=0)return;
 const {kind,color,core,magic,heavy}=s.weapon,dir=s.side?-1:1,sx=s.side?682:318,tx=s.side?242:758,y=266,p=s.flight;
 c.save();c.globalCompositeOperation='lighter';
 if(reduced){c.globalAlpha=.32;line(c,[[sx,y],[tx,y]],color,4);glow(c,tx,y,35,color,.2);c.restore();return;}
 glow(c,sx,y,45*(1-p),color,.5);
 if(kind==='beam'||kind==='lightning'){
  const length=clamp(p*3),end=sx+(tx-sx)*length,points=[[sx,y]];
  for(let i=1;i<15;i++)points.push([sx+(end-sx)*i/15,y+(kind==='lightning'?(random(i,Math.floor(elapsed/65))-.5)*52:Math.sin(i*.8+elapsed*.015)*3)]);
  points.push([end,y]);line(c,points,color,heavy?19:12);line(c,points,core,3);glow(c,end,y,65,color,.35);
  if(magic)rune(c,sx,y,35,elapsed*.002,color);
 }else if(kind==='flame'){
  for(let i=0;i<23;i++){const q=clamp(p*1.7-i*.032),x=sx+(tx-sx)*q,spread=10+q*28,yy=y+Math.sin(i*2.3+elapsed*.008)*spread;glow(c,x,yy,18+q*22,i%3?'#ff9d43':'#ffe8a6',.22*(1-i/30));}
 }else if(kind==='surge'){
  const x=sx+(tx-sx)*p;glow(c,x,y,60,color,.25);rune(c,x,y,28+p*30,elapsed*.003,color);line(c,[[sx,y+38],[x,y+38]],color,2);
  for(let i=0;i<6;i++)diamond(c,x-dir*i*15,y+Math.sin(i+elapsed*.01)*20,7-i*.7,core);
 }else{
  const count=kind==='burst'?4:kind==='missile'?3:1;
  for(let i=0;i<count;i++){
   const q=clamp(p*(1+(count-1)*.16)-i*.16),arc=kind==='orb'?Math.sin(q*Math.PI)*125:kind==='missile'?Math.sin(q*Math.PI)*(50+i*28):0;
   const x=sx+(tx-sx)*q,yy=y-arc+(kind==='burst'?(i-1.5)*9:kind==='torpedo'?40:0);
   const tail=kind==='burst'?55:35;
   line(c,[[x-dir*tail,yy+arc*.12],[x,yy]],color,kind==='shell'?7:4);
   glow(c,x,yy,kind==='orb'?38:20,color,.5);
   if(kind==='orb'&&magic)rune(c,x,yy,17,elapsed*.005,core);
   else{c.save();c.translate(x,yy);c.rotate(kind==='missile'?dir*(q-.5)*.7:0);diamond(c,0,0,kind==='orb'?13:8,core);c.restore();}
   if(kind==='torpedo')for(let j=1;j<5;j++)ring(c,x-dir*j*18,yy,3+j,color,1);
  }
 }
 c.restore();
}
function impact(c,s,reduced){
 if(s.hit<0||s.hit>900)return;
 const {color,core,heavy,magic}=s.weapon,x=s.side?242:758,y=270,p=clamp(s.hit/650),burst=1-clamp(s.hit/260);
 c.save();
 glow(c,x,y,55+p*100,color,(1-p)*.35);
 if(reduced){ring(c,x,y,44,color,2);c.restore();return;}
 c.globalCompositeOperation='lighter';
 // One warm bloom per hit, never a full-screen flash or strobe.
 glow(c,x,y,65+(heavy?55:25)*burst,core,burst*.5);
 c.globalAlpha=1-p;ring(c,x,y,18+p*(heavy?135:100),color,5*(1-p)+1,.78);
 ring(c,x,367,35+p*145,color,2,.22);
 for(let i=0;i<(heavy?28:20);i++){
  const a=random(i,7)*TAU,r=(25+random(i,8)*130)*Math.sqrt(p),xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r*.7+p*p*45;
  if(magic)diamond(c,xx,yy,(1-p)*6+1,i%3?color:core);
  else line(c,[[xx,yy],[xx+Math.cos(a)*(7+burst*15),yy+Math.sin(a)*10]],i%3?color:core,1+burst*2);
 }
 if(magic)rune(c,x,y,42+p*22,-p*2,color);
 c.restore();
}
function destruction(c,u,status,x,reduced){
 if(status.hit<160||!status.destroyed)return;
 const p=clamp((status.hit-160)/720),color=colors[u.team];c.save();
 if(!reduced)for(let i=0;i<18;i++){
  const dx=(random(i,4)-.5)*240,yy=300-p*(60+random(i,9)*180),xx=x+dx*p;
  c.globalAlpha=(1-p)*.8;
  if(u.team){const y=260+(random(i,3)-.5)*130+p*p*130;line(c,[[xx,y],[xx+8,y-5]],'#ffc789',3);glow(c,x+dx*.4,290-p*70,30+p*30,'#596575',.08);}
  else diamond(c,xx,yy,3+random(i,1)*6,color);
 }
 c.restore();
}
function hud(c,sequence,f,scale){
 for(let side=0;side<2;side++){
  const u=side?sequence.b:sequence.a,status=f.units[side],color=colors[u.team],x=side?758:242,bx=side?552:32,bw=416;
  c.textAlign=side?'right':'left';c.fillStyle='#f2eedc';c.font=`700 ${22*scale}px DM,sans-serif`;c.fillText(nameOf(u),side?968:32,42,420);
  c.fillStyle=color;c.font=`600 ${12*scale}px DM,sans-serif`;c.fillText(FACTIONS[u.team].short.toUpperCase(),side?968:32,65);
  c.fillStyle='#06141bea';c.fillRect(bx,428,bw,64);c.fillStyle=color+'28';c.fillRect(bx,428,bw,2);
  c.fillStyle='#263c43';c.fillRect(bx+15,467,bw-30,9);
  c.fillStyle='#f7d58e77';c.fillRect(bx+15,467,(bw-30)*status.before/100,9);
  c.fillStyle=status.hp<30?'#ff906c':color;c.fillRect(bx+15,467,(bw-30)*status.hp/100,9);
  c.fillStyle=status.destroyed?'#ffd49b':'#e8efdf';c.font=`700 ${16*scale}px DM,sans-serif`;c.textAlign='left';c.fillText(status.destroyed?'DESTROYED':side?'DEFENDER':'ATTACKER',bx+15,453);
  c.textAlign='right';c.fillText(`${status.hp} / 100`,bx+bw-15,453);
  if(status.hit>=0&&status.hit<1050&&status.damage){
   const p=clamp(status.hit/280),fade=1-clamp((status.hit-700)/350),rise=sequence.reduced?0:Math.sin(p*Math.PI)*12;
   c.save();c.globalAlpha=fade;c.textAlign='center';c.font=`800 ${(49+(sequence.reduced?0:(1-p)*17))*scale}px DM,sans-serif`;c.lineWidth=7;c.strokeStyle='#10252b';c.strokeText(`−${status.damage}`,x,178-rise);c.fillStyle='#fff2cb';c.fillText(`−${status.damage}`,x,178-rise);c.restore();
  }
 }
 c.textAlign='center';c.fillStyle='#d1caa9';c.font='600 13px DM,sans-serif';c.fillText('VS',500,51);
 c.fillStyle='#a8c2b565';c.fillRect(32,508,936,2);c.fillStyle='#e3d5a6';c.fillRect(32,508,936*f.progress,2);
}
export function drawCombat(c,sequence){
 const f=combatFrame(sequence),reduced=sequence.reduced,w=c.canvas.width,h=c.canvas.height,display=c.canvas.getBoundingClientRect().width||w,scale=Math.min(1.65,Math.max(1,600/display));
 c.save();c.setTransform(w/1000,0,0,h/520,0,0);c.clearRect(0,0,1000,520);c.fillStyle='#102732';c.fillRect(0,0,1000,520);
 c.save();
 const hit=f.active.hit,shock=!reduced&&hit>=0&&hit<180?(1-hit/180)*(f.active.weapon.heavy?7:4):0,zoom=reduced?1:1.018+Math.sin(clamp(f.elapsed/sequence.duration)*Math.PI)*.015;
 c.translate(500+Math.sin(hit*.07)*shock,260+Math.cos(hit*.09)*shock*.5);c.scale(zoom,zoom);c.translate(-500,-260);
 cover(c,artwork.arena,0,0,1000,520);
 const shade=c.createLinearGradient(0,0,0,520);shade.addColorStop(0,'#05141bf5');shade.addColorStop(.3,'#0b203138');shade.addColorStop(.65,'#0b203100');shade.addColorStop(1,'#03111cf2');c.fillStyle=shade;c.fillRect(0,0,1000,520);
 if(!reduced)for(let i=0;i<15;i++){const x=(random(i,3)*1000+f.elapsed*.012)%1000,y=95+random(i,2)*300;glow(c,x,y,2.5,i%2?'#a5e7d2':'#eace9a',.35);}
 for(let side=0;side<2;side++){
  const u=side?sequence.b:sequence.a,status=f.units[side],x=side?758:242,own=f.strikes.find(s=>s.side===side),dir=side?-1:1;
  const wind=own?.started&&own.hit<0?Math.sin(own.charge*Math.PI/2):0,kick=own?.flight>0&&own.hit<0?Math.sin(own.flight*Math.PI)*13:0;
  const recoil=!reduced&&status.hit>=0&&status.hit<420?Math.sin(clamp(status.hit/420)*Math.PI)*20:0;
  const lunge=reduced?0:dir*(own?.weapon.kind==='surge'?wind*38:wind*7)-dir*kick-dir*recoil;
  glow(c,x,346,135,colors[u.team],.1);c.save();c.translate(x+lunge,286+(reduced?0:status.vanish*24));c.rotate(reduced?0:-dir*recoil*.003);
  // Freeze the illustration briefly on impact, while sparks and damage remain readable.
  const time=reduced?0:(hit>=0&&hit<100?f.active.impact:f.elapsed)/1000;
  drawUnit(c,u.type,u.team,0,0,340,time,{flip:!!side,opacity:1-status.vanish,kind:u.kind});c.restore();
  destruction(c,u,status,x,reduced);
 }
 for(const s of f.strikes){charge(c,s,f.elapsed,reduced);projectile(c,s,f.elapsed,reduced);impact(c,s,reduced);}
 c.restore();hud(c,sequence,f,scale);c.restore();return f;
}
