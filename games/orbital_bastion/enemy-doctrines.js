// Expansion encounters: combat clocks and randomness only; nothing is saved.
const key=m=>m.x+','+m.y;
const energy=new Set(['beam','tesla','plasma','gravity','cryo','helix','tempest','riftsun','dawnstar']);
export class EnemyDoctrines{
 constructor(battle,position){this.b=battle;this.position=position;this.jammed=new Map();}
 update(dt){for(const [id,time]of this.jammed)if(time<=dt)this.jammed.delete(id);else this.jammed.set(id,time-dt);}
 rate(m){return this.jammed.has(key(m))?.5:1;}
 damage(e,amount,kind){return e.type==='mirror'&&energy.has(kind)===(Math.floor(e.t/3)%2===0)?amount*.35:amount;}
 shieldNetwork(e){
  const b=this.b,capacity=60*b.difficulty.shield;
  const targets=b.enemies.filter(v=>v!==e&&v.hp>0&&!v.boss&&Math.hypot(v.x-e.x,v.y-e.y)<165)
   .sort((a,z)=>a.shield-z.shield).slice(0,3);
  for(const v of targets){v.maxShield=Math.max(v.maxShield,v.baseShield+capacity);v.shield=Math.min(v.maxShield,v.shield+capacity*.6);b.effect('repairLink',e.x,e.y,'#9ceaff',{tx:v.x,ty:v.y,life:.6,maxLife:.6});}
 }
 resolve(e,charge){
  const b=this.b;
  if(charge.kind==='jump'){
   b.effect('phase',e.x,e.y,e.color,{radius:35});e.x=charge.targets[0].x;e.y=charge.targets[0].y;
   b.effect('phase',e.x,e.y,e.color,{radius:42});b.events.push('phase');return true;
  }
  if(charge.kind==='jam'){
   for(const target of charge.targets){const m=b.moduleAt(target.x,target.y);if(m&&m.type&&m.type!=='core')this.jammed.set(key(m),e.boss?5:4);
    b.effect('hostileBeam',e.x,e.y,'#f4d582',{tx:target.x,ty:target.y,life:.4,maxLife:.4});}
   b.events.push('jam');return true;
  }
  if(charge.kind==='siphon'){
   const amount=e.boss?40:24,stolen=Math.min(b.barrier,amount);b.barrier-=stolen;
   const before=b.run.planet;if(!stolen)b.damagePlanet(e.boss?5:3);
   e.hp=Math.min(e.maxHp,e.hp+(stolen||Math.max(0,before-b.run.planet)*8));
   b.effect('hostileBeam',e.x,e.y,'#9de6bd',{tx:360,ty:760,life:.65,maxLife:.65});b.events.push('siphon');return true;
  }
  return false;
 }
 advance(e){
  const b=this.b,approach=e.approach||0;if(e.y<approach+60)return;
  if(['aegis','disruptor','leech','vortex'].includes(e.type)&&e.y>approach+260&&e.t<26)e.y=approach+260;
  if(e.type==='aegis'&&e.ability<=0){this.shieldNetwork(e);e.ability=4;}
  if(e.type==='blink'&&e.y>approach+120&&!e.charge&&e.ability<=0){
   b.charge(e,'jump',1.1);e.charge.targets=[{x:Math.max(b.arena.left+55,Math.min(b.arena.right-55,e.x+(e.x<360?130:-130))),y:Math.min(approach+500,e.y+65)}];e.ability=5;
  }
  if(e.type==='disruptor'&&e.y>approach+180&&!e.charge&&e.ability<=0){b.charge(e,'jam',1.8);e.ability=7;}
  if(e.type==='leech'&&e.y>approach+180&&!e.charge&&e.ability<=0){b.charge(e,'siphon',2);e.ability=8;}
  if(!e.boss||e.y<approach+200||e.charge||e.ability>0)return;
  if(e.type==='glacier'){
   this.shieldNetwork(e);const live=b.enemies.filter(v=>v.hp>0&&v.owner===e.id).length;
   for(let i=0;i<Math.min(e.stage===2?3:2,8-live);i++)b.summon('blink',e.x+(i-1)*40,e.y+35,e.id);
   e.ability=e.stage===2?5:7;b.events.push('deploy');
  }
  if(e.type==='tempest'){b.charge(e,'jam',e.stage===2?1.4:2,e.stage===2?3:2);e.ability=e.stage===2?6:8;}
  if(e.type==='maw'){b.charge(e,'siphon',e.stage===2?1.5:2.3);e.ability=e.stage===2?6:9;}
  if(e.type==='nexus'){
   e.cycle=(e.cycle||0)+1;const kind=e.stage===2&&e.cycle%3===0?'siphon':e.cycle%2?'jam':'beam';
   b.charge(e,kind,e.stage===2?1.6:2.2,kind==='siphon'?1:3);e.ability=e.stage===2?5:7;
   const live=b.enemies.filter(v=>v.hp>0&&v.owner===e.id).length;if(live<6)b.summon(e.stage===2?'mirror':'aegis',e.x,e.y+50,e.id);
  }
 }
 deflect(p){
  if(p.hostile||p.deflected)return;
  const e=this.b.enemies.find(e=>e.hp>0&&['vortex','maw'].includes(e.type)&&Math.hypot(e.x-p.x,e.y-p.y)<(e.boss?140:100));
  if(!e)return;p.deflected=true;const a=Math.atan2(p.vy,p.vx)+(p.x<e.x?-.45:.45),speed=Math.hypot(p.vx,p.vy);p.vx=Math.cos(a)*speed;p.vy=Math.sin(a)*speed;
  this.b.effect('disrupt',p.x,p.y,e.color,{radius:12,life:.2,maxLife:.2});
 }
}
