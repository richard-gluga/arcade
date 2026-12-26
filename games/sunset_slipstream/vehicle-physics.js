import {CARS,newBuild,vehicleSpec} from './sunset-slipstream-garage.js';
import {driveVehicle as legacyDrive,freshDynamics} from './vehicle-physics-v1.js';
export {freshDynamics};
export const ROUGHNESS=[.22,.88,.12,.68,.46,.3,.9,.08,.6,.18,.38,.82,.42,.7,.05,.24,.54,.58];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const arcadeBuild=newBuild();
export function driveVehicle(run,input,dt,road,grade){
 if(run.handling!==2)return legacyDrive(run,input,dt,road,grade);
 const b=run.vehicle||arcadeBuild,c=CARS[b.car],p=b.fitted,t=b.tune,s=vehicleSpec(b),d=run.dynamics;
 const steering=clamp(input.steer||0,-1,1),throttle=input.brake?0:clamp(Number(input.throttle)||0,0,1),pedal=clamp(Number(input.brake)||0,0,1);
 const manual=!!input.boost&&run.boost>0&&run.speed>2500&&Math.abs(run.x)<1.08&&!input.brake;
 const boosting=manual||run.skill?.burst>0&&Math.abs(run.x)<1.08&&!input.brake;
 const demand=boosting?1:throttle,pace=run.speed/9800,rough=ROUGHNESS[run.track]||0;
 d.spool+=(demand-d.spool)*(1-Math.exp(-dt*(Math.max(.6,4-p.turbo*.6)+p.ecu*.7)));
 const surface=[10,16].includes(run.track)?.86:1;
 const grip=surface*Math.max(.55,s.grip*(1+t.suspension*.025-rough*Math.max(0,t.suspension)*.065+rough*Math.max(0,-t.suspension)*.025)+s.wing*pace*pace*.045);
 const requested=s.acceleration*(1-p.turbo*.12*(1-d.spool))*(boosting?1.12:1);
 const traction=s.traction*(.8+Math.min(.7,pace*.6));
 const rawSpin=demand?clamp((requested-traction)/traction,0,1):0;
 d.spin=rawSpin*(1-t.traction*.42);
 const acceleration=(t.traction===2?Math.min(requested,traction):requested*(1-rawSpin*(t.traction===1?.28:.16)))*(1-d.spin*.15);
 d.lock=input.brake&&!t.abs?clamp((s.braking/13500-1)*.24+pace*.22+Math.abs(steering)*.26,0,.85):0;
 const tireBraking=clamp(grip,.65,1.55),biasPenalty=Math.abs(t.brakeBias)*.02;
 const braking=s.braking*tireBraking*(1-biasPenalty)*(1-d.lock*.45);
 const max=s.top*(boosting?12600/9800:1);
 run.speed=clamp(run.speed+(input.brake?-braking*pedal:demand?acceleration*demand:-2200)*dt-grade*2400*dt,0,max);
 if(Math.abs(run.x)>1.05)run.speed=Math.max(Math.min(run.speed,2800/s.offroad),run.speed-10000*s.offroad*dt);
 // Wheel angle responds before the mass of the car changes direction. Lateral
 // velocity survives release/countersteer and is saved with the rest of the run.
 d.steer+=(steering-d.steer)*(1-Math.exp(-s.response*1.45*dt));
 const rolling=clamp(run.speed/2500,0,1);
 const cornerLoad=pace*pace*(Math.abs(road.curve)*.55+Math.abs(d.steer)*.85);
 const loss=clamp(cornerLoad-grip*1.04,0,.95);
 const understeer=(c.drive==='FF'?.13:c.drive==='AWD'?.065:.02)*demand+Math.max(0,t.differential)*.035*demand;
 const turnGrip=(1-loss*.5)*(1-understeer)*(1-d.lock*.72);
 const rearBrake=pedal*(.75+Math.max(0,-t.brakeBias)*.24);
 const lift=(c.drive==='MR'||c.drive==='RR')&&!demand&&!pedal?pace*.23:0;
 const targetYaw=clamp(d.steer*rolling*pace*(.025+s.rear*(.16+d.spin*1.25+loss*.95+lift+rearBrake)+d.lock*.22)/(1+s.wing*.18),-2,2);
 const countersteer=steering*d.yaw<-.015;
 d.yaw+=(targetYaw-d.yaw)*(1-Math.exp(-dt*(3+grip)*(countersteer?1.65:1)));
 const target=d.steer*(1.1+pace*1.05)*turnGrip*(1+t.steering*.055)*rolling+d.yaw*pace*.85;
 const drift=road.curve*pace*pace*.65/grip;
 const response=s.response*.65*grip/Math.sqrt(s.mass/1220)*(1-loss*.5);
 d.lateral+=(clamp(target-drift,-8,8)-d.lateral)*(1-Math.exp(-dt*response));
 if(run.speed<150){d.lateral*=Math.exp(-dt*18);d.yaw*=Math.exp(-dt*12);}
 run.x=clamp(run.x+d.lateral*rolling*dt,-1.8,1.8);
 d.slip=clamp((loss*.7+d.spin*.35+d.lock*.55+Math.abs(d.yaw)*1.3+Math.abs(target-drift-d.lateral)*pace*.065)*rolling,0,1);
 run.speed=Math.max(0,run.speed-(loss*pace*800+Math.abs(d.yaw)*450+Math.abs(d.lateral)*d.slip*130)*dt);
 run.boost=clamp(run.boost+(manual?-28/(1+p.cooling*.1):s.recharge)*dt,0,100);
 return boosting;
}
