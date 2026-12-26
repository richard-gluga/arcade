import {step as legacyStep,retireRace as legacyRetire} from './sunset-slipstream-v6/core.js';
import {freshSkill,LICENSES,EVENTS,RIVALS,loanerBuild,GHOST_STEPS} from './sunset-slipstream-club.js';
import {draftStep,cleanPass,skillAfter,personality} from './skill-racing.js';
import {newBuild,validBuild} from './sunset-slipstream-garage.js';
import {driveVehicle,freshDynamics} from './vehicle-physics.js';
import {TRACKS,CUPS,raceLaps,DIFFICULTIES} from './sunset-slipstream-tracks.js';
export const SEGMENT = 200, SEGMENTS = 2700, LENGTH = SEGMENT * SEGMENTS;
export const MAX_SPEED = 9800, BOOST_SPEED = 12600, PLAYER_Z = 1100;
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
export const mix = (a, b, t) => a + (b - a) * t;
export const mod = (n, m) => ((n % m) + m) % m;
export const STAGES = ['PALM COAST', 'RED ROCK PASS', 'SUNSET BAY'];
export function roadAt(z, track = null) {
  if(track!==null){const route=TRACKS[track],t=mod(z,route.length)/route.length*Math.PI*2,[a,b,c,d]=route.curves,[e,f,g,h]=route.hills;return {curve:Math.sin(t*a)*c+Math.sin(t*b)*d,y:(1-Math.cos(t*e))*g+Math.sin(t*f)*h};}
  const i = mod(z / SEGMENT, SEGMENTS);
  // Smooth periodic curves and hills meet at the finish without a seam.
  const t = i / SEGMENTS * Math.PI * 2;
  return { curve: Math.sin(t * 7) * .72 + Math.sin(t * 3) * .48, y: (1 - Math.cos(t * 5)) * 1050 + Math.sin(t * 2) * 650 };
}
export const zoneAt = z => Math.min(2, Math.floor(mod(z, LENGTH) / (LENGTH / 3)));
export function newRun(mode = 'arcade') {
  return { season:2, mode, distance: 0, x: 0, speed: 0, time: 32, elapsed: 0, score: 0, passed: 0, checkpoint: 0, boost: 100, collision: 0, status: 'racing', ...(['arcade','cruise'].includes(mode)?{handling:2,dynamics:freshDynamics()}:{}), skill:freshSkill(), traffic: Array.from({length: 36}, (_, i) => ({ z: 15000 + i * 14300, x: [-.67, 0, .67][i % 3], speed: 3600 + (i * 733 % 2500), color: i % 5, passed: false })) };
}
export function step(run, input, dt) {
  if(run.season!==2)return legacyStep(run,input,dt);
  const events = [];
  if (run.status !== 'racing' || !Number.isFinite(dt) || dt <= 0) return events;
  dt = Math.min(.05, dt);
  draftStep(run,input,dt,events);
  if(run.vehicle||run.handling===2){const road=roadAt(run.distance+PLAYER_Z,run.track??null),grade=run.vehicle?(roadAt(run.distance+PLAYER_Z+600,run.track).y-road.y)/600:0;driveVehicle(run,input,dt,road,grade);}else{
  const steering = clamp(input.steer || 0, -1, 1);
  const manual = !!input.boost && run.boost > 0 && run.speed > 2500 && Math.abs(run.x) < 1.08 && !input.brake;
  const boost=manual||run.skill?.burst>0&&Math.abs(run.x)<1.08&&!input.brake;
  const upgrades=run.upgrades||{engine:0,gearbox:0,nitro:0};
  const max = (boost ? BOOST_SPEED : MAX_SPEED)*(1+upgrades.gearbox*.03);
  const acceleration = input.brake ? -15500*Math.min(1,Number(input.brake)) : input.throttle || boost ? 4400*(1+upgrades.engine*.1)*(boost?1:Math.min(1,Number(input.throttle))) : -2200;
  run.speed = clamp(run.speed + acceleration * dt, 0, max);
  if (Math.abs(run.x) > 1.05) run.speed = Math.max(Math.min(run.speed,2800), run.speed - 10000 * dt);
  const pace = run.speed / MAX_SPEED;
  run.x = clamp(run.x + steering * dt * (1.1 + pace * 1.05) - roadAt(run.distance + PLAYER_Z,run.track??null).curve * pace * pace * dt * .65, -1.8, 1.8);
  run.boost = clamp(run.boost + (manual ? -28 : 9*(1+upgrades.nitro*.2)) * dt, 0, 100);
  }
  run.collision = Math.max(0, run.collision - dt);
  const old = run.distance;
  run.distance += run.speed * dt;
  run.elapsed = Math.min(86400, run.elapsed + dt);
  run.score = Math.min(9999999, run.score + run.speed * dt / 100);
  if (run.mode === 'arcade') run.time = Math.max(0, run.time - dt);
  for (const car of run.traffic) {
    const before = car.z - old - PLAYER_Z;
    car.z += car.speed * dt;
    const gap = car.z - run.distance - PLAYER_Z;
    if (!run.collision && before > -260 && gap < 280 && gap > -280 && Math.abs(car.x - run.x) < .24) {
      run.speed *= .38; run.collision = 1.2; run.x = clamp(run.x + (run.x >= car.x ? .19 : -.19), -1.8, 1.8); events.push('crash');
    }
    if (before >= 0 && gap < 0 && !car.passed) {
      car.passed = true; run.passed++; run.score = Math.min(9999999, run.score + (run.collision ? 25 : 150));
      if (!run.collision){events.push('pass');cleanPass(run,events);}
    }
    if (gap < -4000) { car.z += 540000; car.passed = false; }
  }
  if(run.rivals){
    const before=run.rivals.map(c=>c.distance-old);
    advanceRivals(run,dt,run.elapsed);
    for(const car of run.rivals){const gap=car.distance-run.distance;if(!run.collision&&car.finish===null&&Math.abs(gap)<290&&Math.abs(car.x-run.x)<.24){run.speed*=.48;run.collision=1.2;events.push('crash');}}
    for(const [i,car]of run.rivals.entries())if(before[i]>=0&&car.distance<run.distance&&!run.collision){cleanPass(run,events);events.push('pass');}
  }
  skillAfter(run,input,dt,events,old);
  if(run.activity){stepActivity(run,input,dt,old,events);return events;}
  if(run.mode==='career'){
    const laps=raceLaps(run),lap=Math.min(laps,Math.floor(run.distance/TRACKS[run.track].length));
    if(lap>run.checkpoint){run.checkpoint=lap;if(lap<laps)events.push('lap');}
    if(run.distance>=raceLength(run)){run.finish=run.elapsed-dt+(raceLength(run)-old)/Math.max(.000001,run.distance-old)*dt;run.distance=raceLength(run);run.status='won';finishOrder(run);events.push('finish');}
    else if(run.elapsed>=900){retireRace(run);events.push('timeout');}
    return events;
  }
  const checkpoint = Math.floor(run.distance / (LENGTH / 3));
  if (checkpoint > run.checkpoint) {
    run.checkpoint = checkpoint;
    if (run.mode === 'arcade' && checkpoint < 3) { run.time += 25; run.score += 1000; events.push('checkpoint'); }
  }
  if (run.mode === 'arcade' && run.distance >= LENGTH) {
    run.distance = LENGTH; run.status = 'won'; run.score += Math.floor(run.time * 100) + 3000; events.push('finish');
  } else if (run.mode === 'arcade' && run.time === 0) { run.status = 'lost'; events.push('timeout'); }
  // Free drive is a bounded three-stage outing as well, with no time pressure.
  if (run.mode === 'cruise' && run.distance >= LENGTH) { run.distance = LENGTH; run.status = 'won'; events.push('finish'); }
  run.score = Math.min(9999999, run.score);
  return events;
}

