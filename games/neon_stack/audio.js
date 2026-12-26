const midi = n => 440 * 2 ** ((n - 69) / 12);
const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, Number.isFinite(n) ? n : min));
const ROOTS = [38,38,34,34,41,41,36,36,43,43,34,34,38,38,36,36];
const CHORDS = [[0,3,7,10],[0,3,7,10],[0,4,7,11],[0,4,7,11],
  [0,4,7,11],[0,4,7,11],[0,4,7,14],[0,4,7,14],
  [0,3,7,10],[0,3,7,10],[0,4,7,11],[0,4,7,11],
  [0,3,7,10],[0,3,7,10],[0,4,7,14],[0,4,7,14]];

export const TRACK_TEMPOS = Object.freeze({circuit:128,aurora:88,solar:112});
export function musicTempo(intensity, level = 1, theme = 'circuit') {
  return (TRACK_TEMPOS[theme]??128) + clamp(intensity) * (theme==='aurora'?14:theme==='solar'?24:32) + clamp((level - 1) * .65, 0, 6);
}

// Original 16-bar D-minor progression. Rewards borrow the current harmony,
// making the player's actions part of the same piece of music.
export function harmonyAt(step, theme = 'circuit') {
  const bar = Math.floor(Math.max(0, step) / 16) % 16;
  if(theme==='aurora')return {root:[45,45,41,41,48,48,43,43][bar%8],chord:[[0,3,7,14],[0,3,7,14],[0,4,7,11],[0,4,7,11],[0,4,7,14],[0,4,7,14],[0,5,7,14],[0,5,7,14]][bar%8],bar};
  if(theme==='solar')return {root:[36,43,45,41,36,43,41,43][bar%8],chord:bar%8===2?[0,3,7,10]:[0,4,7,14],bar};
  return { root: ROOTS[bar], chord: CHORDS[bar], bar };
}

