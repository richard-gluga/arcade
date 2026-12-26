// Visual momentum is independent of scoring and never changes the game speed.
export class Flow {
  constructor() { this.reset(); }
  reset() { this.energy=0; this.intensity=0; this.pulse=0; this.sinceClear=0; this.streak=0; this.lines=0; }
  clear({count,combo=0,backToBack=false}) {
    this.lines += count; this.streak=combo+1; this.sinceClear=0;
    this.energy=Math.min(1,this.energy+.07*count+Math.min(.16,combo*.035)+(backToBack?.08:0));
    this.pulse=Math.min(1,.3+count*.12+combo*.04);
  }
  lock(willClear=false) { this.energy=Math.min(1,this.energy+.003); if(!willClear)this.streak=0; }
  drop() { this.pulse=Math.max(this.pulse,.12); }
  tick(dt,playing) {
    if(!playing) return;
    const seconds=dt/1000; this.sinceClear+=seconds;
    const floor=Math.min(.16,this.lines*.002);
    this.energy=Math.max(floor,this.energy-seconds*(this.sinceClear>10?.009:.001));
    this.intensity+=(this.energy-this.intensity)*(1-Math.exp(-seconds*1.7));
    this.pulse*=Math.exp(-seconds*2.8);
    if(this.sinceClear>18)this.streak=0;
  }
  get stage() { return this.intensity>=.78?'TRANSCEND':this.intensity>=.5?'DEEP FLOW':this.intensity>=.24?'FLOW':'DRIFT'; }
}
