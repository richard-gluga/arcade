import {hasFadingTrail} from './trail.js';
import {torchLight,lightPolygon,torchIllumination} from './night.js';
import {MeadowMotion} from './motion.js';
import {drawCharacter} from './characters.js';
import {random,generate,starSpots,route} from './maze.js';
export const THEMES = [
  {name:'Daisy Meadow',leaf:'#60905b',light:'#9cc783',dark:'#355c3d',grass:'#dce9bf',bloom:'#fff8e5',accent:'#dba33d'},
  {name:'Peach Orchard',leaf:'#698f71',light:'#abc99a',dark:'#3c624b',grass:'#e4ebc8',bloom:'#f4b7a5',accent:'#d88d70'},
  {name:'Bluebell Garden',leaf:'#628d87',light:'#a4c8b1',dark:'#355e60',grass:'#d9e8ce',bloom:'#c2b6e7',accent:'#9693c9'},
];
export function round(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill();}}
function oval(c,x,y,rx,ry,fill,rotation=0){c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);c.fillStyle=fill;c.fill();}
export function flower(c,x,y,s,color='#fff9e9',phase=0){
  for(let k=0;k<5;k++){const a=k*Math.PI*.4+phase;oval(c,x+Math.cos(a)*s*.63,y+Math.sin(a)*s*.63,s*.47,s*.35,color,a);}
  oval(c,x,y,s*.33,s*.33,'#d9a346');oval(c,x-s*.08,y-s*.1,s*.17,s*.13,'#f7d680');
}
function leaf(c,x,y,s,a,color){
  c.save();c.translate(x,y);c.rotate(a);c.fillStyle=color;c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.8,s,0);c.quadraticCurveTo(0,s*.75,-s,0);c.fill();c.restore();
}
export function star(c,x,y,s,phase=0){
  c.save();c.translate(x,y);c.rotate(phase);c.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?s*.47:s;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
  c.closePath();const gold=c.createLinearGradient(-s,-s,s,s);gold.addColorStop(0,'#fff2a0');gold.addColorStop(.45,'#ffce54');gold.addColorStop(1,'#e9a33c');c.fillStyle=gold;c.fill();c.lineWidth=Math.max(1,s*.09);c.lineJoin='round';c.strokeStyle='#9e6c26';c.stroke();
  c.beginPath();c.moveTo(0,-s*.76);c.lineTo(-s*.18,-s*.24);c.lineTo(-s*.69,-s*.2);c.strokeStyle='#fff8cf';c.lineWidth=Math.max(.8,s*.06);c.lineCap='round';c.stroke();c.restore();
}
export function basket(c,x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);
  oval(c,0,.23,.42,.12,'#6d472c25');
  c.save();c.rotate(-.12);round(c,-.46,-.33,.92,.74,.08,'#fff8e6');
  c.save();round(c,-.46,-.33,.92,.74,.08);c.clip();c.globalAlpha=.55;
  for(let i=0;i<4;i++){round(c,-.46+i*.23,-.33,.105,.74,0,'#dc9a8c');round(c,-.46,-.33+i*.185,.92,.085,0,'#dc9a8c');}c.restore();
  c.setLineDash([.035,.035]);c.strokeStyle='#b875653b';c.lineWidth=.012;round(c,-.43,-.3,.86,.68,.06);c.stroke();c.setLineDash([]);c.restore();
  c.lineWidth=.07;c.strokeStyle='#956338';c.beginPath();c.arc(0,-.1,.22,Math.PI,Math.PI*2);c.stroke();c.lineWidth=.025;c.strokeStyle='#efd29a';c.beginPath();c.arc(0,-.115,.22,Math.PI,Math.PI*2);c.stroke();
  const wicker=c.createLinearGradient(0,-.12,0,.26);wicker.addColorStop(0,'#e5b577');wicker.addColorStop(1,'#ac753f');round(c,-.3,-.12,.6,.37,.075,wicker);
  c.save();round(c,-.3,-.12,.6,.37,.075);c.clip();c.strokeStyle='#80582c66';c.lineWidth=.014;
  for(let i=0;i<5;i++){c.beginPath();c.moveTo(-.25+i*.125,-.1);c.lineTo(-.23+i*.115,.23);c.stroke();}
  for(let i=0;i<4;i++){c.beginPath();c.moveTo(-.28,-.055+i*.085);c.quadraticCurveTo(0,-.025+i*.085,.28,-.055+i*.085);c.stroke();}c.restore();
  round(c,-.33,-.14,.66,.09,.04,'#f0cb8a');round(c,-.29,-.14,.58,.024,.012,'#ffe3af');
  oval(c,-.12,-.15,.1,.085,'#ce7260');oval(c,-.15,-.18,.03,.022,'#f0a08a');oval(c,.12,-.15,.105,.075,'#e9b657');leaf(c,-.06,-.24,.06,-.6,'#668d55');
  c.restore();
}
const decor=[];const gardenRandom=random(9852);
for(let i=0;i<110;i++)decor.push({x:gardenRandom(),y:gardenRandom(),s:3+gardenRandom()*6,a:gardenRandom()*6});
function scenery(c,w,h,theme,layout){
  const bg=c.createLinearGradient(0,0,w*.3,h);bg.addColorStop(0,'#eef3dc');bg.addColorStop(1,theme.grass);c.fillStyle=bg;c.fillRect(0,0,w,h);
  const sun=c.createRadialGradient(w*.1,h*.05,0,w*.1,h*.05,w*.7);sun.addColorStop(0,'#fffbe559');sun.addColorStop(1,'#fffbe500');c.fillStyle=sun;c.fillRect(0,0,w,h);
  const detailCount=Math.min(decor.length,Math.max(22,Math.floor(w*h/6500)));
  for(const d of decor.slice(0,detailCount)){const px=d.x*w,py=d.y*h;if(px>layout.x-24&&px<layout.x+layout.cols*layout.size+24&&py>layout.y-24&&py<layout.y+layout.rows*layout.size+24)continue;
    oval(c,px,py+3,d.s*1.1,d.s*.35,'#75956612');
    if(d.s>6.2){leaf(c,px-3,py+5,d.s*.65,-.65,'#88aa7366');leaf(c,px+4,py+6,d.s*.5,.7,'#a2bc8166');flower(c,px,py,d.s*.6,theme.bloom,d.a);}
    else{leaf(c,px,py,d.s,d.a,'#90ad7652');leaf(c,px+3,py+4,d.s*.65,d.a+.7,'#adc68c55');}
  }
}
function mazePaper(c,layout,maze){
  const {x,y,size,cols,rows}=layout,bw=cols*size,bh=rows*size;
  c.save();c.shadowColor='#3d61352b';c.shadowBlur=22;c.shadowOffsetY=8;round(c,x-10,y-10,bw+20,bh+20,17,'#e4d2a7');c.restore();
  round(c,x-10,y-13,bw+20,bh+20,17,'#fff9e8');c.strokeStyle='#c8b98c55';c.lineWidth=1;round(c,x-7,y-10,bw+14,bh+14,14);c.stroke();
  const paper=c.createLinearGradient(x,y,x+bw,y+bh);paper.addColorStop(0,'#fff5dd');paper.addColorStop(1,'#f1e4bf');round(c,x,y,bw,bh,5,paper);
  if(size>=30)for(let i=0;i<maze.cells.length;i++){const cx=x+(i%cols+.5)*size,cy=y+(Math.floor(i/cols)+.5)*size;
    oval(c,cx-size*.25,cy+size*.25,Math.max(.55,size*.008),Math.max(.55,size*.006),'#bb9f5c25');
    oval(c,cx+size*.22,cy-size*.25,Math.max(.6,size*.01),Math.max(.6,size*.007),'#fffbedaa',.5);
  }
}
function hedges(c,maze,layout,theme){
  const {x,y,size}=layout,walls=[];
  for(let row=0;row<maze.rows;row++)for(let col=0;col<maze.cols;col++){const i=row*maze.cols+col,xx=x+col*size,yy=y+row*size;if(!(maze.cells[i]&1))walls.push([xx,yy,xx+size,yy]);if(!(maze.cells[i]&8))walls.push([xx,yy,xx,yy+size]);if(row===maze.rows-1)walls.push([xx,yy+size,xx+size,yy+size]);if(col===maze.cols-1)walls.push([xx+size,yy,xx+size,yy+size]);}
  const hedge=Math.max(3,size*.19);c.lineCap='round';c.lineJoin='round';
  for(const [offset,width,color] of [[hedge*.24,hedge+3,'#334d3622'],[hedge*.11,hedge,theme.dark],[-hedge*.07,hedge*.81,theme.leaf],[-hedge*.25,hedge*.28,theme.light]]){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();for(const [a,b,d,e]of walls){c.moveTo(a,b+offset);c.lineTo(d,e+offset);}c.stroke();
  }
  // Foliage sits on walls only. Small grids retain the clean continuous silhouette.
  if(size>=30)walls.forEach(([a,b,d,e],i)=>{
    const n=Math.max(2,Math.floor(size/13)),angle=Math.atan2(e-b,d-a);
    for(let j=1;j<n;j++){const f=j/n,px=a+(d-a)*f,py=b+(e-b)*f-hedge*.12,side=(i+j)%2?1:-1;
      leaf(c,px,py,hedge*.31,angle+side*.55,(i+j)%3?theme.light:theme.leaf);
      if(size>60)leaf(c,px+Math.sin(angle)*hedge*.18,py-Math.cos(angle)*hedge*.18,hedge*.19,angle-side*.6,'#d3e7ac55');
    }
    if(size>54&&i%17===6)flower(c,(a+d)/2,(b+e)/2-hedge*.22,Math.min(4.5,hedge*.24),theme.bloom,i);
  });
}
function terrain(c,w,h,maze,layout,theme){
  scenery(c,w,h,theme,layout);mazePaper(c,layout,maze);
  const {x,y,size,cols,rows}=layout,start={x:x+size*.5,y:y+size*.5},end={x:x+(cols-.5)*size,y:y+(rows-.5)*size};
  oval(c,start.x,start.y,size*.31,size*.31,'#95b7a52a');oval(c,start.x,start.y,size*.17,size*.13,'#6f9d823d');for(let i=0;i<3;i++)oval(c,start.x+(i-1)*size*.1,start.y-size*.16,size*.045,size*.055,'#6f9d823d');
  round(c,end.x-size*.36,end.y-size*.36,size*.72,size*.72,size*.15,'#e6b9a13d');
  hedges(c,maze,layout,theme);
  if(size>=32&&y>=29){c.textAlign='left';c.font='600 9px Meadow, sans-serif';c.fillStyle='#4e735b';c.fillText('START',x+2,y-20);c.textAlign='right';c.fillStyle='#9e6b43';c.fillText('PICNIC',x+cols*size-2,y+rows*size+25);}
}
function drawStar(c,p,size,time=0,reduced=false,phase=0){
  const bob=reduced?0:Math.sin(time*.003+phase)*size*.022,r=Math.min(size*.32,Math.max(3.8,size*.24));
  oval(c,p.x,p.y+size*.24,size*.17,size*.045,'#a87e2820');
  const glow=c.createRadialGradient(p.x,p.y+bob,0,p.x,p.y+bob,size*.36);glow.addColorStop(0,'#ffe99588');glow.addColorStop(1,'#ffe99500');oval(c,p.x,p.y+bob,size*.36,size*.36,glow);star(c,p.x,p.y+bob,r,reduced?0:Math.sin(time*.002+phase)*.04);
}
function drawRecentTrail(c,segments,center,size){
  c.save();c.lineCap='round';c.lineJoin='round';
  for(const {from,to,opacity} of segments){
    const a=center(from),b=center(to),dx=b.x-a.x,dy=b.y-a.y,angle=Math.atan2(dy,dx),length=Math.hypot(dx,dy);
    if(!length)continue;
    c.globalAlpha=opacity*.16;c.strokeStyle='#5c9997';c.lineWidth=Math.max(2,size*.13);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
    c.globalAlpha=opacity*.72;
    for(let i=0;i<3;i++){
      const t=(i+.5)/3,side=i%2?1:-1,offset=size*.045*side;
      c.save();c.translate(a.x+dx*t-dy/length*offset,a.y+dy*t+dx/length*offset);c.rotate(angle+Math.PI/2);
      const r=Math.max(.8,size*.034);oval(c,0,r*.35,r,r*.85,'#4d8381');
      for(const [x,y]of [[-.9,-.65],[0,-1.05],[.9,-.65]])oval(c,x*r,y*r,r*.37,r*.43,'#4d8381');
      c.restore();
    }
  }
  c.restore();
}
function bramble(c,x,y,size,time=0,reduced=false){
  c.save();c.translate(x,y);const r=size*.34,bob=reduced?0:Math.sin(time*.006)*size*.025;
  oval(c,0,r*.8,r*.9,r*.23,'#68518630');
  c.translate(0,bob);oval(c,0,0,r*1.24,r*1.24,'#c6a5e02b');
  const coat=c.createLinearGradient(0,-r,0,r);coat.addColorStop(0,'#dac1ed');coat.addColorStop(1,'#9471b5');
  for(let i=0;i<9;i++){const a=i*Math.PI*2/9;oval(c,Math.cos(a)*r*.64,Math.sin(a)*r*.64,r*.43,r*.43,coat);}
  oval(c,0,0,r*.88,r*.87,coat);oval(c,-r*.48,-r*.91,r*.2,r*.43,'#7c9e78',-.5);oval(c,r*.03,-r*1.04,r*.17,r*.32,'#a1bb89',.5);
  oval(c,0,r*.18,r*.65,r*.52,'#f7eddf');
  for(const side of [-1,1]){oval(c,side*r*.3,-r*.07,r*.095,r*.13,'#3e3553');oval(c,side*r*.3-r*.025,-r*.1,r*.027,r*.035,'#fffaf0');oval(c,side*r*.46,r*.25,r*.13,r*.08,'#dba0b0');oval(c,side*r*.38,r*.88,r*.2,r*.12,'#715586');}
  c.strokeStyle='#685078';c.lineWidth=Math.max(1,size*.025);c.lineCap='round';c.beginPath();c.arc(0,r*.23,r*.16,0,Math.PI);c.stroke();c.restore();
}
export function paintBramble(canvas){const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);bramble(c,canvas.width/2,canvas.height*.54,canvas.height*.88,0,true);}
function shadowSprite(c,x,y,size,creature,time,reduced){
  c.save();c.translate(x,y);const awake=creature.chaseMs>0,bob=reduced?0:Math.sin(time*.004)*size*.035;
  oval(c,0,size*.23,size*.3,size*.14,'#19112b88');
  const coat=c.createRadialGradient(-size*.1,-size*.16,0,0,0,size*.4);coat.addColorStop(0,awake?'#b59ce1':'#8c93bf');coat.addColorStop(1,'#443d68');
  oval(c,0,bob,size*.31,size*.32,coat);oval(c,-size*.2,-size*.22+bob,size*.1,size*.17,coat,-.5);oval(c,size*.2,-size*.22+bob,size*.1,size*.17,coat,.5);
  for(const side of [-1,1]){if(awake){oval(c,side*size*.11,bob,size*.06,size*.08,'#ffe2a4');oval(c,side*size*.11,bob,size*.025,size*.045,'#35304d');}else{c.strokeStyle='#d1c9ef';c.lineWidth=Math.max(1,size*.035);c.beginPath();c.arc(side*size*.11,-size*.03+bob,size*.065,0,Math.PI);c.stroke();}}
  c.fillStyle=awake?'#ffd08b':'#c1c3e8';c.font=`bold ${Math.max(9,size*.23)}px Meadow`;c.textAlign='center';c.fillText(creature.wakeMs?'!':awake?'': 'z',size*.2,-size*.43);c.restore();
}
export function paintShadowSprite(canvas){const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);shadowSprite(c,canvas.width/2,canvas.height*.58,canvas.height*.9,{chaseMs:1,wakeMs:0},0,true);}
export class MeadowRenderer{
  constructor(canvas){this.canvas=canvas;this.c=canvas.getContext('2d');this.layout=null;this.visual=null;this.motion=new MeadowMotion();this.pickups=[];this.terrain=null;new ResizeObserver(()=>this.resize()).observe(canvas);this.resize();}
  move(run,maze,from,to){this.motion.move(run,maze,from,to);}
  pause(){this.motion.pause();}
  pickup(cell,time){this.pickups.push({cell,time});this.pickups=this.pickups.slice(-6);}
  resize(){const r=this.canvas.getBoundingClientRect();this.w=r.width;this.h=r.height;this.dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(this.w*this.dpr);this.canvas.height=Math.round(this.h*this.dpr);this.c.setTransform(this.dpr,0,0,this.dpr,0,0);this.terrain=null;}
  cellAt(clientX,clientY){if(!this.layout)return -1;const rect=this.canvas.getBoundingClientRect(),{x,y,size,cols,rows}=this.layout,cx=Math.floor((clientX-rect.left-x)/size),cy=Math.floor((clientY-rect.top-y)/size);return cx>=0&&cy>=0&&cx<cols&&cy<rows?cy*cols+cx:-1;}
  center(cell){const {x,y,size,cols}=this.layout;return {x:x+(cell%cols+.5)*size,y:y+(Math.floor(cell/cols)+.5)*size};}
  draw(maze,run,{time=0,hint=[],trail=true,recentTrail=[],reduced=false,celebrate=false,active=true}={}){
    if(this.w<1||this.h<1)return;const c=this.c,w=this.w,h=this.h,theme=THEMES[Math.floor((run.level-1)/4)%3];
    const margin=Math.min(w<420?17:34,Math.max(15,Math.min(w,h)*.065)),size=Math.min((w-margin*2)/maze.cols,(h-margin*2)/maze.rows),x=(w-maze.cols*size)/2,y=(h-maze.rows*size)/2;
    if(size<=0)return;this.layout={x,y,size,cols:maze.cols,rows:maze.rows};
    // The detailed garden is painted once per maze/resize, not once per frame.
    if(!this.terrain||this.cachedMaze!==maze||this.cachedTheme!==theme){this.terrain=document.createElement('canvas');this.terrain.width=this.canvas.width;this.terrain.height=this.canvas.height;const base=this.terrain.getContext('2d');base.setTransform(this.dpr,0,0,this.dpr,0,0);terrain(base,w,h,maze,this.layout,theme);this.cachedMaze=maze;this.cachedTheme=theme;}
    c.clearRect(0,0,w,h);c.drawImage(this.terrain,0,0,w,h);
    if(trail&&hasFadingTrail(run.mode))drawRecentTrail(c,recentTrail,cell=>this.center(cell),size);
    if(trail&&!hasFadingTrail(run.mode))for(const cell of run.visited){if(cell===run.position||cell===maze.cells.length-1||cell===0)continue;const p=this.center(cell);oval(c,p.x-size*.065,p.y-size*.04,size*.03,size*.04,'#b79e6b66',-.3);oval(c,p.x+size*.065,p.y+size*.04,size*.03,size*.04,'#b79e6b66',-.3);}
    if(hint.length>1){c.beginPath();hint.forEach((cell,i)=>{const p=this.center(cell);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);});c.strokeStyle='#b6862c';c.lineWidth=Math.max(2,size*.055);c.lineCap='round';c.setLineDash([1,size*.17]);c.stroke();c.setLineDash([]);const p=this.center(hint.at(-1)),flutter=reduced?0:Math.sin(time*.012)*.5;oval(c,p.x-4,p.y-3,5+flutter,3.5,'#9482bc',-.4);oval(c,p.x+4,p.y-3,5+flutter,3.5,'#b7a3d6',.4);}
    for(const cell of run.stars?.spots||[])if(!run.stars.found.includes(cell))drawStar(c,this.center(cell),size,time,reduced,cell);
    const end=this.center(maze.cells.length-1);basket(c,end.x,end.y,size*.84);
    if(run.challenge?.hunter>=0){const p=this.center(run.challenge.hunter);bramble(c,p.x,p.y,size,time,reduced);}
    if(run.night)for(const creature of run.night.creatures){const p=this.center(creature.position);shadowSprite(c,p.x,p.y,size,creature,time,reduced);}
    const pose=this.motion.sample(run,maze,time,{reduced,active});this.visual={x:x+pose.x*size,y:y+pose.y*size};
    oval(c,this.visual.x,this.visual.y+size*.07,size*.33,size*.29,'#ffffff70');
    c.strokeStyle='#6b9a9b99';c.lineWidth=Math.max(1,size*.018);c.beginPath();c.ellipse(this.visual.x,this.visual.y+size*.07,size*.33,size*.29,0,0,Math.PI*2);c.stroke();
    drawCharacter(c,run.character,this.visual.x,this.visual.y,size*.76,reduced?0:time);
    if(run.stars&&run.stars.found.length===run.stars.spots.length){const p=this.visual;c.save();c.translate(p.x,p.y-size*.38);c.beginPath();c.moveTo(-size*.18,0);c.lineTo(-size*.22,-size*.14);c.lineTo(-size*.08,-size*.08);c.lineTo(0,-size*.23);c.lineTo(size*.08,-size*.08);c.lineTo(size*.22,-size*.14);c.lineTo(size*.18,0);c.closePath();c.fillStyle='#f2c24f';c.fill();c.strokeStyle='#b98c39';c.lineWidth=Math.max(1,size*.018);c.stroke();c.restore();}
    this.pickups=this.pickups.filter(p=>time-p.time<900);
    if(!reduced)for(const burst of this.pickups){const p=this.center(burst.cell),age=Math.max(0,(time-burst.time)/900);c.save();c.globalAlpha=1-age;for(let i=0;i<6;i++){const a=i*Math.PI/3;star(c,p.x+Math.cos(a)*size*age*.6,p.y+Math.sin(a)*size*age*.6-size*age*.3,size*.045*(1-age*.5),a+age);}c.fillStyle='#80571e';c.textAlign='center';c.font=`bold ${Math.max(11,size*.18)}px Meadow, sans-serif`;c.fillText('+25',p.x,p.y-size*(.32+age*.4));c.restore();}
    if(celebrate&&!reduced)for(let i=0;i<24;i++){const a=i*2.399,rr=(time*.025+i*31)%(Math.min(w,h)*.7);flower(c,w/2+Math.cos(a)*rr,h/2+Math.sin(a)*rr*.7,3.5,['#e4b85e','#d59785','#90ad81'][i%3],a);}
    if(run.night)this.nightScene(maze,run,time,reduced);
  }
  nightScene(maze,run,time,reduced){
    const c=this.c,{size}=this.layout,p=this.visual,pose=this.motion.pose,light=torchLight(run.night),angle=pose.angle;
    // A small held torch points the same way as the beam; an exhausted torch keeps only its ember.
    c.save();c.translate(p.x,p.y);c.rotate(angle);c.strokeStyle='#80532e';c.lineWidth=Math.max(2,size*.065);c.lineCap='round';c.beginPath();c.moveTo(size*.17,size*.16);c.lineTo(size*.36,size*.16);c.stroke();
    if(light.strength>0){const flicker=reduced?1:1+Math.sin(time*.008)*.06;oval(c,size*.38,size*.16,size*.1*flicker,size*.065,'#ffd48a');oval(c,size*.36,size*.16,size*.05,size*.035,'#fff3b8');}else oval(c,size*.36,size*.16,size*.035,size*.025,'#a86b43');c.restore();
    if(!this.darkness)this.darkness=document.createElement('canvas');
    if(this.darkness.width!==this.canvas.width||this.darkness.height!==this.canvas.height){this.darkness.width=this.canvas.width;this.darkness.height=this.canvas.height;}
    const mask=this.darkness.getContext('2d');mask.setTransform(this.dpr,0,0,this.dpr,0,0);mask.globalCompositeOperation='source-over';mask.fillStyle='#000';mask.fillRect(0,0,this.w,this.h);
    const key=[pose.x,pose.y,angle,Math.floor(run.night.fadeMs/100),size,this.dpr].join(':');
    // Cache a small, smoothly sampled light field. Idle frames reuse it; movement,
    // turning, resize and fade steps rebuild it at a bounded resolution.
    if(this.lightKey!==key||this.lightMaze!==maze){
      if(!this.torchGlow)this.torchGlow=document.createElement('canvas');
      const resolution=Math.max(64,Math.min(256,Math.ceil(light.range*size*this.dpr*2)));
      this.torchGlow.width=this.torchGlow.height=resolution;
      const glow=this.torchGlow.getContext('2d'),pixels=glow.createImageData(resolution,resolution),rays=lightPolygon(maze,run,light.range,light.halfAngle,false,pose),cos=Math.cos(angle),sin=Math.sin(angle),slope=Math.tan(light.halfAngle);
      for(let row=0;row<resolution;row++)for(let col=0;col<resolution;col++){
        const dx=((col+.5)/resolution*2-1)*light.range,dy=((row+.5)/resolution*2-1)*light.range,distance=Math.sqrt(dx*dx+dy*dy),forward=dx*cos+dy*sin,side=dy*cos-dx*sin;
        if(distance>=.42&&(forward<=0||Math.abs(side)>=forward*slope))continue;
        const offset=Math.atan2(side,forward);
        const index=Math.max(0,Math.min(rays.length-1,(offset/light.halfAngle+1)/2*(rays.length-1))),low=Math.floor(index),mix=index-low;
        const wallDistance=rays[low].wallDistance*(1-mix)+rays[Math.min(low+1,rays.length-1)].wallDistance*mix;
        pixels.data[(row*resolution+col)*4+3]=Math.round(torchIllumination(light,distance,offset,wallDistance)*255);
      }
      glow.putImageData(pixels,0,0);this.lightKey=key;this.lightMaze=maze;this.lightRange=light.range;
    }
    const radius=this.lightRange*size;mask.globalCompositeOperation='destination-out';mask.imageSmoothingEnabled=true;mask.drawImage(this.torchGlow,p.x-radius,p.y-radius,radius*2,radius*2);
    c.drawImage(this.darkness,0,0,this.w,this.h);
  }
}
const previewMaze=generate('tiny',1,23),previewStars=starSpots(previewMaze,'tiny',23);
let previewGarden;
export function paintWelcomeScene(canvas,character){
  if(!previewGarden){
    previewGarden=document.createElement('canvas');previewGarden.width=1280;previewGarden.height=1180;const c=previewGarden.getContext('2d');c.scale(2,2);
    c.save();c.beginPath();c.moveTo(66,144);c.bezierCurveTo(30,58,200,34,281,61);c.bezierCurveTo(387,15,589,69,575,191);c.bezierCurveTo(656,316,568,493,455,493);c.bezierCurveTo(350,568,130,544,83,431);c.bezierCurveTo(9,337,9,217,66,144);c.clip();
    scenery(c,640,590,THEMES[0],{x:112,y:108,size:100,cols:4,rows:4});c.restore();
    c.save();c.translate(320,280);c.rotate(-.09);c.translate(-320,-280);
    const layout={x:120,y:105,size:98,cols:4,rows:4};mazePaper(c,layout,previewMaze);hedges(c,previewMaze,layout,THEMES[0]);
    const center=cell=>({x:layout.x+(cell%4+.5)*98,y:layout.y+(Math.floor(cell/4)+.5)*98});
    c.strokeStyle='#c69a4855';c.lineWidth=3;c.setLineDash([1,12]);c.lineCap='round';c.beginPath();route(previewMaze).forEach((cell,i)=>{const p=center(cell);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);});c.stroke();c.setLineDash([]);
    for(const cell of previewStars)drawStar(c,center(cell),98,0,true);
    const end=center(15);basket(c,end.x,end.y,82);c.restore();
    for(const [x,y,s,a]of [[88,168,9,.2],[532,344,10,.7],[472,520,7,1],[180,74,8,0],[81,421,8,.5]]){leaf(c,x+5,y+9,s,-.5,'#7e9d6d');flower(c,x,y,s,'#fff9e5',a);}
  }
  const c=canvas.getContext('2d');c.save();c.setTransform(canvas.width/640,0,0,canvas.height/590,0,0);c.clearRect(0,0,640,590);c.drawImage(previewGarden,0,0,640,590);
  c.translate(320,280);c.rotate(-.09);c.translate(-320,-280);drawCharacter(c,character,169,154,98);c.restore();
}
