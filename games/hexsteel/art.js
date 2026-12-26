import {installation,drawOperations,drawSkill} from './operations-art.js';
import {UNITS,mapFor,headquarters,key,fixedPropertyCount} from './data.js';
import {visible,visibleTiles,cargoAmount,terrainAt} from './engine.js';
import {CARGO_CAP} from './industry.js';
import {artwork,artRevision,sprite,cover} from './art-assets.js';
export {artReady} from './art-assets.js';
const TAU=Math.PI*2;let activeMap=mapFor('frontier'),activeProperties=new Map(),activeEdits=new Map(),editKey='';
// Atlas order is explicit: changing the data catalogue's order must not change unit artwork.
const unitOrder=['adept','mage','scout','guardian','titan','mortar','siege','sentinel','aegis','supply','gunship','lifter','fighter','bomber','frigate','dreadnought','submarine','barge'];
const teamColors=['#7df0bc','#ff796b'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const hash=(x,y=0)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);};
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();}
function line(c,points,color,width=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}

const wet=t=>['water','shoal','port','bridge'].includes(t);
const road=t=>['road','bridge','city','factory','hq','airport','refinery'].includes(t);
function terrain(x,y){return activeProperties.get(key(x,y))?.type||activeEdits.get(key(x,y))||activeMap.tiles[y]?.[x];}

export function drawCrystals(c,x,y,size=54,time=0,remaining=18000){
 c.save();c.translate(x,y);c.scale(size/64,size/64);if(reduced.matches)time=0;
 ellipse(c,0,16,27,11,'#092d36b0');ellipse(c,0,15,23,8,'#547c8444');
 if(!remaining){line(c,[[-17,17],[-7,12],[2,18],[14,12],[22,17]],'#8aa8ae88',2);c.restore();return;}
 glow(c,0,1,36,'#45d9e539');const fullness=Math.min(1,remaining/6000);
 for(const [sx,sy,h,w,angle]of [[-15,8,25,8,-.27],[15,9,30,9,.28],[0,10,43,12,0]]){
  c.save();c.translate(sx,sy);c.rotate(angle);c.scale(.75+fullness*.25,.75+fullness*.25);
  const shine=c.createLinearGradient(-w,-h,w,4);shine.addColorStop(0,'#e8fff4');shine.addColorStop(.42,'#62e5ea');shine.addColorStop(1,'#33739c');
  c.beginPath();c.moveTo(0,-h);c.lineTo(w,-h*.5);c.lineTo(w*.75,0);c.lineTo(0,6);c.lineTo(-w*.8,0);c.lineTo(-w,-h*.5);c.closePath();c.fillStyle=shine;c.fill();c.strokeStyle='#a6fff0';c.lineWidth=.8;c.stroke();
  c.beginPath();c.moveTo(0,-h);c.lineTo(0,6);c.lineTo(w*.75,0);c.lineTo(w,-h*.5);c.closePath();c.fillStyle='#1d78a17d';c.fill();line(c,[[-w,-h*.5],[0,-h*.65],[w,-h*.5]],'#dcfff5bb',.8);c.restore();
 }
 if(!reduced.matches)for(let i=0;i<3;i++){const a=time*.8+i*2.1;ellipse(c,Math.cos(a)*25,Math.sin(a)*12-10,1.2,1.2,'#d7fff6c0');}
 c.restore();
}
export function drawStructure(c,type,team,x,y,size=64){c.save();c.translate(x-size/2,y-size/2);c.scale(size/64,size/64);property(c,{type,owner:team});c.restore();}

