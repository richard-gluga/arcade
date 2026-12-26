import {noteHz} from './music-scores.js';
const PATCHES={
 bass:{ratio:1,index:1.7,decay:.08,sustain:.30,attack:.004,release:.035,cutoff:850},
 brass:{ratio:1,index:1.65,decay:.11,sustain:.64,attack:.012,release:.075,cutoff:3900,vibrato:5},
 guitar:{ratio:1,index:3.2,decay:.10,sustain:.33,attack:.003,release:.055,cutoff:3300,vibrato:3},
 glass:{ratio:2.01,index:2.4,decay:.11,sustain:.18,attack:.004,release:.13,cutoff:5200},
 epiano:{ratio:1,index:2.1,decay:.095,sustain:.22,attack:.005,release:.11,cutoff:3400},
 marimba:{ratio:3.5,index:1.0,decay:.04,sustain:.05,attack:.003,release:.07,cutoff:4200},
 bell:{ratio:2.001,index:1.7,decay:.10,sustain:.12,attack:.004,release:.16,cutoff:5000},
 flute:{ratio:2,index:.18,decay:.10,sustain:.75,attack:.023,release:.09,cutoff:2200,vibrato:7},
 organ:{wave:'triangle',sustain:.72,attack:.004,release:.035,cutoff:2500},
 pulse:{wave:'pulse',sustain:.58,attack:.005,release:.045,cutoff:3600,vibrato:4},
 pad:{wave:'sawtooth',sustain:.62,attack:.09,release:.22,cutoff:1000},
};
const DRUMS=new Set(['kick','snare','clap','hat','openhat','tom','crash']);
export class MusicSynth{
 constructor(context,destination){
  this.ctx=context;this.voices=new Set();this.buffers=new Map();this.peakVoices=0;this.ends=[];
  this.input=context.createGain();this.compressor=context.createDynamicsCompressor();this.compressor.threshold.value=-14;this.compressor.knee.value=12;this.compressor.ratio.value=3;this.compressor.attack.value=.004;this.compressor.release.value=.12;
  this.input.connect(this.compressor);this.output=context.createGain();this.output.gain.value=.86;this.compressor.connect(this.output);this.output.connect(destination);
  this.send=context.createGain();this.send.gain.value=.15;this.delay=context.createDelay(1);this.delay.delayTime.value=.26;this.feedback=context.createGain();this.feedback.gain.value=.16;this.echoFilter=context.createBiquadFilter();this.echoFilter.type='lowpass';this.echoFilter.frequency.value=2800;this.echoPan=context.createStereoPanner();this.echoPan.pan.value=.38;
  this.send.connect(this.delay);this.delay.connect(this.echoFilter);this.echoFilter.connect(this.feedback);this.feedback.connect(this.delay);this.echoFilter.connect(this.echoPan);this.echoPan.connect(this.input);
  const real=new Float32Array(33),imag=new Float32Array(33);for(let i=1;i<33;i++){real[i]=Math.sin(2*Math.PI*i*.25)/(Math.PI*i);imag[i]=(1-Math.cos(2*Math.PI*i*.25))/(Math.PI*i);}this.pulse=context.createPeriodicWave(real,imag);
 }
 tempo(bpm){this.delay.delayTime.setTargetAtTime(60/bpm*.75,this.ctx.currentTime,.06);}
 percussion(kind){
  if(this.buffers.has(kind))return this.buffers.get(kind);
  const durations={kick:.30,snare:.23,clap:.25,hat:.055,openhat:.25,tom:.25,crash:.75},duration=durations[kind],sr=this.ctx.sampleRate,buffer=this.ctx.createBuffer(1,Math.ceil(sr*duration),sr),data=buffer.getChannelData(0);let seed=137+kind.length*191,last=0;
  for(let i=0;i<data.length;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/2147483648-1,t=i/sr,high=(noise-last)*.5;last=noise;let value;
   if(kind==='kick')value=Math.sin(2*Math.PI*(45*t+110*(1-Math.exp(-t*32))/32))*Math.exp(-t*19)+high*.1*Math.exp(-t*160);
   else if(kind==='snare')value=high*.9*Math.exp(-t*23)+Math.sin(2*Math.PI*185*t)*.35*Math.exp(-t*29);
   else if(kind==='clap'){const burst=[0,.013,.027].reduce((n,start)=>n+(t>=start?Math.exp(-(t-start)*90):0),0);value=high*(burst*.48+Math.exp(-t*18)*.25);}
   else if(kind==='tom')value=Math.sin(2*Math.PI*(78*t+125*(1-Math.exp(-t*18))/18))*Math.exp(-t*17);
   else{const metal=(Math.sin(t*2*Math.PI*4217)+Math.sin(t*2*Math.PI*6311))*.12;value=(high*.8+metal)*Math.exp(-t*(kind==='hat'?70:kind==='crash'?7:19));}
   const edge=Math.min(1,(duration-t)/.012);data[i]=Math.round(Math.max(-1,Math.min(1,value*edge))*32767)/32767;
  }
  this.buffers.set(kind,buffer);return buffer;
 }
 play(event,time){
  this.ends=this.ends.filter(end=>end>time);if(this.ends.length>=64)return false;
  const c=this.ctx,isDrum=DRUMS.has(event.instrument),p=PATCHES[event.instrument];if(!isDrum&&!p)return false;
  const gain=c.createGain(),pan=c.createStereoPanner();pan.pan.value=event.pan||0;gain.connect(pan);pan.connect(this.input);
  const nodes=[gain,pan],sources=[];let end,source;
  if(isDrum){source=c.createBufferSource();source.buffer=this.percussion(event.instrument);source.connect(gain);gain.gain.setValueAtTime(event.volume,time);end=time+source.buffer.duration;sources.push(source);nodes.push(source);}
  else{
   const hz=noteHz(event.midi),length=Math.max(.035,event.duration),attack=Math.min(p.attack,length*.25),hold=Math.max(attack+.005,length*.28);end=time+length+p.release;
   source=c.createOscillator();source.frequency.setValueAtTime(hz,time);sources.push(source);nodes.push(source);
   const filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.setValueAtTime(p.cutoff,time);filter.Q.value=.55;nodes.push(filter);source.connect(filter);filter.connect(gain);
   if(p.wave==='pulse')source.setPeriodicWave(this.pulse);else source.type=p.wave||'sine';
   if(p.ratio){const mod=c.createOscillator(),amount=c.createGain();mod.frequency.setValueAtTime(hz*p.ratio,time);amount.gain.setValueAtTime(hz*p.index,time);amount.gain.exponentialRampToValueAtTime(hz*p.index*.14,time+p.decay);mod.connect(amount);amount.connect(source.frequency);sources.push(mod);nodes.push(mod,amount);}
   if(p.vibrato){const curve=Float32Array.from({length:32},(_,i)=>Math.sin(i/31*length*5.5*Math.PI*2)*p.vibrato*Math.min(1,i/7));source.detune.setValueCurveAtTime(curve,time,length);}
   if(event.instrument==='pad')source.detune.setValueAtTime((event.pan||0)*12,time);
   gain.gain.setValueAtTime(.00001,time);gain.gain.linearRampToValueAtTime(event.volume,time+attack);gain.gain.exponentialRampToValueAtTime(Math.max(.00001,event.volume*p.sustain),time+hold);gain.gain.setValueAtTime(Math.max(.00001,event.volume*p.sustain),time+length);gain.gain.exponentialRampToValueAtTime(.00001,end);
   if(!['bass','pad'].includes(event.instrument))pan.connect(this.send);
  }
  const voice={gain,sources,nodes,start:time,end};this.voices.add(voice);this.ends.push(end);this.peakVoices=Math.max(this.peakVoices,this.ends.length);
  source.onended=()=>{this.voices.delete(voice);for(const node of nodes)node.disconnect();};
  for(const oscillator of sources){oscillator.start(time);oscillator.stop(end+.01);}return true;
 }
 stop(fade=.035){
  this.ends=[];const t=this.ctx.currentTime;
  for(const v of this.voices){
   const gain=v.gain.gain;
   // Unstarted notes must stay silent; cancelling their envelope would expose GainNode's default gain of 1.
   if(v.start>t){gain.cancelScheduledValues(t);gain.setValueAtTime(.00001,t);}
   else if(gain.cancelAndHoldAtTime)gain.cancelAndHoldAtTime(t);
   else{const current=gain.value;gain.cancelScheduledValues(t);gain.setValueAtTime(current,t);}
   gain.setTargetAtTime(.00001,t,Math.max(.003,fade/4));for(const source of v.sources)try{source.stop(t+fade);}catch{}
  }
 }
}
