import {isCaught} from './contract.js';

const STEP_MS=130,TURN_MS=170;
const ease=t=>t*t*(3-2*t);
const direction=run=>[-Math.PI/2,0,Math.PI/2,Math.PI][run.night?.facing??1];
const center=(cell,cols)=>({x:cell%cols+.5,y:Math.floor(cell/cols)+.5});

// Presentation only: confirmed grid moves, saves and chase timing remain authoritative.
export class MeadowMotion{
  reset(run,maze,position=run.position){
    this.run=run;this.maze=maze;this.path=[];this.pose={...center(position,maze.cols),angle:direction(run)};
    this.facing=direction(run);this.turn=null;this.last=null;
  }
  pause(){this.last=null;}
  move(run,maze,from,to){
    if(this.run!==run||this.maze!==maze)this.reset(run,maze,from);
    this.path.push({from:center(from,maze.cols),to:center(to,maze.cols),elapsed:0});
  }
  sample(run,maze,time,{active=true,reduced=false}={}){
    if(this.run!==run||this.maze!==maze)this.reset(run,maze);
    if(reduced||run.completed||isCaught(run)){this.reset(run,maze);return this.pose;}
    const dt=active&&this.last!==null?Math.max(0,Math.min(50,time-this.last)):0;
    this.last=active?time:null;
    // Rapid taps catch up along every confirmed passage, rather than cutting a corner.
    let budget=dt*Math.max(1,this.path.length);
    while(this.path.length){
      const segment=this.path[0],used=Math.min(budget,STEP_MS-segment.elapsed);
      segment.elapsed+=used;budget-=used;
      const t=ease(segment.elapsed/STEP_MS);
      this.pose.x=segment.from.x+(segment.to.x-segment.from.x)*t;
      this.pose.y=segment.from.y+(segment.to.y-segment.from.y)*t;
      if(segment.elapsed<STEP_MS)break;
      this.path.shift();
    }
    const target=direction(run);
    if(target!==this.facing){
      const delta=Math.atan2(Math.sin(target-this.pose.angle),Math.cos(target-this.pose.angle));
      this.turn={from:this.pose.angle,delta,elapsed:0};this.facing=target;
    }
    if(this.turn){
      this.turn.elapsed=Math.min(TURN_MS,this.turn.elapsed+dt);
      this.pose.angle=this.turn.from+this.turn.delta*ease(this.turn.elapsed/TURN_MS);
      if(this.turn.elapsed===TURN_MS){this.pose.angle=target;this.turn=null;}
    }
    return this.pose;
  }
}