export function drawUnit(c,type,team,x,y,size=50,time=0,{ghost=false,spent=false,flip=false,shadow=true,moving=false,phase=0,opacity=1,kind='regular'}={}) {
  if(kind==='shield'){installation(c,x,y,size,reduced.matches?0:time);return;}if(kind==='boss-core')size*=1.28;
  const d=UNITS[type],color=teamColors[team],air=d.mobility==='air';
  c.save();c.translate(x,y);
  const pulse=time*(moving?12:2.2)+phase,foot=d.mobility==='foot',sea=['sea','landing'].includes(d.mobility);
  const bob=reduced.matches?0:air?Math.sin(pulse)*size*.035:moving?Math.abs(Math.sin(pulse))*size*(foot?.048:.018):Math.sin(pulse)*size*(foot?.018:sea?.014:.008);
  if(!reduced.matches){c.rotate(Math.sin(pulse*.7)*((moving&&foot)?.045:sea?.025:.012));if(!moving&&foot)c.scale(1+Math.sin(pulse)*.008,1+Math.sin(pulse)*.018);}
  c.globalAlpha*=opacity;if(shadow){ellipse(c,size*.05,size*.34,size*.34,size*.11,'#03191666');ellipse(c,0,size*.35,size*.24,size*.065,'#02161755');}
  c.globalAlpha=(ghost?.42:spent?.64:1)*opacity;
  c.translate(0,bob-(air?size*.07:0));if(flip)c.scale(-1,1);
  const scale=d.mobility==='foot'?.84:type==='titan'?1.06:1;
  if(!sprite(c,team?'dominion':'covenant',unitOrder.indexOf(type),0,-size*.035,size*scale)){
    // Readable loading/offline token; original unit art replaces it as soon as decoded.
    ellipse(c,0,0,size*.28,size*.28,'#122b35');c.strokeStyle=color;c.lineWidth=2;c.stroke();
    c.fillStyle=color;c.font=`bold ${size*.18}px DM,sans-serif`;c.textAlign='center';c.fillText(d.role.slice(0,2).toUpperCase(),0,size*.06);
  }
  if(!reduced.matches){
    if(team===0){for(let i=0;i<3;i++){const a=pulse*.45+i*2.1;ellipse(c,Math.cos(a)*size*.24,-size*.08+Math.sin(a)*size*.3,size*.012,size*.012,'#b8ffe5b0');}}
    else{const flicker=.35+.25*Math.sin(pulse*1.4);c.globalAlpha*=flicker;c.fillStyle='#83e9ff';c.fillRect(-size*.15,-size*.04,size*.3,size*.012);}
  }
  c.restore();
}

