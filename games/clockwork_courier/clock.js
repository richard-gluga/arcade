// Shared by animation frames and the background timer: elapsed time is consumed once.
export class SimulationClock {
  constructor(now=0){this.last=now;this.running=false;this.speed=1;this.pending=0;}
  sync(running,speed,now){if(running!==this.running||speed!==this.speed){this.last=now;this.pending=0;}this.running=running;this.speed=speed;}
  advance(now,running,speed,step){
    this.sync(running,speed,now);const elapsed=Math.max(0,now-this.last)/1000;this.last=Math.max(this.last,now);
    if(!running){this.pending=0;return 0;}this.pending+=elapsed*speed;let advanced=0;
    // Catch throttled timers up in bounded batches without locking the interface.
    for(let n=0;n<200&&this.pending>=.05-1e-9;n++){this.pending=Math.max(0,this.pending-.05);advanced+=.05;if(step(.05)===false){this.running=false;this.pending=0;break;}}
    return advanced;
  }
}
