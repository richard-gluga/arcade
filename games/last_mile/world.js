import {SHORTCUTS,shortcutAt,shortcutBlocked} from './shortcuts.js';
import {cityTraffic} from './streets.js';
export const W=3000,H=3380;
import {XS,YS} from './grid.js';
export {XS,YS} from './grid.js';
export const DEPOT=0,AIRPORT=19;
// All destinations are reachable curb positions, independent of scenery.
export const PLACES=[
  ['Dispatch house',560,488,'old'],['Rosewood no. 8',200,380,'old'],['The corner bookshop',360,520,'old'],['Juniper apartments',560,720,'old'],['Aster row',200,680,'old'],
  ['Honey & Oat',775,520,'centre'],['Juniper coffee',920,665,'centre'],['Market square',1110,840,'centre'],['Harbour offices',1280,1020,'harbour'],['The lighthouse inn',2000,1430,'harbour'],
  ['Fernhill studio',1640,720,'hill'],['Hillcrest hospital',1820,520,'hill'],['Seabreeze apartments',2000,1020,'harbour'],['Westside florist',360,1160,'old'],['Community library',560,1350,'old'],
  ['Freight exchange',1110,1480,'industrial'],['Cold storage',1640,1650,'industrial'],['Dock 04',1840,1800,'industrial'],['The sorting yard',920,1640,'industrial'],['Saltwind airfield',1760,200,'airport'],
  ['Gull Island airstrip',2630,610,'island'],['Coral Key airstrip',2650,1620,'island'],['Sunset hotel',2000,700,'hill'],['Riverside bakery',775,1160,'centre'],
  ['The Lantern cinema',775,2120,'canal'],['Canal night market',1280,2280,'canal'],['Seabreeze music pier',2000,2440,'boardwalk'],['Bay aquarium',1820,2440,'boardwalk'],
  ['Botanical gardens',560,2640,'gardens'],['Willow crescent',200,2860,'gardens'],['Morrow Bay stadium',920,2920,'gardens'],['Daybreak tech campus',1640,2760,'heights'],
  ['Sunfarm co-operative',1840,3080,'heights'],['Southside logistics',1280,2940,'heights'],['Boardwalk coffee',2000,2160,'boardwalk'],['Canal flower market',360,2440,'canal'],
  ['Southside dispatch',920,2440,'canal'],['Pelican Cay airstrip',2650,2780,'island'],
].map(([name,x,y,district],id)=>({id,name,x,y,district}));
export const DISTRICTS=[{name:'OLD TOWN',x:380,y:930,color:'#e9c9a0'},{name:'MARKET DISTRICT',x:1080,y:650,color:'#daaa7b'},{name:'FERNHILL',x:1800,y:940,color:'#9db68b'},{name:'THE DOCKLANDS',x:1450,y:1630,color:'#b0c2c3'},{name:'CANAL QUARTER',x:780,y:2310,color:'#d7ab85'},{name:'SEABREEZE BOARDWALK',x:1800,y:2320,color:'#e5c78c'},{name:'SOUTH GARDENS',x:600,y:2990,color:'#a9bf82'},{name:'DAYBREAK HEIGHTS',x:1630,y:2970,color:'#a7bcc5'}];
export function districtAt(p){return p.x>2200?'THE OUTER ISLANDS':p.y>2570?(p.x<1100?'SOUTH GARDENS':'DAYBREAK HEIGHTS'):p.y>1960?(p.x>1450?'SEABREEZE BOARDWALK':'CANAL QUARTER'):p.y>1380?'THE DOCKLANDS':p.x>1450?(p.y<400?'SALTWIND AIRFIELD':'FERNHILL'):p.x>700?'MARKET DISTRICT':'OLD TOWN';}
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function random(seed){let s=seed>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
export function road(p){return p.x>=125&&p.x<=2070&&p.y>=125&&p.y<=3150&&(XS.some(x=>Math.abs(x-p.x)<48)||YS.some(y=>Math.abs(y-p.y)<48));}
export function land(p){return p.x>=90&&p.x<=2140&&p.y>=90&&p.y<=3220||((p.x-2630)/270)**2+((p.y-610)/230)**2<1||((p.x-2650)/280)**2+((p.y-1620)/240)**2<1||((p.x-2650)/250)**2+((p.y-2780)/220)**2<1;}
export const buildings=[],trees=[],props=[];
const rand=random(4517),colors=['#bd7558','#789a91','#b5a070','#af7c79','#8296a3','#d0a06d'];
for(let row=0;row<YS.length-1;row++)for(let col=0;col<XS.length-1;col++){
 const x=XS[col]+72,y=YS[row]+72,w=XS[col+1]-XS[col]-144,h=YS[row+1]-YS[row]-144;
 if(row===0&&col>=3)continue;
 if(row===2&&col===2){props.push({kind:'park',x,y,w,h});for(let i=0;i<15;i++)trees.push({x:x+rand()*w,y:y+rand()*h,r:12+rand()*12});continue;}
 if(row===3&&col===0){props.push({kind:'court',x,y,w,h});continue;}
 if(row===5&&col<3){props.push({kind:'canal',x,y,w,h});for(let i=0;i<5;i++)trees.push({x:x+18+i*40,y:y+12,r:14});continue;}
 if(row>=5&&((col===0&&row%2===0)||(row===7&&col===1))){props.push({kind:'park',x,y,w,h});for(let i=0;i<10;i++)trees.push({x:x+rand()*w,y:y+rand()*h,r:12+rand()*10});continue;}
 if(row===8&&col===2){props.push({kind:'stadium',x,y,w,h});continue;}
 if(row===6&&col===4){props.push({kind:'plaza',x,y,w,h});continue;}
 const industrial=row>=3&&row<5&&col>=2||row===8&&col>=3;
 const count=industrial?1:2;
 for(let i=0;i<count;i++){
  const bx=x+i*(w/2+7),by=y+rand()*15,bw=industrial?w:w/2-12,bh=industrial?h-22:70+rand()*55;
  buildings.push({x:bx,y:by,w:bw,h:bh,color:(row>=7&&col>=3?'#719eac':colors[Math.floor(rand()*colors.length)]),roof:industrial?'flat':rand()>.6?'flat':'tile',height:industrial?14:12+rand()*10,kind:industrial?'warehouse':'house',seed:Math.floor(rand()*99999)});
  if(!industrial&&h>170)buildings.push({x:bx,y:y+h-65,w:bw,h:55,color:colors[Math.floor(rand()*colors.length)],roof:'tile',height:12,kind:'house',seed:Math.floor(rand()*99999)});
 }
 for(let i=0;i<5;i++)trees.push({x:x-13+rand()*(w+25),y:y+h*.75,r:13+rand()*8});
}
for(let i=0;i<80;i++){const x=120+rand()*1970,y=110+rand()*1780;if(!road({x,y})&&!buildings.some(b=>x>b.x-22&&x<b.x+b.w+22&&y>b.y-22&&y<b.y+b.h+22))trees.push({x,y,r:10+rand()*14});}
// Remove only the footprint of straight service lanes, leaving visible building wings.
for(const lane of SHORTCUTS.filter(s=>s.kind==='alley'||s.kind==='lane')){
 const a=lane.points[0],b=lane.points.at(-1),top=a.y-lane.width/2-11,bottom=a.y+lane.width/2+11;
 for(let i=buildings.length-1;i>=0;i--){const box=buildings[i];if(box.x+box.w<Math.min(a.x,b.x)||box.x>Math.max(a.x,b.x)||box.y+box.h<top||box.y>bottom)continue;buildings.splice(i,1);if(top-box.y>24)buildings.push({...box,h:top-box.y});if(box.y+box.h-bottom>24)buildings.push({...box,y:bottom,h:box.y+box.h-bottom});}
}
export const touchesBuilding=(p,r=10)=>buildings.some(b=>p.x>b.x-r&&p.x<b.x+b.w+r&&p.y>b.y-r&&p.y<b.y+b.h+r);
export function obstructed(p,r=10,vehicle=null,speed=0,from=p){if(shortcutBlocked(p,vehicle,speed,from))return true;if(vehicle&&shortcutAt(p,vehicle))return false;return !land(p)||touchesBuilding(p,r)||props.some(b=>b.kind==='canal'&&p.x>b.x-r&&p.x<b.x+b.w+r&&p.y>1980-r&&p.y<2028+r);}
function streetAnchor(p){let best=null;for(const x of XS){const a={x,y:clamp(p.y,YS[0],YS.at(-1))};if(!best||dist(p,a)<dist(p,best))best=a;}for(const y of YS){const a={x:clamp(p.x,XS[0],XS.at(-1)),y};if(dist(p,a)<dist(p,best))best=a;}return best;}
// The connected rectangular street grid needs at most two junctions and a bend.
// Enumerating adjacent junctions keeps guidance and patrols cheap as the city grows.
function junctions(p){const out=[];if(XS.includes(p.x)){for(const y of [YS.findLast(y=>y<=p.y),YS.find(y=>y>=p.y)])if(y!==undefined)out.push({x:p.x,y});}if(YS.includes(p.y)){for(const x of [XS.findLast(x=>x<=p.x),XS.find(x=>x>=p.x)])if(x!==undefined)out.push({x,y:p.y});}return out;}
function streetRoute(from,to,air=false){
 if(air)return[{x:from.x,y:from.y},{x:to.x,y:to.y}];
 const a=streetAnchor(from),b=streetAnchor(to);let best=null,cost=Infinity;
 if(a.x===b.x&&XS.includes(a.x)||a.y===b.y&&YS.includes(a.y)){best=[a,b];cost=dist(a,b);}
 for(const u of junctions(a))for(const v of junctions(b)){const length=dist(a,u)+Math.abs(u.x-v.x)+Math.abs(u.y-v.y)+dist(v,b);if(length<cost){cost=length;best=[a,u,{x:v.x,y:u.y},v,b];}}
 const points=[{x:from.x,y:from.y},...best,{x:to.x,y:to.y}].filter((p,i,all)=>i===0||dist(p,all[i-1])>.1);
 return points.filter((p,i)=>!i||i===points.length-1||!((points[i-1].x===p.x&&p.x===points[i+1].x)||(points[i-1].y===p.y&&p.y===points[i+1].y)));
}
export const trafficAt=cityTraffic;

const laneGraphs=new Map();
const pathLength=points=>points.reduce((n,p,i)=>n+(i?dist(p,points[i-1]):0),0);
export function route(from,to,air=false,vehicle=null){
 if(air||!vehicle)return streetRoute(from,to,air);
 let graph=laneGraphs.get(vehicle);if(!graph){const lanes=SHORTCUTS.filter(s=>s.vehicles.includes(vehicle)),points=lanes.flatMap(s=>[s.points[0],s.points.at(-1)]),edges=points.map(a=>points.map(b=>{const path=streetRoute(a,b);return {path,cost:pathLength(path)};}));
 for(let i=0;i<lanes.length;i++){const path=lanes[i].points,cost=pathLength(path)/(lanes[i].kind==='express'?1.18:1.06);edges[i*2][i*2+1]={path,cost};edges[i*2+1][i*2]={path:[...path].reverse(),cost};}graph={points,edges};laneGraphs.set(vehicle,graph);}
 const nodes=[...graph.points,{x:from.x,y:from.y},{x:to.x,y:to.y}],n=nodes.length,start=n-2,end=n-1,edges=nodes.map((a,i)=>nodes.map((b,j)=>{if(i<start&&j<start)return graph.edges[i][j];const path=streetRoute(a,b);return {path,cost:pathLength(path)};})),cost=Array(n).fill(Infinity),previous=Array(n).fill(-1),visited=new Set();cost[start]=0;
 for(let k=0;k<n;k++){let u=-1;for(let i=0;i<n;i++)if(!visited.has(i)&&(u<0||cost[i]<cost[u]))u=i;if(u===end||u<0)break;visited.add(u);for(let v=0;v<n;v++){const c=cost[u]+edges[u][v].cost;if(c<cost[v]){cost[v]=c;previous[v]=u;}}}
 const legs=[];for(let v=end;previous[v]>=0;v=previous[v])legs.unshift(edges[previous[v]][v].path);return legs.flat().filter((p,i,a)=>!i||dist(p,a[i-1])>.1);
}
export function lineOfSight(a,b){const n=Math.ceil(dist(a,b)/10);for(let i=1;i<n;i++){const f=i/n;if(touchesBuilding({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f},3))return false;}return true;}
