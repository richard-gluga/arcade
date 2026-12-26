import {EXPEDITIONS,WORLD_EDGE,LANDMARKS,TRAILS} from './contract.js';
export {EXPEDITIONS,WORLD_EDGE,LANDMARKS,TRAILS};
// The world advances only through the active simulation. No wall-clock/offline catch-up.
export const DAY_SECONDS=240;
export const WEATHER=[
  {id:'sunshine',name:'Sunshine',icon:'☀',speed:1,drain:0},
  {id:'breeze',name:'Breezy',icon:'≋',speed:.94,drain:1},
  {id:'sunshine',name:'Sunshine',icon:'☀',speed:1,drain:0},
  {id:'rain',name:'Rain showers',icon:'☂',speed:.8,drain:4},
  {id:'mist',name:'Drifting mist',icon:'☁',speed:.95,drain:1},
  {id:'sunshine',name:'Sunshine',icon:'☀',speed:1,drain:0},
  {id:'storm',name:'Wind & rain',icon:'☂',speed:.7,drain:7},
  {id:'breeze',name:'Breezy',icon:'≋',speed:.94,drain:1},
];
export function environment(s){
  const t=s.world.elapsed,hour=(8+t/10)%24,night=hour>=19||hour<5;
  const daylight=Math.max(0,Math.min(1,Math.min((hour-5)/2,(20-hour)/2)));
  const weather=WEATHER[Math.floor(t/45)%WEATHER.length],remaining=45-t%45,next=WEATHER[(Math.floor(t/45)+1)%WEATHER.length];
  return {hour,night,daylight,day:1+Math.floor((t+80)/DAY_SECONDS),clock:`${String(Math.floor(hour)).padStart(2,'0')}:${String(Math.floor(hour%1*60)).padStart(2,'0')}`,weather,remaining,next};
}
export function rangeInfo(s){
  const r=s.run,distance=r?Math.hypot(r.x+5,r.z-2):0,tier=distance<28?0:distance<48?1:distance<65?2:distance<145?3:4;
  return {distance,tier,name:['Home meadow','Outer trails','Far country','Deep wilds',r?.x>=0?(r.z<0?'Glasshouse frontier':'Firefly marsh'):(r?.z<0?'Lantern highlands':'Bramble coast')][tier]};
}
export const isBlooming=(s,i)=>EXPEDITIONS[i].bloom==='any'||(EXPEDITIONS[i].bloom==='night')===environment(s).night;
export const readyExpeditions=s=>s.world.found.filter(i=>!s.world.returned.includes(i));
export function expeditionGoal(s){const i=s.world.selected;if(i<0)return null;const p=EXPEDITIONS[i];return s.world.found.includes(i)?{x:-5,z:2,name:'Bring your discovery home'}:{...p,name:p.name};}
export function selectExpedition(s,i){if(!s.run||s.run.phase!=='active'||!Number.isInteger(i)||!EXPEDITIONS[i]||s.world.returned.includes(i)||s.world.selected===i)return false;s.world.selected=i;s.world.landmark=-1;return true;}
export function selectLandmark(s,i){if(!s.run||s.run.phase!=='active'||!Number.isInteger(i)||!LANDMARKS[i]||s.world.landmark===i)return false;s.world.landmark=i;s.world.selected=-1;return true;}
export const landmarkGoal=s=>s.world.landmark>=0?LANDMARKS[s.world.landmark]:null;
export const nearbyLandmark=s=>s.run?LANDMARKS.findIndex(p=>Math.hypot(s.run.x-p.x,s.run.z-p.z)<3.7):-1;
export const readyTrails=s=>TRAILS.map((_,i)=>i).filter(i=>!s.world.trails.includes(i)&&TRAILS[i].sites.every(k=>s.world.visited.includes(k))&&TRAILS[i].flowers.every(k=>s.world.returned.includes(k)));
export const trailProgress=(s,i)=>{const t=TRAILS[i];return {done:t.sites.filter(k=>s.world.visited.includes(k)).length+t.flowers.filter(k=>s.world.returned.includes(k)).length,total:t.sites.length+t.flowers.length};};
export function nearbyDiscovery(s){return s.run?EXPEDITIONS.findIndex((p,i)=>!s.world.found.includes(i)&&Math.hypot(s.run.x-p.x,s.run.z-p.z)<3.7):-1;}
export function advanceWorld(s,dt){
  const before=environment(s);s.world.elapsed=Math.min(1e9,s.world.elapsed+dt);const after=environment(s),events=[];
  if(before.night!==after.night)events.push({type:'daylight',kind:after.night?'night':'day',text:after.night?'Night falls. Moonflowers open; cold wings tire sooner.':'Good morning! Day flowers open and warm wings fly freely.'});
  if(before.weather.id!==after.weather.id)events.push({type:'weather',kind:after.weather.id,text:after.weather.id==='rain'||after.weather.id==='storm'?`${after.weather.name}. Wet wings fly slower—leaf shelters restore energy.`:after.weather.id==='mist'?'Mist rolls in. Follow the map and trail markers.':after.weather.id==='breeze'?'A breeze is picking up. Dash to resist the drift.':after.night?'The clouds part. A clear night for little adventures.':'The clouds part. Sunshine helps nectar refill faster.'});
  return events;
}
