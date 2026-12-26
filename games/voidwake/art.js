import { TECHS, TREASURES } from './content.js';

// Atlas order is documented with the generation prompts in artwork-expansion.json.
const sheets=['equipment-1','equipment-2','equipment-3','destinations','contacts','equipment-frontier','destinations-frontier','treasures','cosmos','flight-operations'];
export const ART={};
const register=(key,sheet,index,grid=4)=>{
  const row=Math.floor(index/grid),col=index%grid;
  // The first two sheets have unequal painted row heights; crop their actual edges.
  const edges=sheet===0?[0,285,570,866,1254]:sheet===1?[0,285,582,891,1254]:sheet===5?[0,285,595,898,1254]:sheet===7?[0,297,596,901,1254]:Array.from({length:grid+1},(_,i)=>1254*i/grid);
  ART[key]={sheet,index,grid,x:1254*col/grid+2,y:edges[row]+2,w:1254/grid-4,h:edges[row+1]-edges[row]-4};
};
TECHS.forEach((t,i)=>register('tech:'+t.id,i<37?Math.floor(i/16):5,i<37?i%16:i-37));
['reactor','engines','shields','weapons','lab','sensors','support','workshop'].forEach((id,i)=>register('system:'+id,2,5+i));
['raider','swarm','leech'].forEach((id,i)=>register('enemy:'+id,2,13+i));
['wraith','sentinel','titan','flare'].forEach((id,i)=>register(id==='flare'?id:'enemy:'+id,4,i,2));
['haven','anomaly','salvage','hostile','resource','signal','gate'].forEach((id,i)=>register('node:'+id,3,i));
for(let i=0;i<9;i++)register('anomaly:'+i,3,7+i);
['ruins','comet','vault','observatory','shipyard','garden'].forEach((id,i)=>register('node:'+id,6,i));
for(let i=9;i<18;i++)register('anomaly:'+i,6,i-3);
register('ability:pulse',6,15);
TREASURES.forEach((t,i)=>register('treasure:'+t.id,7,i));
['merchant','stowaway','timeecho','streak'].forEach((id,i)=>register('event:'+id,7,12+i));
['blackhole','pulsar','solar','nebula','supernova','nursery','planet','moon','binary','galaxy','gasgiant','shattered','scout','freighter','asteroids','comet'].forEach((id,i)=>register('cosmos:'+id,8,i));
export const destinationArt=n=>n.type==='anomaly'?'anomaly:'+n.event:'node:'+n.type;
// Transparent production sprites; per-cell edges preserve the longer raider
// prow and titan cannon without including a neighboring silhouette.
['drone:repair','drone:salvage','drone:intercept','drone:build','probe:survey','probe:deep','ordnance:missile','ordnance:pod','enemy:raider','enemy:swarm','enemy:leech','enemy:wraith','enemy:sentinel','enemy:titan','hazard:boarding','hazard:growth'].forEach((key,i)=>register(key,9,i));
for(const [key,x,y,w,h] of [['enemy:raider',0,628,345,270],['enemy:swarm',345,628,281,270],['enemy:sentinel',0,901,320,351],['enemy:titan',321,911,370,330],['hazard:boarding',695,930,240,310]])Object.assign(ART[key],{x,y,w,h});
export function paintSprite(ctx,key,x,y,width,angle=0){
 const a=ART[key];if(!a)return false;const height=width*a.h/a.w;
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);const ok=paintArt(ctx,key,-width/2,-height/2,width,height);ctx.restore();return ok;
}
export function mapArt(key,x,y,size){
  const a=ART[key];if(!a)return '';
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" style="pointer-events:none"><image href="./assets/${sheets[a.sheet]}.webp" x="${-a.x/a.w*100}" y="${-a.y/a.h*100}" width="${1254/a.w*100}" height="${1254/a.h*100}"/></svg>`;
}
export function art(key,cls=''){
  const a=ART[key];if(!a)return '';
  const x=a.x/(1254-a.w)*100,y=a.y/(1254-a.h)*100;
  return `<span class="art-tile ${cls}" aria-hidden="true" style="background-image:url('./assets/${sheets[a.sheet]}.webp');aspect-ratio:${a.w}/${a.h};background-size:${1254/a.w*100}% ${1254/a.h*100}%;background-position:${x}% ${y}%"></span>`;
}
const images=[];
const scenes=new Map();
export function paintScene(ctx,key,x,y,size){
  let tile=scenes.get(key);
  if(!tile){
    tile=document.createElement('canvas');tile.width=tile.height=512;const c=tile.getContext('2d');
    if(!paintArt(c,key,0,0,512))return false;
    const mask=c.createRadialGradient(256,256,145,256,256,256);mask.addColorStop(0,'#fff');mask.addColorStop(.75,'#ffffffbb');mask.addColorStop(1,'#fff0');
    c.globalCompositeOperation='destination-in';c.fillStyle=mask;c.fillRect(0,0,512,512);scenes.set(key,tile);
  }
  ctx.drawImage(tile,x-size/2,y-size/2,size,size);return true;
}
export function paintArt(ctx,key,x,y,w,h=w){
  const a=ART[key];if(!a)return false;
  const img=images[a.sheet]??(images[a.sheet]=Object.assign(new Image(),{src:new URL('./assets/'+sheets[a.sheet]+'.webp',import.meta.url).href}));
  if(!img.complete||!img.naturalWidth)return false;
  const k=img.naturalWidth/1254;
  ctx.drawImage(img,a.x*k,a.y*k,a.w*k,a.h*k,x,y,w,h);return true;
}
