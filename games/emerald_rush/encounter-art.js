import {patrolCrab} from './combat-art.js';
import {paintedEnemy,paintedObstacle} from './illustrated-encounters.js';
// Painted later-world creatures with native readable cues and asset-failure fallbacks.
const TAU=Math.PI*2;
export function drawEnemy(r,e){
 if(e.type==='crab')return patrolCrab(r,e);
 const c=r.ctx,t=r.reduced.matches?0:e.clock;c.save();c.translate(e.x,e.y);
 const color=e.color,ink='#20374e',light='#f5f9df';
 const body=(x,y,rx,ry)=>r.ellipse(x,y,rx,ry,r.gradient(x-5,y-7,Math.max(rx,ry)*1.4,[[0,light],[.32,color],[1,'#354860']]));
 const eye=(x,y,size=4)=>{r.ellipse(x,y,size+2,size+2,ink);r.ellipse(x-1,y-1,size,size,light);};
 const feet=()=>{for(const side of [-1,1]){r.line([[side*12,10],[side*22,21],[side*32,20]],ink,6);r.line([[side*12,8],[side*22,18],[side*32,18]],color,3);}};
 if(paintedEnemy(r,e)){
  // Shared armor and warning cues below remain aligned with the real simulation.
 }else if(e.type==='skipper'){
  feet();body(-4,-6,27,25);c.strokeStyle='#7d6557';c.lineWidth=3;c.beginPath();for(let a=0;a<TAU*2;a+=.15){const radius=a*1.45,x=-5+Math.cos(a)*radius,y=-7+Math.sin(a)*radius;a?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();body(23,5,13,12);for(const y of [-10,-20]){r.line([[23,2],[29,y]],ink,3);eye(30,y,3);}
 }else if(e.type==='wasp'){
  for(const side of [-1,1]){r.ellipse(side*23,-20,24,11,'#e7ffffb8',side*(.4+Math.sin(t*28)*.3));r.line([[side*16,11],[side*27,24]],ink,3);}
  body(0,0,25,18);for(const x of [-12,0,12])r.line([[x,-13],[x,13]],'#5e5360',5);body(e.facing*22,-3,13,14);eye(e.facing*26,-5);r.path([[-30,-3],[-43,0],[-30,6]],'#fff1bf');
 }else if(e.type==='bat'){
  for(const side of [-1,1]){const wing=Math.sin(t*14)*9;r.path([[side*9,-8],[side*42,-28+wing],[side*59,-4+wing],[side*38,-3],[side*33,14],[side*19,7],[side*12,19]],'#9660ba','#deb6ff',2);r.line([[side*11,-3],[side*39,-15+wing]],'#e6caff',2);}
  r.path([[-15,-7],[-16,-30],[-5,-17],[5,-17],[16,-30],[15,-7],[12,16],[0,26],[-12,16]],color,ink,2);eye(-7,-5,3);eye(7,-5,3);
 }else if(e.type==='snail'){
  r.ellipse(0,15,36,10,'#668496');r.ellipse(0,12,34,8,color);r.path([[-25,10],[-26,-16],[-8,-39],[14,-27],[25,-2],[18,12]],e.armored?'#6b85bc':'#9bffc0','#d9ffff',3);r.line([[-8,-34],[-4,8],[20,1]],'#e3ffff',2);for(const x of [25,35]){r.line([[x,11],[x,-12]],ink,3);eye(x,-13,3);}
 }else if(e.type==='sentry'){
  feet();r.metal(-16,-16,32,33);r.path([[-22,-21],[-17,-38],[0,-46],[19,-35],[23,-19]],color,ink,2);r.line([[-10,-22],[10,-22]],'#ffc87f',4);eye(-7,-11,3);eye(7,-11,3);const side=e.facing;r.line([[side*14,-3],[side*53,-3]],'#c0d7dc',5);r.path([[side*46,-11],[side*69,-3],[side*46,5]],'#fff3bd',ink,2);r.path([[-22,-8],[-36,-15],[-40,9],[-24,18]],'#ae6259','#ffe5a6',2);
 }else if(e.type==='owl'){
  for(const side of [-1,1]){const flap=Math.sin(t*7)*13;r.path([[side*13,-4],[side*46,-27+flap],[side*60,-15+flap],[side*49,-5],[side*56,4],[side*34,18],[side*13,14]],color,ink,2);for(let j=0;j<3;j++)r.line([[side*(25+j*7),1+j*3],[side*(41+j*5),-10+flap+j*4]],'#fff0c1',2);}
  body(0,0,24,26);r.path([[-20,-14],[-22,-32],[-8,-21],[8,-21],[22,-32],[20,-14]],color,ink,2);for(const side of [-1,1]){r.ellipse(side*10,-5,11,13,'#fff0c1');eye(side*10,-5,5);}r.path([[-5,8],[5,8],[0,18]],'#d87b54');
 }else if(e.type==='roller'){
  body(0,0,29,29);c.save();c.rotate(t*5);for(let i=0;i<6;i++){const a=i*TAU/6;r.line([[Math.cos(a)*14,Math.sin(a)*14],[Math.cos(a)*25,Math.sin(a)*25]],'#90cadc',3);}c.restore();r.metal(-17,-10,34,16);eye(-8,-3,3);eye(8,-3,3);
 }else if(e.type==='hare'){
  feet();body(0,3,23,22);for(const side of [-1,1]){r.ellipse(side*11,-32,8,27,color,side*.25);r.ellipse(side*11,-33,3,18,'#f7d7f0',side*.25);}body(0,-8,20,17);eye(-9,-10,3);eye(9,-10,3);r.ellipse(0,0,4,3,'#a87c9e');r.ellipse(-25,9,10,10,'#efffff');
 }else if(e.type==='salamander'){
  feet();r.path([[-21,5],[-45,8],[-61,-5],[-52,18],[-23,22]],'#b75653',color,2);body(0,4,31,16);body(e.facing*24,-4,20,15);for(let i=-1;i<=1;i++)r.path([[i*13-7,-8],[i*13,-26],[i*13+8,-8]],'#ffde8b','#a94a4c',1.5);eye(e.facing*30,-8);r.line([[e.facing*25,6],[e.facing*43,4]],ink,3);
  if(e.state==='attack'){c.save();c.scale(e.facing,1);r.path([[33,-12],[70,-28],[103,-15],[145,-22],[132,0],[151,15],[94,10],[62,22],[34,13]],'#ff8050cc');r.path([[38,-5],[82,-12],[132,0],[83,10],[38,7]],'#fff0af');c.restore();}
 }else if(e.type==='beetle'){
  feet();body(0,-1,31,24);r.line([[0,-24],[0,17]],'#2d4355',4);for(const side of [-1,1]){r.metal(side*18-5,-39,10,25);r.ellipse(side*18,-40,6,3,'#243b4e');r.ellipse(side*15,-3,7,7,e.armored?'#ffc385':'#a3ffba');}r.path([[-19,17],[0,23],[19,17],[13,3],[-13,3]],'#687c87','#d5decb',2);eye(-8,11,3);eye(8,11,3);
 }else if(e.type==='satellite'){
  for(const side of [-1,1]){r.line([[side*12,0],[side*30,0]],'#d6f5ef',4);r.path([[side*26,-24],[side*48,-18],[side*48,21],[side*26,25]],'#6c6eb0','#bdeeea',2);for(let j=-1;j<=1;j++)r.line([[side*29,j*11],[side*45,j*9]],'#b7d1e5',1);}
  r.path([[-19,-15],[0,-24],[20,-14],[20,15],[0,24],[-19,14]],'#dbebea',ink,2);r.ellipse(0,0,12,12,'#4b6285');r.ellipse(0,0,7,7,color);r.line([[0,-24],[0,-39],[12,-45]],'#e9f9e8',3);r.ellipse(13,-45,4,4,'#ffdbaf');
 }else if(e.type==='bloom'){
  r.line([[0,26],[0,-2]],'#5f8994',7);for(const side of [-1,1])r.ellipse(side*15,20,18,7,'#a7f5da',side*-.5);
  for(let i=0;i<6;i++){const a=i*TAU/6+t*.2,d=e.state==='warning'?29:23;r.ellipse(Math.cos(a)*d,Math.sin(a)*d-8,17,10,color,a);}
  r.ellipse(0,-8,17,17,'#476271');r.ellipse(0,-8,10,10,e.state==='warning'?'#fff0af':'#b7ffe6');
 }
 if(e.armored){r.path([[-7,-54],[7,-54],[7,-43],[0,-38],[-7,-43]],'#cadde8','#31506a',1.5);r.line([[-4,-51],[4,-43]],'#ef9c80',2);}
 if(e.state==='warning'){r.ellipse(0,-65,11,11,'#ffdc8c');c.fillStyle=ink;c.font='900 16px "Game Sans",sans-serif';c.textAlign='center';c.fillText('!',0,-59);}
 c.restore();return true;
}

export function drawObstacles(r,game){
 const c=r.ctx,l=game.level;
 for(const o of game.obstacles){
  if(!r.visible(o.x,400))continue;
  const x=o.x,y=l.objectY(o),w=o.w,active=o.state==='active',warning=o.state==='warning',t=r.reduced.matches?0:o.clock;
  const cue=(height=125)=>{if(o.broken)return;const size=Math.max(9,9/r.scale),unit=size/9;c.save();c.textAlign='center';c.font=`800 ${size}px "Game Sans",sans-serif`;const width=c.measureText(o.cue).width+16*unit;c.fillStyle='#142e48dd';c.beginPath();c.roundRect(x-width/2,y-height-14*unit,width,23*unit,4*unit);c.fill();c.fillStyle=warning?'#ffe99b':o.color;c.fillText(o.cue,x,y-height+unit);c.restore();};
  if(paintedObstacle(r,o)){cue(o.behavior==='press'?315:o.behavior==='gravity'?350:o.behavior==='boulder'?145:155);continue;}
  if(o.behavior==='break'){
   if(o.broken){r.line([[x-35,y],[x-23,y-13]],'#be905e',8);r.line([[x+25,y-5],[x+38,y-12]],'#be905e',7);continue;}
   for(const row of [0,1,2]){r.line([[x-35,y-10-row*18],[x+35,y-10-row*18]],'#765244',18);r.line([[x-35,y-13-row*18],[x+35,y-13-row*18]],o.color,12);}for(const dx of [-25,25])r.line([[x+dx,y],[x+dx,y-65]],'#fae0a1',4);cue();
  }else if(o.type==='geyser'){
   r.ellipse(x,y-2,43,10,'#385f77');r.ellipse(x,y-5,34,7,'#a8f8ff');
   if(active){r.path([[x-34,y],[x-27,y-65],[x-34,y-91],[x-6,y-83],[x+9,y-99],[x+31,y-87],[x+24,y-58],[x+35,y]],'#6bc9e6c9','#d3ffff',2);for(let i=0;i<5;i++)r.line([[x-20+i*10,y-8],[x-17+i*9,y-70-Math.sin(t*8+i)*12]],'#e2ffff99',2);}
   if(warning)for(let i=-1;i<=1;i++)r.ellipse(x+i*15,y-18-Math.sin(t*10+i)*5,5,6,'#c5ffff');cue();
  }else if(o.type==='crystal'){
   for(let i=-2;i<=2;i++){const xx=x+i*17,hh=active?o.h-Math.abs(i)*9:warning?22:10;r.path([[xx-9,y],[xx-7,y-hh*.7],[xx,y-hh],[xx+8,y-hh*.6],[xx+9,y]],active?'#d8a8ff':warning?'#f5c7ff':'#65649a','#e3cdff',1.5);r.line([[xx,y-hh+4],[xx,y]],'#f3e7ff88',1);}cue();
  }else if(o.behavior==='fall'){
   r.path([[x-40,y-285],[x+40,y-285],[x+25,y-263],[x-27,y-266]],'#5d5981','#aaa4d1',2);
   if(o.state!=='cooldown'){const yy=o.hitY;r.path([[x-24,yy-32],[x+21,yy-29],[x+13,yy+8],[x,yy+33],[x-12,yy+5]],o.color,'#f2eeff',2);r.line([[x-8,yy-22],[x,yy+23]],'#8d83c2',2);}
   if(warning||active){r.ellipse(x,y-4,37,8,'#efb7ff77');r.line([[x-24,y-12],[x+24,y-12]],'#ffe3ba',3);}cue(315);
  }else if(o.behavior==='swing'){
   r.metal(x-28,y-220,56,20);r.ellipse(x,y-205,10,10,'#ffe3aa');r.line([[x,y-205],[o.hitX,o.hitY]],'#243b4b',7);r.line([[x,y-205],[o.hitX,o.hitY]],'#e9c38c',3);
   for(let i=0;i<8;i++){const a=i*TAU/8;r.path([[o.hitX+Math.cos(a-.3)*21,o.hitY+Math.sin(a-.3)*21],[o.hitX+Math.cos(a)*33,o.hitY+Math.sin(a)*33],[o.hitX+Math.cos(a+.3)*21,o.hitY+Math.sin(a+.3)*21]],o.color,'#5c5560',1);}
   r.ellipse(o.hitX,o.hitY,25,25,r.gradient(o.hitX,o.hitY,30,[[0,'#fff2c2'],[.45,'#c88b62'],[1,'#63475a']]));cue(255);
  }else if(o.behavior==='launch'){
   r.metal(x-w/2,y-7,w,12);for(let i=-2;i<=2;i++)r.line([[x+i*22,y-4],[x+i*22+8,y-4]],'#122e43',4);
   for(let i=0;i<4;i++){const yy=y-30-((t*48+i*34)%125),xx=x+Math.sin(t*2+i)*22;r.line([[xx-22,yy+9],[xx,yy],[xx+22,yy+9]],'#eef9e799',3);}cue(190);
  }else if(o.behavior==='ice'||o.behavior==='belt'){
   const edge=[];for(let xx=x-w/2;xx<=x+w/2;xx+=10)edge.push([xx,l.objectY(o,xx)-3]);
   r.line(edge,'#152c43',15);r.line(edge,o.behavior==='ice'?'#377caa':'#976d48',11);r.line(edge,o.behavior==='ice'?'#b5e8f0':'#273644',6);r.line(edge.map(([xx,yy])=>[xx,yy-5]),o.behavior==='ice'?'#ecffff':'#e4c397',1.5);
   for(let xx=x-w/2+12;xx<x+w/2-8;xx+=18){const yy=l.objectY(o,xx)-3;
    if(o.behavior==='ice'){r.line([[xx-7,yy+1],[xx+4,yy-2],[xx+7,yy+2]],'#e6ffff88',.9);r.line([[xx-6,yy-3],[xx+7,yy-3]],'#fbffff',1.2);r.ellipse(xx+3,yy+5,3,1,'#5ba2c5');}
    else{r.ellipse(xx,yy+5,6,4,r.gradient(xx,yy+4,7,[[0,'#e0c89b'],[.5,'#8f7763'],[1,'#263343']]));r.ellipse(xx,yy+5,2,2,'#253342');const offset=((t*22)%18);r.line([[xx+offset-9,yy-4],[xx+offset-4,yy+1]],'#9fa9a9',2);}
   }
   if(o.behavior==='belt')for(let xx=x-w/2+25;xx<x+w/2-15;xx+=55){const yy=l.objectY(o,xx)-3,dir=Math.sin(o.clock*.8)>=0?1:-1;r.line([[xx-dir*6,yy-3],[xx+dir*4,yy],[xx-dir*6,yy+3]],'#ffd08b',2);}
   cue(85);
  }else if(o.behavior==='boulder'){
   const xx=x+110,yy=l.objectY(o,xx);r.path([[xx-47,yy],[xx-31,yy-72],[xx-8,yy-85],[xx+39,yy]],'#86b5c9','#e4ffff',2);r.path([[xx-31,yy-72],[xx-8,yy-85],[xx+16,yy-42],[xx-9,yy-52]],'#e4ffff');
   if(active){r.ellipse(o.hitX,o.hitY,29,29,r.gradient(o.hitX,o.hitY,34,[[0,'#f4ffff'],[.5,'#b1dae8'],[1,'#5b8da5']]));for(let i=0;i<3;i++){const a=t*5+i*2;r.line([[o.hitX+Math.cos(a)*10,o.hitY+Math.sin(a)*10],[o.hitX+Math.cos(a+.3)*24,o.hitY+Math.sin(a+.3)*24]],'#709eb6',3);}}
   if(warning)for(let i=0;i<4;i++)r.ellipse(xx-25+i*14,yy-90-Math.sin(t*14+i)*5,3,3,'#efffff');cue(145);
  }else if(o.behavior==='press'){
   for(const side of [-1,1])r.metal(x+side*69-7,y-282,14,282);r.metal(x-85,y-285,170,22);r.metal(x-13,y-263,26,Math.max(1,o.hitY-32-(y-263)));r.metal(x-45,o.hitY-32,90,64);r.path([[x-42,o.hitY+11],[x+42,o.hitY+11],[x+42,o.hitY+29],[x-42,o.hitY+29]],'#e7b15f');for(let i=-2;i<=2;i++)r.line([[x+i*16-6,o.hitY+12],[x+i*16+5,o.hitY+28]],'#433e47',5);r.ellipse(x,y-275,7,7,warning?'#fff2a9':active?'#ff866a':'#9fe8c0');cue(315);
  }else if(o.type==='laser'){
   r.metal(x-45,y-7,90,13);r.metal(x-45,y-o.h-12,90,13);
   if(active){c.save();c.globalAlpha=.8;c.fillStyle='#ef81dc';c.fillRect(x-w/2,y-o.h,w,o.h);c.fillStyle='#fff0ff';c.fillRect(x-7,y-o.h,14,o.h);c.restore();}
   else{c.save();c.setLineDash([7,8]);r.line([[x,y-9],[x,y-o.h]],warning?'#ffd7f3':'#d6adf55c',warning?4:2);c.restore();}
   for(const dx of [-33,33])r.ellipse(x+dx,y-o.h-5,4,4,warning?'#ffedab':active?'#ffc7ed':'#a3f4d4');cue(155);
  }else if(o.behavior==='gravity'){
   c.save();c.fillStyle='#a3ffe815';c.fillRect(x-w/2,y-o.h,w,o.h);c.strokeStyle='#a5ffdf66';c.lineWidth=2;c.setLineDash([6,10]);c.strokeRect(x-w/2,y-o.h,w,o.h);c.restore();
   for(let i=0;i<4;i++){const yy=y-25-((t*26+i*72)%280);r.ellipse(x,yy,70,9,'#b4ffe321');r.star(x+Math.sin(i+t)*50,yy,4,'#bdffec');}r.metal(x-36,y-9,72,14);cue(350);
  }
 }
 for(const shot of game.projectiles)if(r.visible(shot.x,40)){
  if(shot.kind==='coconut'){r.ellipse(shot.x,shot.y,10,10,'#a56c42');r.ellipse(shot.x-2,shot.y-3,7,6,'#f2cb8b');}
  else{r.ellipse(shot.x,shot.y,14,14,r.gradient(shot.x,shot.y,14,[[0,'#fceeff'],[.4,'#f3b3e5'],[1,'#f3b3e500']]));r.star(shot.x,shot.y,9,'#b8ffdf');}
 }
}
