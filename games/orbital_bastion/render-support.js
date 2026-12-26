import {art,metal,cut,light} from './render-art.js';
const TAU=Math.PI*2;
export function supportSprite(type){return art.get('support:'+type,80,c=>{
 const color=type==='wing'?'#92f3da':type==='repair'?'#ffc98b':'#9bc6ff';
 if(type==='wing'){
  metal(c,[[-19,15],[-24,3],[-7,-9],[0,-26],[7,-9],[24,3],[19,15],[7,7],[0,19],[-7,7]],{top:'#d2e6e5',mid:'#4d7e88',bottom:'#172f40',depth:3});
  c.fillStyle='#071e32';c.beginPath();c.moveTo(0,-17);c.lineTo(5,-5);c.lineTo(0,3);c.lineTo(-5,-5);c.closePath();c.fill();light(c,-17,3,5,3,color);light(c,12,3,5,3,color);light(c,-2,-11,4,8,color);
 }else if(type==='repair'){
  metal(c,cut(-12,-16,24,32,5),{top:'#e5d2ae',mid:'#8d714c',bottom:'#283544',depth:3});
  c.strokeStyle='#d3b48a';c.lineWidth=3;for(const s of [-1,1]){c.beginPath();c.moveTo(s*10,-4);c.lineTo(s*21,3);c.lineTo(s*18,13);c.stroke();}
  c.fillStyle=color;c.fillRect(-2,-9,4,15);c.fillRect(-7,-4,14,4);light(c,-8,12,4,3,'#cffff0');light(c,4,12,4,3,'#cffff0');
 }else{
  for(let i=0;i<3;i++){c.save();c.rotate(i/3*TAU);metal(c,cut(-6,-27,12,22,4),{top:'#c7dff0',mid:'#4971a1',bottom:'#172a4a',depth:2});light(c,-2,-24,4,13,color);c.restore();}
  c.fillStyle='#11283f';c.beginPath();c.arc(0,0,11,0,TAU);c.fill();c.strokeStyle=color;c.lineWidth=2;c.stroke();light(c,-3,-5,6,10,'#e1ffff');
 }
});}
export function drawSupport(renderer,battle,time){const c=renderer.ctx,s=battle.support;if(!s)return;
 for(const f of s.fighters){c.save();c.translate(f.x,f.y);c.rotate(f.angle+Math.PI/2);renderer.glow(0,16,14,'#76f4dc',.4,1.7);renderer.stamp(supportSprite('wing'),0,0,.72);c.restore();c.fillStyle='#0a1725';c.fillRect(f.x-15,f.y+23,30,3);c.fillStyle='#8df0c7';c.fillRect(f.x-15,f.y+23,30*f.hp/f.maxHp,2);}
 if(s.crew)for(const bot of s.crew.bots){c.save();c.translate(bot.x,bot.y);c.rotate(bot.angle+Math.PI/2);renderer.glow(0,13,13,'#ffc98b',.25,1.4);renderer.stamp(supportSprite('repair'),0,0,.65);c.restore();
  const [x,y]=(bot.target||'0,0').split(',').map(Number),p=battle.position({x,y});if(Math.hypot(bot.x-p.x,bot.y-p.y)<45){c.save();c.strokeStyle='#ffe1a4';c.lineWidth=1;c.setLineDash([3,3]);c.beginPath();c.moveTo(bot.x,bot.y);c.lineTo(p.x,p.y);c.stroke();renderer.glow(p.x,p.y,18,'#ffca8f',.24);c.restore();}}
 if(s.shield){const field=s.shield,radius=Math.max(110,...battle.run.modules.map(m=>Math.hypot(m.x,m.y)*54+48));c.save();c.strokeStyle='#abd8ff';c.lineWidth=2;c.globalAlpha=.55;for(let i=0;i<3;i++){c.beginPath();c.arc(360,656,radius+i*5,0,TAU);c.stroke();c.globalAlpha*=.5;}
  c.globalAlpha=.7;c.setLineDash([12,8]);c.lineWidth=3;c.beginPath();c.arc(360,656,radius-6,-Math.PI/2,-Math.PI/2+TAU*field.capacity/field.maxCapacity);c.stroke();c.setLineDash([]);c.restore();
  c.save();c.translate(field.x,field.y);c.rotate(renderer.graphics.motion?time*.5:0);renderer.glow(0,0,31,'#83bfff',.4);renderer.stamp(supportSprite('shield'),0,0,.75);c.restore();c.textAlign='center';c.font='7px monospace';c.fillStyle='#c6e7ff';c.fillText('BULWARK '+Math.ceil(field.time)+'s · '+Math.ceil(field.capacity),field.x,field.y-31);
 }
}
