import * as E from './engine.js';
import {overrunSite} from './industry.js';
import {UNITS,mapFor,headquarters,distance,key} from './data.js';
import {MISSIONS,seeded} from './progress.js';
export const ABILITIES={
 freeze:{name:'Freeze crossing',cost:600,range:3,help:'Freeze empty water for two rounds. Ice stays until ground troops leave it.'},
 chain:{name:'Chain lightning',cost:800,range:3,help:'Hit up to three visible enemies: 45 / 30 / 20 base damage. No counterfire. Uses one ammo; one turn cooldown.'},
 rift:{name:'Rift ally',cost:1000,range:5,help:'Choose an adjacent ready ally, then a visible empty destination. The ally can still attack after teleporting.'},
 overclock:{name:'Overclock',cost:600,range:0,help:'+35% damage on the next attack. After firing, the next turn costs 8 HP and is spent cooling.'},
 shield:{name:'Deploy shield',cost:1800,range:1,help:'Build a stationary pylon: allies within two squares take 30% less damage. Maximum two pylons.'},
 turret:{name:'Deploy turret',cost:4500,range:1,help:'Build a stationary anti-air sentry with range 1–3. Activates next turn. Maximum two turrets.'},
 demolish:{name:'Shatter terrain',cost:0,range:3,help:'One ammo. Burn a forest, break a barricade, or collapse an empty bridge. Preview the result before firing.'},
 rebuild:{name:'Rebuild bridge',cost:1000,range:1,help:'Restore a destroyed bridge beside your collector.'},
 fortify:{name:'Raise cover',cost:700,range:1,help:'Build permanent barricades on empty meadow or rubble: three cover, two movement cost.'},
 salvage:{name:'Recover salvage',cost:0,range:1,help:'Recover nearby wreckage directly into your aether bank. Each wreck can be salvaged once.'},
 rescue:{name:'Free crew',cost:0,range:1,help:'Release an adjacent imprisoned crew. Escort it to your HQ.'},
};
export const traits=id=>({xp:0,specialty:'none',tag:Math.max(1,Math.min(99999,id)),roster:0,heat:0,cooldown:0,kind:'regular'});
export function operationState({mode='skirmish',mission='frontline',seed=1,modifier='clear',commander='hunter'}={}){return {mode,mission,seed,modifier,commander,tick:0,edits:[],wrecks:[],rescued:[],deployed:[],spent:0,rewarded:false,medals:0};}
export function enableOperations(s,options={}){if(!s.ops){s.ops=operationState(options);for(const u of s.units)Object.assign(u,traits(u.id));}return s;}
export const rank=u=>Math.min(3,Math.floor((u.xp||0)/50));
export const movementBonus=u=>u.specialty==='pathfinder'?1:0;
export const anchored=u=>['turret','shield','prisoner'].includes(u.kind);
export const attackRange=u=>u.kind==='turret'?[1,3]:u.kind?.startsWith('boss-')?[1,4]:UNITS[u.type].range;
export function attackFactor(s,u){return (1+rank(u)*.03)*(u.specialty==='breaker'?1.15:1)*(u.heat>=2?1.35:1);}
export function defenseFactor(s,u){return (u.specialty==='bulwark'?.85:1)*(s.units.some(a=>a.team===u.team&&a.kind==='shield'&&distance(a,u)<=2)?.7:1)*(u.kind==='boss-core'&&s.units.some(a=>a.team===u.team&&a.kind==='boss-shield')?.25:1);}
export function earnXP(s,u,amount){if(s.ops&&u?.kind==='regular')u.xp=Math.min(999,u.xp+amount);}
export function fired(s,u){if(s.ops&&u.heat>=2){u.heat=3;}}
export function wreck(s,u){
 if(!s.ops||u.embarked!==null||['civilian','prisoner'].includes(u.kind))return;
 const amount=Math.min(5000,Math.max(200,Math.round(UNITS[u.type].price*.2))),old=s.ops.wrecks.find(p=>p.x===u.x&&p.y===u.y);
 if(old)old.amount=Math.min(5000,old.amount+amount);else{if(s.ops.wrecks.length>=100)s.ops.wrecks.shift();s.ops.wrecks.push({x:u.x,y:u.y,amount});}
}
export function abilitiesFor(s,u){
 if(!s.ops||!u||u.kind!=='regular')return [];
 const list=[],d=UNITS[u.type];
 if(u.team===0){if(['adept','mage','supply'].includes(u.type))list.push('freeze');if(['mage','sentinel'].includes(u.type))list.push('chain');if(u.type==='mage')list.push('rift');}
 else{if(Object.keys(d.damage).length)list.push('overclock');if(u.type==='supply')list.push('shield','turret');}
 if(['guardian','titan','mortar','siege','gunship','bomber'].includes(u.type))list.push('demolish');
 if(u.type==='supply')list.push('salvage','rebuild','fortify');
 if(Object.keys(d.damage).length&&s.ops.mission==='rescue')list.push('rescue');return list;
}
const ready=(s,u,id)=>s.winner===null&&u&&u.team===s.turn&&!u.acted&&u.embarked===null&&abilitiesFor(s,u).includes(id)&&s.credits[u.team]>=ABILITIES[id].cost&&(!['freeze','chain','rift'].includes(id)||u.cooldown===0)&&(!['chain','demolish'].includes(id)||u.ammo>0)&&(id!=='overclock'||u.heat===0);
export function abilityStatus(s,u,id){
 if(!u||!abilitiesFor(s,u).includes(id))return {ready:false,reason:'This unit cannot use this tactic.'};
 let reason='';
 if(s.winner!==null)reason='Operation complete.';
 else if(u.team!==s.turn)reason='Wait for your turn.';
 else if(u.acted)reason=u.heat===2?'Cooling this turn.':'This unit has completed its orders.';
 else if(u.embarked!==null)reason='Disembark before using this tactic.';
 else if(['freeze','chain','rift'].includes(id)&&u.cooldown)reason=`Spell ready in ${u.cooldown} own turn${u.cooldown===1?'':'s'}.`;
 else if(id==='overclock'&&u.heat)reason=u.heat===2?'Overclock already primed.':'Wait for the heat to dissipate.';
 else if(['chain','demolish'].includes(id)&&!u.ammo)reason='Out of ammunition. Resupply first.';
 else if(s.credits[u.team]<ABILITIES[id].cost)reason=`Need ${(ABILITIES[id].cost-s.credits[u.team]).toLocaleString()} more aether.`;
 else if(['shield','turret'].includes(id)&&s.units.filter(a=>a.team===u.team&&a.kind===id).length>=2)reason=`Both ${id==='shield'?'shield pylons':'turrets'} are already deployed.`;
 else if(['shield','turret'].includes(id)&&s.units.filter(a=>a.team===u.team).length>=50)reason='Your army has reached the 50-unit limit.';
 else if(!abilityTargets(s,u,id).length)reason=({freeze:'No empty water within three visible squares.',chain:'No compatible visible enemy within three squares.',rift:'An adjacent ally must be ready and have not moved.',salvage:'No recoverable wreckage beside this collector.',rescue:'No imprisoned crew beside this unit.',rebuild:'No empty destroyed bridge beside this collector.',demolish:'No forest, barricade or empty bridge in range.'})[id]||'No eligible empty tile beside this collector.';
 return {ready:!reason,reason:reason||'Choose a target and review before committing.'};
}
export function abilityTargets(s,u,id,allyId=null){
 if(!ready(s,u,id))return [];
 const d=ABILITIES[id],seen=E.visibleTiles(s,u.team),field=mapFor(s),targets=[];
 if(id==='overclock')return [{x:u.x,y:u.y}];
 if(['turret','shield'].includes(id)&&s.units.filter(a=>a.team===u.team&&a.kind===id).length>=2||['turret','shield'].includes(id)&&s.units.filter(a=>a.team===u.team).length>=50)return [];
 if(id==='rift'&&allyId===null)return s.units.filter(a=>a.team===u.team&&a.id!==u.id&&a.embarked===null&&!a.acted&&!a.moved&&a.kind==='regular'&&distance(a,u)<=1).map(a=>({x:a.x,y:a.y,unit:a.id}));
 const ally=id==='rift'?s.units.find(a=>a.id===allyId&&a.team===u.team&&a.id!==u.id&&a.embarked===null&&!a.acted&&!a.moved&&a.kind==='regular'&&distance(a,u)<=1):null;if(id==='rift'&&!ally)return [];
 for(let y=Math.max(0,u.y-d.range);y<=Math.min(field.height-1,u.y+d.range);y++)for(let x=Math.max(0,u.x-d.range);x<=Math.min(field.width-1,u.x+d.range);x++){
  const p={x,y};if(distance(u,p)>d.range||!seen.has(key(x,y)))continue;
  const other=E.at(s,x,y),t=E.terrainAt(s,x,y),prop=E.propertyAt(s,x,y),edit=s.ops.edits.find(e=>e.x===x&&e.y===y);
  let ok=false;
  if(id==='chain')ok=other&&other.team!==u.team&&E.visible(s,other,u.team,seen)&&UNITS[u.type].damage[UNITS[other.type].armor]>0;
  if(id==='freeze')ok=t==='water'&&!other&&!prop;
  if(id==='rift')ok=!other&&Number.isFinite(E.moveCost(ally.type,x,y,s));
  if(id==='demolish')ok=!prop&&(['forest','barricade'].includes(t)||t==='bridge'&&!other);
  if(id==='rebuild')ok=t==='water'&&field.tiles[y][x]==='bridge'&&!other;
  if(id==='fortify'||id==='turret'||id==='shield')ok=['plain','road','rubble'].includes(t)&&!other&&!prop&&!E.siteAt(s,x,y)&&!E.depositAt(s,x,y);
  if(id==='salvage')ok=s.ops.wrecks.some(w=>w.x===x&&w.y===y)&&(!other||other.team===u.team)&&s.credits[u.team]<999999;
  if(id==='rescue')ok=other?.team===u.team&&other.kind==='prisoner';
  if(ok&&(!['freeze','demolish','rebuild','fortify'].includes(id)||edit||s.ops.edits.length<128))targets.push(p);
 }return targets;
}
export function previewAbility(s,id,ability,x,y,allyId=null){
 const u=s.units.find(a=>a.id===id);if(!abilityTargets(s,u,ability,allyId).some(p=>p.x===x&&p.y===y))return null;
 const result={ability,cost:ABILITIES[ability].cost,x,y,origin:{x:u.x,y:u.y},impacts:[],description:ABILITIES[ability].help};
 if(ability==='chain'){
  let target=E.at(s,x,y);for(const amount of [45,30,20]){if(!target)break;const cover=UNITS[target.type].mobility==='air'?0:({forest:2,mountain:4,barricade:3}[E.terrainAt(s,target.x,target.y)]||1),damage=Math.min(target.hp,Math.max(1,Math.round(amount*u.hp/100*(1-cover*.06)*attackFactor(s,u)*defenseFactor(s,target))));result.impacts.push({id:target.id,x:target.x,y:target.y,damage});target=s.units.filter(a=>a.team!==u.team&&a.embarked===null&&!result.impacts.some(p=>p.id===a.id)&&E.visible(s,a,u.team)&&distance(a,target)<=2&&UNITS[u.type].damage[UNITS[a.type].armor]>0).sort((a,b)=>distance(a,target)-distance(b,target)||a.id-b.id)[0];}
  result.description=result.impacts.map(p=>`${p.damage} HP`).join(' → ')+' · no counterattack';
 }
 if(ability==='demolish'){const t=E.terrainAt(s,x,y);result.description=t==='bridge'?'Remove this bridge. Ground units cannot cross the resulting water.':t==='forest'?'Burn this grove: no cover, 10 damage at turn start, then permanent rubble.':'Break this barricade into rubble: cover drops from 3 to 1.';}
 if(ability==='salvage')result.description=`Recover ${Math.min(999999-s.credits[u.team],s.ops.wrecks.find(p=>p.x===x&&p.y===y).amount).toLocaleString()} aether. Wreckage is consumed once.`;
 return result;
}
export function ability(s,id,kind,x,y,allyId=null){
 const plan=previewAbility(s,id,kind,x,y,allyId);if(!plan||kind==='rift'&&allyId===null)return {ok:false};
 const u=s.units.find(a=>a.id===id);s.credits[u.team]-=plan.cost;if(u.team===s.player)s.ops.spent=Math.min(999999,s.ops.spent+plan.cost);
 const setTerrain=(type,ttl=0)=>{s.ops.edits=s.ops.edits.filter(p=>p.x!==x||p.y!==y);s.ops.edits.push({x,y,type,ttl});};
 if(kind==='overclock'){u.heat=2;return {ok:true,type:'ability',...plan,unit:id};}
 if(kind==='chain'){if(u.ammo!==99)u.ammo--;for(const p of plan.impacts){const victim=s.units.find(a=>a.id===p.id);if(!victim)continue;victim.hp-=p.damage;if(victim.hp<=0)E.remove(s,victim,u.team);earnXP(s,u,victim.hp<=0?30:10);}u.cooldown=2;}
 if(kind==='freeze'){setTerrain('ice',4);u.cooldown=2;}
 if(kind==='rift'){const ally=s.units.find(a=>a.id===allyId);plan.origin={x:ally.x,y:ally.y};E.releaseCapture(s,ally);ally.x=x;ally.y=y;ally.moved=true;overrunSite(s,ally);for(const c of s.units.filter(a=>a.embarked===ally.id)){c.x=x;c.y=y;}u.cooldown=2;}
 if(kind==='shield'||kind==='turret'){const built=E.spawn(s,kind==='shield'?'supply':'sentinel',u.team,x,y,true);built.kind=kind;}
 if(kind==='demolish'){if(u.ammo!==99)u.ammo--;const t=E.terrainAt(s,x,y);setTerrain(t==='bridge'?'water':t==='forest'?'fire':'rubble',t==='forest'?4:0);}
 if(kind==='rebuild')setTerrain('bridge');if(kind==='fortify')setTerrain('barricade');
 if(kind==='salvage'){const w=s.ops.wrecks.find(p=>p.x===x&&p.y===y),amount=Math.min(w.amount,999999-s.credits[u.team]);s.credits[u.team]+=amount;w.amount-=amount;if(!w.amount)s.ops.wrecks=s.ops.wrecks.filter(p=>p!==w);plan.amount=amount;}
 if(kind==='rescue'){const crew=E.at(s,x,y);crew.kind='civilian';crew.acted=true;if(!s.ops.rescued.includes(crew.id))s.ops.rescued.push(crew.id);}
 u.acted=true;E.checkVictory(s);return {ok:true,type:'ability',...plan,unit:id};
}
export function hazardTiles(s,day=s.day+1){
 if(s.ops?.modifier!=='storm'||day%3!==0)return [];
 const rand=seeded(s.ops.seed+day*997),field=mapFor(s);return Array.from({length:3},()=>({x:5+Math.floor(rand()*(field.width-10)),y:3+Math.floor(rand()*(field.height-6))}));
}
export function tickOperations(s){
 if(!s.ops)return;s.ops.tick=Math.min(99999,s.ops.tick+1);
 s.ops.edits=s.ops.edits.filter(p=>{if(!p.ttl)return true;if(--p.ttl)return true;if(p.type==='ice'){if(s.units.some(u=>u.x===p.x&&u.y===p.y&&u.embarked===null&&UNITS[u.type].mobility!=='air')){p.ttl=1;return true;}if(mapFor(s).tiles[p.y][p.x]==='bridge'){p.type='water';return true;}return false;}p.type='rubble';return true;});
 for(const u of [...s.units.filter(u=>u.team===s.turn)]){
  if(['shield','prisoner'].includes(u.kind))u.acted=true;u.cooldown=Math.max(0,u.cooldown-1);u.heat=Math.max(0,u.heat-1);if(u.heat===2){u.hp=Math.max(1,u.hp-8);u.acted=true;}
  if(u.embarked===null&&E.terrainAt(s,u.x,u.y)==='fire'&&UNITS[u.type].mobility!=='air'){u.hp-=10;if(u.hp<=0)E.remove(s,u,null);}
 }
 if(s.turn===s.player&&s.ops.modifier==='storm')for(const u of [...s.units])if(u.embarked===null&&hazardTiles(s,s.day).some(p=>distance(u,p)<=1)){u.hp-=15;if(u.hp<=0)E.remove(s,u,null);}
 if(s.turn!==s.player&&s.ops.mission==='hold'&&[2,4,6].includes(s.day)){
  const hq=headquarters(s,s.turn);for(const [dx,dy,type]of [[0,1,'guardian'],[0,-1,'mage'],[s.turn?-1:1,1,'scout']]){const x=hq[0]+dx,y=hq[1]+dy;if(!E.at(s,x,y)&&Number.isFinite(E.moveCost(type,x,y,s))&&s.units.filter(u=>u.team===s.turn).length<50)E.spawn(s,type,s.turn,x,y);}
 }
}
export function specialOutcome(s){
 if(s.ops?.mode!=='campaign'||MISSIONS[s.ops.mission].objective==='conquest')return undefined;
 const own=s.units.filter(u=>u.team===s.player),hq=headquarters(s,s.player);
 if(!own.some(u=>!['civilian','prisoner'].includes(u.kind)))return {winner:1-s.player,reason:'Army eliminated'};
 if(E.propertyAt(s,hq[0],hq[1]).owner!==s.player)return {winner:1-s.player,reason:'Command spire captured'};
 const mission=s.ops.mission;
 if(mission==='convoy'){const crew=own.find(u=>u.kind==='civilian');if(!crew)return {winner:1-s.player,reason:'Caravan lost'};if(crew.embarked===null&&crew.x===(s.player?2:21)&&crew.y===11)return {winner:s.player,reason:'Operation completed'};if(s.day>16)return {winner:1-s.player,reason:'Extraction missed'};}
 if(mission==='rescue'){const crews=own.filter(u=>['civilian','prisoner'].includes(u.kind));if(crews.length<2)return {winner:1-s.player,reason:'Rescue failed'};if(s.ops.rescued.length===2&&crews.every(u=>u.embarked===null&&distance(u,{x:hq[0],y:hq[1]})<=1))return {winner:s.player,reason:'Operation completed'};}
 if(mission==='hold'&&s.day>=8&&s.turn===s.player)return {winner:s.player,reason:'Bastion held'};
 if(mission==='citadel'&&!s.units.some(u=>u.team!==s.player&&u.kind==='boss-core'))return {winner:s.player,reason:'Titan defeated'};
 return null;
}
export function objective(s){
 const m=s.ops?.mode==='campaign'?MISSIONS[s.ops.mission]:null;
 const boss=s.units.filter(u=>u.team!==s.player&&u.kind?.startsWith('boss-'));
 return {title:m?m.name:'Capture the enemy HQ',detail:m?m.brief:'Capture their command spire with infantry, or destroy their entire army.',progress:m?.objective==='boss'?`Boss integrity ${boss.reduce((n,u)=>n+u.hp,0)} / 300 · ${boss.some(u=>u.kind==='boss-shield')?'Ward active: core takes 75% less damage':'Ward destroyed'}`:m?.objective==='defense'?`Hold until day 8 · current day ${s.day}`:m?.objective==='rescue'?`${s.ops.rescued.length} / 2 crews freed · escort both home`:m?.objective==='escort'?`Extraction: column ${s.player?3:22}, row 12 · deadline day 16`:s.ops?`${s.ops.commander} commander · ${s.ops.modifier==='clear'?'Clear weather':s.ops.modifier} · ${s.fog?'Fog active':'Full visibility'}`:''};
}
export function tacticalAI(s,u){
 if(!s.ops||u.kind!=='regular')return null;
 const ids=abilitiesFor(s,u),enemies=s.units.filter(a=>a.team!==u.team&&E.visible(s,a,u.team));
 for(const id of ['rescue','salvage','chain','overclock','shield','turret','rebuild']){
  if(!ids.includes(id))continue;const targets=abilityTargets(s,u,id);if(!targets.length)continue;
  if(id==='chain'){const plans=targets.map(p=>previewAbility(s,u.id,id,p.x,p.y)).sort((a,b)=>b.impacts.reduce((n,p)=>n+p.damage,0)-a.impacts.reduce((n,p)=>n+p.damage,0));if(plans[0]?.impacts.length>=2)return ability(s,u.id,id,plans[0].x,plans[0].y);}
  else if(id==='overclock'){if(s.ops.commander==='hunter'&&s.credits[u.team]>=2000&&u.hp>25&&enemies.some(b=>E.canAttack(s,u,b)))return ability(s,u.id,id,u.x,u.y);}
  else if(['shield','turret'].includes(id)){if(s.ops.commander==='artificer'&&s.credits[u.team]>ABILITIES[id].cost+3000&&enemies.some(b=>distance(b,u)<6))return ability(s,u.id,id,targets[0].x,targets[0].y);}
  else return ability(s,u.id,id,targets[0].x,targets[0].y);
 }
 return null;
}
