import {ForceFieldVisual} from './render-force-field.js';
import {scaffoldArt,armoredArt} from './render-hull.js';
import {ShipCamera} from './ship-camera.js';
import {combatView,offscreenContacts,drawContacts} from './battle-view.js';
import {hullBounds,hullIndex,hullType,HULL_TYPES} from './orbital-hull.js';
import {drawPlacement,capitalMotion,capitalEffect} from './render-capital.js';
import {footprintCenter,footprintSize,mountAt,occupancyIndex} from './orbital-footprints.js';
import {drawSupport} from './render-support.js';
import {invasionState,jammedMounts,paintFront} from './render-invasion.js';
import {WIDTH,HEIGHT,CELL,SHIP_Y,position,expansions,WEAPONS,ENEMIES,turretStats,seeded,maxHull} from './core.js';
import {art,metal,cut} from './render-art.js';
import {Effects} from './render-effects.js';
import {Graphics} from './graphics.js';
import {levelForWave} from './campaign.js';
import {Cinema} from './render-cinema.js';
import {Planet} from './render-planet.js';
import {drawThermal,drawCoolant} from './render-thermal.js';
import {WeaponFire} from './render-weapons.js';
export {weaponIcon} from './icons.js';
export {weaponPortrait,enemyPortrait} from './render-art.js';
const TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>1-Math.pow(1-t,3);
export class Renderer {
 constructor(canvas){
  this.canvas=canvas;this.camera=new ShipCamera();this.ctx=canvas.getContext('2d',{alpha:false});this.graphics=new Graphics();this.effects=new Effects(this.graphics);this.cinema=new Cinema(this.graphics);this.fire=new WeaponFire(this.graphics);this.forceField=new ForceFieldVisual();this.planet=new Planet(this.graphics);this.clock=0;this.lastTime=0;this.lastSim=0;this.lastBattle=null;this.turrets=new Map();this.modules=new Map();this.assembly=new Map();this.frameTimes=[];this.seed=null;this.scale=1;
  const random=seeded(901);this.stars=Array.from({length:140},()=>({x:random(),y:random(),z:.15+random()*.85,phase:random()*TAU}));
  this.background=new Image();this.backgroundReady=false;this.background.onload=()=>{this.backgroundReady=true;};this.background.src=new URL('./assets/art/orbit-v2.png',import.meta.url).href;
  this.titleShip={modules:[[0,0,'core'],[-1,0,'pulse'],[1,0,'pulse'],[0,-1,'beam'],[0,1,'nanites'],[-1,-1,'rail'],[1,-1,'rail'],[-2,0,'missile'],[2,0,'missile'],[-1,1,'drones'],[1,1,'drones'],[-2,1,'flak'],[2,1,'flak'],[0,2,'gravity']].map(([x,y,type])=>({x,y,type,level:3})),hull:1000};this.resize();
 }
 resize(){this.surfaceRevision=(this.surfaceRevision||0)+1;const box=this.canvas.getBoundingClientRect();this.w=Math.max(1,box.width);this.h=Math.max(1,box.height);this.dpr=this.graphics.density;this.canvas.width=Math.round(this.w*this.dpr);this.canvas.height=Math.round(this.h*this.dpr);if(this.seed===null){this.scale=Math.min(this.w/WIDTH,this.h/HEIGHT);this.ox=(this.w-WIDTH*this.scale)/2;this.oy=(this.h-HEIGHT*this.scale)/2;}}
 point(clientX,clientY){const rect=this.canvas.getBoundingClientRect();return {x:(clientX-rect.left-this.ox)/this.scale,y:(clientY-rect.top-this.oy)/this.scale};}
 grid(clientX,clientY){const p=this.point(clientX,clientY);return {x:Math.round((p.x-360)/CELL)||0,y:Math.round((p.y-SHIP_Y)/CELL)||0};}
 setGraphics(key,value){this.graphics.set(key,value);this.resize();}
 stamp(sprite,x=0,y=0,scale=1){const size=sprite.size*scale;this.ctx.drawImage(sprite.canvas,x-size/2,y-size/2,size,size);}
 glow(x,y,size,color,alpha=1,sy=1){const c=this.ctx;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha;c.drawImage(art.glow(color),x-size,y-size*sy,size*2,size*2*sy);c.restore();}
 draw(run,battle,{time=0,selected=null,tool='pulse',expand=false,hullTool='deck',paused=false,title=false,hover=null,suspended=false}={}){
  const started=performance.now(),rawDt=this.lastTime?clamp(time-this.lastTime,0,.05):0,dt=suspended?0:rawDt;this.lastTime=time;this.clock+=dt;
  // A paused scene is already on the canvas; redraw only after a visible change.
  const frameKey=suspended?`${this.camera.revision}:${this.surfaceRevision}:${this.backgroundReady}:${this.graphics.motion}:${paused}:${title}:${expand}:${hullTool}:${tool}:${selected?.x},${selected?.y}:${hover?.x},${hover?.y}:${run.seed}:${run.wave}:${run.hull}:${battle?.time}:${run.modules.map(m=>`${m.x},${m.y},${m.type},${m.level},${hullType(m)}`).join(';')}`:null;
  if(suspended&&this.frozenRun===run&&this.frozenBattle===battle&&this.frozenKey===frameKey)return;
  this.frozenKey=frameKey;this.frozenRun=run;this.frozenBattle=battle;
  if(this.seed!==run.seed){this.seed=run.seed;this.camera.reset();this.turrets.clear();this.modules.clear();this.assembly.clear();this.effects.reset(null);}
  const newBattle=battle&&battle!==this.lastBattle,simDelta=battle?(newBattle?0:clamp(battle.time-this.lastSim,0,.1)):dt;if(!battle&&this.lastBattle)this.effects.reset(null);this.effects.update(battle,suspended?0:simDelta);this.lastSim=battle?.time||0;
  const dock=!battle&&!title,bounds=hullBounds(run.modules),margin=expand?115:85;
  if(!!battle!==!!this.lastBattle)this.camera.reset();
  const extent=dock?{left:360+bounds.minX*CELL-margin,right:360+bounds.maxX*CELL+margin,top:SHIP_Y+bounds.minY*CELL-margin,bottom:SHIP_Y+bounds.maxY*CELL+margin}:battle?battle.arena:{left:0,right:WIDTH,top:0,bottom:HEIGHT};
  if(dock){if(extent.right-extent.left<330){extent.left-=30;extent.right+=30;}if(extent.bottom-extent.top<290){extent.top-=30;extent.bottom+=30;}}
  const view=this.camera.frame(extent,this.w,this.h,dock?2.2:1.6,battle?combatView(this.w,this.h):null),target=view.scale,targetX=view.ox,targetY=view.oy;
  // Only automatic launch framing eases; gestures and construction are exact.
  if(battle&&this.graphics.motion&&!this.camera.manual&&!suspended){const blend=1-Math.exp(-dt*9);this.scale+=(target-this.scale)*blend;this.ox+=(targetX-this.ox)*blend;this.oy+=(targetY-this.oy)*blend;}else{this.scale=target;this.ox=targetX;this.oy=targetY;}this.lastBattle=battle;
  const c=this.ctx,t=battle?battle.time:this.clock;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';this.backdrop(this.clock,battle,dock,levelForWave(run.wave));
  c.save();let shakeX=0,shakeY=0;if(this.graphics.motion&&battle&&!suspended){shakeX=Math.sin(t*93)*this.effects.shake;shakeY=Math.sin(t*71+1)*this.effects.shake*.65;}c.translate(this.ox+shakeX,this.oy+shakeY);c.scale(this.scale,this.scale);
  if(dock){this.cinema.dock(c,run,t);this.shipyard(run,selected,tool,expand,hover,t,hullTool);}
  if(battle){for(const f of battle.fields)this.field(f,t);this.effects.draw(c,'smoke');}
  if(title){c.save();c.translate(118,-9);this.station(this.titleShip,null,null,t,true,dt);c.restore();const random=seeded(29);for(let i=0;i<7;i++){const type=i===0?'carrier':i%3===0?'armor':'drone';this.enemy({...ENEMIES[type],type,x:70+random()*570,y:25+random()*330+Math.sin(t*.3+i)*10,hp:100,maxHp:100,shield:0,phase:i},t,true);}}
  else this.station(run,battle,selected,t,false,suspended?0:dt);
  if(dock)drawPlacement(this,run,selected,hover,tool,expand);
  if(battle){this.forceField.draw(this,battle);drawSupport(this,battle,t);if(battle.barrier>0)this.barrier(run,battle,t);for(const e of battle.enemies)this.enemy(e,t);for(const e of battle.enemies)if(e.charge)this.telegraph(e,t);for(const d of battle.drones)this.fighter(d,t);for(const p of battle.projectiles)this.projectile(p,t);for(const fx of battle.effects)this.effect(fx,t);this.effects.draw(c,'light');if(this.effects.flash>0){c.globalCompositeOperation='lighter';c.globalAlpha=this.effects.flash*.25;c.fillStyle='#b4eaff';c.fillRect(0,0,WIDTH,HEIGHT);c.globalAlpha=1;c.globalCompositeOperation='source-over';}}

  c.restore();if(dock&&this.w>500){c.fillStyle='#9fb3bc';c.textAlign='center';c.font='9px DM, sans-serif';c.fillText(expand?'CONNECT A NEW HULL SECTION':'SELECT A HARDPOINT TO CONFIGURE',this.w/2,this.h-37);}this.overlay(run,battle,t,paused,title);this.frameTimes.push(performance.now()-started);if(this.frameTimes.length>120)this.frameTimes.shift();
 }
 backdrop(t,battle,dock,level){
  const c=this.ctx,key=`${this.w}:${this.h}:${this.dpr}:${this.graphics.compact}:${this.backgroundReady}:${level?.id}`;
  // Planet grading and full-screen gradients are static: rasterize once per size.
  if(this.skyKey!==key){this.skyKey=key;this.sky=document.createElement('canvas');this.sky.width=this.canvas.width;this.sky.height=this.canvas.height;const sky=this.sky.getContext('2d',{alpha:false});sky.scale(this.dpr,this.dpr);this.paintSky(sky,level);this.planet.prepare(this.sky,{width:this.w,height:this.h,dpr:this.dpr,image:this.backgroundReady?this.background:null});}
  c.drawImage(this.sky,0,0,this.w,this.h);this.planet.draw(c,t);this.cinema.transit(c,this.w,this.h,t);
  for(const star of this.stars){const x=star.x*this.w,y=(star.y*this.h+(this.graphics.motion?t*star.z*(battle?4:1.2):0))%(this.h+4),a=.18+star.z*.45;c.globalAlpha=a;c.fillStyle=star.z>.9?'#ffcf9f':'#a8d8f2';c.fillRect(x,y,star.z>.8?1.4:.8,star.z>.8?1.4:.8);}c.globalAlpha=1;
  if(dock){c.strokeStyle='#76c4d511';c.lineWidth=.6;const cx=this.w*.5,cy=this.h*.47;for(const r of [75,135,210,300]){c.beginPath();c.ellipse(cx,cy,r*1.4,r*.75,0,0,TAU);c.stroke();}}
 }
 paintSky(c,level){c.fillStyle='#030a13';c.fillRect(0,0,this.w,this.h);
  if(this.backgroundReady){const scale=Math.max(this.w/this.background.naturalWidth,this.h/this.background.naturalHeight),w=this.background.naturalWidth*scale,h=this.background.naturalHeight*scale;c.drawImage(this.background,(this.w-w)/2,this.h-h,w,h);}else{const g=c.createLinearGradient(0,0,0,this.h);g.addColorStop(0,'#030a16');g.addColorStop(.65,'#0b2338');g.addColorStop(1,'#27526b');c.fillStyle=g;c.fillRect(0,0,this.w,this.h);c.fillStyle='#264862';c.beginPath();c.ellipse(this.w*.5,this.h*1.6,this.w*.9,this.h*.85,0,Math.PI,TAU);c.fill();}
  if(level){const haze=c.createRadialGradient(this.w*.8,this.h*.2,0,this.w*.6,this.h*.25,this.w*.8);haze.addColorStop(0,level.sky+'55');haze.addColorStop(1,level.sky+'00');c.fillStyle=haze;c.fillRect(0,0,this.w,this.h);
   if(level.id==='cinder'){const random=seeded(78);c.fillStyle='#b5a19030';for(let i=0;i<28;i++){const x=random()*this.w,y=this.h*(.06+random()*.5),size=1+random()*3;c.beginPath();c.moveTo(x,y-size);c.lineTo(x+size*1.7,y);c.lineTo(x+size,y+size*1.4);c.lineTo(x-size,y+size*.5);c.closePath();c.fill();}}
   if(level.id==='meridian'){const shade=c.createLinearGradient(0,0,this.w,this.h);shade.addColorStop(0,'#05071e88');shade.addColorStop(1,'#140b2533');c.fillStyle=shade;c.fillRect(0,0,this.w,this.h);}
  }
  paintFront(c,this.w,this.h,level);this.cinema.sky(c,this.w,this.h,level);
  // Filmic exposure protects silhouettes against the illuminated planet.
  const exposure=c.createLinearGradient(0,0,0,this.h);exposure.addColorStop(0,'#030a1620');exposure.addColorStop(.52,'#07111b1a');exposure.addColorStop(1,'#030e2055');c.fillStyle=exposure;c.fillRect(0,0,this.w,this.h);
  const vignette=c.createRadialGradient(this.w*.53,this.h*.49,this.w*.18,this.w*.5,this.h*.5,Math.max(this.w,this.h)*.72);vignette.addColorStop(0,'#02071100');vignette.addColorStop(1,'#020711b0');c.fillStyle=vignette;c.fillRect(0,0,this.w,this.h);
 }
 shipyard(run,selected,tool,expand,hover,t,hullTool){const c=this.ctx,m=mountAt(run,selected?.x,selected?.y),w=m?.type&&WEAPONS[m.type]?turretStats(m,run):WEAPONS[tool];
  if(selected&&w?.range){const p=position(footprintCenter(m?.type?m:{...selected,type:tool}));c.fillStyle=w.color+'04';c.strokeStyle=w.color+'32';c.lineWidth=.8;c.setLineDash([3,8]);c.beginPath();c.arc(p.x,p.y,w.range,0,TAU);c.fill();c.stroke();c.setLineDash([]);}
  const cells=hullIndex(run.modules),view=this.worldView(),step=Math.max(1,Math.ceil(12/(CELL*this.scale)));
  c.strokeStyle='#9ed5e225';c.lineWidth=.7/Math.max(.4,this.scale);c.beginPath();
  for(let y=Math.ceil((view.top-SHIP_Y)/CELL/step)*step;y<=(view.bottom-SHIP_Y)/CELL;y+=step)for(let x=Math.ceil((view.left-360)/CELL/step)*step;x<=(view.right-360)/CELL;x+=step){if(cells.has(x+','+y))continue;const p=position({x,y});c.moveTo(p.x-2,p.y);c.lineTo(p.x+2,p.y);c.moveTo(p.x,p.y-2);c.lineTo(p.x,p.y+2);}c.stroke();
  if(expand)for(const m of expansions(run)){const p=position(m);if(!this.visible(p,40))continue;const active=hover?.x===m.x&&hover?.y===m.y;const color=HULL_TYPES[hullTool||'deck'].color;c.fillStyle=color+(active?'25':'09');c.strokeStyle=color+(active?'ff':'99');if(active){const set=hullIndex(run.modules),mask=(set.has(m.x+','+(m.y-1))?1:0)|(set.has((m.x+1)+','+m.y)?2:0)|(set.has(m.x+','+(m.y+1))?4:0)|(set.has((m.x-1)+','+m.y)?8:0);c.save();c.globalAlpha=.6;this.stamp(hullTool==='scaffold'?scaffoldArt(mask):hullTool==='armor'?armoredArt():art.tile(mask,0),p.x,p.y);c.restore();}c.lineWidth=active?1.5:.7;c.setLineDash([7,3]);c.strokeRect(p.x-24,p.y-24,48,48);c.fillRect(p.x-24,p.y-24,48,48);c.setLineDash([]);c.beginPath();c.moveTo(p.x-7,p.y);c.lineTo(p.x+7,p.y);c.moveTo(p.x,p.y-7);c.lineTo(p.x,p.y+7);c.stroke();}
 }
 station(run,battle,selected,t,title,dt){const occupancy=occupancyIndex(run),visible=m=>title||this.visible(position(m,battle?.rotation.angle||0),CELL*(footprintSize(m.type)+1));const c=this.ctx,coords=new Set(run.modules.map(m=>m.x+','+m.y)),max=maxHull(run),health=title?1:run.hull/max;
  c.save();c.translate(360,SHIP_Y);c.rotate(battle?.rotation.angle||0);c.translate(-360,-SHIP_Y);
  // At strategic zoom a deck is only a few pixels wide. Draw its silhouette
  // and weapon lights, then restore full machinery automatically on zoom-in.
  if(CELL*this.scale<9&&!title){
   c.lineWidth=1/this.scale;c.strokeStyle='#91b4c4';c.beginPath();
   for(const m of run.modules){if(!visible(m))continue;const p=position(m);if(hullType(m)==='scaffold'){c.fillStyle='#ac986d';for(const [dx,dy]of [[0,-1],[1,0],[0,1],[-1,0]])if(coords.has((m.x+dx)+','+(m.y+dy))){c.fillRect(p.x+Math.min(0,dx*27)-5,p.y+Math.min(0,dy*27)-5,Math.abs(dx)*27+10,Math.abs(dy)*27+10);}continue;}c.fillStyle=m.type==='core'?'#c5fff0':hullType(m)==='armor'?'#7d8fa9':'#294c62';c.fillRect(p.x-27,p.y-27,54,54);
    for(const [dx,dy]of [[0,-1],[1,0],[0,1],[-1,0]])if(!coords.has((m.x+dx)+','+(m.y+dy))){if(dx){c.moveTo(p.x+dx*27,p.y-27);c.lineTo(p.x+dx*27,p.y+27);}else{c.moveTo(p.x-27,p.y+dy*27);c.lineTo(p.x+27,p.y+dy*27);}}
   }c.stroke();
   for(const m of run.modules)if(m.type&&m.type!=='core'&&visible(m)){const p=position(footprintCenter(m)),size=footprintSize(m.type)*CELL*.65;c.fillStyle=WEAPONS[m.type].color;c.fillRect(p.x-size/2,p.y-size/2,size,size);}
   c.restore();if(battle)this.rotationJets(run,battle);return;
  }
  this.cinema.chassis(c,run.modules,visible);
  // Soft ambient occlusion beneath the connected hull, then its raised armor.
  for(const m of run.modules){if(!visible(m)||hullType(m)==='scaffold')continue;const p=position(m);c.save();c.globalAlpha=.65;c.drawImage(art.glow('#000000'),p.x-33,p.y-21,74,74);c.restore();}
  for(const m of run.modules){if(!visible(m))continue;const p=position(m),mask=(coords.has(m.x+','+(m.y-1))?1:0)|(coords.has((m.x+1)+','+m.y)?2:0)|(coords.has(m.x+','+(m.y+1))?4:0)|(coords.has((m.x-1)+','+m.y)?8:0);if(hullType(m)==='scaffold'){this.stamp(scaffoldArt(mask),p.x,p.y);continue;}this.stamp(art.tile(mask,Math.abs(m.x*3+m.y)%3),p.x,p.y);if(hullType(m)==='armor')this.stamp(armoredArt(),p.x,p.y);
   if(!(mask&4))this.engine(p.x,p.y+28,t+m.x*.3,health);
   if(health<.75){const random=seeded((m.x+7)*512+(m.y+4)*93);c.globalAlpha=(1-health)*.65;for(let i=0;i<4;i++){c.fillStyle='#0b1017';c.beginPath();c.ellipse(p.x+(random()-.5)*38,p.y+(random()-.5)*38,3+random()*7,2+random()*4,random()*TAU,0,TAU);c.fill();}c.globalAlpha=1;}
  }
  for(const m of [...run.modules].sort((a,b)=>Number(!!a.type)-Number(!!b.type))){if(!visible(m)||!m.type&&occupancy.get(m.x+','+m.y)?.type)continue;const p=position(footprintCenter(m)),key=m.x+','+m.y,signature=m.type+':'+m.level+':'+hullType(m),previous=this.modules.get(key);if(!title){if(previous!==undefined&&previous!==signature||previous===undefined&&this.modules.size>=5)this.assembly.set(key,this.clock);this.modules.set(key,signature);}const birth=this.assembly.get(key),age=birth===undefined?1:clamp((this.clock-birth)/.65,0,1);
   if(m.type==='core'){this.stamp(art.core(),p.x,p.y-2);this.glow(p.x,p.y-14,23,'#77e5f2',.23);const blink=this.graphics.motion?.5+.5*Math.sin(t*2):.6;this.glow(p.x-21,p.y-16,5,'#ffa55b',blink*.4);this.glow(p.x+21,p.y-16,5,'#80f0e0',(1-blink)*.4);}
   else if(m.type){c.save();c.translate(p.x,p.y);if(age<1&&this.graphics.motion)c.scale(.82+.18*ease(age),.82+.18*ease(age));this.turret(m,battle,t,dt);c.restore();}
   else if(hullType(m)!=='scaffold'){c.strokeStyle='#668b9d';c.lineWidth=.8;c.beginPath();c.arc(p.x,p.y,12,0,TAU);c.stroke();c.strokeStyle='#a0c6ca';c.beginPath();c.moveTo(p.x-5,p.y);c.lineTo(p.x+5,p.y);c.moveTo(p.x,p.y-5);c.lineTo(p.x,p.y+5);c.stroke();}
   if(age<1){this.glow(p.x,p.y,45,'#8fe7de',(1-age)*.45);c.strokeStyle='#acfff0';c.globalAlpha=(1-age)*.8;c.lineWidth=.8;c.strokeRect(p.x-24,p.y-24,48,48);c.beginPath();c.moveTo(p.x-23,p.y-24+age*48);c.lineTo(p.x+23,p.y-24+age*48);c.stroke();c.globalAlpha=1;}
   if(footprintSize(m.type)===1&&selected?.x===m.x&&selected?.y===m.y&&!battle&&!title){c.strokeStyle='#ffe0a1';c.lineWidth=1.2;for(const [dx,dy]of [[-1,-1],[1,-1],[-1,1],[1,1]]){c.beginPath();c.moveTo(p.x+dx*30,p.y+dy*20);c.lineTo(p.x+dx*30,p.y+dy*30);c.lineTo(p.x+dx*20,p.y+dy*30);c.stroke();}c.fillStyle='#f2d099';c.font='5px monospace';c.textAlign='center';}
  }

  this.cinema.reactor(c,t,!!battle);
  if(health<.35){this.glow(360,SHIP_Y,90,'#ff734b',.1);for(const m of run.modules.filter((_,i)=>i%3===0)){const p=position(m);this.glow(p.x+12,p.y-8,10,'#ff9956',.25);}}
  c.restore();if(battle){for(const module of run.modules)drawThermal(this,module,battle,t);jammedMounts(this,battle);this.rotationJets(run,battle);}
 }
 rotationJets(run,battle){
  if(!battle.rotation.turning)return;const c=this.ctx,a=battle.rotation.angle,p=battle.rotation.elapsed/4,power=Math.sin(Math.PI*p);
  c.save();c.translate(360,SHIP_Y);c.rotate(a);c.globalCompositeOperation='lighter';
  for(const sign of [-1,1]){const edge=run.modules.reduce((best,m)=>sign*m.x>sign*best.x?m:best);c.save();c.translate(edge.x*CELL+sign*27,edge.y*CELL);c.rotate(sign>0?0:Math.PI);this.glow(0,15,16,'#8eefff',.32*power,1.7);c.fillStyle='#c2ffff';c.globalAlpha=.8*power;c.beginPath();c.moveTo(-4,0);c.lineTo(0,24*power);c.lineTo(4,0);c.fill();c.restore();}
  c.restore();
 }
 engine(x,y,t,health){const c=this.ctx,intensity=this.graphics.motion?1+.09*Math.sin(t*17)+.06*Math.sin(t*29):1;metal(c,cut(x-12,y-3,24,9,2),{top:'#85999f',mid:'#3b5266',bottom:'#112635',depth:3});c.fillStyle='#081828';c.fillRect(x-9,y,18,6);this.glow(x,y+9,26,'#3fadd9',.32,1.8);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.8;const length=(health<.3?20:34)*intensity,g=c.createLinearGradient(0,y+2,0,y+length);g.addColorStop(0,'#c9fff1');g.addColorStop(.2,'#70dcf0b0');g.addColorStop(1,'#397be000');c.fillStyle=g;c.beginPath();c.moveTo(x-8,y+3);c.bezierCurveTo(x-6,y+length*.5,x-3,y+length,x,y+length);c.bezierCurveTo(x+3,y+length,x+6,y+length*.5,x+8,y+3);c.fill();for(let i=0;i<4;i++){c.fillStyle='#d0fff56a';c.fillRect(x-6+i*4,y+2,1.4,6);}c.restore();}
 turret(m,battle,t,dt){const c=this.ctx,w=WEAPONS[m.type],key=m.x+','+m.y,target=battle?.angles.get(key)??-Math.PI/2,cooldown=battle?.cooldowns.get(key)||0;let state=this.turrets.get(key);if(!state||state.type!==m.type){state={type:m.type,angle:target,cooldown,recoil:0,heat:0};this.turrets.set(key,state);}if(cooldown>state.cooldown+.04){state.recoil=['siege','artillery'].includes(m.type)?5:3;state.heat=1;}state.cooldown=cooldown;state.recoil*=Math.exp(-dt*17);state.heat*=Math.exp(-dt*5);const turn=Math.atan2(Math.sin(target-state.angle),Math.cos(target-state.angle));state.angle+=turn*(1-Math.exp(-dt*28));if(!battle)state.angle=-Math.PI/2;
  this.stamp(art.base(m.type));c.save();c.rotate(!w.drones&&m.type!=='starfall'&&(w.damage>0||w.cooling)?state.angle+Math.PI/2-(battle?.rotation.angle||0):0);c.translate(0,state.recoil);this.stamp(art.head(m.type));const thermal=battle?.thermal.states.get(key);if(thermal?.heat>0){c.save();c.globalAlpha=thermal.heat/100*.8;this.stamp(art.hotHead(m.type));c.restore();}
  if(state.heat>.05)this.glow(0,-20,18,w.color,state.heat*.24);
  if(m.type==='gravity'){c.strokeStyle='#e1bcff';c.lineWidth=1;c.beginPath();c.ellipse(0,0,12,5,this.graphics.motion?t*1.1:0,0,TAU);c.stroke();c.strokeStyle='#a589ed';c.beginPath();c.ellipse(0,0,13,5,this.graphics.motion?-t*.9:.8,0,TAU);c.stroke();this.glow(0,0,15,w.color,.14);}
  if(m.type==='tesla'){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#e3caff';c.lineWidth=.7;c.globalAlpha=.6;for(const [x,y]of [[-14,-17],[14,-17],[0,3]]){c.beginPath();c.moveTo(x,y);c.lineTo(x*.5+(this.graphics.motion?Math.sin(t*22+x)*2:1),y*.5-5);c.lineTo(0,-26);c.stroke();}c.restore();this.glow(0,-24,14,w.color,.21);}
  if(m.type==='beam'||m.type==='cryo'||m.type==='plasma'){const power=battle?clamp(1-cooldown/w.rate,.1,1):.45;this.glow(0,m.type==='plasma'?-25:-20,18,w.color,power*.35);}
  if(m.type==='drones'){const open=battle?clamp(battle.time*.8,0,1):.15;for(const x of [-16,3]){c.fillStyle='#06111c';c.fillRect(x+1,-14,11,25);c.fillStyle='#4b6c7a';c.fillRect(x+1,-14,5*(1-open),25);c.fillRect(x+7+open*4,-14,5*(1-open),25);c.fillStyle=w.color;for(let i=0;i<3;i++)c.fillRect(x+3,-10+i*8,1,2);}}
  if(m.type==='nanites'){this.glow(0,0,19,w.color,.12);if(this.graphics.motion){c.strokeStyle='#86ecba66';c.lineWidth=.8;c.beginPath();c.arc(0,0,15,t*.8,t*.8+2);c.stroke();}}
  if(w.size)capitalMotion(this,m,battle,t,cooldown);
  c.restore();for(let i=0;i<m.level;i++){c.fillStyle='#07111b';c.fillRect(-9+i*7,w.size?w.size*27-10:22,5,3);c.fillStyle=w.color;c.fillRect(-8+i*7,w.size?w.size*27-10:22,3,1.5);}
 }
 enemy(e,t,decorative=false){const c=this.ctx,r=e.radius||ENEMIES[e.type].radius,base=e.boss?54:e.type==='carrier'?43:28,scale=r/base*1.08,bank=e.type==='skimmer'?Math.sin((e.t||0)*2.2+e.phase)*.16:e.boss?Math.sin(t*.35)*.025:Math.sin(t+e.phase)*.025;c.save();c.translate(e.x,e.y);c.rotate(bank+Math.PI);if(e.cloaked)c.globalAlpha=.25;
  for(const x of e.boss?[-38,-19,19,38]:e.type==='carrier'?[-24,24]:[-r*.47,r*.47]){this.glow(x,r*.65,8+(r*.12),'#ff9a62',.35,2);c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#ffc195';c.lineWidth=e.boss?3:1.8;c.beginPath();c.moveTo(x,r*.55);c.lineTo(x,r*.8+(this.graphics.motion?Math.sin(t*19+x)*2:0));c.stroke();c.restore();}
  this.stamp(art.enemy(e.type),0,0,scale);invasionState(this,e,t);
  if(e.cloaked){c.strokeStyle='#a5e9ff66';c.lineWidth=.7;for(const dx of [-5,5]){c.beginPath();c.ellipse(dx,0,r+8,r+14,.2,0,TAU);c.stroke();}}
  if(e.type==='rammer'&&e.dashing)this.glow(0,r+9,26,'#ff9c61',.6,1.7);
  if(e.type==='mender'){c.strokeStyle='#9ff2ba55';c.lineWidth=.7;c.beginPath();c.arc(0,0,r+6,this.graphics.motion?t*.8:0,(this.graphics.motion?t*.8:0)+4.6);c.stroke();this.glow(0,0,17,e.color,.15);}
  if(e.type==='brood'){for(const x of [-30,30])this.glow(x,9,18,e.color,.16+(this.graphics.motion?Math.sin(t*2+x)*.06:0));}
  if(e.type==='eclipse'){c.strokeStyle=e.color;c.globalAlpha=.55;c.lineWidth=.8;for(let i=0;i<8;i++){const a=i/8*TAU+(this.graphics.motion?t*.2:0);c.beginPath();c.arc(0,0,r+5,a,a+.36);c.stroke();}c.globalAlpha=1;}
  if(e.boss&&e.stage===2)this.glow(0,-12,r*.8,e.color,.25);
  if(e.charge)this.glow(0,-r*.5,20+25*(1-e.charge.remaining/e.charge.duration),e.color,.5);
  if(e.marked>0){c.strokeStyle='#9affcc';c.lineWidth=.8;for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){c.save();c.rotate(a);c.beginPath();c.moveTo(r+7,-5);c.lineTo(r+11,-5);c.lineTo(r+11,5);c.stroke();c.restore();}}
  if(e.jam>0){c.strokeStyle='#a9d7ff';c.lineWidth=.9;c.beginPath();c.moveTo(-r,-r-10);c.lineTo(-5,-r-6);c.lineTo(4,-r-14);c.lineTo(r,-r-10);c.stroke();}
  if(e.fracture>0){c.strokeStyle='#ffbc80';c.lineWidth=1;c.beginPath();c.moveTo(-8,-9);c.lineTo(3,-1);c.lineTo(-3,4);c.lineTo(9,13);c.stroke();}
  if(e.flash>0){this.glow(0,-3,r*1.3,e.shield>0?'#bdcaff':'#ffd6af',e.flash*2.1);}
  if(e.shield>0){c.strokeStyle='#b8b5ff5c';c.lineWidth=.8;const sh=r+9;c.beginPath();c.ellipse(0,0,sh,sh*1.13,0,0,TAU);c.stroke();for(let i=0;i<6;i++){const a=i/6*TAU+(this.graphics.motion?t*.2:0);c.beginPath();c.arc(0,0,sh,a,a+.2);c.stroke();}this.glow(0,0,sh,'#8675df',.08);}
  if(e.slow>0){c.strokeStyle='#a0f3ff90';c.lineWidth=.7;for(let i=0;i<6;i++){const a=i/6*TAU;const x=Math.cos(a)*(r+5),y=Math.sin(a)*(r+5);c.beginPath();c.moveTo(x,y-3);c.lineTo(x,y+3);c.moveTo(x-3,y);c.lineTo(x+3,y);c.stroke();}}
  c.restore();if(!decorative&&e.hp<e.maxHp&&!e.boss){c.fillStyle='#030a12bb';c.fillRect(e.x-r,e.y-r-12,r*2,3);c.fillStyle=e.color;c.fillRect(e.x-r,e.y-r-12,r*2*clamp(e.hp/e.maxHp,0,1),2);}
 }
 telegraph(e,t){
  const c=this.ctx,q=e.charge,p=clamp(1-q.remaining/q.duration,0,1);c.save();
  if(q.kind==='shield'){c.strokeStyle='#bdc9ff';c.lineWidth=2;c.beginPath();c.arc(e.x,e.y,e.radius+14,-Math.PI/2,-Math.PI/2+p*TAU);c.stroke();}
  else for(const target of q.targets){
   const color=({ram:'#ffb76f',jam:'#f4d582',siphon:'#9de6bd',jump:'#9deaff'})[q.kind]||'#ff8ea8';c.strokeStyle=color;c.lineWidth=1+p;c.globalAlpha=.35+p*.4;c.setLineDash([6,5]);c.lineDashOffset=this.graphics.motion?-t*18:0;c.beginPath();c.moveTo(e.x,e.y);c.lineTo(target.x,target.y);c.stroke();c.setLineDash([]);
   c.globalAlpha=.8;c.lineWidth=1;c.strokeRect(target.x-17,target.y-17,34,34);c.beginPath();c.arc(target.x,target.y,23,-Math.PI/2,-Math.PI/2+p*TAU);c.stroke();
  }
  c.globalAlpha=1;c.textAlign='center';c.font='7px monospace';c.fillStyle=q.kind==='shield'?'#cbd5ff':'#ffc3b6';c.fillText(({shield:'SHIELD CHARGING',ram:'COLLISION LOCK',jam:'HARDPOINT JAM',siphon:'ENERGY SIPHON',jump:'PHASE JUMP'})[q.kind]||'BEAM LOCK',e.x,e.y-e.radius-18);c.restore();
 }
 fighter(d,t){const c=this.ctx;c.save();c.translate(d.x,d.y);c.rotate(d.angle+Math.PI/2);if(d.capital)c.scale(1.5,1.5);this.glow(0,9,10,'#6ce9e8',.3,1.4);this.stamp(art.enemy('skimmer'),0,0,.25);c.fillStyle='#c7fff5';c.fillRect(-1,-4,2,5);c.strokeStyle='#7deed2';c.lineWidth=.7;c.beginPath();c.moveTo(-7,4);c.lineTo(-3,-2);c.moveTo(7,4);c.lineTo(3,-2);c.stroke();c.restore();}
 projectile(p,t){this.fire.projectile(this.ctx,p,t);}
 field(f,t){this.fire.field(this.ctx,f,t);}
 barrier(run,battle,t){this.cinema.shield(this.ctx,run,battle,t);const c=this.ctx,r=70+run.modules.length*4,alpha=.1+battle.barrier/80*.2;c.save();c.strokeStyle='#94caff';c.lineWidth=1;c.globalAlpha=alpha;c.beginPath();c.ellipse(360,SHIP_Y,r,110,0,0,TAU);c.stroke();for(let i=0;i<14;i++){const a=i/14*TAU;c.beginPath();c.ellipse(360,SHIP_Y,r+5,115,0,a,a+.17);c.stroke();}c.restore();}
 effect(f,t){if(capitalEffect(this,f,this.graphics.motion?t:0))return;if(f.type==='cooling'){drawCoolant(this,f,t);return;}const c=this.ctx,a=clamp(f.life/f.maxLife,0,1);if(this.fire.effect(c,f,t)||['burst','impact'].includes(f.type))return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;
  if(['pulse','corona','phoenix','sanctuary','uplink'].includes(f.type)){const radius=f.radius*(1-a);c.strokeStyle=f.color;c.lineWidth=4*a;c.beginPath();c.arc(f.x,f.y,radius,0,TAU);c.stroke();c.lineWidth=1;c.globalAlpha=a*.4;c.beginPath();c.arc(f.x,f.y,radius*.93,0,TAU);c.stroke();this.glow(f.x,f.y,160,f.color,a*.3);}
  else if(f.type==='echo'||f.type==='collapse'){c.strokeStyle=f.color;c.lineWidth=1.5;c.setLineDash(f.type==='echo'?[4,5]:[]);c.beginPath();c.arc(f.x,f.y,f.radius*(f.type==='collapse'?a:1),0,TAU);c.stroke();this.glow(f.x,f.y,24,f.color,(1-a)*.4);}
  else if(['phase','deploy','disrupt'].includes(f.type)){c.strokeStyle=f.color;c.lineWidth=f.type==='phase'?3:1;c.beginPath();c.arc(f.x,f.y,f.radius*(1-a),0,TAU);c.stroke();this.glow(f.x,f.y,f.radius,f.color,a*.18);}
  c.restore();}
 overlay(run,battle,t,paused,title){const c=this.ctx;if(this.effects.damage>0){const g=c.createRadialGradient(this.w*.5,this.h*.5,this.h*.35,this.w*.5,this.h*.5,Math.max(this.w,this.h)*.72);g.addColorStop(0,'#ff4c3600');g.addColorStop(1,`rgba(220,55,37,${this.effects.damage*.27})`);c.fillStyle=g;c.fillRect(0,0,this.w,this.h);}
  this.contacts=battle?offscreenContacts(battle.enemies,this,this.w,this.h):[];
  if(battle){drawContacts(c,this.contacts);const boss=battle.enemies.find(e=>e.boss&&e.hp>0);if(boss){
   const width=Math.min(this.w*.78,410),x=(this.w-width)/2,y=28;c.fillStyle='#070e1cee';c.fillRect(x-10,y-16,width+20,61);c.fillStyle=boss.color;c.font=`${this.w<450?9:11}px DM, sans-serif`;c.textAlign='left';c.fillText(boss.name.toUpperCase(),x,y-4);c.textAlign='right';c.fillStyle='#ccd3dc';c.fillText(Math.ceil(boss.hp/boss.maxHp*100)+'%',x+width,y-4);
   c.fillStyle='#402b38';c.fillRect(x,y+5,width,4);c.fillStyle=boss.color;c.fillRect(x,y+5,width*clamp(boss.hp/boss.maxHp,0,1),4);
   if(boss.maxShield){c.fillStyle='#273954';c.fillRect(x,y+13,width,2);c.fillStyle='#b7ceff';c.fillRect(x,y+13,width*clamp(boss.shield/boss.maxShield,0,1),2);}
   c.textAlign='left';c.font='8px monospace';c.fillStyle=boss.charge?'#ffd49e':'#aab9c9';c.fillText(boss.charge?(({shield:'SHIELD RECHARGING',jam:'HARDPOINT JAM CHARGING',siphon:'ENERGY SIPHON CHARGING',jump:'PHASE JUMP CHARGING'})[boss.charge.kind]||'BEAM VOLLEY CHARGING')+' · EMP SURGE TO INTERRUPT':`PHASE ${boss.stage||1} / 2 · ${boss.stage===2?'ENRAGED':boss.role}`,x,y+29);
  }
   if(battle.time<2.5&&!paused){const alpha=clamp(Math.min(battle.time*2,(2.5-battle.time)*2),0,1);c.globalAlpha=alpha;c.textAlign='center';c.fillStyle='#d8d9ca';c.font=`${this.w<500?21:32}px Barlow, sans-serif`;c.fillText('WAVE '+String(run.wave).padStart(2,'0'),this.w/2,this.h*.25);c.font='8px DM, sans-serif';c.fillStyle='#d2ba93';c.fillText(run.wave%5===0?'CAPITAL SHIP SIGNATURE DETECTED':'DEFENSE GRID ONLINE  /  WEAPONS FREE',this.w/2,this.h*.25+19);c.globalAlpha=1;}
   if(t-this.effects.bossDown<2){c.globalAlpha=clamp(2-(t-this.effects.bossDown),0,1);c.textAlign='center';c.font='12px Barlow, sans-serif';c.fillStyle='#f6d29b';c.fillText('CAPITAL SHIP DESTROYED',this.w/2,99);c.globalAlpha=1;}
  }
  if(battle&&!paused)this.cinema.arrival(c,this.w,this.h,battle,t);
  if(paused){c.fillStyle='#030a1744';c.fillRect(0,0,this.w,this.h);c.fillStyle='#efd9b0';c.textAlign='center';c.font='12px DM, sans-serif';c.fillText('DEFENSE PAUSED',this.w/2,this.h*.4);}
 }
 worldView(){return {left:-this.ox/this.scale,right:(this.w-this.ox)/this.scale,top:-this.oy/this.scale,bottom:(this.h-this.oy)/this.scale};}
 visible(p,margin=60){const v=this.worldView();return p.x+margin>=v.left&&p.x-margin<=v.right&&p.y+margin>=v.top&&p.y-margin<=v.bottom;}
 inspect(){return {camera:{manual:!!this.camera.manual,overview:this.camera.overview,contacts:this.contacts||[],zoom:this.scale,fit:this.camera.fit},backgroundReady:this.backgroundReady,particles:this.effects.particles.length,particleLimit:this.graphics.particles,quality:this.graphics.settings.quality,motion:this.graphics.motion,settings:{...this.graphics.settings},clock:this.clock,cacheEntries:art.cache.size,hullRasterBuilds:this.cinema.layoutBuilds,planetRasterBuilds:this.planet.builds,planetPhase:this.planet.phase,averageDrawMs:this.frameTimes.length?this.frameTimes.reduce((a,b)=>a+b,0)/this.frameTimes.length:0};}
}
