import {WORLD_EDGE} from './contract.js';
import {hidden} from './adversaries.js';
// Authored positions and clock-driven cycles need no additional save fields.
// Telegraph and collision use the same geometry and phase on every device.
export const FROGS=[
  {x:144,z:128,angle:.7,offset:0},{x:186,z:184,angle:1.4,offset:3},
  {x:203,z:146,angle:-1.4,offset:6},{x:-173,z:184,angle:-.8,offset:2},
];
export const THORNS=[{x:150,z:-116,r:3.6},{x:195,z:-159,r:4},{x:-144,z:135,r:4.2},{x:-173,z:151,r:4.6},{x:-198,z:183,r:3.8},{x:-198,z:-187,r:4}];
export const GUSTS=[{x:-140,z:-145,r:7,angle:1.2,offset:0},{x:-177,z:-178,r:7,angle:.6,offset:4},{x:182,z:-169,r:6,angle:2.3,offset:7},{x:-207,z:163,r:6,angle:-.7,offset:2}];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function frogPhase(s,p){const t=(s.world.elapsed+p.offset)%10;return t<2?'warning':t<2.65?'strike':'rest';}
export function gustPhase(s,p){const t=(s.world.elapsed+p.offset)%12;return t<2?'warning':t<6?'gust':'rest';}
export function inTongue(r,p,margin=0){const x=r.x-p.x,z=r.z-p.z,along=x*Math.sin(p.angle)+z*Math.cos(p.angle),across=x*Math.cos(p.angle)-z*Math.sin(p.angle);return along>1-margin&&along<10+margin&&Math.abs(across)<1.2+margin;}
export const inThorns=s=>!!s.run&&!hidden(s)&&THORNS.some(p=>distance(s.run,p)<p.r);
export function frontierWarning(s){const r=s.run;if(!r||hidden(s))return null;
 const frog=FROGS.find(p=>inTongue(r,p,2)&&frogPhase(s,p)!=='rest');if(frog)return {kind:'frog',text:'Frog tongue! Fly sideways out of the striped lane.'};
 if(inThorns(s))return {kind:'thorn',text:'Prickly brambles! Follow the gaps around the purple thorns.'};
 const gust=GUSTS.find(p=>distance(r,p)<p.r+2&&gustPhase(s,p)!=='rest');if(gust)return {kind:'gust',text:gustPhase(s,gust)==='warning'?'Ribbons rising! A gust is coming. Wait outside the ring.':'Strong crosswind! Dash to resist, or wait outside the ring.'};return null;
}
export function tickFrontier(s,dt,{boost=false,hurt}){const r=s.run;if(!r||hidden(s))return;
 for(const p of FROGS)if(frogPhase(s,p)==='strike'&&inTongue(r,p))hurt('Boing! A frog tongue. Fly sideways when the striped lane lights up.');
 if(inThorns(s)){r.energy=Math.max(0,r.energy-dt*18);hurt('A prickly brush! Fly around the purple brambles.');}
 const resistance=(1-s.training.skills.weather*.2)*(boost?.25:1);
 for(const p of GUSTS)if(gustPhase(s,p)==='gust'&&distance(r,p)<p.r){r.x=Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,r.x+Math.sin(p.angle)*dt*5*resistance));r.z=Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,r.z+Math.cos(p.angle)*dt*5*resistance));}
}
