import {captainRepair} from './captains.js';
import {veterancy} from './combat-rewards.js';
import {guided} from './tutorial.js';
import {SYSTEMS,TECH,CREW,ANOMALIES} from './content.js';
import {clamp,has,efficiency,maxHull} from './ship.js';
import {newDeck,defaultBay,emptyCargo} from './progress.js';
export {newDeck,defaultBay};
export const freeDrones=s=>s.deck.drones.filter(d=>d.task==='idle'&&d.health>0);
export const interceptAssigned=(s,id)=>s.deck.drones.some(d=>d.task==='intercept'&&d.target===id&&d.phase!=='returning'&&d.health>0);
export const incomingThreats=s=>s.deck.projectiles.filter(p=>!interceptAssigned(s,p.id)).sort((a,b)=>a.remaining-b.remaining||a.id-b.id);
export const repairSupport=s=>.4+.6*freeDrones(s).length/4;
export const deployedDrones=s=>s.deck.drones.filter(d=>d.task!=='idle');
export const buildCost=id=>8+TECH[id].tier*4;
const rooms=Object.keys(SYSTEMS);
const freshId=s=>{do{s.deck.serial=s.deck.serial%1000000+1;}while([...s.deck.hazards,...s.deck.projectiles].some(v=>v.id===s.deck.serial));return s.deck.serial;};
const resetDrone=d=>Object.assign(d,{task:'idle',phase:'outbound',target:0,room:'workshop',progress:0,cargo:emptyCargo()});
const returnDrone=d=>{d.phase='returning';d.progress=0;};
export function openSite(s){
 if(s.travel||s.job||['haven','shipyard','gate','hostile'].includes(s.nodes[s.location].type))return null;
 if(s.deck.site?.node===s.location)return s.deck.site;
 const mask=s.deck.salvaged[s.location]|(s.nodes[s.location].resolved?1:0);
 s.deck.site={node:s.location,heat:0,alerted:false,objects:['core','supplies','relic'].map((kind,id)=>({id,kind,state:mask&(1<<id)?'recovered':'available',progress:mask&(1<<id)?1:0}))};return s.deck.site;
}
export function addHazard(s,kind,room,emit=()=>{}){
 if(!['fire','breach','boarding','growth'].includes(kind)||!Object.hasOwn(SYSTEMS,room))return false;
 const old=s.deck.hazards.find(h=>h.room===room&&h.kind===kind);if(old){old.level=Math.min(100,old.level+15);return old;}
 if(s.deck.hazards.length>=6)return false;
 const h={id:freshId(s),kind,room,level:30,work:0,age:0,spread:0};s.deck.hazards.push(h);emit('hazard',{kind,room});emit('checkpoint');return h;
}
export function queueProjectile(s,amount,kind='missile',emit=()=>{}){
 if(!s.encounter||s.deck.projectiles.length>=8)return false;
 const total=guided(s)?8:kind==='pod'?6:kind==='beam'?2.6:4.5;
 const room=['weapons','engines','reactor','support'][s.deck.serial%4];
 const p={id:freshId(s),kind,remaining:total,total,amount:Math.min(1000,amount),room,faction:s.encounter.kind};s.deck.projectiles.push(p);emit('incoming',{kind});return p;
}
export function constructReason(s,id,room=defaultBay(id)){
 if(!TECH[id]||!s.deck.blueprints.includes(id))return 'Research this blueprint first';
 if(s.deck.build)return 'Construction already underway';
 if(room!==defaultBay(id))return 'Use the '+SYSTEMS[defaultBay(id)].name+' hardpoint';
 if(s.alloy<buildCost(id))return 'Need '+buildCost(id)+' alloy';
 if(s.deck.sealed[room])return 'Open this bulkhead first';return '';
}
export function droneReason(s,task,target){
 if(!freeDrones(s).length)return 'Recall a drone or rebuild a damaged one';
 if(task==='salvage'){
  if(s.travel||s.job||s.incident)return 'Wait until the ship is clear';
  const site=s.deck.site,o=site?.objects[target];if(!o||o.state!=='available')return 'That object is already assigned or recovered';
  if(efficiency(s,'sensors')<=0)return 'Restore sensors to guide the drone';
 }
 if(task==='intercept'){
  if(!s.deck.projectiles.some(p=>p.id===target))return 'No incoming target';
  if(interceptAssigned(s,target))return 'An interceptor is already on its way';
 }
 if(!['salvage','repair','intercept'].includes(task))return 'Unknown drone order';return '';
}
function launchDrone(s,task,target,room='workshop',id){
 const d=id===undefined?freeDrones(s)[0]:s.deck.drones.find(d=>d.id===id&&d.task==='idle'&&d.health>0);if(!d)return false;
 Object.assign(d,{task,target,room,phase:'outbound',progress:0,cargo:emptyCargo()});return true;
}
export function operationCommand(s,action,value,api,emit){
 if(!['dispatch','drone','intercept','recall','seal','redirect','construct','rebuild','site'].includes(action))return null;
 if(action==='site'){return !!openSite(s);}
 if(action==='intercept'){
  // A single order covers the current volley, nearest impact first. Existing
  // repair, salvage and construction assignments remain the captain's choice.
  let sent=0;
  for(const p of incomingThreats(s)){if(!launchDrone(s,'intercept',p.id))break;sent++;}
  if(!sent)return false;
  emit('drone-order',{task:'intercept'});return true;
 }
 if(action==='dispatch'){
  const room=value?.room;if(!Object.hasOwn(SYSTEMS,room)||s.deck.sealed[room])return false;
  if(!s.deck.hazards.some(h=>h.room===room)&&s.systems[room].health>=100)return false;
  const member=value.crew===undefined?s.crew.find(c=>[1,6].includes(c.id)&&!s.deck.orders.some(o=>o.crew===c.id))||s.crew.find(c=>!s.deck.orders.some(o=>o.crew===c.id)):s.crew[value.crew];if(!member)return false;
  const old=s.deck.orders.find(o=>o.crew===member.id),home=old?.home??member.room;s.deck.orders=s.deck.orders.filter(o=>o.crew!==member.id);s.deck.orders.push({crew:member.id,room,home,travel:member.room===room?1:0});member.room=room;
  api.note(s,CREW[member.id][0]+' responding to '+SYSTEMS[room].name+'.');emit('crew-order',{room});return true;
 }
 if(action==='drone'){
  const task=value?.task,target=value?.target;
  if(task==='repair'){
   const room=value.room;if(!Object.hasOwn(SYSTEMS,room)||s.deck.sealed[room]||!s.deck.hazards.some(h=>h.room===room)&&s.systems[room].health>=100)return false;
   if(!launchDrone(s,task,0,room,value.id))return false;
  }else{if(droneReason(s,task,target))return false;if(!launchDrone(s,task,target,'workshop',value.id))return false;if(task==='salvage')s.deck.site.objects[target].state='working';}
  emit('drone-order',{task});return true;
 }
 if(action==='recall'){
  const drones=value===undefined||value==='all'?deployedDrones(s):s.deck.drones.filter(d=>d.id===value&&d.task!=='idle');if(!drones.length)return false;
  for(const d of drones){if(d.phase==='returning')continue;if(d.task==='salvage'){const o=s.deck.site?.objects[d.target];if(o&&o.state==='working')o.state='available';}returnDrone(d);}emit('recall');return true;
 }
 if(action==='seal'){
  if(!Object.hasOwn(SYSTEMS,value))return false;s.deck.sealed[value]=!s.deck.sealed[value];
  if(s.deck.sealed[value]){for(const o of s.deck.orders.filter(o=>o.room===value))s.crew[o.crew].room=o.home;s.deck.orders=s.deck.orders.filter(o=>o.room!==value);for(const d of s.deck.drones.filter(d=>d.room===value&&d.task==='repair'))returnDrone(d);}
  emit('bulkhead',{room:value});return true;
 }
 if(action==='redirect'){
  const [from,to]=value||[];if(from===to||!Object.hasOwn(SYSTEMS,from)||!Object.hasOwn(SYSTEMS,to)||from==='reactor'||to==='reactor'||s.systems[from].power<=0||s.systems[to].power>=4)return false;
  s.systems[from].power--;s.systems[to].power++;emit('power-order');return true;
 }
 if(action==='construct'){
  const id=value?.id,room=value?.room;if(constructReason(s,id,room))return false;s.alloy-=buildCost(id);s.deck.build={id,room,progress:0};emit('construction',{action:'start',id});return true;
 }
 if(action==='rebuild'){
  const d=s.deck.drones[value];if(!d||d.health>0||s.alloy<10)return false;s.alloy-=10;resetDrone(d);d.health=100;emit('drone-order',{task:'rebuild'});return true;
 }
 return false;
}
function finishDrone(s,d,api,emit){
 if(d.task==='salvage'){
  const cargo=d.cargo,o=s.deck.site?.objects[d.target];
  if(cargo.survey||cargo.relic||cargo.alloy||cargo.data){
   if(o)o.state='recovered';s.deck.salvaged[s.location]|=1<<d.target;
   s.alloy=Math.min(99999,s.alloy+cargo.alloy);s.data=Math.min(99999,s.data+cargo.data);s.fuel=Math.min(150,s.fuel+cargo.fuel);api.award(s,cargo.merit);
   if(cargo.survey)api.completeJob(s,emit);if(cargo.relic)api.findTreasure(s,emit);
   emit('cargo',{kind:o?.kind||'supplies'});emit('checkpoint');
  }
 }
 resetDrone(d);
}
function repairRoom(s,room,amount){
 const hazards=s.deck.hazards.filter(h=>h.room===room);if(hazards.length){for(const h of hazards)h.work=Math.min(100,h.work+amount/hazards.length);}
 else s.systems[room].health=Math.min(100,s.systems[room].health+amount*.8);
}
function tickHazards(s,dt,api,emit){
 const gentle=guided(s)?0:s.mode==='explorer'?.55:1;
 for(const h of [...s.deck.hazards]){
  h.age=Math.min(600,h.age+dt);h.spread=Math.min(30,h.spread+dt);const closed=s.deck.sealed[h.room];
  h.level=clamp(h.level+dt*(closed?-1.2:.65)*gentle,1,100);
  if(h.kind==='breach'){if(!closed)s.oxygen=Math.max(0,s.oxygen-dt*(.65+h.level/60)*gentle);s.systems[h.room].health=Math.max(0,s.systems[h.room].health-dt*.13*gentle);}
  else if(h.kind==='boarding'){if(!closed){s.alloy=Math.max(0,s.alloy-dt*.22*gentle);s.systems[h.room].health=Math.max(0,s.systems[h.room].health-dt*.7*gentle);}}
  else{if(!closed){s.systems[h.room].health=Math.max(0,s.systems[h.room].health-dt*(.25+h.level/100)*gentle);s.hull=Math.max(0,s.hull-dt*.13*gentle);}else h.work=Math.min(100,h.work+dt*(has(s,'bulkheads')?6:3));}
  if(!guided(s)&&!closed&&h.level>=44&&h.spread>=24&&['fire','growth'].includes(h.kind)){
   h.spread=0;const next=rooms[(rooms.indexOf(h.room)+1)%rooms.length];if(!s.deck.sealed[next]&&!s.deck.hazards.some(x=>x.room===next))addHazard(s,h.kind,next,emit);
  }
  if(h.work>=100){s.deck.hazards=s.deck.hazards.filter(x=>x.id!==h.id);s.systems[h.room].health=Math.min(100,s.systems[h.room].health+10);api.note(s,SYSTEMS[h.room].name+' secured.','discovery');emit('hazard-cleared',{room:h.room});emit('checkpoint');}
 }
}
function tickCrew(s,dt){
 for(const o of [...s.deck.orders]){
  o.travel=Math.min(1,o.travel+dt/2.2);if(o.travel<1)continue;
  if(s.deck.sealed[o.room])continue;
  const rate=veterancy(s).repair*captainRepair(s)*([1,6].includes(o.crew)?13:8)*(.5+.5*efficiency(s,'workshop'));
  repairRoom(s,o.room,dt*rate);
  if(!s.deck.hazards.some(h=>h.room===o.room)&&s.systems[o.room].health>=99.99){s.crew[o.crew].room=o.home;s.deck.orders=s.deck.orders.filter(v=>v!==o);}
 }
}
function tickDrones(s,dt,api,emit){
 if(!s.encounter?.fleeing&&s.deck.build&&!s.deck.drones.some(d=>d.task==='build')&&freeDrones(s).length)launchDrone(s,'build',0,s.deck.build.room);
 for(const d of s.deck.drones){
  if(d.task==='idle')continue;
  if(d.phase==='returning'){d.progress=Math.min(1,d.progress+dt/2);if(d.progress>=1)finishDrone(s,d,api,emit);continue;}
  if(d.task==='salvage'&&s.encounter?.phase==='combat'){d.health=Math.max(0,d.health-dt*(s.mode==='explorer'?3.5:6));if(d.health===0){const o=s.deck.site?.objects[d.target];if(o){o.state=o.kind==='core'?'available':'lost';if(o.kind==='core')o.progress=.5;else s.deck.salvaged[s.location]|=1<<d.target;}resetDrone(d);emit('drone-lost');emit('checkpoint');continue;}}
  if(d.phase==='outbound'){d.progress=Math.min(1,d.progress+dt/(d.task==='intercept'?1.2:2.4));if(d.progress>=1){d.phase='working';d.progress=0;}continue;}
  if(d.task==='repair'){
   if(s.deck.sealed[d.room]){returnDrone(d);continue;}repairRoom(s,d.room,dt*10*veterancy(s).repair*captainRepair(s)*efficiency(s,'workshop')*(has(s,'drones')?1.6:1));
   if(!s.deck.hazards.some(h=>h.room===d.room)&&s.systems[d.room].health>=99.99)returnDrone(d);
  }else if(d.task==='intercept'){
   const p=s.deck.projectiles.find(p=>p.id===d.target);if(p){s.deck.projectiles=s.deck.projectiles.filter(v=>v!==p);d.health=Math.max(0,d.health-8);emit('intercept',{id:p.id});api.award(s,12);emit('checkpoint');}returnDrone(d);
  }else if(d.task==='build'){
   const b=s.deck.build;if(!b){returnDrone(d);continue;}if(s.deck.sealed[b.room])continue;
   b.progress=Math.min(1,b.progress+dt*(s.captain?.id==='kade'?1.25:1)*efficiency(s,'workshop')*(has(s,'drones')?1.4:1)/(6+TECH[b.id].tier*2));
   if(b.progress>=1){const id=b.id,room=b.room;s.deck.build=null;s.deck.blueprints=s.deck.blueprints.filter(v=>v!==id);s.deck.installed.push({id,room});api.installTech(s,id,emit);returnDrone(d);}
  }else if(d.task==='salvage'){
   const o=s.deck.site?.objects[d.target];if(!o||o.state!=='working'){returnDrone(d);continue;}
   const output=efficiency(s,o.kind==='supplies'?'workshop':'sensors');
   o.progress=Math.min(1,o.progress+dt*output*(has(s,'probes')?1.5:1)/(o.kind==='relic'?16:o.kind==='core'?10:7));
   if(o.progress>=1){o.state='returning';d.cargo=o.kind==='core'?{...emptyCargo(),survey:true}:o.kind==='supplies'?{...emptyCargo(),alloy:24,data:8,fuel:6,merit:45}:{...emptyCargo(),relic:true,merit:65};returnDrone(d);}
  }
 }
}
function tickSite(s,dt,api,emit){
 if(guided(s))return;
 const site=s.deck.site;if(!site)return;const away=s.deck.drones.filter(d=>d.task==='salvage'&&d.phase!=='returning').length;
 site.heat=clamp(site.heat+dt*(away?1+away:-.6)*(has(s,'cloak')?.65:1),0,100);
 if(site.heat>=50&&!site.alerted&&!s.encounter&&!s.incident&&!s.director.crisis){site.alerted=true;api.contact(s,s.nodes[s.location].enemy,emit,'intercept');api.note(s,'Salvage transmissions attracted a patrol. Recall the drones or protect them.','combat');emit('checkpoint');}
}
export function tickOperations(s,dt,api,emit){
 if(!s.deck)return;
 if(!s.deck.site)openSite(s);
 if(s.encounter?.phase==='decision'&&!guided(s)){s.deck.contact=Math.max(0,s.deck.contact-dt);if(s.deck.contact===0){s.encounter.phase='combat';s.encounter.fleeing=s.avoid;emit('combat');}}
 tickCrew(s,dt);tickDrones(s,dt,api,emit);tickHazards(s,dt,api,emit);tickSite(s,dt,api,emit);
 for(const p of [...s.deck.projectiles]){p.remaining=Math.max(0,p.remaining-dt);if(p.remaining>0)continue;s.deck.projectiles=s.deck.projectiles.filter(v=>v!==p);
  api.damage(s,p.amount,p.faction==='wraith',emit);
  if(guided(s))continue;
  if(p.kind==='pod')addHazard(s,'boarding',p.room,emit);else if(s.shield<5&&p.amount>10)addHazard(s,p.kind==='beam'?'fire':'breach',p.room,emit);
 }
}
export function worldEvent(s,kind,api,emit){
 const physical={reactor:['fire','reactor'],boarding:['boarding','workshop'],bloom:['growth','support']};
 if(!physical[kind])return false;
 addHazard(s,...physical[kind],emit);s.director.last=kind;s.director.count=Math.min(100000,s.director.count+1);s.director.clock=18;
 api.note(s,SYSTEMS[physical[kind][1]].name+' emergency. Dispatch a team or isolate the room.','warning');return true;
}
