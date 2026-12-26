import {CAPTAINS,captainOf,captainActive,captainRepair} from './captains.js';
import {veterancy,encounterLoot} from './combat-rewards.js';
import {guided,tutorialReason,advanceTutorial} from './tutorial.js';
import { newDeck, defaultBay, freeDrones, deployedDrones, repairSupport, openSite, addHazard, queueProjectile, operationCommand, tickOperations, worldEvent } from './operations.js';
export { freeDrones, deployedDrones, addHazard, queueProjectile, constructReason, droneReason, defaultBay, buildCost } from './operations.js';
import { environmentFor, fieldState, gravityFactor } from './cosmos.js';
import { SYSTEMS, TECHS, TECH, BRANCHES, ENEMIES, ANOMALIES, OBJECTIVES, CREW, EVENTS, TREASURES, TREASURE, ABILITIES, SHIP_FORMS } from './content.js';
import { clamp, has, equipped, shipForm, crewAt, capacity, available, load, maxHull, maxShield, efficiency, travelSpeed } from './ship.js';
export { clamp, has, equipped, shipForm, crewAt, capacity, available, load, maxHull, maxShield, efficiency, travelSpeed } from './ship.js';
export function random(s) { s.rng = (Math.imul(s.rng, 1664525) + 1013904223) >>> 0; return s.rng / 4294967296; }
export const newOps = () => ({cooldowns:{boost:0,brace:0,patch:0,pulse:0},boost:0,brace:0,combo:0,bestCombo:0,rescued:false});
export function makeSector(s) {
  const suffix = ['Hearth','Eidolon','Cinder','Orison','Vesper','Meridian','Lyra','Umbra','Solace','Iris','Nacre','Echo','Terminus','Aster','Opal','Celestine','Pilgrim','Halcyon','Lucent','Morrow','Aurora'];
  const nodes = [{ id: 0, x: 50, y: 230, col: 0, type: 'haven', name: 'Wayfarer Anchorage', visited: true, resolved: false, known: true, searched:false, event: 0, enemy: 'raider' }];
  for (let i = 1; i <= 20; i++) {
    const col = Math.ceil(i / 4), row = (i - 1) % 4;
    let type = ['salvage','resource','anomaly','hostile','ruins','comet','vault','observatory','garden'][Math.floor(random(s)*9)];
    if (i === 1) type = 'resource'; if (i === 2) type = 'anomaly'; if (i === 3) type = 'salvage'; if (i === 6) type = 'haven'; if (i === 8) type = 'hostile'; if (i === 10) type = 'signal'; if (i === 11) type = 'anomaly';
    const kinds = ['raider','swarm','leech','wraith','sentinel','titan'];
    if(i===4)type='ruins';if(i===5)type='comet';if(i===9)type='vault';if(i===13)type='observatory';if(i===16)type='shipyard';if(i===18)type='garden';
    nodes.push({ id:i, x:55+col*125, y:65+row*110+(random(s)-.5)*18, col, type, name:suffix[i]+' '+s.sector+'-'+String.fromCharCode(65+row), visited:false, resolved:false, known:col===1, searched:false, event:(s.sector-1+i)%ANOMALIES.length, enemy:kinds[Math.floor(random(s)*Math.min(6,s.sector+1))] });
  }
  nodes[2].event = (s.sector-1)%ANOMALIES.length; nodes.push({ id:21, x:805, y:230, col:6, type:'gate', name:'The Far Crossing', visited:false, resolved:false, known:has(s,'cartography'), searched:false, event:0, enemy:'sentinel' });
  s.nodes = nodes; s.location = 0; s.travel = null; s.job = null;
  s.ops.rescued=false;if(s.deck){s.deck.site=null;s.deck.salvaged=Array(nodes.length).fill(0);s.deck.projectiles=[];}reveal(s);
}
export function adjacent(s,a,b) { const x=s.nodes[a],y=s.nodes[b]; return !!x&&!!y&&a!==b&&(has(s,'wormhole')||Math.abs(x.col-y.col)<=1&&Math.hypot(x.x-y.x,x.y-y.y)<275); }
export function reveal(s) { for(const n of s.nodes) if(has(s,'cartography')||adjacent(s,s.location,n.id)||n.id===s.location) n.known=true; }
export function newRun(seed=1, mode='expedition', {tutorial=false,captain=null}={}) {
  const s = { seed:seed>>>0||1, rng:seed>>>0||1, mode, captain:typeof captain==='string'&&Object.hasOwn(CAPTAINS,captain)?{id:captain,cooldown:0,active:0}:null, tutorial:tutorial?{step:0}:null, status:'playing', time:0, sector:1, location:0, nodes:[], travel:null, job:null, encounter:null, incident:null, research:null, tech:[], relics:[], equipped:[], ops:newOps(), deck:newDeck(), discoveries:[], fragments:0, hull:180, shield:65, oxygen:100, fuel:65, alloy:100, data:40, missiles:4, score:0, visited:1, victories:0, objectives:[], priority:'reactor', hullRepair:false, stance:'balanced', target:'weapons', avoid:false, retreat:true, systems:Object.fromEntries(Object.keys(SYSTEMS).map(id=>[id,{health:100,power:id==='reactor'?0:['support','workshop'].includes(id)?1:2}])), crew:CREW.slice(0,6).map((c,i)=>({id:i,room:c[2]})), log:[], cooldowns:{missile:0,distill:0,overcharge:0}, overcharge:0, damageTimer:0, hazardClock:20, fired:0, hit:0, ending:false, director:{clock:8,last:'',count:0,crisis:null} };
  if(s.captain){const c=captainOf(s);s.tech.push(c.tech);s.deck.installed.push({id:c.tech,room:defaultBay(c.tech)});if(c.id==='voss'){s.hull+=35;s.missiles=8;}if(c.id==='vale')s.fuel+=20;if(c.id==='kade')s.alloy+=40;}
  makeSector(s);if(tutorial)s.nodes[3].name='Wayfarer training wreck'; note(s,'Command transferred. Your crew is ready, Captain.','info'); note(s,'Mission: follow the lost signal. Start with nearby wreckage and the anomaly.','discovery'); return s;
}
export function note(s,text,tone='info') { s.log.unshift({time:Math.floor(s.time),text,tone}); s.log.length=Math.min(40,s.log.length); }
export function researchStatus(s,id) {
  if(tutorialReason(s,'research',id))return tutorialReason(s,'research',id);
  const t=TECH[id]; if(!t)return 'Unknown project'; if(has(s,id))return 'Installed';if(s.deck.blueprints.includes(id))return 'Blueprint ready to build';
  const branch=BRANCHES.find(b=>b.id===t.branch);
  if(branch.hidden&&!s.discoveries.includes(branch.hidden))return 'Discover an alien artifact';
  if(t.parent&&!has(s,t.parent))return 'Requires '+TECH[t.parent].name;
  if(t.requires.some(p=>!has(s,p)))return 'Requires '+t.requires.filter(p=>!has(s,p)).map(p=>TECH[p].name).join(', ');
  if(s.research)return 'Research in progress'; if(s.data<t.cost)return 'Need '+Math.ceil(t.cost-s.data)+' more data'; return '';
}
export const jumpCost = (s,id) => Math.max(3, Math.ceil(Math.hypot(s.nodes[id].x-s.nodes[s.location].x,s.nodes[id].y-s.nodes[s.location].y)/45) - (has(s,'warp')?2:0) - (equipped(s,'starcompass')?1:0) - (s.captain?.id==='vale'?1:0));
export function courseReason(s,id) {
  if(tutorialReason(s,'course',id))return tutorialReason(s,'course',id);
  const n=s.nodes[id]; if(!n||!n.known)return 'Uncharted system'; if(s.status!=='playing')return 'Expedition ended'; if(s.travel)return 'Already in transit'; if(deployedDrones(s).length)return 'Recall your drones before departure'; if(s.encounter||s.incident||s.job||s.director.crisis)return 'Resolve the current operation first'; if(id===s.location)return 'You are here'; if(!adjacent(s,s.location,id))return 'Outside jump range'; if(s.avoid&&n.type==='hostile'&&!n.resolved)return 'Hostiles excluded by standing orders'; if(s.fuel<jumpCost(s,id))return 'Insufficient fuel — distill fuel in Engineering'; return '';
}
export function findTreasure(s,emit=()=>{}) {
  const unknown=TREASURES.filter(t=>!s.relics.includes(t.id));
  const data=Math.round((unknown.length?30:60)*(has(s,'xenobank')?1.4:1));s.data=Math.min(99999,s.data+data);
  if(!unknown.length){s.alloy=Math.min(99999,s.alloy+45);note(s,'Duplicate relic exchanged: +45 alloy, +'+data+' data.','discovery');emit('treasure',{text:'Archive complete · +45 alloy, +'+data+' data'});return;}
  const t=unknown[Math.floor(random(s)*unknown.length)];s.relics.push(t.id);if(s.equipped.length<3)s.equipped.push(t.id);
  award(s,180);note(s,'Treasure recovered: '+t.name+'. '+t.description,'discovery');emit('treasure',{text:t.name+' recovered',id:t.id});
}
function discover(s,key,emit){if(s.discoveries.includes(key))return false;s.discoveries.push(key);emit('discovery',{branch:key});return true;}
export function abilityReason(s,id) {
  if(tutorialReason(s,'ability',id))return tutorialReason(s,'ability',id);
  if(!Object.hasOwn(ABILITIES,id))return 'Unknown ability';if(s.ops.cooldowns[id]>0)return Math.ceil(s.ops.cooldowns[id])+'s';
  if(s.incident)return 'Resolve the discovery first';
  if(['boost','brace'].includes(id)&&s.fuel<3)return 'Need 3 fuel';
  if(id==='boost'&&!s.travel&&!s.encounter)return 'Plot a course first';
  if(id==='boost'&&efficiency(s,'engines')<=0)return 'Repair and power engines';
  if(id==='brace'&&efficiency(s,'shields')<=0)return 'Repair and power shields';
  if(id==='patch'&&s.alloy<8&&(s.hullRepair||s.systems[s.priority].health>12))return 'Need 8 alloy';
  if(id==='patch'&&(s.hullRepair?s.hull>=maxHull(s):s.systems[s.priority].health>=100))return 'Select a damaged system';
  if(id==='pulse'&&(s.travel||s.encounter||s.job||s.director.crisis))return 'Wait until the ship is clear';
  if(id==='pulse'&&s.nodes[s.location].searched)return 'Destination searched';
  if(id==='pulse'&&['haven','shipyard','gate'].includes(s.nodes[s.location].type))return 'Explore an unsearched destination';
  if(id==='pulse'&&efficiency(s,'sensors')<=0)return 'Repair and power sensors';
  if(id==='pulse'&&s.data<8)return 'Need 8 data';return '';
}
function ability(s,id,emit){
  if(abilityReason(s,id))return false;
  s.ops.cooldowns[id]=id==='patch'&&has(s,'drydock')?9:ABILITIES[id].cooldown;
  if(id==='boost'){s.fuel-=3;s.ops.boost=6;}
  if(id==='brace'){s.fuel-=3;s.shield=Math.min(maxShield(s),s.shield+30);s.ops.brace=4;}
  if(id==='patch'){if(s.alloy<8){s.systems[s.priority].health=13;note(s,'Emergency restart: '+SYSTEMS[s.priority].name+' at 13%. Full repairs need alloy.','warning');}else{s.alloy-=8;if(s.hullRepair)s.hull=Math.min(maxHull(s),s.hull+25);else s.systems[s.priority].health=Math.min(100,s.systems[s.priority].health+25);}}
  if(id==='pulse'){
    s.data-=8;s.nodes[s.location].searched=true;reveal(s);
    if(random(s)<(has(s,'probes')?.7:.35))findTreasure(s,emit);
    else{s.alloy=Math.min(99999,s.alloy+18);s.fuel=Math.min(150,s.fuel+6);note(s,'Deep scan recovered a hidden supply pod: +18 alloy, +6 fuel.','discovery');emit('treasure',{text:'Hidden supplies · +18 alloy, +6 fuel'});}
  }
  emit('ability',{id});note(s,ABILITIES[id].name+' deployed.');return true;
}
export function captainReason(s){
  const c=captainOf(s);if(!c)return 'Choose a captain for your next expedition';
  if(guided(s))return 'Complete or skip the guided start';
  if(s.status!=='playing')return 'Expedition ended';
  if(s.incident||s.encounter?.phase==='decision')return 'Resolve the current choice first';
  if(s.captain.cooldown>0)return Math.ceil(s.captain.cooldown)+'s';
  if(c.id==='voss'&&(!s.encounter||s.encounter.phase!=='combat'||s.encounter.fleeing))return 'Engage an enemy first';
  if(c.id==='voss'&&efficiency(s,'weapons')<=0)return 'Repair and power weapons';
  if(c.id==='vale'&&!s.travel&&!s.encounter)return 'Plot a course or meet an enemy';
  if(c.id==='vale'&&efficiency(s,'engines')<=0)return 'Repair and power engines';
  if(c.id==='kade'&&s.hull>=maxHull(s)&&Object.values(s.systems).every(v=>v.health>=100)&&s.deck.drones.every(d=>d.health===0||d.health>=100)&&!s.deck.hazards.length)return 'Ship and drones are undamaged';
  return '';
}
function captainPower(s,emit){
  if(captainReason(s))return false;
  const c=captainOf(s);s.captain.cooldown=c.cooldown;s.captain.active=8;
  if(c.id==='voss'){const e=s.encounter,absorb=Math.min(e.shield,42);e.shield-=absorb;e.hp-=42-absorb;s.fired=1;}
  if(c.id==='kade'){s.hull=Math.min(maxHull(s),s.hull+30);for(const v of Object.values(s.systems))v.health=Math.min(100,v.health+20);for(const d of s.deck.drones)if(d.health>0)d.health=Math.min(100,d.health+30);}
  note(s,c.name+': '+c.power+' active.','discovery');emit('captain-power',{id:c.id});
  if(s.encounter?.hp<=0)victory(s,emit);
  return true;
}
export function command(s,action,value,emit=()=>{}) {
  if(!s||s.status!=='playing')return false;
  if(action==='tutorial'){if(!s.tutorial||!['skip','finish'].includes(value)||value==='finish'&&s.tutorial.step<8)return false;s.tutorial=null;s.director.clock=30;emit('tutorial-step',{step:null});emit('checkpoint');return true;}
  if(tutorialReason(s,action,value))return false;
  let result=true;
  const handled=operationCommand(s,action,value,operationsAPI,emit);if(handled!==null){if(handled){advanceTutorial(s,emit,tutorialAPI,action,value);objectives(s,emit);emit('checkpoint');}return handled;}
  if(s.director.crisis&&['course','investigate','gate','trade','distill'].includes(action))return false;
  if(action==='respond'){if(!respond(s,value,emit))return false;objectives(s,emit);emit('checkpoint');return true;}
  if(action==='captain'){if(!captainPower(s,emit))return false;objectives(s,emit);emit('checkpoint');return true;}
  if(action==='ability'){if(!ability(s,value,emit))return false;}
  else if(action==='equip') {if(!s.relics.includes(value))return false;if(equipped(s,value))s.equipped=s.equipped.filter(id=>id!==value);else{if(s.equipped.length>=3)return false;s.equipped.push(value);}s.shield=Math.min(s.shield,maxShield(s));emit('equipment');}
  else if(action==='power') { const [id,delta]=value||[]; if(!Object.hasOwn(SYSTEMS,id)||id==='reactor'||![1,-1].includes(delta))return false; const v=s.systems[id]; if(v.power+delta<0||v.power+delta>4||delta>0&&load(s)>=available(s))return false; v.power+=delta; }
  else if(action==='crew') { const [id,room]=value||[],c=s.crew.find(c=>c.id===id); if(!c||!Object.hasOwn(SYSTEMS,room))return false; s.deck.orders=s.deck.orders.filter(o=>o.crew!==id);c.room=room; }
  else if(action==='priority') { if(!Object.hasOwn(SYSTEMS,value))return false; s.priority=value;s.hullRepair=false; }
  else if(action==='repair') s.hullRepair=!s.hullRepair;
  else if(action==='stance') { if(!['balanced','aggressive','evasive'].includes(value))return false; s.stance=value; }
  else if(action==='target') { if(!['weapons','shields','engines'].includes(value))return false; s.target=value; }
  else if(action==='avoid'||action==='retreat') s[action]=!s[action];
  else if(action==='research') { if(researchStatus(s,value))return false; s.data-=TECH[value].cost; s.research={id:value,progress:0}; note(s,'Research started: '+TECH[value].name+'.'); emit('research',{action:'start'}); }
  else if(action==='course') {
    if(courseReason(s,value))return false; const cost=jumpCost(s,value); s.fuel-=cost;s.deck.site=null; s.travel={from:s.location,to:value,progress:0,duration:9+cost*1.2}; note(s,'Course plotted for '+s.nodes[value].name+'.'); emit('travel');
  }
  else if(action==='distill') { if(s.cooldowns.distill>0||s.encounter||s.travel)return false; s.cooldowns.distill=35; s.fuel=Math.min(150,s.fuel+14); note(s,'Emergency collectors recovered 14 fuel.'); emit('salvage'); }
  else if(action==='missile') { if(!s.encounter||s.encounter.phase!=='combat'||!has(s,'missiles')||s.missiles<1||s.cooldowns.missile>0)return false; s.missiles--;s.cooldowns.missile=7;s.encounter.hp-=38;s.fired=1;note(s,'Missile impact. Enemy hull −38.','combat');emit('missile');if(s.encounter.hp<=0)victory(s,emit); }
  else if(action==='overcharge') { if(!s.encounter||s.encounter.phase!=='combat'||s.cooldowns.overcharge>0)return false; s.cooldowns.overcharge=40;s.overcharge=9;s.systems.reactor.health=Math.max(0,s.systems.reactor.health-12);note(s,'Reactor overcharged: batteries and shields boosted for 9 seconds.','warning');emit('charge'); }
  else if(action==='encounter') {
    const e=s.encounter;if(!e||!['fight','flee','parley'].includes(value))return false;
    if(value==='parley') { if(!has(s,'diplomacy')||s.data<25||e.kind==='titan')return false; s.data-=25; if(e.origin==='node')s.nodes[s.location].resolved=true;s.deck.projectiles=[];s.encounter=null;s.director.crisis=null;s.director.clock=22;note(s,'Shared star charts secured a peaceful passage.','discovery');award(s,90);emit('encounter',{outcome:'peace'}); }
    else { e.phase='combat';e.fleeing=value==='flee';if(e.fleeing)operationCommand(s,'recall','all',operationsAPI,emit);note(s,value==='flee'?'Engines charging emergency jump.':'Combat authorized. Batteries engaging.','combat');emit('combat'); }
  }
  else if(action==='investigate') {
    if(s.travel||s.encounter||s.incident||s.job||s.nodes[s.location].resolved)return false;
    if(!openSite(s)||!operationCommand(s,'drone',{task:'salvage',target:0},operationsAPI,emit))return false;
    note(s,'Survey drone launched. Watch its cargo and the patrol signal.');emit('scan');
  }
  else if(action==='choice') {
    if(!s.incident||!['safe','risk','leave'].includes(value))return false;
    const a=ANOMALIES[s.incident.index];s.incident=null;s.nodes[s.location].resolved=true;
    if(value!=='leave') {
      const success=value==='safe'||random(s)<Math.min(.95,.64+efficiency(s,'sensors')*.1+(has(s,'analysis')?.1:0));
      s.data=Math.min(99999,s.data+(value==='risk'?95:45));s.alloy=Math.min(99999,s.alloy+(value==='risk'?40:12));
      if(!s.discoveries.includes(a.discovery)) { s.discoveries.push(a.discovery);s.data=Math.min(99999,s.data+(has(s,'memory')?25:0));note(s,a.reward,'discovery');emit('discovery',{branch:a.discovery}); }
      else note(s,'Artifact catalogued. New data recovered.','discovery');
      if(!success){damage(s,22,true,emit);note(s,'Expedition struck a spatial shear. Hull and systems damaged.','warning');}
      surveyEnvironment(s);if(value==='risk'&&success)findTreasure(s,emit);award(s,value==='risk'?220:130); emit('anomaly');
    } else note(s,'Anomaly marked for a future expedition.');
  }
  else if(action==='trade') {
    if(!['haven','shipyard'].includes(s.nodes[s.location].type)||s.travel||s.encounter||s.job||s.incident)return false;
    const prices={fuel:20,hull:30,missiles:25,data:35,alloy:40}; if(!Object.hasOwn(prices,value))return false;
    const price=Math.ceil(prices[value]*(has(s,'diplomacy')?.7:1)*(equipped(s,'coin')?.8:1));
    if(value==='alloy') {if(s.data<price)return false;s.data-=price;s.alloy=Math.min(99999,s.alloy+35);}
    else {if(s.alloy<price)return false;if(value==='hull'&&s.hull>=maxHull(s)||value==='fuel'&&s.fuel>=150||value==='missiles'&&s.missiles>=99)return false;s.alloy-=price;if(value==='fuel')s.fuel=Math.min(150,s.fuel+35);if(value==='hull')s.hull=Math.min(maxHull(s),s.hull+65);if(value==='missiles')s.missiles=Math.min(99,s.missiles+4);if(value==='data')s.data=Math.min(99999,s.data+55);}
    note(s,'Station exchange completed.');emit('purchase');
  }
  else if(action==='gate') {
    if(s.nodes[s.location].type!=='gate'||s.travel||s.encounter||s.job||s.incident||deployedDrones(s).length)return false;
    if(s.sector>=8&&!s.ending) { if(!has(s,'beacon')||s.fragments<3){note(s,'The final gate requires the Dawn beacon and 3 signal fragments.','warning');return false;}s.ending=true;award(s,2000);note(s,'The lost expedition answers. You have brought them home.','discovery');emit('ending'); }
    if(s.sector>=99){s.status='won';emit('end',{outcome:'completed'});return true;}
    s.sector++;s.fuel=Math.min(150,s.fuel+18);s.alloy=Math.min(99999,s.alloy+30);s.data=Math.min(99999,s.data+40);s.hull=Math.min(maxHull(s),s.hull+20);makeSector(s);award(s,250);note(s,'Jump complete. Sector '+s.sector+' awaits.','discovery');emit('sector');
  } else result=false;
  if(result) { advanceTutorial(s,emit,tutorialAPI,action,value);objectives(s,emit);emit('checkpoint'); }return result;
}
export function award(s,n) { s.score=Math.min(10000000,s.score+n); }
export function objectives(s,emit) {
  const values={visited:s.visited,research:s.tech.length,discoveries:s.discoveries.length,sector:s.sector,fragments:s.fragments,ending:Number(s.ending)};
  OBJECTIVES.forEach((o,i)=>{if(!s.objectives.includes(i)&&values[o.kind]>=o.goal){s.objectives.push(i);s.alloy=Math.min(99999,s.alloy+o.reward);award(s,o.reward*3);note(s,'Milestone: '+o.name+'. +'+o.reward+' alloy.','discovery');emit('milestone');}});
}
export function damage(s,amount,pierce=false,emit=()=>{}) {
  amount*=(guided(s)?.15:1)*(s.mode==='explorer'?.55:1)*(s.ops.brace>0?.4:1)*(captainActive(s,'vale')?.25:1);
  let bypass=pierce?amount*.45:0,blocked=Math.min(s.shield,amount-bypass);s.shield-=blocked;
  let hull=(amount-blocked)*(has(s,'plating')?.8:1);s.hull=Math.max(0,s.hull-hull);s.damageTimer=4;s.hit=1;
  if(hull>.5) { const id=Object.keys(SYSTEMS)[Math.floor(random(s)*8)];s.systems[id].health=Math.max(0,s.systems[id].health-hull*(has(s,'bulkheads')?.35:.7));if(!guided(s)&&hull>8&&random(s)<.35)addHazard(s,pierce?'fire':'breach',id,emit); }
  emit('hit',{enemy:s.encounter?.kind??null});
}
function contact(s,kind,emit,origin='node') {
  const spec=ENEMIES[kind],scale=1+(s.sector-1)*.18;
  s.director.clock=9;s.deck.contact=6;
  s.encounter={kind,origin,phase:origin==='intercept'?'combat':'decision',hp:spec.hp*scale,maxHp:spec.hp*scale,shield:spec.shield*scale,maxShield:spec.shield*scale,enemyClock:2,weaponClock:1,fleeing:false,escape:0,disruption:0};
  note(s,spec.name+' detected. Awaiting your orders.','combat');emit('contact');
}
function arrive(s,emit) {
  const n=s.nodes[s.travel.to];s.location=n.id;s.travel=null;
  if(!n.visited){n.visited=true;s.visited=Math.min(2178,s.visited+1);award(s,75);s.data=Math.min(99999,s.data+12+(has(s,'memory')?25:0)+(equipped(s,'beaconrelic')?20:0));}
  if(has(s,'scoop'))s.fuel=Math.min(150,s.fuel+4);reveal(s);note(s,'Arrived at '+n.name+'.');
  if(n.type==='hostile'&&!n.resolved)contact(s,n.enemy,emit);
  else if(['haven','shipyard'].includes(n.type))note(s,'Docking clearance granted. Station exchange available.','discovery');
  openSite(s);emit('arrival');emit('checkpoint');
}
function completeResearch(s,emit){const id=s.research.id;s.research=null;s.deck.blueprints.push(id);note(s,TECH[id].name+' blueprint ready. Place it on the '+SYSTEMS[defaultBay(id)].name+' hardpoint.','discovery');emit('blueprint',{id});emit('checkpoint');}
function installTech(s,id,emit) {
  s.tech.push(id);
  if(id==='alloy')s.hull=Math.min(maxHull(s),s.hull+45);if(id==='leviathan'){s.hull=Math.min(maxHull(s),s.hull+100);s.shield=Math.min(maxShield(s),s.shield+40);}
  if(id==='reinforce'||id==='inertia')s.hull=Math.min(maxHull(s),s.hull+(id==='reinforce'?70:40));if(id==='reflector')s.shield=Math.min(maxShield(s),s.shield+35);
  if(id==='capacitor'||id==='bastion')s.shield=maxShield(s);if(id==='habitat')s.crew.push(...CREW.slice(6).map((c,i)=>({id:i+6,room:c[2]})));if(id==='cartography')reveal(s);
  award(s,100+TECH[id].tier*35);note(s,TECH[id].name+' installed. '+TECH[id].description,'discovery');emit('research',{action:'complete'});emit('checkpoint');
}
function surveyEnvironment(s){const env=environmentFor(s);if(!env.bonus)return;s.data=Math.min(99999,s.data+env.bonus);note(s,env.name+' observations archived: +'+env.bonus+' data.','discovery');}
function completeJob(s,emit) {
  const n=s.nodes[s.location];s.job=null;
  if(n.type==='anomaly'){s.incident={index:n.event};if(s.discoveries.includes(ANOMALIES[n.event].discovery)||s.encounter||s.director.crisis)command(s,'choice','safe',emit);else emit('anomaly-ready');return;}
  n.resolved=true;
  if(n.type==='signal') {s.fragments=Math.min(99,s.fragments+1);s.data=Math.min(99999,s.data+85); if(!s.discoveries.includes('echo')){s.discoveries.push('echo');emit('discovery',{branch:'echo'});}award(s,300);note(s,'Signal fragment recovered. '+s.fragments+'/3 required coordinates triangulated.','discovery');}
  else if(n.type==='vault'||n.type==='ruins'){findTreasure(s,emit);s.alloy=Math.min(99999,s.alloy+25);if(n.type==='ruins')discover(s,n.event%2?'nanite':'gravity',emit);note(s,'Ancient cache recovered. +25 alloy.','discovery');}
  else if(n.type==='observatory'){discover(s,n.event%2?'gravity':'nanite',emit);s.data=Math.min(99999,s.data+100);award(s,160);note(s,'Observatory decoded. +100 data and alien research.','discovery');}
  else if(n.type==='comet'){s.fuel=Math.min(150,s.fuel+40);s.alloy=Math.min(99999,s.alloy+20);award(s,110);note(s,'Comet harvest: +40 fuel, +20 alloy.','discovery');}
  else if(n.type==='garden'){s.hull=Math.min(maxHull(s),s.hull+40);s.oxygen=100;discover(s,'spore',emit);award(s,130);note(s,'The garden restores 40 hull and replenishes oxygen.','discovery');}
  else {const a=Math.floor((35+Math.floor(random(s)*35)+s.sector*4)*(has(s,'magnet')?1.5:1));s.alloy=Math.min(99999,s.alloy+a);s.fuel=Math.min(150,s.fuel+12);s.data=Math.min(99999,s.data+22);s.missiles=Math.min(99,s.missiles+1);award(s,110);note(s,'Recovery complete. +'+a+' alloy, +12 fuel, +22 data, +1 missile.','discovery');}
  surveyEnvironment(s);emit('salvage');emit('checkpoint');
}
function victory(s,emit){
  const e=s.encounter;if(!e)return;
  const spec=ENEMIES[e.kind],loot=encounterLoot(s,e.kind),before={alloy:s.alloy,data:s.data,fuel:s.fuel,relics:s.relics.length,rank:veterancy(s).level};
  // Clear the encounter before granting anything: repeated damage/ticks cannot
  // pay twice. Interceptions preserve the interrupted route and location.
  s.encounter=null;s.victories=Math.min(2178,s.victories+1);
  if(e.origin==='node')s.nodes[s.location].resolved=true;s.director.crisis=null;s.director.clock=24;
  if(has(s,'replicator'))s.missiles=Math.min(99,s.missiles+2);
  if(loot.blueprint)s.deck.blueprints.push(loot.blueprint);
  if(loot.discovery)discover(s,loot.discovery,emit);
  if(loot.relic)findTreasure(s,emit);
  s.alloy=Math.min(99999,s.alloy+loot.alloy);s.data=Math.min(99999,s.data+loot.data);s.fuel=Math.min(150,s.fuel+loot.fuel);award(s,300+s.sector*80);
  const rank=veterancy(s),receipt={kind:e.kind,blueprint:loot.blueprint,discovery:loot.discovery,relic:s.relics[before.relics]??null,alloy:Math.round((s.alloy-before.alloy)*10)/10,data:Math.round((s.data-before.data)*10)/10,fuel:Math.round((s.fuel-before.fuel)*10)/10,xp:loot.xp,rank:rank.name,promoted:rank.level>before.rank};
  note(s,spec.name+' defeated. +'+receipt.alloy+' alloy, +'+receipt.data+' data, +'+receipt.fuel+' fuel, +'+loot.xp+' crew XP.'+(loot.blueprint?' Recovered '+TECH[loot.blueprint].name+' blueprint.':'')+(receipt.promoted?' Crew promoted to '+rank.name+'.':''),'discovery');
  emit('victory',receipt);emit('checkpoint');
}
function battle(s,dt,emit) {
  const e=s.encounter;if(!e||e.phase!=='combat')return;
  const spec=ENEMIES[e.kind],scale=1+(s.sector-1)*.18;
  if(s.retreat&&s.hull<maxHull(s)*.28)e.fleeing=true;
  if(e.fleeing){if(s.deck.drones.some(d=>d.task!=='idle'&&d.phase!=='returning'))operationCommand(s,'recall','all',operationsAPI,emit);e.escape+=dt*(.07+efficiency(s,'engines')*.08)*(has(s,'evasion')?1.3:1)*(has(s,'slipstream')?2:1)*(has(s,'graviton')?1.2:1)*(has(s,'tides')?1.2:1)*(equipped(s,'voidpearl')?1.25:1)*(s.ops.boost>0?(has(s,'afterburn')?3:2):1)*(captainActive(s,'vale')?3:1);e.escape=Math.min(1,e.escape);if(e.escape>=1&&!deployedDrones(s).length){s.deck.projectiles=[];s.encounter=null;s.director.crisis=null;s.director.clock=24;if(e.origin==='node'){s.location=0;s.travel=null;s.job=null;s.deck.site=null;}s.fuel=Math.min(150,s.fuel+3);note(s,e.origin==='node'?'Emergency jump complete. Regrouped at the sector haven.':'Patrol evaded. Resuming our original course.','warning');emit('escape');emit('checkpoint');return;}}
  if(e.hp<=0){victory(s,emit);return;}e.weaponClock-=dt;e.enemyClock-=dt;e.disruption=Math.max(0,e.disruption-dt*.3);
  if(e.weaponClock<=0){e.weaponClock=2.5;const eff=efficiency(s,'weapons');if(eff>0&&!e.fleeing){
    const evasion=Math.max(0,spec.evade-(has(s,'tracking')?.2:0)-(s.target==='engines'?.12:0));
    if(random(s)>=evasion){let d=11*eff*veterancy(s).damage*(captainActive(s,'voss')?1.6:1)*(s.stance==='aggressive'?1.35:s.stance==='evasive'?.65:1)*(has(s,'lasers')?1.3:1)*(has(s,'lance')?1.6:1)*(s.overcharge>0?1.5:1)*(has(s,'tides')?1.25:1)*(equipped(s,'shard')?1.2:1)*(has(s,'flak')&&['raider','swarm'].includes(e.kind)?1.25:1)*(has(s,'sentinel')&&['sentinel','titan'].includes(e.kind)?1.5:1);
      const bypass=has(s,'ghost')?.5:0,absorb=Math.min(e.shield,d*(1-bypass));e.shield=Math.max(0,e.shield-absorb*(s.target==='shields'?1.6:1));e.hp-=d-absorb;
      if(s.target==='weapons')e.disruption=Math.min(8,e.disruption+1.8);if(has(s,'ion')){e.shield=Math.max(0,e.shield-8*eff);e.disruption=Math.min(8,e.disruption+1.2);}s.fired=1;emit('laser');
    }
  }}
  if(e.hp<=0){victory(s,emit);return;}if(e.enemyClock<=0){e.enemyClock=spec.interval;
    const evade=.04+(s.stance==='evasive'?.3:0)+(has(s,'evasion')?.15:0);
    if(!(e.fleeing&&has(s,'cloak'))&&random(s)>evade)queueProjectile(s,spec.damage*scale*(1-e.disruption*.07)*(s.stance==='aggressive'?1.15:1),e.kind==='wraith'||e.kind==='sentinel'?'beam':e.kind==='leech'?'pod':'missile',emit);
    if(e.kind==='leech')s.shield=Math.max(0,s.shield-5);
  }
  if(e.kind==='leech')e.hp=Math.min(e.maxHp,e.hp+dt*1.2);if(e.kind==='sentinel')e.shield=Math.min(e.maxShield,e.shield+dt*1.4);
}
// The director and response deadlines use simulation time, never wall time.
// A pending crisis holds navigation/away teams, while power, repairs and combat continue.
export function beginCrisis(s,kind,emit=()=>{}) {
  if(!Object.hasOwn(EVENTS,kind)||s.director.crisis||s.incident||s.status!=='playing'||s.encounter?.phase==='decision'||(kind==='volley'&&!s.encounter)||kind!=='volley'&&s.encounter)return false;
  const total=EVENTS[kind].seconds*(s.mode==='explorer'?1.6:1)+(equipped(s,'hourglass')?3:0);
  s.director.crisis={kind,remaining:total,total};s.director.last=kind;s.director.count=Math.min(100000,s.director.count+1);
  note(s,EVENTS[kind].name+'. Captain’s response required.','warning');emit('crisis',{kind});emit('checkpoint');return true;
}
export function crisisOptions(s){
  const kind=s.director.crisis?.kind;
  const option=(id,label,detail,ready=true,reason='')=>({id,label,detail,reason:ready?'':reason});
  const fuel=(n)=>s.fuel>=n,alloy=n=>s.alloy>=n;
  const shield=efficiency(s,'shields')>=1.2||has(s,'harmonics'),sensor=efficiency(s,'sensors')>=1.15||has(s,'analysis');
  const variants={
    flare:[option('shield','Bend the wave','No damage · +20 data',shield,'Boost shields or install Harmonics'),option('vent','Vent coolant','8 fuel · avoid the wave',fuel(8),'Need 8 fuel')],
    debris:[option('burn','Emergency burn',has(s,'evasion')?'Vector thrusters · free escape':'5 fuel · avoid impact',has(s,'evasion')||fuel(5),'Need 5 fuel'),option('salvage','Catch the fragments',has(s,'drones')?'+40 alloy · drones protect us':'+40 alloy · take 12 damage')],
    reactor:[option('cool','Inject coolant',has(s,'reactor')?'Fusion lattice · free stabilization':'10 alloy · stabilize reactor',has(s,'reactor')||alloy(10),'Need 10 alloy'),option('shutdown','Emergency shutdown','Lose 18 shields · reactor −10%')],
    distress:[option('supply','Send supplies','15 alloy → 45 data +18 fuel',alloy(15),'Need 15 alloy'),option('board','Board the scout',has(s,'diplomacy')?'+65 data · translator confirms safety':'+65 data · 35% chance of an ambush'),option('pass','Keep moving','Let the signal go')],
    echo:[option('decode','Trace the source','Unlock an alien branch · +55 data',sensor,'Boost sensors or install Analysis'),option('record','Record the fragment','+20 data · safe collection')],
    rift:[option('anchor','Anchor our course','+25 data · gain travel progress',efficiency(s,'engines')>=1.3||has(s,'warp'),'Boost engines or install Fold drive'),option('ride','Ride the gravity wave','+15 fuel · take 12 damage')],
    ambush:[option('fight','Intercept the patrol','Fight · resume course after victory'),option('silent','Slip past',has(s,'cloak')?'Phase shroud · pass unseen':s.avoid?'Avoidance orders · 4 fuel':'8 fuel · pass unseen',has(s,'cloak')||fuel(s.avoid?4:8),'Need fuel or Phase shroud'),option('flee','Charge escape','Evade while engines charge')],
    boarding:[option('seal','Seal the airlock',has(s,'bulkheads')?'Smart bulkheads · capture +20 data':'6 alloy · eject the drone',has(s,'bulkheads')||alloy(6),'Need 6 alloy'),option('vent','Vent the compartment','Lose 20 oxygen · eject the drone')],
    volley:[option('brace','Brace for impact','Shield output absorbs 80% of the attack',shield,'Boost shields or install Harmonics'),option('jam','Jam their lock','18 data · cancel attack + suppress guns',s.data>=18,'Need 18 data'),option('dodge','Break their lock',has(s,'evasion')?'Vector thrusters · free dodge':'6 fuel · evade the attack',has(s,'evasion')||fuel(6),'Need 6 fuel')],
    storm:[option('clear','Clear a path','Flak batteries · +25 alloy',has(s,'flak'),'Install Flak batteries'),option('shield','Shelter in our shields','Absorb the storm · lose 15 shields',shield,'Boost shields or install Harmonics'),option('burn','Outrun the storm','5 fuel · avoid impact',fuel(5),'Need 5 fuel')],
    merchant:[option('buy','Buy the strange relic','45 alloy → treasure',alloy(45),'Need 45 alloy'),option('ammo','Trade for ammunition','15 data → 3 missiles',s.data>=15,'Need 15 data'),option('pass','Wave them on','Keep your supplies')],
    bloom:[option('nurture','Feed the growing vines','8 fuel → living technology +25 hull',fuel(8),'Need 8 fuel'),option('quarantine','Quarantine the pipes','5 alloy · protect life support',alloy(5),'Need 5 alloy')],
    stowaway:[option('welcome','Offer reactor power','6 fuel → treasure',fuel(6),'Need 6 fuel'),option('translate','Trade stories','Translator · treasure +20 data',has(s,'diplomacy'),'Install Xenolinguistics'),option('send','Give them a shuttle','+15 data · peaceful departure')],
    timeecho:[option('sync','Synchronize the lab','Research +20 seconds · reactor −10%',!!s.research,'Start a research project'),option('record','Record the future','+30 data · no damage')],
    cache:[option('catch','Burn for the treasure','12 fuel → treasure +20 data',fuel(12),'Need 12 fuel'),option('scrap','Catch the outer casing','+25 alloy · safe recovery')],
  };
  return variants[kind]||[];
}
function intercept(s,emit,flee=false){
  const kinds=['raider','swarm','leech','wraith','sentinel','titan'];
  contact(s,kinds[Math.floor(random(s)*Math.min(6,s.sector+1))],emit,'intercept');
  s.encounter.fleeing=flee;s.encounter.enemyClock=flee?2:1.5;emit('combat');
}
function respond(s,id,emit){
  const crisis=s.director.crisis;if(!crisis)return false;
  const choice=crisisOptions(s).find(o=>o.id===id);
  if(id!=='timeout'&&(!choice||choice.reason))return false;
  // Only the simulation may expire a deadline; arbitrary external commands cannot.
  if(id==='timeout'&&crisis.remaining>0)return false;
  const kind=crisis.kind;s.director.crisis=null;s.director.clock=12+random(s)*10;
  const add=(key,n)=>s[key]=Math.min(key==='fuel'?150:99999,s[key]+n);
  const harm=(room,n)=>s.systems[room].health=Math.max(0,s.systems[room].health-n*(has(s,'bulkheads')?.5:1));
  let message='';
  if(id==='timeout'){
    if(kind==='flare'){damage(s,24,false,emit);harm('sensors',15);}
    if(kind==='debris'){damage(s,20,false,emit);harm('engines',12);}
    if(kind==='reactor'){harm('reactor',30);damage(s,16,true,emit);}
    if(kind==='rift'){s.shield=Math.max(0,s.shield-20);if(s.travel)s.travel.progress=Math.max(0,s.travel.progress-.18);}
    if(kind==='ambush'){intercept(s,emit);s.encounter.enemyClock=.35;}
    if(kind==='boarding'){harm('workshop',25);s.alloy=Math.max(0,s.alloy-15);}
    if(kind==='storm'){damage(s,24,false,emit);harm('weapons',15);}
    if(kind==='bloom'){harm('support',20);s.oxygen=Math.max(0,s.oxygen-10);}
    if(kind==='volley')heavyAttack(s,1,emit);
    message=EVENTS[kind].timeout;
  }else{
    if(kind==='flare'){if(id==='shield')add('data',20);else s.fuel-=8;}
    if(kind==='debris'){if(id==='burn'){if(!has(s,'evasion'))s.fuel-=5;}else{add('alloy',40);if(!has(s,'drones'))damage(s,12,false,emit);}}
    if(kind==='reactor'){if(id==='cool'){if(!has(s,'reactor'))s.alloy-=10;}else{s.shield=Math.max(0,s.shield-18);harm('reactor',10);}}
    if(kind==='distress'){if(id==='supply'){s.alloy-=15;add('data',45);add('fuel',18);}if(id==='board'){if(!has(s,'diplomacy')&&random(s)<.35){intercept(s,emit);message='The distress call was a trap. Patrol attacking!';}else add('data',65);}}
    if(kind==='echo'){add('data',id==='decode'?55:20);if(id==='decode'){const unknown=['echo','spore','prism','gravity','nanite'].filter(k=>!s.discoveries.includes(k));if(unknown.length){const branch=unknown[Math.floor(random(s)*unknown.length)];s.discoveries.push(branch);emit('discovery',{branch});message='Transmission decoded. New alien research branch unlocked!';}else add('data',35);}}
    if(kind==='rift'){if(id==='anchor'){add('data',25);if(s.travel)s.travel.progress=Math.min(.98,s.travel.progress+.2);}else{add('fuel',15);damage(s,12,true,emit);}}
    if(kind==='ambush'){if(id==='silent'){if(!has(s,'cloak'))s.fuel-=s.avoid?4:8;}else intercept(s,emit,id==='flee');}
    if(kind==='boarding'){if(id==='seal'){if(has(s,'bulkheads'))add('data',20);else s.alloy-=6;}else s.oxygen=Math.max(0,s.oxygen-20);}
    if(kind==='volley'){if(id==='brace')heavyAttack(s,.2,emit);if(id==='jam'){s.data-=18;if(s.encounter)s.encounter.disruption=8;}if(id==='dodge'&&!has(s,'evasion'))s.fuel-=6;}
    if(kind==='storm'){if(id==='clear')add('alloy',25);if(id==='shield')s.shield=Math.max(0,s.shield-15);if(id==='burn')s.fuel-=5;}
    if(kind==='merchant'){if(id==='buy'){s.alloy-=45;findTreasure(s,emit);}if(id==='ammo'){s.data-=15;s.missiles=Math.min(99,s.missiles+3);}}
    if(kind==='bloom'){if(id==='nurture'){s.fuel-=8;s.hull=Math.min(maxHull(s),s.hull+25);discover(s,'spore',emit);}else s.alloy-=5;}
    if(kind==='stowaway'){if(id==='send')add('data',15);else{if(id==='welcome')s.fuel-=6;else add('data',20);findTreasure(s,emit);}}
    if(kind==='timeecho'){if(id==='record')add('data',30);else{harm('reactor',10);s.research.progress+=20;if(s.research.progress>=TECH[s.research.id].time)completeResearch(s,emit);}}
    if(kind==='cache'){if(id==='catch'){s.fuel-=12;findTreasure(s,emit);add('data',20);}else add('alloy',25);}
    if(id!=='pass')award(s,40);
    message=message||choice.label+' — '+choice.detail+'.';
  }
  if(id!=='timeout'&&id!=='pass'&&crisis.remaining>=crisis.total*.6){s.ops.combo=Math.min(20,s.ops.combo+1);s.ops.bestCombo=Math.max(s.ops.bestCombo,s.ops.combo);award(s,10*Math.min(5,s.ops.combo));if(s.ops.combo%3===0){add('data',10);add('fuel',3);message+=' Quick orders ×'+s.ops.combo+': +10 data, +3 fuel.';emit('streak');}}
  else s.ops.combo=0;
  note(s,message,id==='timeout'?'warning':'discovery');emit('crisis-result',{text:message,missed:id==='timeout'});emit('checkpoint');return true;
}
function heavyAttack(s,multiplier,emit){
  const e=s.encounter;if(!e||e.fleeing&&has(s,'cloak'))return;
  queueProjectile(s,(18+ENEMIES[e.kind].damage)*(1+(s.sector-1)*.12)*multiplier*(has(s,'reflector')?.75:1),e.kind==='leech'?'pod':e.kind==='wraith'||e.kind==='sentinel'?'beam':'missile',emit);
  if(e.kind==='leech')s.shield=Math.max(0,s.shield-14*multiplier);
  if(e.kind==='titan')s.systems.engines.health=Math.max(0,s.systems.engines.health-15*multiplier);
}
function direct(s,dt,emit){
  if(guided(s))return;
  const d=s.director;
  if(d.crisis){d.crisis.remaining=Math.max(0,d.crisis.remaining-dt);if(d.crisis.remaining===0)respond(s,'timeout',emit);return;}
  if(s.incident||s.encounter?.phase==='decision')return;
  // Havens are safe places to plan. Lower hull shifts the deck toward opportunities.
  if(!s.encounter&&!s.travel&&!s.job&&['haven','shipyard'].includes(s.nodes[s.location].type))return;
  d.clock=Math.max(0,d.clock-dt);if(d.clock>0)return;
  if(s.encounter){beginCrisis(s,'volley',emit);return;}
  let deck=s.hull<maxHull(s)*.35?['distress','echo','merchant','timeecho','stowaway']:['flare','debris','reactor','distress','echo','boarding','storm','merchant','bloom','stowaway','timeecho','cache',...(s.travel?['rift','ambush']:['ambush'])];
  if(s.hull>=maxHull(s)*.35)deck.push(...environmentFor(s).events);
  if(s.avoid&&efficiency(s,'sensors')>=1)deck=deck.filter(k=>k!=='ambush');
  deck=deck.filter(k=>k!==d.last);if(s.deck.hazards.length>=2){d.clock=8;return;}const kind=deck[Math.floor(random(s)*deck.length)];if(!worldEvent(s,kind,operationsAPI,emit))beginCrisis(s,kind,emit);
}
export function tick(s,dt,emit=()=>{}) {
  if(!s||s.status!=='playing'||s.incident)return;
  if(s.hull<=0){settleHull(s,emit);if(s.status!=='playing')return;}
  dt=clamp(dt,0,.25);s.time=Math.min(10000000,s.time+dt);s.fired=Math.max(0,s.fired-dt*2);s.hit=Math.max(0,s.hit-dt*3);
  for(const k of Object.keys(s.cooldowns))s.cooldowns[k]=Math.max(0,s.cooldowns[k]-dt);s.overcharge=Math.max(0,s.overcharge-dt);s.damageTimer=Math.max(0,s.damageTimer-dt);
  for(const k of Object.keys(s.ops.cooldowns))s.ops.cooldowns[k]=Math.max(0,s.ops.cooldowns[k]-dt);s.ops.boost=Math.max(0,s.ops.boost-dt);s.ops.brace=Math.max(0,s.ops.brace-dt);
  if(s.captain){s.captain.cooldown=Math.max(0,s.captain.cooldown-dt);s.captain.active=Math.max(0,s.captain.active-dt);}
  s.oxygen=clamp(s.oxygen+dt*(efficiency(s,'support')*1.8-.5),0,100);if(s.oxygen<10)s.hull=Math.max(0,s.hull-dt*.7);
  s.data=Math.min(99999,s.data+dt*.35*efficiency(s,'lab')*(has(s,'analysis')?1.5:1)*(has(s,'singularity')?2:1));
  if(s.damageTimer<=0||has(s,'bastion'))s.shield=Math.min(maxShield(s),s.shield+dt*2*efficiency(s,'shields')*(has(s,'harmonics')?1.6:1)*(has(s,'lensing')?1.35:1)*(s.overcharge>0?1.5:1));
  if(has(s,'graft'))s.hull=Math.min(maxHull(s),s.hull+dt*.28);if(has(s,'forge'))s.alloy=Math.min(99999,s.alloy+dt*.25);if(has(s,'zero'))s.fuel=Math.min(150,s.fuel+dt*.12);
  if(has(s,'biosphere'))s.hull=Math.min(maxHull(s),s.hull+dt*.2);if(equipped(s,'greenseed'))s.hull=Math.min(maxHull(s),s.hull+dt*.18);if(equipped(s,'solarcore'))s.fuel=Math.min(150,s.fuel+dt*.08);
  const repair=dt*2.6*veterancy(s).repair*captainRepair(s)*efficiency(s,'workshop')*repairSupport(s)*(has(s,'drones')?1.6:1)*(has(s,'timefold')?1.6:1)*(has(s,'swarmbots')?1.5:1)*(equipped(s,'droneegg')?1.35:1)*(has(s,'regrowth')&&s.hull<maxHull(s)/2?2:1);
  if(s.hullRepair&&s.hull<maxHull(s)) {const cost=has(s,'forge')?.18:.36,amount=Math.min(repair,maxHull(s)-s.hull,s.alloy/cost);s.hull+=amount;s.alloy=Math.max(0,s.alloy-amount*cost);}
  else {const id=s.systems[s.priority].health<99.99?s.priority:Object.keys(SYSTEMS).sort((a,b)=>s.systems[a].health-s.systems[b].health)[0],v=s.systems[id],amount=Math.min(repair,100-v.health,s.alloy/.12);v.health+=amount;s.alloy=Math.max(0,s.alloy-amount*.12);}
  if(s.research){s.research.progress+=dt*veterancy(s).research*efficiency(s,'lab')*(has(s,'archives')?1.35:1)*(has(s,'timefold')?1.6:1)*(equipped(s,'blackbox')?1.25:1);if(s.research.progress>=TECH[s.research.id].time)completeResearch(s,emit);}
  if(s.travel&&!s.encounter&&!s.director.crisis){const speed=travelSpeed(s);s.travel.progress+=dt*speed/s.travel.duration;if(s.travel.progress>=1)arrive(s,emit);}
  if(s.job&&!s.encounter&&!s.director.crisis){s.job.remaining-=dt*Math.max(.2,efficiency(s,['anomaly','observatory'].includes(s.job.kind)?'sensors':'workshop'))*(has(s,'probes')?1.5:1);if(s.job.remaining<=0)completeJob(s,emit);}
  tickOperations(s,dt,operationsAPI,emit);
  exposure(s,dt);
  direct(s,dt,emit);
  battle(s,dt,emit);objectives(s,emit);
  advanceTutorial(s,emit,tutorialAPI);
  settleHull(s,emit);
}

