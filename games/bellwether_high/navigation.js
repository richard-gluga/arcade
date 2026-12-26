import {BUILDINGS,place,roomSpots,npcDestination,route} from './world.js';
import {CAST} from './content.js';
import {ZONES,HIDDEN,DESTINATIONS} from './saga-content.js';
import {curioSpots} from './curios-content.js';
import {oddSpots} from './oddities-content.js';
export function placeTarget(id){const p=place(id);if(!p)return null;if(BUILDINGS.some(b=>b.id===id))return {...roomSpots(id).find(p=>p.id==='activity'),room:id,name:p.name};if(ZONES[id])return {...ZONES[id].spawn,room:id,name:ZONES[id].name};return {...p,room:null};}
export function taskTarget(s,t,npcs=[]){if(!t)return null;if(t.target)return t.target;if(t.action==='route')return placeTarget(t.id);if(t.action==='find-friend'){const n=npcs.find(n=>n.id===t.id)||CAST.find(n=>n.id===t.id);return n?{...n,...(npcs.includes(n)?{}:npcDestination(n,s)),room:null,name:CAST.find(c=>c.id===t.id)?.name||n.name}:null;}
 if(t.action==='saga-tab')return placeTarget(({clubs:'clubhouse',trips:'bus',hidden:'oldstairs',years:'hall'})[t.id]);return null;}
const passagePath=(from,to)=>{const queue=[[from,[]]],seen=new Set([from]);while(queue.length){const [id,path]=queue.shift();if(id===to)return path;for(const p of ZONES[id]?.spots||[])if(p.action==='passage'&&!seen.has(p.value)){seen.add(p.value);queue.push([p.value,[...path,p]]);}}return [];};
export function waypoint(s,t,npcs=[]){const target=taskTarget(s,t,npcs);if(!target)return null;let p,verb='Interact',note='Press E or tap Interact when you arrive.';
 if(s.room===target.room)p=target;
 else if(s.room&&!ZONES[s.room]){p=roomSpots(s.room).find(p=>p.type==='exit');verb='Exit';}
 else if(ZONES[s.room]){
  if(s.room==='lostroom')p=curioSpots(s).find(p=>p.curio==='exit');
  else if(s.room==='crumborough')p=oddSpots(s).find(p=>p.odd==='exit');
  else if(HIDDEN.includes(s.room)){const next=HIDDEN.includes(target.room)?target.room:target.room==='lostroom'?'mall':'underpass';p=passagePath(s.room,next)[0]||ZONES[s.room].spots.find(p=>p.action==='return');if(s.room==='mall'&&target.room==='lostroom')p=curioSpots(s).find(p=>p.curio==='door');}
  else p=ZONES[s.room].spots.find(p=>['transit','return'].includes(p.action));
  verb=p?.action==='transit'?'Use transit':'Take passage';note=p?.action==='transit'?'Use the travel sign. After 8 pm, call home for a free lift.':'Press E at the passage. Its usual clues, time and weather requirements still apply.';
 }else if(BUILDINGS.some(b=>b.id===target.room)){p=place(target.room);verb='Enter';}
 else if(target.room==='clubhouse'){p=place('union');verb='Enter';}
 else if(target.room==='crumborough'){p=oddSpots(s).find(p=>p.odd==='hatch');verb='Investigate';}
 else if(HIDDEN.includes(target.room)||target.room==='lostroom'){p=place('oldstairs');verb='Enter';}
 else if(DESTINATIONS.includes(target.room)){p=place('bus');verb='Use transit';note='At the bus stop, choose Regional travel. Fares and opening times apply.';}
 if(!p)return null;const distance=Math.hypot(p.x-s.x,p.y-s.y),angle=Math.atan2(p.x-s.x,-(p.y-s.y))*180/Math.PI;
 return {...p,room:s.room,final:target,verb,note,distance,angle,arrived:distance<50,direction:['N','NE','E','SE','S','SW','W','NW'][Math.round((angle+360)/45)%8]};
}
// Bound pathfinding cost while the pointer stays live for moving classmates.
export function navigator(){let key='',origin='',points=[];return (s,p)=>{if(!p)return {points:[],bearing:null,reachable:true};const k=[s.room,p.x>>4,p.y>>4].join(':'),o=[s.x>>4,s.y>>4].join(':');if(p.arrived)points=[];else if(k!==key||o!==origin||!points.length){const at=k===key?points.findIndex(v=>[v.x>>4,v.y>>4].join(':')===o):-1;points=at>=0?points.slice(at):route(s,p,s.room);}key=k;origin=o;const next=points.find(v=>Math.hypot(v.x-s.x,v.y-s.y)>18)||p;return {points,bearing:Math.atan2(next.x-s.x,-(next.y-s.y))*180/Math.PI,reachable:p.arrived||points.length>0};};}
