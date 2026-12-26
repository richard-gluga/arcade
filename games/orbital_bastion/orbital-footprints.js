import {hullIndex,hullSpec,validCoordinate} from './orbital-hull.js';
// Pure geometry, shared verbatim with the save service. Only the top-left
// anchor stores a weapon; the covered hull sections remain ordinary empty tiles.
export const LARGE_WEAPONS=Object.freeze({helix:2,tempest:2,hiveforge:2,starfall:3,riftsun:3,dawnstar:4});
export const footprintSize=type=>Object.hasOwn(LARGE_WEAPONS,type)?LARGE_WEAPONS[type]:1;
export const footprintCenter=m=>({x:m.x+(footprintSize(m.type)-1)/2,y:m.y+(footprintSize(m.type)-1)/2});
export function footprintCells(m){const n=footprintSize(m.type),cells=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++)cells.push({x:m.x+x,y:m.y+y});return cells;}
export const covers=(m,x,y)=>x>=m.x&&y>=m.y&&x<m.x+footprintSize(m.type)&&y<m.y+footprintSize(m.type);
export const mountAt=(run,x,y)=>run.modules.find(m=>m.type&&covers(m,x,y))||run.modules.find(m=>m.x===x&&m.y===y);
export function placementIssue(run,type,x,y){
 if(!Number.isInteger(x)||!Number.isInteger(y))return 'Choose a hull socket.';
 const n=footprintSize(type),cells=footprintCells({type,x,y});
 if(cells.some(p=>!validCoordinate(p.x)||!validCoordinate(p.y)))return 'Build the complete footprint on connected hull.';
 const tiles=hullIndex(run.modules);
 if(cells.some(p=>!tiles.has(p.x+','+p.y)))return `Build all ${n*n} hull sections first. Select the top-left corner.`;
 if(cells.some(p=>!hullSpec(tiles.get(p.x+','+p.y)).mount))return 'Scaffolding cannot support weapons. Convert every covered section to a weapon or armored deck first.';
 if(cells.some(p=>mountAt(run,p.x,p.y)?.type))return `Needs ${n}×${n} empty hull sections. Clear weapons and avoid the command core.`;
 if(type==='dawnstar'&&run.modules.some(m=>m.type===type))return 'Only one Dawnstar can be installed.';
 return null;
}
export function validFootprints(run){
 const occupied=new Set(),tiles=hullIndex(run.modules);let ultimate=0;
 for(const m of run.modules){if(!m.type)continue;if(m.type==='dawnstar'&&++ultimate>1)return false;
  for(const p of footprintCells(m)){const key=p.x+','+p.y,tile=tiles.get(key);
   if(!tile||!hullSpec(tile).mount||occupied.has(key)||(tile!==m&&tile.type!==null))return false;occupied.add(key);
  }
 }
 return true;
}

// Build once per render/physics frame, rather than searching every weapon for
// every covered tile. Call again after a burnout or reconstruction.
export function occupancyIndex(run){const result=hullIndex(run.modules);for(const m of run.modules)if(m.type)for(const p of footprintCells(m))result.set(p.x+','+p.y,m);return result;}
