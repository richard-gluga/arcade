import {burstRange} from './training.js';
import {environment,rangeInfo,WORLD_EDGE} from './expeditions.js';
import {SHELTERS,WASP_NESTS,BIRD_ROOSTS,freshThreats} from './contract.js';
export {SHELTERS,WASP_NESTS,BIRD_ROOSTS,freshThreats};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const target=a=>({x:a.tx,z:a.tz});
const move=(a,p,speed,dt)=>{const d=distance(a,p);if(!d)return;const step=Math.min(d,speed*dt);a.x=Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,a.x+(p.x-a.x)/d*step));a.z=Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,a.z+(p.z-a.z)/d*step));};
export const hidden=s=>!!s.run&&s.run.threats.hidden>=0&&distance(s.run,SHELTERS[s.run.threats.hidden])<2;
export const nearbyShelter=s=>s.run?SHELTERS.findIndex(p=>distance(p,s.run)<1.65):-1;
export const closestShelter=s=>SHELTERS.slice().sort((a,b)=>distance(a,s.run)-distance(b,s.run))[0];
export function toggleHide(s){const r=s.run;if(!r||r.phase!=='active'||r.cooldown>0)return null;if(hidden(s)){r.threats.hidden=-1;r.cooldown=.45;return {type:'unhide',text:'Back into the meadow. Move to fly away.'};}const i=nearbyShelter(s);if(i<0)return null;r.threats.hidden=i;r.x=SHELTERS[i].x;r.z=SHELTERS[i].z;r.cooldown=.45;return {type:'hide',text:'Tucked away. Birds and wasps cannot see you. Move to leave.',threat:'shelter'};}
export function threatWarning(s,hive){const r=s.run;if(!r||distance(r,hive)<4)return null;
  if(hidden(s))return {kind:'shelter',text:'Safely tucked away · move or tap Leave to take flight.'};
  if(r.threats.birds.some(b=>['watch','dive'].includes(b.phase)&&distance(r,target(b))<10))return {kind:'bird',text:'A bird spotted you! Follow “Nearest shelter”, then tap Hide.'};
  if(r.threats.wasps.some(w=>w.hp&&['chase','warn','lunge'].includes(w.phase)&&distance(w,r)<9))return {kind:'wasp',text:'Wasp pursuit! Dodge its red trail, hide, or burst twice.'};return null;
}
export function burstWasps(s){const r=s.run;let hit=0,kills=0,guarded=0;for(const w of r.threats.wasps){if(!w.hp||distance(w,r)>=burstRange(s))continue;w.hp--;w.hit=.5;hit++;w.phase=w.hp?'cool':'rest';w.timer=w.hp?1.2:25;if(!w.hp){kills++;if(distance(w,{x:8,z:-17})<8)guarded++;}}return {hit,kills,guarded};}
export function tickThreats(s,dt,hive,hurt){
  const r=s.run,t=r.threats,events=[],env=environment(s),range=rangeInfo(s);
  const ferocity=1+range.tier*.13;
  if(t.hidden>=0&&!hidden(s))t.hidden=-1;
  const safe=()=>distance(r,hive)<4,concealed=()=>safe()||hidden(s);
  const evade=(threat,text)=>events.push({type:'evade',threat,text});
  for(const [i,w] of t.wasps.entries()){
    w.timer=Math.max(0,w.timer-dt);w.hit=Math.max(0,w.hit-dt);
    if(!w.hp){if(!w.timer)Object.assign(w,{...WASP_NESTS[i],hp:2,phase:'patrol',timer:3});continue;}
    if(concealed()&&['chase','warn','lunge'].includes(w.phase)){w.phase='cool';w.timer=3;evade('wasp','The wasp lost you. A little cover goes a long way!');}
    if(w.phase==='patrol'){
      move(w,{x:WASP_NESTS[i].x+Math.cos(r.elapsed*.4+i)*2,z:WASP_NESTS[i].z+Math.sin(r.elapsed*.4+i)*2},1.6,dt);
      if(!concealed()&&distance(w,r)<7+range.tier*1.4&&w.timer===0){w.phase='chase';w.timer=5;events.push({type:'wasp_warning',text:'Bzz! A wasp is on your trail. Dash, hide, or use a wing burst.'});}
    }else if(w.phase==='chase'){
      move(w,r,4.5*ferocity,dt);if(distance(w,r)<4){w.phase='warn';w.timer=.95/ferocity;w.tx=r.x;w.tz=r.z;}else if(!w.timer){w.phase='cool';w.timer=2;evade('wasp','You outflew the wasp!');}
    }else if(w.phase==='warn'){
      if(!w.timer){w.phase='lunge';w.timer=.45;}
    }else if(w.phase==='lunge'){
      move(w,target(w),18,dt);const hit=!concealed()&&distance(w,r)<.95;
      if(hit||!w.timer){if(hit)hurt('That wasp caught up! Dodge sideways when its red trail appears.');else evade('wasp','A neat little sidestep. The wasp missed!');w.phase='cool';w.timer=1.7;}
    }else if(w.phase==='cool'){
      move(w,WASP_NESTS[i],3.5,dt);if(!w.timer){w.phase='patrol';w.timer=2;}
    }
  }
  for(const [i,b] of t.birds.entries()){
    b.timer=Math.max(0,b.timer-dt);const roost=BIRD_ROOSTS[i];
    if(b.phase==='perch'){
      if(!b.timer&&!env.night&&!concealed()&&distance(r,roost)<roost.range){b.phase='watch';b.timer=3/ferocity;b.tx=r.x;b.tz=r.z;events.push({type:'bird_warning',text:'Chirp! A bird has spotted you. Find a leaf shelter!'});}
    }else if(b.phase==='watch'){
      move(b,{x:b.tx+Math.cos(r.elapsed*2)*3,z:b.tz+Math.sin(r.elapsed*2)*3},8,dt);
      if(concealed()){b.phase='recover';b.timer=8;evade('bird','The bird cannot see you under there. Clever little bee!');}
      else if(!b.timer){b.phase='dive';b.timer=.7;}
    }else if(b.phase==='dive'){
      move(b,target(b),24,dt);if(!b.timer){if(!concealed()&&distance(r,target(b))<2.2)hurt('A feathery surprise! Hide under a marked leaf before the next dive.');else evade('bird','Whoosh! The bird missed your little wings.');b.phase='recover';b.timer=10;}
    }else if(b.phase==='recover'){
      move(b,roost,9,dt);if(!b.timer){b.x=roost.x;b.z=roost.z;b.phase='perch';b.timer=Math.min(30,8+i*3);}
    }
  }
  // Legacy toddler fields stay in saves for SDK compatibility; no actor reads or advances them.
  return events;
}
