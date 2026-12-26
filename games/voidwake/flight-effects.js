import {paintSprite} from './art.js';
const TAU=Math.PI*2;
export function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
export function machine(c,key,p,size,angle,t,{working=false,health=100}={}){
 c.save();c.translate(p.x,p.y);c.rotate(angle);
 if(!working){const length=size*(.5+.12*Math.sin(t*19));const g=c.createLinearGradient(-size*.2,0,-size*.2-length,0);g.addColorStop(0,'#ddffffd0');g.addColorStop(.3,'#55daf980');g.addColorStop(1,'#48bbff00');c.fillStyle=g;c.beginPath();c.ellipse(-size*.2-length/2,0,length/2,size*.075,0,0,TAU);c.fill();}
 paintSprite(c,key,0,0,size);c.restore();
 if(health<99){c.save();c.fillStyle='#101b2ed9';c.fillRect(p.x-size*.28,p.y+size*.42,size*.56,3);c.fillStyle=health>35?'#9bf4d6':'#ff9e76';c.fillRect(p.x-size*.28,p.y+size*.42,size*.56*health/100,3);c.restore();}
}
export function workBeam(c,p,target,t,kind){
 const scan=kind==='salvage',color=scan?'#7ee7fc':'#ffda8c';c.save();c.globalCompositeOperation='screen';
 if(scan){const g=c.createLinearGradient(p.x,p.y,target.x,target.y);g.addColorStop(0,color+'66');g.addColorStop(1,color+'00');c.fillStyle=g;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(target.x-19,target.y+18);c.lineTo(target.x+19,target.y+18);c.closePath();c.fill();c.strokeStyle=color+'88';c.lineWidth=1;c.beginPath();c.ellipse(target.x,target.y,16+Math.sin(t*3)*3,8,0,0,TAU);c.stroke();}
 else{c.lineWidth=1.2;c.strokeStyle=color+'bb';c.beginPath();c.moveTo(p.x+9,p.y+4);c.lineTo(target.x,target.y);c.stroke();glow(c,target.x,target.y,13,color+'99');for(let i=0;i<6;i++){const q=(t*2+i/6)%1,a=i*2.399;c.globalAlpha=1-q;c.fillStyle='#fff1bc';c.fillRect(target.x+Math.cos(a)*q*22,target.y+Math.sin(a)*q*19,2,2);}}
 c.restore();
}
export function scanProbe(c,from,to,q,t,size,deep=false){
 const travel=q<.25?q*4:q>.75?(1-q)*4:1;
 const p={x:from.x+(to.x-from.x)*travel,y:from.y+(to.y-from.y)*travel-Math.sin(travel*Math.PI)*28};
 machine(c,deep?'probe:deep':'probe:survey',p,size,q>.75?Math.PI:Math.atan2(to.y-from.y,to.x-from.x),t,{working:q>=.25&&q<=.75});
 if(q>=.25&&q<=.75){c.save();c.strokeStyle=deep?'#d3a5ff':'#8fedf8';for(let i=0;i<3;i++){const phase=(q*5+i/3)%1;c.globalAlpha=(1-phase)*.6;c.lineWidth=1.5;c.beginPath();c.ellipse(to.x,to.y,18+phase*80,9+phase*40,0,0,TAU);c.stroke();}c.restore();workBeam(c,p,{x:to.x+14,y:to.y+17},t,'salvage');}
}
export function emergency(c,h,p,r,t,closed=false){
 c.save();const fire=h.kind==='fire',growth=h.kind==='growth',breach=h.kind==='breach';
 glow(c,p.x,p.y,r*1.8,fire?'#fb6b3048':breach?'#66ccff38':'#8fe55238');
 c.translate(p.x,p.y);
 if(fire){
  // Scorched deck, layered flame tongues, rising smoke and drifting embers.
  c.fillStyle='#17131fbb';c.beginPath();c.ellipse(0,4,r*.95,r*.48,0,0,TAU);c.fill();
  for(let i=0;i<6;i++){const phase=(t*.7+i*.19)%1;c.globalAlpha=(1-phase)*.34;c.fillStyle='#66758a';c.beginPath();c.ellipse(Math.sin(i*2.1+phase)*r*.5,-r*.3-phase*r*2.4,r*(.2+phase*.5),r*(.22+phase*.6),-.4,0,TAU);c.fill();}
  c.globalAlpha=1;for(let i=0;i<7;i++){const x=(i-3)*r*.22,y=5+Math.sin(i*3)*4,height=r*(.55+.7*(.5+.5*Math.sin(t*7+i*2.2))),lean=Math.sin(t*5+i)*r*.15;const g=c.createLinearGradient(x,y,x,y-height);g.addColorStop(0,'#ffe6a4');g.addColorStop(.32,'#ffc044');g.addColorStop(.7,'#f9642a');g.addColorStop(1,'#ef371100');c.fillStyle=g;c.beginPath();c.moveTo(x-r*.14,y);c.bezierCurveTo(x-r*.3,y-height*.4,x+lean,y-height*.55,x+lean,y-height);c.bezierCurveTo(x+r*.3,y-height*.4,x+r*.3,y,x-r*.14,y);c.fill();}
  for(let i=0;i<10;i++){const q=(t*.8+i*.173)%1;c.globalAlpha=1-q;c.fillStyle='#ffcd74';c.fillRect(Math.sin(i*17+q)*r*.8,-q*r*2.1,1.5,2.5);}
 }else if(breach){
  c.fillStyle='#010712';c.strokeStyle='#afc5d4';c.lineWidth=2;c.beginPath();for(let i=0;i<12;i++){const a=i*TAU/12,k=i%2?.5:1;const x=Math.cos(a)*r*k,y=Math.sin(a)*r*.45*k;if(i)c.lineTo(x,y);else c.moveTo(x,y);}c.closePath();c.fill();c.stroke();
  for(let i=0;i<10;i++){const q=(t*.9+i*.1)%1;c.globalAlpha=(1-q)*.6;c.strokeStyle=i%3?'#8bddff':'#e2f8ff';c.lineWidth=i%3?1:2.5;c.beginPath();c.moveTo(-4-q*r*2.5,Math.sin(i*3)*r*.22-q*r*.8);c.lineTo(-16-q*r*3.4,Math.sin(i*3)*r*.4-q*r*1.1);c.stroke();}
  c.globalAlpha=.7;for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.fillStyle='#d1e9ef';c.fillRect(-q*r*3,-q*r+Math.sin(i*4)*12,2,2);}
 }else{
  paintSprite(c,growth?'hazard:growth':'hazard:boarding',0,0,r*(growth?2.8:2.1),Math.sin(t*(growth?.4:1.4))*.12);
  if(growth){c.globalCompositeOperation='screen';glow(c,0,0,r*.65,'#a8ff6655');for(let i=0;i<5;i++){const q=(t*.25+i/5)%1;c.globalAlpha=(1-q)*.65;c.fillStyle='#caff8d';c.beginPath();c.arc(Math.sin(i*7)*r*.7,-q*r*1.7,1+q*2,0,TAU);c.fill();}}
  else for(let i=0;i<2;i++)paintSprite(c,'hazard:boarding',Math.cos(t+i*3)*r*.85,Math.sin(t*.7+i*3)*r*.55,r*.75,t*.3+i);
 }
 c.globalAlpha=1;if(closed){c.strokeStyle='#f8cf7e';c.lineWidth=3;c.beginPath();c.moveTo(-r,r*.65);c.lineTo(r,r*.65);c.stroke();}
 c.restore();
}
export function enemyField(c,e,x,y,r,t){
 c.save();const colors={raider:'#ff9c65',swarm:'#d3a1ff',leech:'#b9ee78',wraith:'#9ca4ff',sentinel:'#8bdcfc',titan:'#ff8a57'},color=colors[e.kind];
 if(e.shield>0){c.strokeStyle=color+'66';c.lineWidth=1.4;c.fillStyle=color+'08';c.beginPath();c.ellipse(x,y,r*1.2,r*.85,Math.sin(t*.2)*.12,0,TAU);c.fill();c.stroke();c.strokeStyle=color+'aa';c.beginPath();c.ellipse(x,y,r*1.24,r*.89,0,t*.25,t*.25+1.1);c.stroke();}
 if(e.phase==='combat'&&!e.fleeing){const charge=1-Math.min(1,e.enemyClock/5);glow(c,x-r*.55,y,r*(.10+charge*.22),color+(Math.round(50+charge*100).toString(16)));}
 if(e.disruption>1){c.strokeStyle='#b6e7ff';c.lineWidth=1;for(let i=0;i<3;i++){const a=t*3+i*2;c.beginPath();c.moveTo(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3);c.lineTo(x+Math.cos(a+.25)*r*.5,y+Math.sin(a+.25)*r*.4);c.lineTo(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.5);c.stroke();}}
 if(e.hp<e.maxHp*.6){for(let i=0;i<4;i++){const q=(t*.5+i*.25)%1;c.globalAlpha=(1-q)*.45;c.fillStyle=i%2?'#596274':'#ffc173';c.beginPath();c.arc(x+r*.4+q*r*.5,y-r*.15-q*r*.8,3+q*9,0,TAU);c.fill();}}
 c.restore();
}
