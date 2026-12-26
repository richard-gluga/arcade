const hz=n=>440*2**((n-69)/12);
const CHORDS=[[48,55,59,62,64],[45,52,55,59,60],[50,57,60,64,65],[43,53,57,59,64]];
const MELODIES=[[76,null,79,null,74,76,null,71,72,null,76,79,null,74,72,null],[72,null,71,67,null,69,72,null,76,null,74,72,71,null,67,null],[69,null,72,null,77,76,null,72,74,null,69,65,null,67,69,null],[71,null,74,76,null,74,71,null,69,67,null,71,74,null,72,null]];
export class Sound{
 constructor(){this.enabled=true;this.music=true;this.muted=false;this.musicVolume=.55;this.effectsVolume=.75;this.context=null;this.step=0;this.nextAt=0;this.playing=false;this.scheduled=0;this.racing=false;this.musicGain=-1;this.effectsGain=-1;this.driveMix=0;this.driveFrames=0;this.wheelAt=0;}
 unlock(){if(this.muted||!this.enabled&&!this.music)return;try{if(!this.context){this.context=new (window.AudioContext||window.webkitAudioContext)();this.connect();}if(this.context.state==='suspended')void this.context.resume().catch(()=>{});}catch{}}
 connect(){const c=this.context;this.master=c.createDynamicsCompressor();this.master.threshold.value=-18;this.master.knee.value=20;this.master.ratio.value=3;this.master.connect(c.destination);this.musicBus=c.createGain();this.musicBus.gain.value=0;this.musicBus.connect(this.master);this.fxBus=c.createGain();this.fxBus.gain.value=this.effectsVolume;this.fxBus.connect(this.master);const length=Math.ceil(c.sampleRate*.4);this.noise=c.createBuffer(1,length,c.sampleRate);const data=this.noise.getChannelData(0);let seed=73;for(let i=0;i<length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=(seed/4294967296)*2-1;}}
 voice(note,time,duration=.45,volume=.08,type='triangle',bus=this.musicBus){if(!this.context||!bus)return;const c=this.context,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(hz(note),time);g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),time+.012);g.gain.exponentialRampToValueAtTime(.0001,time+duration);o.connect(g);g.connect(bus);o.start(time);o.stop(time+duration+.02);o.onended=()=>{o.disconnect();g.disconnect();};}
 drum(kind,time,volume=1){const c=this.context,g=c.createGain();g.connect(this.musicBus);let source,filter;if(kind==='kick'){source=c.createOscillator();source.frequency.setValueAtTime(128,time);source.frequency.exponentialRampToValueAtTime(42,time+.14);g.gain.setValueAtTime(.18*volume,time);g.gain.exponentialRampToValueAtTime(.0001,time+.2);source.connect(g);source.start(time);source.stop(time+.21);}else{source=c.createBufferSource();source.buffer=this.noise;filter=c.createBiquadFilter();filter.type=kind==='snare'?'bandpass':'highpass';filter.frequency.value=kind==='snare'?1700:6500;filter.Q.value=.7;source.connect(filter);filter.connect(g);const duration=kind==='snare'?.12:.035;g.gain.setValueAtTime((kind==='snare'?.075:.03)*volume,time);g.gain.exponentialRampToValueAtTime(.0001,time+duration);source.start(time);source.stop(time+duration+.01);}source.onended=()=>{source.disconnect();filter?.disconnect();g.disconnect();};}
 schedule(time,step,race){
  const beat=step%16,bar=Math.floor(step/16),chord=CHORDS[bar%4],phrase=Math.floor(bar/4)%4;
  if(beat===0||beat===10){for(const [i,n]of chord.slice(1).entries()){this.voice(n+12,time+i*.008,beat===0?1.75:.9,.035,'triangle');this.voice(n+24,time+i*.008,.7,.006,'sine');}}
  if([0,6,8,14].includes(beat))this.voice(chord[0]-(beat===14?0:12)+(beat===6?7:0),time,.35,.17,'sine');
  if(beat===0||beat===8||race&&beat===11)this.drum('kick',time);
  if(beat===4||beat===12)this.drum('snare',time);
  if(beat%2===0||race)this.drum('hat',time,beat%4===0?1:.48);
  // Four melodic phrases rotate over a sixteen-bar form, with breathing room.
  const note=MELODIES[(bar+phrase)%4][beat];
  if(note!==null&&(phrase!==2||beat%4===0)){this.voice(note+(phrase===3?12:0),time,.48,phrase===3?.025:.045,'sine');this.voice(note+12,time+.08,.6,.006,'sine');}
  if(race&&beat%2===1)this.voice(chord[1+(beat%4)]+24,time,.15,.017,'triangle');
  this.scheduled++;
 }
 tone(frequency,duration=.12,type='sine',volume=.045,delay=0){if(this.muted||!this.enabled||!this.context)return;this.voice(69+12*Math.log2(frequency/440),this.context.currentTime+delay,duration,volume,type,this.fxBus);}
 makeDrive(){
  const c=this.context,bus=c.createGain();bus.gain.value=0;bus.connect(this.fxBus);
  const motor=c.createOscillator(),harmonic=c.createOscillator(),filter=c.createBiquadFilter(),motorGain=c.createGain(),road=c.createBufferSource(),roadFilter=c.createBiquadFilter(),roadGain=c.createGain(),tyre=c.createBufferSource(),tyreFilter=c.createBiquadFilter(),tyreGain=c.createGain();
  motor.type='sawtooth';harmonic.type='triangle';filter.type='lowpass';filter.frequency.value=380;motorGain.gain.value=0;motor.connect(filter);harmonic.connect(filter);filter.connect(motorGain);motorGain.connect(bus);
  road.buffer=this.noise;road.loop=true;roadFilter.type='lowpass';roadFilter.frequency.value=450;roadGain.gain.value=0;road.connect(roadFilter);roadFilter.connect(roadGain);roadGain.connect(bus);
  tyre.buffer=this.noise;tyre.loop=true;tyreFilter.type='bandpass';tyreFilter.frequency.value=1200;tyreFilter.Q.value=2.4;tyreGain.gain.value=0;tyre.connect(tyreFilter);tyreFilter.connect(tyreGain);tyreGain.connect(bus);
  const sources=[motor,harmonic,road,tyre];for(const n of sources)n.start();
  this.driveNodes={bus,motor,harmonic,filter,motorGain,road,roadFilter,roadGain,tyre,tyreFilter,tyreGain,sources};
 }
 stopDrive(){if(!this.driveNodes)return;const nodes=this.driveNodes;for(const s of nodes.sources){try{s.stop();}catch{}}for(const [key,n]of Object.entries(nodes))if(key!=='sources')n.disconnect();this.driveNodes=null;this.driveMix=0;this.wheelAt=0;}
 drive(s,motion,active){
  if(!this.context)return;const c=this.context,audible=active&&s&&this.enabled&&!this.muted&&this.effectsVolume>0&&c.state==='running';
  if(!audible){if(this.driveNodes){this.driveNodes.bus.gain.setTargetAtTime(0,c.currentTime,.025);this.driveMix=0;this.driveSleepAt??=c.currentTime;if(c.currentTime-this.driveSleepAt>.15)this.stopDrive();}return;}
  this.driveSleepAt=null;if(!this.driveNodes)this.makeDrive();this.mixDrive(s,motion);
 }
 mixDrive(s,motion){
  const c=this.context,n=this.driveNodes,t=c.currentTime,base={bicycle:108,roadbike:153,hatchback:194,van:180,truck:151,plane:300}[s.vehicle],ratio=Math.min(1.5,s.position.speed/base),bike=s.vehicle==='bicycle'||s.vehicle==='roadbike';
  this.driveFrames++;this.driveMix=Math.min(1,ratio);n.bus.gain.setTargetAtTime(1,t,.04);
  const gear=Math.min(3,Math.floor(ratio*3.5)),revs=ratio*3.5-gear,engine={hatchback:43,van:34,truck:27,plane:66}[s.vehicle]||0;
  const pitch=engine*(1+(s.vehicle==='plane'?ratio*2:revs*.85)+motion.throttle*.15);
  n.motor.frequency.setTargetAtTime(Math.max(25,pitch),t,.08);n.harmonic.frequency.setTargetAtTime(Math.max(40,pitch*2.01),t,.08);n.filter.frequency.setTargetAtTime(260+ratio*280+motion.throttle*170,t,.08);
  n.motorGain.gain.setTargetAtTime(bike?0:(.018+ratio*.022)*(motion.throttle?.95:.65),t,.06);
  n.roadGain.gain.setTargetAtTime(Math.min(.09,ratio*(motion.road?.035:.075)),t,.05);
  n.tyreGain.gain.setTargetAtTime(s.airborne?0:Math.min(.16,(motion.slip/160+Number(motion.braking)*ratio*.2))*(bike?.45:1),t,.04);
  n.tyreFilter.frequency.setTargetAtTime(850+Math.min(1800,motion.slip*11),t,.06);
  if(bike&&ratio>.08&&t>=this.wheelAt){this.voice(motion.throttle?49:72,t,.024,motion.throttle?.015:.009,'triangle',n.bus);this.wheelAt=t+1/(motion.throttle?3+ratio*5:7+ratio*8);}
 }
 siren(active){if(!active||!this.context||this.muted||!this.enabled){this.sirenAt=0;return;}const t=this.context.currentTime;if(t<(this.sirenAt||0))return;this.tone(Math.floor(t*2)%2?620:830,.3,'sine',.045);this.sirenAt=t+.34;}
 play(kind){this.unlock();if(kind==='throw'){this.tone(280,.06,'triangle',.04);this.tone(530,.1,'sine',.035,.06);}else if(kind==='skill'){this.tone(660,.09,'sine',.06);this.tone(880,.13,'sine',.055,.06);}else if(kind==='delivery'||kind==='milestone'||kind==='rival-win'){[523.25,659.25,783.99,1046.5].forEach((n,i)=>this.tone(n,.22,'sine',.07,i*.075));}else if(kind==='pickup'){this.tone(392,.15);this.tone(523,.2,'sine',.06,.1);}else if(kind==='bump')this.tone(85,.12,'triangle',.09);else if(kind==='rival-lost'){this.tone(330,.15);this.tone(294,.22,'triangle',.04,.12);}else if(kind==='buy'){this.tone(440,.13);this.tone(660,.24,'sine',.07,.1);}else this.tone(490,.06,'sine',.035);}
 update(dt,active,race=false){
  if(!this.context)return;const c=this.context,shouldPlay=!!(!this.muted&&this.music&&active&&c.state==='running');this.racing=!!race;
  const effectsGain=this.enabled&&!this.muted&&(typeof document==='undefined'||!document.hidden&&true)?this.effectsVolume:0,musicGain=shouldPlay?this.musicVolume:0;
  if(effectsGain!==this.effectsGain){this.fxBus.gain.setTargetAtTime(effectsGain,c.currentTime,.02);this.effectsGain=effectsGain;}
  if(musicGain!==this.musicGain){this.musicBus.gain.setTargetAtTime(musicGain,c.currentTime,.04);this.musicGain=musicGain;}
  if(!shouldPlay){this.playing=false;this.nextAt=0;return;}
  if(!this.playing||this.nextAt<c.currentTime-.25)this.nextAt=c.currentTime+.035;
  this.playing=true;
  while(this.nextAt<c.currentTime+.12){this.schedule(this.nextAt,this.step++,race);this.nextAt+=60/94/4;}
 }
 inspect(){return {music:this.music,effects:this.enabled,muted:this.muted,volume:this.musicVolume,effectsVolume:this.effectsVolume,context:this.context?.state||'locked',playing:this.playing,scheduled:this.scheduled,racing:this.racing,driveMix:this.driveMix,driveFrames:this.driveFrames,driveSources:this.driveNodes?.sources.length||0,track:Math.floor(this.step/64)%4===3?'Golden Hour Run':'Morning Post'};}
}
