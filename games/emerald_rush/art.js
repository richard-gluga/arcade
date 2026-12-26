// Cached, locally authored environment materials. No textures are built in the frame loop.
export const TAU=Math.PI*2;
export const noise=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v);};
function surface(w,h){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return[canvas,canvas.getContext('2d')];}
function ellipse(c,x,y,rx,ry,fill,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();}
function stroke(c,points,color,width){c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
export function cliffTexture(){
 const [canvas,c]=surface(384,384);c.fillStyle='#88512f';c.fillRect(0,0,384,384);
 for(let row=0;row<6;row++)for(let col=0;col<6;col++){
  const x=col*64,y=row*64,id=row*6+col,dark=(col+row)%2,grad=c.createLinearGradient(x,y,x+64,y+64);
  grad.addColorStop(0,dark?'#a36a3c':'#c78c50');grad.addColorStop(.35,dark?'#925a35':'#bd7c44');grad.addColorStop(1,dark?'#7d482e':'#a66b3c');c.fillStyle=grad;c.fillRect(x,y,64,64);
  c.fillStyle='#f6ce8340';c.fillRect(x+1,y,62,2);c.fillStyle='#4f392b45';c.fillRect(x,y+62,64,2);
  for(let k=0;k<6;k++){const yy=y+7+k*9,xx=x+noise(id*31+k)*21;stroke(c,[[xx,yy],[xx+15,yy+noise(id+k)*2],[x+48+noise(k+id)*14,yy-1]],k%2?'#623f2c26':'#edbd7140',.6+noise(k)*1.5);}
  c.beginPath();c.moveTo(x+4,y+8);c.lineTo(x+30,y+4);c.lineTo(x+58,y+20);c.lineTo(x+43,y+24);c.closePath();c.fillStyle='#ffe3a012';c.fill();
  if(id%3===0)stroke(c,[[x+noise(id+2)*45,y],[x+27,y+13],[x+22,y+24],[x+35,y+30]],'#563c2c55',1);
 }
 for(let i=0;i<1800;i++){const x=noise(i+3)*384,y=noise(i+1200)*384;c.fillStyle=i%3?'#f7cb8520':'#422e251c';c.fillRect(x,y,1+noise(i+9)*3,.6+noise(i+19)*1.2);}
 return canvas;
}
function leaf(c,x,y,angle,length,width,light){
 c.save();c.translate(x,y);c.rotate(angle);const g=c.createLinearGradient(0,-width,0,width);g.addColorStop(0,light?'#b9dd57':'#5aad48');g.addColorStop(.48,light?'#6cab37':'#288641');g.addColorStop(.51,'#24713c');g.addColorStop(1,'#0d4e3a');
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(length*.25,-width,length*.7,-width*.8,length,0);c.bezierCurveTo(length*.65,width*.55,length*.24,width*.5,0,0);c.fillStyle=g;c.fill();stroke(c,[[2,0],[length*.5,-1],[length*.94,0]],'#d4e78365',.8);c.restore();
}
export function palmArt(seed=1){
 const [canvas,c]=surface(520,530);c.translate(255,516);
 const trunk=c.createLinearGradient(-30,0,40,0);trunk.addColorStop(0,'#62472f');trunk.addColorStop(.3,'#8c6135');trunk.addColorStop(.6,'#ce9e59');trunk.addColorStop(1,'#735130');
 c.beginPath();c.moveTo(-23,0);c.bezierCurveTo(-12,-95,40,-230,24,-306);c.lineTo(42,-307);c.bezierCurveTo(57,-217,6,-82,1,0);c.closePath();c.fillStyle=trunk;c.fill();
 for(let i=0;i<18;i++){const y=-i*17,x=-12+Math.sin(i/18*1.5)*46;stroke(c,[[x-7,y-3],[x+12,y-7]],'#edc67d95',2.1);stroke(c,[[x-9,y],[x+11,y-4]],'#4e3c2b70',1.4);}
 c.translate(31,-300);
 for(let f=0;f<9;f++){
  const angle=-Math.PI+.1+f*.36,curl=.4+noise(f+seed)*.5,length=145+noise(f+seed*10)*75;
  c.save();c.rotate(angle);const points=[];
  for(let j=0;j<=17;j++){const t=j/17,x=t*length,y=Math.sin(t*1.7)*(-38)+t*t*65*curl;points.push([x,y]);if(j>0&&j<17){const len=(Math.sin(t*Math.PI)**.6)*(40+length*.13);leaf(c,x,y,.85-t*.5,len,5+Math.sin(t*Math.PI)*6,f%3===0);leaf(c,x,y,-.85-t*.1,len*.92,5+Math.sin(t*Math.PI)*6,f%3===0);}}
  stroke(c,points,'#a7ce57',2);c.restore();
 }
 for(const [x,y,s]of [[-7,5,15],[15,12,13],[5,-3,12]]){const g=c.createRadialGradient(x-4,y-5,1,x,y,s);g.addColorStop(0,'#b4934e');g.addColorStop(.5,'#80633a');g.addColorStop(1,'#3f4830');ellipse(c,x,y,s,s*1.12,g);}
 return canvas;
}
export function foliageArt(kind='fern',seed=1){
 const [canvas,c]=surface(256,160);c.translate(128,150);
 if(kind==='flowers'){
  for(let i=0;i<5;i++){const x=(i-2)*34,y=-32-noise(i+seed)*60;stroke(c,[[x*.6,0],[x-6,y*.5],[x,y]],'#285d34',3);leaf(c,x-3,y*.45,-.6,25,7,true);leaf(c,x-3,y*.6,-2.6,23,7,false);
   for(let k=0;k<9;k++){const a=k/9*TAU;const fill=c.createRadialGradient(x,y,3,x+Math.cos(a)*12,y+Math.sin(a)*12,16);fill.addColorStop(0,'#ef9d36');fill.addColorStop(.4,seed%2?'#ffd655':'#f6909b');fill.addColorStop(1,seed%2?'#fff2b7':'#ffd1b6');ellipse(c,x+Math.cos(a)*13,y+Math.sin(a)*13,11,5,fill,a);}
   ellipse(c,x,y,7,7,'#734b2a');ellipse(c,x-2,y-2,4,3,'#b38038');for(let k=0;k<8;k++)ellipse(c,x+Math.cos(k)*4,y+Math.sin(k)*4,.8,.8,'#f4c55f');
  }
 }else{
  for(let i=0;i<11;i++){const a=-Math.PI+.15+i*.28,len=60+noise(i+seed)*62;for(let j=1;j<9;j++){const t=j/9,x=Math.cos(a)*len*t,y=Math.sin(a)*len*t;leaf(c,x,y,a+.65,30*(1-t)+8,6,!!(i%3));leaf(c,x,y,a-.65,30*(1-t)+8,6,!!(i%3));}stroke(c,[[0,0],[Math.cos(a)*len,Math.sin(a)*len]],'#9ebd4e',1.2);}
 }
 return canvas;
}
export function ringArt(){
 const [canvas,c]=surface(80,88);c.translate(40,44);const glow=c.createRadialGradient(0,0,14,0,0,38);glow.addColorStop(0,'#fff2a100');glow.addColorStop(.5,'#ffcd5924');glow.addColorStop(1,'#ffde5900');c.fillStyle=glow;c.fillRect(-40,-44,80,88);
 c.lineWidth=9;c.strokeStyle='#9d5b12';c.beginPath();c.ellipse(1,2,16,21,0,0,TAU);c.stroke();const gold=c.createLinearGradient(-20,-24,20,24);gold.addColorStop(0,'#fffde0');gold.addColorStop(.25,'#ffe38b');gold.addColorStop(.48,'#ffb91e');gold.addColorStop(.7,'#f49b11');gold.addColorStop(.85,'#ffe99c');gold.addColorStop(1,'#9f6113');c.strokeStyle=gold;c.lineWidth=7;c.beginPath();c.ellipse(0,0,16,21,0,0,TAU);c.stroke();c.strokeStyle='#fffde4';c.lineWidth=2;c.beginPath();c.ellipse(-1,-1,16,21,0,Math.PI*1.02,Math.PI*1.55);c.stroke();return canvas;
}
export class Artwork{
 constructor(theme='coast',shared=null){
  this.background=null;this.hero=null;this.errors=[];this.theme=theme;
  const assets={coast:['palm-coast-painted','tropical-props','sandstone'],crystal:['crystal-hollow-painted','crystal-props','crystal-basalt'],citadel:['sunset-citadel-painted','citadel-props','citadel-sandstone'],aurora:['aurora-summit-painted','aurora-props','aurora-terrain'],cinder:['cinder-foundry-painted','cinder-props','cinder-terrain'],orbit:['orbit-gardens-painted','orbit-props','orbit-terrain']}[theme];
  const boss={coast:'tidebreaker',crystal:'prism-warden',citadel:'sunsteel-roc',aurora:'frosthorn',cinder:'furnace-hydra',orbit:'orbit-lotus'}[theme];
  this.ready=Promise.all([this.load('background','./assets/'+assets[0]+'.webp'),shared?shared.ready.then(()=>{this.hero=shared.hero;this.frames=shared.frames;this.superHero=shared.superHero;this.superFrames=shared.superFrames;this.effects=shared.effects;this.effectsFrames=shared.effectsFrames;this.beacons=shared.beacons;this.beaconsFrames=shared.beaconsFrames;this.patrol=shared.patrol;this.patrolFrames=shared.patrolFrames;}):Promise.all([this.load('hero','./assets/hero-atlas.webp'),this.load('superHero','./assets/super-hero-atlas.webp'),this.load('effects','./assets/combat-effects.webp'),this.load('beacons','./assets/arena-beacons.webp'),this.load('patrol','./assets/patrol-crabs.webp')]),this.load('props','./assets/'+assets[1]+'.webp'),this.load('cliff','./assets/'+assets[2]+'.webp'),this.load('boss','./assets/boss-'+boss+'.webp'),['aurora','cinder','orbit'].includes(theme)?this.load('encounters','./assets/'+theme+'-encounters.webp'):null]);
  this.palms=shared?.palms||[palmArt(2),palmArt(9)];this.fern=shared?.fern||foliageArt();this.flowers=shared?.flowers||[foliageArt('flowers',1),foliageArt('flowers',2)];this.ring=shared?.ring||ringArt();
 }
 load(key,url){return new Promise(resolve=>{const image=new Image();image.decoding='async';image.onload=()=>{this[key]=image;if(key==='hero')this.frames=this.spriteFrames(image,4,2);if(key==='superHero')this.superFrames=this.spriteFrames(image,4,2);if(['props','boss','encounters','effects','beacons','patrol'].includes(key))this[key+'Frames']=this.spriteFrames(image,2,2,key==='effects'?[[0,0,.48,.56],[.48,0,.52,.46],[0,.56,.6,.44],[.6,.46,.4,.54]]:null);resolve(true);};image.onerror=()=>{this.errors.push(key);resolve(false);};image.src=new URL(url,import.meta.url).href;});}
 spriteFrames(image,columns,rows,regions=null){
  const [canvas,c]=surface(image.naturalWidth,image.naturalHeight);c.drawImage(image,0,0);const pixels=c.getImageData(0,0,canvas.width,canvas.height).data,frames=[];
  // Locate the actual transparent gutter; painted poses need not end on an exact pixel midpoint.
  let split=Math.round(canvas.height/2);outer:for(let d=0;d<canvas.height*.28;d++)for(const y of [Math.round(canvas.height/2)+d,Math.round(canvas.height/2)-d]){let clear=true;for(let x=0;x<canvas.width;x++)if(pixels[(y*canvas.width+x)*4+3]>40){clear=false;break;}if(clear){split=y;break outer;}}
  // Scenery and boss poses have differently proportioned silhouettes. Read the
  // transparent vertical gutter separately in each row so a wide wing or root
  // cannot leak into its neighbor. Hero animation retains its regular 4 columns.
  const gutters=[canvas.width/2,canvas.width/2];
  if(columns===2)for(let row=0;row<2;row++){const ya=row?split:0,yb=row?canvas.height:split;outer:for(let d=0;d<canvas.width*.18;d++)for(const x of [Math.round(canvas.width/2)+d,Math.round(canvas.width/2)-d]){let clear=true;for(let y=ya;y<yb;y++)if(pixels[(y*canvas.width+x)*4+3]>40){clear=false;break;}if(clear){gutters[row]=x;break outer;}}}
  for(let i=0;i<columns*rows;i++){const row=Math.floor(i/columns),cell=regions?.[i],x0=cell?Math.round(cell[0]*canvas.width):columns===2?(i%2?gutters[row]:0):Math.round(i%columns*canvas.width/columns),x1=cell?Math.round((cell[0]+cell[2])*canvas.width):columns===2?(i%2?canvas.width:gutters[row]):Math.round((i%columns+1)*canvas.width/columns),y0=cell?Math.round(cell[1]*canvas.height):i<columns?0:split,y1=cell?Math.round((cell[1]+cell[3])*canvas.height):i<columns?split:canvas.height;let left=x1,right=x0,top=y1,bottom=y0;
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(pixels[(y*canvas.width+x)*4+3]>40){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
   let baseLeft=right,baseRight=left;for(let y=Math.max(top,bottom-Math.ceil((bottom-top)*.025));y<=bottom;y++)for(let x=left;x<=right;x++)if(pixels[(y*canvas.width+x)*4+3]>40){baseLeft=Math.min(baseLeft,x);baseRight=Math.max(baseRight,x);}
   frames.push({x:left,y:top,w:right-left+1,h:bottom-top+1,anchor:(baseLeft+baseRight)/2-left});
  }return frames;
 }
}
