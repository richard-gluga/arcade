import {route,step} from './maze.js';
import {CHASE_GRACE_MS} from './contract.js';

export const chaseStepMs=level=>Math.max(550,700-Math.floor((level-1)/4)*10);
export function spawnCell(maze,player){
  // Usually enter at START; give a player still nearby a safe head start elsewhere.
  if(route(maze,0,player).length>5)return 0;
  const distances=new Int32Array(maze.cells.length).fill(-1),queue=[player];distances[player]=0;
  for(let i=0;i<queue.length;i++)for(let d=0;d<4;d++){
    const next=step(maze,queue[i],d);
    if(next>=0&&distances[next]<0){distances[next]=distances[queue[i]]+1;queue.push(next);}
  }
  return queue.filter(cell=>cell!==maze.cells.length-1).at(-1);
}
export function capture(run){
  const c=run.challenge;
  if(!c||c.caught||run.completed||c.hunter<0||c.hunter!==run.position)return false;
  c.caught=true;c.moveInMs=0;return true;
}
export function advanceChallenge(run,maze,delta){
  const c=run.challenge,events=[];
  if(!c||c.caught||run.completed)return events;
  let remaining=Math.max(0,Math.round(delta));
  if(c.remainingMs>0){
    const before=c.remainingMs,used=Math.min(remaining,before);c.remainingMs-=used;remaining-=used;
    if(before>10000&&c.remainingMs<=10000)events.push('warning');
    if(c.remainingMs>0)return events;
    c.hunter=spawnCell(maze,run.position);c.moveInMs=CHASE_GRACE_MS;events.push('chase');
  }
  if(capture(run))return [...events,'caught'];
  while(remaining>=c.moveInMs){
    remaining-=c.moveInMs;c.hunter=route(maze,c.hunter,run.position)[1];c.moveInMs=chaseStepMs(run.level);
    if(capture(run))return [...events,'caught'];
  }
  c.moveInMs-=remaining;return events;
}
// Reset the clock at every lifecycle boundary. Hidden gaps and long stalls never catch up.
export class PlayClock{
  constructor(){this.pause();}
  pause(){this.previous=null;this.fraction=0;}
  tick(time,active){
    if(!active){this.pause();return 0;}
    const delta=this.previous===null?0:Math.min(100,Math.max(0,time-this.previous));this.previous=time;
    this.fraction+=delta;const whole=Math.floor(this.fraction);this.fraction-=whole;return whole;
  }
}
