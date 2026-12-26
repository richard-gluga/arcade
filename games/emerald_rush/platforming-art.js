// Detailed mechanical decks and environmental cues; all motion follows simulation.
const TAU=Math.PI*2;
function deckArt(r,p){
 const c=r.ctx,x=p.x,y=p.y,w=p.w,ice=p.material==='ice',wood=p.material==='wood',orbit=r.level.theme==='orbit',crystal=r.level.theme==='crystal';
 const edge=ice?'#b4eef3':wood?'#ceaa67':orbit?'#e5ce96':crystal?'#a3c5fa':'#d5aa76';
 r.ellipse(x+w/2,y+30,w*.47,7,'#10273d24');
 const face=c.createLinearGradient(0,y,0,y+31);face.addColorStop(0,ice?'#dbffff':wood?'#e2b86f':orbit?'#fcf3dc':'#acafb2');face.addColorStop(.25,ice?'#79cddd':wood?'#956039':orbit?'#96b5c7':'#495063');face.addColorStop(1,ice?'#316d9c':wood?'#5b4031':orbit?'#43536a':'#222c3b');
 r.path([[x-2,y],[x+w+2,y],[x+w-10,y+29],[x+12,y+29]],face,'#172d43',2);
 r.line([[x+2,y],[x+w-2,y]],edge,6);r.line([[x+8,y-2],[x+w-8,y-2]],'#fff8e0',1.5);
 for(let xx=x+12;xx<x+w-8;xx+=22){
  if(wood){r.line([[xx,y+4],[xx-2,y+23]],'#473326',2);r.line([[xx+2,y+5],[xx+4,y+22]],'#e4be7c66',1);r.ellipse(xx+10,y+13,4,2,'#77513d');}
  else if(ice){r.path([[xx-4,y+8],[xx+8,y+9],[xx+4,y+38+Math.sin(xx)*9]],'#9ddbea');r.line([[xx+1,y+11],[xx+3,y+31]],'#eaffff',1);}
  else{r.ellipse(xx,y+15,3,3,'#1d2b3f');r.ellipse(xx-1,y+14,1.7,1.7,edge);r.line([[xx+6,y+8],[xx+16,y+8]],edge+'77',1.5);}
 }
 if(!ice&&!wood){r.line([[x+14,y+24],[x+w-14,y+24]],edge,2);r.ellipse(x+w/2,y+14,8,5,r.gradient(x+w/2,y+14,10,[[0,orbit?'#b9ffe8':crystal?'#cbb4ff':'#ffc174'],[1,'#28334e']]));}
 if(p.motion==='crumble'&&p.age){
  const amount=Math.min(1,p.age/(p.delay||.7));
  for(let i=0;i<5;i++){const xx=x+w*(i+.5)/5;r.line([[xx-10,y+4],[xx+2,y+10],[xx-5,y+16],[xx+8,y+22]],ice?'#36658c':'#4d3025',.8+amount*2);}
  for(let i=0;i<4;i++)r.ellipse(x+w/2-15+i*10,y-10,2.4,2.4,i/4>amount?'#effff6':'#ffb87d');
 }
}
export function drawPlatformFields(r,game){
 const c=r.ctx,t=r.reduced.matches?0:game.platforming.time;
 for(const z of r.level.FIELDS||[]){
  if(z.x+z.w<r.camera.x||z.x>r.camera.x+r.width)continue;
  const left=Math.max(z.x,r.camera.x-80),right=Math.min(z.x+z.w,r.camera.x+r.width+80);
  if(z.kind==='wind'){
   for(let x=Math.floor(left/145)*145;x<right;x+=145)for(let i=0;i<3;i++){
    const yy=100+i*170+Math.sin(x*.07+i)*40-((t*35)%170),xx=x+(t*32)%145;
    c.strokeStyle='#fff1c044';c.lineWidth=1.3;c.beginPath();c.moveTo(xx,yy+48);c.bezierCurveTo(xx+42,yy+12,xx-13,yy-7,xx+33,yy-38);c.stroke();r.line([[xx+24,yy-35],[xx+33,yy-38],[xx+32,yy-27]],'#fff1c077',1.3);
   }
  }else{
   const mid=(z.top+z.bottom)/2;c.save();c.strokeStyle='#b6ffe52b';c.lineWidth=2;
   for(const k of [0,1]){c.beginPath();c.ellipse(z.x+z.w/2,mid,z.w/2+k*15,(z.bottom-z.top)/2+k*12,0,0,TAU);c.stroke();}
   for(let x=Math.floor(left/190)*190;x<right;x+=190){const y=80+Math.sin(x*.07)*170+Math.sin(t*.5+x)*12;r.star(x,y,3,'#d6fff29a',t*.12);r.ellipse(x+47,y+90,2,2,'#f8c4f180');}c.restore();
  }
 }
}
export function drawMovingPlatforms(r,game){
 const c=r.ctx;
 for(const p of game.platforming.platforms){
  if(!r.visible(p.homeX+(p.dx||0)/2,Math.abs(p.dx||0)+p.w+100))continue;
  if(p.motion==='lift'){
   const xx=p.homeX+p.w/2,top=p.homeY+(p.dy||0)-55,bottom=p.homeY+36;
   for(const side of [-1,1]){const x=xx+side*(p.w/2-18);r.line([[x,top],[x,bottom]],'#172c43',9);r.line([[x-1,top],[x-1,bottom]],'#b8a888',3);for(let y=top+8;y<bottom;y+=24)r.line([[x-4,y],[x+4,y]],'#e1ceaa',1.4);}
   r.metal(xx-p.w/2-9,top-13,p.w+18,22);for(const side of [-1,1]){const x=xx+side*(p.w/2-18);r.ellipse(x,top-1,11,11,'#33445d');r.ellipse(x,top-1,7,7,r.level.theme==='crystal'?'#bdaaff':'#ffcc86');r.ellipse(x,top-1,3,3,'#33445d');}
  }else if(p.motion==='shuttle'){
   c.save();c.setLineDash([3,10]);r.line([[p.homeX,p.homeY+53],[p.homeX+p.w+(p.dx||0),p.homeY+53]],'#dfc5a16b',1.5);c.restore();
   for(const x of [p.homeX,p.homeX+p.w+(p.dx||0)]){r.metal(x-5,p.homeY+36,10,32);r.ellipse(x,p.homeY+32,5,5,'#ffe6a8');}
  }else if(p.motion==='orbit'){
   c.save();c.strokeStyle='#eed7a852';c.setLineDash([3,9]);c.lineWidth=1.5;c.beginPath();c.ellipse(p.homeX+p.w/2,p.homeY,Math.abs(p.dx||0),Math.abs(p.dy||0),0,0,TAU);c.stroke();c.restore();
   r.ellipse(p.x+p.w/2,p.y+30,44,17,r.gradient(p.x+p.w/2,p.y+30,45,[[0,'#bbffe868'],[1,'#baffdf00']]));
  }
  c.save();if(p.inactive)c.globalAlpha=Math.max(0,1-p.fall*1.8);deckArt(r,p);c.restore();
  if(p.motion==='shuttle'&&r.level.theme==='citadel'){
   const x=p.x+p.w/2;r.line([[x,p.y-4],[x,p.y-115]],'#685749',5);r.path([[x+3,p.y-110],[x+85,p.y-47],[x+3,p.y-35]],'#fff2d9','#c69252',2);r.line([[x+6,p.y-99],[x+65,p.y-50],[x+6,p.y-43]],'#bd795c',2);
  }
 }
 for(const pad of r.level.PADS||[]){
  if(!r.visible(pad.x,150))continue;const x=pad.x,y=r.level.objectY(pad),active=game.platforming.pads[pad.id]>0;
  if(pad.kind==='ramp'){
   const g=c.createLinearGradient(0,y-36,0,y+9);g.addColorStop(0,'#f9dd99');g.addColorStop(.4,'#c39453');g.addColorStop(1,'#68503b');c.beginPath();c.moveTo(x-49,y+6);c.bezierCurveTo(x-10,y+4,x+10,y-4,x+43,y-36);c.lineTo(x+48,y+8);c.closePath();c.fillStyle=g;c.fill();r.line([[x-39,y+5],[x-17,y+1],[x+8,y-9],[x+32,y-27]],'#fff2b6',2);for(let i=0;i<3;i++)r.line([[x-20+i*15,y-3-i*6],[x-11+i*15,y-5-i*6],[x-17+i*15,y-12-i*6]],'#5c563d',2);
  }else if(pad.kind==='bounce'){
   r.ellipse(x,y-9,54,22,r.gradient(x,y-9,55,[[0,active?'#d5b4ffaa':'#bba4ff55'],[1,'#bba4ff00']]));r.prop(2,x,y,52);r.ellipse(x,y-11,27,7,'#eddcffcc');r.line([[x-7,y-22],[x,y-30],[x+7,y-22]],'#fff0ff',2.5);r.line([[x-7,y-34],[x,y-42],[x+7,y-34]],'#e4c1ff',1.5);
  }else{
   r.ellipse(x,y-9,55,25,r.gradient(x,y-9,56,[[0,active?'#fff3c6cc':'#ffdf9855'],[1,'#ffc98c00']]));r.ellipse(x,y-9,37,13,'#8b6244');r.ellipse(x,y-14,35,12,'#f2d79a');r.ellipse(x,y-17,27,9,'#b8f6e5');for(let i=0;i<8;i++){const a=i/8*TAU;r.ellipse(x+Math.cos(a)*31,y-14+Math.sin(a)*10,3,2,'#fff4d7');}r.star(x,y-22,17,'#ffedba',Math.PI/4);r.line([[x+21,y-34],[x+38,y-48],[x+37,y-35]],'#fff2c4',3);
  }
 }
}
