import {crossingAdvance} from './roadways.js';
import {network,reconcilePlans,stepNode,findRoute,reservations,bestStop} from './network.js';
import {terrainFactor} from './land.js';
import {trainType} from './fleet.js';
import {countJourney} from './operations.js';
const seen=new WeakMap();
const queue=(t,dt=.05)=>{t.queue=Math.min(99999,t.queue+dt);};
function enter(s,t){const {e:id,a,b}=t.plan[0],e=network(s).edges.get(id);t.edge=id;t.from=a<b?e.a:e.b;t.to=a<b?e.b:e.a;t.progress=0;}
function dispatch(s,t,dt){
 const town=s.towns[t.at],type=trainType(t),reachable=p=>p.to!==t.at&&!!findRoute(s,t.at,p.to,{kind:t.kind});
 let anchor=t.cargo[0]?.to;
 while(t.cargo.length<type.capacity){let candidates=town.parcels.map((p,i)=>({p,i})).filter(x=>reachable(x.p));if(!candidates.length)break;candidates.sort((a,b)=>{const urgency=p=>p.age/(p.deadline??25);if(anchor===undefined||Math.max(urgency(a.p),urgency(b.p))>.85)return b.p.age-a.p.age;const distance=p=>Math.hypot(s.towns[p.to].x-s.towns[anchor].x,s.towns[p.to].y-s.towns[anchor].y);return distance(a.p)-distance(b.p)||b.p.age-a.p.age;});const picked=candidates[0];anchor??=picked.p.to;t.cargo.push(town.parcels.splice(picked.i,1)[0]);}
 let target=bestStop(s,t.at,t.cargo,t.kind);
 if(!t.cargo.length){let best=-Infinity;for(const dest of s.towns){if(dest.id===t.at||!dest.parcels.some(p=>findRoute(s,dest.id,p.to,{kind:t.kind})))continue;const r=findRoute(s,t.at,dest.id,{kind:t.kind});if(!r)continue;const inbound=s.trains.filter(o=>o!==t&&(o.target===dest.id||o.at===dest.id&&o.edge===null)).reduce((n,o)=>n+trainType(o).capacity,0),weight=(dest.parcels.length-inbound)*150+(dest.parcels[0]?.age||0)-r.cost;if(weight>best){best=weight;target=dest.id;}}}
 if(target===null)return;const path=findRoute(s,t.at,target,{kind:t.kind,blocked:reservations(s,t.id)});if(!path?.steps.length){queue(t,dt);return;}t.target=target;const station=path.steps.findIndex(p=>stepNode(s,p).startsWith('t'));t.plan=station<0?path.steps:path.steps.slice(0,station+1);t.queue=0;enter(s,t);
}
export function moveTrains(s,dt,unload){
 const g=network(s);if(seen.get(s)!==g){reconcilePlans(s);seen.set(s,g);}
 s.signals=s.signals.map(x=>({...x,remaining:Math.max(0,x.remaining-dt)})).filter(x=>x.remaining>0);
 const recovering=!!s.weather.damage.length||s.weather.event?.stage==='active';
 // Oldest queued engine wins simultaneous requests; engine id breaks ties deterministically.
 for(const t of [...s.trains].sort((a,b)=>b.queue-a.queue||a.id-b.id)){
  for(const p of t.cargo)if(!recovering)p.age=Math.min(99999,p.age+dt);
  if(t.edge===null){t.plan=[];t.target=null;t.wait=Math.max(0,t.wait-dt);if(t.wait<=0){unload(s,t);dispatch(s,t,dt);if(t.edge===null)t.wait=.05;}continue;}
  if(!t.plan.length){const e=g.edges.get(t.edge);t.plan=[{e:e.id,a:t.from===e.a?0:1000000,b:t.from===e.a?1000000:0}];t.target=t.to;reconcilePlans(s);}
  if(t.wait>0){t.wait=Math.max(0,t.wait-dt);continue;}
  const step=t.plan[0],e=g.edges.get(step.e),length=e.length*Math.abs(step.b-step.a)/1000000,type=trainType(t),speed=type.speed*(e.fast?1.65:1)*terrainFactor(e,t.kind)*(s.towns[t.at].buildings?.includes('depot')?1.15:1),node=stepNode(s,step),junction=g.nodes.get(node)?.town===null;
  let advance=dt*speed;
  if(junction&&(1-t.progress)*length<=advance+34){let light=s.signals.find(x=>x.node===node);if(!light&&s.signals.length<256){light={node,owner:t.id,remaining:Math.min(8,Math.max(1,(84+t.cargo.length*13)/speed))};s.signals.push(light);}if(light?.owner!==t.id){advance=Math.min(advance,Math.max(0,(1-t.progress)*length-34));queue(t,dt);s.metrics.signalWait=Math.min(1e9,s.metrics.signalWait+dt);}else light.remaining=Math.max(light.remaining,Math.min(8,(84+t.cargo.length*13)/speed));}
  advance=crossingAdvance(s,t,'rail',e,(step.a+(step.b-step.a)*t.progress)/1000000,Math.sign(step.b-step.a),advance,speed,dt);
  const distance=Math.min(advance,(1-t.progress)*length);t.progress=Math.min(1,t.progress+distance/(length||1));countJourney(s,t,distance);if(distance>1e-6)t.queue=0;
  if(t.progress>=1-1e-9){const arrived=g.nodes.get(node);t.plan.shift();if(arrived?.town!==null&&arrived?.town!==undefined){t.at=arrived.town;t.wait=s.towns[t.at].buildings?.includes('depot')?Math.min(.25,type.dwell*.5):type.dwell;unload(s,t);}
   if(t.plan.length)enter(s,t);else{t.edge=null;t.progress=0;t.from=t.to=t.at;t.target=null;}
  }
 }
}