const materialCanvases=[];
function material(c,index){
  if(!artwork.materials)return null;
  if(!materialCanvases[index]){
    const tile=document.createElement('canvas'),size=[128,128,256,192,64,128][index];tile.width=size;tile.height=size;
    const img=artwork.materials,sw=img.width/3,sh=img.height/2;
    tile.getContext('2d').drawImage(img,index%3*sw,Math.floor(index/3)*sh,sw,sh,0,0,size,size);materialCanvases[index]=tile;
  }
  return c.createPattern(materialCanvases[index],'repeat');
}
function groundTexture(){
  const {width:WIDTH,height:HEIGHT}=activeMap,BW=WIDTH*64,BH=HEIGHT*64;
  const canvas=document.createElement('canvas');canvas.width=BW*2;canvas.height=BH*2;const c=canvas.getContext('2d');c.scale(2,2);
  c.fillStyle='#48634b';c.fillRect(0,0,BW,BH);const grass=material(c,0);
  if(grass){c.globalAlpha=.64;c.fillStyle=grass;c.fillRect(0,0,BW,BH);c.globalAlpha=1;}
  for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){
    const t=terrain(x,y);
    if(wet(t)){
      c.fillStyle=t==='shoal'||t==='port'?'#4b9c97':'#174b67';c.fillRect(x*64,y*64,64,64);
      const pattern=material(c,t==='shoal'||t==='port'?3:2);if(pattern){c.globalAlpha=t==='shoal'?.62:.51;c.fillStyle=pattern;c.fillRect(x*64,y*64,64,64);c.globalAlpha=1;}
    }else if(t==='forest'){
      const forest=material(c,1);if(forest){c.globalAlpha=.5;c.fillStyle=forest;c.fillRect(x*64,y*64,64,64);c.globalAlpha=1;}
    }
  }
  for(let i=0;i<30;i++){const x=hash(i,1)*BW,y=hash(i,2)*BH;glow(c,x,y,70+hash(i,3)*100,i%3?'#0e383722':'#f6d47516');}
  return canvas;
}
let ground,groundVersion=-1;
const shadows=[];
function castShadow(c,index,x,y,size){
  if(!artwork.environment)return;
  if(!shadows[index]){const tile=document.createElement('canvas');tile.width=256;tile.height=256;const ctx=tile.getContext('2d');sprite(ctx,'environment',index,128,128,256);ctx.globalCompositeOperation='source-in';ctx.fillStyle='#061e26';ctx.fillRect(0,0,256,256);shadows[index]=tile;}
  c.save();c.translate(x+4,y);c.transform(1,0,-.6,-.4,0,0);c.globalAlpha=.27;c.drawImage(shadows[index],-size/2,-size,size,size);c.restore();
}
function roadShape(c,x,y,width,color){
  c.strokeStyle=color;c.lineWidth=width;c.lineCap='square';c.lineJoin='round';c.beginPath();
  let neighbors=0;
  for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1]])if(road(terrain(x+dx,y+dy))){c.moveTo(32,32);c.lineTo(32+dx*33,32+dy*33);neighbors++;}
  if(!neighbors){c.moveTo(10,32);c.lineTo(54,32);}c.stroke();
}
function shoreline(c,x,y,time=0,animated=false){
  if(!wet(terrain(x,y)))return;
  for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1]]){
    const t=terrain(x+dx,y+dy);if(!t||wet(t))continue;
    c.save();c.translate(32,32);c.rotate(dx===-1?0:dx===1?Math.PI:dy===-1?Math.PI/2:-Math.PI/2);
    if(!animated){
      const sand=c.createLinearGradient(-32,0,-15,0);sand.addColorStop(0,'#b9ac74');sand.addColorStop(.24,'#969e6ca0');sand.addColorStop(1,'#4f9b9200');c.fillStyle=sand;c.fillRect(-32,-32,20,64);
      c.beginPath();c.moveTo(-33,-33);for(let k=0;k<=16;k++){const yy=k*4-32,xx=-30+Math.sin((yy+y*64)*.16+x)*1.6+hash(k+x,y)*1.6;c.lineTo(xx,yy);}c.lineTo(-33,33);c.closePath();c.fillStyle='#475a3c';c.fill();
      c.beginPath();for(let k=0;k<=16;k++){const yy=k*4-32,xx=-29+Math.sin((yy+y*64)*.16+x)*1.6+hash(k+x,y)*1.6;k?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.strokeStyle='#c4bf8766';c.lineWidth=1.5;c.stroke();
      for(let k=0;k<3;k++){const yy=hash(k+x*3,y)*60-30,xx=-30+hash(k,y)*2;ellipse(c,xx+1,yy+1,1.8,2.2,'#122f3599');ellipse(c,xx,yy,1.8,1.6,'#a2a580');}

    }else{
      c.beginPath();for(let k=0;k<=16;k++){const yy=k*4-32,xx=-25+Math.sin(yy*.18+time*1.3+x+y)*1.8;k?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.strokeStyle='#b4f3d53b';c.lineWidth=1;c.stroke();
    }c.restore();
  }
}
function bridge(c){
  c.fillStyle='#061f3044';c.fillRect(0,19,64,38);
  const g=c.createLinearGradient(0,13,0,50);g.addColorStop(0,'#e0d6ae');g.addColorStop(.3,'#bdb38e');g.addColorStop(1,'#8e907a');c.fillStyle=g;c.fillRect(0,17,64,33);const stone=material(c,4);if(stone){c.fillStyle=stone;c.fillRect(0,17,64,33);}
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){c.strokeStyle='#59685170';c.lineWidth=.7;c.strokeRect(i*16-(j%2)*8,18+j*10,16,10);}
  for(const y of [15,49]){line(c,[[0,y+3],[64,y+3]],'#2a4944',4);line(c,[[0,y],[64,y]],'#e0d6a8',3);for(let x=5;x<64;x+=18){c.fillStyle='#435e55';c.fillRect(x-2,y-3,5,7);c.fillStyle='#ede2b4';c.fillRect(x-2,y-4,5,3);}}
}
function property(c,p){
  const color=p.owner<0?'#e4c783':teamColors[p.owner];
  ellipse(c,32,43,27,13,'#071d2366');
  c.fillStyle='#394f4488';c.fillRect(5,7,54,52);c.strokeStyle=color+'77';c.lineWidth=1;c.strokeRect(5,7,54,52);
  const indices=p.owner===1?{hq:7,factory:8,airport:9,port:10,city:11,refinery:8}:{hq:3,factory:4,airport:5,port:6,city:2,refinery:4};
  const size=p.type==='hq'?78:p.type==='city'?62:68;
  if(!sprite(c,'environment',indices[p.type],32,p.type==='hq'?25:30,size)){
    c.fillStyle=color;c.fillRect(17,14,30,34);
  }
  if(p.type==='refinery'){ellipse(c,33,36,18,8,'#071c2bbd');drawCrystals(c,33,27,34,0);line(c,[[10,42],[10,34],[17,30]],'#8ff8e5',1.5);line(c,[[54,42],[54,34],[48,30]],'#8ff8e5',1.5);}
  // Ownership remains explicit even while a unit occupies the property.
  c.fillStyle='#0b2028';c.fillRect(4,49,23,12);c.fillStyle=color;c.fillRect(5,50,3,10);
  c.font='bold 8px DM,sans-serif';c.textAlign='left';c.fillText(p.type==='hq'?'HQ':p.type==='factory'?'F':p.type==='airport'?'A':p.type==='port'?'P':p.type==='refinery'?'R':'C',11,59);
}
function environmentLayer(properties){
  const {width:WIDTH,height:HEIGHT}=activeMap,BW=WIDTH*64,BH=HEIGHT*64;
  const groundKey=activeMap.id+editKey+artRevision+properties.map(p=>`${p.x},${p.y},${p.type}`).join(';');
  if(groundVersion!==groundKey){ground=groundTexture();groundVersion=groundKey;}const canvas=document.createElement('canvas');canvas.width=BW*2;canvas.height=BH*2;
  const c=canvas.getContext('2d');c.drawImage(ground,0,0);c.scale(2,2);c.lineJoin='round';
  for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){
    const t=terrain(x,y);c.save();c.translate(x*64,y*64);shoreline(c,x,y);
    if(t==='road'){
      roadShape(c,x,y,37,'#172f2c80');roadShape(c,x,y,33,'#859073');roadShape(c,x,y,29,material(c,4)||'#b6b18d');
      roadShape(c,x,y,29,'#c9c3a12b');
    }else if(t==='bridge')bridge(c);
    if(t==='ice'){c.fillStyle='#74bacacb';c.fillRect(0,0,64,64);for(let i=0;i<6;i++)line(c,[[i*13,0],[i*9+12,29],[i*12,64]],'#d3fcff99',1.2);}
    if(t==='rubble'||t==='fire'){c.fillStyle=t==='fire'?'#45362d':'#777969';c.fillRect(0,0,64,64);for(let i=0;i<13;i++){c.fillStyle=i%2?'#a6a18b':'#4e5b59';c.fillRect(hash(i,x)*56,hash(i,y)*56,5+hash(i,5)*7,4);}}
    if(t==='barricade'){c.fillStyle='#344b4b';c.fillRect(6,10,52,42);for(let i=0;i<3;i++){c.fillStyle=i%2?'#a6b6ae':'#78948e';c.fillRect(8+i*3,12+i*12,48-i*5,8);}line(c,[[10,10],[55,52]],'#dad39d',2);}
    if(!wet(t)&&!road(t))for(let i=0;i<8;i++){
      const px=hash(x*71+i,y*19)*64,py=hash(x*83,y*17+i)*64,r=hash(i+x,y);
      if(r>.93){ellipse(c,px,py,2.1,1.4,'#263c2f77');ellipse(c,px-.4,py-.6,1.5,.9,'#b9ba8a88');}
      else{line(c,[[px-1,py+2],[px,py-1],[px+2,py+1]],r>.7?'#d2cd8d55':'#233d2744',.65);}
    }
    c.restore();
  }
  for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){const t=terrain(x,y);if(t==='forest'||t==='mountain')castShadow(c,t==='forest'?0:1,x*64+30,y*64+50,t==='forest'?68:78);}
  for(const p of properties){const index=p.owner===1?{hq:7,factory:8,airport:9,port:10,city:11,refinery:8}[p.type]:{hq:3,factory:4,airport:5,port:6,city:2,refinery:4}[p.type];castShadow(c,index,p.x*64+30,p.y*64+50,p.type==='hq'?84:67);}
  // Long shadows are beneath all props. Props can rise above a square without moving its hit area.
  for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){
    const t=terrain(x,y);if(!['forest','mountain'].includes(t))continue;
    c.save();c.translate(x*64,y*64);ellipse(c,39,45,t==='forest'?27:25,13,'#102c2b66');
    sprite(c,'environment',t==='forest'?0:1,31,t==='forest'?27:25,t==='forest'?75:79);c.restore();
  }
  for(const p of properties){c.save();c.translate(p.x*64,p.y*64);property(c,p);c.restore();}
  const light=c.createLinearGradient(0,0,BW,BH);light.addColorStop(0,'#ffe4a712');light.addColorStop(.5,'#fff7d000');light.addColorStop(1,'#092e4c20');c.fillStyle=light;c.fillRect(0,0,BW,BH);
  return canvas;
}
function corners(c,x,y,size,color,width=2){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();const k=10;
  for(const [a,b,dx,dy]of [[x,y,1,1],[x+size,y,-1,1],[x,y+size,1,-1],[x+size,y+size,-1,-1]]){c.moveTo(a+dx*k,b);c.lineTo(a,b);c.lineTo(a,b+dy*k);}c.stroke();
}
export class Renderer{
 constructor(canvas){this.canvas=canvas;this.c=canvas.getContext('2d');this.zoom=1;this.pan={x:0,y:0};this.camera={x:0,y:0,tile:50};this.map=mapFor('frontier');this.effects=[];this.skills=[];this.effectTime=0;this.layer=null;this.layerKey='';this.resize();}
 resize(){const r=this.canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);this.w=r.width;this.h=r.height;this.canvas.width=Math.round(r.width*dpr);this.canvas.height=Math.round(r.height*dpr);this.dpr=dpr;}
 coordinates(x,y){return{x:Math.floor((x-this.camera.x)/this.camera.tile),y:Math.floor((y-this.camera.y)/this.camera.tile)};}
 screen(x,y){return{x:this.camera.x+(x+.5)*this.camera.tile,y:this.camera.y+(y+.5)*this.camera.tile};}
 setMap(s){this.map=mapFor(s);}
 updateCamera(){const {width,height}=this.map,base=Math.max(5,Math.min((this.w-40)/width,(this.h-70)/height)),tile=base*this.zoom;this.pan.x=Math.max(-width*tile/2,Math.min(width*tile/2,this.pan.x));this.pan.y=Math.max(-height*tile/2,Math.min(height*tile/2,this.pan.y));this.camera={x:(this.w-width*tile)/2+this.pan.x,y:(this.h-height*tile)/2+this.pan.y,tile};}
 fit(){this.zoom=1;this.pan={x:0,y:0};this.updateCamera();}
 focus(x,y){this.updateCamera();const tile=this.camera.tile;this.pan={x:-(x+.5-this.map.width/2)*tile,y:-(y+.5-this.map.height/2)*tile};this.updateCamera();}
 advanceEffects(dt){this.effectTime+=dt;}
 clearEffects(){this.effects=[];this.skills=[];}
 effect(x,y,text,color='#f5dda4'){this.effects.push({x,y,text,color,born:this.effectTime});}
 skill(result){this.skills.push({...result,born:this.effectTime});if(this.skills.length>8)this.skills.shift();}
 draw(s,{selected=null,hover=null,moves=new Map(),targets=[],time=0,preview=false,unloads=[],route=null,movement=null,buildPlan=null,buildTiles=[],abilityPlan=null,abilityTiles=[]}={}){
  this.setMap(s);activeMap=this.map;activeEdits=new Map((s.ops?.edits||[]).map(p=>[key(p.x,p.y),p.type]));editKey=(s.ops?.seed||0)+':'+[...activeEdits].map(p=>p.join(':')).join(';');const sight=visibleTiles(s,s.player),properties=s.properties.filter((p,i)=>i<fixedPropertyCount(s)||preview||sight.has(key(p.x,p.y)));activeProperties=new Map(properties.map(p=>[key(p.x,p.y),p]));const {width:WIDTH,height:HEIGHT}=this.map,BW=WIDTH*64,BH=HEIGHT*64;
  const c=this.c;if(!this.w||!this.h)return;if(reduced.matches)time=0;
  c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,this.w,this.h);
  c.fillStyle='#08151d';c.fillRect(0,0,this.w,this.h);
  if(artwork.sundering){c.globalAlpha=.12;cover(c,artwork.sundering,0,0,this.w,this.h);c.globalAlpha=1;}
  this.updateCamera();const {x:ox,y:oy,tile}=this.camera;
  const cacheKey=s.map+':'+editKey+':'+artRevision+':'+properties.map(p=>`${p.x},${p.y},${p.type},${p.owner}`).join(';');
  if(this.layerKey!==cacheKey){this.layer=environmentLayer(properties);this.layerKey=cacheKey;}
  c.save();c.translate(ox,oy);c.scale(tile/64,tile/64);
  c.shadowColor='#0009';c.shadowBlur=24;c.fillStyle='#081b23';c.fillRect(-6,-6,BW+12,BH+23);c.shadowBlur=0;
  const wall=c.createLinearGradient(0,BH,0,BH+17);wall.addColorStop(0,'#586452');wall.addColorStop(1,'#1c3030');c.fillStyle=wall;c.fillRect(0,BH,BW,15);
  line(c,[[0,BH+15],[BW,BH+15]],'#ccbd7933',2);
  c.drawImage(this.layer,0,0,BW,BH);
  const deposits=new Map((s.industry?.deposits||[]).map(n=>[key(n.x,n.y),n]));
  for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){
    const t=terrain(x,y);c.save();c.translate(x*64,y*64);
    if(wet(t)&&t!=='bridge'){
      for(let i=0;i<5;i++){
        const py=8+i*12+Math.sin(time*.6+x+i)*2,px=(hash(x*7+i,y)*70+time*(i%2?1.3:-1)+640)%64;
        line(c,[[px-8,py],[px-3,py-1],[px+4,py],[px+8,py-1]],'#b4ead220',.7);
      }shoreline(c,x,y,time,true);
    }
    c.strokeStyle='#e4edb213';c.lineWidth=.65;c.strokeRect(0,0,64,64);
    if(!preview&&!sight.has(key(x,y))){c.fillStyle='#091527ed';c.fillRect(0,0,64,64);c.strokeStyle='#819ea51b';c.strokeRect(0,0,64,64);if(!reduced.matches){const fog=c.createLinearGradient(0,0,64,64);fog.addColorStop(0,'#33445816');fog.addColorStop(1,'#13213205');c.fillStyle=fog;c.fillRect(0,0,64,64);}}
    const deposit=deposits.get(key(x,y));if(deposit&&(preview||sight.has(key(x,y)))){drawCrystals(c,32,34,54,time,deposit.remaining);c.fillStyle='#062432ed';c.fillRect(14,51,36,11);c.fillStyle=deposit.remaining?'#b8fff2':'#91a5ad';c.font='bold 8px DM,sans-serif';c.textAlign='center';c.fillText(deposit.remaining?`${Math.ceil(deposit.remaining/1000)}k`:'EMPTY',32,59);}
    if(moves.has(key(x,y))){
      c.fillStyle='#45efb345';c.fillRect(1,1,62,62);c.strokeStyle='#baffdf9c';c.lineWidth=1.4;c.strokeRect(1,1,62,62);
      c.strokeStyle='#aaffdb';c.lineWidth=3.2;c.beginPath();
      for(const [dx,dy,ax,ay,bx,by]of [[-1,0,1,1,1,63],[1,0,63,1,63,63],[0,-1,1,1,63,1],[0,1,1,63,63,63]])if(!moves.has(key(x+dx,y+dy))){c.moveTo(ax,ay);c.lineTo(bx,by);}c.stroke();
      ellipse(c,32,32,3,3,'#dcffebbe');
    }
    if(targets.some(u=>u.x===x&&u.y===y)){c.fillStyle='#ff5b4d30';c.fillRect(1,1,62,62);corners(c,2,2,60,'#ffac8c',2);}
    if(unloads.some(u=>u.x===x&&u.y===y)){c.fillStyle='#c7b3ff55';c.fillRect(2,2,60,60);}
    if(buildTiles.some(p=>p.x===x&&p.y===y)){c.fillStyle='#67d9ff42';c.fillRect(1,1,62,62);corners(c,2,2,60,'#a5eaff',2.5);c.fillStyle='#d0f4ff';c.font='bold 18px DM,sans-serif';c.textAlign='center';c.fillText('+',32,38);}
    c.restore();
  }
  drawOperations(c,s,time,sight,abilityTiles,abilityPlan);
  for(const site of s.industry?.sites||[])if(preview||sight.has(key(site.x,site.y))){
   const x=site.x*64,y=site.y*64;c.save();c.translate(x,y);c.fillStyle='#133249c9';c.fillRect(3,3,58,58);c.globalAlpha=.46;drawStructure(c,site.type,site.owner,32,31,61);c.globalAlpha=1;
   c.strokeStyle='#b8d9c8';c.lineWidth=2;for(const px of [10,53])line(c,[[px,49],[px,6],[px===10?53:10,45]],'#88bdc0bb',2);line(c,[[7,7],[56,7]],'#dfc883',3);
   c.fillStyle='#071c2ef0';c.fillRect(5,46,54,16);c.fillStyle='#e7d497';c.font='bold 9px DM,sans-serif';c.textAlign='center';c.fillText(`${site.remaining} TURN${site.remaining>1?'S':''}`,32,57);c.restore();
  }
  if(buildPlan?.x!==null&&buildPlan?.x!==undefined){c.save();c.globalAlpha=.65;drawStructure(c,buildPlan.type,s.player,buildPlan.x*64+32,buildPlan.y*64+30,64);c.globalAlpha=1;corners(c,buildPlan.x*64+1,buildPlan.y*64+1,62,'#d5f5ff',3);c.restore();}
  const trail=route&&selected?[{x:selected.x,y:selected.y},...route.path]:movement?[movement.result.actor,...movement.result.path]:null;
  if(trail?.length>1&&(route||movement.result.actor.team===s.player)){
    const points=trail.map(p=>[p.x*64+32,p.y*64+32]);c.lineJoin='round';c.lineCap='round';
    line(c,points,'#071923e8',11);line(c,points,'#ffda80',5);
    for(let i=1;i<points.length;i++){ellipse(c,...points[i],7,7,'#112832');ellipse(c,...points[i],3.5,3.5,'#fff1af');}
    const end=points.at(-1),last=points.at(-2),angle=Math.atan2(end[1]-last[1],end[0]-last[0]);
    c.save();c.translate(...end);c.rotate(angle);c.fillStyle='#fff3b0';c.beginPath();c.moveTo(12,0);c.lineTo(-5,-8);c.lineTo(-5,8);c.closePath();c.fill();c.restore();
    if(route){corners(c,route.x*64+2,route.y*64+2,60,'#ffe8a0',3);c.save();c.globalAlpha=.48;drawUnit(c,selected.type,selected.team,end[0],end[1]-7,63,time,{shadow:false});c.restore();}
  }
  for(const p of s.properties)if(p.capture<20&&p.capturer!==null&&(preview||sight.has(key(p.x,p.y)))){
    c.fillStyle='#081b25';c.fillRect(p.x*64+5,p.y*64+61,54,3);c.fillStyle='#f9d78c';c.fillRect(p.x*64+5,p.y*64+61,54*(20-p.capture)/20,3);
  }
  for(const u of s.units.filter(u=>u.embarked===null).sort((a,b)=>a.y-b.y||Number(UNITS[a.type].mobility==='air')-Number(UNITS[b.type].mobility==='air'))){
    if(!preview&&!visible(s,u,s.player,sight))continue;
    const moving=movement?.result.unit===u.id,position=moving?movement.frame:u;
    const x=position.x*64+32,y=position.y*64+29,color=teamColors[u.team],isSelected=selected?.id===u.id;
    ellipse(c,x,y+20,25,10,u.team?'#662a266f':'#104b3b80');
    c.strokeStyle=color+(isSelected?'ee':'8a');c.lineWidth=isSelected?2:1;c.beginPath();c.ellipse(x,y+20,25,10,0,0,TAU);c.stroke();
    if(isSelected){glow(c,x,y+12,40,color+'35');corners(c,u.x*64+1,u.y*64+1,62,'#fff1b8',2);}
    if(moving&&!reduced.matches){const f=movement.frame;for(let i=0;i<4;i++){const age=(time*4+i*.23)%1;ellipse(c,x-f.dx*(12+age*22),y+19-f.dy*(12+age*22),3+age*5,2+age*2,UNITS[u.type].mobility==='air'?'#a0efff40':['sea','landing'].includes(UNITS[u.type].mobility)?'#ccf6ef75':'#d9c99560');}}
    drawUnit(c,u.type,u.team,x,y,63,time,{moving,phase:u.id*1.7,flip:moving&&movement.frame.dx<0,spent:u.acted&&u.team===s.turn,ghost:u.submerged,kind:u.kind});
    if(u.kind==='regular'&&u.xp>=50){c.fillStyle='#ffdc88';c.font='bold 11px DM,sans-serif';c.textAlign='center';c.fillText('★'.repeat(Math.min(3,Math.floor(u.xp/50))),x,y-26);}
    if(u.kind&&u.kind!=='regular'){c.fillStyle='#091d2aea';c.fillRect(x-27,y-37,54,12);c.fillStyle=u.kind.startsWith('boss-')?'#ffc091':'#b7f2e6';c.font='bold 8px DM,sans-serif';c.textAlign='center';c.fillText(u.kind==='boss-core'?'TITAN CORE':u.kind==='boss-shield'?'WARD':u.kind==='boss-gun'?'BATTERY':u.kind.toUpperCase(),x,y-28);}
    if(u.heat){c.fillStyle='#ffac65';c.font='bold 10px DM,sans-serif';c.fillText(u.heat>=2?'HOT':'COOL',x,y-20);}
    const load=cargoAmount(s,u);if(load&&(u.team===s.player||preview)){c.fillStyle='#052333';c.fillRect(x-25,y-25,27,12);c.fillStyle='#abfff0';c.font='bold 9px DM,sans-serif';c.textAlign='center';c.fillText(`◇${(load/1000).toFixed(1)}`,x-11,y-16);c.fillStyle='#70e5e9';c.fillRect(x-24,y-13,25*load/CARGO_CAP,2);}
    c.fillStyle='#091a23ee';c.fillRect(x-21,y+25,43,7);c.fillStyle=u.hp<35?'#ffc069':color;c.fillRect(x-20,y+26,40*u.hp/100,3);
    for(let h=1;h<10;h++){c.fillStyle='#06202a66';c.fillRect(x-20+h*4,y+26,.65,3);}
    c.fillStyle='#071823ed';c.fillRect(x+15,y+17,15,14);c.fillStyle='#fff4d8';c.font='bold 10px DM,sans-serif';c.textAlign='center';c.fillText(Math.ceil(u.hp/10),x+22.5,y+28);
    if(u.acted){c.fillStyle='#0d2432cc';ellipse(c,x+24,y-22,6.5,6.5,'#0c222be8');c.font='bold 10px sans-serif';c.fillStyle='#d9e4d7';c.fillText('✓',x+24,y-18);}
    if(s.units.some(a=>a.embarked===u.id)){c.fillStyle='#dfc4ff';c.fillRect(x-26,y-22,7,7);}
    if(u.ammo===0&&UNITS[u.type].ammo>0||u.fuel<15){c.fillStyle='#ffcc78';c.font='bold 14px sans-serif';c.fillText('!',x-21,y-12);}
  }
  if(!preview)for(const team of [0,1]){const hq=headquarters(s,team),x=hq[0]*64+32,y=hq[1]*64-11,enemy=team!==s.player;
    c.fillStyle=enemy?'#4c2429ee':'#123b36ee';c.fillRect(x-29,y-14,58,16);c.strokeStyle=enemy?'#ff9380':'#a1f4cf';c.lineWidth=1;c.strokeRect(x-29,y-14,58,16);c.fillStyle='#fff1cb';c.font='bold 10px DM,sans-serif';c.textAlign='center';c.fillText(enemy?'TARGET':'DEFEND',x,y-3);
  }
  if(hover&&hover.x>=0&&hover.x<WIDTH&&hover.y>=0&&hover.y<HEIGHT){corners(c,hover.x*64+2,hover.y*64+2,60,'#fff2ce',1.5);}
  c.strokeStyle='#d9c79b70';c.lineWidth=1;c.strokeRect(-1,-1,BW+2,BH+2);
  c.font='9px DM,sans-serif';c.fillStyle='#a1b5ad88';c.textAlign='center';for(let x=0;x<WIDTH;x++)c.fillText(String(x+1).padStart(2,'0'),x*64+32,-12);
  c.restore();
  const vignette=c.createRadialGradient(this.w*.5,this.h*.45,this.w*.24,this.w*.5,this.h*.5,this.w*.8);vignette.addColorStop(0,'#05151d00');vignette.addColorStop(1,'#03101b55');c.fillStyle=vignette;c.fillRect(0,0,this.w,this.h);
  for(const effect of this.skills)drawSkill(c,effect,this.effectTime-effect.born,(x,y)=>this.screen(x,y),reduced.matches);this.skills=this.skills.filter(e=>this.effectTime-e.born<1100);
  for(const e of this.effects){const age=(this.effectTime-e.born)/1000,p=this.screen(e.x,e.y);c.globalAlpha=Math.max(0,1-age/1.8);c.font='bold 16px DM,sans-serif';c.textAlign='center';c.strokeStyle='#081b25';c.lineWidth=5;c.strokeText(e.text,p.x,p.y-20-(reduced.matches?0:age*22));c.fillStyle=e.color;c.fillText(e.text,p.x,p.y-20-(reduced.matches?0:age*22));c.globalAlpha=1;}this.effects=this.effects.filter(e=>this.effectTime-e.born<1800);
  for(let i=0;i<17;i++){const x=(i*173.7+time*(i%2?2:-1)+this.w*10)%this.w,y=(i*97.1+Math.sin(time*.3+i)*20)%this.h;ellipse(c,x,y,1,1,i%2?'#fff1b65a':'#b3fff330');}
 }
 drawMinimap(canvas,s){
  const c=canvas.getContext('2d'),m=mapFor(s),sx=canvas.width/m.width,sy=canvas.height/m.height,sight=visibleTiles(s,s.player);
  c.clearRect(0,0,canvas.width,canvas.height);for(let y=0;y<m.height;y++)for(let x=0;x<m.width;x++){
   const t=terrainAt(s,x,y),seen=!s.fog||sight.has(key(x,y));c.fillStyle=!seen?'#0b1c2c':wet(t)?'#35697a':t==='mountain'?'#9ba58b':road(t)?'#c4b990':'#486e53';c.fillRect(x*sx,y*sy,sx+.3,sy+.3);
  }
  for(const p of s.properties)if(sight.has(key(p.x,p.y))){c.fillStyle=p.owner<0?'#e6c981':teamColors[p.owner];c.fillRect(p.x*sx,p.y*sy,sx,sy);}
  for(const n of s.industry?.deposits||[])if(n.remaining&&sight.has(key(n.x,n.y))){c.fillStyle='#a4fcff';c.fillRect(n.x*sx+1,n.y*sy+1,Math.max(2,sx-2),Math.max(2,sy-2));}
  for(const p of s.industry?.sites||[])if(sight.has(key(p.x,p.y))){c.strokeStyle=teamColors[p.owner];c.strokeRect(p.x*sx,p.y*sy,sx,sy);}
  for(const u of s.units)if(u.embarked===null&&visible(s,u,s.player,sight)){c.fillStyle=teamColors[u.team];c.fillRect(u.x*sx+sx*.2,u.y*sy+sy*.2,Math.max(2,sx*.6),Math.max(2,sy*.6));}
  for(const team of [0,1]){const hq=headquarters(s,team);c.strokeStyle=team===s.player?'#a4ffce':'#ffb09c';c.lineWidth=1.5;c.strokeRect(hq[0]*sx-1,hq[1]*sy-1,sx+2,sy+2);}
  const a=this.coordinates(0,0),b=this.coordinates(this.w,this.h);c.strokeStyle='#fff1bd';c.lineWidth=1.5;c.strokeRect(Math.max(0,a.x)*sx,Math.max(0,a.y)*sy,(Math.min(m.width,b.x+1)-Math.max(0,a.x))*sx,(Math.min(m.height,b.y+1)-Math.max(0,a.y))*sy);
 }

}

export function drawTitleMotes(c,time){
  c.clearRect(0,0,c.canvas.width,c.canvas.height);if(reduced.matches)return;
  for(let i=0;i<25;i++){const x=(i*133.4+time*2)%700,y=600-(i*57+time*(5+i%3))%600;glow(c,x,y,3,i%3?'#e9d49366':'#83f2d766');}
}
