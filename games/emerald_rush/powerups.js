import {platformsFor} from './platforming.js';
import {sweptHit} from './encounters.js';

export const POWER_TYPES=Object.freeze({
 shield:{name:'Bubble Shield',short:'Shield',color:'#8deeff',duration:0,hint:'Absorbs one hit without losing rings. Lasts until hit.'},
 magnet:{name:'Ring Magnet',short:'Magnet',color:'#ffade5',duration:10,hint:'Draws nearby rings toward you for 10 seconds.'},
 star:{name:'Star Power',short:'Star power',color:'#fff19a',duration:6,hint:'Blocks damage and defeats robots on contact for 6 seconds. Gaps still matter; bosses keep their attack windows.'},
 feather:{name:'Sky Feather',short:'Air jump',color:'#b4ffd3',duration:12,hint:'Tap Jump again in the air for one extra leap. Recharges on landing; lasts 12 seconds.'},
 cache:{name:'Ring Cache',short:'+10 rings',color:'#ffc67e',duration:0,hint:'Instantly adds 10 rings and 1,000 points.'},
});
export const emptyPowers=()=>({shield:0,magnet:0,star:0,feather:0});

export function makePowerups(level){
 if(level.POWERUP_SITES)return level.POWERUP_SITES.map((p,i)=>({...p,id:level.id+'-power-'+i,y:level.objectY(p)-40,taken:false}));
 const enemies=level.makeEnemies(),items=[];
 const safe=(x,surface)=>{
  const near=(o,pad)=>o.surface===surface&&Math.abs(o.x-x)<pad;
  return (!surface&&(level.GAPS.some(([a,b])=>x>a-160&&x<b+160)||Math.abs(x-level.LOOP.x)<level.LOOP.radius+130||level.CHECKPOINTS.some(p=>Math.abs(p-x)<70)))||
   level.SPIKES.some(o=>o.surface===surface&&x>o.x-140&&x<o.x+o.w+140)||level.SPRINGS.some(o=>near(o,180))||level.BOOSTS.some(o=>near(o,130))||
   level.OBSTACLES.some(o=>near(o,o.w/2+160))||enemies.some(o=>near(o,160))||items.some(o=>near(o,220));
 };
 function place(type,desired,min,max,surface){
  for(let i=0;i<90;i++){const x=desired+(i%2?1:-1)*Math.ceil(i/2)*45;if(x<min||x>max||safe(x,surface))continue;
   items.push({id:level.id+'-power-'+items.length,type,x,y:level.objectY({x,surface})-40,surface,taken:false});return;}
  throw Error('No safe power-up placement: '+level.id+' / '+type+' / '+(surface||'ground'));
 }
 // The coast rewards its optional stepping stones and four sustained upper routes.
 const ledge=level.PLATFORMS.find(p=>p.id==='intro-4');
 place('shield',ledge.x+ledge.w/2,ledge.x+55,ledge.x+ledge.w-55,ledge.id);
 const rewards=['magnet','feather','star','cache'];
 for(const [i,route]of level.ROUTES.entries()){const p=level.PLATFORMS.find(p=>p.id===route.id+'-b');place(rewards[i],p.x+p.w*.55,p.x+110,p.x+p.w-110,p.id);}
 return items;
}

export function collectPower(game,item){
 if(item.taken||game.respawnTimer||game.special||game.status!=='playing')return false;
 const def=POWER_TYPES[item.type];if(!def)return false;item.taken=true;
 if(item.type==='cache'){game.rings+=10;game.collected+=10;game.score+=1000;}
 else game.powers[item.type]=item.type==='shield'?1:def.duration;
 game.burst(item.x,item.y,def.color,20,190);game.popup(item.x,item.y-50,item.type==='cache'?'+10 RINGS · +1000':def.name.toUpperCase(),def.color);
 game.event('powerup',{mode:game.level.id,powerup:item.type});return true;
}
export function tickPowers(game,dt){
 for(const type of ['magnet','star','feather'])game.powers[type]=Math.max(0,game.powers[type]-dt);
 if(game.player.grounded)game.player.airJumpUsed=false;
}
export function collectPowerups(game){
 if(game.respawnTimer||game.player.loop)return;
 for(const item of game.powerItems)if(!item.taken&&sweptHit(game.player,item.x,item.y,38,47))collectPower(game,item);
}
function clearSight(game,x,y,xx,yy){
 const level=game.level;
 for(let i=1;i<6;i++){
  const t=i/6,px=x+(xx-x)*t,py=y+(yy-y)*t;
  if(!level.isGap(px)&&py>level.groundY(px)+4)return false;
 }
 return !platformsFor(game).some(p=>{
  // Do not pull a ring through another route's deck.
  for(let i=1;i<=6;i++){const t=i/6,px=x+(xx-x)*t,py=y+(yy-y)*t,prevX=x+(xx-x)*(i-1)/6,prevY=y+(yy-y)*(i-1)/6;
   if(level.covers(p,px)){const a=prevY-level.surfaceY(p,prevX),b=py-level.surfaceY(p,px);if(a*b<0)return true;}}
  return false;
 });
}
export function attractRings(game,dt){
 if(!game.powers.magnet||game.respawnTimer||game.player.loop)return;
 const p=game.player;
 for(const ring of [...game.ringItems,...game.looseRings]){
  if(ring.taken||ring.age!==undefined&&ring.age<=.65)continue;
  const dx=p.x-ring.x,dy=p.y-ring.y,distance=Math.hypot(dx,dy);
  if(distance>260||distance<1||!clearSight(game,ring.x,ring.y,p.x,p.y))continue;
  if(ring.age===undefined){ring.homeX??=ring.x;ring.homeY??=ring.y;}
  const amount=Math.min(1,(340+distance*5)*dt/distance);ring.x+=dx*amount;ring.y+=dy*amount;
  if(ring.age!==undefined){ring.vx*=.88;ring.vy*=.88;}
 }
}
export function clearPowers(game){
 game.powers=emptyPowers();game.player.airJumpUsed=false;
 for(const ring of game.ringItems)if(!ring.taken&&ring.homeX!==undefined){ring.x=ring.homeX;ring.y=ring.homeY;delete ring.homeX;delete ring.homeY;}
}
