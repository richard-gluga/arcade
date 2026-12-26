import {footprintSize} from './orbital-footprints.js';
import {hasTech} from './orbital-research.js';

export const KINETIC=['pulse','flak','rail','siege'];
export function linkedRate(module,run) {
 const crossfire=hasTech(run,'crossfire')&&KINETIC.includes(module.type),coolant=hasTech(run,'coolant')&&module.type!=='nanites';
 if(!crossfire&&!coolant)return 1;
 const size=footprintSize(module.type);let cross=false,cool=false;
 for(const m of run?.modules||[]){
  if(!m.type||m.x===module.x&&m.y===module.y)continue;const n=footprintSize(m.type);
  const adjacent=((module.x+size===m.x||m.x+n===module.x)&&module.y<m.y+n&&m.y<module.y+size)||((module.y+size===m.y||m.y+n===module.y)&&module.x<m.x+n&&m.x<module.x+size);
  if(!adjacent)continue;if(crossfire&&KINETIC.includes(m.type))cross=true;if(coolant&&m.type==='nanites')cool=true;
  if((!crossfire||cross)&&(!coolant||cool))break;
 }
 return (cross?1.2:1)*(cool?1.15:1);
}

// These systems belong to one wave. The research snapshot never changes mid-wave.
export class ResearchSystems {
 constructor(battle,{maxHull,position}) {
  this.b=battle;this.maxHull=maxHull;this.position=position;
  this.lastHit=0;this.phoenixUsed=false;this.veilUsed=false;this.uplinkUsed=false;
  this.explosiveHits=0;this.echoes=[];this.coronaPulses=0;this.coronaTimer=0;
  this.barrierMax=hasTech(battle.techRun,'barrier')?80:hasTech(battle.techRun,'capacitor_harvest')?40:0;
 }
 has(id){return hasTech(this.b.techRun,id);}
 modifyDamage(enemy,amount,kind) {
  if(this.has('brittle')&&enemy.slow>0&&KINETIC.includes(kind))amount*=1.25;
  if(this.has('execution')&&['rail','siege'].includes(kind)&&enemy.hp<enemy.maxHp*.3)amount*=1.5;
  if(this.has('coordinated')&&enemy.marked>0&&!['drones','hiveforge'].includes(kind))amount*=1.15;
  return amount;
 }
 hit(enemy,kind,shieldBefore,secondary) {
  const b=this.b;
  if(this.has('breach')&&['rail','siege'].includes(kind))enemy.fracture=4;
  if(this.has('ionization')&&['tesla','tempest'].includes(kind))enemy.jam=.8;
  if(this.has('coordinated')&&['drones','hiveforge'].includes(kind))enemy.marked=3;
  if(this.has('chain_reaction')&&shieldBefore>0&&enemy.shield<=0&&!secondary) {
   const nearby=b.enemies.filter(e=>e!==enemy&&e.hp>0&&Math.hypot(e.x-enemy.x,e.y-enemy.y)<150)
    .sort((a,z)=>Math.hypot(a.x-enemy.x,a.y-enemy.y)-Math.hypot(z.x-enemy.x,z.y-enemy.y)||a.id-z.id).slice(0,2);
   for(const target of nearby){b.effect('chain',enemy.x,enemy.y,'#cdeaff',{tx:target.x,ty:target.y,life:.35,maxLife:.35});b.hurt(target,35,'tesla',true);}
  }
 }
 kill() {
  const b=this.b;
  if(this.has('uplink')&&!this.uplinkUsed&&b.run.kills-b.startKills>=24){this.uplinkUsed=true;b.emp++;b.effect('uplink',360,656,'#8fffe1',{radius:130,life:1,maxLife:1});b.events.push('complete');}
 }
 hullHit(amount) {
  const b=this.b;if(amount>0)this.lastHit=b.time;
  return this.has('bulkheads')?Math.min(amount,45):amount;
 }
 rescue(previousHull) {
  const b=this.b;
  if(this.has('phoenix')&&!this.phoenixUsed&&previousHull>0&&b.run.hull<=0) {
   this.phoenixUsed=true;b.run.hull=Math.ceil(this.maxHull(b.run)*.2);
   // Mark shots dead in place: an already-running projectile loop must see it too.
   for(const p of b.projectiles)if(p.hostile)p.life=0;
   b.effect('phoenix',360,656,'#ffbd80',{radius:240,life:1.2,maxLife:1.2});b.events.push('pulse');
  }
 }
 planetHit(amount) {
  const b=this.b;
  if(this.has('sanctuary')&&!this.veilUsed&&amount>0){this.veilUsed=true;b.effect('sanctuary',360,820,'#94dfff',{radius:440,life:1,maxLife:1});b.events.push('complete');return;}
  b.run.planet=Math.max(0,b.run.planet-amount);
 }
 intercepted() {if(this.has('capacitor_harvest'))this.b.barrier=Math.min(this.barrierMax,this.b.barrier+2);}
 repair(amount) {
  const b=this.b;if(b.run.hull<=0)return;
  const restored=Math.min(amount,this.maxHull(b.run)-b.run.hull);b.run.hull+=restored;
  if(this.has('overflow'))b.barrier=Math.min(this.barrierMax,b.barrier+amount-restored);
 }
 prism(source,first,damage,color) {
  if(!this.has('prism_split'))return;
  const target=this.b.enemies.filter(e=>e!==first&&e.hp>0&&!e.cloaked&&Math.hypot(e.x-first.x,e.y-first.y)<=120)
   .sort((a,z)=>Math.hypot(a.x-first.x,a.y-first.y)-Math.hypot(z.x-first.x,z.y-first.y)||a.id-z.id)[0];
  if(target){this.b.effect('beam',first.x,first.y,color,{tx:target.x,ty:target.y});this.b.hurt(target,damage*.35,'beam',true);}
 }
 impact(projectile,enemy) {
  const b=this.b,p=projectile;
  if(this.has('shrapnel')&&['missile','artillery'].includes(p.type))for(const offset of [-.7,0,.7]) {
   if(b.projectiles.length>=400)break;
   const a=-Math.PI/2+offset;
   b.projectiles.push({x:enemy.x,y:enemy.y,vx:Math.cos(a)*520,vy:Math.sin(a)*520,damage:p.damage*.25,type:'fragment',color:'#ffe0a1',life:.7,hitIds:[enemy.id]});
  }
  if(this.has('echo_shells')&&['flak','missile','artillery'].includes(p.type)&&++this.explosiveHits%4===0) {
   if(this.echoes.length<32)this.echoes.push({x:enemy.x,y:enemy.y,timer:.45,damage:p.damage*.45,radius:p.splash*.6,type:p.type});
   b.effect('echo',enemy.x,enemy.y,'#ffc888',{radius:p.splash*.6,life:.45,maxLife:.45});
  }
 }
 fieldExpired(field) {
  if(field.type!=='gravity'||!this.has('singularity'))return;
  this.b.effect('collapse',field.x,field.y,'#ddbcff',{radius:field.radius,life:.6,maxLife:.6});
  for(const enemy of [...this.b.enemies])if(enemy.hp>0&&Math.hypot(enemy.x-field.x,enemy.y-field.y)<=field.radius+enemy.radius)this.b.hurt(enemy,field.damage*3,'gravity');
 }
 overdrive() {if(this.has('corona')){this.coronaPulses=4;this.coronaTimer=1;}}
 drone(d,target,dt) {
  const b=this.b;
  if(this.has('scouts'))for(const enemy of b.enemies)if(enemy.type==='wraith'&&enemy.hp>0&&Math.hypot(d.x-enemy.x,d.y-enemy.y)<=90){enemy.revealed=1;enemy.cloaked=false;}
  if(!target&&this.has('repair_drones')&&b.run.hull>0){d.repairTimer=(d.repairTimer??2)-dt;if(d.repairTimer<=0){d.repairTimer=2;b.run.hull=Math.min(this.maxHull(b.run),b.run.hull+1);b.effect('repair',d.x,d.y,'#8de9ba',{radius:18});}}
  else d.repairTimer=2;
 }
 update(dt) {
  if(dt<=0)return;const b=this.b;
  if(this.has('barrier_regen')&&b.run.hull>0&&b.time-this.lastHit>=4)b.barrier=Math.min(this.barrierMax,b.barrier+6*dt);
  for(const e of b.enemies)for(const key of ['jam','fracture','marked','revealed'])e[key]=Math.max(0,(e[key]||0)-dt);
  for(const echo of this.echoes){echo.timer-=dt;if(echo.timer>0)continue;b.effect('burst',echo.x,echo.y,'#ffc888',{radius:echo.radius});for(const e of [...b.enemies])if(e.hp>0&&Math.hypot(e.x-echo.x,e.y-echo.y)<=echo.radius+e.radius)b.hurt(e,echo.damage,echo.type);}
  this.echoes=this.echoes.filter(e=>e.timer>0);
  if(this.coronaPulses>0){this.coronaTimer-=dt;if(this.coronaTimer<=0){this.coronaPulses--;this.coronaTimer=1;for(const e of [...b.enemies])if(e.hp>0)b.hurt(e,24,'beam');b.effect('corona',360,656,'#b7a5ff',{radius:700,life:.8,maxLife:.8});}}
 }
}