export const raceLength=run=>run.activity?run.activity.length:run.mode==='career'?TRACKS[run.track].length*raceLaps(run):LENGTH;
export function newCareerRun(cup,round,build=newBuild(),difficulty='sport'){
  const vehicle=validBuild(build)?structuredClone(build):null,upgrades=vehicle?Object.fromEntries(['engine','gearbox','nitro'].map(k=>[k,vehicle.fitted[k]])):build;
  const run=newRun('career');run.traffic=[];if(!vehicle){delete run.skill;delete run.season;}
  return {...run,...(vehicle?{difficulty:Object.hasOwn(DIFFICULTIES,difficulty)?difficulty:'sport'}:{}),track:CUPS[cup].tracks[round],cup,round,...(vehicle?{vehicle,handling:2,dynamics:freshDynamics()}:{}),upgrades:{...upgrades},rivals:Array.from({length:5},(_,i)=>({id:i+1,distance:700+(4-i)*550,x:[-.62,0,.62,-.62,.62][i],speed:0,finish:null})),finish:null,order:[],settled:false};
}
function advanceRivals(run,dt,time){
  const length=raceLength(run);
  for(const car of run.rivals){
    if(car.finish!==null)continue;
    if(run.skill)personality(car,run,dt,time,roadAt);else{
    const bend=Math.abs(roadAt(car.distance+PLAYER_Z,run.track).curve);
    const cruise=8650+run.cup*500+(5-car.id)*190;
    const burst=(time+car.id*3.7+run.round*2)%18<2.5?1550:0;
    const target=cruise*(1-Math.min(.26,bend*.15))+burst;
    car.speed=Math.min(target,car.speed+dt*(3900+car.id*160));
    let line=Math.sin(car.distance/26000+car.id*2)*.56;
    // Nearby rivals choose a different line from the player instead of driving through it.
    if(Math.abs(car.distance-run.distance)<2200&&Math.abs(car.distance-run.distance)>350&&Math.abs(line-run.x)<.3)line=Math.max(-.78,Math.min(.78,run.x+(car.id%2?.42:-.42)));
    car.x+=clamp(line-car.x,-dt*.6,dt*.6);
    }
    const old=car.distance;car.distance=Math.min(length,old+car.speed*dt);
    if(car.distance===length){car.finish=time-dt+(length-old)/Math.max(1,car.speed);car.speed=0;}
  }
}
function finishOrder(run){
  let time=run.elapsed;
  // Complete the remaining AI racers using the same pace model, so their points
  // reflect their finish order even when the player crosses the line first.
  while(run.rivals.some(r=>r.finish===null)&&time<run.elapsed+180){time+=.05;advanceRivals(run,.05,time);}
  run.order=[{id:0,finish:run.finish},...run.rivals].sort((a,b)=>(a.finish??Infinity)-(b.finish??Infinity)||a.id-b.id).map(r=>r.id);
}
export function retireRace(run){if(run.season!==2)return legacyRetire(run);if(!run.rivals||run.status!=='racing')return false;run.status='lost';run.finish=null;finishOrder(run);return true;}
export function racePosition(run){
  if(run.order?.length)return run.order.indexOf(0)+1;
  return 1+run.rivals.filter(car=>car.finish!==null||car.distance>run.distance).length;
}

