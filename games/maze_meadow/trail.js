// Recent movement is a visual aid, separate from saved visited cells and scores.
export const TRAIL_LIFETIMES = Object.freeze({tiny:45000,stroll:30000});
export const MAX_TRAIL_SEGMENTS = 128;
const HOLD_MS = 5000, REDUCED_STEP_MS = 1500;
export const hasFadingTrail = mode => Object.hasOwn(TRAIL_LIFETIMES,mode);
export class RecentTrail {
  constructor(mode){this.reset(mode);}
  reset(mode){this.mode=mode;this.elapsed=0;this.segments=[];this.pause();}
  pause(){this.previous=null;this.wasActive=false;}
  tick(time,active,reduced=false){
    if(active&&this.wasActive&&this.previous!==null&&!reduced)this.elapsed+=Math.min(100,Math.max(0,time-this.previous));
    this.previous=time;this.wasActive=active;this.prune();
  }
  prune(){const lifetime=TRAIL_LIFETIMES[this.mode]||0;this.segments=this.segments.filter(segment=>this.elapsed-segment.at<lifetime);}
  record(from,to,reduced=false){
    if(!hasFadingTrail(this.mode)||from===to)return;
    // Reduced motion ages prints only with successful steps, keeping idle views still.
    if(reduced)this.elapsed+=REDUCED_STEP_MS;
    this.prune();
    this.segments=this.segments.filter(s=>!(s.from===from&&s.to===to)&&!(s.from===to&&s.to===from));
    this.segments.push({from,to,at:this.elapsed});
    if(this.segments.length>MAX_TRAIL_SEGMENTS)this.segments.splice(0,this.segments.length-MAX_TRAIL_SEGMENTS);
  }
  sample(){
    const lifetime=TRAIL_LIFETIMES[this.mode];
    if(!lifetime)return [];
    return this.segments.map(({from,to,at})=>({from,to,opacity:Math.max(0,1-Math.max(0,this.elapsed-at-HOLD_MS)/(lifetime-HOLD_MS))**2})).filter(s=>s.opacity>0);
  }
}
