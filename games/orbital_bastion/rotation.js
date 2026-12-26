// Wave-local attitude. Active wall time keeps a half-turn at four seconds at 1× or 2×.
export const TURN_SECONDS=4;
export class StationRotation {
 constructor(){this.angle=0;this.from=0;this.elapsed=0;this.turning=false;}
 start(){if(this.turning)return false;this.from=this.angle;this.elapsed=0;this.turning=true;return true;}
 update(dt){
  if(!this.turning)return;this.elapsed=Math.min(TURN_SECONDS,this.elapsed+Math.max(0,dt));
  const p=this.elapsed/TURN_SECONDS;this.angle=this.from+Math.PI*p*p*(3-2*p);
  if(this.elapsed>=TURN_SECONDS-1e-9){this.angle=(this.from+Math.PI)%(Math.PI*2);this.elapsed=TURN_SECONDS;this.turning=false;}
 }
 inspect(){return {angle:this.angle,turning:this.turning,remaining:this.turning?TURN_SECONDS-this.elapsed:0,progress:this.turning?this.elapsed/TURN_SECONDS:1};}
}
