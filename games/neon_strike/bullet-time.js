/* Two clocks: combat follows world time, while focus energy and steering use real time. */
(() => {
  'use strict';
  class StrikeBulletTime {
    static DURATION=4;
    static RECHARGE=1/3;
    static WORLD_SPEED=.18;
    static PILOT_SPEED=.6;
    static MIN_CHARGE=.5;
    constructor(){this.charge=StrikeBulletTime.DURATION;this.active=false;this.blocked=false;this.visual=0;}
    advance(seconds,requested,reducedMotion=false){
      const dt=Number.isFinite(seconds)?Math.max(0,seconds):0;
      if(!requested){this.active=false;this.blocked=false;}
      else if(!this.active&&!this.blocked){
        if(this.charge>=StrikeBulletTime.MIN_CHARGE)this.active=true;
        else this.blocked=true;
      }
      const slow=this.active?Math.min(dt,this.charge):0;
      this.charge-=slow;
      if(this.active&&this.charge<=1e-9){this.charge=0;this.active=false;this.blocked=true;}
      const normal=dt-slow;
      this.charge=Math.min(StrikeBulletTime.DURATION,this.charge+normal*StrikeBulletTime.RECHARGE);
      const target=this.active?1:0;
      this.visual=reducedMotion?target:this.visual+(target-this.visual)*(1-Math.exp(-dt*11));
      if(Math.abs(this.visual-target)<.001)this.visual=target;
      return{world:slow*StrikeBulletTime.WORLD_SPEED+normal,pilot:slow*StrikeBulletTime.PILOT_SPEED+normal};
    }
    cancel(){this.active=false;this.visual=0;this.blocked=false;}
  }
  globalThis.StrikeBulletTime=StrikeBulletTime;
})();
