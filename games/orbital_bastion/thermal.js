import {placementIssue} from './orbital-footprints.js';
import {hasTech} from './orbital-research.js';

export const thermalSettings=run=>({
 boost:hasTech(run,'boost_couplers')?1.65:1.5,
 grace:hasTech(run,'thermal_buffer')?4:2.5,
 heating:hasTech(run,'heat_sinks')?10.4:13,
 cooling:hasTech(run,'thermal_recovery')?22.4:16,
 ignition:hasTech(run,'refractory')?.5:1,
 explosion:hasTech(run,'firebreaks')?.5:1,
});
export const thermalHazard=(heat,exposure,burning,settings)=>{
 if(heat<60)return 0;
 return burning
  ?Math.min(4,.012*Math.pow(2,exposure/1.8)*Math.pow(heat/100,3))*settings.explosion
  :Math.min(4,.025*Math.pow(2,(heat-60)/10+Math.max(0,exposure-9)/2))*settings.ignition;
};
const key=m=>m.x+','+m.y;

// Combat-only heat and integrated random hazards. Toggling never rerolls a fuse
// or restores the warm-up allowance; cooling must remove accumulated heat load.
export class ThermalSystems{
 constructor(battle,{statsFor,position,random}){
  this.b=battle;this.statsFor=statsFor;this.position=position;this.random=random;
  this.blueprints=new Map(battle.run.modules.filter(m=>m.type&&m.type!=='core').map(m=>[key(m),{type:m.type,aim:m.aim}]));
  this.settings=thermalSettings(battle.techRun);this.enabled=false;this.states=new Map();this.sprayClock=0;this.destroyed=0;
  for(const m of battle.run.modules)if(m.type&&m.type!=='core'&&statsFor(m,battle.techRun).damage>0)
   this.states.set(key(m),{load:0,heat:0,burning:false,exposure:0,dose:0,fuse:this.fuse(),quench:0,coated:0,fireDamage:0,destroyed:false});
 }
 fuse(){return Math.max(1e-9,-Math.log(Math.max(1e-9,1-this.random())));}
 toggle(){if(this.b.ended)return false;this.enabled=!this.enabled;this.b.events.push(this.enabled?'boost':'vent');return true;}
 multiplier(){return this.enabled?this.settings.boost:1;}
 heat(s){s.heat=Math.min(100,Math.max(0,s.load-this.settings.grace)*this.settings.heating);}
 extinguish(s){s.burning=false;s.exposure=0;s.dose=0;s.fuse=this.fuse();s.quench=0;s.coated=2;this.b.events.push('extinguish');}
 destroy(m,s){
  const b=this.b,p=this.position(m);s.destroyed=true;s.burning=false;s.heat=0;this.destroyed++;
  m.type=null;m.level=0;m.aim='first';b.refreshHull();b.drones=b.drones.filter(d=>d.home!==key(m));
  b.effect('burst',p.x,p.y,'#ff8b42',{radius:62,event:'burnout',life:.8,maxLife:.8});
  b.damageHull(hasTech(b.techRun,'firebreaks')?10:20);b.events.push('burnout');
 }
 restore(m){const s=this.states.get(key(m)),blueprint=this.blueprints.get(key(m));if(!s?.destroyed||m.type!==null||!blueprint||this.b.run.hull<=0||placementIssue(this.b.run,blueprint.type,m.x,m.y))return false;
  Object.assign(m,{type:blueprint.type,level:1,aim:blueprint.aim});Object.assign(s,{load:0,heat:0,burning:false,exposure:0,dose:0,fuse:this.fuse(),quench:0,coated:3,fireDamage:0,destroyed:false});this.destroyed=Math.max(0,this.destroyed-1);this.b.cooldowns.delete(key(m));this.b.refreshHull();const p=this.position(m);this.b.effect('repair',p.x,p.y,'#ffc98b',{radius:40});this.b.events.push('build');return true;
 }
 update(dt){
  if(dt<=0||this.b.ended)return;
  const b=this.b,spec=this.settings;
  for(const s of this.states.values()){
   if(s.destroyed)continue;s.coated=Math.max(0,s.coated-dt);s.quench=Math.max(0,s.quench-dt*.2);
   // Cap stored heat so shutdown visibly cools even after prolonged boost.
   // Exposure below remains independent and continues raising the hazard.
   s.load=Math.min(spec.grace+100/spec.heating,Math.max(0,s.load+dt*(this.enabled?1:-spec.cooling/spec.heating)));this.heat(s);
  }
  this.sprayClock-=dt;const spray=this.sprayClock<=0;if(spray)this.sprayClock=.16;
  for(const m of b.run.modules){
   if(m.type!=='cooler')continue;
   const w=this.statsFor(m,b.techRun),p=this.position(m);
   const targets=b.run.modules.map(target=>({target,s:this.states.get(key(target)),p:this.position(target)}))
    .filter(v=>v.s&&!v.s.destroyed&&v.s.heat>0&&Math.hypot(v.p.x-p.x,v.p.y-p.y)<=w.range)
    .sort((a,z)=>Number(z.s.burning)-Number(a.s.burning)||z.s.heat-a.s.heat)
    .slice(0,w.targets);
   for(const {s,p:target}of targets){
    s.load=Math.max(0,s.load-w.cooling*dt/spec.heating);this.heat(s);
    if(s.burning){s.quench+=dt*(1+.25*(m.level-1));if(s.quench>=1.2)this.extinguish(s);}
    b.angles.set(key(m),Math.atan2(target.y-p.y,target.x-p.x));
    if(spray){b.effect('cooling',p.x,p.y,w.color,{tx:target.x,ty:target.y,life:.23,maxLife:.23,weapon:'cooler'});b.events.push({name:'weapon_cooler',x:p.x});}
   }
  }
  for(const m of b.run.modules){
   const s=this.states.get(key(m));if(!s||s.destroyed)continue;
   if(s.burning){
    if(s.heat<25){this.extinguish(s);continue;}
    s.exposure=Math.max(0,s.exposure+dt*(this.enabled?1:-2));
    s.fireDamage+=dt*2;if(s.fireDamage>=1){const damage=Math.floor(s.fireDamage);s.fireDamage-=damage;b.damageHull(damage);}
   }else s.exposure=s.heat<60?s.load:this.enabled?Math.max(s.load,s.exposure+dt):Math.max(s.load,s.exposure-dt*2);
   if(s.heat<40){s.dose=0;continue;}
   if(s.coated>0)continue;
   s.dose+=thermalHazard(s.heat,s.exposure,s.burning,spec)*dt;
   if(s.dose>=s.fuse){
    if(s.burning)this.destroy(m,s);
    else{s.burning=true;s.exposure=0;s.dose=0;s.fuse=this.fuse();b.events.push('fire');}
   }
  }
 }
 inspect(){const turrets=[...this.states].map(([position,s])=>({position,heat:s.heat,burning:s.burning,destroyed:s.destroyed}));return {enabled:this.enabled,boost:this.settings.boost,maxHeat:Math.max(0,...turrets.map(s=>s.heat)),fires:turrets.filter(s=>s.burning).length,destroyed:this.destroyed,turrets};}
}
