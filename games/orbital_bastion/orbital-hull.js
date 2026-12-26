// Shared construction/save limits. No rectangular shipyard boundary: every
// connected polyomino is legal. The section budget bounds saves and simulation.
export const MAX_SECTIONS=1024, MAX_COORD=MAX_SECTIONS-1;
export const HULL_TYPES=Object.freeze({
 deck:Object.freeze({name:'Weapon deck',short:'DECK',hp:32,cost:1,mount:true,color:'#99dfe9',description:'A versatile hardpoint for any turret. Combine adjacent decks for capital weapons.'}),
 scaffold:Object.freeze({name:'Scaffolding',short:'TRUSS',hp:8,cost:.35,mount:false,color:'#efbe78',description:'An open structural frame. Build bridges, long spines and outriggers; no turret mounts.'}),
 armor:Object.freeze({name:'Armored deck',short:'ARMOR',hp:64,cost:1.8,mount:true,color:'#b8c7ed',description:'Double the hull of a standard deck, with a full weapon hardpoint. Heavy plating costs more.'})
});
export const hullType=m=>m?.hullType||'deck';
export const hullSpec=m=>HULL_TYPES[hullType(m)];
export const hullCapacity=run=>240+run.modules.reduce((sum,m)=>sum+hullSpec(m).hp,0);
export const MAX_HULL=240+MAX_SECTIONS*64;
export const MAX_HULL_COST=30000;
export const neighbors=(x,y)=>[[x-1,y],[x+1,y],[x,y-1],[x,y+1]];
export const hullKey=(x,y)=>x+','+y;
export const hullIndex=modules=>new Map(modules.map(m=>[hullKey(m.x,m.y),m]));
export const validCoordinate=v=>Number.isSafeInteger(v)&&Math.abs(v)<=MAX_COORD;
export function connectedHull(modules){
 const cells=hullIndex(modules);if(!cells.has('0,0')||cells.size!==modules.length)return false;
 const queue=[cells.get('0,0')],seen=new Set(['0,0']);
 for(let i=0;i<queue.length;i++)for(const [x,y]of neighbors(queue[i].x,queue[i].y)){
  const key=hullKey(x,y);if(cells.has(key)&&!seen.has(key)){seen.add(key);queue.push(cells.get(key));}
 }
 return seen.size===modules.length;
}
export function hullBounds(modules){
 let minX=0,maxX=0,minY=0,maxY=0,radius=0;
 for(const m of modules){minX=Math.min(minX,m.x);maxX=Math.max(maxX,m.x);minY=Math.min(minY,m.y);maxY=Math.max(maxY,m.y);radius=Math.max(radius,Math.hypot(m.x,m.y));}
 return {minX,maxX,minY,maxY,radius};
}
