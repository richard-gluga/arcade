import {hullCapacity} from './orbital-hull.js';
import {combatTier} from './orbital-endless.js';
import {assaultFor} from './endless.js';
import {footprintCenter} from './orbital-footprints.js';
import {supportImpact} from './support-config.js';
import {hasTech} from './orbital-research.js';
import {thermalSettings} from './thermal.js';

export const DIFFICULTY_LEVELS=Object.freeze({
 easy:Object.freeze({name:'Easy',health:.5}),
 normal:Object.freeze({name:'Normal',health:1}),
 hard:Object.freeze({name:'Hard',health:1.3}),
});
export const difficultyLevel=run=>DIFFICULTY_LEVELS[Object.hasOwn(DIFFICULTY_LEVELS,run?.difficulty)?run.difficulty:'normal'];

// Sustained DPS is paper damage against one unarmored target. Effective DPS is
// a conservative fleet estimate, not a promise of actual damage: coverage,
// armor, wasted shots and target selection still matter in battle.
export function analyzeFleet(run,statsFor){
 const mounted=run.modules.filter(m=>m.type&&m.type!=='core');
 const has=type=>mounted.some(m=>m.type===type),tech=id=>hasTech(run,id);
 let sustainedDps=0,effectiveDps=0,repairPerSecond=0,control=0,pointDefense=0;const coolers=[];
 const weapons=[];
 for(const module of mounted){
  const w=statsFor(module,run);
  if(w.cooling){coolers.push({module,stats:w});continue;}
  if(w.repair){repairPerSecond+=Math.round(w.repair)/w.rate;continue;}
  let dps=w.damage/w.rate*(w.shots||1);
  if(w.drones)dps*= ((w.fighters||2)+Number(tech('swarm'))+Number(tech('machine_intellect')))*(tech('wings')?1.3:1);
  let output=dps;
  if(w.chain){let retention=1;for(let jump=1;jump<((w.jumps||4)+(tech('conductors')?2:0));jump++){retention*=tech('conductors')?.85:(w.retention||.75);output+=dps*retention*Math.pow(.7,jump);}}
  else if(w.pierce)output*=module.type==='dawnstar'?2:module.type==='siege'?1.45:1.3;
  else if(w.splash)output*=1+Math.min(1.1,w.splash/140);
  if(w.capital==='riftsun'){output*=1.12;control+=.06;}
  if(w.field)output*=w.field==='plasma'?3.4:3;
  if(w.intercept){output*=.65;pointDefense+=6/w.rate;}
  if(w.slow||w.field==='gravity')control+=tech('absolute_zero')?.09:.06;
  if(module.type==='pulse'&&tech('flechettes'))output*=1.15;
  if(['rail','siege'].includes(module.type)&&tech('execution'))output*=1.12;
  if(module.type==='beam'&&tech('prism_split'))output*=1.2;
  if(['flak','missile','artillery'].includes(module.type)&&tech('echo_shells'))output*=1.08;
  if(['missile','artillery'].includes(module.type)&&tech('shrapnel'))output*=1.15;
  if(w.field==='gravity'&&tech('singularity'))output*=1.2;
  if(['pulse','flak','rail','siege'].includes(module.type)&&tech('brittle')&&(has('cryo')||has('gravity')))output*=1.1;
  if(module.type!=='drones'&&tech('coordinated')&&has('drones'))output*=1.08;
  // Long-range batteries have more firing time before enemies reach the hull.
  output*=Math.max(.85,Math.min(1.3,.85+(w.range-290)/870));
  sustainedDps+=dps;effectiveDps+=output;
  weapons.push({key:module.x+','+module.y,...footprintCenter(module),type:module.type,level:module.level,dps,effectiveDps:output});
 }
 // Support enhances a fighting fleet; repair bays alone are not weapons.
 const supportDps=Math.min(effectiveDps*.18,repairPerSecond*3+pointDefense*.3);
 effectiveDps=effectiveDps*(1+Math.min(.24,control))+supportDps;
 const heat=thermalSettings(run),safeDuty=heat.grace/(heat.grace+7)*(hasTech(run,'heat_sinks')?1.15:1)*(hasTech(run,'thermal_recovery')?1.15:1);
 // Budget modest, sustainable bursts, never uninterrupted +50% fire. Nearby
 // suppression increases usable uptime, bounded by the array's target count.
 let coolingCoverage=0;
 for(const {module,stats}of coolers){const reachable=weapons.filter(w=>Math.hypot(w.x-module.x,w.y-module.y)*54<=stats.range).length;coolingCoverage+=Math.min(stats.targets,reachable)*Math.min(1,stats.cooling/heat.heating);}
 const duty=Math.min(.65,safeDuty+Math.min(1,coolingCoverage/Math.max(1,weapons.length))*.35);
 const overdriveDps=sustainedDps*heat.boost,overdriveAllowance=1+(heat.boost-1)*duty;
 effectiveDps*=overdriveAllowance;
 const summons=supportImpact(run,effectiveDps);effectiveDps+=summons.total;
 return {summonImpact:summons.total,overdriveDps,overdriveAllowance,coolingCoverage,turrets:mounted.length,offensiveTurrets:weapons.length,sustainedDps,effectiveDps,repairPerSecond,supportDps,weapons};
}

export function planDifficulty(run,statsFor){
 const wave=run.wave,tier=combatTier(wave),assault=assaultFor(run),fleet=analyzeFleet(run,statsFor),level=difficultyLevel(run);
 const expectedDps=90+20*Math.pow(tier-1,1.4);
 // Never soften the campaign floor for an empty, damaged or neglected ship.
 // Sublinear response leaves a real advantage for every additional upgrade.
 const adaptation=Math.pow(Math.max(1,fleet.effectiveDps/expectedDps),.65);
 const baseCount=Math.min(100,10+tier*4),count=Math.min(120,Math.ceil(baseCount*(assault?.count||1)*Math.min(1.45,Math.pow(adaptation,.3))));
 const health=(1+.14*(tier-1)+.006*Math.pow(tier-1,2))*Math.max(1,adaptation/(count/baseCount))*(assault?.health||1);
 // Large hulls retain a durability advantage; enemy hull damage rises more
 // slowly than their extra capacity, preventing empty-deck HP from erasing risk.
 const hullPressure=Math.pow(Math.max(1,hullCapacity(run)/1040),.35);
 // Apply the chosen health modifier after fleet adaptation. Shields, enemy
 // counts, damage, rewards and spawn timing keep the existing Normal balance.
 return {wave,tier,assault:assault?.id||null,fleet,expectedDps,adaptation,count,health:health*level.health,hullPressure,level:level.name.toLowerCase(),healthModifier:level.health,
  bossHealth:(.8+tier*.12)*adaptation*(assault?.health||1)*level.health,
  shield:Math.sqrt(health)*(assault?.shield||1),
  interval:Math.max(.2,.82-tier*.016)/Math.min(1.25,Math.pow(adaptation,.2)),
 };
}
