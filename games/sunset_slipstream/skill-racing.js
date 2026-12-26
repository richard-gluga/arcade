import {CUPS,DIFFICULTIES} from './sunset-slipstream-tracks.js';
import {RIVALS,GATES} from './sunset-slipstream-club.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function draftStep(r,input,dt,events){
 const s=r.skill;if(!s)return;
 s.burst=Math.max(0,s.burst-dt);s.chainTime=Math.max(0,s.chainTime-dt);if(!s.chainTime)s.chain=0;
 const cars=r.rivals?.map(c=>({id:c.id,gap:c.distance-r.distance,x:c.x,active:c.finish===null}))||r.traffic.map((c,i)=>({id:i,gap:c.z-r.distance-1100,x:c.x,active:true}));
 const usable=!r.collision&&Math.abs(r.x)<1.03&&r.speed>3500&&input.throttle&&!input.brake&&s.burst===0;
 const old=cars.find(c=>c.id===s.target&&c.active);
 if(usable&&s.charge>=1&&old&&old.gap>0&&old.gap<8500&&Math.abs(old.x-r.x)>.3){s.burst=2.2;s.charge=0;s.target=-1;s.slings=Math.min(9999,s.slings+1);events.push('slingshot');return;}
 const target=usable?cars.filter(c=>c.active&&c.gap>650&&c.gap<6800&&Math.abs(c.x-r.x)<.28).sort((a,b)=>a.gap-b.gap)[0]:null;
 if(target){if(s.target!==target.id){s.target=target.id;s.charge=0;}const was=s.charge;s.charge=clamp(s.charge+dt,0,1);if(was<1&&s.charge===1)events.push('draft-ready');}
 else if(!(s.charge===1&&usable&&old&&old.gap>0&&old.gap<8500)){s.charge=Math.max(0,s.charge-dt*.85);if(!s.charge)s.target=-1;}
}
export function cleanPass(r,events){
 const s=r.skill;if(!s||r.collision||Math.abs(r.x)>1.03)return;
 s.cleanPasses=Math.min(9999,s.cleanPasses+1);s.chain=Math.min(5,s.chain+1);s.chainTime=7;s.bestChain=Math.max(s.bestChain,s.chain);r.score=Math.min(9999999,r.score+(s.chain-1)*100);if(s.chain>1)events.push('combo');
}
export function skillAfter(r,input,dt,events,oldDistance){
 const s=r.skill;if(!s)return;
 if(events.includes('crash')){s.hits=Math.min(9999,s.hits+1);s.charge=0;s.burst=0;s.chain=0;s.chainTime=0;}
 if(Math.abs(r.x)>1.05){s.offroad=Math.min(86400,s.offroad+dt);s.chain=0;s.chainTime=0;s.charge=0;}
 if(r.speed>4000&&Math.abs(r.x)<1.03&&!r.collision&&r.dynamics&&Math.abs(r.dynamics.yaw)>.08)s.drift=Math.min(86400,s.drift+dt);
 if(r.mode==='license'&&r.activity.id===2)for(const gate of GATES){if(oldDistance<gate.distance&&r.distance>=gate.distance){s.gates++;if(Math.abs(r.x-gate.x)<.36){s.gatesHit++;events.push('gate');}else events.push('gate-miss');}}
}
export function personality(car,r,dt,time,roadAt){
 const p=RIVALS[car.id-1],difficulty=r.mode==='career'?r.cup:r.mode==='event'?1:0;
 const bend=Math.abs(roadAt(car.distance+1100+p.look,r.track).curve),gap=car.distance-r.distance;
 const burst=r.season!==2&&p.id===5&&gap<0&&gap>-6000?1300:(time+car.id*3.7+(r.round||0)*2)%18<2.5?1250:0;
 const base=r.season===2&&r.mode==='career'?CUPS[r.cup].pace:8700+difficulty*350,scale=r.mode==='career'&&r.season===2?DIFFICULTIES[r.difficulty].pace:1;
 const target=((base+p.pace)*(1-Math.min(.32,bend*p.bend))+burst)*scale;
 car.speed=Math.max(0,Math.min(target,car.speed+dt*p.accel));
 let line=Math.sin(car.distance/26000+car.id*2)*.52;
 if(p.id===3)line=clamp(-roadAt(car.distance+1600,r.track).curve*.38,-.65,.65);
 if(p.id===2&&(r.mode!=='career'||r.cup>=3&&r.difficulty==='pro')&&gap>450&&gap<3300)line=clamp(r.x,-.68,.68);
 else if(Math.abs(gap)<2200&&Math.abs(gap)>350&&Math.abs(line-r.x)<.3)line=clamp(r.x+(car.id%2?.44:-.44),-.78,.78);
 if(r.season===2&&Math.abs(gap)<1800&&Math.abs(car.x-r.x)<.32)line=clamp(r.x+(car.x>=r.x?.48:-.48),-.78,.78);
 car.x+=clamp(line-car.x,-dt*(p.id===5?.8:.6),dt*(p.id===5?.8:.6));
}
