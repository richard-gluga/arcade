import {sweptHit} from './encounters.js';

// Stable collection IDs are independent of stage order and moving run state.
export const EMERALDS=Object.freeze([
 {id:1,stage:'palm-coast',route:1,name:'Verdant Emerald',color:'#6dffc1'},
 {id:2,stage:'crystal-hollow',route:2,name:'Sapphire Emerald',color:'#76baff'},
 {id:3,stage:'sunset-citadel',route:1,name:'Solar Emerald',color:'#ffe074'},
 {id:4,stage:'aurora-summit',route:2,name:'Frost Emerald',color:'#e5fcff'},
 {id:5,stage:'cinder-foundry',route:2,name:'Ember Emerald',color:'#ff838b'},
 {id:6,stage:'orbit-gardens',route:3,name:'Violet Emerald',color:'#dba0ff'},
 {id:7,stage:'orbit-gardens',route:0,name:'Celestial Emerald',color:'#87fff4'},
]);
export const allEmeralds=mask=>mask===127;
export const hasEmerald=(mask,id)=>!!(mask&(1<<(id-1)));
export const emeraldCount=mask=>EMERALDS.filter(e=>hasEmerald(mask,e.id)).length;

export function emeraldPockets(spec,surfaceY){
 return EMERALDS.filter(e=>e.stage===spec.id).map(e=>{
  const site=spec.EMERALD_SITES?.[e.id],route=spec.ROUTES[e.route],base=spec.PLATFORMS.find(p=>p.id===(site?.base||route.id+'-a'));
  const x=site?.x??Math.round(base.x+base.w*.28),floor=surfaceY(base,x)-90;
  return {...e,x,y:floor-42,hint:site?.hint||'Look above '+route.name+'. Take the spring route, slow down, then jump to the small overgrown ledge.',
   base:base.id,ledge:{id:'emerald-perch-'+e.id,x:x-65,y:floor,w:130,secret:true}};
 });
}
export function checkSuper(game){
 if(game.status!=='playing'||game.respawnTimer||game.special||game.superActive||!allEmeralds(game.emeraldMask)||game.rings<50)return false;
 game.superActive=true;game.player.invincible=0;game.superFlash=1.1;
 game.burst(game.player.x,game.player.y,'#fff2a3',32,240);game.popup(game.player.x,game.player.y-80,'SUPER SONIC!','#fff2a3');
 game.event('super_transform',{mode:game.level.id});return true;
}
export function collectEmeralds(game){
 if(game.status!=='playing'||game.respawnTimer||game.special||game.player.loop)return;
 for(const e of game.level.EMERALDS){
  if(hasEmerald(game.emeraldMask,e.id)||!sweptHit(game.player,e.x,e.y,29,36))continue;
  game.emeraldMask|=1<<(e.id-1);game.burst(e.x,e.y,e.color,28,180);
  game.popup(e.x,e.y-42,emeraldCount(game.emeraldMask)+' / 7 EMERALDS',e.color);
  game.event('emerald_collected',{mode:game.level.id,emerald:e.id});checkSuper(game);
 }
}
