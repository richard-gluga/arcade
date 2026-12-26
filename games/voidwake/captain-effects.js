import {captainOf} from './captains.js';
const TAU=Math.PI*2;
// Small hull markings distinguish the starting ships even after later upgrades.
export function paintCaptainHull(c,s){
 const spec=captainOf(s);if(!spec)return;
 c.save();c.strokeStyle=spec.color;c.fillStyle=spec.color;c.lineWidth=4;c.globalAlpha=.8;
 for(const y of [74,396]){c.beginPath();c.moveTo(345,y);c.lineTo(385,y);c.lineTo(400,y+(y<200?9:-9));c.stroke();}
 c.font='11px ui-monospace,monospace';c.textAlign='center';c.fillText(spec.ship.toUpperCase(),488,405);c.restore();
}
export function paintCaptainPower(c,s,g,time,reduced){
 const spec=captainOf(s);if(!spec||s.captain.active<=0)return;
 const {player,object,scale,rooms}=g,age=8-s.captain.active,t=reduced?0:time;
 c.save();c.strokeStyle=spec.color;c.fillStyle=spec.color;c.shadowColor=spec.color;c.shadowBlur=reduced?0:15;
 if(spec.id==='voss'&&s.encounter&&s.fired>.1&&!s.encounter.fleeing){
  const flash=reduced?.5:.35+.35*Math.sin(t*16)**8;c.globalAlpha=flash;c.lineWidth=2;
  for(const offset of [-9,0,9]){c.beginPath();c.moveTo(rooms.weapons.x,rooms.weapons.y+offset);c.lineTo(object.x,object.y+offset*.4);c.stroke();}
 }else if(spec.id==='vale'){
  c.globalAlpha=.5;c.lineWidth=2;for(let i=0;i<3;i++){const shift=reduced?i*8:(t*35+i*25)%80;c.beginPath();c.ellipse(player.x-shift,player.y,Math.max(60,350*scale)+shift*.3,Math.max(35,190*scale),0,0,TAU);c.stroke();}
 }else if(spec.id==='kade'){
  for(const [i,p]of Object.values(rooms).entries()){const phase=reduced?.5:(t*.8+i*.17)%1;c.globalAlpha=.65*(1-phase*.6);c.lineWidth=1.5;c.beginPath();c.arc(p.x,p.y,7+phase*19,0,TAU);c.stroke();c.fillRect(p.x-5,p.y-1,10,2);c.fillRect(p.x-1,p.y-5,2,10);}
 }
 if(age<1.4&&!reduced){c.globalAlpha=(1-age/1.4)*.4;c.beginPath();c.arc(player.x,player.y,20+age*120,0,TAU);c.stroke();}
 c.restore();
}
