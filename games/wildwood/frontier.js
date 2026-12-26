import {hash,terrain,SEA} from './terrain.js';
import {WORLD_LIMIT} from './contract.js';
export const FRONTIER_KINDS=[
 {id:'mine',name:'The Lantern Mine',short:'Abandoned mine',hint:'Light the three empty lantern plinths. Then open the supply cache and speak to the stranded explorer.',reward:[[78,16],[37,8]],blueprint:3},
 {id:'garden',name:'The Hidden Water Garden',short:'Hidden garden',hint:'Turn the three sluices to 1, 2 and 3, from left to right. A continuous waterway brings the garden back to life.',reward:[[79,24],[83,6],[84,6]],blueprint:0},
 {id:'cave',name:'The Singing Grotto',short:'Crystal cave',hint:'The inscription reads: west, north, east. Turn the three prisms to 2, 0 and 1 to join their beams.',reward:[[80,24],[30,6]],coat:1},
 {id:'observatory',name:'The Broken Starwatch',short:'Lost observatory',hint:'Repair the four outlined gaps with building blocks, then turn the lens to 2. The restored observatory reveals a new blueprint.',reward:[[94,16],[38,6]],blueprint:1,coat:2}
];
const cache=new Map();
export function landmarkAt(gx,gz,seed){
 if(!Number.isInteger(gx)||!Number.isInteger(gz)||gx< -156||gx>155||gz< -156||gz>155)return null;
 const key=`${seed}:${gx},${gz}`;if(cache.has(key))return cache.get(key);
 const x=gx*192+96,z=gz*192+96;let y=0;
 for(const dx of [-8,0,8])for(const dz of [-8,0,8])y=Math.max(y,terrain(x+dx,z+dz,seed)+1);
 const site=y>SEA+2?{id:`${gx},${gz}`,gx,gz,x,y,z,kind:((gx+gz*3)%4+4)%4}:null;
 if(cache.size>2048)cache.clear();cache.set(key,site);return site;
}
export function landmarksNear(x,z,seed,radius=1){const out=[],gx=Math.floor(x/192),gz=Math.floor(z/192);for(let dx=-radius;dx<=radius;dx++)for(let dz=-radius;dz<=radius;dz++){const site=landmarkAt(gx+dx,gz+dz,seed);if(site)out.push(site);}return out;}
export const landmarkFromId=(id,seed)=>{const [gx,gz]=id.split(',').map(Number);return landmarkAt(gx,gz,seed);};
export const sockets=site=>[-3,0,3].map(x=>[site.x+x,site.y,site.z+2]);
export const repairCells=site=>[[-2,-2],[2,-2],[-2,2],[2,2]].map(([x,z])=>[site.x+x,site.y-1,site.z+z]);
export function landmarkBlock(x,y,z,site){
 const dx=x-site.x,dz=z-site.z,h=y-site.y,ax=Math.abs(dx),az=Math.abs(dz),kind=site.kind;
 if(ax>8||az>9||h< -6||h>7)return null;
 if(h<0){if(ax<=7&&az<=7){if(kind===3&&h===-1&&ax===2&&az===2)return 0;return h===-1?(kind===1?79:kind===2?80:12):3;}return null;}
 if(kind===0){if(ax>4||az>8)return null;if((ax===4||h===3)&&dz%3===0&&h<=3)return 6;if(ax===4&&h<3)return hash(x+y,z,site.gx)>.8?78:3;if(h===4&&ax<5)return 3;if(dz===-8&&h<4)return 3;return 0;}
 if(kind===1){if(ax>7||az>7)return null;if((ax===7||az===7)&&h===0&&!(dx===0&&dz===7))return 57;if(h===0&&az===4&&ax<=5)return 43;if(h===0&&ax===6&&az===6)return 65;return 0;}
 if(kind===2){const r=Math.hypot(dx,dz);if(r>8)return null;const roof=Math.max(3,Math.floor(7-r*.4));if(h>roof)return null;if(dz>=6&&ax<=1&&h<=2)return 0;if(r>=6.5||h>=roof-1)return hash(x+y,z,site.gz)>.8?15:80;return 0;}
 if(kind===3){if(ax>6||az>6)return null;if(ax===5&&az===5&&h<5)return h===4?40:17;if(h===4&&(ax===5||az===5))return 94;if(h===0&&ax===5&&dz<4)return 19;return 0;}
 return null;
}
export function rememberLandmark(world,site,seen=true){
 const h=world.state.homestead;let row=h.landmarks.find(r=>r.id===site.id);
 if(!row){if(h.landmarks.length>=128)return null;row={id:site.id,kind:site.kind,seen:false,dials:[0,0,0],opened:false,rescued:false};h.landmarks.push(row);world.dirty=true;}
 if(seen&&!row.seen){row.seen=true;world.events.push({type:'frontier',event:'wildwood_frontier',params:{kind:FRONTIER_KINDS[site.kind].id,action:'discover'},message:`Discovered ${FRONTIER_KINDS[site.kind].name}. Its clue is in your journal and map.`});world.dirty=true;}
 return row;
}
export function landmarkSolved(world,site,row){
 if(!row)return false;
 if(site.kind===0)return sockets(site).every(at=>world.get(...at)===11);
 if(site.kind===1)return row.dials.join()==='1,2,3';
 if(site.kind===2)return row.dials.join()==='2,0,1';
 return row.dials[0]===2&&repairCells(site).every(at=>{const id=world.get(...at);return id>0&&id!==5&&id!==7&&id!==42&&id!==43;});
}
export function frontierTargets(world,origin){const out=[];
 for(const site of landmarksNear(origin[0],origin[2],world.state.seed)){if(Math.hypot(site.x-origin[0],site.z-origin[2])>22)continue;const row=world.state.homestead.landmarks.find(r=>r.id===site.id);
  if(!row?.opened){if(site.kind===1||site.kind===2)for(const [index,at]of sockets(site).entries())out.push({type:'frontier-dial',site,index,position:[at[0]+.5,at[1]+1.1,at[2]+.5],label:`${site.kind===1?'Sluice':'Prism'} ${index+1}: ${row?.dials[index]||0} · F to turn`});
   if(site.kind===3)out.push({type:'frontier-dial',site,index:0,position:[site.x+.5,site.y+1.1,site.z+2.5],label:`Star lens: ${row?.dials[0]||0} · F to turn`});
   out.push({type:'frontier-cache',site,position:[site.x+.5,site.y+.7,site.z-3.5],label:landmarkSolved(world,site,row)?'Restored treasure · F to claim':'Discovery cache · J for the clue'});
  }
  if(site.kind===0&&!row?.rescued)out.push({type:'frontier-rescue',site,position:[site.x+2.5,site.y+.9,site.z-5.5],label:row?.opened?'Stranded explorer · F to rescue':'Stranded explorer · light the mine first'});
 }
 return out;
}
export function interactFrontier(world,focus){
 const {site}=focus,s=world.state,h=s.homestead;if(!site||Math.hypot(site.x-s.player.position[0],site.z-s.player.position[2])>22)return{error:'Move closer to the discovery.'};
 const row=rememberLandmark(world,site);if(!row)return{error:'This world already remembers 128 frontier discoveries. Existing discoveries remain safe.'};
 if(focus.type==='frontier-rescue'){if(row.rescued)return{error:'This explorer has already found the way home.'};if(!row.opened)return{error:'Light the three plinths and claim the mine cache first.'};row.rescued=true;h.rescued=true;world.dirty=true;return{event:'wildwood_frontier',params:{kind:'mine',action:'rescue'},message:'The explorer is safe! Furnish a village home with an explorer desk to welcome them. They will chart new discoveries.'};}
 if(row.opened)return{error:'This discovery has already been restored.'};
 if(focus.type==='frontier-dial'){row.dials[focus.index]=(row.dials[focus.index]+1)%4;world.dirty=true;return{message:landmarkSolved(world,site,row)?'The mechanism comes alive. Claim the discovery cache!':`Set to ${row.dials[focus.index]}. Read the clue in your journal.`};}
 if(!landmarkSolved(world,site,row))return{error:FRONTIER_KINDS[site.kind].hint};
 const kind=FRONTIER_KINDS[site.kind];if(kind.reward.some(([id,n])=>s.inventory[id]+n>99999))return{error:'Make room in your bag before claiming the cache.'};
 for(const [id,n]of kind.reward)s.inventory[id]+=n;row.opened=true;if(kind.blueprint!==undefined)h.blueprints[kind.blueprint]=true;if(kind.coat!==undefined)h.coats[kind.coat]=true;world.dirty=true;
 return{event:'wildwood_frontier',params:{kind:kind.id,action:'restore'},loot:kind.reward,message:`${kind.name} restored! ${kind.blueprint!==undefined?'A building blueprint is now available. ':''}${kind.coat!==undefined?'A new companion appearance is unlocked.':''}`};
}
export function chartDiscovery(world){const s=world.state,h=s.homestead,p=s.player.position,site=landmarksNear(p[0],p[2],s.seed,3).filter(site=>!h.landmarks.some(r=>r.id===site.id)).sort((a,b)=>Math.hypot(a.x-p[0],a.z-p[2])-Math.hypot(b.x-p[0],b.z-p[2]))[0];if(!site)return 'Every nearby discovery is already charted. Explore a new region.';if(!rememberLandmark(world,site,false))return 'Your discovery journal is full.';h.waypoint={at:[site.x,site.y,site.z],label:FRONTIER_KINDS[site.kind].short};world.dirty=true;return null;}
export function addMarker(world,at,label,icon=0){const h=world.state.homestead;if(h.markers.length>=32)return 'Remove an old map marker before adding another.';if(h.nextMarker>=1000000)return 'This world has reached its marker identifier limit.';if(!at.every(Number.isInteger)||Math.abs(at[0])>WORLD_LIMIT||Math.abs(at[2])>WORLD_LIMIT||at[1]<1||at[1]>95)return 'Choose a location inside the world.';label=String(label).trim().slice(0,40);if(!label)return 'Give this place a name.';h.markers.push({id:h.nextMarker++,at:[...at],label,icon:Math.max(0,Math.min(3,Math.floor(icon)))});world.dirty=true;return null;}
