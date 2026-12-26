import {SIZE,WORLDS,STAGES} from './catalog.js';
const cellKey=(x,y)=>`${x},${y}`;
export function stoneLayout(stage,versus=false){
 const {world,local,boss}=STAGES[stage];
 const grid=Array.from({length:SIZE.h},(_,y)=>Array.from({length:SIZE.w},(_,x)=>{
  if(!x||!y||x===12||y===10)return 1;
  if(versus||world<3)return x%2===0&&y%2===0?1:0;
  if(boss)return [[3,3],[3,7],[9,3],[9,7],[6,2],[6,8]].some(([a,b])=>a===x&&b===y)?1:0;
  if(world===3)return local===0?([4,8].includes(x)&&[2,3,5,7,8].includes(y)?1:0):([3,5,7,9].includes(x)&&[2,4,6,8].includes(y)?1:0);
  if(world===4)return local===0?([3,6,9].includes(x)&&[2,4,6,8].includes(y)?1:0):(([3,9].includes(x)&&[2,3,7,8].includes(y)||[4,6,8].includes(x)&&[4,6].includes(y))?1:0);
  if(world===5)return local===0?(([2,10].includes(x)&&[3,4,6,7].includes(y)||[4,5,7,8].includes(x)&&[2,8].includes(y))?1:0):(([3,9].includes(x)&&[2,4,6,8].includes(y)||[5,7].includes(x)&&[3,7].includes(y))?1:0);
  return local===0?(([3,4,8,9].includes(x)&&[3,4,6,7].includes(y))?1:0):(([2,6,10].includes(x)&&[2,4,6,8].includes(y)||[4,8].includes(x)&&[3,7].includes(y))?1:0);
 }));
 // All authored islands have open orthogonal routes around them.
 return grid;
}
export function initWorld(game,rng){
 game.weatherRng=rng;game.weather={kind:WORLDS[STAGES[game.stage].world].weather,active:false,remaining:0,next:8+rng()*7,starts:0,wind:rng()<.5?-1:1};game.hazards=[];game.hazardId=0;
}
export function warnCells(game,cells,kind,{delay=1.6,ttl=.8,source='weather',damage=true,dx=0,dy=0}={}){
 const seen=new Set();let count=0;
 for(const cell of cells){if(game.hazards.length>=80)break;const k=cellKey(cell.x,cell.y);if(game.tile(cell.x,cell.y)!==0||seen.has(k)||game.hazards.some(h=>h.x===cell.x&&h.y===cell.y&&h.kind===kind&&h.source===source))continue;
  seen.add(k);game.hazards.push({id:++game.hazardId,x:cell.x,y:cell.y,kind,delay,warning:delay,ttl,total:ttl,source,damage,dx,dy,applied:[]});count++;if(count>=24||game.hazards.length>=80)break;
 }
 return count;
}
function randomCells(game,count){const cells=[];for(let y=1;y<10;y++)for(let x=1;x<12;x++)if(game.tile(x,y)===0&&!game.bombAt(x,y)&&!(x===game.exit.x&&y===game.exit.y))cells.push({x,y});const result=[];while(cells.length&&result.length<count)result.push(cells.splice(Math.floor(game.weatherRng()*cells.length),1)[0]);return result;}
export function beginWeather(game){
 const w=game.weather,world=STAGES[game.stage].world;w.active=true;w.remaining=8+game.weatherRng()*4;w.starts++;w.wind=game.weatherRng()<.5?-1:1;
 game.emit('world-event',{world:WORLDS[world].id,event:w.kind});
 if(game.mode==='versus')return; // Rival storms are visual; neither spawn receives a random advantage.
 if(world===0){for(const c of randomCells(game,2))if(!game.items.some(i=>i.x===c.x&&i.y===c.y))game.items.push({...c,type:game.weatherRng()<.5?'shield':'heart',born:game.elapsed+1});}
 if(world===1)warnCells(game,randomCells(game,5),'sand',{delay:2,ttl:1.1});
 if(world===2)warnCells(game,randomCells(game,5),'star',{delay:1.8,ttl:.8});
 if(world===3){warnCells(game,randomCells(game,9),'chill',{delay:1.4,ttl:7,damage:false});warnCells(game,randomCells(game,3),'ice',{delay:2.2,ttl:1});}
 if(world===4)warnCells(game,randomCells(game,7),'lava',{delay:2.1,ttl:2.3});
 if(world===5){const row=2+Math.floor(game.weatherRng()*7);warnCells(game,Array.from({length:11},(_,i)=>({x:i+1,y:row})),'current',{delay:2,ttl:4,damage:false,dx:w.wind});warnCells(game,randomCells(game,3),'water',{delay:2.4,ttl:1.5});}
 if(world===6)warnCells(game,randomCells(game,6),'electric',{delay:1.8,ttl:.65});
}
export function tickWorld(game,dt){
 const w=game.weather;w.next-=dt;if(w.active){w.remaining-=dt;if(w.remaining<=0){w.active=false;w.next=10+game.weatherRng()*12;}}else if(w.next<=0)beginWeather(game);
 for(const h of game.hazards){const before=h.delay;h.delay-=dt;if(h.delay>0)continue;if(before>0)game.emit('hazard-impact',{x:h.x,y:h.y,kind:h.kind});h.ttl-=dt;
  for(const p of game.players){if(!p.alive||p.x!==h.x||p.y!==h.y)continue;
   if(h.kind==='chill')p.slow=.4;
   if(h.kind==='current'&&p.flowCooldown<=0){const x=p.x+h.dx,y=p.y+h.dy;if(game.tile(x,y)===0&&!game.bombAt(x,y)){p.fromX=p.x;p.fromY=p.y;p.x=x;p.y=y;p.duration=.18;p.cooldown=.18;game.collect(p);}p.flowCooldown=.65;}
   if(h.damage&&p.invincible<=0&&!h.applied.includes(p.id)){h.applied.push(p.id);game.hit(p);}
  }
 }
 game.hazards=game.hazards.filter(h=>h.delay>0||h.ttl>0);
}
export function bossAttack(game,boss){
 const world=STAGES[game.stage].world,targets=game.players.filter(p=>p.alive);if(!targets.length)return;
 const p=targets[Math.floor(game.rng()*targets.length)],cells=[],add=(x,y)=>cells.push({x,y}),radius=boss.enraged?3:2;
 if(world===0){for(let d=-3;d<=3;d++){add(p.x+d,p.y);add(p.x,p.y+d);}}
 if(world===1){for(let d=-radius;d<=radius;d++){add(p.x+d,p.y-radius);add(p.x+d,p.y+radius);if(d!==0){add(p.x-radius,p.y+d);add(p.x+radius,p.y+d);}}}
 if(world===2){for(const t of targets){add(t.x,t.y);add(t.x-1,t.y);add(t.x+1,t.y);}for(const c of randomCells(game,boss.enraged?5:3))add(c.x,c.y);}
 if(world===3){for(let y=1;y<10;y++){add(p.x,y);if(boss.enraged&&p.x>2)add(p.x-2,y);}}
 if(world===4){for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)add(p.x+dx,p.y+dy);if(boss.enraged)for(const c of randomCells(game,5))add(c.x,c.y);}
 if(world===5){for(let x=1;x<12;x++)if(x!==p.x-1&&x!==p.x+1){add(x,p.y);if(boss.enraged)add(x,p.y>5?p.y-2:p.y+2);}}
 if(world===6){for(let x=1;x<12;x++)if(x%3!==boss.attackCount%3)add(x,p.y);for(let y=1;y<10;y++)if(y%3!==boss.attackCount%3)add(p.x,y);}
 const kind=['root','sand','star','ice','lava','water','electric'][world];const delay=boss.enraged?1.4:1.8;
 warnCells(game,cells,kind,{delay,ttl:world===4?1.5:.8,source:'boss'});boss.rooted=delay+.8;boss.attackTimer=boss.enraged?4.5:6;boss.attackCount++;boss.attackName=['Root lash','Solar crown','Falling constellation','Frozen breath','Furnace slam','Royal tide','Thunder lattice'][world];game.emit('boss-attack',{x:boss.x,y:boss.y,world:WORLDS[world].id});
}
