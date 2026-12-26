/* Original procedural soundtrack and arcade effects. No audio downloads. */
class StrikeAudio {
  constructor() {
    this.enabled = true;
    this.running = false;
    this.ctx = null;
    this.step = 0;
    this.timer = null;
  }
  init() {
    if (!this.ctx) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      this.ctx = new Context();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.32 : 0;
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.ratio.value = 5;
      this.focusFilter=this.ctx.createBiquadFilter();this.focusFilter.type='lowpass';this.focusFilter.frequency.value=18000;
      this.master.connect(this.focusFilter);this.focusFilter.connect(compressor);
      compressor.connect(this.ctx.destination);
      this.noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 1.5, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    this.ctx.resume().catch(() => {});
  }
  setScene(scene) { this.scene=scene; }
  setBulletTime(active) {
    if(this.bulletTime===active)return;
    this.bulletTime=active;
    if(this.ctx){this.focusFilter.frequency.setTargetAtTime(active?1900:18000,this.ctx.currentTime,.12);if(active)this.tone(440,.45,'sine',.12,90);}
  }
  toggle() {
    this.enabled = !this.enabled;
    this.init();
    if (this.ctx) this.master.gain.setTargetAtTime(this.enabled ? .32 : 0, this.ctx.currentTime, .05);
    return this.enabled;
  }
  tone(frequency, duration, type = 'sine', volume = .1, slide = frequency, delay = 0) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, frequency), now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, slide), now + duration);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + .008);
    gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    osc.connect(gain); gain.connect(this.master);
    osc.start(now); osc.stop(now + duration + .025);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }
  noise(duration, volume, cutoff = 1200, delay = 0) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime + delay;
    const source = this.ctx.createBufferSource(), filter = this.ctx.createBiquadFilter(), gain = this.ctx.createGain();
    source.buffer = this.noiseBuffer;
    filter.type = 'lowpass'; filter.frequency.value = cutoff;
    gain.gain.setValueAtTime(volume, now); gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    source.connect(filter); filter.connect(gain); gain.connect(this.master);
    source.start(now); source.stop(now + duration);
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
  }
  play(name, variant = 0) {
    if (!this.enabled || !this.ctx) return;
    if(name==='graze')this.tone(1050+variant*100,.075,'sine',.045,1700);
    if(name==='chain-up')[0,.07,.14].forEach((delay,i)=>this.tone(440*Math.pow(2,(variant+i)/6),.18,'triangle',.1,880,delay));
    if(name==='shutter-warn'){[0,.16,.32].forEach((d,i)=>this.tone(620+i*110,.12,'sine',.085,620+i*110,d));}
    if(name==='precision'){[784,1175,1568].forEach((f,i)=>this.tone(f,.24,'sine',.13,f,i*.065));}
    if(name==='component-break'){this.noise(.7,.28,1800);this.tone(210,.8,'sawtooth',.12,32);this.tone(75,.6,'sine',.28,24);}
    if(name==='siege-arrival'){this.noise(1.4,.17,600);[0,.3,.6].forEach(d=>this.tone(110,1.1,'sawtooth',.09,55,d));}
    if(name==='shot'){
      if(variant===3){this.tone(1480,.13,'sine',.045,640);this.tone(740,.10,'triangle',.022,330);}
      else if(variant===4){this.noise(.09,.07,4200);this.tone(1700,.12,'sawtooth',.025,180);}
      else if(variant===5){this.tone(390,.19,'triangle',.045,960);this.tone(590,.16,'sine',.025,220,.035);}
      else this.tone(variant === 1 ? 1050 : variant === 2 ? 240 : 660, .065, 'triangle', .045, variant === 1 ? 310 : 140);
    }
    if (name === 'drone-burst') this.tone(870,.09,'triangle',.035,450);
    if (name === 'drone-lance') this.tone(1450,.2,'sine',.055,260);
    if (name === 'drone-seeker') { this.noise(.12,.04,1800);this.tone(330,.18,'triangle',.05,90); }
    if (name === 'drone-shield') { this.tone(1200,.18,'sine',.075,600);this.tone(1800,.12,'triangle',.045,900,.04); }
    if (name === 'weather-front') { this.noise(1.2,.07,variant==='snow'?1400:650);this.tone(130,.8,'sine',.045,75); }
    if (name === 'weather-warn') { this.tone(520,.12,'sine',.065,680);this.tone(680,.1,'sine',.04,520,.17); }
    if (name === 'thunder') { this.noise(.85,.22,850);this.tone(80,.7,'sine',.2,28); }
    if (name === 'meteor-impact') { this.noise(.6,.2,2000);this.tone(140,.55,'triangle',.15,24); }
    if (name === 'explosion') { this.noise(.25, .25, 1700); this.tone(100, .25, 'sine', .3, 28); }
    if (name === 'hit') { this.noise(.15, .2, 3000); this.tone(180, .28, 'sawtooth', .1, 35); }
    if (name === 'pickup') [440, 554.37, 659.25, 880].forEach((f, i) => this.tone(f, .14, 'sine', .2, f, i * .055));
    if (name === 'select') this.tone(660, .08, 'sine', .15, 880);
    if (name === 'purchase') [330,440,660,990].forEach((f,i)=>this.tone(f,.22,'triangle',.15,f,i*.07));
    if (name === 'refit') [220,330,440].forEach((f,i)=>this.tone(f,.6,'sine',.17,f*1.5,i*.15));
    if (name === 'shield') { this.tone(1200,.2,'sine',.12,330); this.tone(660,.35,'triangle',.08,990); }
    if (name === 'bomb') { this.noise(1.3, .5, 2000); this.tone(180, 1.5, 'sine', .65, 22); this.tone(900, .8, 'sawtooth', .1, 80); }
    if (name === 'warning') [0, .25, .5].forEach(d => this.tone(440, .18, 'square', .1, 320, d));
    if (name === 'win') [293.66, 369.99, 440, 587.33, 739.99, 880].forEach((f, i) => this.tone(f, .6, 'triangle', .2, f, i * .12));
    if (name === 'lose') [293.66, 261.63, 220, 146.83].forEach((f, i) => this.tone(f, .5, 'triangle', .2, f, i * .2));
  }
  start() {
    this.init(); this.stop();
    if (!this.ctx) return;
    this.running = true; this.step = 0; this.nextBeat = this.ctx.currentTime + .05;
    this.timer = setInterval(() => this.schedule(), 40);
    this.schedule();
  }
  stop() { this.running = false; clearInterval(this.timer); this.timer = null; }
  schedule() {
    if (!this.running || !this.ctx) return;
    const siege=this.scene==='siege',ice=this.scene==='foundry'||siege;
    const beat = 60 / ((siege?144:ice?124:132)*(this.bulletTime?.55:1)) / 4;
    while (this.nextBeat < this.ctx.currentTime + .14) {
      const s = this.step % 64, delay = Math.max(0, this.nextBeat - this.ctx.currentTime);
      const chord = Math.floor(s / 16), roots = ice?[130.81,98,116.54,87.31]:[146.83,116.54,130.81,110];
      const root = roots[chord];
      if (s % 4 === 0) this.tone(150, .22, 'sine', .45, 35, delay);
      if (s % 8 === 4) { this.noise(.13, .17, 6000, delay); this.tone(180, .1, 'triangle', .12, 90, delay); }
      if (s % 2 === 0) this.noise(.035, s % 4 === 2 ? .08 : .035, 10000, delay);
      if (s % 2 === 0) this.tone(root / 2 * (s % 8 === 6 ? 2 : 1), .18, 'sawtooth', .075, root / 2, delay);
      const arpeggio = ice?[0,12,7,15,19,12,7,10]:[0,7,12,15,12,7,19,15];
      if(siege&&s%4===2)this.tone(root,.15,'square',.035,root*.5,delay);
      const freq = root * 2 ** (arpeggio[s % 8] / 12);
      this.tone(freq * 2, .16, 'triangle', .055, freq * 2, delay);
      if (s % 16 === 0) [1, 2 ** (3 / 12), 1.5].forEach(m => this.tone(root * m, 1.6, 'sine', .055, root * m, delay));
      this.step++; this.nextBeat += beat;
    }
  }
}
window.strikeAudio = new StrikeAudio();