// Ambient weather pauses during encounters and response cards so threats do not
// stack invisibly. Shields recharge between bursts; Barrier blocks exposure.
export function exposure(s,dt){
  if(guided(s))return;
  const f=fieldState(s);if(!f.exposed||!f.burst||s.ops.brace>0)return;
  const shield=efficiency(s,'shields')>=1.2||has(s,'harmonics');
  const sensors=['pulsar','nebula'].includes(f.id)&&(efficiency(s,'sensors')>=1.15||has(s,'analysis'));
  const amount=Math.max(0,Math.min(.25,dt))*f.pressure*(s.mode==='explorer'?.55:1)*(shield?.3:1)*(sensors?.35:1);
  const absorbed=Math.min(s.shield,amount);s.shield-=absorbed;
  s.hull=Math.max(0,s.hull-(amount-absorbed)*(has(s,'plating')?.8:1));s.damageTimer=Math.max(s.damageTimer,.8);
}
function settleHull(s,emit){
  if(s.hull<=0&&has(s,'phoenix')&&!s.ops.rescued){s.ops.rescued=true;s.hull=maxHull(s)*.45;s.oxygen=Math.max(s.oxygen,40);for(const v of Object.values(s.systems))v.health=Math.max(v.health,35);note(s,'Phoenix protocol: the hull rebuilds around the crew. One resurrection per sector.','discovery');emit('treasure',{text:'Phoenix protocol · ship restored'});emit('checkpoint');}
  if(s.hull<=0){s.hull=0;s.status='lost';s.director.crisis=null;note(s,'Abandon ship. The crew escapes with the expedition archive.','warning');emit('end',{outcome:'lost'});emit('checkpoint');}
}

const operationsAPI={note,award,completeJob,installTech,findTreasure,damage,contact};

const tutorialAPI={addHazard,contact};
