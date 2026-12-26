import {CircuitArtwork,circuitSprite} from './special-assets.js';
const TAU=Math.PI*2;
const colors={coast:'#7fffd4',crystal:'#bfacff',citadel:'#ffd88d',aurora:'#a2fff1',cinder:'#ffa96f',orbit:'#ffb7e9'};
const glow=(c,x,y,r,color)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'70');g.addColorStop(.35,color+'28');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);};
function line(c,points,color,width=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function polygon(c,points,fill,stroke,width=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
function oval(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);c.fillStyle=fill;c.fill();}
export function circuitView(w,h){
 const portrait=w<700,compact=h<500,horizon=compact?h*.43:portrait?Math.max(234,h*.31):h*.29,floor=compact?h-65:portrait?h-154:h*.82,spread=Math.min(w*.265,255);
 return {horizon,floor,spread,near:(1/((h+32-horizon)/(floor-horizon))-1)/.85,heroSize:Math.min(102,Math.max(62,h*.12))*(portrait?.88:1),point(lane,z){const q=1/(1+Math.max(-1.05,z)*.85);return {x:w/2+lane*spread*q,y:horizon+(floor-horizon)*q,q};}};
}
export function prepareCircuit(r){return r.circuitArt||(r.circuitArt=new CircuitArtwork());}
export function drawCheckpointPortal(r,game,x,y){
 if(x>game.checkpoint)return;
 const c=r.ctx,art=prepareCircuit(r),used=game.specialUsed.has(x),color=colors[game.level.theme],t=r.reduced.matches?0:r.time;
 c.save();c.translate(x+70,y+2);
 if(!used){glow(c,0,-64,95,color);oval(c,0,0,45,9,color+'35');}
 c.globalAlpha=used?.36:1;
 if(!circuitSprite(c,art,'props',3,0,0,94,140)){
  c.lineWidth=8;c.strokeStyle='#d9c58b';c.beginPath();c.ellipse(0,-65,36,53,0,0,TAU);c.stroke();oval(c,0,-65,29,46,'#123c55');r.star(0,-65,20,color,t*.3);
 }
 if(!used){for(let i=0;i<7;i++){const a=i*TAU/7+t*.4;r.star(Math.cos(a)*43,-65+Math.sin(a)*57,2.3,color,a);}}
 c.globalAlpha=1;c.font=`bold ${Math.max(10,10/r.scale)}px "Game Sans",sans-serif`;c.textAlign='center';c.fillStyle=used?'#d3e9dd':'#f4efce';c.fillText(used?'CIRCUIT COMPLETE':'EMERALD CIRCUIT',0,-152);c.restore();
}
function drawBackdrop(c,art,v,w,h,accent,t,reduced){
 c.fillStyle='#061e30';c.fillRect(0,0,w,h);
 if(art.background){const image=art.background,scale=Math.max(w/image.naturalWidth,(h-v.horizon)/.54/image.naturalHeight),bw=image.naturalWidth*scale,bh=image.naturalHeight*scale;c.drawImage(image,(w-bw)/2,v.horizon-bh*.46,bw,bh);}
 const mist=c.createLinearGradient(0,0,0,h);mist.addColorStop(0,'#020f2420');mist.addColorStop(.38,'#07283a00');mist.addColorStop(1,'#041827cc');c.fillStyle=mist;c.fillRect(0,0,w,h);
 c.fillStyle=accent+'0c';c.fillRect(0,0,w,h);
 if(!reduced)for(let i=0;i<26;i++){const x=(i*137.81+t*(3+i%3))%(w+40)-20,y=(i*91.31)%h+Math.sin(t*.7+i)*5;oval(c,x,y,i%5?1:2,i%5?1:2,i%3?'#e2ffe875':'#ffdea7aa');}
 // A luminous destination, seated in the painted sanctuary's distant mist.
 const p=v.point(0,18);glow(c,p.x,p.y-35,Math.min(100,w*.2),accent);c.globalAlpha=.85;circuitSprite(c,art,'props',3,p.x,p.y,Math.min(46,h*.054),Math.min(68,h*.08));c.globalAlpha=1;
}
function drawRoad(c,art,v,w,h,t,reduced,accent){
 const point=v.point,near=v.near,far=24,edge=1.56;
 // Visible thickness and gold inlay give the suspended bridge a substantial edge.
 for(const side of [-1,1]){const a=point(side*edge,far),b=point(side*edge,near);polygon(c,[a,b,{x:b.x,y:b.y+24},{x:a.x,y:a.y+1}],'#0a2335','#b99c6350');}
 polygon(c,[point(-edge,far),point(edge,far),point(edge,near),point(-edge,near)],'#244e59');
 // Scanline projection of a cached marble material. No textures are rebuilt per frame.
 const start=Math.max(0,point(0,far).y),end=Math.min(h,point(0,near).y),motion=reduced?0:t;
 for(let y=start;y<end;y+=3){const q=(y-v.horizon)/(v.floor-v.horizon),z=(1/q-1)/.85,nextQ=(y+3-v.horizon)/(v.floor-v.horizon),nextZ=(1/nextQ-1)/.85,sy=((nextZ+motion)*220%384+384)%384,sh=(z-nextZ)*220,width=v.spread*q*3,left=w/2-width/2;
  if(sh>=384){c.fillStyle='#31545c';c.fillRect(left,y,width,3.3);continue;}
  const first=Math.min(sh,384-sy),fraction=first/sh;
  c.drawImage(art.paving,0,sy,1152,first,left,y,width+1,3.3*fraction);
  if(fraction<1)c.drawImage(art.paving,0,0,1152,sh-first,left,y+3*fraction,width+1,3.3*(1-fraction));
 }
 const shade=c.createLinearGradient(0,start,0,end);shade.addColorStop(0,'#81e8d22b');shade.addColorStop(.3,'#031b3c08');shade.addColorStop(1,'#03182c44');polygon(c,[point(-edge,far),point(edge,far),point(edge,near),point(-edge,near)],shade);
 for(const lane of [-1.5,-.5,.5,1.5]){line(c,[point(lane,far),point(lane,near)],Math.abs(lane)>1?'#ecd999':'#b7cdbe88',Math.abs(lane)>1?3:1);}
 for(const side of [-1,1]){
  line(c,[point(side*1.57,far),point(side*1.57,near)],'#061f36',8);line(c,[point(side*1.57,far),point(side*1.57,near)],'#d2b76e',4);line(c,[point(side*1.59,far),point(side*1.59,near)],accent,1.3);
  for(let i=0;i<17;i++){const z=i*.82-(motion%.82);if(z<near)continue;const p=point(side*1.58,z),q=p.q;line(c,[{x:p.x,y:p.y+3*q},{x:p.x,y:p.y-22*q}],'#c9b779',3*q);oval(c,p.x,p.y-23*q,3.5*q,5*q,accent);}
 }
 // Etched lane medallions and moving seams reinforce speed without noisy grids.
 for(let i=0;i<21;i++){const z=i*.68-(motion%.68);if(z<near)continue;line(c,[point(-1.5,z),point(1.5,z)],'#d6d9b927',Math.max(.5,point(0,z).q));}
}
function cue(c,text,x,y,color,size){
 c.font=`800 ${size}px "Game Sans",sans-serif`;c.textAlign='center';const width=c.measureText(text).width+18;
 c.fillStyle='#071d31ee';c.strokeStyle=color;c.lineWidth=1;c.beginPath();c.roundRect(x-width/2,y-size,width,size+9,5);c.fill();c.stroke();c.fillStyle='#fff6df';c.fillText(text,x,y+1);
}
function drawObstacle(c,art,item,p,v,z){
 const kind=item.kind,color={arch:'#d7a3ff',hurdle:'#ffd27e',block:'#ff8ba5'}[kind],width=v.spread*.87*p.q;
 const height=(kind==='arch'?v.heroSize*1.12:kind==='block'?v.heroSize*1.8:v.heroSize*.5)*p.q,index={hurdle:0,arch:1,block:2}[kind];
 oval(c,p.x,p.y+3*p.q,width*.57,9*p.q,'#02142199');polygon(c,[{x:p.x-width*.48,y:p.y-8*p.q},{x:p.x+width*.48,y:p.y-8*p.q},{x:p.x+width*.55,y:p.y+4*p.q},{x:p.x-width*.55,y:p.y+4*p.q}],'#132c3ee0',color+'99',p.q);
 // The colored contact line is the exact lane-crossing cue, separate from decorative tips.
 line(c,[{x:p.x-width*.45,y:p.y},{x:p.x+width*.45,y:p.y}],color,2*p.q);
 const f=art.propsFrames?.[index],bodyWidth=f?Math.min(width,height*f.w/f.h):width;
 if(!circuitSprite(c,art,'props',index,p.x,p.y,bodyWidth,height)){
  const g=c.createLinearGradient(p.x-width/2,p.y-height,p.x+width/2,p.y);g.addColorStop(0,'#658c85');g.addColorStop(.4,'#214553');g.addColorStop(1,'#091f35');c.fillStyle=g;c.strokeStyle=color;c.lineWidth=2*p.q;
  if(kind==='arch'){for(const side of [-1,1]){c.fillRect(p.x+side*width/2-5*p.q,p.y-height,10*p.q,height);c.strokeRect(p.x+side*width/2-5*p.q,p.y-height,10*p.q,height);}c.fillRect(p.x-width/2,p.y-height,width,height*.3);c.strokeRect(p.x-width/2,p.y-height,width,height*.3);}
  else{c.beginPath();c.roundRect(p.x-width/2,p.y-height,width,height,Math.max(1,6*p.q));c.fill();c.stroke();polygon(c,[{x:p.x,y:p.y-height*.9},{x:p.x+height*.15,y:p.y-height*.5},{x:p.x,y:p.y-height*.25},{x:p.x-height*.15,y:p.y-height*.5}],color);}
 }
 if(z<2)cue(c,kind==='arch'?'↓ ROLL':kind==='hurdle'?'↑ JUMP':'↔ DODGE',p.x,p.y-height-12*p.q,color,Math.max(10,12*p.q));
}
function drawRunner(r,s,v,t,reduced){
 const c=r.ctx,art=r.circuitArt,p=v.point(s.lane,0),size=v.heroSize,air=s.height*size,rolling=s.rolling||s.height>0,frame=s.phase==='result'&&s.outcome==='completed'?7:s.height>0?4:rolling?5+(reduced?0:Math.floor(t*14)%2):reduced?1:Math.floor(t*14)%4;
 oval(c,p.x,p.y+4,size*.38*(1-s.height*.2),size*.085,'#03142799');
 if(!reduced&&s.phase==='running'){
  for(let i=0;i<5;i++){const k=(t*3+i*.2)%1;c.globalAlpha=(1-k)*.3;line(c,[{x:p.x+(i-2)*size*.12,y:p.y+10+k*32},{x:p.x+(i-2)*size*.18,y:p.y+20+k*45}],'#a5f5f1',2);}
  c.globalAlpha=1;
 }
 const blink=s.invincible&&!reduced&&Math.floor(s.invincible*12)%2;
 if(!blink){
  if(art.hero){const f=art.heroFrames[frame],height=rolling&&s.height===0?size*.55:s.height>0?size*.78:frame===7?size*.84:size,width=height*f.w/f.h;
   c.save();c.translate(p.x,p.y-air);if(!reduced&&!rolling)c.rotate(Math.sin(t*14)*.025);circuitSprite(c,art,'hero',frame,0,0,width,height);c.restore();
  }else{r.animateHero({facing:1,rolling,charge:0,grounded:s.height===0,vx:700},0);r.hedgehog(p.x,p.y-25-air,{vx:700,grounded:s.height===0,rolling},size/78);}
 }
}
function pickupEffects(c,s,v,reduced){
 // Derived from resolved course items: no new simulation events, timers or saved state.
 for(const item of s.items){const age=s.time-item.at;if(item.kind!=='ring'||!item.collected||age<0||age>.4)continue;const p=v.point(item.lane,0),life=age/.4;
  c.globalAlpha=1-life;const radius=(reduced?12:12+life*37),cy=p.y-v.heroSize*.58;
  for(let i=0;i<5;i++){const a=i*TAU/5;oval(c,p.x+Math.cos(a)*radius,cy+Math.sin(a)*radius,2,3,'#ffe9a5');}c.globalAlpha=1;
 }
}
export function drawSpecial(r,game,dt){
 const c=r.ctx,s=game.special,w=r.canvas.width/r.dpr,h=r.canvas.height/r.dpr,art=prepareCircuit(r),v=circuitView(w,h),reduced=r.reduced.matches,t=s.time,accent=colors[game.level.theme];
 r.time+=dt;c.setTransform(r.dpr,0,0,r.dpr,0,0);c.save();
 drawBackdrop(c,art,v,w,h,accent,t,reduced);drawRoad(c,art,v,w,h,t,reduced,accent);
 for(let i=s.items.length-1;i>=0;i--){const item=s.items[i],z=item.at-t;if(item.done||z>5.5||z<0)continue;const p=v.point(item.lane,z);
  c.globalAlpha=Math.min(1,(5.5-z)*2);
  if(item.kind==='ring'){
   const size=Math.min(46,v.heroSize*.6)*p.q;oval(c,p.x,p.y,size*.35,3*p.q,'#06182c66');
   const spin=reduced?1:.68+Math.abs(Math.cos(t*2.8+item.at))*.32;
   c.drawImage(r.art.ring,p.x-size*spin/2,p.y-size*1.4,size*spin,size*1.1);
  }else drawObstacle(c,art,item,p,v,z);
 }c.globalAlpha=1;
 pickupEffects(c,s,v,reduced);drawRunner(r,s,v,t,reduced);
 if(s.flash){const a=Math.min(.24,s.flash*.5);const g=c.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,Math.max(w,h)*.65);g.addColorStop(0,'#ed617e00');g.addColorStop(1,`rgba(237,97,126,${a})`);c.fillStyle=g;c.fillRect(0,0,w,h);}
 // Vignette keeps the bridge readable against the elaborate painted architecture.
 const vignette=c.createRadialGradient(w/2,h*.5,h*.2,w/2,h*.5,Math.max(w,h)*.7);vignette.addColorStop(0,'#07142600');vignette.addColorStop(1,'#07142677');c.fillStyle=vignette;c.fillRect(0,0,w,h);c.restore();
}