export class ArcadeAudio {
  constructor() {
    this.context = null; this.musicEnabled = true; this.sfxEnabled = true;
    this.theme = 'circuit'; this.volume = .55; this.running = false; this.timer = null;
    this.musicVoices = new Set(); this.sfxVoices = new Set(); this.reset();
  }
  reset() {
    this.step = 0; this.level = 1; this.intensity = 0; this.surge = 0;
    this.tempo = TRACK_TEMPOS[this.theme]??128; this.lastStepTime = null; this.fillUntil = 0; this.surgeUntil = 0;
    this.beats = []; this.lastBeat = -Infinity; this.harmonies = [];
    this.lastMove = -Infinity; this.startCue = true;
  }
  async unlock() {
    try {
      if (!this.context) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return false;
        this.init(new Context());
      }
      if (this.context.state !== 'running') await this.context.resume();
      return this.context.state === 'running';
    } catch { return false; }
  }

  // OfflineAudioContext can render and measure the exact production mix, too.
  init(context) {
    this.context = context;
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -13; compressor.knee.value = 10;
    compressor.ratio.value = 4; compressor.attack.value = .003; compressor.release.value = .16;
    // Leave ordinary transients untouched; soften only exceptional overlapping
    // rewards before the user's volume control, rather than clipping the output.
    const ceiling = context.createWaveShaper(), curve = new Float32Array(4097);
    for (let i = 0; i < curve.length; i++) {
      const x = i / (curve.length - 1) * 2 - 1, a = Math.abs(x);
      curve[i] = Math.sign(x) * (a <= .85 ? a : .85 + .1 * Math.tanh((a - .85) / .1));
    }
    ceiling.curve = curve;
    this.master = context.createGain(); this.master.gain.value = this.volume * .9;
    compressor.connect(ceiling); ceiling.connect(this.master); this.master.connect(context.destination);
    this.music = context.createGain(); this.music.gain.value = 0; this.music.connect(compressor);
    this.sfx = context.createGain(); this.sfx.gain.value = this.sfxEnabled ? .9 : 0; this.sfx.connect(compressor);
    this.drums = context.createGain(); this.drums.connect(this.music);
    this.synths = context.createGain(); this.musicFilter = context.createBiquadFilter();
    this.musicFilter.type = 'lowpass'; this.musicFilter.frequency.value = 4300; this.musicFilter.Q.value = .55;
    this.pump = context.createGain();
    this.synths.connect(this.musicFilter); this.musicFilter.connect(this.pump); this.pump.connect(this.music);
    this.musicEcho = this.space(this.synths, .22, .31);
    this.sfxEcho = this.space(this.sfx, .18, .25);
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buffer;
    const impulse = context.createBuffer(2, context.sampleRate * 1.65, context.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
    }
    this.reverb = context.createConvolver(); this.reverb.buffer = impulse;
    const room = context.createGain(); room.gain.value = .13;
    this.reverb.connect(room); room.connect(this.synths);
  }
  space(target, wet, feedback) {
    const c = this.context, input = c.createGain(), left = c.createDelay(1), right = c.createDelay(1);
    const a = c.createGain(), b = c.createGain(), output = c.createGain(), damping = c.createBiquadFilter();
    const l = c.createStereoPanner(), r = c.createStereoPanner();
    left.delayTime.value = right.delayTime.value = 60 / 128 * .75;
    a.gain.value = b.gain.value = feedback; output.gain.value = wet;
    damping.type = 'lowpass'; damping.frequency.value = 4600;
    l.pan.value = -.7; r.pan.value = .7;
    input.connect(left); left.connect(a); a.connect(right); right.connect(b); b.connect(damping); damping.connect(left);
    left.connect(l); right.connect(r); l.connect(output); r.connect(output); output.connect(target);
    return { input, left, right };
  }
  setTheme(theme) {
    if(!Object.hasOwn(TRACK_TEMPOS,theme)||this.theme===theme)return;
    this.stopMusic();this.stopVoices(this.sfxVoices);this.theme=theme;this.reset();
    if(this.running)this.syncMusic();
  }
  setVolume(value) {
    this.volume = clamp(value);
    this.master?.gain.setTargetAtTime(this.volume * .9, this.context.currentTime, .025);
  }
  setIntensity(value) { this.intensity = clamp(value); }
  setMusic(value) { this.musicEnabled = Boolean(value); this.syncMusic(); }
  setSfx(value) {
    this.sfxEnabled = Boolean(value);
    this.sfx?.gain.setTargetAtTime(value ? .9 : 0, this.context.currentTime, .015);
  }
  get beat() {
    if (!this.context || !this.running || !this.musicEnabled) return 0;
    const now = this.context.currentTime;
    while (this.beats.length && this.beats[0] <= now) this.lastBeat = this.beats.shift();
    return Math.exp(-Math.max(0, now - this.lastBeat) * 9);
  }
  start(restart = false) {
    if (restart) { this.stopVoices(this.sfxVoices); this.stopMusic(); this.reset(); }
    this.running = true; this.syncMusic();
  }
  pause() { this.running = false; this.syncMusic(); }
  stopVoices(voices) {
    const now = this.context?.currentTime;
    for (const voice of voices) {
      voice.gain.gain.cancelScheduledValues(now);
      voice.gain.gain.setTargetAtTime(.0001, now, .008);
      try { voice.source.stop(now + .04); } catch { /* already ended */ }
    }
  }
  stopMusic() {
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null; this.stopVoices(this.musicVoices);
    this.beats = []; this.lastBeat = -Infinity;
  }
  syncMusic() {
    if (!this.context) return;
    const active = this.running && this.musicEnabled, now = this.context.currentTime;
    this.music.gain.cancelScheduledValues(now);
    this.music.gain.setTargetAtTime(active ? .86 : 0, now, active ? .06 : .025);
    if (this.running && this.startCue) { this.startCue = false; this.play('start'); }
    if (!active) { this.stopMusic(); return; }
    if (this.timer === null) {
      this.step = Math.ceil(this.step / 4) * 4;
      this.nextNote = now + .045; this.lastStepTime = null;
      this.schedule(); this.timer = setInterval(() => this.schedule(), 25);
    }
  }
  track(source, gain, nodes, end, music) {
    const voices = music ? this.musicVoices : this.sfxVoices;
    const voice = { source, gain }; voices.add(voice);
    source.onended = () => { voices.delete(voice); source.disconnect(); for (const node of nodes) node.disconnect(); };
    source.stop(end);
  }
  tone(note, when, duration, volume, { type = 'triangle', target = this.synths, pan = 0, cutoff = 0, echo = false, detune = 0, attack = .006, sustain = 0, glide = null } = {}) {
    const c = this.context, osc = c.createOscillator(), gain = c.createGain(), stereo = c.createStereoPanner();
    osc.type = type; osc.frequency.setValueAtTime(midi(note), when); osc.detune.value = detune;
    if (glide !== null) osc.frequency.exponentialRampToValueAtTime(midi(glide), when + duration * .8);
    gain.gain.setValueAtTime(.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(.0002, volume), when + Math.min(attack, duration * .35));
    if (sustain) {
      gain.gain.exponentialRampToValueAtTime(Math.max(.0002, volume * sustain), when + duration * .4);
      gain.gain.setValueAtTime(Math.max(.0002, volume * sustain), when + duration * .68);
    }
    gain.gain.exponentialRampToValueAtTime(.0001, when + duration);
    stereo.pan.value = pan;
    const nodes = [gain, stereo];
    if (cutoff) {
      const filter = c.createBiquadFilter(); filter.type = 'lowpass'; filter.Q.value = 1.15;
      filter.frequency.setValueAtTime(cutoff, when);
      filter.frequency.exponentialRampToValueAtTime(Math.max(180, cutoff * .22), when + duration);
      osc.connect(filter); filter.connect(gain); nodes.push(filter);
    } else osc.connect(gain);
    gain.connect(stereo); stereo.connect(target);
    if (echo) stereo.connect(target === this.sfx ? this.sfxEcho.input : this.musicEcho.input);
    osc.start(when); this.track(osc, gain, nodes, when + duration + .015, target !== this.sfx);
  }
  noise(when, duration, volume, cutoff, { target = this.drums, pan = 0, sweep = null, rise = false, band = false } = {}) {
    const c = this.context, source = c.createBufferSource(), filter = c.createBiquadFilter();
    const gain = c.createGain(), stereo = c.createStereoPanner();
    source.buffer = this.noiseBuffer; source.loop = true;
    filter.type = band ? 'bandpass' : 'highpass'; filter.Q.value = band ? .75 : .6;
    filter.frequency.setValueAtTime(cutoff, when);
    if (sweep) filter.frequency.exponentialRampToValueAtTime(sweep, when + duration);
    gain.gain.setValueAtTime(rise ? .0001 : volume, when);
    if (rise) {
      gain.gain.exponentialRampToValueAtTime(volume, when + duration * .92);
      gain.gain.linearRampToValueAtTime(0, when + duration);
    } else gain.gain.exponentialRampToValueAtTime(.0001, when + duration);
    stereo.pan.value = pan;
    source.connect(filter); filter.connect(gain); gain.connect(stereo); stereo.connect(target);
    source.start(when, (when * .317) % 1);
    this.track(source, gain, [filter, gain, stereo], when + duration + .01, target !== this.sfx);
  }
  kick(when, strength = 1, target = this.drums) {
    const c = this.context, osc = c.createOscillator(), gain = c.createGain();
    osc.frequency.setValueAtTime(156, when);
    osc.frequency.exponentialRampToValueAtTime(49, when + .055);
    osc.frequency.exponentialRampToValueAtTime(42, when + .29);
    gain.gain.setValueAtTime(.0001, when); gain.gain.linearRampToValueAtTime(.8 * strength, when + .003);
    gain.gain.exponentialRampToValueAtTime(.42 * strength, when + .045);
    gain.gain.exponentialRampToValueAtTime(.0001, when + .31);
    osc.connect(gain); gain.connect(target); osc.start(when);
    this.track(osc, gain, [gain], when + .33, target !== this.sfx);
    this.noise(when, .018, .085 * strength, 4200, { target });
  }
  clap(when, strength = 1) {
    for (let i = 0; i < 3; i++) this.noise(when + i * .011, i === 2 ? .13 : .024, .14 * strength, 1450, { band: true, pan: (i - 1) * .22 });
    this.tone(53, when, .1, .055 * strength, { target: this.drums, glide: 43 });
  }
  wide(note, when, duration, volume, cutoff, target = this.synths) {
    for (const side of [-1, 1]) this.tone(note, when, duration, volume * .5, {
      type: 'sawtooth', detune: side * 8, pan: side * .58, cutoff, echo: true, sustain: .5, target,
    });
  }
  schedule(until = this.context.currentTime + .12) {
    if (!this.running || !this.musicEnabled || this.context.state === 'closed') return;
    const now = this.context.currentTime;
    // A throttled tab must never dump overdue notes into a loud burst.
    if (this.nextNote < now - .15) {
      this.step = Math.ceil(this.step / 16) * 16; this.nextNote = now + .035;
      this.lastStepTime = null; this.beats = [];
    }
    while (this.nextNote < until) {
      const t = this.nextNote, dt = this.lastStepTime === null ? 0 : t - this.lastStepTime;
      this.surge *= Math.exp(-dt / 6);
      const energy = clamp(this.intensity + this.surge * .3);
      this.tempo += (musicTempo(energy, this.level, this.theme) - this.tempo) * (1 - Math.exp(-dt / 2.8));
      this.sequence(this.step, t, energy, 60 / this.tempo);
      this.lastStepTime = t; this.step++; this.nextNote += 60 / this.tempo / 4;
    }
  }
  sequence(step, t, energy, beat) {
    const s = step % 16, { root, chord, bar } = harmonyAt(step, this.theme), sixteenth = beat / 4;
    const neonSurge = step < this.surgeUntil;
    this.musicFilter.frequency.setTargetAtTime(4300 + energy * 7500 + (neonSurge ? 1800 : 0), t, .25);
    if (s === 0) {
      this.harmonies.push({ time: t, root, chord }); this.harmonies = this.harmonies.slice(-3);
      for (const echo of [this.musicEcho, this.sfxEcho]) {
        echo.left.delayTime.setTargetAtTime(beat * .75, t, .15);
        echo.right.delayTime.setTargetAtTime(beat * .75, t, .15);
      }
    }
    if(this.theme!=='circuit'){this.worldSequence(s,t,energy,beat,{root,chord,bar,neonSurge});return;}
    if (s % 4 === 0) {
      this.kick(t, 1 + energy * .08); this.beats.push(t); this.beats = this.beats.slice(-16);
      this.pump.gain.setValueAtTime(.36 - energy * .15, t);
      this.pump.gain.exponentialRampToValueAtTime(1, t + beat * .82);
    }
    if (s === 4 || s === 12) this.clap(t, .78 + energy * .35);
    // Four-line clears open four bars of syncopated drums and octave stabs.
    // Step-based lifetime freezes with music pause; the main phrase never jumps.
    if (neonSurge) {
      if (s === 6 || s === 14) {
        this.kick(t, .48);this.wide(root + 36 + chord[s === 6 ? 1 : 2], t, beat * .65, .055, 6800);
      }
      if (s === 10) this.clap(t, .45);
      if (s % 2) this.noise(t, .032, .035, 9200, {pan:s % 4 === 1 ? -.6 : .6});
    }
    if (s % 2 === 0) this.noise(t, s % 4 === 2 ? .13 : .035, s % 4 === 2 ? .065 : .036, 6900, { pan: s % 4 === 2 ? .3 : -.25 });
    if (s % 2 && energy > .18) this.noise(t, .026, .025 * energy, 8500, { pan: s % 4 === 1 ? -.5 : .5 });
    // Three rolling sixteenths answer each kick; the sub stays centered.
    if (s % 4 !== 0) {
      const bass = root + (s === 14 || (energy > .65 && s === 7) ? 12 : 0);
      this.tone(bass, t, sixteenth * .88, .155, { type: 'sawtooth', cutoff: 630 + energy * 1550 });
      this.tone(bass, t, sixteenth * .92, .17, { type: 'sine' });
    }
    const arp = [0,7,12,7,chord[1],7,chord[3],12];
    if (s % 2 === 0 || energy > .44) {
      const n = root + 24 + arp[(s + (bar % 2 ? 3 : 0)) % 8], accent = s % 2 === 0 ? 1 : energy * .8;
      this.tone(n, t, .2, .067 * accent, { type: 'triangle', pan: (s % 4 - 1.5) * .3, echo: true });
      this.tone(n + 12, t, .12, .012 * accent, { type: 'sine', pan: (1.5 - s % 4) * .3 });
    }
    if (s % 4 === 2 && (energy > .22 || s === 2 || s === 10)) {
      for (const n of chord.slice(0, 3)) this.wide(root + 24 + n, t, beat * .52, .026 + energy * .035, 1500 + energy * 5800);
    }
    if (s === 0 && bar % 2 === 0) {
      for (const [i,n] of chord.entries()) this.tone(root + 12 + n, t, beat * 7.7, .025, { type: 'sine', attack: .4, pan: (i - 1.5) * .4, target: this.reverb });
    }
    if (energy > .25 && [0,3,6,8,11,14].includes(s)) {
      const phrase = bar % 4 < 2 ? [12,7,chord[1]+12,7,0,chord[3]] : [chord[3],12,7,chord[1],7,12];
      const n = root + 24 + phrase[[0,3,6,8,11,14].indexOf(s)];
      this.wide(n, t, beat * (s === 6 || s === 14 ? .8 : .44), (energy - .2) * .17, 2000 + energy * 7800);
      if (energy > .78 && s === 14) this.tone(n + 12, t + sixteenth, .22, .023, { echo: true, pan: .5 });
    }
    const fill = step < this.fillUntil || (bar % 4 === 3 && s >= 12 && energy > .3);
    if (fill && s % 2 === 1) this.noise(t, .065, .06 + energy * .04, 1900 + s * 120, { band: true, pan: s % 4 === 1 ? -.35 : .35 });
    // Brief rises/releases keep the progression moving without stopping the groove.
    if (bar % 8 === 7 && s === 8 && energy > .3) this.noise(t, beat * 1.95, .095 * energy, 450, { target: this.synths, sweep: 6800, rise: true, band: true });
    if (bar % 8 === 0 && s === 0 && step > 0) this.noise(t, beat * 1.5, .075 + energy * .045, 4800, { pan: -.2 });
  }
  worldSequence(s,t,energy,beat,{root,chord,bar,neonSurge}) {
    const aurora=this.theme==='aurora',sixteenth=beat/4;
    this.musicFilter.frequency.setTargetAtTime((aurora?2400:3900)+energy*3600,t,.3);
    const kick=aurora?[0,8]:[0,6,8,11];
    if(kick.includes(s)){
      this.kick(t,aurora?(s===0?.62:.42):.78);this.beats.push(t);this.beats=this.beats.slice(-16);
      this.pump.gain.setValueAtTime(aurora?.78:.53,t);this.pump.gain.exponentialRampToValueAtTime(1,t+beat*.7);
    }
    if(s===(aurora?12:4)||!aurora&&s===12)this.clap(t,aurora?.32:.64);
    if(s%2===0)this.noise(t,.035,aurora?.014:.032,aurora?8200:6500,{pan:s%4===0?-.45:.45});
    if(s===0){
      for(const [i,n]of chord.entries())this.tone(root+12+n,t,beat*(aurora?3.8:2.6),aurora?.022:.018,{type:'sine',attack:.18,sustain:.45,pan:(i-1.5)*.4,target:this.reverb});
      this.tone(root,t,beat*1.8,aurora?.13:.16,{type:'sine'});
    }
    if(aurora){
      // Sparse, overlapping glass notes float above a soft half-time rhythm.
      const phrase=[12,7,chord[3],19,chord[1]+12,7,24,19];
      if([0,3,6,10,14].includes(s)||neonSurge&&s%2){
        const n=root+24+phrase[(Math.floor(s/2)+bar)%8];
        this.tone(n,t,.72,.065+energy*.018,{type:'sine',echo:true,pan:Math.sin(s)*.65,attack:.014});
        this.tone(n+12,t,.21,.012,{type:'triangle',echo:true,pan:-Math.sin(s)*.4});
      }
      if(s===7||s===15)this.tone(root+7,t,beat*.8,.055,{type:'triangle',cutoff:900});
    }else{
      // A syncopated bass and wooden plucks make the sun world a broken-beat groove.
      if([0,3,6,8,10,14].includes(s)){
        const note=root+([3,10].includes(s)?7:s===14?12:0);
        this.tone(note,t,sixteenth*1.7,.135,{type:'triangle',cutoff:1300+energy*900});
        this.tone(note,t,sixteenth*1.5,.07,{type:'sine'});
      }
      if(s%2===0||neonSurge){
        const melody=[0,7,12,16,14,7,19,12],n=root+24+melody[(Math.floor(s/2)+bar%2*2)%8];
        this.tone(n,t,.22,.079,{type:'triangle',cutoff:4800,echo:true,pan:(s/16-.5)*1.2});
        this.tone(n+12,t,.09,.016,{type:'sine'});
      }
      if([2,10].includes(s))for(const n of chord.slice(0,3))this.wide(root+24+n,t,beat*.64,.022+energy*.018,2700+energy*2500);
    }
    if(neonSurge&&[5,13].includes(s)){this.noise(t,.08,aurora?.025:.055,2100,{band:true,pan:s===5?-.6:.6});this.tone(root+48,t,.65,.04,{type:'sine',echo:true});}
  }
  currentHarmony(time) { return [...this.harmonies].reverse().find(h => h.time <= time) ?? harmonyAt(0,this.theme); }
  onGrid(time) {
    if (!this.running || !this.musicEnabled || !Number.isFinite(this.nextNote)) return time;
    const grid = 60 / this.tempo / 4;
    return Math.max(time, this.nextNote + Math.ceil((time - this.nextNote) / grid) * grid);
  }
  play(name, data = {}, when = this.context?.currentTime) {
    // Musical momentum still reacts when the separate effects switch is off.
    if (name === 'clear') {
      this.surge = clamp(this.surge + .2 + clamp(data.count, 1, 4) * .08 + Math.min(6, data.combo || 0) * .06 + (data.backToBack ? .18 : 0));
      this.fillUntil = this.step + (data.count === 4 || data.combo > 1 ? 16 : 8);
      if(data.count === 4)this.surgeUntil = this.step + 64;
    }
    if (name === 'level') { this.surge = Math.max(this.surge, .65); this.fillUntil = this.step + 16; }
    if (!this.context || !this.sfxEnabled || this.context.state === 'closed') return;
    const t = Math.max(when ?? this.context.currentTime, this.context.currentTime), target = this.sfx;
    const { root, chord } = this.currentHarmony(t), eighth = 60 / this.tempo / 2;
    const voice = (n, at, length, gain, options = {}) => this.tone(n, at, length, gain, { target, ...options });
    if (name === 'move' && !data.soft && t - this.lastMove > .065) {
      this.lastMove = t; voice(root + 24, t, .038, .045, { cutoff: 1800 });
    }
    if (name === 'rotate') {
      voice(root + 31, t, .085, .095, { glide: root + 36, pan: -.2 });
      voice(root + 43, t + .022, .07, .035, { pan: .3 });
    }
    if (name === 'hold') [7,12,19].forEach((n,i) => voice(root + 24 + n, t + i * .045, .17, .08, { echo: true, pan: (i - 1) * .45 }));
    if (name === 'drop') {
      this.kick(t, .72, target);
      this.noise(t, .075, .12, 650, { target, sweep: 2400, band: true });
      voice(root + 12, t, .18, .15, { type: 'sawtooth', cutoff: 1800, glide: root });
    }
    if (name === 'lock') voice(root + 12, t, .055, .075, { glide: root });
    if (name === 'clear') {
      const count = clamp(data.count, 1, 4), combo = clamp(data.combo || 0, 0, 12);
      const accent = this.onGrid(t + .015), lift = combo >= 3 ? 12 : 0;
      this.noise(t, .16 + count * .025, .12, 1800, { target, sweep: 6500 });
      voice(root + 12, t, .24, .2, { type: 'sine' });
      const notes = count === 4 ? [0,chord[1],7,12,chord[1]+12,19,24] : [0,chord[1],7,12].slice(0, count + 2);
      notes.forEach((n,i) => voice(root + 24 + lift + n, accent + i * eighth / 2, .32, .13 + Math.min(combo, 5) * .008, { echo: true, pan: i % 2 ? .5 : -.5 }));
      if (count >= 2 || combo > 0) for (const n of chord.slice(0,3)) this.wide(root + 24 + n, accent, .42, .045, 5600, target);
      if (count === 4 || data.backToBack) {
        this.kick(t, .75, target); this.noise(accent, .65, .13, 6500, { target, pan: .35 });
      }
      if(count === 4){
        this.noise(accent, eighth * 2, .085, 700, {target,sweep:7200,rise:true,band:true,pan:-.3});
        for(const [i,n] of chord.slice(0,3).entries())this.wide(root+36+n,accent+eighth*(2+i*.25),.8,.035,7000,target);
      }
    }
    if (name === 'level' || name === 'start' || name === 'level-complete') [0,7,12,chord[1]+12,19].forEach((n,i) => voice(root + 24 + n, t + i * eighth / 2, .23, .09, { echo: true, pan: (i - 2) * .2 }));
    if (name === 'end') (data.won ? [12,19,24,27,31] : [12,7,3,0]).forEach((n,i) => voice(root + 12 + n, t + i * .16, .52, .14, { echo: true }));
    if (name === 'pause') voice(root + 24, t, .09, .07, { glide: root + 19 });
  }
}
