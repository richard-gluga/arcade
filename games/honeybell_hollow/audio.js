const KEY='honeybell:audio:v1';
export class MeadowAudio {
  constructor(){this.prefs={muted:false,music:.55,effects:.7};try{const p=JSON.parse(localStorage.getItem(KEY));if(p){this.prefs.muted=p.muted===true;for(const k of ['music','effects'])if(Number.isFinite(p[k]))this.prefs[k]=Math.max(0,Math.min(1,p[k]));}}catch{}this.active=false;this.voices=0;this.notes=0;this.step=0;this.next=0;this.available=true;}
  unlock(){if(!this.available)return;try{if(!this.ctx){const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC){this.available=false;return;}this.ctx=new AC();this.master=this.ctx.createGain();this.music=this.ctx.createGain();this.effects=this.ctx.createGain();this.compressor=this.ctx.createDynamicsCompressor();this.compressor.threshold.value=-14;this.compressor.ratio.value=6;this.music.connect(this.master);this.effects.connect(this.master);this.master.connect(this.compressor);this.compressor.connect(this.ctx.destination);this.apply();this.next=this.ctx.currentTime+.08;}if(this.ctx.state!=='running'){void this.ctx.resume().catch(()=>{});this.next=this.ctx.currentTime+.08;}}catch{this.available=false;}}
  set(key,value){this.prefs[key]=value;try{localStorage.setItem(KEY,JSON.stringify(this.prefs));}catch{}this.apply();}
  apply(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.active&&!this.prefs.muted?.55:0,t,.04);this.music.gain.setTargetAtTime(this.prefs.music,t,.03);this.effects.gain.setTargetAtTime(this.prefs.effects,t,.03);}
  setActive(active){if(this.active===active)return;this.active=active;this.apply();if(active&&this.ctx){this.next=this.ctx.currentTime+.1;}else this.next=0;}
  tone(freq,start,duration,volume=.15,type='sine',bus='music',slide=0){if(!this.ctx||this.voices>40)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,start);if(slide)o.frequency.exponentialRampToValueAtTime(slide,start+duration);g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(volume,start+.014);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(this[bus]);o.start(start);o.stop(start+duration+.03);this.voices++;this.notes++;o.onended=()=>{o.disconnect();g.disconnect();this.voices--;};}
  setEnvironment(env){this.hive=!!env.hive;this.night=this.hive||!!env.night;this.weather=env.weather.id;}
  update(){if(!this.ctx||!this.active||this.prefs.muted||this.ctx.state!=='running')return;const now=this.ctx.currentTime;if(this.next<now-.3)this.next=now+.05;if(this.next>now+.15)return;
    // Original 32-bar waltz: warm plucked arpeggios, flute phrases and a quiet bass.
    const chords=[[48,52,55,60],[53,57,60,65],[55,59,62,67],[48,52,55,60],[57,60,64,69],[53,57,60,65],[50,53,57,62],[55,59,62,67]];
    const melody=[72,76,79,76,74,72,77,81,79,77,76,74,74,79,83,81,79,74,76,79,84,79,76,72,81,84,88,84,81,79,77,81,84,81,79,77,74,77,81,77,76,74,79,83,86,83,79,74];
    const n=this.step,beat=n%6,chord=chords[Math.floor(n/6)%8],hz=m=>440*2**((m-69-(this.night?12:0))/12),t=this.next;
    this.tone(hz(chord[[0,2,1,2,3,2][beat]]),t,.58,.085,'triangle');
    if(beat===0)this.tone(hz(chord[0]-12),t,1.3,.14);
    if(n%2===0){const m=melody[(Math.floor(n/2)+Math.floor(n/96)*6)%melody.length];this.tone(hz(m),t,.66,.075);this.tone(hz(m)*2,t,.3,.012);}
    if(beat===3)this.tone(hz(chord[1]),t,.9,.035);
    this.step++;this.next+=this.night?.36:.27;
  }
  effect(name,kind){if(name==='ability'){this.power(kind);return;}if(['daylight','weather'].includes(name)){this.environmentCue(name,kind);return;}if(['wasp_warning','bird_warning','hide','unhide','evade'].includes(name)){this.encounter(name);return;}if(!this.ctx||!this.active||this.prefs.muted)return;const t=this.ctx.currentTime,notes={colony_found:[392,523,659,784],colony_establish:[523,659,784,1046,1318],colony_supply:[523,659,784],colony_provision:[440,554,660],colony_guard:[220,440,660],colony_warning:[330,440,330],colony_raid:[220,165],colony_evacuate:[440,550,660],colony_collect:[660,880],colony_travel:[330,495,740],colony_rest:[440,660],colony_forage:[660,880],hive_enter:[330,440,554,660],hive_leave:[440,554,740],hive_rest:[330,440],hive_wake:[440,660],hive_chat:[440,554],hive_recovered:[440,554,660,880],dash:[220,330,440],perfect:[784,988,1318],ramble_stop:[659,880,1046],ramble_bank:[523,659,784,1046],meadow_reward:[587,740,880,1174],race_ring:[880,1174],friendship:[523,784,1046],building:[392,523,659,784],snack:[660,880],tunnel:[330,495,740],companion_block:[392,587,784],gather:[660,880],deliver:[523,659,784],survey:[587,740,880,1174],discover:[659,784,988,1318],landmark:[587,740,880,1174],trail_return:[523,659,784,1046,1318],expedition_return:[523,659,784,1046],complete:[523,659,784,1046,1318],buy:[660,990],hurt:[220,165],rest:[440,660],burst:[180,360],full:[330,300],block:[392,587,784],rescue:[440,550,660]}[name]||[660];notes.forEach((f,i)=>this.tone(f,t+i*.07,name==='burst'?.16:.24,.12,name==='burst'?'triangle':'sine','effects',name==='burst'?f*2:0));}
  power(kind){
    if(!this.ctx||!this.active||this.prefs.muted)return;const t=this.ctx.currentTime;
    const notes=kind==='nectar_song'?[523,659,784,1046]:kind==='tailwind'?[330,495,740]:[392,587,784];
    notes.forEach((f,i)=>this.tone(f,t+i*.09,.38,.09,'sine','effects',kind==='tailwind'?f*1.5:0));
    this.tone(kind==='honey_shield'?180:220,t,.3,.035,'triangle','effects',360);this.powers=(this.powers||0)+1;
  }
  environmentCue(name,kind){
    if(!this.ctx||!this.active||this.prefs.muted)return;const t=this.ctx.currentTime;
    if(name==='daylight')[kind==='night'?392:523,kind==='night'?587:784,kind==='night'?784:1046].forEach((f,i)=>this.tone(f,t+i*.2,.65,.07,'sine','effects'));
    else if(['rain','storm'].includes(kind))for(let i=0;i<8;i++)this.tone(800+(i*137)%700,t+i*.08,.08,.025,'sine','effects',300);
    else{this.tone(380,t,.65,.035,'triangle','effects',560);this.tone(570,t+.3,.6,.025,'sine','effects',780);}
    this.environmentCues=(this.environmentCues||0)+1;
  }
  encounter(name){
    if(!this.ctx||!this.active||this.prefs.muted)return;const t=this.ctx.currentTime;
    const cue=(freq,delay,duration,volume,type='sine',slide=0)=>this.tone(freq,t+delay,duration,volume,type,'effects',slide);
    if(name==='bird_warning'){cue(1400,0,.19,.08,'sine',2300);cue(1800,.24,.22,.07,'sine',1200);}
    else if(name==='wasp_warning'){cue(145,0,.35,.085,'triangle',240);cue(170,.4,.23,.06,'triangle',130);}
    else if(name==='hide'){cue(620,0,.25,.075,'sine',400);cue(800,.1,.24,.045,'sine',560);}
    else if(name==='evade'){cue(740,0,.16,.075);cue(990,.12,.2,.07);}
    else cue(550,0,.15,.05);
    this.cues=(this.cues||0)+1;
  }
  celebrate(kind='quest'){
    if(!this.ctx||!this.active||this.prefs.muted)return;
    // Tiny three-part bee "bzz-bzz-bzzz", answered by a warm major chord.
    const t=this.ctx.currentTime,base=kind==='level'?270:kind==='growth'?240:200;
    for(let i=0;i<3;i++){const start=t+i*.27;this.tone(base+i*28,start,.2,.095,'triangle','effects',base*1.7+i*28);this.tone(base*2+i*30,start,.16,.025,'sine','effects',base*2.8);}
    [523,659,784,1046].forEach((f,i)=>this.tone(f,t+.85+i*.09,.5,.075,'sine','effects'));
    this.buzzes=(this.buzzes||0)+1;
  }
  inspect(){return {active:this.active,context:this.ctx?.state||'none',voices:this.voices,notes:this.notes,buzzes:this.buzzes||0,cues:this.cues||0,powers:this.powers||0,hive:!!this.hive,night:!!this.night,weather:this.weather||'sunshine',environmentCues:this.environmentCues||0,master:this.master?.gain.value||0,prefs:{...this.prefs}};}
}
