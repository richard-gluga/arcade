const KEY='maze-meadow:preferences:v1';
export function readPreferences() {
  const defaults={muted:false,music:.38,effects:.6,trail:true,reduced:false,continuous:true,guidance:true};
  try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v){for(const k of ['muted','trail','reduced','continuous','guidance'])if(typeof v[k]==='boolean')defaults[k]=v[k];for(const k of ['music','effects'])if(Number.isFinite(v[k]))defaults[k]=Math.max(0,Math.min(1,v[k]));}}catch{}
  return defaults;
}
export function voice(ctx,destination,freq,start,duration,gain=.1,type='sine') {
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;
  g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(gain,start+.018);g.gain.exponentialRampToValueAtTime(.0001,start+duration);
  o.connect(g);g.connect(destination);o.start(start);o.stop(start+duration+.02);o.onended=()=>{o.disconnect();g.disconnect();};return o;
}
const MELODY=[0,4,7,12,7,4,2,-1, 4,7,9,7,4,2,0,-1, 2,5,9,12,9,5,4,-1, 7,4,2,0,2,4,0,-1,
  12,7,9,12,14,12,7,-1, 9,7,4,2,4,7,4,-1, 5,9,12,9,7,5,2,-1, 4,2,0,2,4,2,0,-1];
export function musicBeat(ctx,bus,beat,time,night=false) {
  const raw=MELODY[beat%MELODY.length],n=night&&raw>=0?raw-((raw%12===4||raw%12===9)?1:0):raw,root=night?196:261.63,chord=[0,9,5,7][Math.floor(beat/8)%4];
  if(n>=0){voice(ctx,bus,root*2**(n/12),time,night?.9:.65,night?.065:.09);voice(ctx,bus,root*2*2**(n/12),time,.25,.012);}
  if(beat%4===0){voice(ctx,bus,root/2*2**(chord/12),time,1.5,.065);voice(ctx,bus,root*2**((chord+7)/12),time,1.4,.018,'triangle');}
}
export class MeadowAudio {
  constructor(){this.preferences=readPreferences();this.allowed=false;this.duck=false;this.beat=0;this.timer=null;this.lastStep=-1;}
  async unlock(){try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.master=this.ctx.createGain();this.music=this.ctx.createGain();this.effects=this.ctx.createGain();this.analyser=this.ctx.createAnalyser();this.analyser.fftSize=2048;this.music.connect(this.master);this.effects.connect(this.master);this.master.connect(this.analyser);this.analyser.connect(this.ctx.destination);}if(this.allowed&&!this.preferences.muted)await this.ctx.resume();this.update();}catch{/* Audio is optional. */}}
  set(name,value){this.preferences[name]=value;try{localStorage.setItem(KEY,JSON.stringify(this.preferences));}catch{}this.update();}
  sync(allowed,duck=false,night=false){this.allowed=allowed;this.duck=duck;this.night=night;this.update();}
  update(){if(!this.ctx)return;const c=this.ctx,enabled=this.allowed&&!this.preferences.muted;
    this.master.gain.setValueAtTime(enabled?.75:0,c.currentTime);this.music.gain.setTargetAtTime(this.preferences.music*(this.duck?.35:1),c.currentTime,.08);this.effects.gain.setValueAtTime(this.preferences.effects,c.currentTime);
    if(!enabled){if(this.timer)clearInterval(this.timer);this.timer=null;void c.suspend().catch(()=>{});return;}
    void c.resume().catch(()=>{});if(!this.timer){this.next=c.currentTime+.08;this.timer=setInterval(()=>this.schedule(),100);this.schedule();}}
  schedule(){if(!this.ctx||this.ctx.state!=='running')return;while(this.next<this.ctx.currentTime+.2){musicBeat(this.ctx,this.music,this.beat++,this.next,this.night);this.next+=this.night?.48:.38;}}
  play(kind){if(!this.ctx||!this.allowed||this.preferences.muted||this.ctx.state!=='running')return;const t=this.ctx.currentTime;
    if(kind==='step'){if(t-this.lastStep<.12)return;this.lastStep=t;voice(this.ctx,this.effects,380+(this.beat%3)*40,t,.09,.06);}
    else if(kind==='sticker'){[0,7,12,16,19,24].forEach((n,i)=>voice(this.ctx,this.effects,329.63*2**(n/12),t+i*.12,.55,.095));}
    else if(kind==='win'){[0,4,7,12,16,19].forEach((n,i)=>voice(this.ctx,this.effects,261.63*2**(n/12),t+i*.11,.65,.12));}
    else if(kind==='warning'){[7,4].forEach((n,i)=>voice(this.ctx,this.effects,261.63*2**(n/12),t+i*.2,.32,.085,'triangle'));}
    else if(kind==='chase'){[4,7,12,7].forEach((n,i)=>voice(this.ctx,this.effects,261.63*2**(n/12),t+i*.13,.3,.1,'triangle'));}
    else if(kind==='torch'){[7,2,-5].forEach((n,i)=>voice(this.ctx,this.effects,196*2**(n/12),t+i*.24,.5,.08,'triangle'));}
    else if(kind==='caught'){[7,4,0].forEach((n,i)=>voice(this.ctx,this.effects,261.63*2**(n/12),t+i*.17,.45,.1,'triangle'));}
    else if(kind==='star'||kind==='all-stars'){(kind==='star'?[12,19]:[12,16,19,24]).forEach((n,i)=>voice(this.ctx,this.effects,261.63*2**(n/12),t+i*.075,.38,.085));}
    else if(kind==='hint'){[7,12,16].forEach((n,i)=>voice(this.ctx,this.effects,261.63*2**(n/12),t+i*.1,.45,.09));}
    else voice(this.ctx,this.effects,523.25,t,.14,.06);
  }
}
