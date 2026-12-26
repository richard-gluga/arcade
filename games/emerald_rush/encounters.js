// Stage-owned enemies and obstacles. Simulation state stays in the current run.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const ENEMY_TYPES=Object.freeze({
 crab:{name:'Patrol Crab',behavior:'patrol',color:'#ed815e',points:250,hint:'Jump or roll into its shell.'},
 skipper:{name:'Shell Skipper',behavior:'hop',color:'#ffcf88',points:300,hint:'A hopping hermit. Meet it with a jump or roll.'},
 wasp:{name:'Coconut Wasp',behavior:'shooter',color:'#efc75b',points:350,hint:'Its amber eye warns before a coconut shot. Jump into it.'},
 bat:{name:'Prism Bat',behavior:'swoop',color:'#d4a8ff',points:350,hint:'It marks a low swoop. Jump or roll through the bat.'},
 snail:{name:'Shard Snail',behavior:'shield',color:'#89e8ef',points:400,hint:'Stomp its shell, or roll into it while it glows green.'},
 sentry:{name:'Lance Sentry',behavior:'charge',color:'#ffd98e',points:350,hint:'It winds up before charging. Roll to counter it.'},
 owl:{name:'Clockwork Owl',behavior:'glide',color:'#eab57a',points:350,hint:'It sweeps a broad high arc. Jump into its body.'},
 roller:{name:'Snowball Roller',behavior:'roll',color:'#e1ffff',points:300,hint:'It rolls faster nearby. Jump or spin into it.'},
 hare:{name:'Frost Hare',behavior:'double-hop',color:'#a2ece9',points:350,hint:'Watch its short hop followed by a high leap.'},
 salamander:{name:'Ember Salamander',behavior:'flame',color:'#ff9f6b',points:400,hint:'Jump over its flame breath and strike its body.'},
 beetle:{name:'Boiler Beetle',behavior:'armored-charge',color:'#eab17e',points:450,hint:'Stomp it, or strike the green core after its charge.'},
 satellite:{name:'Satellite Drone',behavior:'orbit',color:'#b8fff1',points:350,hint:'It follows an elliptical orbit. Jump into the passing drone.'},
 bloom:{name:'Bloom Spitter',behavior:'lob',color:'#f4aee2',points:400,hint:'Its opening petals warn of three arcing spores.'},
});
export const OBSTACLE_TYPES=Object.freeze({
 geyser:{name:'Tidal Geyser',behavior:'pulse',color:'#a7f3ff',w:70,h:92,period:4.4,warning:.85,active:1.05,cue:'JUMP',hint:'Bubbles warn before a water burst. Jump across.'},
 driftwood:{name:'Driftwood Barricade',behavior:'break',color:'#dfb47b',w:78,h:58,cue:'ROLL',hint:'Roll or jump into the logs to break through for 100 points.'},
 stalactite:{name:'Falling Stalactite',behavior:'fall',color:'#c5c7ff',w:50,h:65,cue:'KEEP MOVING',hint:'A marked shadow warns of falling stone. Keep moving clear.'},
 crystal:{name:'Resonance Spikes',behavior:'pulse',color:'#d1a4ff',w:88,h:64,period:3.8,warning:.75,active:.9,cue:'JUMP',hint:'Crystals glow before rising. Jump or cross while they are dim.'},
 pendulum:{name:'Sunsteel Pendulum',behavior:'swing',color:'#ffcf8c',w:300,h:48,cue:'WATCH THE SWING',hint:'Watch the mace swing and pass when it lifts away.'},
 gust:{name:'Skyway Updraft',behavior:'launch',color:'#fff1ba',w:130,h:150,cue:'UPDRAFT',hint:'Jump into the gust to ride upward. Steer through the air.'},
 ice:{name:'Black Ice',behavior:'ice',color:'#b7ffff',w:280,h:0,cue:'BRAKE EARLY',hint:'Ice reduces grip. Brake early, or jump to regain control.'},
 boulder:{name:'Avalanche Boulder',behavior:'boulder',color:'#d5f4ff',w:330,h:58,cue:'JUMP THE BOULDER',hint:'Shaking snow warns before a boulder rolls toward you.'},
 press:{name:'Foundry Press',behavior:'press',color:'#ffbb73',w:90,h:65,period:4.6,warning:1,active:1.2,cue:'TIME THE PRESS',hint:'Amber lights warn before the hammer drops. Wait for it to rise.'},
 conveyor:{name:'Reversing Conveyor',behavior:'belt',color:'#e9ae74',w:270,h:0,cue:'MOVING BELT',hint:'The arrows show the belt direction. Jump to leave its pull.'},
 laser:{name:'Photon Gate',behavior:'pulse',color:'#ffb4ed',w:58,h:112,period:4.2,warning:1,active:1.15,cue:'TIME THE BEAM',hint:'A dashed beam charges before firing. Wait for it to switch off.'},
 gravity:{name:'Gravity Well',behavior:'gravity',color:'#b3ffe7',w:210,h:320,cue:'LOW GRAVITY',hint:'The glowing field softens gravity. Hold jump for a longer arc.'},
});
export const FIELD_GUIDES=Object.freeze({
 coast:{enemies:['skipper','wasp'],obstacles:['geyser','driftwood']},
 crystal:{enemies:['bat','snail'],obstacles:['stalactite','crystal']},
 citadel:{enemies:['sentry','owl'],obstacles:['pendulum','gust']},
 aurora:{enemies:['roller','hare'],obstacles:['ice','boulder']},
 cinder:{enemies:['salamander','beetle'],obstacles:['press','conveyor']},
 orbit:{enemies:['satellite','bloom'],obstacles:['laser','gravity']},
});

