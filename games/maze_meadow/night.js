import {route,step} from './maze.js';
import {TORCH_FADE_MS,NIGHT_CHASE_MS,NIGHT_WAKE_MS,NIGHT_REST_MS} from './contract.js';

export const nightStepMs=level=>Math.max(350,500-Math.floor((level-1)/4)*8);
export function captureNight(run){
  const n=run.night;
  if(!n||n.caught||run.completed)return false;
  if(!n.creatures.some(c=>c.chaseMs>0&&c.wakeMs===0&&c.position===run.position))return false;
  n.caught=true;return true;
}
export function advanceNight(run,maze,delta){
  const n=run.night,events=[];
  if(!n||n.caught||run.completed)return events;
  const elapsed=Math.max(0,Math.round(delta)),before=n.remainingMs,used=Math.min(before,elapsed);
  n.remainingMs-=used;
  if(before>10000&&n.remainingMs<=10000)events.push('warning');
  if(before>0&&n.remainingMs===0)events.push('fading');
  const wasLit=n.fadeMs<TORCH_FADE_MS;
  n.fadeMs=Math.min(TORCH_FADE_MS,n.fadeMs+elapsed-used);
  if(wasLit&&n.fadeMs===TORCH_FADE_MS)events.push('dark');
  for(const c of n.creatures){
    let dt=elapsed;
    if(!c.chaseMs){
      const rest=Math.min(c.cooldownMs,dt);c.cooldownMs-=rest;dt-=rest;
      if(c.cooldownMs||route(maze,c.position,run.position).length>4)continue;
      c.chaseMs=NIGHT_CHASE_MS;c.wakeMs=NIGHT_WAKE_MS;c.moveInMs=nightStepMs(run.level);events.push('wake');
    }
    const wake=Math.min(c.wakeMs,dt);c.wakeMs-=wake;dt-=wake;
    if(c.wakeMs)continue;
    if(captureNight(run))return [...events,'caught'];
    const active=Math.min(c.chaseMs,dt);c.chaseMs-=active;dt=active;
    // Chase only for the promised burst; the next rest always gives room to escape.
    while(c.chaseMs>0&&dt>=c.moveInMs){
      dt-=c.moveInMs;const next=route(maze,c.position,run.position)[1];
      if(next!==undefined)c.position=next;
      c.moveInMs=nightStepMs(run.level);
      if(captureNight(run))return [...events,'caught'];
    }
    if(!c.chaseMs){c.wakeMs=0;c.moveInMs=0;c.cooldownMs=NIGHT_REST_MS;events.push('rest');}
    else c.moveInMs-=dt;
  }
  return events;
}
export function torchLight(n){
  const strength=1-n.fadeMs/TORCH_FADE_MS;
  return {strength,range:.85+3.65*strength,opacity:.16+.84*strength,halfAngle:(22+13*strength)*Math.PI/180};
}
// Keep the first hedge as a falloff reference, with a soft glow into the next square.
// The total torch range still caps visibility, including the exhausted ember.
export function torchRay(maze,position,angle,range,origin){
  const dx=Math.cos(angle),dy=Math.sin(angle),sx=origin?.x??position%maze.cols+.5,sy=origin?.y??Math.floor(position/maze.cols)+.5;
  let cell=Math.floor(sy)*maze.cols+Math.floor(sx),x=sx,y=sy,distance=0;
  for(let i=0;i<maze.cols+maze.rows;i++){
    const cx=cell%maze.cols,cy=Math.floor(cell/maze.cols);
    const tx=Math.abs(dx)<1e-9?Infinity:((dx>0?cx+1:cx)-x)/dx;
    const ty=Math.abs(dy)<1e-9?Infinity:((dy>0?cy+1:cy)-y)/dy;
    const span=Math.max(0,Math.min(tx,ty)),hit=distance+span;
    if(hit>=range)return {x:sx+dx*range,y:sy+dy*range,distance:range,wallDistance:range};
    const horizontal=tx<=ty,d=horizontal?(dx>0?1:3):(dy>0?2:0),next=step(maze,cell,d);
    // Corners count as the first obstruction too; repeated walls cannot extend the glow.
    if(next<0||Math.abs(tx-ty)<1e-8){const reach=Math.min(range,hit+1.65);return {x:sx+dx*reach,y:sy+dy*reach,distance:reach,wallDistance:hit};}
    cell=next;distance=hit+.000001;x=sx+dx*distance;y=sy+dy*distance;
  }
  return {x,y,distance,wallDistance:distance};
}
const smooth=t=>{const v=Math.max(0,Math.min(1,t));return v*v*(3-2*v);};
export function torchIllumination(light,distance,offset,wallDistance){
  const radial=1-smooth(distance/light.range);
  const edge=1-smooth((Math.abs(offset)/light.halfAngle-.68)/.32);
  // A full square beyond the first wall stays visible before the spill fades to black.
  const spill=1-smooth(distance-wallDistance-.65);
  const beam=light.opacity*radial*edge*spill;
  const halo=(.4+.6*light.strength)*(1-smooth(distance/.42));
  return 1-(1-beam)*(1-halo);
}
export function lightPolygon(maze,run,range,halfAngle,full=false,pose){
  const angle=pose?.angle??[-Math.PI/2,0,Math.PI/2,Math.PI][run.night.facing],points=[];
  const spread=full?Math.PI:halfAngle,count=full?64:96;
  for(let i=0;i<=count;i++)points.push(torchRay(maze,run.position,angle-spread+2*spread*i/count,range,pose));
  return points;
}
