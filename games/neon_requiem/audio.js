// Original generative score. Every story/puzzle cue has matching visible text.
const SCORES={
  'market-morning':{beat:.69,chords:[[48,55,60,64],[53,60,65,69],[45,52,57,60],[43,50,55,62]],motif:[0,-1,2,3,-1,1,-1,2],rain:.018},
  spire_distribution:{beat:.65,chords:[[38,45,50,57],[43,50,55,59]],motif:[0,1,-1,2,0,-1,3,-1],rain:.008},
  spire_echoes:{beat:.88,chords:[[45,52,57,60],[40,47,52,55],[43,50,55,59]],motif:[0,-1,-1,2,-1,1,-1,3],rain:.004},
  spire_crown:{beat:.72,chords:[[36,43,48,50],[38,45,50,57],[40,47,52,55]],motif:[0,-1,2,-1,1,3,-1,2],rain:.012},
  archive_records:{beat:.84,chords:[[38,45,50,53],[41,48,53,57]],motif:[0,-1,2,-1,-1,1,3,-1],rain:.012},
  archive_enforcement:{beat:.62,chords:[[36,43,48,51],[38,45,50,53]],motif:[0,0,-1,2,1,-1,3,-1],rain:.005},
  crownward:{beat:.66,chords:[[50,57,62,65],[46,53,58,62],[48,55,60,64],[45,52,57,61]],motif:[0,-1,2,1,-1,3,-1,1],rain:.045},
  archive_exhibits:{beat:.78,chords:[[38,45,50,54],[43,50,55,58]],motif:[0,-1,-1,2,1,-1,3,-1],rain:.008},
  observatory_greenhouse:{beat:.67,chords:[[45,52,57,60],[43,50,55,59]],motif:[0,-1,2,1,-1,3,-1,2],rain:.035},
  observatory_lens:{beat:.76,chords:[[40,47,52,55],[45,52,57,60]],motif:[0,-1,3,-1,1,2,-1,-1],rain:.025},
  observatory_regulator:{beat:.82,chords:[[38,45,50,57],[40,47,52,55]],motif:[0,-1,-1,2,-1,1,3,-1],rain:.008},
  'glassroot-restored':{beat:.68,chords:[[48,55,60,64],[45,52,57,60],[53,60,65,69],[43,50,55,59]],motif:[0,1,-1,2,3,-1,2,-1],rain:.03},
  flood_pumps:{beat:.65,chords:[[38,45,50,53],[41,48,53,57]],motif:[0,-1,2,-1,1,-1,3,-1],rain:.03},
  flood_passage:{beat:.71,chords:[[38,45,50,53],[43,50,55,58]],motif:[0,-1,1,-1,-1,2,-1,-1],rain:.05},
  flood_vault:{beat:.79,chords:[[40,47,52,55],[38,45,50,53]],motif:[0,-1,-1,2,-1,1,-1,-1],rain:.01},
  glassroot:{beat:.73,chords:[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,55]],motif:[0,-1,2,3,-1,1,-1,2],rain:.035},
  brinewake:{beat:.63,chords:[[41,48,53,57],[43,50,55,58],[38,45,50,53],[45,52,57,60]],motif:[0,-1,1,-1,3,2,-1,1],rain:.085},
  memorial_tunnel:{beat:.81,chords:[[40,47,52,55],[43,50,55,59]],motif:[0,-1,-1,1,-1,2,-1,-1],rain:.015},
  memorial_platform:{beat:.88,chords:[[45,52,57,60],[40,47,52,55]],motif:[0,-1,2,-1,-1,1,-1,-1],rain:.008},
  switchyard:{beat:.58,chords:[[43,50,55,59],[40,47,52,55],[45,52,57,60],[38,45,50,57]],motif:[0,-1,1,2,-1,1,3,-1],rain:.07},
  station_signals:{beat:.61,chords:[[38,45,50,53],[40,47,52,55]],motif:[0,-1,2,-1,1,-1,3,-1],rain:.02},
  station_platform:{beat:.69,chords:[[38,45,50,57],[43,50,55,58]],motif:[0,-1,-1,2,-1,1,-1,-1],rain:.06},
  station_carriage:{beat:.78,chords:[[40,47,52,55],[38,45,50,53]],motif:[0,-1,2,-1,-1,1,-1,-1],rain:.015},
  market:{beat:.52,chords:[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]],motif:[0,-1,2,1,-1,3,2,-1],rain:.13},
  'market-restored':{beat:.55,chords:[[48,55,60,64],[45,52,57,60],[53,60,65,69],[43,50,55,59]],motif:[0,1,2,-1,3,-1,2,-1],rain:.09},
  clinic:{beat:.72,chords:[[45,52,57,60],[41,48,53,57]],motif:[0,-1,-1,1,-1,-1,2,-1],rain:.018},
  'clinic-restored':{beat:.65,chords:[[48,55,60,64],[53,60,65,69],[45,52,57,60],[43,50,55,59]],motif:[0,-1,1,-1,2,3,-1,-1],rain:.015},
  reactor:{beat:.68,chords:[[33,40,45,46],[29,36,41,45]],motif:[0,-1,-1,2,-1,1,-1,-1],rain:.025},
  reactor_gallery:{beat:.57,chords:[[33,40,45,48],[36,43,48,50]],motif:[0,-1,1,-1,0,-1,2,-1],rain:.02},
  reactor_heart:{beat:.8,chords:[[29,36,41,45],[33,40,45,46]],motif:[0,-1,-1,-1,3,-1,-1,-1],rain:.012},
  battle:{beat:.28,chords:[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]],motif:[0,2,1,3,2,1,3,2],rain:.015},
};
export class AudioScene {
  constructor(enabled=true){this.enabled=enabled;this.active=true;this.scene='market';this.step=0;this.timer=null;}
  async unlock(){
    if(!this.ctx){
      const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
      this.ctx=new Audio();this.master=this.ctx.createGain();this.master.gain.value=this.enabled?.32:0;this.master.connect(this.ctx.destination);
      this.delay=this.ctx.createDelay();this.delay.delayTime.value=.37;const feedback=this.ctx.createGain();feedback.gain.value=.24;this.delay.connect(feedback);feedback.connect(this.delay);this.delay.connect(this.master);
      const buffer=this.ctx.createBuffer(1,this.ctx.sampleRate*3,this.ctx.sampleRate),samples=buffer.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*.13;
      const rain=this.ctx.createBufferSource();rain.buffer=buffer;rain.loop=true;const filter=this.ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1700;const gain=this.rainGain=this.ctx.createGain();gain.gain.value=(SCORES[this.scene]??SCORES.market).rain;rain.connect(filter);filter.connect(gain);gain.connect(this.master);rain.start();
      this.schedule();
    }
    if(this.enabled&&this.active)await this.ctx.resume().catch(()=>{});
  }
  setActive(active){this.active=active;if(this.ctx){if(active&&this.enabled)void this.ctx.resume().catch(()=>{});else void this.ctx.suspend().catch(()=>{});}}
  setScene(scene){if(this.scene===scene)return;this.scene=scene;this.step=0;if(this.ctx)this.rainGain.gain.setTargetAtTime((SCORES[scene]??SCORES.market).rain,this.ctx.currentTime,.4);}
  setEnabled(enabled){this.enabled=enabled;if(this.ctx){this.master.gain.setTargetAtTime(enabled?.32:0,this.ctx.currentTime,.08);this.setActive(this.active);}}
  tone(midi,duration,volume=.15,type='sine',when=0){if(!this.ctx||!this.enabled||!this.active)return;const c=this.ctx,t=c.currentTime+when,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=440*2**((midi-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g);g.connect(this.master);if(type==='sine')g.connect(this.delay);o.start(t);o.stop(t+duration+.1);}
  noise(duration,volume,frequency=900,endFrequency=frequency){
    if(!this.ctx||!this.enabled||!this.active)return;const c=this.ctx,t=c.currentTime,buffer=c.createBuffer(1,Math.ceil(c.sampleRate*duration),c.sampleRate),data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1);
    const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=buffer;filter.type='bandpass';filter.Q.value=.7;filter.frequency.setValueAtTime(frequency,t);filter.frequency.exponentialRampToValueAtTime(endFrequency,t+duration);
    gain.gain.setValueAtTime(.001,t);gain.gain.linearRampToValueAtTime(volume,t+Math.min(.028,duration*.2));gain.gain.exponentialRampToValueAtTime(.001,t+duration);source.connect(filter);filter.connect(gain);gain.connect(this.master);source.start();source.stop(t+duration);
  }
  cue(action,phase){
    if(phase==='prepare'){
      if(['attack','interrupt'].includes(action)){this.noise(.23,.10,450,2100);return;}
      if(action==='flee'){this.noise(.27,.06,1600,500);return;}
      if(['guard','anchor','ward','duet'].includes(action)){this.tone(55,.23,.07,'triangle');return;}
      const heavy=action==='burst'||action==='overload'||action==='charge';
      [48,55,60,67].forEach((note,i)=>this.tone(note+(heavy?-12:0),.22,.045,'sine',i*.085));this.noise(heavy?.60:.4,.04,250,heavy?1100:2400);return;
    }
    if(['attack','interrupt'].includes(action)){this.noise(.15,.27,1700,250);this.tone(35,.19,.19,'triangle');this.tone(78,.09,.065,'triangle');}
    else if(action==='spark'){this.noise(.28,.23,3600,750);[82,94,77].forEach((n,i)=>this.tone(n,.12,.065,'triangle',i*.035));}
    else if(action==='fire'){this.noise(.43,.29,320,1400);this.tone(30,.4,.20,'triangle');this.tone(54,.2,.045,'sawtooth');}
    else if(action==='burst'||action==='overload'){this.noise(.65,.32,1500,160);this.tone(27,.65,.23,'triangle');[55,62,69,74].forEach((n,i)=>this.tone(n,.72,.065,'sine',i*.03));}
    else if(action==='stagger'){this.noise(.18,.10,1400,250);this.tone(53,.2,.08,'triangle');}
    else if(action==='charge'){this.noise(.33,.09,600,1600);this.tone(42,.65,.14,'triangle');}
    else if(['guard','anchor','ward','duet'].includes(action)){this.tone(67,.3,.12,'triangle');this.tone(79,.4,.055,'sine');}
    else if(action!=='flee')this.effect(action);
  }
  schedule(){
    clearTimeout(this.timer);const battle=this.scene==='battle',score=SCORES[this.scene]??SCORES.market,beat=score.beat;
    if(this.active&&this.enabled){
      const chord=score.chords[Math.floor(this.step/16)%score.chords.length];
      if(this.step%4===0){this.tone(chord[0]-12,beat*4,.13,'triangle');for(const note of chord.slice(1))this.tone(note,beat*5,.026,'sine');}
      const index=score.motif[this.step%8];if(index>=0)this.tone(chord[index]+12,beat*2.8,battle?.11:this.scene.startsWith('clinic')?.065:.10);
      if(battle&&this.step%2===0)this.tone(33,.10,.13,'triangle');this.step++;
    }
    this.timer=setTimeout(()=>this.schedule(),beat*1000);
  }
  effect(name){
    if(name==='power'){this.tone(43,.25,.09,'triangle');this.tone(55,.5,.07,'sine',.12);}
    else if(name==='clinic_restore'){[48,55,60,64,67].forEach((n,i)=>this.tone(n,1.4,.09,'sine',i*.15));}
    else if(name==='memory'){[67,69,72].forEach((n,i)=>this.tone(n,.8,.075,'sine',i*.3));}
    else if(name==='voice'){this.noise(.25,.035,1200,700);this.tone(57,.8,.045);}
    else if(name==='attack'){this.tone(44,.15,.2,'sawtooth');this.tone(68,.08,.12,'triangle',.03);}
    else if(name==='spark'||name==='fire'||name==='burst'){[60,67,74,79].forEach((n,i)=>this.tone(n,.3,.11,'triangle',i*.06));}
    else if(name==='restore'||name==='heal'||name==='potion'||name==='ether'){[64,67,72].forEach((n,i)=>this.tone(n,.7,.15,'sine',i*.12));}
    else if(name==='win'){[60,64,67,72,76].forEach((n,i)=>this.tone(n,1.4,.13,'sine',i*.12));}
    else if(name==='encounter'){[45,46,57].forEach((n,i)=>this.tone(n,.6,.14,'triangle',i*.08));}
    else if(name==='step')this.tone(36,.05,.025,'triangle');
    else this.tone(76,.11,.09);
  }
}
