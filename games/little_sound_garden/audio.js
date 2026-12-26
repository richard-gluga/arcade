import {ACTIVITY_TYPES} from './contract.js?v=20261222-worlds';
const tunes={
  farm:[0,4,7,12,7,4,2,7],sea:[12,9,7,4,2,4,7,9],
  safari:[0,7,0,4,9,7,4,2],space:[7,14,12,19,16,12,7,4],
  beach:[4,7,9,12,9,4,7,2],home:[12,7,4,2,0,4,2,0],
};
const PREF_KEY='little-sound-garden:preferences:v1';
export function readPreferences(){
  let s={};try{s=JSON.parse(localStorage.getItem(PREF_KEY)||'{}')||{};}catch{}
  const volume=(key,value)=>Number.isFinite(s[key])?Math.max(0,Math.min(1,s[key])):value;
  // Replace the old adaptive default once; deliberate choices made in this
  // version, and existing fixed two/four-picture preferences, remain saved.
  const mode=s.mode==='two'?'two':s.mode==='auto'&&s.pictureChoicesVersion===2?'auto':'four';
  return {activity:ACTIVITY_TYPES.includes(s.activity)?s.activity:'mix',muted:s.muted===true,music:volume('music',.18),effects:volume('effects',.45),voice:volume('voice',.9),mode,pictureChoicesVersion:2,echo:s.echo===true,outside:s.outside!==false,practice:['all','first',...'abcdefghijklmnopqrstuvwxyz'].includes(s.practice)?s.practice:'all',automatic:s.automatic!==false,voiceName:typeof s.voiceName==='string'?s.voiceName.slice(0,200):''};
}
export function tone(context,destination,frequency,at,duration,amplitude=.12){
  const oscillator=context.createOscillator(),gain=context.createGain();
  oscillator.type='sine';oscillator.frequency.value=frequency;
  gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(amplitude,at+.018);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  oscillator.connect(gain).connect(destination);oscillator.start(at);oscillator.stop(at+duration+.03);
  oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();};return oscillator;
}
export class GardenAudio{
  constructor(onSpeaking=()=>{},onFailure=()=>{}){this.preferences=readPreferences();this.onSpeaking=onSpeaking;this.onFailure=onFailure;this.allowed=false;this.paused=false;this.epoch=0;this.buffers=new Map();this.nodes=new Set();this.speech=globalThis.speechSynthesis;this.voices=[];this.refreshVoices=()=>{this.voices=this.speech?.getVoices().filter(v=>v.lang.toLowerCase().startsWith('en'))||[];};this.refreshVoices();this.speech?.addEventListener('voiceschanged',this.refreshVoices);}
  save(){try{localStorage.setItem(PREF_KEY,JSON.stringify(this.preferences));}catch{}this.sync(this.allowed,this.paused);}
  unlock(){
    if(!this.context)try{const C=globalThis.AudioContext||globalThis.webkitAudioContext;this.context=new C();this.master=this.context.createGain();this.master.gain.value=.8;this.analyser=this.context.createAnalyser();this.master.connect(this.analyser).connect(this.context.destination);for(const name of ['music','effects','voice']){this[name]=this.context.createGain();this[name].connect(this.master);}this.beat=0;}catch{this.onFailure('audio');}
    this.sync(this.allowed,this.paused);
    // Both speech and AudioContext are first used by the explicit Play gesture.
    if(this.context&&this.allowed&&!this.preferences.muted)void this.context.resume().catch(()=>{});
  }
  sync(allowed,paused=false){
    this.allowed=allowed;this.paused=paused;const audible=allowed&&!this.preferences.muted;
    if(!audible){this.cancel();clearInterval(this.timer);this.timer=null;for(const node of this.nodes)try{node.stop();}catch{}this.nodes.clear();if(this.context&&this.context.state!=='closed')void this.context.suspend().catch(()=>{});return;}
    if(!this.context)return;
    void this.context.resume().catch(()=>{});this.mix();
    if(this.musicQuiet){clearInterval(this.timer);this.timer=null;}else if(!this.timer){this.beat=0;this.musicTick();this.timer=setInterval(()=>this.musicTick(),440);}
  }
  mix(){if(!this.context)return;const p=this.preferences,t=this.context.currentTime;this.music.gain.setTargetAtTime(p.music*(this.musicQuiet?0:this.speaking?.16:this.paused?.2:1),t,.07);this.effects.gain.setTargetAtTime(p.effects,t,.02);this.voice.gain.setTargetAtTime(p.voice,t,.02);}
  playTone(frequency,delay,duration,amplitude=.12,bus='music'){
    if(!this.context||!this.allowed||this.preferences.muted)return;
    const n=tone(this.context,this[bus],frequency,this.context.currentTime+delay,duration,amplitude);this.nodes.add(n);n.addEventListener('ended',()=>this.nodes.delete(n));
  }
  musicTick(){
    if(!this.allowed||this.preferences.muted||this.context?.state!=='running')return;
    // Original 32-beat music-box phrase, with alternating answers and soft roots.
    const melody=[0,4,7,12,7,4,2,7, 0,4,9,12,9,7,4,2, 0,3,7,12,10,7,3,7, 0,4,7,9,7,4,2,4];
    const roots=[261.63,220,174.61,196],b=this.beat++%32,root=roots[Math.floor(b/8)];
    if(b%8!==7)this.playTone(root*2**((tunes[this.world]?.[b%8]??melody[b])/12),0,.65,.11);
    if(b%4===0){this.playTone(root/2,0,1.4,.08);this.playTone(root,0,1.2,.045);}
  }
  effect(kind){const notes=kind==='adventure'?[523.25,659.25,783.99,1046.5,783.99,1046.5]:kind==='correct'?[523.25,659.25,783.99]:kind==='tap'?[440]:[392,440];notes.forEach((n,i)=>this.playTone(n,i*.13,.32,kind==='correct'?.17:.07,'effects'));}
  cancel(){++this.epoch;this.speech?.cancel();this.finishSpeech?.();this.finishSpeech=null;if(this.phonemeNode){try{this.phonemeNode.stop();}catch{}this.phonemeNode=null;}this.finishPhoneme?.();this.finishPhoneme=null;this.finishGap?.();this.finishGap=null;this.speaking=false;this.onSpeaking(false);this.mix();}
  voiceChoice(){return this.voices.find(v=>v.name===this.preferences.voiceName)||this.voices.find(v=>v.lang.toLowerCase()==='en-gb')||this.voices.find(v=>v.lang.toLowerCase().startsWith('en-gb'))||this.voices[0];}
  async say(text,epoch,pitch=1.04){
    if(epoch!==this.epoch||!this.allowed||this.preferences.muted||this.preferences.voice===0)return;
    if(!this.speech||!globalThis.SpeechSynthesisUtterance){this.onFailure('speech');return;}
    await new Promise(resolve=>{
      const u=new SpeechSynthesisUtterance(text),voice=this.voiceChoice();u.lang='en-GB';if(voice)u.voice=voice;u.rate=.86;u.pitch=pitch;u.volume=this.preferences.voice;
      let done=false,startTimer,endTimer;
      const finish=failed=>{if(done)return;done=true;clearTimeout(startTimer);clearTimeout(endTimer);if(this.finishSpeech===finish)this.finishSpeech=null;if(failed&&epoch===this.epoch)this.onFailure('speech');resolve();};
      this.finishSpeech=finish;u.onend=()=>finish(false);u.onerror=()=>finish(true);u.onstart=()=>{clearTimeout(startTimer);endTimer=setTimeout(()=>{finish(true);this.speech.cancel();},15000);};
      startTimer=setTimeout(()=>{finish(true);this.speech.cancel();},2500);
      try{this.speech.speak(u);}catch{finish(true);}
    });
  }
  async clip(letter,epoch){
    if(epoch!==this.epoch||!this.allowed||this.preferences.muted||!this.context||this.preferences.voice===0)return;
    try{
      const path=letter.startsWith('call-')?`./assets/calls/${letter.slice(5)}.wav`:`./assets/sounds/${letter==='k'?'c':letter==='q'?'qu':letter}.${letter==='o'?'wav':'mp3'}`;
      if(!this.buffers.has(letter))this.buffers.set(letter,fetch(path,{signal:AbortSignal.timeout(5000)}).then(r=>{if(!r.ok)throw Error('Sound unavailable');return r.arrayBuffer();}).then(b=>this.context.decodeAudioData(b)).catch(e=>{this.buffers.delete(letter);throw e;}));
      const buffer=await this.buffers.get(letter);if(epoch!==this.epoch||!this.allowed||this.preferences.muted)return;
      await new Promise(resolve=>{const n=this.context.createBufferSource();n.buffer=buffer;n.connect(this.voice);this.phonemeNode=n;
        // Some browsers leave a suspended source pending without an ended event.
        const timer=setTimeout(()=>{try{n.stop();}catch{}finish();if(epoch===this.epoch)this.onFailure('phoneme');},1000*buffer.duration+1500);
        const finish=()=>{clearTimeout(timer);n.onended=null;n.disconnect();if(this.phonemeNode===n)this.phonemeNode=null;if(this.finishPhoneme===finish)this.finishPhoneme=null;resolve();};this.finishPhoneme=finish;n.onended=finish;n.start();});
    }catch{if(epoch===this.epoch)this.onFailure('phoneme');}
  }
  async gap(epoch){
    if(epoch!==this.epoch||!this.allowed||this.preferences.muted||this.preferences.voice===0)return;
    await new Promise(resolve=>{
      const finish=()=>{clearTimeout(timer);if(this.finishGap===finish)this.finishGap=null;resolve();};
      const timer=setTimeout(finish,450);this.finishGap=finish;
    });
  }
  async sequence(parts){
    this.cancel();const epoch=this.epoch;if(!this.allowed||this.preferences.muted||this.preferences.voice===0)return;
    this.speaking=true;this.onSpeaking(true);this.mix();
    for(const part of parts){
      if(epoch!==this.epoch)break;
      if(typeof part==='string')await this.say(part,epoch);
      else if(part.note){
        part.bounce?.();
        this.playTone(part.note,0,.35,.24,'effects');
        await this.say(part.text,epoch,part.pitch);
        await this.gap(epoch);
      }
      else for(let n=0,repeats=Number.isInteger(part.repeat)?Math.max(1,Math.min(3,part.repeat)):1;n<repeats&&epoch===this.epoch;n++){
        if(n)await this.gap(epoch);
        if(epoch===this.epoch)await this.clip(part.sound,epoch);
      }
    }
    if(epoch===this.epoch){this.speaking=false;this.onSpeaking(false);this.mix();}
  }
  samples(){if(!this.analyser)return [];const a=new Float32Array(this.analyser.fftSize);this.analyser.getFloatTimeDomainData(a);return [...a];}
}
