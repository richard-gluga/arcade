import {HOME_WARDROBE} from './clothing-content.js';
import {sceneryAt,nearbyObjects,traffic} from './objects.js';
import {oddSpots} from './oddities-content.js';
import {curioSpots} from './curios-content.js';
import {ZONES,ZONE_SIZE,PINE_RIVER} from './saga-content.js';
import {AREAS,SECRETS,SHORTCUTS,EXTENDED_BLOCKS,EXTRA_TREES} from './exploration-content.js';
export const WORLD={w:2880,h:2048,tile:16};
export const BUILDINGS=[
 {id:'threads',name:'Second Bell Threads',subtitle:'Clothes · accessories · fitting room',x:656,y:1476,w:240,h:160,color:'#d5b3a2',roof:'#839f98',door:{x:776,y:1666},icon:'bag'},
 {id:'hall',name:'Bellwether High',subtitle:'Main hall · mathematics',x:696,y:136,w:368,h:224,color:'#bf7865',roof:'#62888b',door:{x:880,y:390},icon:'school'},
 {id:'library',name:'The Quiet-ish Library',subtitle:'Books · research · quiet panic',x:280,y:192,w:256,h:176,color:'#dfbf89',roof:'#79869e',door:{x:408,y:398},icon:'book'},
 {id:'lab',name:'Science Wing',subtitle:'Learning by mild explosion',x:1176,y:192,w:240,h:176,color:'#c8bca0',roof:'#7b9b8b',door:{x:1296,y:398},icon:'flask'},
 {id:'studio',name:'Arts & Clubhouse',subtitle:'Make a little noise',x:320,y:640,w:256,h:160,color:'#d6a779',roof:'#bd7c76',door:{x:448,y:830},icon:'music'},
 {id:'gym',name:'The Almost-Dome',subtitle:'Gym · school team',x:1120,y:608,w:288,h:208,color:'#c1a485',roof:'#6c8ea0',door:{x:1264,y:846},icon:'ball'},
 {id:'cafe',name:'Extra Credit Café',subtitle:'Good coffee · honest work',x:656,y:1120,w:240,h:160,color:'#e1ba82',roof:'#82a795',door:{x:776,y:1310},icon:'tea'},
 {id:'home',name:'Your Apartment',subtitle:'Home · homework · horizontal time',x:272,y:1088,w:240,h:208,color:'#c78b77',roof:'#747e99',door:{x:392,y:1326},icon:'home'},
 {id:'shop',name:'Bits & Bobs',subtitle:'Snacks · seeds · useful nonsense',x:1008,y:1136,w:208,h:144,color:'#deae88',roof:'#b97a85',door:{x:1112,y:1310},icon:'bag'},
 {id:'arcade',name:'Side Quest Arcade',subtitle:'Small change · big ambitions',x:1312,y:1104,w:224,h:176,color:'#ab99b2',roof:'#667b91',door:{x:1424,y:1310},icon:'game'}
];
BUILDINGS.push({id:'observatory',name:'Starling Observatory',subtitle:'The night sky · a little perspective',x:2480,y:120,w:240,h:192,color:'#c1bca6',roof:'#77999c',door:{x:2600,y:342},icon:'moon'},{id:'conservatory',name:'The Glasshouse',subtitle:'Plants · student seed library',x:2448,y:608,w:288,h:176,color:'#c1cbaa',roof:'#8eb3a3',door:{x:2592,y:814},icon:'leaf'});
export const PLACES=[...BUILDINGS.map(b=>({id:b.id,name:b.name,x:b.door.x,y:b.door.y,type:'door',icon:b.icon})),
 {id:'tunnel',name:'Library return hatch',x:560,y:414,type:'secret',icon:'book'},
 {id:'vending',name:'A moody vending machine',x:1464,y:864,type:'secret',icon:'tea'},
 {id:'oddshop',name:'A curious shutter',x:1512,y:1360,type:'secret',icon:'bag'},
 {id:'legend',name:'The park reader statue',x:1704,y:536,type:'secret',icon:'book'},
 {id:'board',name:'Campus noticeboard',x:772,y:554,type:'board',icon:'book'},
 {id:'garden',name:'Rooftop & community garden',x:160,y:812,type:'garden',icon:'flower'},
 {id:'park',name:'Willow Park',x:1656,y:576,type:'park',icon:'leaf'},
 {id:'canal',name:'Canal fishing steps',x:1704,y:1344,type:'fish',icon:'fish'},
 {id:'bus',name:'Bellwether bus stop',x:920,y:1050,type:'bus',icon:'bus'},
 {id:'goose',name:'The suspiciously official goose',x:970,y:655,type:'goose',icon:'leaf'}
];
PLACES.push(...Object.entries(AREAS).filter(([,a])=>!a.room).map(([id,a])=>({id,name:a.name,x:a.x,y:a.y,icon:a.icon,type:'explore'})),...Object.entries(SECRETS).filter(([,a])=>!a.room).map(([id,a])=>({id,name:'Something worth a closer look',x:a.x,y:a.y,icon:'book',type:'discovery',hidden:true})),...Object.values(SHORTCUTS).map(a=>({id:a.gate,name:a.name,...a.b,type:'trailgate',icon:'map',hidden:true,unlock:a.secret})));
PLACES.push({id:'union',name:'Student Union entrance',x:600,y:864,type:'saga',action:'union',icon:'school'},{id:'oldstairs',name:'Old library stairs',x:584,y:470,type:'saga',action:'hidden',icon:'map'});
export const mapPlaces=s=>[...curioSpots({...s,room:null}).filter(p=>s.curios?.clues.includes(p.curio)),...PLACES.filter(p=>!p.hidden||(p.unlock?s.exploration?.found.includes(p.unlock):s.exploration?.clues.includes(p.id))).map(p=>p.type==='discovery'?{...p,name:SECRETS[p.id].name}:p)];
export const place=id=>PLACES.find(p=>p.id===id)||(ZONES[id]?{id,name:ZONES[id].name,subtitle:ZONES[id].subtitle,icon:ZONES[id].icon,x:920,y:1050}:undefined);
export const BLOCKS=[...BUILDINGS.map(b=>({x:b.x-3,y:b.y+12,w:b.w+6,h:b.h-7})),{x:820,y:548,w:120,h:90},{x:1590,y:1170,w:300,h:340},...EXTENDED_BLOCKS];
export const TREES=[];
for(let x=64;x<1860;x+=108){TREES.push({x,y:92,size:1+(x%3)*.1});if(x<1510)TREES.push({x,y:1470,size:1});}
for(const [x,y]of [[125,250],[180,388],[610,260],[1108,270],[1510,250],[1680,330],[1800,430],[1540,620],[1770,700],[1640,810],[1820,930],[630,720],[1020,740],[680,880],[1030,880],[80,1030],[180,1180],[590,1190],[600,1420],[960,1410],[1250,1420],[1480,1420],[50,520],[240,530],[1450,900]])TREES.push({x,y,size:1});
for(const [i,[x,y]]of EXTRA_TREES.entries())TREES.push({x,y,size:.9+i%3*.1});
for(let x=1880;x<2820;x+=112)TREES.push({x,y:92,size:1});
for(const x of [640,992,1344,1504])TREES.push({x,y:1650,size:1.05});
for(let x=100;x<2850;x+=128)TREES.push({x,y:2012,size:1});
function inRiver(x,y){let inside=false;for(let i=0,j=PINE_RIVER.length-1;i<PINE_RIVER.length;j=i++){const a=PINE_RIVER[i],b=PINE_RIVER[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
export function walkable(x,y,room=null){
 if(sceneryAt(x,y,room))return false;
 if(room==='pines'&&inRiver(x+7,y))return false;
 if(ZONES[room])return x>24&&x<ZONE_SIZE.w-24&&y>64&&y<ZONE_SIZE.h-24&&!ZONES[room].blocks.some(r=>x>r.x-9&&x<r.x+r.w+9&&y>r.y-7&&y<r.y+r.h+7);
 if(room)return x>44&&x<596&&y>92&&y<444&&!roomFurniture(room).some(r=>r.solid&&x>r.x-8&&x<r.x+r.w+8&&y>r.y-6&&y<r.y+r.h+5);
 if(x<22||y<60||x>WORLD.w-22||y>WORLD.h-22)return false;
 if(x>1568&&x<1727&&y>1324&&y<1356||x>2480&&x<2816&&y>1400&&y<1432)return true;
 return !BLOCKS.some(r=>x>r.x-8&&x<r.x+r.w+8&&y>r.y-4&&y<r.y+r.h+8)&&!TREES.some(t=>Math.hypot(x-t.x,y-t.y)<13);
}
// Sweep short steps so sprinting or a slow frame cannot tunnel through a pole.
export const canStand=(x,y,room=null)=>walkable(x,y,room)&&(!!room||!traffic.blocks(x,y));
export function moveBody(s,dx,dy,room=s.room??null){const steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/3));for(let i=0;i<steps;i++){if(canStand(s.x+dx/steps,s.y,room))s.x+=dx/steps;if(canStand(s.x,s.y+dy/steps,room))s.y+=dy/steps;}}
export function ensureWalkable(s){if(!s||walkable(s.x,s.y,s.room??null))return false;for(let radius=8;radius<=256;radius+=8)for(let n=0;n<32;n++){const angle=n*Math.PI/16,x=s.x+Math.sin(angle)*radius,y=s.y+Math.cos(angle)*radius;if(walkable(x,y,s.room??null)){s.x=x;s.y=y;return true;}}return false;}
// A* searches only the useful part of the larger campus. Static collision grids are cached.
const grids=new Map(),edgeGrids=new Map();
export function route(from,to,room=null){
 const step=16,w=ZONES[room]?ZONE_SIZE.w/step:room?40:WORLD.w/step,h=ZONES[room]?ZONE_SIZE.h/step:room?30:WORLD.h/step,size=w*h,cell=p=>Math.floor(p.y/step)*w+Math.floor(p.x/step),start=cell(from);let end=cell(to);
 if(!Number.isFinite(to.x)||!Number.isFinite(to.y)||to.x<0||to.y<0||to.x>=w*step||to.y>=h*step)return [];
 let grid=grids.get(room);if(!grid){grid=Uint8Array.from({length:size},(_,i)=>walkable(i%w*step+8,Math.floor(i/w)*step+8,room)?1:0);grids.set(room,grid);}const allowed=i=>grid[i]&&(room||!traffic.blocks(i%w*step+8,Math.floor(i/w)*step+8));
 if(!allowed(end)){const candidates=[];for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=Math.floor(to.x/step)+dx,y=Math.floor(to.y/step)+dy,i=y*w+x,d=Math.hypot(x*step+8-to.x,y*step+8-to.y);if(x>=0&&x<w&&y>=0&&y<h&&d<=64&&allowed(i))candidates.push({i,d});}candidates.sort((a,b)=>a.d-b.d);if(!candidates.length)return [];end=candidates[0].i;}if(start===end)return [];
 const point=i=>({x:i%w*step+8,y:Math.floor(i/w)*step+8});if(!edgeGrids.has(room))edgeGrids.set(room,new Map());const edges=edgeGrids.get(room),edge=(a,b)=>{if(a===start){const q=point(b),steps=Math.ceil(Math.hypot(q.x-from.x,q.y-from.y)/3);for(let n=1;n<steps;n++)if(!canStand(from.x+(q.x-from.x)*n/steps,from.y+(q.y-from.y)*n/steps,room))return false;return true;}const key=Math.min(a,b)*size+Math.max(a,b),p=point(a),q=point(b);if(!edges.has(key)){let clear=true;for(let n=1;n<4;n++)if(!walkable(p.x+(q.x-p.x)*n/4,p.y+(q.y-p.y)*n/4,room)){clear=false;break;}edges.set(key,clear);}if(!edges.get(key))return false;if(!room)for(let n=1;n<4;n++)if(traffic.blocks(p.x+(q.x-p.x)*n/4,p.y+(q.y-p.y)*n/4))return false;return true;};
 const distance=i=>Math.abs(i%w-end%w)+Math.abs(Math.floor(i/w)-Math.floor(end/w)),cost=new Float64Array(size).fill(Infinity),parent=new Int32Array(size).fill(-1),heap=[];
 const push=v=>{heap.push(v);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p].f<=v.f)break;heap[i]=heap[p];i=p;}heap[i]=v;};
 const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;if(heap[j].f>=last.f)break;heap[i]=heap[j];i=j;}heap[i]=last;}return top;};
 cost[start]=0;push({id:start,g:0,f:distance(start)});
 while(heap.length){const n=pop(),id=n.id;if(n.g!==cost[id])continue;if(id===end){const result=[];for(let i=end;i!==start;i=parent[i])result.push({x:i%w*step+8,y:Math.floor(i/w)*step+8});return result.reverse();}
  for(const next of [id%w?id-1:-1,id%w<w-1?id+1:-1,id-w,id+w]){if(next<0||next>=size||!allowed(next)||cost[next]<=n.g+1||!edge(id,next))continue;cost[next]=n.g+1;parent[next]=id;push({id:next,g:n.g+1,f:n.g+1+distance(next)});}
 }return [];
}
export function nearest(s,npcs=[]){
 const candidates=s.room?roomSpots(s.room):[...PLACES.filter(p=>!p.unlock||s.exploration?.found.includes(p.unlock)),...npcs.map(n=>({...n,type:'npc'}))];
 const primary=[...candidates,...curioSpots(s),...oddSpots(s)].map(p=>({...p,name:p.type==='discovery'&&s.exploration?.clues.includes(p.id)?SECRETS[p.id].name:p.name,distance:Math.hypot(s.x-p.x,s.y-p.y)})).filter(p=>p.distance<55).sort((a,b)=>a.distance-b.distance);return primary[0]||nearbyObjects(s).sort((a,b)=>a.distance-b.distance)[0]||null;
}
export function district(x,y){if(y>1550)return x<1580?'The Forgotten Orchard':x<2320?'Sunken Garden Theatre':'Reedwater Trail';if(x>1920)return y<580?'Founders’ Grounds':y<950?'Glasshouse Gardens':y<1380?'East Athletics Grounds':'Reedwater Wetlands';return y>970?'Old Town':x>1490?'Willow Park':x<250&&y>570?'Community Garden':'Bellwether Campus';}
export function roomSpots(id){if(id==='threads')return [{id:'exit',name:'Back outside',type:'exit',x:320,y:426},{id:'activity',name:'Second Bell Threads · fitting room',type:'wardrobe',shop:'threads',x:320,y:212}];if(ZONES[id])return ZONES[id].spots;return [{id:'exit',name:'Back outside',type:'exit',x:320,y:426},{id:'activity',name:({home:'Desk & daily life',hall:'Classroom & school office',library:'Study tables',lab:'Science benches',studio:'Art & music clubs',gym:'Basketball court',cafe:'Café counter',shop:'Shop counter',arcade:'Arcade machines',observatory:'Telescope & night-sky charts',conservatory:'Potting bench & seed library'})[id],type:'activity',x:320,y:212},...(id==='home'?[HOME_WARDROBE,{id:'bed',name:'Get some sleep',type:'sleep',x:526,y:220}]:[]),...Object.entries(SECRETS).filter(([,a])=>a.room===id).map(([key,a])=>({id:key,x:a.x,y:a.y,name:'Something worth a closer look',type:'discovery'}))];}
export function roomFurniture(id){
 if(id==='threads')return [{x:248,y:130,w:144,h:44,kind:'counter',solid:true},...[100,454].map(x=>({x,y:250,w:86,h:42,kind:'clothes',solid:true})),{x:456,y:342,w:90,h:42,kind:'mirror',solid:true}];
 if(id==='observatory')return [{x:260,y:132,w:120,h:44,kind:'desk',solid:true},{x:100,y:210,w:90,h:42,kind:'telescope',solid:true},{x:448,y:290,w:90,h:42,kind:'shelf',solid:true}];
 if(id==='conservatory')return [{x:254,y:132,w:132,h:44,kind:'seedtable',solid:true},{x:100,y:260,w:90,h:42,kind:'seedtable',solid:true},{x:464,y:132,w:80,h:44,kind:'shelf',solid:true}];
 if(id==='home')return [{x:480,y:102,w:78,h:92,kind:'bed',solid:true},{x:92,y:108,w:128,h:52,kind:'kitchen',solid:true},{x:100,y:282,w:126,h:54,kind:'sofa',solid:true},{x:276,y:140,w:90,h:48,kind:'desk',solid:true},{x:470,y:280,w:80,h:64,kind:'wardrobe',solid:true}];
 if(id==='gym')return [{x:110,y:132,w:420,h:236,kind:'court'},{x:280,y:100,w:80,h:30,kind:'hoop',solid:true}];
 if(id==='arcade')return [96,188,280,372,464].map((x,i)=>({x,y:130,w:58,h:56,kind:'machine',solid:true,color:i}));
 if(id==='shop'||id==='cafe')return [{x:206,y:132,w:228,h:44,kind:'counter',solid:true},...[110,462].map(x=>({x,y:282,w:68,h:58,kind:id==='shop'?'shelf':'table',solid:true}))];
 return [{x:254,y:132,w:132,h:44,kind:id==='lab'?'lab':'desk',solid:true},...[100,448].flatMap(x=>[250,330].map(y=>({x,y,w:90,h:42,kind:id==='library'?'shelf':id==='studio'?'art':'desk',solid:true})))];
}
export function npcDestination(n,s){
 const weekend=(s.day-1)%7>4;let p;
 if(s.school?.builds.roof&&weekend&&s.minute>=960&&s.minute<=1185)return {x:105+CAST_INDEX(n.id)%4*36,y:590+Math.floor(CAST_INDEX(n.id)/4)*36};
 if(s.school?.builds.club&&!weekend&&s.minute>=960&&s.minute<1080&&['ash','imani','jun','pip'].includes(n.id))return {x:390+CAST_INDEX(n.id)*12,y:850};
 if(weekend&&s.minute>=900&&s.minute<1140){const p=place(['quad','field','conservatory','theatre','theatre','quad','orchard','wetland'][CAST_INDEX(n.id)]);return {x:p.x+(CAST_INDEX(n.id)%2?30:-30),y:p.y+30};}
 if(s.minute<540)p={x:640+CAST_INDEX(n.id)*55,y:464+CAST_INDEX(n.id)%2*38};
 else if(s.minute<900&&!weekend)p=place(n.home);
 else if(s.minute<1110)p=place(n.hang);
 else p=place(s.minute<1260?'cafe':'home');
 const i=CAST_INDEX(n.id);return {x:p.x+(i%3-1)*28,y:p.y+35+(i%2)*20};
}
const CAST_INDEX=id=>['maya','leo','jun','imani','ash','bea','omar','pip'].indexOf(id);
