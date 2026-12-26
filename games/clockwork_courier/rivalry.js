import {invalidateNetwork} from './network.js';
import {terrainFactor} from './land.js';
import {townCapacity} from './progress.js';
import {roadPoint,lineLength,along,roadIntersections,roadCrossings,invalidateRoadways,cleanGates,crossingAdvance,MAX_ROADS,MAX_CROSSINGS} from './roadways.js';
export const COMPANY='Bramble Haulage';
const random=r=>{r.rng=(Math.imul(r.rng,1664525)+1013904223)>>>0;return r.rng/4294967296;};
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export const recovering=s=>!!s.weather.damage.length||s.weather.event?.stage==='active';
export function roadRoute(s,from,to){
  if(from===to)return {roads:[],length:0};const roads=s.rival?.roads||[],costs=new Map([[from,0]]),prev=new Map(),seen=new Set();
  while(true){let at=null,cost=Infinity;for(const [id,n]of costs)if(!seen.has(id)&&n<cost){at=id;cost=n;}if(at===null||at===to)break;seen.add(at);for(const road of roads){const next=road.a===at?road.b:road.b===at?road.a:null;if(next===null)continue;const value=cost+road.length/terrainFactor(road);if(value<(costs.get(next)??Infinity)){costs.set(next,value);prev.set(next,{at,road});}}}
  if(!costs.has(to))return null;const path=[];let at=to;while(at!==from){const step=prev.get(at);path.unshift(step.road);at=step.at;}return {roads:path,length:costs.get(to)};
}
export function rivalTown(s,id){return s.rival?.towns.find(t=>t.id===id);}
export function serviceOffer(s,id){
  const local=rivalTown(s,id),town=s.towns[id];if(!local)return null;
  const connected=s.tracks.some(e=>(e.a===id||e.b===id)&&!s.weather.damage.some(d=>d.edge===e.id)),backlog=town.parcels.length/townCapacity(town),late=town.parcels.filter(p=>p.age>(p.deadline??25)).length/Math.max(1,town.parcels.length);
  const target=connected?clamp(.48-local.quality*.33+backlog*.13+late*.1-(town.level-1)*.035,.05,.5):.5;
  return {share:local.share,target,reason:!connected?'Connect this station':late>.3?'Late parcels need faster service':backlog>.7?'Add capacity to clear the queue':local.quality<.65?'Prompt deliveries win customers back':town.level>=3?'Growing towns favour your railway':'Reliable deliveries are building loyalty'};
}
export function divertParcel(s,from,to){
  const r=s.rival,town=rivalTown(s,from);if(!r||r.diverted>=10000000||!town||recovering(s)||town.waiting.length>=12||!roadRoute(s,from,to))return false;
  if(random(r)>=town.share)return false;town.waiting.push({to});r.diverted=Math.min(10000000,r.diverted+1);return true;
}
export function railService(s,parcels,events){
  const r=s.rival;if(!r)return;
  for(const p of parcels){const onTime=p.age<=(p.deadline??25);for(const id of new Set([p.origin,p.to])){const town=rivalTown(s,id);if(town&&!recovering(s))town.quality=clamp(town.quality+(Number(onTime)-town.quality)*.12,0,1);}
    const pledge=r.pledge;if(pledge&&!pledge.reward&&onTime&&(p.origin===pledge.town||p.to===pledge.town)){pledge.progress=Math.min(8,pledge.progress+1);if(pledge.progress===8){pledge.reward=true;r.won=Math.min(MAX_ROADS,r.won+1);const town=rivalTown(s,pledge.town);if(town){town.quality=1;town.share=Math.max(.05,town.share-.1);}s.coins=Math.min(10000000,s.coins+45);s.rails=Math.min(250,s.rails+3);events.push({type:'rival_pledge',town:pledge.town});}}
  }
}
function surveyRoad(s,a,b){
  const start=roadPoint(s.towns[a]),end=roadPoint(s.towns[b]),dx=end.x-start.x,dy=end.y-start.y,d=Math.hypot(dx,dy)||1;
  let best=null;
  for(const offset of [55,-55,100,-100]){const points=[start,{x:clamp(start.x+dx*.32-dy/d*offset,20,4780),y:clamp(start.y+dy*.32+dx/d*offset,35,3265)},{x:clamp(start.x+dx*.68-dy/d*offset,20,4780),y:clamp(start.y+dy*.68+dx/d*offset,35,3265)},end],road={id:s.rival.roads.length+1,a,b,points,length:lineLength(points)},hits=s.tracks.filter(e=>e.structure==='surface').map(e=>roadIntersections(e,road));
    if(hits.some(h=>h.overlap))continue;const count=hits.reduce((n,h)=>n+h.hits.length,0);if(count+roadCrossings(s).length>MAX_CROSSINGS)continue;if(!best||count<best.count)best={road,count};
  }
  return best?.road;
}
export function planExpansion(s){
  const r=s.rival;if(!r||r.plan||r.roads.length>=MAX_ROADS)return false;
  const served=new Set(r.towns.map(t=>t.id)),candidates=[];
  for(const a of served)for(const town of s.towns)if(!served.has(town.id)){const distance=Math.hypot(s.towns[a].x-town.x,s.towns[a].y-town.y);if(distance<=1400)candidates.push({a,b:town.id,score:distance+town.level*40-town.parcels.length*3});}
  candidates.sort((a,b)=>a.score-b.score||a.b-b.b||a.a-b.a);
  for(const {a,b}of candidates){const road=surveyRoad(s,a,b);if(road){r.plan={...road,remaining:65};return true;}}
  r.nextAt=Math.min(7000,s.elapsed+65);return false;
}
export function stepRival(s,dt){
  const r=s.rival,events=[];if(!r)return events;
  r.gates=r.gates.map(g=>({...g,remaining:Math.max(0,g.remaining-dt)})).filter(g=>g.remaining>0);cleanGates(s);
  if(r.depot===null){if(s.elapsed<260||s.towns.length<6||s.delivered<20)return events;r.depot=1;r.towns.push({id:1,share:.15,quality:.65,waiting:[]});if(planExpansion(s))events.push({type:'rival_plan',town:r.plan.b,first:true});return events;}
  if(!recovering(s)){
    for(const t of r.towns){const offer=serviceOffer(s,t.id);t.share=clamp(t.share+clamp(offer.target-t.share,-dt*.0025,dt*.0015),.05,.5);}
    if(r.plan){r.plan.remaining=Math.max(0,r.plan.remaining-dt);if(r.plan.remaining===0){const {remaining,...road}=r.plan;
      // Railway work during the notice period may change the crossing geometry.
      const test={...s,rival:{...r,roads:[...r.roads,road]}};
      if(roadCrossings(test).length>MAX_CROSSINGS||s.tracks.some(e=>e.structure==='surface'&&roadIntersections(e,road).overlap)){r.plan=null;r.nextAt=Math.min(7000,s.elapsed+65);events.push({type:'rival_reroute',town:road.b});}
      else{r.roads.push(road);r.towns.push({id:road.b,share:.15,quality:.65,waiting:[]});r.trucks.push({id:road.id,at:road.a,road:null,from:road.a,to:road.a,progress:0,cargo:[],wait:0,queue:0});r.plan=null;r.nextAt=Math.min(7000,s.elapsed+65);if(!r.pledge||r.pledge.reward)r.pledge={town:road.b,progress:0,reward:false};invalidateRoadways(s);invalidateNetwork(s);events.push({type:'rival_road',town:road.b});}
    }}else if(s.elapsed>=r.nextAt&&planExpansion(s))events.push({type:'rival_plan',town:r.plan.b,first:false});
  }
  return events;
}
export function moveTrucks(s,dt){
  const r=s.rival;if(!r)return;
  for(const t of [...r.trucks].sort((a,b)=>b.queue-a.queue||a.id-b.id)){
    if(t.road===null){t.wait=Math.max(0,t.wait-dt);if(t.wait>0)continue;const town=rivalTown(s,t.at),delivered=t.cargo.filter(p=>p.to===t.at).length;r.delivered=Math.min(10000000,r.delivered+delivered);t.cargo=t.cargo.filter(p=>p.to!==t.at);while(t.cargo.length<3&&town.waiting.length)t.cargo.push(town.waiting.shift());
      let target=t.cargo[0]?.to;if(target===undefined){const waiting=r.towns.filter(x=>x.waiting.length&&x.id!==t.at).map(x=>({id:x.id,d:roadRoute(s,t.at,x.id)?.length??Infinity})).sort((a,b)=>a.d-b.d||a.id-b.id);target=waiting[0]?.id;}
      const road=target===undefined?r.roads.find(road=>road.a===t.at||road.b===t.at):roadRoute(s,t.at,target)?.roads[0];if(!road)continue;t.road=road.id;t.from=t.at;t.to=road.a===t.at?road.b:road.a;t.progress=t.from===road.a?0:1;t.queue=0;
    }
    const road=r.roads.find(r=>r.id===t.road),direction=t.from===road.a?1:-1,speed=50*terrainFactor(road);let advance=dt*speed;
    for(const other of r.trucks){if(other===t||other.road!==t.road||other.from!==t.from)continue;const gap=(other.progress-t.progress)*direction*road.length;if(gap>0||Math.abs(gap)<1e-6&&other.id<t.id)advance=Math.min(advance,Math.max(0,gap-52));}
    if(advance<dt*speed)t.queue=Math.min(99999,t.queue+dt);
    advance=crossingAdvance(s,t,'road',road,t.progress,direction,advance,speed,dt);const distance=Math.min(advance,(direction===1?1-t.progress:t.progress)*road.length);
    t.progress=clamp(t.progress+direction*distance/road.length,0,1);if(distance>1e-6)t.queue=0;
    if(direction===1?t.progress>=1-1e-9:t.progress<=1e-9){t.at=t.to;t.road=null;t.from=t.to=t.at;t.progress=0;t.wait=.8;}
  }
}
export function truckPosition(s,t){const road=s.rival.roads.find(r=>r.id===t.road);if(!road)return {...roadPoint(s.towns[t.at]),angle:0};const p=along(road,t.progress);if(t.from!==road.a)p.angle+=Math.PI;p.x-=Math.sin(p.angle)*4;p.y+=Math.cos(p.angle)*4;return p;}
