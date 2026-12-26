// Original score, "Postcards from Bramble Valley". No samples or network requests.
export const AUDIO_DEFAULTS=Object.freeze({sound:true,musicVolume:.55,effectsVolume:.7});
export function audioPreferences(value){
  const volume=(key)=>Number.isFinite(value?.[key])?Math.max(0,Math.min(1,value[key])):AUDIO_DEFAULTS[key];
  return {sound:typeof value?.sound==='boolean'?value.sound:true,musicVolume:volume('musicVolume'),effectsVolume:volume('effectsVolume')};
}
const BEAT=60/78;
const CHORDS=[[50,57,61,66],[45,57,61,64],[47,54,57,62],[43,55,59,62],[42,54,57,62],[40,55,59,64],[43,55,59,62],[45,55,61,64]];
const MELODIES=[
  [78,null,81,78,76,null,74,null],[76,null,73,null,69,73,76,null],
  [74,null,78,81,78,null,74,null],[71,null,74,null,78,76,74,null],
  [78,null,76,74,69,null,74,null],[76,null,79,null,78,76,74,null],
  [74,71,67,null,71,null,74,null],[73,null,76,73,69,null,null,null],
  [81,null,78,null,76,74,76,null],[76,null,81,80,76,null,73,null],
  [78,null,81,null,83,81,78,null],[79,null,78,74,71,null,74,null],
  [78,76,74,null,73,null,74,null],[79,null,78,76,74,null,71,null],
  [74,null,71,67,71,74,78,null],[76,null,73,null,74,null,null,null]
];
// Thirty-two bars: a theme, answering phrase, airy interlude, then a homecoming.
export function musicBar(index,towns=3){
  const bar=((index%32)+32)%32,chord=CHORDS[bar%8],section=Math.floor(bar/8),notes=[];
  const add=(beat,midi,voice,duration,level,pan=0)=>notes.push({beat,midi,voice,duration,level,pan});
  add(0,chord[0]-12,'bass',2.7,.13);add(2,chord[0]-5,'bass',1.7,.08);
  const pattern=[1,2,3,2,1,3,2,3];
  for(let n=0;n<8;n++)add(n*.5,chord[pattern[n]]+(section===2?0:12),'pluck',.8,.065,n%2?.25:-.25);
  MELODIES[(bar%8)+(section%2)*8].forEach((note,n)=>{if(note!==null&&(section!==2||n%2===0))add(n*.5,note+(section===2?-12:0),'bell',1.7,.07,n%2?-.12:.12);});
  if(section!==2&&towns>=5)for(const note of chord.slice(1))add(0,note,'pad',3.8,.018);
  for(let n=0;n<4;n++)add(n,n%2?83:79,'tick',.08,.018,n%2?.35:-.35);
  return notes.sort((a,b)=>a.beat-b.beat);
}
const hz=midi=>440*2**((midi-69)/12);
export class Sound {
  constructor(preferences){
    this.preferences=audioPreferences(preferences);this.context=null;this.voices=new Set();this.cooldowns=new Map();this.foreground=true;this.ducked=true;this.towns=3;this.bar=0;this.timer=null;this.sleepTimer=null;this.pendingResume=null;this.unavailable=false;
  }
  get enabled(){return this.preferences.sound;}
  get audible(){return this.enabled&&this.foreground&&(this.preferences.musicVolume>0||this.preferences.effectsVolume>0);}
  unlock(){
    if(!this.audible)return;
    try{if(!this.context){const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio){this.unavailable=true;return;}this.context=new Audio();this.setup();}this.wake();}catch{this.unavailable=true;}
  }
  setup(){
    const c=this.context;this.master=c.createGain();this.master.gain.value=0;
    const limit=c.createDynamicsCompressor();limit.threshold.value=-12;limit.knee.value=12;limit.ratio.value=5;limit.attack.value=.006;limit.release.value=.2;
    this.master.connect(limit);limit.connect(c.destination);
    this.music=c.createGain();this.effects=c.createGain();this.music.gain.value=0;this.effects.gain.value=0;this.music.connect(this.master);this.effects.connect(this.master);
    // A very small, filtered room tail keeps the music-box notes soft.
    const delay=c.createDelay(.5),feedback=c.createGain(),filter=c.createBiquadFilter(),wet=c.createGain();delay.delayTime.value=.21;feedback.gain.value=.18;filter.type='lowpass';filter.frequency.value=1800;wet.gain.value=.15;
    this.music.connect(delay);delay.connect(filter);filter.connect(feedback);feedback.connect(delay);filter.connect(wet);wet.connect(this.master);
    this.noise=c.createBuffer(1,Math.ceil(c.sampleRate*.25),c.sampleRate);const data=this.noise.getChannelData(0);let seed=731;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}
  }
  ramp(param,value,seconds=.12){const t=this.context.currentTime;param.cancelScheduledValues(t);param.setValueAtTime(param.value,t);param.linearRampToValueAtTime(value,t+seconds);}
  mix(){if(!this.context)return;this.ramp(this.master.gain,this.audible?.8:0,.06);this.ramp(this.music.gain,this.preferences.musicVolume*(this.ducked?.3:1),.4);this.ramp(this.effects.gain,this.preferences.effectsVolume,.06);}
  wake(){
    clearTimeout(this.sleepTimer);this.sleepTimer=null;this.mix();
    if(!this.context||!this.audible)return;
    if(this.context.state==='running'){this.startClock();return;}
    if(this.pendingResume)return;
    this.pendingResume=this.context.resume().then(()=>{this.unavailable=false;if(this.audible)this.startClock();else this.sleep();}).catch(()=>{this.unavailable=true;}).finally(()=>{this.pendingResume=null;});
  }
  startClock(){if(this.timer!==null||!this.audible||!this.preferences.musicVolume||this.context.state!=='running')return;this.next=this.context.currentTime+.12;this.pending=[];this.schedule();this.timer=setInterval(()=>this.schedule(),60);}
  stopClock(){clearInterval(this.timer);this.timer=null;this.pending=[];}
  sleep(){
    this.stopClock();if(!this.context)return;this.mix();this.stopVoices();clearTimeout(this.sleepTimer);
    this.sleepTimer=setTimeout(()=>{this.sleepTimer=null;if(!this.audible)void this.context.suspend().catch(()=>{});},90);
  }
  stopVoices(group){for(const v of this.voices)if(!group||v.group===group){const t=this.context.currentTime;try{v.gain.gain.cancelScheduledValues(t);v.gain.gain.setValueAtTime(Math.max(.0001,v.gain.gain.value),t);v.gain.gain.exponentialRampToValueAtTime(.0001,t+.04);v.source.stop(t+.05);}catch{}}}
  setPreferences(value){
    this.preferences=audioPreferences({...this.preferences,...value});
    if(!this.audible)this.sleep();else{if(!this.preferences.musicVolume){this.stopClock();this.stopVoices('music');}if(!this.preferences.effectsVolume)this.stopVoices('effects');if(this.context)this.wake();}
  }
  setScene({foreground,ducked,towns}){
    const changed=this.foreground!==foreground||this.ducked!==ducked;this.foreground=foreground;this.ducked=ducked;this.towns=towns||3;
    if(changed&&this.context){if(this.audible)this.wake();else this.sleep();}
  }
  schedule(){
    const c=this.context;if(!this.audible||!this.preferences.musicVolume||c.state!=='running')return;
    const now=c.currentTime;
    // A stalled browser drops old notes instead of rushing through missed bars.
    if(this.next<now-.4){this.next=now+.1;this.pending=[];}
    if(this.next<now+.22){this.pending.push(...musicBar(this.bar++,this.towns).map(n=>({...n,time:this.next+n.beat*BEAT})));this.next+=4*BEAT;}
    while(this.pending.length&&this.pending[0].time<now+.22){const note=this.pending.shift();if(note.time>=now-.03)this.note(note,Math.max(now,note.time),'music');}
    this.pending.sort((a,b)=>a.time-b.time);
  }
  voice({frequency,time,duration,level,type='sine',group='effects',pan=0,attack=.008,endFrequency,noise=false,cutoff=3000}){
    const c=this.context;if(!c||this.voices.size>=100)return;
    const source=noise?c.createBufferSource():c.createOscillator(),gain=c.createGain(),filter=c.createBiquadFilter(),panner=c.createStereoPanner();
    if(noise)source.buffer=this.noise;else{source.type=type;source.frequency.setValueAtTime(frequency,time);if(endFrequency)source.frequency.exponentialRampToValueAtTime(endFrequency,time+duration);}
    filter.type='lowpass';filter.frequency.value=cutoff;panner.pan.value=pan;
    gain.gain.setValueAtTime(0,time);gain.gain.linearRampToValueAtTime(level,time+attack);gain.gain.exponentialRampToValueAtTime(.0001,time+duration);
    source.connect(filter);filter.connect(gain);gain.connect(panner);panner.connect(group==='music'?this.music:this.effects);
    const v={source,gain,group};this.voices.add(v);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();panner.disconnect();this.voices.delete(v);};source.start(time);source.stop(time+duration+.03);
  }
  note(n,time,group='music'){
    const f=hz(n.midi),base={frequency:f,time,duration:n.duration,level:n.level,pan:n.pan,group};
    if(n.voice==='tick'){this.voice({...base,noise:true,duration:.045,cutoff:1700});return;}
    if(n.voice==='bass'){this.voice({...base,type:'triangle',attack:.03,cutoff:450});return;}
    if(n.voice==='pad'){this.voice({...base,type:'triangle',attack:.35,cutoff:850});return;}
    this.voice({...base,type:n.voice==='pluck'?'triangle':'sine',cutoff:2400});
    if(n.voice==='bell')this.voice({...base,frequency:f*2.005,level:n.level*.16,duration:n.duration*.55,cutoff:3500});
  }
  play(kind){
    const c=this.context;if(!this.audible||!this.preferences.effectsVolume||!c||c.state!=='running')return;
    const t=c.currentTime,last=this.cooldowns.get(kind)??-Infinity,cooldown={delivery:.65,depart:4,warning:16,rival_notice:5,road_open:4,click:.09}[kind]??.12;
    if(t-last<cooldown)return;this.cooldowns.set(kind,t);
    const chime=(notes,level=.12,spacing=.105)=>notes.forEach((midi,i)=>this.note({midi,voice:'bell',duration:.65,level,pan:0},t+i*spacing,'effects'));
    const tap=(time,pitch=440,level=.1)=>{this.voice({frequency:pitch,endFrequency:pitch*.55,time,duration:.08,level,type:'triangle'});this.voice({time,duration:.055,level:level*.35,noise:true,cutoff:2000});};
    if(kind==='track'||kind==='bridge'){tap(t,600);tap(t+.1,780);if(kind==='bridge')chime([62,69],.08,.13);}
    else if(kind==='storm'||kind==='flood'){this.voice({time:t,duration:kind==='storm'?1.2:.8,level:.035,noise:true,cutoff:kind==='storm'?500:1100,attack:.12});chime([62,57],.045,.24);}
    else if(kind==='rival_notice'){chime([62,69,66],.065,.18);}
    else if(kind==='road_open'){tap(t,260,.055);tap(t+.12,320,.05);chime([57,64,69],.06,.16);}
    else if(kind==='courier_depart')chime([81,86,93],.07,.07);
    else if(kind==='freight_depart'){tap(t,180,.06);tap(t+.15,230,.05);chime([50,57],.06,.18);}
    else if(kind==='tunnel'){tap(t,170,.08);tap(t+.15,220,.06);chime([57,64,69],.07,.14);}
    else if(kind==='medal')chime([74,81,86,90],.09,.14);
    else if(kind==='repair'){tap(t,460,.07);tap(t+.12,650,.06);chime([74,81],.065,.13);}
    else if(kind==='remove'){tap(t,430,.08);tap(t+.09,280,.06);}
    else if(kind==='delivery')chime([81,86],.075,.13);
    else if(kind==='purchase')chime([74,78,81],.11);
    else if(kind==='town'||kind==='upgrade'||kind==='complete')chime([62,69,74,78,81,86],.11,.14);
    else if(kind==='contract'||kind==='streak')chime([74,78,81,86],.1,.12);
    else if(kind==='express'){chime([69,74,81],.08,.06);}
    else if(kind==='depart'){for(const f of [hz(74),hz(78)])this.voice({frequency:f,endFrequency:f*1.015,time:t,duration:.55,level:.022,attack:.07});}
    else if(kind==='warning')chime([74,69,74],.075,.2);
    else if(kind==='end')chime([74,69,66,62],.09,.22);
    else if(kind==='error')tap(t,230,.065);
    else if(kind==='click')tap(t,720,.035);
  }
  destroy(){this.stopClock();clearTimeout(this.sleepTimer);this.stopVoices();if(this.context)void this.context.close().catch(()=>{});}
}
