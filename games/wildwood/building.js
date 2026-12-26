import {MAX_EDITS,MAX_HISTORY_CELLS,ITEM_COUNT,WORLD_HEIGHT,WORLD_LIMIT,encodeEdits,decodeEdits,isBlock} from './contract.js';
import {blockBoxes,canonicalItem,orientedItem,isDoor,doorLower} from './building-parts.js';
const key=a=>a.slice(0,3).join(',');
const gardenRows=(world,cells)=>world.state.homestead.gardens.filter(g=>cells.has(g.at.join(','))).map(g=>({at:[...g.at],growth:g.growth,cycles:g.cycles}));
const countCells=history=>[...history.undo,...history.redo].reduce((n,a)=>n+a.before.length/8,0);
export function collisionAt(world,at,id){
 const p=world.state.player.position,a=[p[0]-.28,p[1]+.001,p[2]-.28],b=[p[0]+.28,p[1]+1.74,p[2]+.28];
 return blockBoxes(id).some(box=>[0,1,2].every(i=>at[i]+box[i+3]>a[i]&&at[i]+box[i]<b[i]));
}
export function checkChanges(world,cells,inventory=[]){
 if(!cells.length)return 'There are no blocks to change.';
 if(cells.length>256)return 'A building action can change up to 256 blocks. Choose a smaller area.';
 const s=world.state,seen=new Set();let size=world.edits.size,chests=s.chests.length,gardens=s.homestead.gardens.length;
 for(const row of cells){const [x,y,z,id]=row,k=key(row);if(!row.every(Number.isInteger)||!isBlock(id)||y<1||y>=WORLD_HEIGHT||Math.abs(x)>WORLD_LIMIT||Math.abs(z)>WORLD_LIMIT||seen.has(k))return 'Build between bedrock and the world boundary.';seen.add(k);
  const old=world.get(x,y,z);if(old===id)continue;
  if(collisionAt(world,row,id))return 'Step away from the preview before building.';
  if(old===18){if(s.chests.find(c=>c.at.join(',')===k)?.items.some(n=>n))return 'Empty this chest before changing it.';chests--;}
  if(id===18)chests++;if(old===73)gardens--;if(id===73)gardens++;
  size+=(id!==world.column(x,z)[y]?1:0)-(world.edits.has(k)?1:0);
 }
 if(size>MAX_EDITS)return 'World save is full. Restore edited blocks to make room; no changes were made.';
 if(chests>128)return 'This world already has 128 chests.';
 if(gardens>32)return 'This world already has 32 garden beds.';
 const seenItems=new Set();for(const [id,delta]of inventory){if(seenItems.has(id)||!Number.isInteger(id)||id<1||id>=ITEM_COUNT||!Number.isInteger(delta))return 'Invalid building materials.';seenItems.add(id);if(s.inventory[id]+delta<0)return 'Gather or craft the missing materials first.';if(s.inventory[id]+delta>99999)return 'Make room in your bag before undoing or gathering.';}
 return null;
}
export function changeBlocks(world,changes,{inventory=[],record=true,built=0,mined=0,restoreGardens=null}={}){
 const cells=changes.filter(row=>world.get(...row.slice(0,3))!==row[3]),error=checkChanges(world,cells,inventory);if(error)return error;
 const s=world.state,h=s.homestead,keys=new Set(cells.map(key));
 const action={before:encodeEdits(cells.map(([x,y,z])=>[x,y,z,world.get(x,y,z)])),after:encodeEdits(cells),inventory:inventory.map(([id,delta])=>({id,delta})),gardensBefore:gardenRows(world,keys),gardensAfter:[]};
 // All capacity, inventory, occupancy and contents checks precede any mutation.
 for(const [x,y,z,id]of cells){const at=[x,y,z],k=at.join(',');if(world.get(x,y,z)===18)s.chests=s.chests.filter(c=>c.at.join(',')!==k);world.set(x,y,z,id,true);if(id===18)s.chests.push({at,items:Array(ITEM_COUNT).fill(0)});}
 for(const [id,delta]of inventory)s.inventory[id]+=delta;
 if(restoreGardens)for(const {at:[x,y,z],growth,cycles}of restoreGardens){const g=h.gardens.find(g=>g.at.join(',')===[x,y,z].join(','));if(g){g.growth=growth;g.cycles=cycles;}}
 action.gardensAfter=gardenRows(world,keys);
 s.records.built=Math.min(10000000,s.records.built+built);s.records.mined=Math.min(10000000,s.records.mined+mined);
 if(record){h.history.redo=[];h.history.undo.push(action);while(h.history.undo.length>24||countCells(h.history)>MAX_HISTORY_CELLS||h.history.undo.reduce((n,a)=>n+a.gardensBefore.length+a.gardensAfter.length,0)>64)h.history.undo.shift();}
 world.dirty=true;world.colonyCache=null;return null;
}
export function rewindBuild(world,redo=false){
 const h=world.state.homestead.history,source=redo?h.redo:h.undo,target=redo?h.undo:h.redo,a=source.at(-1);
 if(!a)return redo?'Nothing to redo.':'Nothing to undo.';
 const expected=decodeEdits(redo?a.before:a.after),next=decodeEdits(redo?a.after:a.before),gardens=redo?a.gardensBefore:a.gardensAfter;
 if(expected.some(([x,y,z,id])=>world.get(x,y,z)!==id))return 'Those blocks changed after this action. Their newer state is kept.';
 for(const {at:[x,y,z],cycles}of gardens){const g=world.state.homestead.gardens.find(g=>g.at.join(',')===[x,y,z].join(','));if(!g||g.cycles!==cycles)return 'This garden has been harvested since that action. Its newer state is kept.';}
 const error=changeBlocks(world,next,{inventory:a.inventory.map(({id,delta})=>[id,redo?delta:-delta]),record:false,restoreGardens:redo?a.gardensAfter:a.gardensBefore});
 if(error)return error;source.pop();target.push(a);return null;
}
export function placementPlan(world,from,to=from,{mode='single',id=world.state.hotbar[world.state.selected],rotation=0}={}){
 const s=world.state,base=canonicalItem(id),item=orientedItem(base,rotation),cells=[],counts=new Map();
 const fail=error=>({cells,inventory:[],count:cells.length,error});
 if(!isBlock(base)||base===0)return fail('Choose a building block from your hotbar.');
 if(mode!=='single'&&s.mode==='survival'&&!s.inventory[86])return fail('Craft a builder’s mallet to draw lines, walls and floors.');
 if(!from||!to)return fail('Aim at a block face to start building.');
 let a=from.map(Math.floor),b=to.map(Math.floor);if(mode==='single')b=[...a];
 if(mode==='floor')b[1]=a[1];else if(mode==='wall'){if(Math.abs(b[0]-a[0])>=Math.abs(b[2]-a[2]))b[2]=a[2];else b[0]=a[0];}
 else if(mode==='line'){const axis=[0,1,2].sort((i,j)=>Math.abs(b[j]-a[j])-Math.abs(b[i]-a[i]))[0];b=b.map((n,i)=>i===axis?n:a[i]);}
 const low=a.map((n,i)=>Math.min(n,b[i])),high=a.map((n,i)=>Math.max(n,b[i]));
 if(low.reduce((n,v,i)=>n*(high[i]-v+1),1)*(isDoor(item)?2:1)>256)return fail('Choose a smaller area: at most 256 blocks per action.');
 if(isDoor(item)&&mode!=='single')return fail('Place doors one at a time so both halves have room.');
 for(let x=low[0];x<=high[0];x++)for(let y=low[1];y<=high[1];y++)for(let z=low[2];z<=high[2];z++){
  const old=world.get(x,y,z);if(old===item)continue;if(old!==0&&old!==5){cells.push([x,y,z,item]);return fail('The preview overlaps existing blocks. Choose a clear area.');}cells.push([x,y,z,item]);counts.set(base,(counts.get(base)||0)+1);
  if(isDoor(item)){if(world.get(x,y+1,z)!==0)return fail('A door needs two clear blocks of height.');cells.push([x,y+1,z,item+1]);}
 }
 const inventory=s.mode==='survival'?[...counts].map(([id,n])=>[id,-n]):[],error=checkChanges(world,cells,inventory);
 return {cells,inventory,count:cells.length,error};
}
export function placePlan(world,plan){return plan.error||changeBlocks(world,plan.cells,{inventory:plan.inventory,built:plan.cells.length});}
export function toggleDoor(world,at){const id=world.get(...at);if(!isDoor(id))return 'Look at a door.';const base=doorLower(id),p=[...at];if(id!==base)p[1]--;if(world.get(...p)!==base||world.get(p[0],p[1]+1,p[2])!==base+1)return 'This door is incomplete. Replace its missing half.';const next=[51,55].includes(base)?base-2:base+2;return changeBlocks(world,[[...p,next],[p[0],p[1]+1,p[2],next+1]]);}
