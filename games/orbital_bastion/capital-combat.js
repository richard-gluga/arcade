import {targetable} from './enemies.js';
import {footprintSize} from './orbital-footprints.js';

// All delayed attacks are wave-local. A charging emitter follows the ship,
// retains its marked world target, and cannot fire after burnout or battle end.
export class CapitalSystems{
 constructor(battle){this.b=battle;this.charges=new Map();}
 fire(m,w,p,targets,angle){const b=this.b,e=targets[0],key=m.x+','+m.y;
  if(w.capital==='helix')for(let i=0;i<2;i++){
   const target=targets[i]||e,side=(i?1:-1)*18,origin={x:p.x-Math.sin(angle)*side,y:p.y+Math.cos(angle)*side};
   b.hurt(target,w.damage,m.type);b.effect('capitalBeam',origin.x,origin.y,w.color,{tx:target.x,ty:target.y,weapon:m.type,life:.32,maxLife:.32,side:i});
  }
  if(w.capital==='starfall')for(let i=0;i<w.shots;i++){
   const target=targets[i%targets.length],spread=(i-2)*.28;
   b.projectiles.push({x:p.x+(i-2)*19,y:p.y-25,vx:Math.cos(angle+spread)*w.speed,vy:Math.sin(angle+spread)*w.speed,damage:w.damage,type:m.type,color:w.color,target:target.id,speed:w.speed,splash:w.splash,homing:true,life:5});
  }
  if(w.capital==='riftsun'){
   b.effect('riftCollapse',e.x,e.y,w.color,{radius:w.splash,weapon:m.type,life:1.1,maxLife:1.1});
   b.effect('capitalBeam',p.x,p.y,w.color,{tx:e.x,ty:e.y,weapon:m.type,life:.5,maxLife:.5});
   const center={x:e.x,y:e.y};for(const target of [...b.enemies])if(target.hp>0&&Math.hypot(target.x-center.x,target.y-center.y)<=w.splash+target.radius)b.hurt(target,w.damage,m.type);
   b.fields.push({type:'riftsun',...center,radius:w.splash,damage:w.damage*.03,life:4,maxLife:4,tick:0,color:w.color});if(b.fields.length>48)b.fields.shift();
  }
  if(w.capital==='dawnstar'){
   this.charges.set(key,{module:m,stats:w,target:{x:e.x,y:e.y},remaining:.9,duration:.9});
   b.events.push('charge');
  }
 }
 update(dt){const b=this.b;if(b.ended||b.run.hull<=0)return;
  for(const [key,charge]of this.charges){const {module:m,stats:w,target}=charge;
   if(m.type!=='dawnstar'){this.charges.delete(key);continue;}
   charge.remaining-=dt*b.fireRate()*b.doctrines.rate(m);if(charge.remaining>0)continue;this.charges.delete(key);
   const p=b.position(m),a=Math.atan2(target.y-p.y,target.x-p.x),end={x:p.x+Math.cos(a)*w.range,y:p.y+Math.sin(a)*w.range};
   const inside=(v,r=0)=>{const dx=v.x-p.x,dy=v.y-p.y,along=dx*Math.cos(a)+dy*Math.sin(a);return along>=0&&along<=w.range&&Math.abs(dx*Math.sin(a)-dy*Math.cos(a))<=38+r;};
   for(const e of [...b.enemies])if(targetable(e)&&inside(e,e.radius))b.hurt(e,w.damage,m.type);
   for(const shot of b.projectiles)if(shot.hostile&&inside(shot))shot.life=0;
   b.effect('capitalBeam',p.x,p.y,w.color,{tx:end.x,ty:end.y,weapon:m.type,radius:38,life:.85,maxLife:.85});
   b.effect('stellarNova',p.x,p.y,w.color,{radius:footprintSize(m.type)*30,life:1,maxLife:1});
   b.events.push({name:'weapon_dawnstar',x:p.x});
  }
 }
}
