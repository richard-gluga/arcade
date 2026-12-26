import {WORLD_HEIGHT,WORLD_LIMIT} from './contract.js';
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const key=(x,y,z)=>`${x},${y},${z}`;
export function hash(x,z,seed=0){let n=Math.imul(x,374761393)^Math.imul(z,668265263)^seed;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;}
export function noise(x,z,seed){const a=Math.floor(x),b=Math.floor(z),u=x-a,v=z-b,s=u*u*(3-2*u),t=v*v*(3-2*v);return (hash(a,b,seed)*(1-s)+hash(a+1,b,seed)*s)*(1-t)+(hash(a,b+1,seed)*(1-s)+hash(a+1,b+1,seed)*s)*t;}
export function terrain(x,z,seed){const large=noise(x/105,z/105,seed+15),small=noise(x/27,z/27,seed+7),detail=noise(x/9,z/9,seed+37);return Math.floor(14+large*19+small*9+detail*3);}
export const SEA=24;
export function biome(x,z,seed){const h=terrain(x,z,seed);return h<=SEA+1?'Shoreline':h>39?'Highlands':noise(x/75,z/75,seed+119)>.51?'Birchwood vale':'Clover meadows';}
export function treeAt(x,z,seed){const h=terrain(x,z,seed);return h>SEA+2&&h<40&&hash(x,z,seed+111)>.987;}
export function baseBlock(x,y,z,seed){
 if(y<0||y>=WORLD_HEIGHT||Math.abs(x)>WORLD_LIMIT||Math.abs(z)>WORLD_LIMIT)return 0;
 if(y===0)return 3;
 const h=terrain(x,z,seed);
 if(y<=h){
  if(y<h-4&&y>3&&noise(x/10,z/10,seed+Math.floor(y/4)*31)>.75&&Math.sin(y*.8+x*.15+z*.1)>.1)return 0;
  if(y<h-3){const ore=hash(x+Math.imul(y,31),z,seed+95);return ore>.978?14:ore<.012&&y<20?15:3;}
  if(h<=SEA+1)return 4;
  return y===h?(h>40?13:1):2;
 }
 if(y<=SEA)return 5;
 if(y>h+9)return 0;
 for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
  const tx=x+dx,tz=z+dz;
  if(!treeAt(tx,tz,seed))continue;
  const th=terrain(tx,tz,seed),height=4+Math.floor(hash(tx,tz,seed+12)*3);
  if(!dx&&!dz&&y<=th+height&&y>th)return 6;
  if(y>=th+height-2&&y<=th+height+1&&Math.abs(dx)+Math.abs(dz)+(y===th+height+1?1:0)<4)return 7;
 }
 return 0;
}

// Ruins belong only to generator 2. Generator 1's block function is unchanged.
export const SITE_KINDS=[
 {name:'The Overgrown Sanctuary',short:'Sanctuary',hint:'First the leaf. Then the rising sun. Last, the tide.',order:[2,0,1],lore:'The gardeners grew forests around their homes. Their heartstone still remembers every root.'},
 {name:'The Moonwatch Observatory',short:'Observatory',hint:'First the tide. Then the leaf. Last, the rising sun.',order:[1,2,0],lore:'The watchers charted rivers of stars. A moon lens turns even the darkest cavern into a place to explore.'},
 {name:'The Sunken Archive',short:'Archive',hint:'First the rising sun. Then the tide. Last, the leaf.',order:[0,1,2],lore:'The wayfarers stored sunlight in stone. Their roads vanished, but their light can still carry you home.'}
];
const siteCache=new Map();
export function siteAt(gx,gz,seed){
 if(gx< -312||gx>311||gz< -312||gz>311)return null;
 const key=`${seed}:${gx},${gz}`;if(siteCache.has(key))return siteCache.get(key);
 let x=gx*96+32+Math.floor(hash(gx,gz,seed+701)*32),z=gz*96+32+Math.floor(hash(gx,gz,seed+702)*32);
 // A dry, gently elevated island of archaeology in each region; no ocean ruins.
 let best=-Infinity;
 for(const dx of [-16,0,16])for(const dz of [-16,0,16]){const h=terrain(x+dx,z+dz,seed);if(h>best){best=h;var bx=x+dx,bz=z+dz;}}
 if(best<=SEA+1){siteCache.set(key,null);return null;}
 x=bx;z=bz;let y=0;for(const dx of [-6,0,6])for(const dz of [-6,0,6])y=Math.max(y,terrain(x+dx,z+dz,seed)+1);
 const site={id:`${gx},${gz}`,gx,gz,x,y,z,kind:((gx+2*gz)%3+3)%3};
 if(siteCache.size>2048)siteCache.clear();siteCache.set(key,site);return site;
}
export function sitesNear(x,z,seed,radius=1){const result=[],gx=Math.floor(x/96),gz=Math.floor(z/96);for(let dx=-radius;dx<=radius;dx++)for(let dz=-radius;dz<=radius;dz++){const site=siteAt(gx+dx,gz+dz,seed);if(site)result.push(site);}return result;}
export function structureBlock(x,y,z,site){const dx=x-site.x,dz=z-site.z,h=y-site.y,ax=Math.abs(dx),az=Math.abs(dz),kind=site.kind;
 if(ax>7||az>7||h< -7||h>7)return null;if(ax<=2&&dz>=6&&h===4-dz)return 12;
 // Foundations, a tiled courtyard, broken columns and open entrances are editable voxels.
 if(h<0){if(ax<=5&&az<=5)return h===-1?(ax===5||az===5?40:kind===1?19:20):12;return null;}
 if(ax>5||az>5)return null;
 if(h===0&&(dx===-3&&dz===-2||dx===3&&dz===-2||dx===0&&dz===3))return 41;
 if(ax===4&&az===4&&h<(dx+dz>0?5:3))return h===4?40:kind===1?17:20;
 if(kind===0&&h===4&&dz===-4&&ax<5)return dx===0?41:20;
 if(kind===1&&h===5&&(ax===4||az===4)&&ax<=4&&az<=4)return 40;
 if(kind===1&&h===6&&ax===4&&az===4)return 15;
 if(kind===2&&(ax===5||az===5)&&h<(hash(x,z,71)>.45?3:1)&&!(dx===0&&dz===5))return h===2?40:20;
 if(h===0&&ax===5&&az<5&&hash(x,z,99)>.7)return 12;
 return 0;
}
export function glyphs(site,generator=2,seed=0){return [[-3,-2],[3,-2],[0,3]].map(([x,z],index)=>({index,position:[site.x+x+.5,(generator>=2?site.y:terrain(site.x+x,site.z+z,seed)+1)+1.35,site.z+z+.5]}));}
export function treasurePosition(site,generator=2,seed=0){return [site.x+.5,(generator>=2?site.y:terrain(site.x,site.z,seed)+1)+.55,site.z+.5];}
