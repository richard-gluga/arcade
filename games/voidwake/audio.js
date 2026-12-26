// Original generative score: slow suspended chords, low engine drones, glass arpeggios.
// All voices have finite lifetimes. The context suspends when focus is lost.
export class Soundtrack {
  constructor(){this.context=null;this.muted=false;this.music=.48;this.effects=.65;this.active=false;this.combat=false;this.travel=0;this.danger=false;this.environment=null;this.step=0;this.next=0;this.voices=new Set();this.lastFx={};}
  setup(ctx){this.context=ctx;this.master=ctx.createGain();this.musicBus=ctx.createGain();this.fxBus=ctx.createGain();this.musicBus.gain.value=this.muted?0:this.music;this.fxBus.gain.value=this.muted?0:this.effects;this.limiter=ctx.createDynamicsCompressor();this.limiter.threshold.value=-10;this.limiter.knee.value=12;this.limiter.ratio.value=8;this.master.gain.value=.65;this.musicBus.connect(this.master);this.fxBus.connect(this.master);this.master.connect(this.limiter);this.limiter.connect(ctx.destination);this.mix();}
  async unlock(){try{if(!this.context){const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio)return;this.setup(new Audio());}if(this.context.state==='suspended')await this.context.resume();this.next=Math.max(this.next,this.context.currentTime+.03);}catch{}}
  mix(){if(!this.context)return;const t=this.context.currentTime;this.musicBus.gain.setTargetAtTime(this.muted?0:this.music,t,.08);this.fxBus.gain.setTargetAtTime(this.muted?0:this.effects,t,.03);}
  setActive(value){if(this.active===value)return;this.active=value;if(!this.context)return;if(value){this.next=this.context.currentTime+.03;void this.context.resume().catch(()=>{});}else{this.stop();void this.context.suspend().catch(()=>{});}}
  stop(){for(const v of this.voices){try{v.stop();}catch{}}this.voices.clear();}
  tone(freq,time,duration,volume=.08,type='sine',bus=this.musicBus,end=freq){
    const c=this.context;if(!c||!bus)return;const osc=c.createOscillator(),gain=c.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,time);osc.frequency.exponentialRampToValueAtTime(Math.max(15,end),time+duration);gain.gain.setValueAtTime(0,time);gain.gain.linearRampToValueAtTime(volume,time+Math.min(.09,duration*.12));gain.gain.exponentialRampToValueAtTime(.0001,time+duration);osc.connect(gain);gain.connect(bus);osc.start(time);osc.stop(time+duration+.02);this.voices.add(osc);osc.onended=()=>{osc.disconnect();gain.disconnect();this.voices.delete(osc);};
  }
  beat(time){const chords=[[146.83,220,293.66,349.23],[130.81,196,261.63,329.63],[174.61,220,261.63,349.23],[110,164.81,220,293.66]],chord=chords[Math.floor(this.step/16)%4];
    if(this.step%16===0){for(const f of chord)this.tone(f,time,5.8,.055,'sine');this.tone(chord[0]/2,time,5.5,.1,'sine');this.tone(chord[2]*1.002,time+.12,6,.025,'triangle');}
    if(this.step%2===0)this.tone(chord[[0,2,1,3,2,1,3,1][Math.floor(this.step/2)%8]]*2,time,1.4,.065,'sine');
    if(this.combat){if(this.step%4===0)this.tone(95,time,.22,.16,'sine',this.musicBus,32);if(this.step%2)this.tone(1400,time,.035,.025,'triangle');this.tone(chord[0]/2,time,.22,.045,'triangle');}
    if(this.travel>0&&this.step%4===0){const f=38+Math.min(5,this.travel)*12;this.tone(f,time,1.5,.075,'triangle',this.musicBus,f*1.08);}
    if(this.danger&&!this.combat&&this.step%4===0){this.tone(65,time,.22,.12,'sine',this.musicBus,38);this.tone(70,time+.19,.18,.08,'sine',this.musicBus,40);}
    if(this.environment==='pulsar'&&this.step%16===8)this.tone(1174.66,time,.65,.025,'sine');
    this.step++;
  }
  update(){if(!this.context||!this.active||this.context.state!=='running'||this.muted)return;const t=this.context.currentTime;if(this.next<t-.5)this.next=t+.02;while(this.next<t+.15){this.beat(this.next);this.next+=.395;}}
  fx(name){if(!this.context||!this.active||this.muted)return;const t=this.context.currentTime;if(t-(this.lastFx[name]??-10)<.1)return;this.lastFx[name]=t;
    if(['research','blueprint','construction','discovery','milestone','victory','ending','treasure','streak'].includes(name)){[293.66,440,587.33,880].forEach((f,i)=>this.tone(f,t+i*.11,.6,.13,'sine',this.fxBus));}
    else if(['drone-order','crew-order','recall','intercept'].includes(name)){this.tone(190,t,.24,.1,'triangle',this.fxBus,760);this.tone(590,t+.1,.15,.06,'sine',this.fxBus,900);}
    else if(['hazard','incoming','drone-lost'].includes(name)){this.tone(160,t,.3,.12,'triangle',this.fxBus,80);this.tone(320,t+.17,.18,.08,'sine',this.fxBus,220);}
    else if(name==='bulkhead'){this.tone(90,t,.18,.15,'triangle',this.fxBus,32);}
    else if(name==='laser')this.tone(720,t,.16,.12,'sawtooth',this.fxBus,160);
    else if(['hit','fault'].includes(name)){this.tone(85,t,.28,.23,'triangle',this.fxBus,28);this.tone(210,t,.1,.08,'sawtooth',this.fxBus,45);}
    else if(name==='missile'){this.tone(180,t,.6,.24,'sawtooth',this.fxBus,24);}
    else if(name==='travel'||name==='escape'){this.tone(55,t,1.2,.14,'triangle',this.fxBus,280);this.tone(110,t,1.6,.1,'sine',this.fxBus,440);}
    else if(['contact','combat','crisis'].includes(name)){[0,.22,.44].forEach(d=>this.tone(220,t+d,.14,.12,'triangle',this.fxBus,185));}
    else if(name==='arrival'){this.tone(250,t,1.1,.13,'triangle',this.fxBus,50);this.tone(587.33,t+.2,.6,.08,'sine',this.fxBus);}
    else if(name==='deadline')this.tone(880,t,.14,.09,'sine',this.fxBus,660);
    else if(name==='captain-voss'){[0,.14,.28].forEach(d=>this.tone(190,t+d,.4,.13,'sawtooth',this.fxBus,35));}
    else if(name==='captain-vale'){this.tone(80,t,1,.16,'triangle',this.fxBus,880);this.tone(160,t+.15,1.2,.1,'sine',this.fxBus,1200);}
    else if(name==='captain-kade'){[220,330,440,660].forEach((f,i)=>this.tone(f,t+i*.14,.4,.11,'sine',this.fxBus,f*1.5));}
    else if(name==='ability'){this.tone(140,t,.4,.12,'triangle',this.fxBus,560);this.tone(560,t+.16,.3,.09,'sine',this.fxBus,840);}
    else if(name==='scan'){[0,.13,.26].forEach((d,i)=>this.tone(500+i*140,t+d,.3,.09,'sine',this.fxBus));}
    else this.tone(name==='salvage'?660:440,t,.12,.1,'sine',this.fxBus,660);
  }
}
