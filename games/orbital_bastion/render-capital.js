import {footprintSize,footprintCenter,mountAt,placementIssue} from './orbital-footprints.js';
import {position,CELL,WEAPONS} from './core.js';
const TAU=Math.PI*2;
export function drawPlacement(r,run,selected,hover,tool,expand){
 if(expand)return;const cell=hover||selected;if(!cell)return;
 const existing=mountAt(run,cell.x,cell.y),m=existing?.type?existing:{...cell,type:tool},n=footprintSize(m.type);if(n===1)return;
 const issue=existing?.type?null:placementIssue(run,tool,cell.x,cell.y),p=position(footprintCenter(m)),c=r.ctx,size=n*CELL-4,color=issue?'#ff8a80':'#9affdd';
 c.save();c.strokeStyle=color;c.fillStyle=color+'13';c.lineWidth=2;c.setLineDash([9,5]);c.fillRect(p.x-size/2,p.y-size/2,size,size);c.strokeRect(p.x-size/2,p.y-size/2,size,size);c.setLineDash([]);
 if(!existing?.type){for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=position({x:m.x+x,y:m.y+y});c.fillStyle=run.modules.some(t=>t.x===m.x+x&&t.y===m.y+y)?color+'44':'#ff6b5b66';c.fillRect(q.x-3,q.y-3,6,6);}}
 c.font='bold 10px monospace';c.textAlign='center';c.fillStyle='#071521e8';c.fillRect(p.x-size/2,p.y-size/2-21,size,18);c.fillStyle=color;c.fillText(`${n}×${n} · ${existing?.type?'INSTALLED':issue?'SPACE REQUIRED':'READY TO MOUNT'}`,p.x,p.y-size/2-8);c.restore();
}
export function capitalMotion(r,m,battle,t,cooldown){
 const c=r.ctx,w=WEAPONS[m.type],h=w.size*27-12,charge=battle?.capital.charges.get(m.x+','+m.y),power=charge?1-charge.remaining/charge.duration:Math.max(.15,1-cooldown/w.rate),time=r.graphics.motion?t:0;
 c.save();c.globalCompositeOperation='lighter';
 if(['riftsun','dawnstar','tempest'].includes(m.type)){
  for(let i=0;i<3;i++){c.strokeStyle=i===0?'#fff5dd':w.color;c.globalAlpha=.25+power*.4;c.lineWidth=i===0?1:2;c.beginPath();c.ellipse(0,0,h*(.4+i*.1),h*(.19+i*.08),time*(i%2?-.7:.5)+i,0,TAU);c.stroke();}
  r.glow(0,0,h*.6,w.color,.2+power*.22);
 }
 if(m.type==='hiveforge')for(const side of [-1,1]){c.fillStyle=w.color;c.globalAlpha=.5;for(let i=0;i<4;i++)c.fillRect(side*24-2,-h+((time*24+i*17)%(h*2)),4,5);}
 if(charge){c.globalAlpha=.6;for(let i=0;i<12;i++){const a=i*TAU/12+time,radius=h*(1.5-power*.9);r.glow(Math.cos(a)*radius,Math.sin(a)*radius,7,w.color,.5);}}
 c.restore();
}
export function capitalEffect(r,f,t){
 if(!['capitalBeam','riftCollapse','stellarNova'].includes(f.type))return false;
 const c=r.ctx,a=Math.max(0,Math.min(1,f.life/f.maxLife)),progress=1-a;c.save();c.globalCompositeOperation='lighter';
 if(f.type==='capitalBeam'){
  const dx=f.tx-f.x,dy=f.ty-f.y,length=Math.hypot(dx,dy),stellar=f.weapon==='dawnstar',width=stellar?76:f.weapon==='helix'?8:18;
  c.translate(f.x,f.y);c.rotate(Math.atan2(dy,dx));
  const g=c.createLinearGradient(0,-width,0,width);g.addColorStop(0,f.color+'00');g.addColorStop(.4,f.color+'70');g.addColorStop(.5,'#fffff6');g.addColorStop(.6,f.color+'70');g.addColorStop(1,f.color+'00');c.globalAlpha=a;c.fillStyle=g;c.fillRect(0,-width,length,width*2);
  c.strokeStyle='#fffdf2';c.lineWidth=stellar?10*a:2;c.beginPath();c.moveTo(0,0);c.lineTo(length,0);c.stroke();
  c.strokeStyle=f.color;c.lineWidth=stellar?2:1;for(const sign of [-1,1]){c.beginPath();for(let x=0;x<length;x+=8){const y=Math.sin(x*.05-t*18+sign)*width*.34*sign;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
  for(let x=40;x<length;x+=stellar?92:64){c.beginPath();c.ellipse(x,0,stellar?9:3,width*(.55+progress*.4),0,0,TAU);c.stroke();}
  r.glow(0,0,stellar?120:28,f.color,a*.7);r.glow(length,0,stellar?100:32,f.color,a*.65);
 }else{
  const radius=f.radius*(f.type==='riftCollapse'?.15+a:progress+.2);c.globalAlpha=a;c.strokeStyle=f.color;c.lineWidth=3*a;
  for(let i=0;i<3;i++){c.beginPath();c.ellipse(f.x,f.y,radius*(1+i*.13),radius*(.7+i*.1),t*.3+i*.5,0,TAU);c.stroke();}
  r.glow(f.x,f.y,Math.max(12,f.radius*(.4+progress*.4)),f.color,a*.45);
  for(let i=0;i<18;i++){const angle=i*TAU/18+t*.5;c.beginPath();c.moveTo(f.x+Math.cos(angle)*radius,f.y+Math.sin(angle)*radius);c.lineTo(f.x+Math.cos(angle)*radius*.82,f.y+Math.sin(angle)*radius*.82);c.stroke();}
 }
 c.restore();return true;
}
