const KEY='hexsteel:audio:v1';
export class Audio {
 constructor(){this.ctx=null;this.running=false;this.timer=null;this.step=0;this.voices=new Set();this.settings={muted:false,music:.32,effects:.6};try{const v=JSON.parse(localStorage.getItem(KEY));if(v){this.settings.muted=v.muted===true;for(const k of ['music','effects'])if(Number.isFinite(v[k]))this.settings[k]=Math.max(0,Math.min(1,v[k]));}}catch{} }
 async unlock(){try{if(!this.ctx){const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return;this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=.55;this.limiter=this.ctx.createDynamicsCompressor();this.master.connect(this.limiter);this.limiter.connect(this.ctx.destination);this.music=this.ctx.createGain();this.effects=this.ctx.createGain();this.music.connect(this.master);this.effects.connect(this.master);}if(this.ctx.state==='suspended')await this.ctx.resume();this.mix();if(this.running&&!this.timer){this.running=false;this.update(true);}}catch{}}
 mix(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const k of ['music','effects']){this[k].gain.cancelScheduledValues(t);this[k].gain.setTargetAtTime(this.settings.muted?0:this.settings[k],t,.03);}}
 set(key,value){this.settings[key]=key==='muted'?!!value:Math.max(0,Math.min(1,Number(value)));try{localStorage.setItem(KEY,JSON.stringify(this.settings));}catch{}this.mix();}
 note(freq,start,duration,volume,type='sine',bus='music',end=null){if(!this.ctx||this.voices.size>45)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain(),t=this.ctx.currentTime+start;o.type=type;o.frequency.setValueAtTime(freq,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+duration);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(this[bus]);o._gain=g;o._bus=bus;this.voices.add(o);o.onended=()=>{this.voices.delete(o);o.disconnect();g.disconnect();};o.start(t);o.stop(t+duration+.03);}
 play(kind){if(!this.running||this.settings.muted||!this.ctx)return;const sounds={harvest:[[880,.22,.13],[1320,.28,.1],[1760,.4,.07]],deliver:[[523,.18,.12],[659,.2,.12],[784,.25,.1],[1046,.45,.08]],construct:[[110,.13,.2],[165,.16,.17],[330,.4,.14]],select:[[440,.09,.12],[660,.12,.08]],move:[[150,.12,.16],[220,.15,.1]],attack:[[95,.3,.28],[52,.4,.25],[740,.12,.08]],capture:[[330,.25,.2],[440,.3,.2],[660,.5,.16]],recruit:[[180,.15,.17],[360,.18,.16],[540,.25,.13]],power:[[220,.6,.16],[330,.8,.16],[440,1,.16],[660,1.2,.1]],turn:[[220,.25,.12],[293.66,.4,.12],[440,.65,.1]],victory:[[261.63,.5,.16],[329.63,.7,.16],[392,.9,.16],[523.25,1.5,.16]],defeat:[[220,.5,.14],[196,.65,.14],[146.83,1.2,.15]]};(sounds[kind]||sounds.select).forEach(([freq,dur,vol],i)=>this.note(freq,i*.065,dur,vol,kind==='attack'?'sawtooth':'triangle','effects',kind==='attack'?freq*.3:null));}
 noise(duration,volume,frequency=1800){
  if(!this.ctx||this.voices.size>45)return;
  const ctx=this.ctx,t=ctx.currentTime,buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buffer;filter.type='lowpass';filter.frequency.setValueAtTime(frequency,t);filter.frequency.exponentialRampToValueAtTime(180,t+duration);
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
  source.connect(filter);filter.connect(gain);gain.connect(this.effects);source._gain=gain;source._bus='effects';source._filter=filter;this.voices.add(source);
  source.onended=()=>{this.voices.delete(source);source.disconnect();filter.disconnect();gain.disconnect();};source.start(t);source.stop(t+duration);
 }
 combat({kind,strike}){
  if(!this.running||this.settings.muted||!this.ctx)return;
  const {magic,heavy,kind:weapon}=strike.weapon;
  if(kind==='charge'){
   this.note(magic?220:90,0,.24,.08,magic?'sine':'triangle','effects',magic?660:170);
  }else if(kind==='launch'){
   const beam=['beam','lightning'].includes(weapon),burst=weapon==='burst';
   this.noise(weapon==='flame'?.4:.16,magic?.09:.17,beam?4800:2200);
   for(let i=0;i<(burst?3:1);i++)this.note(beam?740:magic?520:140,i*.045,beam?.3:.17,magic?.13:.2,magic?'sine':'sawtooth','effects',beam?180:magic?180:45);
   if(magic)this.note(1040,0,.28,.08,'triangle','effects',440);
  }else if(kind==='impact'){
   this.note(heavy?75:110,0,.32,heavy?.32:.24,'sine','effects',28);this.noise(heavy?.42:.25,heavy?.28:.19,magic?3600:1600);
   if(magic)this.note(880,0,.35,.1,'triangle','effects',330);
  }else if(kind==='destroy'){
   this.noise(.65,.25,900);this.note(65,0,.6,.27,'sine','effects',24);
   if(magic)for(let i=0;i<3;i++)this.note(660*2**(i/3),i*.055,.45,.07,'sine','effects');
  }
 }
 ability(id){
  if(!this.running||this.settings.muted||!this.ctx)return;
  if(id==='freeze'){for(let i=0;i<4;i++)this.note(880*2**(i/6),i*.055,.3,.065,'sine','effects');}
  else if(id==='rift'){this.note(110,0,.5,.13,'sine','effects',660);this.note(660,.12,.45,.08,'triangle','effects',165);}
  else if(id==='chain'){this.noise(.16,.12,4500);for(let i=0;i<3;i++)this.note(740-i*120,i*.065,.18,.09,'triangle','effects',220);}
  else if(id==='overclock'){this.note(80,0,.35,.14,'sawtooth','effects',320);this.note(440,.23,.16,.07,'sine','effects');}
  else if(id==='shield'){this.note(220,0,.6,.1,'sine','effects');this.note(330,.08,.5,.08,'triangle','effects');}
  else this.play(id==='salvage'?'deliver':id==='rescue'?'capture':id==='demolish'?'attack':'construct');
 }
 stopEffects(){for(const o of this.voices)if(o._bus==='effects'){try{o.stop();o.disconnect();o._gain?.disconnect();o._filter?.disconnect();}catch{}this.voices.delete(o);}}
 update(active){const running=!!active&&!document.hidden&&true;if(running===this.running)return;this.running=running;if(this.timer){clearInterval(this.timer);this.timer=null;}if(!running){for(const o of this.voices)try{o.stop();o.disconnect();o._gain?.disconnect();o._filter?.disconnect();}catch{}this.voices.clear();this.ctx?.suspend().catch(()=>{});}else if(this.ctx){this.ctx.resume().catch(()=>{});this.sequence();this.timer=setInterval(()=>this.sequence(),330);}}
 sequence(){if(!this.running||!this.ctx||this.settings.muted)return;const notes=[0,7,12,14,7,3,10,7,0,7,15,14,12,7,10,3],roots=[146.83,130.81,174.61,110],root=roots[Math.floor(this.step/32)%4],n=notes[this.step%16];this.note(root*2**(n/12),0,.75,.1,'triangle');if(this.step%4===0)this.note(root/2,0,1.3,.13,'sine');if(this.step%16===0){this.note(root,0,3,.055,'sine');this.note(root*1.5,0,3,.045,'sine');}if(this.step%2===0)this.note(this.step%4===0?60:90,0,.15,.13,'sine', 'music',30);this.step++;}
 inspect(){return {settings:{...this.settings},running:this.running,state:this.ctx?.state,voices:this.voices.size,loops:this.timer?1:0,step:this.step};}
}