export function newClubRun(mode,id,build=newBuild(),round=0){
  const track=mode==='license'?LICENSES[id].track:mode==='event'?EVENTS[id].tracks[round]:mode==='duel'?RIVALS[id].track:id;
  const vehicle=mode==='license'?loanerBuild(id):structuredClone(build),laps=mode==='event'?EVENTS[id].laps:mode==='duel'?2:1;
  const r={...newRun(mode),track,vehicle,handling:2,dynamics:freshDynamics(),activity:{id,round,length:mode==='license'?LICENSES[id].length:TRACKS[track].length*laps,laps,settled:false,medal:0,payout:0,capture:mode==='trial'?[{t:0,x:0}]:[],splits:[]},finish:null,order:[]};
  r.traffic=[];
  if(mode==='event'||mode==='duel')r.rivals=(mode==='duel'?[id+1]:[1,2,3,4,5]).map((id,i)=>({id,distance:1800+i*600,x:[-.6,0,.6,-.6,.6][i],speed:0,finish:null}));
  if(mode==='license'&&(id===3||id===5))r.traffic=Array.from({length:4},(_,i)=>({z:9000+i*18000,x:[0,.6,-.6,0][i],speed:id===5?6500:4300+i*100,color:i,passed:false}));
  return r;
}
function stepActivity(r,input,dt,old,events){
  const a=r.activity,length=a.length,l=r.mode==='license'?LICENSES[a.id]:null;
  if(r.mode==='trial'){
    const previousTime=r.elapsed-dt;
    while(a.capture.length<=GHOST_STEPS&&a.capture.length*length/GHOST_STEPS<=r.distance){const z=a.capture.length*length/GHOST_STEPS,fraction=clamp((z-old)/Math.max(1,r.distance-old),0,1);a.capture.push({t:Math.max(a.capture.at(-1).t+1,Math.round((previousTime+dt*fraction)*1000)),x:Math.round(r.x*1000)||0});}
    for(const fraction of [1/3,2/3])if(old<length*fraction&&r.distance>=length*fraction){a.splits.push(Math.round((previousTime+dt*(length*fraction-old)/Math.max(1,r.distance-old))*1000));events.push('split');}
  }
  const lap=Math.min(a.laps,Math.floor(r.distance/TRACKS[r.track].length));
  if(lap>r.checkpoint){r.checkpoint=lap;if(lap<a.laps)events.push('lap');}
  const stopped=l?.kind==='brake'&&r.distance>=56000&&r.distance<=65000&&r.speed<=200&&input.brake;
  if(stopped||r.distance>=length){
    r.finish=stopped?r.elapsed:r.elapsed-dt+(length-old)/Math.max(.000001,r.distance-old)*dt;r.distance=Math.min(r.distance,length);r.status=l?.kind==='brake'&&!stopped?'lost':'won';
    if(r.rivals)finishOrder(r);if(r.mode==='trial'){r.finish=a.capture.at(-1).t/1000;}
    events.push(r.status==='won'?'finish':'timeout');
  }else if(r.elapsed>=(l?.limit||900)){r.status='lost';r.finish=null;if(r.rivals)finishOrder(r);events.push('timeout');}
}
