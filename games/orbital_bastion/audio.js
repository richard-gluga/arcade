import {THEMES,sceneFor,sceneKey,scoreStep} from './audio-score.js';
import {effectNotes,cueInterval,CRITICAL_CUES} from './audio-effects.js';
const KEY='orbital-bastion:audio:v1';
export class Sound{
 constructor(){
  this.settings={muted:false,music:.42,effects:.55};
  try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&typeof s.muted==='boolean')this.settings.muted=s.muted;for(const k of ['music','effects'])if(Number.isFinite(s?.[k]))this.settings[k]=Math.max(0,Math.min(1,s[k]));}catch{}
  this.ctx=null;this.active=false;this.step=0;this.voices=new Set();this.lastEffect={};this.variants={};this.battle=false;this.scene=sceneFor();this.wanted=this.scene;this.layers=new Set();this.burstAt=0;this.burstCount=0;this.next=0;
 }
 connect(ctx){
  this.ctx=ctx;this.music=ctx.createGain();this.effects=ctx.createGain();this.master=ctx.createGain();this.music.connect(this.master);this.effects.connect(this.master);
  this.compressor=ctx.createDynamicsCompressor();this.compressor.threshold.value=-16;this.compressor.knee.value=18;this.compressor.ratio.value=5;this.compressor.attack.value=.004;this.compressor.release.value=.2;this.master.connect(this.compressor);this.compressor.connect(ctx.destination);
  this.analyser=ctx.createAnalyser();this.master.connect(this.analyser);
  this.noiseBuffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const data=this.noiseBuffer.getChannelData(0);let seed=7193;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}
  this.mix();
 }
 async unlock(){try{if(!this.ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;this.connect(new Audio());this.timer=setInterval(()=>this.schedule(),90);}if(this.ctx.state==='suspended'&&this.active)await this.ctx.resume();this.mix();}catch{}}
 mix(){if(!this.ctx)return;const t=this.ctx.currentTime;this.music.gain.cancelScheduledValues(t);this.music.gain.setTargetAtTime(this.settings.music*.24,t,.06);this.effects.gain.setTargetAtTime(this.settings.effects*.19,t,.02);this.master.gain.setTargetAtTime(this.active&&!this.settings.muted?.7:0,t,.012);}
 stopVoices(){for(const voice of this.voices)try{voice.stop();}catch{}this.voices.clear();for(const layer of this.layers)layer.node.disconnect();this.layers.clear();this.layer=null;this.next=0;}
 set(key,value){if(key==='muted')this.settings.muted=!!value;else if(['music','effects'].includes(key)&&Number.isFinite(value))this.settings[key]=Math.max(0,Math.min(1,value));else return;if(this.settings.muted)this.stopVoices();try{localStorage.setItem(KEY,JSON.stringify(this.settings));}catch{}this.mix();}
 update(active,battle=false,context={}){
  this.battle=battle;this.wanted=sceneFor({...context,mode:context.mode||(battle?'combat':'title')});
  if(this.active===active)return;this.active=active;
  if(active){this.next=this.ctx?.currentTime||0;this.lastEffect={};if(this.ctx?.state==='suspended')void this.ctx.resume().catch(()=>{});}
  else this.stopVoices();this.mix();
 }
 newLayer(scene,at){
  if(this.layer){const old=this.layer;old.retired=true;old.node.gain.cancelScheduledValues(at);old.node.gain.setTargetAtTime(0,at,.12);if(!old.voices.size){old.node.disconnect();this.layers.delete(old);}}
  const node=this.ctx.createGain();node.gain.setValueAtTime(0,at);node.gain.linearRampToValueAtTime(1,at+.45);node.connect(this.music);this.layer={node,voices:new Set(),retired:false};this.layers.add(this.layer);this.scene={...scene};
 }
 emit(note,bus,at,group='effects',layer=null){
  if(!this.ctx||!this.active||this.settings.muted||this.settings[group]<=0||this.voices.size>=80)return;
  const ctx=this.ctx,source=note.noise?ctx.createBufferSource():ctx.createOscillator(),gain=ctx.createGain(),nodes=[source,gain];
  at=Math.max(ctx.currentTime,at+(note.delay||0));const length=note.length;
  if(note.noise){source.buffer=this.noiseBuffer;source.loop=true;const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=note.filter||1800;filter.Q.value=.65;source.connect(filter);filter.connect(gain);nodes.push(filter);}
  else{source.type=note.type||'sine';source.frequency.setValueAtTime(note.freq,at);if(note.slide)source.frequency.exponentialRampToValueAtTime(Math.max(20,note.slide),at+length);source.connect(gain);}
  gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(note.gain,at+Math.min(.012,length*.2));gain.gain.exponentialRampToValueAtTime(.0001,at+length);
  if(ctx.createStereoPanner){const pan=ctx.createStereoPanner();pan.pan.value=Math.max(-.7,Math.min(.7,note.pan||0));gain.connect(pan);pan.connect(bus);nodes.push(pan);}else gain.connect(bus);
  this.voices.add(source);layer?.voices.add(source);source.group=group;
  source.onended=()=>{this.voices.delete(source);layer?.voices.delete(source);for(const n of nodes)n.disconnect();if(layer?.retired&&!layer.voices.size){layer.node.disconnect();this.layers.delete(layer);}};
  source.start(at);source.stop(at+length+.025);
 }
 arrange(step,at){
  if(!this.layer||step%16===0&&sceneKey(this.scene)!==sceneKey(this.wanted))this.newLayer(this.wanted,at);
  this.scene.danger=this.wanted.danger;const music=scoreStep(this.scene,step);
  for(const note of music.notes)this.emit(note,this.layer.node,at,'music',this.layer);
  return music.seconds;
 }
 schedule(){
  if(!this.ctx||!this.active||this.settings.muted||this.ctx.state!=='running')return;
  const now=this.ctx.currentTime;if(!this.next||this.next<now-.2)this.next=now;
  while(this.next<now+.16)this.next+=this.arrange(this.step++,this.next);
 }
 play(event){
  if(!this.ctx||!this.active||this.settings.muted||this.settings.effects<=0)return;
  const name=typeof event==='string'?event:event?.name;if(typeof name!=='string')return;
  const now=this.ctx.currentTime;if(now-(this.lastEffect[name]??-99)<cueInterval(name))return;
  const critical=CRITICAL_CUES.has(name);if(now-this.burstAt>.1){this.burstAt=now;this.burstCount=0;}if(!critical&&(this.burstCount>=7||this.voices.size>=56))return;
  const notes=effectNotes(name,this.variants[name]||0);if(!notes.length)return;
  this.variants[name]=(this.variants[name]||0)+1;this.lastEffect[name]=now;this.burstCount++;
  if(critical&&this.voices.size>74){for(const v of this.voices){if(v.group==='effects'){try{v.stop();}catch{}this.voices.delete(v);if(this.voices.size<=70)break;}}}
  if(critical){this.music.gain.cancelScheduledValues(now);this.music.gain.setTargetAtTime(this.settings.music*.14,now,.025);this.music.gain.setTargetAtTime(this.settings.music*.24,now+.28,.18);}
  const pan=typeof event==='object'&&Number.isFinite(event.x)?Math.max(-.65,Math.min(.65,(event.x-360)/550)):0;
  for(const note of notes)this.emit({...note,pan},this.effects,now);
 }
 dispose(){clearInterval(this.timer);this.active=false;this.stopVoices();if(this.ctx)void this.ctx.close().catch(()=>{});this.ctx=null;}
 inspect(){let peak=0;if(this.analyser){const data=new Float32Array(this.analyser.fftSize);this.analyser.getFloatTimeDomainData(data);peak=Math.max(...data.map(Math.abs));}return {settings:{...this.settings},active:this.active,state:this.ctx?.state||'locked',voices:this.voices.size,step:this.step,peak,theme:THEMES[this.scene.sector].name,mode:this.scene.mode,boss:this.scene.boss,section:Math.floor(this.step/128)%4,layers:this.layers.size};}
}
