// Thermal visuals read combat state only. No random draws, timers or heat writes.
export function drawThermal(renderer,module,battle,time){
 const s=battle?.thermal.states.get(module.x+','+module.y);if(!s)return;
 const original=battle.thermal.blueprints.get(module.x+','+module.y),view=s.destroyed&&original?{...module,type:original.type}:module;
 const c=renderer.ctx,{x,y}=battle.position(view),t=renderer.graphics.motion?time:0;
 c.save();c.translate(x,y);c.scale(view.type==='dawnstar'?2.7:['starfall','riftsun'].includes(view.type)?2:['helix','tempest','hiveforge'].includes(view.type)?1.5:1,view.type==='dawnstar'?2.7:['starfall','riftsun'].includes(view.type)?2:['helix','tempest','hiveforge'].includes(view.type)?1.5:1);
 if(s.destroyed){c.fillStyle='#120e10';c.beginPath();c.ellipse(0,0,17,13,.3,0,Math.PI*2);c.fill();c.strokeStyle='#ab5d3d';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-12+i*5,8);c.lineTo(-8+i*4,-9+(i%2)*7);c.stroke();}c.restore();return;}
 if(s.heat>5){c.fillStyle='#07121d';c.fillRect(-18,25,36,3);c.fillStyle=s.heat>=60?'#ff704a':'#efbd76';c.fillRect(-18,25,36*s.heat/100,2);}
 if(s.heat>45)for(let i=0;i<4;i++){
  const phase=(t*.45+i*.27)%1,dx=Math.sin(i*2.3+t)*5,dy=-12-phase*32;
  renderer.glow(dx,dy,8+phase*15,'#8c8b93',(s.heat-45)/80*(1-phase)*.8,1.15);
 }
 if(s.burning){
  renderer.glow(0,-6,32,'#ff571e',.38);
  for(let i=0;i<5;i++){
   const x=-13+i*6,height=20+8*Math.sin(t*11+i*1.7),bend=Math.sin(t*8+i)*5;
   c.fillStyle=i%2?'#ffb43bd9':'#ff4a1ad9';c.beginPath();c.moveTo(x-5,9);c.quadraticCurveTo(x-8,-3,x+bend,-height);c.quadraticCurveTo(x+9,-4,x+4,9);c.fill();
   c.fillStyle='#fff2b9';c.beginPath();c.moveTo(x-2,7);c.quadraticCurveTo(x-3,-3,x+bend*.3,-height*.4);c.lineTo(x+2,7);c.fill();
  }
 }
 c.restore();
}

export function drawCoolant(renderer,f,time){
 const c=renderer.ctx,t=renderer.graphics.motion?time:0,a=f.life/f.maxLife,dx=f.tx-f.x,dy=f.ty-f.y;
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a*.45;c.strokeStyle='#9defff';c.lineWidth=2;c.beginPath();c.moveTo(f.x,f.y);c.quadraticCurveTo(f.x+dx*.55+5,f.y+dy*.55-6,f.tx,f.ty);c.stroke();
 for(let i=0;i<9;i++){const p=(t*2.5+i/9)%1,spread=Math.sin(i*2.7+t*4)*7*p;c.globalAlpha=a*(1-p)*.8;c.fillStyle=i%2?'#e1ffff':'#6ad9f5';c.beginPath();c.arc(f.x+dx*p+spread,f.y+dy*p-spread,1+p*2.5,0,Math.PI*2);c.fill();}
 renderer.glow(f.tx,f.ty,25,'#a7f4ff',a*.17);c.restore();
}
