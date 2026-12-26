// Painted assets provide the materials/props; these cached details follow the terrain exactly.
export const STAGE_STYLE={
 aurora:{sky:['#162a54','#487899','#9ed5e1'],rock:'#477f98',light:'#95d4e2',dark:'#294c72',edge:'#c1f3f0',top:'#f4ffff',accent:'#b5fff0'},
 cinder:{sky:['#301f37','#a84b43','#e9a263'],rock:'#323949',light:'#596173',dark:'#192b3c',edge:'#a76c50',top:'#ffd18c',accent:'#ffab63'},
 orbit:{sky:['#201b4d','#59467c','#8199bc'],rock:'#8d98b4',light:'#d1dbe4',dark:'#4e577d',edge:'#a2d8d7',top:'#ecffff',accent:'#fbb7e8'},
};
export function stagePalette(theme){const s=STAGE_STYLE[theme];if(!s)return null;return Object.fromEntries([
 ['#344b2b',s.dark],['#397b31',s.edge],['#7ba93c',s.top],['#bdce6b',s.top],['#bfce6c',s.top],['#609334',s.edge],['#426e2e',s.rock],['#628c34',s.light],['#446c2e',s.edge],['#79a33c',s.light],['#304b2e',s.dark],['#789244',s.accent],['#526f37',s.light],['#705232',s.dark],['#665139',s.dark],['#94b745',s.edge],['#c9dc79',s.top],['#4c4932',s.dark],['#286b35',s.edge],['#77b840',s.top],['#d3e47a',s.accent],['#a1d052',s.light],['#39683b',s.dark],['#699346',s.light],['#93ab59',s.accent],['#38763c',s.edge],['#80ad4b',s.top],['#fff3b7',s.accent],
]);}
export function stageTexture(theme){
 const s=STAGE_STYLE[theme],canvas=document.createElement('canvas');canvas.width=canvas.height=384;const c=canvas.getContext('2d');
 c.fillStyle=s.rock;c.fillRect(0,0,384,384);
 for(let row=0;row<6;row++)for(let col=0;col<4;col++){
  const x=col*96,y=row*64,g=c.createLinearGradient(x,y,x+90,y+64);g.addColorStop(0,s.light);g.addColorStop(1,s.rock);c.fillStyle=g;c.fillRect(x+2,y+2,92,60);c.strokeStyle=s.dark;c.lineWidth=2;c.strokeRect(x+2,y+2,92,60);
  if(theme==='aurora'){c.strokeStyle='#c9ffff55';c.beginPath();c.moveTo(x+10,y+60);c.lineTo(x+30,y+20);c.lineTo(x+64,y+8);c.stroke();}
  else{c.fillStyle=s.dark;for(const dx of [8,86])for(const dy of [8,56]){c.beginPath();c.arc(x+dx,y+dy,2.5,0,Math.PI*2);c.fill();}if((row+col)%3===0){c.fillStyle=s.accent;c.fillRect(x+20,y+29,56,3);}}
 }
 return canvas;
}
export function stageProp(r,index,x,y,h){
 const theme=r.level.theme,s=STAGE_STYLE[theme];if(!s)return false;
 const c=r.ctx;c.save();c.translate(x,y);
 if(theme==='aurora'){
  if(index<2){r.line([[0,0],[0,-h*.92]],'#456876',h*.06);for(let k=0;k<4;k++){const top=-h+k*h*.2,w=h*(.16+k*.05);r.path([[0,top],[-w,top+h*.32],[w,top+h*.32]],'#337e86','#194759',1);r.path([[0,top],[-w*.79,top+h*.25],[-w*.2,top+h*.21],[w*.2,top+h*.27],[w*.8,top+h*.25]],'#e8ffff');}}
  else for(let k=-1;k<=1;k++){const dx=k*h*.22,hh=h*(k===0?1:.6);r.path([[dx-h*.13,0],[dx-h*.1,-hh*.7],[dx,-hh],[dx+h*.15,-hh*.6],[dx+h*.13,0]],'#8acbd9','#e2ffff',1.5);r.line([[dx,-hh*.8],[dx,0]],'#edffff88',1);}
 }else if(theme==='cinder'){
  if(index<2){r.line([[0,0],[0,-h*.85],[h*.25,-h*.85]],'#202d3f',h*.21);r.line([[0,0],[0,-h*.85],[h*.25,-h*.85]],'#ac7158',h*.15);for(let k=1;k<5;k++)r.line([[-h*.12,-k*h*.17],[h*.12,-k*h*.17]],'#e0ab77',h*.035);r.ellipse(h*.25,-h*.85,h*.045,h*.095,'#1a293a');}
  else{r.path([[-h*.4,0],[-h*.35,-h*.6],[h*.35,-h*.6],[h*.4,0]],'#4b5463','#db9c6d',2);for(let k=-1;k<=1;k++)r.line([[k*h*.18,-h*.12],[k*h*.18,-h*.45]],'#ffc686',h*.06);}
 }else if(index<2){
  r.line([[0,0],[0,-h*.63],[-h*.16,-h*.78]],'#667b98',h*.055);
  for(const [dx,dy,sz]of [[0,-.77,.25],[-.2,-.69,.19],[.18,-.65,.21],[.05,-.94,.17]]){r.ellipse(dx*h,dy*h,sz*h,sz*h*.72,r.gradient(dx*h,dy*h,sz*h,[[0,'#fff0f6'],[.6,'#efaddb'],[1,'#b983c1']]));}
  r.ellipse(0,-3,h*.13,h*.035,'#bdfff3');
 }else if(index===2){
  for(let k=-1;k<=1;k++){r.line([[k*h*.13,0],[k*h*.23,-h*.65]],'#84d9d4',3);r.ellipse(k*h*.23,-h*.65,h*.15,h*.23,'#b8fff0',k*.7);r.star(k*h*.23,-h*.8,h*.09,'#fff8ef');}
 }else{r.ellipse(0,-h*.25,h*.5,h*.48,'#9edfeb55');r.line([[-h*.5,-h*.1],[h*.5,-h*.1]],'#e7ffff',4);r.line([[0,-h*.71],[0,-h*.1]],'#e7ffffaa',2);r.ellipse(0,-h*.1,h*.53,h*.12,'#c8dde9');}
 c.restore();return true;
}
export function stageTurf(r,edge){
 const theme=r.level.theme,s=STAGE_STYLE[theme];if(!s)return false;
 const c=r.ctx;r.line(edge.map(([x,y])=>[x,y+14]),s.dark,28);r.line(edge.map(([x,y])=>[x,y+7]),s.edge,22);r.line(edge,s.top,theme==='aurora'?15:8);r.line(edge.map(([x,y])=>[x,y-4]),'#f5ffff',1.5);
 let segment=1;const step=theme==='aurora'?13:24;
 for(let x=Math.ceil(edge[0][0]/step)*step;x<edge.at(-1)[0];x+=step){
  while(segment<edge.length-1&&edge[segment][0]<x)segment++;
  const [ax,ay]=edge[segment-1],[bx,by]=edge[segment],y=ay+(by-ay)*(x-ax)/(bx-ax),n=(Math.sin(x*37.19)*43758.5)%1;
  if(theme==='aurora'){
   r.ellipse(x,y+5,9+Math.abs(n)*5,6,'#efffff');r.ellipse(x+3,y+9,7,3,'#b4e5ee');
   if(Math.abs(n)>.38){const h=9+Math.abs(n)*25;r.path([[x-3,y+12],[x+3,y+12],[x+1,y+h+12]],'#9bd7e0');r.line([[x-1,y+12],[x+1,y+h+8]],'#efffffaa',1);}
  }else if(theme==='cinder'){
   r.line([[x-8,y+5],[x+4,y+15]],'#3b3542',5);r.line([[x-8,y+3],[x+4,y+13]],'#d6aa73',2);r.ellipse(x+9,y+18,2.5,2.5,'#111f30');r.ellipse(x+8,y+17,1.5,1.5,'#e9c69c');
   if(x%72===0){r.line([[x-9,y+24],[x+9,y+24]],'#151e2e',6);r.line([[x-7,y+23],[x+7,y+23]],'#ffc076',1.5);}
  }else{
   c.strokeStyle='#e5cc95';c.lineWidth=1.5;c.beginPath();c.moveTo(x-12,y+8);c.bezierCurveTo(x-7,y+24,x+7,y+24,x+12,y+8);c.stroke();r.ellipse(x,y+12,2,3,'#cbfff3');r.line([[x-3,y+27],[x,y+31],[x+3,y+27]],'#a3c2ce',1);
  }
 }return true;
}
export function stageStrata(r,x,y,depth){
 const theme=r.level.theme,c=r.ctx;
 if(theme==='aurora'){
  r.line([[x-15,y],[x+4,y+depth*.38],[x-7,y+depth*.74],[x+14,y+depth]],'#d0f5ff55',1.5);
  for(let i=0;i<4;i++){const yy=y+i*depth/4;r.line([[x+1,yy],[x-16-i*3,yy+12]],'#c6f5ff44',1);r.ellipse(x+17,yy+13,1.3,2.4,'#e5ffff66');}
 }else if(theme==='cinder'){
  r.line([[x,y-25],[x,y+depth]],'#111c2b',12);r.line([[x-2,y-25],[x-2,y+depth]],'#756d65',6);r.line([[x-4,y-25],[x-4,y+depth]],'#a8997d',1);
  for(let i=0;i<3;i++){const yy=y+i*depth/3;r.metal(x-9,yy,18,8);r.ellipse(x,yy+4,2,2,'#d7a56a');}
 }else if(theme==='orbit'){
  c.strokeStyle='#e3c2a377';c.lineWidth=2;c.beginPath();c.moveTo(x,y-20);c.bezierCurveTo(x-32,y+depth*.3,x+34,y+depth*.7,x,y+depth);c.stroke();
  for(let i=0;i<4;i++){const yy=y+i*depth/4;c.beginPath();c.moveTo(x,yy);c.bezierCurveTo(x-30,yy-18,x-35,yy+20,x,yy+17);c.stroke();r.ellipse(x+9,yy+9,2.4,2.4,'#a6ffe188');}
 }else return false;return true;
}
export function stageWeather(r){const theme=r.level.theme,s=STAGE_STYLE[theme];if(!s)return;const c=r.ctx;c.save();for(let i=0;i<32;i++){
 const t=r.reduced.matches?0:r.time,x=((i*173-r.camera.x*.3+t*(theme==='aurora'?17:4))%(r.width+40)+r.width+40)%(r.width+40)-20;
 const y=((i*97+t*(theme==='aurora'?32:theme==='cinder'?-19:0))%r.height+r.height)%r.height;
 c.globalAlpha=.22+(i%4)*.1;if(theme==='orbit')r.star(x,y,i%3+1,'#ffedff');else r.ellipse(x,y,theme==='aurora'?2:1.5,theme==='aurora'?2:3,s.accent);
 }c.restore();}
