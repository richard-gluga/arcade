// Original adaptive chamber-electronic score. No samples, streaming or dependencies.
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(n)?n:a));
const hz=n=>440*2**((n-69)/12);
export const HARMONY=[
  {bass:45,notes:[57,60,64,71]}, {bass:45,notes:[57,60,64,67]},
  {bass:41,notes:[57,60,64,69]}, {bass:41,notes:[57,60,64,67]},
  {bass:48,notes:[55,60,64,71]}, {bass:43,notes:[55,59,62,69]},
  {bass:38,notes:[57,60,65,69]}, {bass:40,notes:[56,59,64,71]},
];
export const FRONTIER_MUSIC={coral:{build:74,battle:92,transpose:5},clockwork:{build:82,battle:102,transpose:-3},astral:{build:70,battle:90,transpose:7}};
export class BastionAudio{
  constructor(enabled=true,{music=.6,effects=.65}={}){
    this.enabled=enabled;this.musicVolume=clamp(music);this.effectsVolume=clamp(effects);
    this.active=false;this.context=null;this.timer=null;this.step=0;this.next=0;this.voices=new Set();this.last=new Map();
    this.mood={phase:'build',wave:0,map:'verdant',magic:0,tech:0,boost:false};
  }
  update(mood){Object.assign(this.mood,mood);}
  get bpm(){const score=FRONTIER_MUSIC[this.mood.map];return this.mood.phase==='battle'?(this.mood.wave%8===0?108:this.mood.bloodmoon?104:score?.battle??96):score?.build??78;}
  get beat(){return this.context?((this.context.currentTime* this.bpm/60)%1):0;}
  async unlock(){try{if(!this.context){const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return false;this.init(new C());}if(this.context.state==='suspended')await this.context.resume();this.sync();return this.context.state==='running';}catch{return false;}}
  init(c){
    this.context=c;this.master=c.createGain();this.master.gain.value=.55;
    const compressor=c.createDynamicsCompressor();compressor.threshold.value=-16;compressor.knee.value=16;compressor.ratio.value=5;compressor.attack.value=.006;compressor.release.value=.23;
    this.musicBus=c.createGain();this.effectsBus=c.createGain();this.musicBus.connect(compressor);this.effectsBus.connect(compressor);compressor.connect(this.master);this.master.connect(c.destination);
    this.warmth=c.createBiquadFilter();this.warmth.type='lowpass';this.warmth.frequency.value=4200;this.warmth.Q.value=.3;this.warmth.connect(this.musicBus);
    this.room=c.createConvolver();const impulse=c.createBuffer(2,Math.floor(c.sampleRate*2.1),c.sampleRate);let seed=77;
    const random=()=>{seed=seed*16807%2147483647;return seed/2147483647*2-1;};
    for(let ch=0;ch<2;ch++){const samples=impulse.getChannelData(ch);for(let i=0;i<samples.length;i++)samples[i]=random()*(1-i/samples.length)**3.5;}
    this.room.buffer=impulse;const wet=c.createGain();wet.gain.value=.19;this.room.connect(wet);wet.connect(this.musicBus);
    this.echo=c.createDelay(1);this.echo.delayTime.value=.31;const feedback=c.createGain(),echoWet=c.createGain();feedback.gain.value=.22;echoWet.gain.value=.12;this.echo.connect(feedback);feedback.connect(this.echo);this.echo.connect(echoWet);echoWet.connect(this.warmth);
    this.noiseBuffer=c.createBuffer(1,c.sampleRate,c.sampleRate);const noise=this.noiseBuffer.getChannelData(0);for(let i=0;i<noise.length;i++)noise[i]=random();
    this.sync();
  }
  setActive(v){this.active=!!v;this.sync();}
  setEnabled(v){this.enabled=!!v;this.sync();}
  setMix(music,effects){this.musicVolume=clamp(music);this.effectsVolume=clamp(effects);this.sync();}
  sync(){
    if(!this.context)return;const c=this.context,on=this.enabled&&this.active,t=c.currentTime;
    this.master.gain.setTargetAtTime(on?.55:0,t,.05);
    this.musicBus.gain.setTargetAtTime(on?this.musicVolume:0,t,.06);this.effectsBus.gain.setTargetAtTime(on?this.effectsVolume:0,t,.02);
    for(const v of this.voices)if(!on||v.music&&this.musicVolume===0||!v.music&&this.effectsVolume===0){v.gain.gain.cancelScheduledValues(t);v.gain.gain.setTargetAtTime(.0001,t,.01);try{v.source.stop(t+.05);}catch{}}
    if(!on||!this.musicVolume){clearInterval(this.timer);this.timer=null;return;}
    if(c.state!=='running'||this.timer)return;this.next=t+.04;this.schedule();this.timer=setInterval(()=>this.schedule(),30);
  }
  voice(source,t,duration,volume,{music=true,pan=0,attack=.009,room=false}={}){
    if(this.voices.size>=160)return;const c=this.context,g=c.createGain(),p=c.createStereoPanner();p.pan.value=clamp(pan,-1,1);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),t+Math.min(attack,duration*.25));g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    source.connect(g);g.connect(p);p.connect(music?this.warmth:this.effectsBus);if(music&&room){p.connect(this.room);p.connect(this.echo);}
    const v={source,gain:g,music};this.voices.add(v);source.onended=()=>{this.voices.delete(v);source.disconnect();g.disconnect();p.disconnect();};source.start(t);source.stop(t+duration+.025);
  }
  tone(note,t,duration,volume,options={}){const o=this.context.createOscillator();o.type=options.type??'sine';o.frequency.setValueAtTime(hz(note),t);if(options.glide!==undefined)o.frequency.exponentialRampToValueAtTime(hz(options.glide),t+duration*.8);o.detune.value=options.detune??0;this.voice(o,t,duration,volume,options);}
  noise(t,duration,volume,cutoff,options={}){
    const c=this.context,s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=this.noiseBuffer;f.type=options.filter??'bandpass';f.frequency.value=cutoff;f.Q.value=.6;s.connect(f);
    const proxy={connect:n=>f.connect(n),disconnect:()=>{s.disconnect();f.disconnect();},start:t=>s.start(t),stop:t=>s.stop(t)};Object.defineProperty(proxy,'onended',{set:fn=>s.onended=fn});this.voice(proxy,t,duration,volume,options);
  }
  bell(note,t,volume,pan=0){this.tone(note,t,1.4,volume,{room:true,pan});this.tone(note+12,t,.48,volume*.22,{room:true,pan,detune:4});}
  sequence(step,t){
    const s=step%16,bar=Math.floor(step/16),transpose=FRONTIER_MUSIC[this.mood.map]?.transpose??({glacier:2,ember:-5,tempest:-2,dunes:3,hollow:-7})[this.mood.map]??0,harmony=HARMONY[bar%8],bass=harmony.bass+transpose,notes=harmony.notes.map(n=>n+transpose),beat=60/this.bpm,battle=this.mood.phase==='battle',boss=battle&&this.mood.wave%8===0,magic=this.mood.magic>=this.mood.tech;
    if(s===0&&this.mood.weather==='monsoon')this.noise(t,beat*4,.032,1500,{filter:'lowpass',pan:-.15});
    if(s===0&&this.mood.weather==='sandstorm')this.noise(t,beat*4,.025,650,{filter:'lowpass',pan:.25});
    if(s===6&&this.mood.weather==='spores')this.bell(notes[2]+12,t,.025,.3);
    if(this.mood.map==='coral'){if(s===0)this.noise(t,beat*3,.018,900,{filter:'lowpass',pan:-.4});if(s===3||s===10)this.bell(notes[s%4]+12,t,.025,.45);}
    if(this.mood.map==='clockwork'&&s%4===0){this.noise(t,.025,.025,2300,{pan:s%8?-.35:.35});this.tone(notes[s/4%4],t,.16,.027,{type:'triangle',pan:-.2});}
    if(this.mood.map==='astral'&&s===0){this.tone(notes[1]+7,t,beat*6,.022,{attack:.5,room:true,pan:-.5});this.tone(notes[3]+12,t+.1,beat*5,.018,{attack:.7,room:true,pan:.5});}
    // Long warm string chords, a moving bass line and a sparse repeating theme.
    if(s===0){notes.forEach((n,i)=>{this.tone(n,t+i*.018,beat*4.8,.034,{type:'triangle',attack:.3,room:true,pan:(i-1.5)*.32,detune:i%2?4:-4});});}
    if(s===0||s===8||battle&&s===11)this.tone(bass-12+(s===11?7:0),t,beat*1.7,.16,{attack:.04});
    const motif=[0,2,1,3,2,1,3,2];
    if(s%2===0&&(battle||s%4===0))this.bell(notes[motif[(s/2+bar)%8]]+(magic?12:0),t,.035,Math.sin(step*.7)*.4);
    if([3,7,12].includes(s)&&bar%4!==3)this.bell(notes[(bar+s)%4]+12,t+.02,.045,bar%2?-.25:.25);
    // Soft percussion enters for combat; bosses add a deeper pulse and fills.
    if(battle){
      if(s===0||s===8||boss&&s===11)this.tone(43,t,.22,.25,{glide:24});
      if(s===4||s===12){this.noise(t,.14,.065,1500);this.tone(50,t,.12,.035,{type:'triangle'});}
      if(s%2===0||!magic)this.noise(t,.035,s%4===0?.022:.012,6500,{filter:'highpass',pan:s%2?.2:-.2});
      if(s===15&&bar%2)this.noise(t,.1,.028,2700,{pan:.3});
      if(boss&&s%4===0)this.tone(bass-12,t,beat*.6,.045,{type:'triangle'});
      if(this.mood.boost&&s%2)this.tone(notes[s%4]+12,t,.12,.025,{type:'triangle',pan:.35});
    }
  }
  schedule(until=this.context.currentTime+.12){
    if(!this.enabled||!this.active||!this.musicVolume||this.context.state==='closed')return;
    const now=this.context.currentTime;if(this.next<now-.2){this.step=Math.ceil(this.step/16)*16;this.next=now+.04;}
    while(this.next<until){this.sequence(this.step,this.next);this.next+=60/this.bpm*.25*(this.step++%2?.94:1.06);}
  }
  effect(input){
    if(!this.context||!this.enabled||!this.active||!this.effectsVolume)return;
    const event=typeof input==='string'?{type:input}:input,type=event.type,c=this.context,t=c.currentTime,key=type==='shot'?event.tower:type,previous=this.last.get(key)??-Infinity;
    if(t-previous<(type==='shot'?.16:type==='kill'?.12:.04))return;this.last.set(key,t);
    const o={music:false,pan:clamp((event.from?.x??event.x??0)/10,-.6,.6)};
    if(type==='world-strike'){this.noise(t,.7,.1,480,{...o,filter:'lowpass'});this.tone(34,t,.6,.1,o);}
    else if(type==='world-warning'){this.tone(76,t,.15,.045,o);this.tone(71,t+.18,.2,.04,o);}
    else if(type==='world-event'){this.tone(event.event==='bloodmoon'?38:52,t,.9,.09,o);}
    else if(type==='cache-collected'){[72,76,79,84].forEach((n,i)=>this.tone(n,t+i*.08,.5,.07,o));}
    else if(type==='shot'){
      if(event.tower==='mortar'){this.tone(43,t,.2,.13,{...o,glide:27});this.noise(t,.16,.065,650,{...o,filter:'lowpass'});}
      else if(event.tower==='flame'){this.noise(t,.18,.055,1400,o);}
      else if(event.tower==='storm'||event.tower==='rail'){this.tone(event.tower==='storm'?83:66,t,.14,.045,{...o,type:'sawtooth',glide:44});this.noise(t,.08,.025,3300,o);}
      else if(event.tower==='void'){this.tone(46,t,.45,.05,{...o,glide:34});}
      else if(event.tower==='venom'){this.tone(79,t,.13,.04,{...o,glide:66});}
      else this.tone(event.tower==='frost'?91:event.tower==='ember'?76:64,t,.11,.035,{...o,type:event.tower==='sentry'?'triangle':'sine',glide:55});
    }else if(['build','upgrade','research'].includes(type)){
      const notes=type==='research'?[69,72,76,83]:type==='upgrade'?[64,69,76]:[64,71];notes.forEach((n,i)=>this.tone(n,t+i*.07,.45,.065,o));
    }else if(type==='meteor'){this.tone(40,t,.75,.2,{...o,glide:22});this.noise(t,.55,.13,850,{...o,filter:'lowpass'});}
    else if(type==='stasis'){[76,83,88].forEach((n,i)=>this.tone(n,t+i*.06,.8,.07,{...o,glide:n-12}));}
    else if(type==='overdrive'){[52,59,64,76].forEach((n,i)=>this.tone(n,t+i*.05,.3,.075,{...o,type:'triangle'}));}
    else if(type==='leak'){this.tone(40,t,.32,.13,{...o,glide:34});this.noise(t,.14,.035,900,o);}
    else if(type==='wave-start'){this.tone(45,t,.65,.13,o);this.tone(52,t+.15,.5,.07,o);}
    else if(type==='wave-end'||type==='finish'){const notes=type==='finish'&&!event.won?[57,53,52,45]:[69,72,76,81];notes.forEach((n,i)=>this.tone(n,t+i*.15,.9,.075,o));}
  }
  dispose(){this.active=false;this.sync();void this.context?.close().catch(()=>{});}
}