export function encounterLayout(spec,objectY){
 const guide=FIELD_GUIDES[spec.theme],obstacles=[];
 if(spec.OBSTACLE_PLACEMENTS)return {guide,obstacles:spec.OBSTACLE_PLACEMENTS.map((o,i)=>({...OBSTACLE_TYPES[o.type],...o,id:spec.id+'-obstacle-'+i,y:objectY(o),offset:i*.71})),enemies:spec.enemyPlacements.map((e,i)=>({...e,type:e.type|| (i%3===0?'crab':guide.enemies[(i-1)%2])}))};
 const occupied=(x,w,surface)=>{
  const close=(o,padding)=>o.surface===surface&&Math.abs(o.x-x)<w/2+padding;
  return (!surface&&spec.GAPS.some(([a,b])=>x+w/2+100>a&&x-w/2-100<b))||
   spec.SPIKES.some(o=>close(o,o.w+100))||spec.SPRINGS.some(o=>close(o,230))||
   spec.BOOSTS.some(o=>close(o,110))||spec.enemyPlacements.some(o=>close(o,140))||
   obstacles.some(o=>close(o,o.w/2+130));
 };
 function place(type,desired,min,max,surface){
  const def=OBSTACLE_TYPES[type];
  for(let i=0;i<50;i++){const x=desired+(i%2?1:-1)*Math.ceil(i/2)*55;if(x-def.w/2<min||x+def.w/2>max||occupied(x,def.w,surface))continue;
   obstacles.push({...def,type,id:spec.id+'-obstacle-'+obstacles.length,x,surface,y:objectY({x,surface}),offset:obstacles.length*.71});return;}
  throw Error(`No safe ${type} placement in ${spec.id}: ${surface||'lower route'}`);
 }
 for(const [i,r]of spec.ROUTES.entries()){
  place(guide.obstacles[i%2],r.entry+1600,r.entry+900,r.end-350);
  const upper=spec.PLATFORMS.find(p=>p.id===r.id+'-b');
  place(guide.obstacles[(i+1)%2],upper.x+upper.w*.53,upper.x+230,upper.x+upper.w-230,upper.id);
 }
 return {guide,obstacles,enemies:spec.enemyPlacements.map((e,i)=>({...e,type:i%3===0?'crab':guide.enemies[(i-1)%2]}))};
}
export function spawnEnemy(spec,level,index=0){
 const def=ENEMY_TYPES[spec.type],e={...spec,...def,home:spec.x,phase:index*1.7,clock:index*.37,rollAngle:index*.37*1.3,state:'idle',timer:0,dead:false,armored:false,facing:-1,target:spec.x};
 e.y=level.objectY(e)-20;
 if(['shooter','swoop','glide','orbit'].includes(e.behavior))e.y-=100;
 return e;
}
export const spawnObstacles=specs=>specs.map(o=>({...o,state:'idle',timer:0,clock:o.offset,broken:false,hitX:o.x,hitY:o.y-o.h/2}));
export function resetEncounterAttacks(game){
 game.projectiles=[];
 game.enemies=game.enemies.map((e,i)=>({...spawnEnemy({...e,x:e.home},game.level,i),dead:e.dead}));
 const broken=new Set(game.obstacles.filter(o=>o.broken).map(o=>o.id));
 game.obstacles=spawnObstacles(game.level.OBSTACLES).map(o=>({...o,broken:broken.has(o.id)}));
}
export function movementField(game){
 const p=game.player,l=game.level,tuning={traction:1,drag:1,gravity:1900,belt:0};
 for(const o of game.obstacles){
  if(Math.abs(p.x-o.x)>o.w/2)continue;
  const floor=l.objectY(o,p.x);
  if(o.behavior==='gravity'&&p.y>floor-o.h&&p.y<floor+10)tuning.gravity=850;
  if(!p.grounded||Math.abs(p.y+25-floor)>8)continue;
  if(o.behavior==='ice'){tuning.traction=.38;tuning.drag=.12;}
  if(o.behavior==='belt')tuning.belt=Math.sin(o.clock*.8)>=0?190:-190;
 }
 return tuning;
}
// Swept relative segment against an expanded box avoids tunnelling at dash speed.
export function sweptHit(p,x,y,rx,ry,oldX=x,oldY=y){
 const sx=p.px-oldX,sy=p.py-oldY,dx=p.x-x-sx,dy=p.y-y-sy;let enter=0,leave=1;
 for(const [origin,delta,r]of [[sx,dx,rx],[sy,dy,ry]]){
  if(Math.abs(delta)<1e-8){if(Math.abs(origin)>r)return false;continue;}
  const a=(-r-origin)/delta,b=(r-origin)/delta;enter=Math.max(enter,Math.min(a,b));leave=Math.min(leave,Math.max(a,b));if(enter>leave)return false;
 }return true;
}
function reward(game,e){e.dead=true;game.score+=e.points;game.burst(e.x,e.y,e.color,18,200);game.popup(e.x,e.y-40,'+'+e.points);if(!game.player.grounded)game.player.vy=Math.min(game.player.vy,-440);game.event('enemy');}
function transition(e,state){e.state=state;e.timer=0;}
function shoot(game,e,vx,vy,gravity=0){
 if(game.projectiles.length>=48)return;
 game.projectiles.push({x:e.x,y:e.y,px:e.x,py:e.y,vx,vy,gravity,life:2.6,color:e.color,kind:e.behavior==='lob'?'spore':'coconut',surface:e.surface});
}
function updateEnemy(game,e,dt){
 const l=game.level,p=game.player,oldX=e.x,oldY=e.y;
 e.clock+=dt;e.timer+=dt;
 const near=Math.abs(p.x-e.x)<480&&Math.abs(p.y-(l.objectY(e)-45))<170;
 const phase=e.clock,base=l.objectY(e)-23;
 if(e.behavior==='patrol'){e.x=e.home+Math.sin(phase*1.8)*45;e.y=l.objectY(e)-20;}
 if(e.behavior==='hop'||e.behavior==='double-hop'){
  e.x=e.home+Math.sin(phase*1.6)*(e.behavior==='hop'?45:65);
  const t=phase%(e.behavior==='hop'?2.3:2.8),jump=e.behavior==='hop'?Math.max(0,Math.sin(Math.min(1,t/.8)*Math.PI))*75:t<.65?Math.sin(t/.65*Math.PI)*48:t<1.7?Math.sin((t-.65)/1.05*Math.PI)*120:0;
  e.y=l.objectY(e)-23-jump;
 }
 if(e.behavior==='glide'){e.x=e.home+Math.sin(phase*1.2)*110;e.y=l.objectY(e)-115+Math.sin(phase*2.4)*60;}
 if(e.behavior==='orbit'){e.x=e.home+Math.cos(phase*1.65)*92;e.y=l.objectY({x:e.home,surface:e.surface})-112+Math.sin(phase*1.65)*65;}
 if(e.behavior==='roll'){e.rollAngle+=(near?2.2:1.3)*dt;e.x=e.home+Math.sin(e.rollAngle)*75;e.y=l.objectY(e)-25;}
 if(e.behavior==='shield'){e.x=e.home+Math.sin(phase)*32;e.y=l.objectY(e)-23;e.armored=phase%3.8<2.2;e.state=e.armored?'guard':'open';}
 if(['charge','armored-charge','swoop','shooter','flame','lob'].includes(e.behavior)){
  if(e.state==='idle'&&near){e.facing=p.x<e.x?-1:1;e.target=clamp(p.x,e.home-150,e.home+150);e.from=e.x;transition(e,'warning');}
  if(e.state==='warning'&&e.timer>=.85){transition(e,'attack');
   if(e.behavior==='shooter'){const dx=p.x-e.x,dy=p.y-e.y,dist=Math.hypot(dx,dy)||1;shoot(game,e,dx/dist*270,dy/dist*270);}
   if(e.behavior==='lob')for(const vx of [-180,0,180])shoot(game,e,vx,-290,550);
  }
  if(e.behavior==='shooter'){e.x=e.home+Math.sin(phase*2)*32;e.y=base-90+Math.sin(phase*3)*19;}
  if(e.behavior==='flame'||e.behavior==='lob'){e.y=base;}
  if(e.behavior==='charge'||e.behavior==='armored-charge'){
   if(e.state==='attack')e.x=clamp(e.x+e.facing*440*dt,e.home-150,e.home+150);
   else if(e.state==='idle')e.x+=(e.home-e.x)*Math.min(1,dt*2);
   e.y=l.objectY(e)-23;e.armored=e.behavior==='armored-charge'&&e.state!=='recovery';
  }
  if(e.behavior==='swoop'){
   if(e.state==='attack'){const t=clamp(e.timer/1.1,0,1);e.x=e.from+(e.target-e.from)*t;e.y=l.objectY(e)-125+Math.sin(t*Math.PI)*100;}
   else{e.x+=(e.home-e.x)*Math.min(1,dt*3);e.y+=(base-105-e.y)*Math.min(1,dt*3);}
  }
  if(e.state==='attack'&&e.timer> (e.behavior==='swoop'?1.1:.7))transition(e,'recovery');
  if(e.state==='recovery'&&e.timer>2.1)transition(e,'idle');
 }
 // Patrols stay on their authored surface, including near an upper path's edge.
 const surface=l.objectSurface(e);
 if(surface!==l.GROUND)e.x=clamp(e.x,surface.x+32,surface.x+surface.w-32);
 else if(l.isGap(e.x)){e.x=e.home;e.y=l.objectY(e)-23;}
 if(game.respawnTimer||p.loop)return;
 const stomp=!p.grounded&&p.vy>0&&p.py<oldY-20;
 if(sweptHit(p,e.x,e.y,35,37,oldX,oldY)){
  if(game.superActive||game.powers.star>0||(p.rolling||stomp)&&(!e.armored||stomp))reward(game,e);else game.hurt(e.x);
 }
 if(!e.dead&&e.behavior==='flame'&&e.state==='attack'&&sweptHit(p,e.x+e.facing*85,e.y,66,37))game.hurt(e.x);
}
function updateObstacle(game,o,dt){
 const p=game.player,l=game.level;o.clock+=dt;o.timer+=dt;
 const floor=l.objectY(o),oldX=o.hitX,oldY=o.hitY;let rx=o.w/2,ry=o.h/2,harm=false;
 o.hitX=o.x;o.hitY=floor-o.h/2;
 if(o.behavior==='pulse'||o.behavior==='press'){
  const t=o.clock%o.period,rest=o.period-o.warning-o.active;
  o.state=t<rest?'idle':t<rest+o.warning?'warning':'active';
  harm=o.state==='active';
  if(o.behavior==='press'){
   const a=t-rest-o.warning,extension=harm?Math.min(1,a/.22,(o.active-a)/.3):0;
   o.hitY=floor-215+clamp(extension,0,1)*182;ry=32;
  }
 }
 if(o.behavior==='fall'||o.behavior==='boulder'){
  const near=Math.abs(p.x-o.x)<400&&Math.abs(p.y-floor)<180;
  if(o.state==='idle'&&near){transition(o,'warning');o.dropY=floor-245;}
  if(o.state==='warning'&&o.timer>.85)transition(o,'active');
  if(o.state==='active'){
   if(o.behavior==='fall'){o.hitY=o.dropY+720*o.timer*o.timer;rx=22;ry=32;harm=o.hitY<floor-12;if(!harm){game.burst(o.x,floor-15,o.color,12,100);transition(o,'cooldown');}}
   else{o.hitX=o.x+110-o.timer*210;o.hitY=l.objectY(o,o.hitX)-29;rx=ry=28;harm=true;if(o.timer>1.55){transition(o,'cooldown');harm=false;}}
  }else if(o.behavior==='fall')o.hitY=floor-245;
  if(o.state==='cooldown'&&o.timer>2.4)transition(o,'idle');
 }
 if(o.behavior==='swing'){const angle=Math.sin(o.clock*1.65)*.9;o.hitX=o.x+Math.sin(angle)*155;o.hitY=floor-205+Math.cos(angle)*155;rx=ry=25;harm=true;o.state='active';}
 if(game.respawnTimer||p.loop)return;
 if(o.behavior==='break'&&!o.broken&&sweptHit(p,o.hitX,o.hitY,rx+15,ry+23)){
  if(game.superActive||p.rolling||!p.grounded&&p.vy>0){o.broken=true;game.score+=100;game.popup(o.x,floor-95,'BREAK! +100');game.burst(o.x,o.hitY,o.color,18,180);game.event('break');}
  else game.hurt(o.x);
 }
 if(o.behavior==='launch'&&o.timer>1.5&&!p.grounded&&p.vy<0&&Math.abs(p.x-o.x)<o.w/2&&p.y>floor-150&&p.y<floor){p.vy=Math.max(-880,Math.min(-680,p.vy-180));p.grounded=false;p.support=null;p.coyote=0;p.jumpCut=false;o.timer=0;game.event('gust');}
 if(harm&&sweptHit(p,o.hitX,o.hitY,rx+14,ry+21,oldX,oldY))game.hurt(o.hitX);
}
export function updateEncounters(game,dt){
 // The terminal arena owns its hazards; outside shooters cannot fire through its walls.
 if(game.player.x>=game.boss.left){game.projectiles=[];return;}
 for(const e of game.enemies)if(!e.dead)updateEnemy(game,e,dt);
 for(const o of game.obstacles)if(!o.broken)updateObstacle(game,o,dt);
 for(const shot of game.projectiles){
  shot.px=shot.x;shot.py=shot.y;shot.life-=dt;shot.vy+=shot.gravity*dt;shot.x+=shot.vx*dt;shot.y+=shot.vy*dt;
  if(Math.abs(shot.x-game.player.x)>1400||shot.y>=game.level.objectY(shot)-8)shot.life=0;
  if(shot.life>0&&!game.respawnTimer&&!game.player.loop&&sweptHit(game.player,shot.x,shot.y,23,29,shot.px,shot.py)){game.hurt(shot.x);shot.life=0;}
 }
 game.projectiles=game.projectiles.filter(s=>s.life>0);
}
