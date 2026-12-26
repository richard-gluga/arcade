import * as T from './vendor/three.module.min.js';
import {createWorld} from './world.js';
import {createPiece,animatePiece,disposePiece} from './pieces.js';
import {squarePosition,squareFromPosition,PIECES} from './catalog.js';
import {themeFor} from './themes.js';
import {AttackDirector,attackFor} from './attacks.js';
import {BattleEffects} from './battle-effects.js';
import {captureFrame} from './capture-camera.js';
const ease=t=>t*t*(3-2*t),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const badges=new Map();
function badgeFor(piece){
 const key=piece.type+piece.color;
 if(!badges.has(key)){const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const c=canvas.getContext('2d');c.fillStyle=piece.color==='w'?'#f6efd8':'#26323f';c.strokeStyle=piece.color==='w'?'#4b5745':'#e1d2ef';c.lineWidth=5;c.beginPath();c.arc(64,64,57,0,Math.PI*2);c.fill();c.stroke();c.fillStyle=piece.color==='w'?'#24382e':'#f5ecdd';c.textAlign='center';c.textBaseline='middle';c.font='86px Georgia';c.fillText(PIECES[piece.type].glyph,64,67);const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;badges.set(key,new T.SpriteMaterial({map,depthTest:false,depthWrite:false}));}
 const sprite=new T.Sprite(badges.get(key));sprite.scale.set(.29,.29,1);sprite.position.y=piece.height+.12;sprite.renderOrder=5;sprite.userData.piece=piece.root;return sprite;
}
export class ChessRenderer{
 constructor(canvas,{onSquare=()=>{},onHover=()=>{},onBattle=()=>{},theme='woodland',symbols=true}={}){
  this.canvas=canvas;this.onSquare=onSquare;this.onHover=onHover;this.onBattle=onBattle;this.pieces=new Map();this.effects=[];this.time=0;this.paused=false;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.yaw=.18;this.elevation=.86;this.zoom=1;this.targetYaw=this.yaw;this.targetElevation=this.elevation;this.targetZoom=1;this.selected=null;this.hover=null;this.animation=null;this.last=0;this.frame=0;this.idleFrames=0;
  this.theme=themeFor(theme).id;this.symbols=symbols;this.cameraKick=0;this.cameraFocus=new T.Vector3(0,.1,0);this.captureZoom=1;this.captureTilt=0;
  this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.06;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;
  this.scene=new T.Scene();this.scene.background=new T.Color(0x98b2a4);this.scene.fog=new T.Fog(0x98b2a4,28,65);this.camera=new T.PerspectiveCamera(39,1,.1,100);
  this.hemi=new T.HemisphereLight(0xe9f3ed,0x647d6b,1.65);this.scene.add(this.hemi);const sun=this.sun=new T.DirectionalLight(0xffe7bd,3.15);sun.position.set(-7,13,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=sun.shadow.camera.bottom=-9;sun.shadow.camera.right=sun.shadow.camera.top=9;sun.shadow.camera.near=1;sun.shadow.camera.far=35;sun.shadow.bias=-.0003;sun.shadow.normalBias=.018;sun.shadow.radius=3;this.scene.add(sun);
  const fill=this.fill=new T.DirectionalLight(0xa5c7e1,1.45);fill.position.set(6,4,-7);this.scene.add(fill);this.world=createWorld(this.scene,this.theme);this.themeLighting();
  this.raycaster=new T.Raycaster();this.plane=new T.Plane(new T.Vector3(0,1,0),-.18);this.vector=new T.Vector2();this.hit=new T.Vector3();this.highlights=new T.Group();this.scene.add(this.highlights);this.lastMoveGroup=new T.Group();this.scene.add(this.lastMoveGroup);
  this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(canvas.parentElement);this.resize();this.bindInput();this.loop=this.loop.bind(this);this.frame=requestAnimationFrame(this.loop);
 }
 resize(){const {clientWidth:w,clientHeight:h}=this.canvas.parentElement;if(!w||!h)return;this.renderer.setSize(w,h,false);this.width=w;this.height=h;this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.cameraPosition(true);this.renderedPause=false;}
 cameraPosition(snap=false,dt=1/60){
  const speed=snap||this.reduced?1:1-Math.exp(-dt*9);this.yaw+=(this.targetYaw-this.yaw)*speed;this.elevation+=(this.targetElevation-this.elevation)*speed;this.zoom+=(this.targetZoom-this.zoom)*speed;
  const aspect=this.camera.aspect,base=(aspect<1?22/Math.pow(aspect,.54):21.5)*this.zoom,frame=captureFrame(this.animation,{reduced:this.reduced}),blend=frame?.blend||0;
  const focus=new T.Vector3((frame?.x||0)*blend,.1+((frame?.y||.1)-.1)*blend,(frame?.z||0)*blend);
  this.cameraFocus.lerp(focus,speed);this.captureZoom+=((frame?1+(clamp(frame.distance/base,.28,.85)-1)*blend:1)-this.captureZoom)*speed;
  this.captureTilt+=(((frame?.elevation??this.elevation)-this.elevation)*blend-this.captureTilt)*speed;
  const distance=base*this.captureZoom,elevation=this.elevation+this.captureTilt;
  this.camera.position.set(this.cameraFocus.x+Math.sin(this.yaw)*Math.cos(elevation)*distance,this.cameraFocus.y+Math.sin(elevation)*distance+(this.reduced?0:Math.sin(this.time*53)*this.cameraKick),this.cameraFocus.z+Math.cos(this.yaw)*Math.cos(elevation)*distance);
  this.camera.lookAt(this.cameraFocus);this.camera.updateMatrixWorld();
 }
 resetCaptureCamera(){this.cameraFocus?.set(0,.1,0);this.captureZoom=1;this.captureTilt=0;if(this.camera)this.cameraPosition(true);}
 setCamera(view){if(view==='top'){this.targetElevation=1.5;this.targetYaw=0;this.targetZoom=.94;}else if(view==='flip'){this.targetYaw+=Math.PI;}else{this.targetElevation=.86;this.targetYaw=.18;this.targetZoom=1;}}
 setReduced(value){
  this.reduced=value;if(!value)return;this.cameraKick=0;
  for(const e of this.effects){this.scene.remove(e.mesh);e.mesh.geometry.dispose();e.mesh.material.dispose();}this.effects=[];
  if(this.animation){const a=this.animation,fraction=a.age/a.duration;a.fx?.dispose();a.fx=null;a.fast=true;a.duration=.2;a.age=fraction*.2;}
  this.resetCaptureCamera();this.renderedPause=false;
 }
 themeLighting(){const t=themeFor(this.theme);this.scene.background=new T.Color(t.background);this.scene.fog=new T.Fog(t.background,48,100);this.sun.color.set(t.sun);this.fill.color.set(t.fill);this.hemi.groundColor.set(t.ground);}
 setTheme(id,board){const theme=themeFor(id).id;if(theme===this.theme)return;this.cancelAnimation();this.world.dispose();for(const p of this.pieces.values()){this.scene.remove(p.root);disposePiece(p);}this.pieces.clear();this.theme=theme;this.world=createWorld(this.scene,theme);this.themeLighting();this.cameraKick=0;this.setPosition(board);}
 setSymbols(value){this.symbols=!!value;for(const p of this.pieces.values())if(p.badge)p.badge.visible=this.symbols;this.renderedPause=false;}
 point(clientX,clientY){const b=this.canvas.getBoundingClientRect();this.vector.set((clientX-b.left)/b.width*2-1,1-(clientY-b.top)/b.height*2);this.raycaster.setFromCamera(this.vector,this.camera);if(!this.raycaster.ray.intersectPlane(this.plane,this.hit))return null;return squareFromPosition(this.hit.x,this.hit.z);}
 squareAt(clientX,clientY){const b=this.canvas.getBoundingClientRect();this.vector.set((clientX-b.left)/b.width*2-1,1-(clientY-b.top)/b.height*2);this.raycaster.setFromCamera(this.vector,this.camera);const meshes=[];for(const piece of this.pieces.values())meshes.push(piece.root);const hit=this.raycaster.intersectObjects(meshes,true)[0];if(hit){const root=hit.object.userData.piece;for(const [square,piece]of this.pieces)if(piece.root===root)return square;}return this.point(clientX,clientY);}
 bindInput(){
  const pointers=new Map();let gesture=null,pinchDistance=0;
  this.canvas.addEventListener('pointerdown',e=>{if(this.paused)return;this.canvas.focus({preventScroll:true});pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});this.canvas.setPointerCapture(e.pointerId);gesture={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,dragged:false};if(pointers.size===2){const p=[...pointers.values()];pinchDistance=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);gesture.dragged=true;}});
  this.canvas.addEventListener('pointermove',e=>{if(this.paused)return;if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const p=[...pointers.values()],distance=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);this.targetZoom=clamp(this.targetZoom*pinchDistance/Math.max(1,distance),.72,1.5);pinchDistance=distance;if(gesture)gesture.dragged=true;return;}if(gesture&&pointers.has(e.pointerId)){if(Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>6)gesture.dragged=true;if(gesture.dragged){this.targetYaw-=(e.clientX-gesture.lastX)*.007;this.targetElevation=clamp(this.targetElevation+(e.clientY-gesture.lastY)*.004,.5,1.5);}gesture.lastX=e.clientX;gesture.lastY=e.clientY;}else{const sq=this.squareAt(e.clientX,e.clientY);if(sq!==this.hover){this.hover=sq;this.onHover(sq);}}});
  const up=e=>{if(gesture&&!gesture.dragged&&!this.paused)this.onSquare(this.squareAt(e.clientX,e.clientY));pointers.delete(e.pointerId);if(!pointers.size)gesture=null;else if(gesture)gesture.dragged=true;};
  this.canvas.addEventListener('pointerup',up);this.canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);gesture=null;});this.canvas.addEventListener('lostpointercapture',e=>{pointers.delete(e.pointerId);if(!pointers.size)gesture=null;});
  this.canvas.addEventListener('wheel',e=>{e.preventDefault();if(!this.paused)this.targetZoom=clamp(this.targetZoom+e.deltaY*.0008,.72,1.5);},{passive:false});
 }
 setPosition(board,{preserveEffects=false}={}){this.cancelAnimation();if(!preserveEffects)this.resetCaptureCamera();this.canvas.style.visibility='hidden';this.renderedPause=false;if(!preserveEffects){for(const effect of this.effects){this.scene.remove(effect.mesh);effect.mesh.geometry.dispose();effect.mesh.material.dispose();}this.effects=[];}for(const [square,piece]of this.pieces){const b=board.find(p=>p.square===square);if(!b||b.type!==piece.type||b.color!==piece.color){this.scene.remove(piece.root);disposePiece(piece);this.pieces.delete(square);}}
  for(const b of board){let p=this.pieces.get(b.square);if(!p){p=createPiece(b.type,b.color,this.theme);if(typeof document!=='undefined'){p.badge=badgeFor(p);p.badge.visible=this.symbols;p.root.add(p.badge);}this.pieces.set(b.square,p);this.scene.add(p.root);}const pos=squarePosition(b.square);p.root.position.set(pos.x,.18,pos.z);p.root.rotation.set(0,b.color==='w'?.12:-.12,0);p.root.scale.setScalar(1);p.root.visible=true;}
 }
 clearGroup(group){for(const m of [...group.children]){group.remove(m);m.geometry.dispose();m.material.dispose();}}
 ring(square,color,{filled=false,small=false}={},group=this.highlights){const p=squarePosition(square),geo=filled?new T.CircleGeometry(small?.105:.49,40):new T.RingGeometry(.43,.485,48),mat=new T.MeshBasicMaterial({color,transparent:true,opacity:filled?.5:.95,side:T.DoubleSide,depthWrite:false});const m=new T.Mesh(geo,mat);m.rotation.x=-Math.PI/2;m.position.set(p.x,.195,p.z);group.add(m);return m;}
 highlight(selected,moves=[],check=null,lastMove=null){this.selected=selected;this.clearGroup(this.highlights);this.clearGroup(this.lastMoveGroup);if(lastMove)for(const sq of [lastMove.from,lastMove.to])this.ring(sq,0xf4d175,{filled:true},this.lastMoveGroup);if(selected)this.ring(selected,0xfff2a6);for(const m of moves)this.ring(m.to,m.captured?0xf3a18c:0xe8ffd1,{filled:!m.captured,small:!m.captured});if(check)this.ring(check,0xff735f);}
 particles(x,y,z,color,count=22,force=1){for(let i=0;i<count;i++){if(this.effects.length>=160){const old=this.effects.shift();this.scene.remove(old.mesh);old.mesh.geometry.dispose();old.mesh.material.dispose();}const size=.025+Math.random()*.035,geo=this.theme==='clockwork'?new T.BoxGeometry(size,size,size):this.theme==='woodland'?new T.SphereGeometry(size,5,3):new T.OctahedronGeometry(size),mesh=new T.Mesh(geo,new T.MeshBasicMaterial({color,transparent:true}));mesh.position.set(x,y,z);this.scene.add(mesh);this.effects.push({mesh,v:new T.Vector3((Math.random()-.5)*3*force,.8+Math.random()*2*force,(Math.random()-.5)*3*force),life:.65+Math.random()*.55,age:0});}}
 pulse(x,z,color){const m=new T.Mesh(new T.RingGeometry(.2,.27,48),new T.MeshBasicMaterial({color,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.22,z);this.scene.add(m);this.effects.push({mesh:m,life:.65,age:0,ring:true});}
 nextAttack(type){this.attacks??=new AttackDirector();return this.attacks.next(type);}
 animateMove(move,board,{fast=false,attack=null}={}){
  if(this.animation)return Promise.reject(Error('An animation is already active.'));
  const attacker=this.pieces.get(move.from);if(!attacker){this.setPosition(board);return Promise.resolve();}
  const captureSquare=move.flags.includes('e')?move.to[0]+move.from[1]:move.to,defender=move.captured?this.pieces.get(captureSquare):null;
  attack=defender?attackFor(attacker.type,attack?.id||this.nextAttack(attacker.type).id):null;
  const from=squarePosition(move.from),to=squarePosition(move.to),duration=this.reduced||fast?.2:attack?attack.duration:attacker.type==='n'?1.05:.85;
  let rook=null,rookFrom,rookTo;if(move.flags.includes('k')||move.flags.includes('q')){const rank=move.from[1],short=move.flags.includes('k');rook=this.pieces.get((short?'h':'a')+rank);rookFrom=squarePosition((short?'h':'a')+rank);rookTo=squarePosition((short?'f':'d')+rank);}
  const reach=['b','q'].includes(attacker.type)?1.05:.65,approach=Math.max(0,1-reach/Math.hypot(to.x-from.x,to.z-from.z)),impactPosition=defender?squarePosition(captureSquare):to;
  if(!this.reduced&&!fast&&['b','q'].includes(attacker.type))this.pulse(from.x,from.z,attacker.palette.glow);
  return new Promise(resolve=>{this.animation={move,board,attacker,defender,from,to,duration,approach,impactPosition,age:0,resolve,attack,impacts:0,windup:false,trail:0,rook,rookFrom,rookTo,fast:this.reduced||fast};});
 }
 cancelAnimation(){if(!this.animation)return;const {resolve,fx}=this.animation;fx?.dispose();this.animation=null;this.cameraKick=0;this.resetCaptureCamera();resolve(false);}
 updateAnimation(dt){
  const a=this.animation;if(!a||this.paused)return;
  const {attacker,defender,from,to,approach,impactPosition}=a;a.age+=dt;
  const t=Math.min(1,a.age/a.duration),capture=!!defender,travel=capture?Math.min(1,t/.35):t;
  const progress=capture?(t<.35?ease(travel)*approach:t<.78?approach:approach+(1-approach)*ease((t-.78)/.22)):ease(travel),dx=to.x-from.x,dz=to.z-from.z;
  attacker.root.position.set(from.x+dx*progress,.18,from.z+dz*progress);attacker.root.rotation.set(0,Math.atan2(dx,dz),0);attacker.root.scale.setScalar(1);
  if(attacker.type==='n'){attacker.root.position.y+=Math.sin(travel*Math.PI)*(a.fast?.08:1.05);attacker.root.rotation.x=a.fast?0:-Math.sin(travel*Math.PI*2)*.10;}
  else if(attacker.type==='b'||attacker.type==='q')attacker.root.position.y+=Math.sin(travel*Math.PI)*.18;
  const battle=capture&&t>=.35&&t<.78,bt=battle?(t-.35)/.43:0,attack=battle?Math.sin(bt*Math.PI):0;
  animatePiece(attacker,this.time,{moving:(!battle&&t<1)?1:0,attack,battle:a.fast?null:a.attack,battleTime:bt,reduced:this.reduced});
  if(!a.fast&&!battle&&['b','q'].includes(attacker.type)&&a.age-a.trail>.1){a.trail=a.age;this.particles(attacker.root.position.x,.33,attacker.root.position.z,attacker.palette.glow,2,.2);}
  if(defender){
   if(battle){
    const ax=impactPosition.x-attacker.root.position.x,az=impactPosition.z-attacker.root.position.z,yaw=Math.atan2(ax,az),swell=Math.sin(bt*Math.PI);attacker.root.rotation.y=yaw;
    if(!a.fast){
     const style=a.attack.style;
     if(['sweep','orbit','blades'].includes(style))attacker.root.rotation.y+=bt*Math.PI*2;
     if(['shield','lance','charge','jab'].includes(style)){attacker.root.position.x+=Math.sin(yaw)*swell*.22;attacker.root.position.z+=Math.cos(yaw)*swell*.22;}
     if(style==='orbit'){attacker.root.position.x+=Math.cos(yaw)*Math.sin(bt*Math.PI*2)*.28;attacker.root.position.z-=Math.sin(yaw)*Math.sin(bt*Math.PI*2)*.28;}
     if(['vault','meteor','fortress','quake'].includes(style)){attacker.root.position.y+=Math.sin(Math.min(1,bt/.58)*Math.PI)*(style==='meteor'?2:style==='fortress'?1.5:style==='vault'?1.15:.45);attacker.root.rotation.x=-swell*.18;}
     if(['storm','eclipse','judgment'].includes(style))attacker.root.position.y+=swell*.55;
     if(style==='fortress')attacker.root.scale.setScalar(1+swell*.18);
     a.fx??=new BattleEffects(this.scene,a.attack,attacker.palette);a.fx.update(bt,attacker.root.position,impactPosition);
    }
   }else if(a.fx){a.fx.dispose();a.fx=null;}
   if(t>=.35&&!a.windup){a.windup=true;if(!a.fast)this.onBattle(a.attack,'windup',0);}
   const hits=a.fast?[.58]:a.attack.hits;
   while(a.impacts<hits.length&&t>=hits[a.impacts]){
    const index=a.impacts++;if(!a.fast)this.particles(impactPosition.x,.8,impactPosition.z,attacker.palette.glow,a.fast?4:a.attack.super?25:16,a.attack.super?1.4:1);
    if(!a.fast){this.pulse(impactPosition.x,impactPosition.z,attacker.palette.glow);this.cameraKick=a.attack.super?.11:attacker.type==='r'?.07:.035;}
    this.onBattle(a.attack,'impact',index);
   }
   const collapseStart=hits.at(-1)+.01,collapse=clamp((t-collapseStart)/(1-collapseStart),0,1);
   defender.root.rotation.y=Math.atan2(attacker.root.position.x-impactPosition.x,attacker.root.position.z-impactPosition.z);
   animatePiece(defender,this.time,{hit:a.impacts?1:0,attack:battle&&bt<.45?Math.sin(bt*Math.PI*2)*.35:0,reduced:this.reduced});
   defender.root.rotation.z=collapse*(dx<0?-1:1)*1.2;defender.root.scale.setScalar(1-collapse*.95);defender.root.position.y=.18+Math.sin(collapse*Math.PI)*.5;
  }
  if(a.rook){a.rook.root.position.set(a.rookFrom.x+(a.rookTo.x-a.rookFrom.x)*ease(t),.18,a.rookFrom.z);animatePiece(a.rook,this.time,{moving:1,reduced:this.reduced});}
  if(t>=1){a.fx?.dispose();this.animation=null;this.setPosition(a.board,{preserveEffects:true});if(a.move.promotion&&!a.fast){this.particles(to.x,1,to.z,0xffe49d,30);if(!a.fast)this.pulse(to.x,to.z,0xffe49d);}else if(!a.fast&&['r','n'].includes(attacker.type)){this.particles(to.x,.2,to.z,themeFor(this.theme).glow,8,.35);this.cameraKick=.03;}a.resolve(true);}
 }
 setPaused(paused){this.paused=paused;this.last=0;this.renderedPause=false;}
 loop(now){this.frame=requestAnimationFrame(this.loop);if(document.hidden){this.last=0;return;}if(this.paused&&this.renderedPause)return;this.renderedPause=this.paused;const dt=this.last?Math.min(.05,(now-this.last)/1000):0;this.last=now;if(!this.paused){this.time+=dt;this.world.update(this.time,this.reduced);for(const [square,p]of this.pieces)if(p!==this.animation?.attacker&&p!==this.animation?.defender&&p!==this.animation?.rook)animatePiece(p,this.time,{selected:square===this.selected,reduced:this.reduced});this.updateAnimation(dt);this.cameraPosition(false,dt);
  for(let i=this.effects.length-1;i>=0;i--){const e=this.effects[i];e.age+=dt;const t=e.age/e.life;if(t>=1){this.scene.remove(e.mesh);e.mesh.geometry.dispose();e.mesh.material.dispose();this.effects.splice(i,1);continue;}e.mesh.material.opacity=1-t;if(e.ring)e.mesh.scale.setScalar(1+t*5);else{e.v.y-=dt*2.7;e.mesh.position.addScaledVector(e.v,dt);e.mesh.rotation.x+=dt*3;e.mesh.scale.setScalar(1-t*.6);}}
  }
  if(!this.paused)this.cameraKick*=.82;
  this.renderer.render(this.scene,this.camera);
  this.canvas.style.visibility='';
 }
 project(square){const p=squarePosition(square),v=new T.Vector3(p.x,.2,p.z).project(this.camera),b=this.canvas.getBoundingClientRect();return{x:b.x+(v.x+1)*b.width/2,y:b.y+(1-v.y)*b.height/2};}
 dispose(){cancelAnimationFrame(this.frame);this.cancelAnimation();this.resizeObserver.disconnect();this.renderer.dispose();}
}
