const KEY='little-chef:audio:v1';
const chords=[[48,55,59,62,64],[45,52,55,59,62],[50,57,60,64,65],[43,50,53,57,59],[48,55,59,62,64],[57,60,64,67,71],[50,57,60,64,69],[43,53,57,59,62],[53,60,64,67,69],[52,59,62,67,71],[45,55,60,64,67],[50,57,60,64,65],[53,60,64,67,69],[55,62,65,69,71],[48,55,59,62,64],[43,50,53,57,62]];
const melodies=[[76,0,79,81,79,76,74,0],[72,0,71,72,76,0,79,76],[74,77,0,81,79,77,76,74],[71,74,77,0,76,74,71,0],[79,0,83,81,79,76,0,74],[76,79,81,0,84,83,81,79],[77,0,76,74,72,74,77,81],[79,77,74,71,0,74,76,0]];
const freq=n=>440*2**((n-69)/12);
export function voice(ctx,dest,n,t,duration,volume,type='sine',active){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(Math.max(.0001,volume*.48),t+duration*.3);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(dest);o.start(t);o.stop(t+duration+.02);active?.add(o);o.onended=()=>{o.disconnect();g.disconnect();active?.delete(o);};}
function noise(ctx,dest,t,duration,volume,high=3000){const frames=Math.max(1,Math.ceil(ctx.sampleRate*duration)),buf=ctx.createBuffer(1,frames,ctx.sampleRate),data=buf.getChannelData(0);let seed=77;for(let i=0;i<frames;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=(seed/4294967296*2-1)*(1-i/frames)**2;}const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buf;filter.type='highpass';filter.frequency.value=high;gain.gain.value=volume;source.connect(filter);filter.connect(gain);gain.connect(dest);source.start(t);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();};}
export function arrangeBar(ctx,dest,bar,t,{rush=false,active}={}){const beat=60/(rush?116:104),ch=chords[bar%16],mel=melodies[bar%8],phrase=Math.floor(bar/16)%3;
 // Walking upright bass, soft plucked jazz chords, brushes, and a changing melody.
 for(let b=0;b<4;b++){voice(ctx,dest,ch[b%2?1:0]-12+(b===3?2:0),t+b*beat,beat*.83,.095,'sine',active);if(b%2===0)noise(ctx,dest,t+b*beat,.12,.037,600);noise(ctx,dest,t+(b+.66)*beat,.045,.025,6500);}
 for(const off of [0,1.5,2.75])for(let j=1;j<5;j++)voice(ctx,dest,ch[j]+(phrase===2?12:0),t+off*beat,.5,.018,'triangle',active);
 for(let n=0;n<8;n++)if(mel[n]&&(phrase!==1||n%2===0)){const at=t+(Math.floor(n/2)+(n%2?.64:0))*beat;voice(ctx,dest,mel[n]+(phrase===2?-12:0),at,beat*.65,.045,'sine',active);voice(ctx,dest,mel[n]+12+(phrase===2?-12:0),at,.14,.009,'triangle',active);}
 return beat*4;
}
export class ChefAudio{
 constructor(){this.prefs={muted:false,music:.6,effects:.7};try{const p=JSON.parse(localStorage.getItem(KEY)||'null');if(p&&typeof p.muted==='boolean'&&Number.isFinite(p.music)&&Number.isFinite(p.effects))this.prefs={muted:p.muted,music:Math.max(0,Math.min(1,p.music)),effects:Math.max(0,Math.min(1,p.effects))};}catch{}this.ctx=null;this.active=new Set();this.bar=0;this.next=0;this.allowed=false;this.rush=false;this.duck=false;this.timer=null;this.effectsAt={};}
 async unlock(){try{if(!this.ctx){const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return;this.ctx=new Context();this.music=this.ctx.createGain();this.fx=this.ctx.createGain();const limiter=this.ctx.createDynamicsCompressor();limiter.threshold.value=-12;limiter.knee.value=20;limiter.ratio.value=5;this.music.connect(limiter);this.fx.connect(limiter);limiter.connect(this.ctx.destination);this.next=this.ctx.currentTime+.05;}this.apply();if(this.allowed&&!this.prefs.muted){await this.ctx.resume();this.schedule();}}catch{}}
 apply(){if(!this.ctx)return;const t=this.ctx.currentTime;this.music.gain.setTargetAtTime(this.prefs.muted?0:this.prefs.music*(this.duck?.25:.7),t,.08);this.fx.gain.setTargetAtTime(this.prefs.muted?0:this.prefs.effects*.65,t,.03);}
 set(name,value){if(name==='muted')this.prefs.muted=!!value;else if(['music','effects'].includes(name))this.prefs[name]=Math.max(0,Math.min(1,Number(value)));try{localStorage.setItem(KEY,JSON.stringify(this.prefs));}catch{}this.apply();this.sync(this.allowed,this.duck,this.rush);}
 sync(allowed,duck=false,rush=false){const changed=this.allowed!==allowed||this.duck!==duck;this.allowed=allowed;this.duck=duck;this.rush=rush;this.apply();if(!this.ctx)return;if(!allowed||this.prefs.muted){if(this.timer)clearTimeout(this.timer);this.timer=null;void this.ctx.suspend().catch(()=>{});}else if(changed||this.ctx.state==='suspended'){void this.ctx.resume().then(()=>this.schedule()).catch(()=>{});}}
 schedule(){if(!this.ctx||!this.allowed||this.prefs.muted||this.timer)return;const run=()=>{this.timer=null;if(!this.allowed||this.prefs.muted||this.ctx.state!=='running')return;const t=this.ctx.currentTime;if(this.next<t)this.next=t+.05;while(this.next<t+.18){this.next+=arrangeBar(this.ctx,this.music,this.bar++,this.next,{rush:this.rush,active:this.active});}this.timer=setTimeout(run,90);};run();}
 play(kind){if(!this.ctx||!this.allowed||this.prefs.muted||this.ctx.state!=='running')return;const t=this.ctx.currentTime;if(t-(this.effectsAt[kind]??-99)<.12)return;this.effectsAt[kind]=t;const v=(n,off=0,len=.16,vol=.12,type='sine')=>voice(this.ctx,this.fx,n,t+off,len,vol,type,this.active);
 if(kind==='toss'){noise(this.ctx,this.fx,t,.2,.08,1700);v(79,.03,.12,.07);v(86,.09,.15,.055);}
 else if(kind==='flourish'){[76,81,84,88,93].forEach((n,i)=>v(n,i*.045,.24,.07));}
 else if(kind==='radio'){noise(this.ctx,this.fx,t,.08,.035,3500);v(74,.06,.15,.065);v(81,.17,.22,.07);}
 else if(kind==='staff'){v(69,0,.07,.018);}
 else if(kind==='rival'){for(const [i,n]of [55,62,67,70,74,79].entries())v(n,i*.08,.24,.09,'triangle');}
 else if(kind==='sale'||kind==='combo'){v(76);v(83,.08);if(kind==='combo'){v(88,.16,.3);v(91,.23,.3);}}
 else if(kind==='ready'){v(79,0,.22,.09);v(84,.07,.25,.08);}
 else if(kind==='order'){v(72,0,.14,.065);v(76,.06,.17,.065);}
 else if(kind==='sizzle')noise(this.ctx,this.fx,t,.38,.11,1800);
 else if(kind==='burn'||kind==='wrong'||kind==='lost'){v(57,0,.16,.065,'triangle');v(53,.13,.2,.06,'triangle');}
 else if(kind==='buy'||kind==='win'){[72,76,79,84].forEach((n,i)=>v(n,i*.1,.4,.09));}
 else if(kind==='cheer'){v(79,0,.17,.08);v(81,.08,.17,.08);v(84,.16,.2,.08);}
 else v(70,0,.08,.055,'triangle');
 }
 inspect(){return {prefs:{...this.prefs},state:this.ctx?.state||'locked',voices:this.active.size,bar:this.bar,scheduled:!!this.timer,allowed:this.allowed};}
}
