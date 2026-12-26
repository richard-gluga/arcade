import {distance,key} from './data.js';
import {hazardTiles} from './warfare.js';
const TAU=Math.PI*2;
function line(c,points,color,width=2){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function ring(c,x,y,r,color,width=2){c.beginPath();c.ellipse(x,y,r,r*.52,0,0,TAU);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
export function installation(c,x,y,size,time=0){
 c.save();c.translate(x,y);c.scale(size/64,size/64);ring(c,0,13,25,'#80eaff77',2);c.fillStyle='#133c50';c.beginPath();c.moveTo(-18,15);c.lineTo(-12,2);c.lineTo(12,2);c.lineTo(18,15);c.lineTo(0,23);c.closePath();c.fill();c.strokeStyle='#8edbec';c.lineWidth=2;c.stroke();
 const g=c.createLinearGradient(-10,-26,10,16);g.addColorStop(0,'#d3ffff');g.addColorStop(.4,'#5addff');g.addColorStop(1,'#316a8e');c.fillStyle=g;c.beginPath();c.moveTo(0,-30);c.lineTo(10,-8);c.lineTo(7,13);c.lineTo(0,18);c.lineTo(-7,13);c.lineTo(-10,-8);c.closePath();c.fill();line(c,[[0,-26],[0,14]],'#e8ffff',1.5);ring(c,0,-4,19+Math.sin(time*2)*2,'#adf4ffa0',1);c.restore();
}
export function drawOperations(c,s,time,sight,abilityTiles=[],plan=null){
 if(!s.ops)return;const visible=p=>sight.has(key(p.x,p.y));
 for(const edit of s.ops.edits)if(visible(edit)&&edit.type==='fire'){
  c.save();c.translate(edit.x*64+32,edit.y*64+32);for(let i=0;i<5;i++){const x=(i-2)*10,y=8+Math.sin(time*4+i)*3,h=13+(i%3)*7+Math.sin(time*5+i)*4;c.fillStyle=i%2?'#ffb65aaa':'#ff653f99';c.beginPath();c.moveTo(x-8,y+10);c.quadraticCurveTo(x-10,y-h/2,x+4,y-h);c.quadraticCurveTo(x+1,y,x+9,y+8);c.closePath();c.fill();}c.restore();
 }
 for(const w of s.ops.wrecks)if(visible(w)){const x=w.x*64+32,y=w.y*64+38;c.fillStyle='#14252cd9';c.fillRect(x-21,y-6,42,18);for(let i=0;i<5;i++){c.save();c.translate(x+(i-2)*7,y-4-(i%2)*5);c.rotate(i*.9);c.fillStyle=i%2?'#cbac76':'#79999e';c.fillRect(-5,-3,10,6);c.restore();}c.fillStyle='#f7d895';c.font='bold 9px DM,sans-serif';c.textAlign='center';c.fillText(`◇ ${(w.amount/1000).toFixed(1)}k`,x,y+15);}
 for(const u of s.units)if(u.kind==='shield'&&visible(u)){
  c.save();c.globalAlpha=.28;c.strokeStyle='#8ee4ff';c.lineWidth=2;c.setLineDash([7,6]);c.beginPath();c.moveTo(u.x*64+32,(u.y-2)*64);c.lineTo((u.x+3)*64,u.y*64+32);c.lineTo(u.x*64+32,(u.y+3)*64);c.lineTo((u.x-2)*64,u.y*64+32);c.closePath();c.stroke();c.restore();
 }
 const core=s.units.find(u=>u.kind==='boss-core');if(core&&visible(core))for(const part of s.units.filter(u=>u.team===core.team&&['boss-gun','boss-shield'].includes(u.kind)&&visible(u))){line(c,[[core.x*64+32,core.y*64+32],[part.x*64+32,part.y*64+32]],part.kind==='boss-shield'?'#9be9ff80':'#ffa87060',3);}
 if(s.ops.mission==='convoy'){
  const x=(s.player?2:21)*64+32,y=11*64+32;ring(c,x,y,29,'#c5ffbb',3);ring(c,x,y,22,'#c5ffbb99',2);c.fillStyle='#dcffd1';c.font='bold 11px DM,sans-serif';c.textAlign='center';c.fillText('EXTRACT',x,y-32);
 }
 for(const p of hazardTiles(s))for(let y=p.y-1;y<=p.y+1;y++)for(let x=p.x-1;x<=p.x+1;x++)if(distance(p,{x,y})<=1){c.fillStyle='#d6b4ff28';c.fillRect(x*64,y*64,64,64);c.strokeStyle='#d7aaffbb';c.lineWidth=2;c.strokeRect(x*64+3,y*64+3,58,58);c.fillStyle='#e9c7ff';c.font='bold 18px DM,sans-serif';c.textAlign='center';c.fillText('ϟ',x*64+32,y*64+39);}
 for(const p of abilityTiles){const selected=p.x===plan?.x&&p.y===plan?.y;c.fillStyle=selected?'#ffe39a66':'#79edff40';c.fillRect(p.x*64+1,p.y*64+1,62,62);c.strokeStyle=selected?'#fff1b1':'#b9f8ff';c.lineWidth=selected?3:1.5;c.strokeRect(p.x*64+2,p.y*64+2,60,60);}
}
export function drawSkill(c,result,age,screen,reduced=false){
 if(age<0||age>1100)return;const p=screen(result.x,result.y),fade=1-age/1100;c.save();c.globalAlpha=fade;
 const t=Math.min(1,age/1100),radius=reduced?25:18+Math.sin(t*Math.PI)*23;
 if(result.ability==='chain'&&result.impacts?.length){const points=result.impacts.map(h=>screen(h.x,h.y));for(let i=0;i<points.length;i++){const end=points[i],start=points[i-1]||(result.origin?screen(result.origin.x,result.origin.y):{x:end.x-40,y:end.y-50}),path=[[start.x,start.y]];for(let j=1;j<8;j++)path.push([start.x+(end.x-start.x)*j/8,start.y+(end.y-start.y)*j/8+(reduced?0:Math.sin(j*2.6+Math.floor(age/100))*8)]);path.push([end.x,end.y]);line(c,path,'#bfb3ff',5);line(c,path,'#f4f0ff',1.5);ring(c,end.x,end.y,16+t*9,'#e5daff',2);}}
 else if(result.ability==='freeze'){
  for(let i=0;i<6;i++){const a=i*TAU/6-Math.PI/2,dx=Math.cos(a),dy=Math.sin(a);line(c,[[p.x,p.y],[p.x+dx*radius,p.y+dy*radius]],'#c8f8ff',2);for(const side of [-1,1])line(c,[[p.x+dx*radius*.55,p.y+dy*radius*.55],[p.x+dx*radius*.65-dy*side*8,p.y+dy*radius*.65+dx*side*8]],'#9adcf6',1.5);}ring(c,p.x,p.y+8,radius,'#8de9f777',2);
 }else if(result.ability==='rift'){
  const q=result.origin?screen(result.origin.x,result.origin.y):p;for(const point of [q,p]){ring(c,point.x,point.y,radius,'#d9b9ff',3);ring(c,point.x,point.y-9,radius*.75,'#a6f5ec',2);}
  if(!reduced)for(let i=0;i<7;i++){const a=(t+i/7)%1,x=q.x+(p.x-q.x)*a,y=q.y+(p.y-q.y)*a-Math.sin(a*Math.PI)*30;c.fillStyle='#e7d1ff';c.fillRect(x-2,y-2,4,4);}
 }else if(['shield','overclock'].includes(result.ability)){
  const color=result.ability==='shield'?'#a4edff':'#ffd096';for(let j=0;j<2;j++){const r=radius+j*9,pts=[];for(let i=0;i<=6;i++){const a=i*TAU/6+(reduced?0:t*.8);pts.push([p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*.7]);}line(c,pts,color,j?1:3);}
 }else{
  c.strokeStyle=result.ability==='demolish'?'#ffad69':'#c9e9b0';c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,reduced?22:14+t*40,0,TAU);c.stroke();
  if(!reduced)for(let i=0;i<8;i++){const a=i*TAU/8,r=10+t*37;c.fillStyle=result.ability==='demolish'?'#f1a570':'#e1dd9f';c.fillRect(p.x+Math.cos(a)*r-2,p.y+Math.sin(a)*r*.6-t*15-2,4,4);}
 }c.restore();
}
