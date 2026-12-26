import {clamp,key,hash,noise,terrain,SEA,treeAt,siteAt,structureBlock} from './terrain.js';
export {clamp,key,hash,terrain,biome,SEA,baseBlock,siteAt,sitesNear} from './terrain.js';
import {newAdventure,upgradeWorld,updateAdventure,focusAdventure,interactAdventure,RELICS} from './expedition.js';
export {RELICS} from './expedition.js';
import {MAX_EDITS,WORLD_LIMIT,WORLD_HEIGHT,ITEM_COUNT,encodeEdits,decodeEdits,emptyRecords,validWorld,newHomestead,isBlock} from './contract.js';
import {NEW_PARTS,PART_RECIPES,blockBoxes,canonicalItem,isDoor,doorLower,blueprintFor} from './building-parts.js';
import {changeBlocks,placementPlan,placePlan,rewindBuild,collisionAt} from './building.js';
import {landmarkAt,landmarkBlock,landmarksNear,rememberLandmark,frontierTargets,interactFrontier} from './frontier.js';
import {updateVillage,residentName} from './homestead.js';
export const BLOCKS = [
  ['Air','#ffffff'],['Meadow','#85ae59'],['Earth','#95714f'],['Stone','#8b959c'],['Sand','#dfc48c'],['Water','#6cbfc7'],['Oak log','#927052'],['Leaves','#6b9850'],['Oak planks','#be975f'],['Glass','#b4e1df'],['Clay brick','#ba7860'],['Lantern','#ffce70'],['Cobblestone','#777e7c'],['Snow','#e5eeeb'],['Copper ore','#769b99'],['Amethyst','#a597cf'],['Workbench','#b98b50'],['White plaster','#eee3c9'],['Chest','#ad793f'],['Slate','#46576a'],['Moss brick','#6e8a60'],['Rose clay','#d49b91'],['Teal tile','#57a7a4'],['Dark timber','#63534c'],['Sticks','#cda77c'],['Wood pickaxe','#c9a571'],['Stone pickaxe','#9ba8a8'],['Copper pickaxe','#e8ad81'],['Berries','#c36c80'],['Copper ingot','#cc8b61'],['Crystal shard','#b8a2e0'],['Axe','#bb9981'],['Wayfinder compass','#d6b963'],['Windweaver glider','#e8d2a2'],['Moon lens','#a6d6ec'],['Verdant heart','#9bc97d'],['Sunstone','#f0bb63'],['Ancient coin','#d1b260'],['Feather','#f2e5ce'],['Trail stew','#c38e63'],['Gilded stone','#d2b773'],['Runestone','#87aeb1'],['Campfire','#e9a15d'],['Wildflowers','#cc9aac']
].map(([name,color],id)=>({id,name,color,placeable:id>0&&id<24||id>=40,solid:![0,5,42,43].includes(id),transparent:[0,5,7,9,42,43].includes(id),full:![0,5,7,9,42,43].includes(id)})).concat(NEW_PARTS);
export const RECIPES = [
 {id:8,count:4,cost:[[6,1]],note:'The beginning of every good cabin.'},
 {id:24,count:4,cost:[[8,2]],note:'Handles, tools, and new possibilities.'},
 {id:16,count:1,cost:[[8,4]],note:'Place nearby to craft advanced recipes.'},
 {id:25,count:1,cost:[[8,3],[24,2]],note:'Mine stone and discover what lies below.'},
 {id:26,count:1,cost:[[3,3],[24,2]],bench:true,note:'Mine copper and amethyst.'},
 {id:29,count:2,cost:[[14,1],[6,1]],bench:true,note:'Refine ore over a wood-fired workbench.'},
 {id:27,count:1,cost:[[29,3],[24,2]],bench:true,note:'A faster pickaxe for deep expeditions.'},
 {id:31,count:1,cost:[[3,2],[24,2]],bench:true,note:'Harvest timber and foliage faster.'},
 {id:18,count:1,cost:[[8,8]],bench:true,note:'Store supplies in your world.'},
 {id:9,count:4,cost:[[4,4],[6,1]],bench:true,note:'Windows for a room with a view.'},
 {id:10,count:4,cost:[[2,4],[3,2]],bench:true,note:'Warm brick for hearths and towers.'},
 {id:12,count:4,cost:[[3,4]],note:'Strong walls and winding paths.'},
 {id:11,count:2,cost:[[30,1],[24,2]],bench:true,note:'Bring a warm glow into the night.'},
 {id:17,count:4,cost:[[4,2],[3,2]],bench:true,note:'A clean canvas for your next build.'},
 {id:19,count:4,cost:[[3,4],[29,1]],bench:true,note:'Deep blue stone for dramatic rooftops.'},
 {id:20,count:4,cost:[[12,4],[7,2]],note:'A little wilderness in every wall.'},
 {id:21,count:4,cost:[[2,4],[28,1]],note:'Soft pink, sun-baked walls.'},
 {id:22,count:4,cost:[[3,4],[29,1]],bench:true,note:'A bright splash of colour.'},
 {id:23,count:4,cost:[[6,2]],note:'Dark beams for a timber-framed home.'},
 {id:32,count:1,cost:[[29,2],[30,1]],bench:true,note:'Points toward the nearest unopened ruin. Your first compass is a gift.'},
 {id:33,count:1,cost:[[38,3],[8,4],[24,2]],bench:true,note:'Keep in your pack. Hold Jump while falling to glide and avoid hard landings.'},
 {id:39,count:1,cost:[[28,4],[6,1]],note:'Hearty trail food: restores 65 hunger and 25 health. Press B to eat stew first.'},
 {id:40,count:8,cost:[[37,1],[3,8]],bench:true,note:'Turn ancient coins into golden architectural details.'},
 {id:41,count:4,cost:[[30,2],[20,4]],bench:true,note:'Ancient blue-green stone for your own sanctuary.'},
 {id:42,count:1,cost:[[6,3],[3,4]],note:'A crackling beacon. Rest nearby to recover health in Survival.'},
 {id:43,count:6,cost:[[28,2],[7,2]],note:'Bring a little colour to gardens, paths and window boxes.'}
];
RECIPES.push(...PART_RECIPES);
export function newWorld(name='A little wilderness',seed=12345,mode='creative',generator=3){
 let x=0,z=0;while(terrain(x,z,seed)<=SEA+2&&x<300)x+=7;
 const y=terrain(x,z,seed)+2;
 const inventory=Array(ITEM_COUNT).fill(0);inventory[6]=6;inventory[8]=24;inventory[28]=10;inventory[32]=1;
 inventory[83]=2;
 return {version:3,generator,name:name.trim().slice(0,40)||'My world',seed:seed>>>0,mode,time:220,playTime:0,
 player:{position:[x+.5,y,z+.5],velocity:[0,0,0],yaw:-.7,pitch:-.12,health:100,hunger:100,grounded:false,flying:mode==='creative',spawn:[x+.5,y,z+.5],fallStart:y,breath:12},inventory,hotbar:[8,3,9,10,11,6,7,16,18],selected:0,edits:'',chests:[],records:emptyRecords(),adventure:newAdventure(),homestead:newHomestead()};
}
export class World{
 constructor(state){if(!validWorld(state))throw Error('This world uses an unsupported or invalid save.');this.state=upgradeWorld(state);this.edits=new Map(decodeEdits(state.edits).map(e=>[key(...e),e[3]]));this.columns=new Map();this.changed=new Set();this.events=[];this.dirty=false;}
 // Base columns are cached only as derived data. Eviction cannot lose authored edits.
 column(x,z){const k=`${x},${z}`;if(this.columns.has(k))return this.columns.get(k);const data=new Uint8Array(WORLD_HEIGHT),seed=this.state.seed,h=terrain(x,z,seed);data[0]=3;
 for(let y=1;y<=h;y++){if(y<h-4&&y>3&&noise(x/10,z/10,seed+Math.floor(y/4)*31)>.75&&Math.sin(y*.8+x*.15+z*.1)>.1)continue;if(y<h-3){const ore=hash(x+Math.imul(y,31),z,seed+95);data[y]=ore>.978?14:ore<.012&&y<20?15:3;}else data[y]=h<=SEA+1?4:y===h?(h>40?13:1):2;}
 for(let y=h+1;y<=SEA;y++)data[y]=5;
 const trees=[];for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){const tx=x+dx,tz=z+dz;if(treeAt(tx,tz,seed))trees.push([dx,dz,terrain(tx,tz,seed),4+Math.floor(hash(tx,tz,seed+12)*3)]);}
 for(let y=Math.max(h+1,SEA+1);y<=Math.min(95,h+9);y++)for(const [dx,dz,th,height] of trees){if(!dx&&!dz&&y<=th+height&&y>th){data[y]=6;break;}if(y>=th+height-2&&y<=th+height+1&&Math.abs(dx)+Math.abs(dz)+(y===th+height+1?1:0)<4){data[y]=7;break;}}if(this.state.generator>=2){const site=siteAt(Math.floor(x/96),Math.floor(z/96),seed);if(site&&Math.abs(x-site.x)<=7&&Math.abs(z-site.z)<=7)for(let y=Math.max(1,site.y-7);y<site.y+8;y++){const block=structureBlock(x,y,z,site);if(block!==null)data[y]=block;}}if(this.state.generator===3){const site=landmarkAt(Math.floor(x/192),Math.floor(z/192),seed);if(site&&Math.abs(x-site.x)<=8&&Math.abs(z-site.z)<=9)for(let y=Math.max(1,site.y-6);y<=Math.min(95,site.y+7);y++){const block=landmarkBlock(x,y,z,site);if(block!==null)data[y]=block;}}if(this.columns.size>26000)this.columns.clear();this.columns.set(k,data);return data;}
 get(x,y,z){if(y<0)return 3;if(y>=WORLD_HEIGHT)return 0;if(Math.abs(x)>WORLD_LIMIT||Math.abs(z)>WORLD_LIMIT)return 3;const k=key(x,y,z);return this.edits.has(k)?this.edits.get(k):this.column(x,z)[y];}
 solid(x,y,z){return BLOCKS[this.get(x,y,z)].solid;}
 set(x,y,z,id,prechecked=false){if(![x,y,z].every(Number.isInteger)||!isBlock(id))return false;if(y<1||y>=WORLD_HEIGHT||Math.abs(x)>WORLD_LIMIT||Math.abs(z)>WORLD_LIMIT)return false;const k=key(x,y,z),base=this.column(x,z)[y];if(this.get(x,y,z)===id)return false;if(!prechecked&&!this.edits.has(k)&&this.edits.size>=MAX_EDITS&&id!==base)throw Error('World save is full. Restore edited blocks or continue building in another slot. No changes were lost.');if(!prechecked&&id===73&&this.get(x,y,z)!==73&&this.state.homestead.gardens.length>=32)throw Error('This world already has 32 garden beds.');if(id===base)this.edits.delete(k);else this.edits.set(k,id);const gardens=this.state.homestead.gardens;if(id===73&&!gardens.some(g=>g.at.join(',')===k))gardens.push({at:[x,y,z],growth:0,cycles:0});else if(id!==73)this.state.homestead.gardens=gardens.filter(g=>g.at.join(',')!==k);this.colonyCache=null;for(const [dx,dz]of [[0,0],[-1,0],[1,0],[0,-1],[0,1]])this.changed.add(`${Math.floor((x+dx)/16)},${Math.floor((z+dz)/16)}`);this.dirty=true;return true;}
 snapshot(){const s=structuredClone(this.state);s.edits=encodeEdits([...this.edits].map(([k,id])=>[...k.split(',').map(Number),id]));if(!validWorld(s))throw Error('The complete world could not be saved. Play is paused to protect your last checkpoint.');return s;}
 ray(origin,direction,reach=7){for(let t=0;t<reach;t+=.025){const point=origin.map((v,i)=>v+direction[i]*t),p=point.map(Math.floor),id=this.get(...p);if(!id||id===5)continue;const local=point.map((v,i)=>v-p[i]),boxes=blockBoxes(id),shape=(boxes.length?boxes:[[0,0,0,1,id===42?.3:1,1]]).find(box=>local.every((v,i)=>v>=box[i]&&v<=box[i+3]));if(!shape)continue;let face=0,d=Infinity;for(let i=0;i<6;i++){const n=Math.abs(local[i%3]-shape[i]);if(n<d){d=n;face=i;}}const normal=[0,0,0];normal[face%3]=face<3?-1:1;return{at:p,adjacent:p.map((v,i)=>v+normal[i]),normal,id,distance:t};}return null;}
 intersects(x,y,z){const p=this.state.player.position;return x+1>p[0]-.29&&x<p[0]+.29&&z+1>p[2]-.29&&z<p[2]+.29&&y+1>p[1]&&y<p[1]+1.75;}
 nearby(id){const p=this.state.player.position.map(Math.floor);for(let x=-3;x<=3;x++)for(let y=-2;y<=2;y++)for(let z=-3;z<=3;z++)if(this.get(p[0]+x,p[1]+y,p[2]+z)===id)return true;return false;}
 mine(at){const id=this.get(...at),s=this.state;if(!id||at[1]===0)return 'Bedrock holds the world together.';
  const tool=s.hotbar[s.selected];if(s.mode==='survival'&&[3,12,14,15,19].includes(id)&&!([25,26,27].includes(tool)&&s.inventory[tool]>0))return 'Equip a pickaxe to mine stone and ore.';
  if(s.mode==='survival'&&[14,15].includes(id)&&!(tool>=26&&tool<=27&&s.inventory[tool]>0))return 'This ore needs a stone or copper pickaxe.';
  const chest=s.chests.find(c=>c.at.join(',')===at.join(','));if(chest?.items.some(n=>n>0))return 'Empty this chest before removing it.';
  const base=canonicalItem(id),drop=id===1?2:id===15?30:base,changes=[[...at,0]];
  if(isDoor(id)){const lower=doorLower(id),p=[...at];if(id!==lower)p[1]--;if(this.get(...p)===lower&&this.get(p[0],p[1]+1,p[2])===lower+1)changes.splice(0,1,[...p,0],[p[0],p[1]+1,p[2],0]);}
  const inventory=s.mode==='survival'?[[drop,1]]:[];if(s.mode==='survival'&&id===7&&s.inventory[28]<99999)inventory.push([28,1]);
  return changeBlocks(this,changes,{inventory,mined:changes.length});
 }
 place(at,id=this.state.hotbar[this.state.selected],rotation=0){return placePlan(this,placementPlan(this,at,at,{id,rotation}));}
 undo(redo=false){return rewindBuild(this,redo);}

 craft(recipe){const s=this.state;const blueprint=blueprintFor(recipe.id);if(s.mode==='survival'&&blueprint>=0&&!s.homestead.blueprints[blueprint])return 'Discover this blueprint in your journal first.';if(recipe.bench&&!this.nearby(16)&&!this.nearby(74))return 'Place a workbench and stand nearby.';if(recipe.cost.some(([id,n])=>s.inventory[id]<n))return 'Gather the ingredients first.';if(s.inventory[recipe.id]+recipe.count>99999)return 'Your pack is full for this item.';for(const [id,n] of recipe.cost)s.inventory[id]-=n;s.inventory[recipe.id]+=recipe.count;if(recipe.id===85)s.homestead.soups=Math.min(10000000,s.homestead.soups+recipe.count);s.records.crafted=Math.min(10000000,s.records.crafted+recipe.count);this.dirty=true;return null;}
 transfer(chest,id,amount){const s=this.state;if(!s.chests.includes(chest)||!Number.isInteger(amount))return false;const source=amount>0?s.inventory:chest.items,target=amount>0?chest.items:s.inventory,n=Math.min(Math.abs(amount),source[id],99999-target[id]);if(!n)return false;source[id]-=n;target[id]+=n;this.dirty=true;return true;}
 eat(){const s=this.state,id=s.inventory[85]?85:s.inventory[39]?39:28;if(s.inventory[id]<1)return false;s.inventory[id]--;s.player.hunger=Math.min(100,s.player.hunger+(id===39||id===85?65:25));s.player.health=Math.min(100,s.player.health+(id===39||id===85?25:10));this.dirty=true;return true;}
 focus(origin,direction){const old=focusAdventure(this,origin,direction),hit=this.ray(origin,direction,6),candidates=old?[old]:[];for(const f of [...frontierTargets(this,origin),...this.state.homestead.residents.map(r=>({type:'resident',resident:r,position:[r.position[0],r.position[1]+1,r.position[2]],label:`${residentName(this,r)} · F to talk`}))]){const delta=f.position.map((n,i)=>n-origin[i]),t=delta.reduce((n,v,i)=>n+v*direction[i],0);if(t>0&&t<6&&Math.hypot(...delta.map((n,i)=>n-direction[i]*t))<.8&&(!hit||t<hit.distance+.8))candidates.push({...f,distance:t});}return candidates.sort((a,b)=>a.distance-b.distance)[0]||null;}
 interact(focus){return focus?.type.startsWith('frontier-')?interactFrontier(this,focus):interactAdventure(this,focus);}
 relic(id){return this.state.adventure.equipped===id&&this.state.adventure.relics[id-1];}
 respawn(){const p=this.state.player;p.position=[...p.spawn];p.velocity=[0,0,0];p.health=100;p.hunger=100;p.breath=12;p.fallStart=p.spawn[1];p.grounded=false;this.dirty=true;}
 collides(p){const a=[p[0]-.28,p[1]+.001,p[2]-.28],b=[p[0]+.28,p[1]+1.74,p[2]+.28];for(let x=Math.floor(a[0]);x<=Math.floor(b[0]);x++)for(let y=Math.floor(a[1]);y<=Math.floor(b[1]);y++)for(let z=Math.floor(a[2]);z<=Math.floor(b[2]);z++){const at=[x,y,z];if(blockBoxes(this.get(x,y,z)).some(box=>[0,1,2].every(i=>at[i]+box[i+3]>a[i]&&at[i]+box[i]<b[i])))return true;}return false;}
 update(dt,input){const s=this.state,p=s.player;if(p.health<=0)return;s.time=(s.time+dt)%1000000000;s.playTime=Math.min(1e9,s.playTime+dt);this.dirty=true;updateAdventure(this,dt);updateVillage(this,dt);for(const site of landmarksNear(p.position[0],p.position[2],s.seed,0))if(Math.hypot(site.x-p.position[0],site.z-p.position[2])<20)rememberLandmark(this,site);
  const speed=(p.flying?10:input.sprint&&p.hunger>5?7:4.5)*(input.sprint&&p.flying?2:1)*(this.relic(3)&&!p.flying?1.2:1),f=input.forward||0,r=input.right||0,n=Math.max(1,Math.hypot(f,r)),sin=Math.sin(p.yaw),cos=Math.cos(p.yaw);
  p.velocity[0]=(-sin*f+cos*r)*speed/n;p.velocity[2]=(-cos*f-sin*r)*speed/n;
  const wet=this.get(...p.position.map(Math.floor))===5,headWet=this.get(Math.floor(p.position[0]),Math.floor(p.position[1]+1.6),Math.floor(p.position[2]))===5;
  if(p.flying)p.velocity[1]=((input.jump?1:0)-(input.down?1:0))*speed;
  else if(wet){p.velocity[1]=input.jump?4:Math.max(-2,p.velocity[1]-5*dt);}else{if(input.jump&&p.grounded){p.velocity[1]=8.5;p.grounded=false;p.fallStart=p.position[1];}p.velocity[1]=Math.max(-40,p.velocity[1]-24*dt);}
  const gliding=!p.flying&&!wet&&!p.grounded&&input.jump&&s.inventory[33]>0&&p.velocity[1]<0;if(gliding){p.velocity[1]=Math.max(-2.3,p.velocity[1]);p.fallStart=p.position[1];}
  const beforeY=p.position[1],wasGrounded=p.grounded;p.grounded=false;
  for(const axis of [0,2,1]){const distance=p.velocity[axis]*dt,steps=Math.max(1,Math.ceil(Math.abs(distance)/.18));for(let i=0;i<steps;i++){const candidate=[...p.position];candidate[axis]+=distance/steps;candidate[0]=clamp(candidate[0],-WORLD_LIMIT+.4,WORLD_LIMIT-.4);candidate[2]=clamp(candidate[2],-WORLD_LIMIT+.4,WORLD_LIMIT-.4);candidate[1]=clamp(candidate[1],.01,WORLD_HEIGHT+28);if(this.collides(candidate)){if(axis!==1&&!p.flying&&wasGrounded&&p.velocity[1]<=0){const step=[...candidate];step[1]+=.5;if(!this.collides(step)){p.position=step;p.fallStart=step[1];continue;}}if(axis===1&&distance<0){p.grounded=true;if(s.mode==='survival'&&!wet&&p.fallStart-p.position[1]>4)p.health=Math.max(0,p.health-(p.fallStart-p.position[1]-4)*7);p.fallStart=p.position[1];}p.velocity[axis]=0;break;}p.position=candidate;}}
  if(p.position[1]>beforeY||p.flying||wet)p.fallStart=p.position[1];
  if(s.mode==='survival'){p.hunger=Math.max(0,p.hunger-dt*(input.sprint?.13:.025)*(this.relic(2)?.5:1));p.breath=headWet?Math.max(0,p.breath-dt):12;if(!p.breath||!p.hunger)p.health=Math.max(0,p.health-dt*3);else if(p.hunger>65)p.health=Math.min(100,p.health+dt*(this.relic(2)?1:.5));}
 }
}
