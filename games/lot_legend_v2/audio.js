// Original “Commission Bossa”: swung electric piano, plucked bass, guitar stabs
// and brushed percussion. Synthesized locally; no recordings or external assets.
const hz=m=>440*2**((m-69)/12);
export class Soundtrack{
 constructor(){this.context=null;this.music=.5;this.effects=.65;this.voiceVolume=.8;this.speaking=false;this.muted=false;this.active=false;this.duck=1;this.next=0;this.step=0;this.scene='day';this.voices=new Set();this.lastFx={};}
 setup(c){this.context=c;this.master=c.createGain();this.musicBus=c.createGain();this.fxBus=c.createGain();this.voiceBus=c.createGain();this.voiceBus.connect(this.master);this.master.gain.value=.7;this.musicBus.gain.value=this.muted?0:this.music*this.duck*(this.speaking?.35:1);this.fxBus.gain.value=this.muted?0:this.effects;this.musicBus.connect(this.master);this.fxBus.connect(this.master);const compressor=c.createDynamicsCompressor();compressor.threshold.value=-9;compressor.ratio.value=6;this.master.connect(compressor);compressor.connect(c.destination);this.noise=c.createBuffer(1,c.sampleRate*.4,c.sampleRate);const a=this.noise.getChannelData(0);let seed=7451;for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;a[i]=(seed/2147483648-1);}this.mix();}
 async unlock(){try{if(!this.context){const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return;this.setup(new C());}if(this.context.state==='suspended')await this.context.resume();this.next=Math.max(this.next,this.context.currentTime+.025);}catch{}}
 mix(){if(!this.context)return;const t=this.context.currentTime;this.musicBus.gain.setTargetAtTime(this.muted?0:this.music*this.duck*(this.speaking?.35:1),t,.06);this.fxBus.gain.setTargetAtTime(this.muted?0:this.effects,t,.03);this.voiceBus.gain.setTargetAtTime(this.muted?0:this.voiceVolume,t,.03);}
 setActive(active){if(!active)this.onSilence?.();if(this.active===active)return;this.active=active;if(!this.context)return;if(active){this.next=this.context.currentTime+.025;void this.context.resume().catch(()=>{});}else{this.stop();void this.context.suspend().catch(()=>{});}}
 stop(){for(const v of this.voices)try{v.stop();}catch{}this.voices.clear();}
 voice(source,gain,bus,time,duration){source.connect(gain);gain.connect(bus);source.start(time);source.stop(time+duration+.03);this.voices.add(source);source.onended=()=>{source.disconnect();gain.disconnect();this.voices.delete(source);};}
 tone(m,time,duration,volume=.08,type='sine',bus=this.musicBus,end=null){const c=this.context;if(!c||!bus)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(hz(m),time);if(end!==null)o.frequency.exponentialRampToValueAtTime(hz(end),time+duration);g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(volume,time+.006);g.gain.exponentialRampToValueAtTime(.0001,time+duration);this.voice(o,g,bus,time,duration);}
 brush(time,volume=.04,duration=.07){const c=this.context,o=c.createBufferSource(),g=c.createGain(),filter=c.createBiquadFilter();o.buffer=this.noise;filter.type='highpass';filter.frequency.value=5000;o.connect(filter);filter.connect(g);g.gain.setValueAtTime(volume,time);g.gain.exponentialRampToValueAtTime(.0001,time+duration);g.connect(this.musicBus);o.start(time);o.stop(time+duration);this.voices.add(o);o.onended=()=>{o.disconnect();filter.disconnect();g.disconnect();this.voices.delete(o);};}
 setScene(scene){if(this.scene===scene)return;this.scene=scene;this.stop();this.step=0;this.next=(this.context?.currentTime??0)+.025;}
 nightBeat(time){const home=this.scene==='home',chords=home?[[45,52,55,59,64],[41,48,52,57,60],[48,55,59,62,67],[43,50,53,57,62]]:[[48,55,59,62,67],[45,52,55,59,64],[50,57,60,64,69],[43,53,59,62,67]],chord=chords[Math.floor(this.step/8)%4],beat=this.step%8;
  if(beat===0||beat===5){for(const n of chord.slice(1))this.tone(n,time,home?1.5:1.1,.025,'sine');this.tone(chord[0],time,.8,.14,'sine');}
  if(!home&&beat%2===0)this.brush(time,.024,.1);
  const n=chord[[3,2,4,3][Math.floor(this.step/2)%4]]+12;if(beat%2===0&&(!home||beat!==4))this.tone(n,time,home?1:.7,.055,'sine');this.step++;
 }
 beat(time){const chords=[[50,57,60,64,69],[43,53,59,64,69],[48,55,59,62,67],[45,55,61,64,70]],bar=Math.floor(this.step/8)%8,chord=chords[bar%4],beat=this.step%8;
  if([0,3,6].includes(beat)){for(const n of chord.slice(1))this.tone(n,time,.45,.032,'triangle');}
  if(beat%2===0)this.tone(chord[0]+[0,0,7,12][beat/2],time,.26,.19,'sine');
  if(beat===0||beat===4)this.tone(40,time,.15,.19,'sine',this.musicBus,22);
  this.brush(time,beat%2?.035:.018,beat===7?.13:.045);if(beat===2||beat===6){this.brush(time,.1,.12);this.tone(52,time,.08,.035,'triangle');}
  const melodies=[[76,-1,72,74,-1,69,72,-1],[74,-1,71,69,67,-1,65,-1],[67,71,-1,74,76,-1,74,71],[73,-1,70,69,-1,64,67,-1],[81,-1,76,74,72,-1,69,-1],[71,74,-1,76,74,71,69,-1],[79,-1,76,74,-1,71,67,-1],[73,-1,76,70,69,-1,67,64]],n=melodies[bar][beat];
  if(n>=0){this.tone(n,time,.37,.075,'sine');this.tone(n+12,time,.2,.012,'sine');}this.step++;
 }
 update(){if(!this.active||!this.context||this.context.state!=='running'||this.muted)return;const now=this.context.currentTime;if(this.next<now-.4)this.next=now+.02;while(this.next<now+.12){if(this.scene==='day'){this.beat(this.next);this.next+=.28846*(this.step%2?1.07:.93);}else{this.nightBeat(this.next);this.next+=this.scene==='home'?.48:.36;}}}
 fx(name){if(!this.active||!this.context||this.muted)return;const t=this.context.currentTime;if(t-(this.lastFx[name]??-10)<.12)return;this.lastFx[name]=t;const bus=this.fxBus;
  if(name==='lot_open'){this.tone(76,t,.13,.06,'sine',bus);this.tone(83,t+.07,.18,.045,'triangle',bus);}
  else if(name==='lot_horn'){this.tone(60,t,.19,.065,'sawtooth',bus);this.tone(64,t,.19,.045,'triangle',bus);this.tone(60,t+.24,.12,.045,'sawtooth',bus);}
  else if(name==='level_up'){[60,67,72,76,79,84].forEach((n,i)=>this.tone(n,t+i*.095,.42,.12,'triangle',bus));this.tone(48,t,.6,.09,'sine',bus);}
  else if(name==='ability'){[67,74,81].forEach((n,i)=>this.tone(n,t+i*.08,.28,.1,'triangle',bus));}
  else if(name==='talent'){[72,79,84].forEach((n,i)=>this.tone(n,t+i*.08,.3,.1,'sine',bus));}
  else if(name==='drive_start'){this.tone(35,t,.65,.1,'triangle',bus,52);this.tone(72,t+.2,.15,.06,'sine',bus);}
  else if(name==='coffee'){[76,81,88].forEach((n,i)=>this.tone(n,t+i*.09,.18,.08,'sine',bus));}
  else if(name==='drive_good'){[72,76,79].forEach((n,i)=>this.tone(n,t+i*.08,.2,.09,'sine',bus));}
  else if(name==='drive_bad'){this.tone(55,t,.35,.11,'triangle',bus,43);}
  else if(name==='bingo'){[72,76,79,84,88,91].forEach((n,i)=>this.tone(n,t+i*.1,.4,.12,'triangle',bus));}
  else if(name==='chaos_start'){[72,79,76,84].forEach((n,i)=>this.tone(n,t+i*.11,.3,.12,'triangle',bus));}
  else if(name==='bluff_caught'){this.tone(58,t,.6,.14,'sawtooth',bus,38);this.tone(46,t+.25,.35,.09,'triangle',bus);}
  else if(name==='bluff_round'){[67,71,74].forEach((n,i)=>this.tone(n,t+i*.055,.2,.08,'sine',bus));}
  else if(name==='comeback'){this.tone(79,t,.16,.12,'triangle',bus);this.tone(72,t+.12,.3,.1,'sine',bus);}
  else if(['last_hour','doors_closing','closing'].includes(name)){this.tone(81,t,.5,.1,'sine',bus);this.tone(74,t+.2,.6,.07,'sine',bus);}
  else if(name==='text'){this.tone(83,t,.06,.035,'sine',bus);this.tone(88,t+.045,.1,.03,'sine',bus);}
  else if(['sale','award','upgrade','bluff_win','drive_end'].includes(name)){[72,76,79,84].forEach((n,i)=>this.tone(n,t+i*.075,.45,.16,'sine',bus));this.tone(60,t,.3,.13,'triangle',bus);}
  else if(['lost','walkout'].includes(name)){this.tone(62,t,.2,.12,'triangle',bus);this.tone(57,t+.13,.3,.1,'triangle',bus);}
  else if(name==='arrival'||name==='greet'){this.tone(79,t,.23,.1,'sine',bus);this.tone(84,t+.11,.25,.08,'sine',bus);}
  else if(name==='rival_sale'){this.tone(64,t,.2,.08,'triangle',bus);this.tone(60,t+.1,.2,.07,'triangle',bus);}
  else if(name==='day_end'){[67,71,74,79,76,72].forEach((n,i)=>this.tone(n,t+i*.1,.4,.12,'sine',bus));}
  else if(name==='followup'){this.tone(74,t,.2,.1,'sine',bus);this.tone(76,t+.1,.2,.09,'sine',bus);}
  else this.tone(76,t,.07,.065,'sine',bus);
 }
}
