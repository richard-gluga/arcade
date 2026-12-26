const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,Number.isFinite(n)?n:min));
const frequency=note=>440*2**((note-69)/12);
export const BPM=76;
const HARMONY=[
  {bass:38,chord:[53,57,60,64,69]}, // Dm9
  {bass:38,chord:[53,57,60,64,69]},
  {bass:43,chord:[53,57,59,64,69]}, // G13
  {bass:43,chord:[53,57,59,64,69]},
  {bass:36,chord:[52,55,59,62,67]}, // Cmaj9
  {bass:36,chord:[52,55,59,62,67]},
  {bass:41,chord:[52,57,60,64,67]}, // Fmaj9
  {bass:45,chord:[55,59,60,64,67]}, // Am9 turnaround
];
export const harmonyAt=step=>HARMONY[Math.floor(Math.max(0,step)/8)%HARMONY.length];
export const stepDuration=step=>60/BPM*(step%2?.43:.57);

// Original swung lounge score and physical pool foley. All sound is local.
export class PoolAudio {
  constructor({music=true,sound=true,volume=.45}={}){
    this.musicEnabled=music;this.sfxEnabled=sound;this.volume=clamp(volume);
    this.active=false;this.context=null;this.timer=null;this.step=0;this.nextNote=0;
    this.musicVoices=new Set();this.sfxVoices=new Set();this.lastEffect=new Map();
  }
  async unlock(){
    try{
      if(!this.context){const Context=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Context)return false;this.init(new Context());}
      if(this.context.state==='suspended')await this.context.resume();
      this.sync();return this.context.state==='running';
    }catch{return false;}
  }
  init(context){
    this.context=context;
    const compressor=context.createDynamicsCompressor();compressor.threshold.value=-18;compressor.knee.value=12;compressor.ratio.value=3;compressor.attack.value=.004;compressor.release.value=.2;
    const ceiling=context.createWaveShaper(),curve=new Float32Array(2049);
    for(let i=0;i<curve.length;i++){const x=i/(curve.length-1)*2-1;curve[i]=Math.abs(x)<=.8?x:Math.sign(x)*(.8+.15*Math.tanh((Math.abs(x)-.8)/.15));}ceiling.curve=curve;
    this.master=context.createGain();this.master.gain.value=this.volume;
    compressor.connect(ceiling);ceiling.connect(this.master);this.master.connect(context.destination);
    this.music=context.createGain();this.music.gain.value=0;this.music.connect(compressor);
    this.sfx=context.createGain();this.sfx.gain.value=0;this.sfx.connect(compressor);
    this.warmth=context.createBiquadFilter();this.warmth.type='lowpass';this.warmth.frequency.value=3400;this.warmth.Q.value=.35;this.warmth.connect(this.music);
    this.room=context.createConvolver();const impulse=context.createBuffer(2,context.sampleRate*1.5,context.sampleRate);
    let seed=47;const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647*2-1;};
    for(let ch=0;ch<2;ch++){const data=impulse.getChannelData(ch);for(let i=0;i<data.length;i++)data[i]=random()*(1-i/data.length)**3;}
    this.room.buffer=impulse;const wet=context.createGain();wet.gain.value=.12;this.room.connect(wet);wet.connect(this.warmth);
    this.echo=context.createDelay(1);this.echo.delayTime.value=60/BPM*.75;
    const feedback=context.createGain(),echoWet=context.createGain();feedback.gain.value=.18;echoWet.gain.value=.1;
    this.echo.connect(feedback);feedback.connect(this.echo);this.echo.connect(echoWet);echoWet.connect(this.warmth);
    this.noiseBuffer=context.createBuffer(1,context.sampleRate,context.sampleRate);
    const data=this.noiseBuffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=random();
    this.sync();
  }
  setActive(value){this.active=!!value;this.sync();}
  setMusic(value){this.musicEnabled=!!value;this.sync();}
  setSfx(value){this.sfxEnabled=!!value;this.sync();}
  setVolume(value){this.volume=clamp(value);this.master?.gain.setTargetAtTime(this.volume,this.context.currentTime,.025);}
  stop(voices){
    if(!this.context)return;const now=this.context.currentTime;
    for(const voice of voices){voice.gain.gain.cancelScheduledValues(now);voice.gain.gain.setTargetAtTime(.0001,now,.008);try{voice.source.stop(now+.04);}catch{/* Already ended. */}}
  }
  sync(){
    if(!this.context)return;const now=this.context.currentTime,music=this.active&&this.musicEnabled,sound=this.active&&this.sfxEnabled;
    this.music.gain.setTargetAtTime(music?.72:0,now,.08);this.sfx.gain.setTargetAtTime(sound?.9:0,now,.015);
    if(!sound)this.stop(this.sfxVoices);
    if(!music){if(this.timer!==null)clearInterval(this.timer);this.timer=null;this.stop(this.musicVoices);return;}
    if(this.context.state!=='running'||this.timer!==null)return;
    this.nextNote=now+.045;this.schedule();this.timer=setInterval(()=>this.schedule(),30);
  }
  voice(source,when,duration,volume,{music=true,pan=0,attack=.004,room=false}={}){
    const c=this.context,gain=c.createGain(),stereo=c.createStereoPanner(),voices=music?this.musicVoices:this.sfxVoices;
    gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),when+Math.min(attack,duration*.3));gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
    stereo.pan.value=clamp(pan,-1,1);source.connect(gain);gain.connect(stereo);stereo.connect(music?this.warmth:this.sfx);
    if(music&&room){stereo.connect(this.room);stereo.connect(this.echo);}
    const voice={source,gain};voices.add(voice);
    source.onended=()=>{voices.delete(voice);source.disconnect();gain.disconnect();stereo.disconnect();};
    source.start(when);source.stop(when+duration+.02);return source;
  }
  tone(note,when,duration,volume,options={}){
    const osc=this.context.createOscillator();osc.type=options.type||'sine';osc.frequency.setValueAtTime(frequency(note),when);
    if(options.glide!==undefined)osc.frequency.exponentialRampToValueAtTime(frequency(options.glide),when+duration*.8);
    if(options.detune)osc.detune.value=options.detune;
    return this.voice(osc,when,duration,volume,options);
  }
  noise(when,duration,volume,cutoff,options={}){
    const c=this.context,source=c.createBufferSource(),filter=c.createBiquadFilter();source.buffer=this.noiseBuffer;
    filter.type=options.filter||'highpass';filter.frequency.value=cutoff;filter.Q.value=.6;source.connect(filter);
    // A filtered source exposes the same start/stop lifecycle to voice().
    const proxy={connect:node=>filter.connect(node),disconnect:()=>{source.disconnect();filter.disconnect();},start:t=>source.start(t,(when*.173)%Math.max(.01,1-duration)),stop:t=>source.stop(t)};
    Object.defineProperty(proxy,'onended',{set:handler=>{source.onended=handler;}});
    this.voice(proxy,when,duration,volume,options);
  }
  piano(note,time,duration,volume,pan=0){
    this.tone(note,time,duration,volume,{room:true,pan,attack:.008,detune:-3});
    this.tone(note+12,time,duration*.38,volume*.19,{room:true,pan,attack:.003,detune:3});
    this.tone(note+19,time,.16,volume*.055,{pan});
  }
  sequence(step,time){
    const s=step%8,bar=Math.floor(step/8),{bass,chord}=harmonyAt(step),beat=60/BPM;
    if(s===0||s===3||(s===7&&bar%4===3))this.tone(43,time,.19,s===0?.25:.14,{glide:28});
    if(s===2||s===6){this.noise(time,.12,.07,1400,{filter:'bandpass',pan:.13});this.tone(50,time,.085,.03);}
    this.noise(time,s%2?.045:.027,s%2?.019:.012,6500,{pan:s%2?-.22:.22});
    if(s===7&&bar%2)this.noise(time+.05,.045,.025,2200,{filter:'bandpass',pan:-.15});
    if(s===0||s===3||s===6){const note=bass+(s===3?7:s===6&&bar%2?12:0);this.tone(note,time,beat*(s===3?.8:1.2),.15,{attack:.015});this.tone(note+12,time,beat*.5,.025,{type:'triangle',attack:.02});}
    if(s===0||s===5)chord.forEach((note,i)=>this.piano(note,time+i*.009,beat*(s===0?2.5:1.35),s===0?.05:.027,(i-2)*.16));
    // Leave air between phrases; every second eight-bar pass changes register.
    if([1,4,7].includes(s)&&bar%4!==3){const index=([1,4,7].indexOf(s)+bar)%chord.length;this.piano(chord[index]+(bar%16<8?12:0),time+.017,beat*1.1,.036,s===1?-.3:.3);}
  }
  schedule(until=this.context.currentTime+.12){
    if(!this.active||!this.musicEnabled||this.context.state==='closed')return;
    const now=this.context.currentTime;
    if(this.nextNote<now-.2){this.step=Math.ceil(this.step/8)*8;this.nextNote=now+.04;}
    while(this.nextNote<until){this.sequence(this.step,this.nextNote);this.nextNote+=stepDuration(this.step++);}
  }
  effect(type,strength=.5,pan=0){
    if(!this.active||!this.sfxEnabled||!this.context||this.context.state==='closed'||(this.context.state!=='running'&&typeof this.context.startRendering!=='function'))return;
    const time=this.context.currentTime,previous=this.lastEffect.get(type)??-Infinity;
    if(time-previous<(type==='hit'?.026:type==='rail'?.065:0))return;
    this.lastEffect.set(type,time);const force=clamp(strength,.05,1),options={music:false,pan:clamp(pan,-.8,.8)};
    if(type==='cue'){
      this.noise(time,.035,.11*force,2100,{...options,filter:'bandpass'});
      this.tone(69,time,.06,.12*force,{...options,glide:57});
    }else if(type==='hit'){
      this.noise(time,.022,.095*force,3400,{...options,filter:'bandpass'});
      this.tone(91,time,.035,.075*force,options);this.tone(103,time,.018,.03*force,options);
    }else if(type==='rail'){
      this.tone(48,time,.1,.12*force,{...options,glide:41});
      this.noise(time,.048,.045*force,850,{...options,filter:'lowpass'});
    }else if(type==='pot'){
      this.tone(55,time,.17,.13,{...options,glide:35});
      this.noise(time+.02,.16,.045,1000,{...options,filter:'lowpass'});
      this.tone(76,time+.08,.038,.035,options);this.tone(68,time+.145,.045,.022,options);
    }
  }
  dispose(){this.active=false;this.sync();void this.context?.close().catch(()=>{});}
}
