// Original, locally synthesized scores. No streams, samples or network requests.
export const SCORES=Object.freeze({
 woodland:{name:'Lanterns in the Leaves',bpm:76,root:48,chords:[0,5,9,7],melody:[12,16,19,23,21,19,16,14,12,19,16,24,23,19,14,16],wave:'sine'},
 frost:{name:'Under the Aurora',bpm:66,root:50,chords:[0,8,5,10],melody:[24,19,15,22,19,17,15,12,24,27,22,19,17,15,14,12],wave:'sine'},
 ember:{name:'Waltz of the Cinders',bpm:92,root:45,chords:[0,5,8,7],melody:[12,15,19,15,22,19,17,15,12,19,24,22,19,17,15,14],wave:'triangle'},
 clockwork:{name:'The Midnight Mechanism',bpm:104,root:48,chords:[0,9,5,7],melody:[12,19,16,24,14,21,17,26,16,23,19,28,17,24,21,29],wave:'triangle'},
});
const frequency=midi=>440*2**((midi-69)/12),limit=(x,a,b)=>Math.max(a,Math.min(b,x));
export class ChessAudio{
 constructor({sound=true,music=true,effects=true,volume=.55,theme='woodland'}={}){
  this.enabled=sound;this.musicEnabled=music;this.effectsEnabled=effects;this.volume=volume;this.theme=SCORES[theme]?theme:'woodland';this.active=false;this.context=null;this.timer=null;this.step=0;this.nextTime=0;this.voices=new Set();
 }
 init(context){
  if(this.context)return;this.context=context;
  this.master=context.createGain();this.musicBus=context.createGain();this.effectsBus=context.createGain();this.compressor=context.createDynamicsCompressor();
  this.master.gain.value=this.enabled?this.volume:0;this.musicBus.gain.value=this.musicEnabled?1:0;this.effectsBus.gain.value=this.effectsEnabled?1:0;
  this.compressor.threshold.value=-12;this.compressor.knee.value=15;this.compressor.ratio.value=5;this.compressor.attack.value=.003;this.compressor.release.value=.18;
  this.musicBus.connect(this.master);this.effectsBus.connect(this.master);this.master.connect(this.compressor);this.compressor.connect(context.destination);
  this.noise=context.createBuffer(1,context.sampleRate,context.sampleRate);let seed=593;
  const data=this.noise.getChannelData(0);for(let i=0;i<data.length;i++){seed=(seed*16807)%2147483647;data[i]=(seed/2147483647*2-1);}
 }
 async unlock(){
  if(!this.enabled)return;
  try{if(!this.context)this.init(new (globalThis.AudioContext||globalThis.webkitAudioContext)());if(this.active){await this.context.resume();if(this.timer===null)this.sync();}}catch{/* Audio support and permission never block play. */}
 }
 stopVoices(bus){for(const v of [...this.voices])if(!bus||v.bus===bus){try{v.source.stop();}catch{}v.source.disconnect();v.gain.disconnect();v.filter?.disconnect();this.voices.delete(v);}}
 stopTimer(){if(this.timer!==null)clearInterval(this.timer);this.timer=null;}
 sync(){
  this.stopTimer();if(!this.context||!this.active||!this.enabled||!this.musicEnabled)return;
  this.nextTime=this.context.currentTime+.04;this.tick();this.timer=setInterval(()=>this.tick(),70);
 }
 tick(){
  if(!this.context||!this.enabled||!this.musicEnabled||!this.active)return;
  const now=this.context.currentTime;if(this.nextTime<now-.2)this.nextTime=now+.03;
  let count=0;while(this.nextTime<now+.18&&count++<8){this.musicStep(this.step++,this.nextTime);this.nextTime+=60/SCORES[this.theme].bpm/2;}
 }
 setActive(value){
  if(this.active===value)return;this.active=value;
  if(!value){this.stopTimer();this.stopVoices();if(this.context?.suspend)void this.context.suspend().catch(()=>{});}
  else if(this.enabled&&this.context){void this.context.resume?.().catch(()=>{});this.sync();}
 }
 toggle(){this.enabled=!this.enabled;if(this.master)this.master.gain.setTargetAtTime(this.enabled?this.volume:0,this.context.currentTime,.02);if(this.enabled)void this.unlock();else{this.stopTimer();this.stopVoices();void this.context?.suspend?.().catch(()=>{});}return this.enabled;}
 setMusic(value){this.musicEnabled=!!value;if(this.musicBus)this.musicBus.gain.setTargetAtTime(value?1:0,this.context.currentTime,.02);this.stopVoices('music');this.sync();}
 setEffects(value){this.effectsEnabled=!!value;if(this.effectsBus)this.effectsBus.gain.setTargetAtTime(value?1:0,this.context.currentTime,.02);if(!value)this.stopVoices('effects');}
 setVolume(value){this.volume=limit(Number(value)||0,0,1);if(this.master)this.master.gain.setTargetAtTime(this.enabled?this.volume:0,this.context.currentTime,.02);}
 setTheme(theme){if(!SCORES[theme]||theme===this.theme)return;this.theme=theme;this.step=0;this.stopVoices('music');this.sync();}
 voice({frequency:hz=440,duration=.2,volume=.05,wave='sine',slide=1,time=this.context?.currentTime,delay=0,bus='effects',noise=false,filter=1800,attack=.008}={}){
  const c=this.context;if(!c||!this.active||!this.enabled||(bus==='music'?!this.musicEnabled:!this.effectsEnabled)||this.voices.size>=72)return;
  const t=Math.max(c.currentTime,time??c.currentTime)+delay,gain=c.createGain(),source=noise?c.createBufferSource():c.createOscillator();let toneFilter;
  if(noise){source.buffer=this.noise;toneFilter=c.createBiquadFilter();toneFilter.type='lowpass';toneFilter.frequency.setValueAtTime(filter,t);toneFilter.frequency.exponentialRampToValueAtTime(Math.max(50,filter*slide),t+duration);source.connect(toneFilter);toneFilter.connect(gain);}
  else{source.type=wave;source.frequency.setValueAtTime(Math.max(20,hz),t);source.frequency.exponentialRampToValueAtTime(Math.max(20,hz*slide),t+duration);source.connect(gain);}
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+attack);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);gain.connect(bus==='music'?this.musicBus:this.effectsBus);
  const voice={source,gain,bus,filter:toneFilter};this.voices.add(voice);source.onended=()=>{source.disconnect();gain.disconnect();toneFilter?.disconnect();this.voices.delete(voice);};source.start(t);source.stop(t+duration+.02);
 }
 musicStep(step,time){
  const score=SCORES[this.theme],beat=60/score.bpm,chord=score.chords[Math.floor(step/16)%4],minor=this.theme==='frost'||this.theme==='ember',third=minor?3:4;
  const note=score.root+score.melody[step%score.melody.length];
  this.voice({frequency:frequency(note),duration:beat*(this.theme==='frost'?2:1.25),volume:.035,wave:score.wave,time,bus:'music',attack:.012});
  if(step%2===0)this.voice({frequency:frequency(score.root+12+chord+[0,third,7,12][Math.floor(step/2)%4]),duration:beat*.7,volume:.018,wave:'sine',time:time+.025,bus:'music'});
  if(step%8===0){for(const n of [0,third,7])this.voice({frequency:frequency(score.root+chord+n),duration:beat*4.2,volume:.022,wave:'sine',time,bus:'music',attack:.3});this.voice({frequency:frequency(score.root-12+chord),duration:beat*2.5,volume:.05,wave:'triangle',time,bus:'music',attack:.05});}
  if(this.theme==='clockwork'||this.theme==='ember'){
   if(step%4===0)this.voice({frequency:this.theme==='ember'?85:120,slide:.45,duration:.15,volume:.038,wave:'sine',time,bus:'music'});
   if(step%2===1)this.voice({noise:true,filter:this.theme==='clockwork'?5000:1800,duration:.045,volume:.012,time,bus:'music'});
  }else if(step%8===6)this.voice({frequency:frequency(note+12),duration:beat*2,volume:.014,time,bus:'music'});
 }
 play(name){
  const tone=(frequency,duration,volume,extra={})=>this.voice({frequency,duration,volume,...extra});
  if(name==='select'){tone(660,.1,.05);return;}
  if(name==='move'){tone(240,.12,.065,{wave:'triangle',slide:.65});this.voice({noise:true,filter:650,duration:.08,volume:.035});return;}
  if(name==='check'){tone(440,.3,.06,{wave:'triangle'});tone(554,.35,.045,{delay:.09});return;}
  if(name==='win'){[523,659,784,1046].forEach((f,i)=>tone(f,.7,.06,{delay:i*.13}));return;}
 }
 battle(attack,phase='impact',index=0,time=this.context?.currentTime){
  if(!attack)return;const role=attack.piece,style=attack.style,variant=['p','n','b','r','q','k'].indexOf(role),pitch=1+index*.12;
  const tone=(hz,duration,volume,extra={})=>this.voice({frequency:hz*pitch,duration,volume,time,...extra});
  const noise=(filter,duration,volume,slide=1)=>this.voice({noise:true,filter,duration,volume,slide,time});
  if(phase==='windup'){
   noise(['b','q'].includes(role)?2400:900,.22,attack.super?.07:.045,1.8);
   tone(attack.super?140:220+variant*45,attack.super?.55:.24,attack.super?.07:.04,{wave:'triangle',slide:attack.super?3:1.6});
   if(attack.super)[0,4,7,12].forEach((n,i)=>tone(frequency(60+n),.5,.04,{delay:i*.07}));
   return;
  }
  if(['jab','lance','spear'].includes(style)){noise(3200,.11,.09,.3);tone(340,.12,.08,{wave:'triangle',slide:.45});}
  else if(['shield','charge','fist','hooves'].includes(style)){tone(style==='fist'?75:style==='charge'?105:125,.3,.16,{wave:'triangle',slide:.4});noise(900,.2,.11,.2);if(style==='hooves')tone(95,.18,.07,{delay:.09,slide:.5});}
  else if(['sweep','orbit','blades','cleave'].includes(style)){noise(4600,.23,.09,.15);tone(style==='cleave'?720:1100,.35,.06,{slide:.6});tone(1570,.2,.035,{delay:.025,slide:.8});}
  else if(['quake','boulder','fortress','meteor'].includes(style)){tone(({quake:58,boulder:88,fortress:45,meteor:72})[style],.5,.17,{slide:.35});noise(({quake:600,boulder:2200,fortress:900,meteor:3200})[style],.42,.13,.1);[0,.07,.13].forEach((d,i)=>tone(160+i*45,.12,.04,{delay:d,slide:.3}));}
  else if(['lightning','storm'].includes(style)){noise(6500,.16,.11,.3);tone(180,.16,.05,{wave:'sawtooth',slide:3});tone(65,.35,.08,{delay:.04,slide:.5});}
  else if(['runes','vortex'].includes(style)){[0,3,7].forEach((n,i)=>tone(frequency(69+n),.45,.045,{delay:i*.035,slide:.7}));noise(2200,.35,.04,.4);}
  else if(['bolt','volley','crown','eclipse'].includes(style)){const root=style==='bolt'?640:style==='volley'?900:style==='crown'?420:330;[1,1.5,2].forEach((n,i)=>tone(root*n,.38,.045,{delay:i*.025,slide:1.35}));}
  else if(style==='vault'||style==='judgment'){tone(style==='judgment'?60:90,.5,.14,{wave:'triangle',slide:.4});noise(style==='judgment'?4000:2400,.3,.07,.2);[0,7,12].forEach((n,i)=>tone(frequency((style==='judgment'?60:64)+n),.6,.055,{delay:i*.06}));}
  if(attack.super){tone(55,.65,.08,{slide:.65});tone(1046,.7,.035,{delay:.07,slide:1.5});}
 }
 dispose(){this.stopTimer();this.stopVoices();void this.context?.close?.().catch(()=>{});}
}
