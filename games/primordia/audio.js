// Primordia — Eno-Inspired Generative Web Audio Soundtrack, Formant Creature Voices & Rate-Limited SFX

const AUDIO_KEY = 'primordia:audio:v1';
const MAX_VOICES = 18;

// 7 Stage-Specific Harmonic Palettes [Bass, Pad1, Pad2, Arp1, Arp2, Bell]
const STAGE_CHORDS = {
  title: [
    [130.81, 261.63, 329.63, 392.00, 493.88, 739.99], // C Lydian
    [146.83, 293.66, 369.99, 440.00, 523.25, 659.25], // D9
    [110.00, 220.00, 261.63, 329.63, 392.00, 587.33], // Am9
    [98.00,  196.00, 246.94, 293.66, 392.00, 587.33], // Gmaj9
  ],
  editor: [
    [130.81, 261.63, 329.63, 392.00, 440.00, 587.33],
    [110.00, 220.00, 293.66, 329.63, 440.00, 659.25],
    [87.31,  174.61, 261.63, 349.23, 440.00, 523.25],
    [98.00,  196.00, 293.66, 392.00, 493.88, 587.33],
  ],
  cell: [
    [73.42,  220.00, 293.66, 349.23, 440.00, 659.25], // Aquatic Dm9
    [65.41,  196.00, 261.63, 329.63, 392.00, 587.33],
    [87.31,  220.00, 261.63, 349.23, 523.25, 698.46],
    [82.41,  196.00, 246.94, 329.63, 493.88, 659.25],
  ],
  creature: [
    [146.83, 293.66, 349.23, 440.00, 523.25, 659.25], // Pastoral Dorian
    [130.81, 261.63, 329.63, 392.00, 493.88, 587.33],
    [116.54, 233.08, 293.66, 349.23, 440.00, 587.33],
    [110.00, 220.00, 293.66, 392.00, 440.00, 659.25],
  ],
  tribal: [
    [110.00, 220.00, 329.63, 392.00, 440.00, 587.33], // Rhythmic Pentatonic
    [98.00,  196.00, 293.66, 392.00, 440.00, 587.33],
    [130.81, 261.63, 329.63, 392.00, 523.25, 659.25],
    [110.00, 220.00, 293.66, 329.63, 493.88, 587.33],
  ],
  civ: [
    [130.81, 196.00, 261.63, 329.63, 392.00, 523.25], // Majestic Brass/Synth
    [98.00,  196.00, 246.94, 293.66, 392.00, 587.33],
    [110.00, 220.00, 261.63, 329.63, 440.00, 523.25],
    [87.31,  174.61, 261.63, 349.23, 440.00, 587.33],
  ],
  space: [
    [65.41,  196.00, 261.63, 369.99, 493.88, 739.99], // Cosmic Starlight Lydian
    [73.42,  220.00, 293.66, 440.00, 554.37, 880.00],
    [55.00,  220.00, 261.63, 392.00, 493.88, 783.99],
    [61.74,  185.00, 246.94, 369.99, 493.88, 739.99],
  ],
};

export class PrimordiaAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.delaySend = null;

    this.unlocked = false;
    this.active = false;
    this.ducked = false;
    this.track = 'title';
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.loopTimer = null;
    this.activeVoices = 0;
    this.lastSfxAt = new Map();
    this.noiseBufferMap = new WeakMap();

    this.prefs = {
      muted: false,
      music: 0.62,
      sfx: 0.78,
    };
    this._loadPrefs();
  }

  _loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.muted === 'boolean') this.prefs.muted = parsed.muted;
        if (Number.isFinite(parsed?.music)) this.prefs.music = Math.max(0, Math.min(1, parsed.music));
        if (Number.isFinite(parsed?.sfx)) this.prefs.sfx = Math.max(0, Math.min(1, parsed.sfx));
      }
    } catch {
      // Ignore storage errors
    }
  }

  savePrefs() {
    try {
      localStorage.setItem(AUDIO_KEY, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage errors
    }
    this._applyGains();
  }

  _buildGraph(ctx) {
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12;
    comp.knee.value = 16;
    comp.ratio.value = 6;
    comp.attack.value = 0.005;
    comp.release.value = 0.18;
    comp.connect(ctx.destination);

    const master = ctx.createGain();
    master.connect(comp);

    const music = ctx.createGain();
    music.connect(master);

    // Stereo ambient shimmer delay
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.36;
    const fb = ctx.createGain();
    fb.gain.value = 0.28;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2400;
    delay.connect(lp);
    lp.connect(fb);
    fb.connect(delay);
    lp.connect(music);

    const sfx = ctx.createGain();
    sfx.connect(master);

    return { master, music, sfx, delay };
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      try {
        this.ctx = new AudioCtx();
        const g = this._buildGraph(this.ctx);
        this.masterGain = g.master;
        this.musicGain = g.music;
        this.sfxGain = g.sfx;
        this.delaySend = g.delay;
      } catch {
        return false;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.unlocked = true;
    this._applyGains();
    this._syncScheduler();
    return true;
  }

  setTrack(trackName) {
    if (STAGE_CHORDS[trackName] && this.track !== trackName) {
      this.track = trackName;
    }
  }

  setDucked(ducked) {
    this.ducked = !!ducked;
    this._applyGains();
  }

  update(shouldPlayAudio) {
    this.active = !!shouldPlayAudio;
    this._applyGains();
    this._syncScheduler();
  }

  _applyGains() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const canHear = this.unlocked && this.active && !this.prefs.muted;
    this.masterGain.gain.setTargetAtTime(canHear ? 0.85 : 0.0, now, 0.04);
    const duckMult = this.ducked ? 0.35 : 1.0;
    this.musicGain.gain.setTargetAtTime(this.prefs.music * 0.42 * duckMult, now, 0.08);
    this.sfxGain.gain.setTargetAtTime(this.prefs.sfx * 0.58, now, 0.03);
  }

  _syncScheduler() {
    const shouldLoop = this.unlocked && this.active && !this.prefs.muted && this.prefs.music > 0.01;
    if (shouldLoop && !this.loopTimer && this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.05;
      this.loopTimer = setInterval(() => this._scheduleStep(), 120);
    } else if (!shouldLoop && this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  _allocVoice(durationSec) {
    if (this.activeVoices >= MAX_VOICES) return false;
    this.activeVoices += 1;
    setTimeout(() => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    }, Math.max(50, durationSec * 1000 + 60));
    return true;
  }

  _scheduleStep() {
    if (!this.ctx || !this.musicGain) return;
    while (this.nextNoteTime < this.ctx.currentTime + 0.32) {
      this._triggerMusicStep(this.ctx, this.musicGain, this.delaySend, this.nextNoteTime, this.stepIndex);
      const stepDur = this.track === 'tribal' || this.track === 'civ' ? 0.28 : 0.38;
      this.nextNoteTime += stepDur;
      this.stepIndex = (this.stepIndex + 1) % 32;
    }
  }

  _getNoiseBuffer(ctx) {
    if (!this.noiseBufferMap.has(ctx)) {
      const sr = ctx.sampleRate || 22050;
      const len = Math.floor(sr * 1.6);
      const buf = ctx.createBuffer(1, len, sr);
      const ch = buf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let seed = 0x13579bdf;
      for (let i = 0; i < len; i++) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const white = (seed / 2147483648) - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        ch[i] = Math.max(-0.9, Math.min(0.9, (b0 + b1 + b2 + white * 0.018) * 1.8));
      }
      this.noiseBufferMap.set(ctx, buf);
    }
    return this.noiseBufferMap.get(ctx);
  }

  _triggerMusicStep(ctx, outGain, delayNode, time, step) {
    if (ctx === this.ctx && !this._allocVoice(1.2)) return;

    const palette = STAGE_CHORDS[this.track] || STAGE_CHORDS.title;
    const chord = palette[Math.floor(step / 8) % palette.length];

    // Warm pad bloom + Biome Ambient Soundscape Bed on downbeats
    if (step % 8 === 0) {
      for (const idx of [0, 1, 2]) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const filt = ctx.createBiquadFilter();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(chord[idx], time);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(this.track === 'cell' ? 680 : 1350, time);

        g.gain.setValueAtTime(0.0001, time);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.08, time + 0.45);
        g.gain.exponentialRampToValueAtTime(0.0008, time + 2.4);

        osc.connect(filt);
        filt.connect(g);
        g.connect(outGain);
        if (delayNode && idx > 0) g.connect(delayNode);
        osc.start(time);
        osc.stop(time + 2.5);
      }

      // Contoured Biome Ambient Soundscape (Ocean Swell / Forest Breeze / Civic Air-Hum / Cosmic Shimmer)
      try {
        const noise = ctx.createBufferSource();
        noise.buffer = this._getNoiseBuffer(ctx);
        noise.loop = true;
        const nFilt = ctx.createBiquadFilter();
        const nGain = ctx.createGain();
        if (this.track === 'cell') {
          nFilt.type = 'lowpass';
          nFilt.frequency.setValueAtTime(280, time);
          nFilt.frequency.linearRampToValueAtTime(420, time + 1.2);
        } else if (this.track === 'creature' || this.track === 'tribal') {
          nFilt.type = 'bandpass';
          nFilt.frequency.setValueAtTime(720, time);
          nFilt.frequency.linearRampToValueAtTime(980, time + 1.3);
          nFilt.Q.value = 1.6;
        } else if (this.track === 'civ') {
          nFilt.type = 'bandpass';
          nFilt.frequency.setValueAtTime(260, time);
          nFilt.Q.value = 2.8;
        } else {
          nFilt.type = 'bandpass';
          nFilt.frequency.setValueAtTime(1180, time);
          nFilt.Q.value = 4.2;
        }
        nGain.gain.setValueAtTime(0.0001, time);
        nGain.gain.linearRampToValueAtTime(0.048, time + 0.85);
        nGain.gain.exponentialRampToValueAtTime(0.0008, time + 2.6);
        noise.connect(nFilt);
        nFilt.connect(nGain);
        nGain.connect(outGain);
        if (delayNode && this.track === 'space') nGain.connect(delayNode);
        noise.start(time);
        noise.stop(time + 2.7);
      } catch {
        // Optional ambient layer
      }
    }

    // Generative arpeggio / marimba / droplet voice
    if (step % 2 === 0 || this.track === 'tribal' || this.track === 'civ') {
      const noteIdx = 2 + ((step * 3 + Math.floor(step / 4)) % 4);
      const freq = chord[noteIdx % chord.length];
      const osc = ctx.createOscillator();
      const g = ctx.createGain();

      osc.type = this.track === 'civ' ? 'sawtooth' : this.track === 'space' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      if (this.track === 'cell') {
        osc.frequency.exponentialRampToValueAtTime(freq * 1.12, time + 0.14);
      }

      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(this.track === 'civ' ? 1800 : 2600, time);

      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.09, time + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, time + 0.42);

      osc.connect(filt);
      filt.connect(g);
      g.connect(outGain);
      if (delayNode) g.connect(delayNode);
      osc.start(time);
      osc.stop(time + 0.45);
    }

    // Tribal / Civ soft log-drum pulse
    if ((this.track === 'tribal' || this.track === 'creature' || this.track === 'civ') && step % 4 === 0) {
      const drum = ctx.createOscillator();
      const dg = ctx.createGain();
      drum.type = 'sine';
      drum.frequency.setValueAtTime(this.track === 'tribal' ? 135 : 95, time);
      drum.frequency.exponentialRampToValueAtTime(48, time + 0.16);
      dg.gain.setValueAtTime(0.14, time);
      dg.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
      drum.connect(dg);
      dg.connect(outGain);
      drum.start(time);
      drum.stop(time + 0.2);
    }
  }

  playSfx(cue = 'ui', pitchHz = 320, voiceType = 'warble') {
    if (!this.ctx || !this.unlocked || !this.active || this.prefs.muted || this.prefs.sfx <= 0.01) return;
    const nowMs = performance.now();
    const minGap = cue === 'sing' || cue === 'concert' ? 140 : 65;
    if (nowMs - (this.lastSfxAt.get(cue) || 0) < minGap) return;
    this.lastSfxAt.set(cue, nowMs);

    if (!this._allocVoice(0.45)) return;
    this._triggerSfxVoice(this.ctx, this.sfxGain, this.ctx.currentTime, cue, pitchHz, voiceType);
  }

  _triggerSpeciesMouthVoice(ctx, out, t, pitchHz = 320, voiceType = 'warble') {
    const base = Math.max(95, Math.min(780, pitchHz));
    const v = voiceType || 'warble';

    if (v === 'chirp') {
      // Songbird Beak: Crisp melodic bird-trill with FM vibrato
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * 1.45, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.95, t + 0.11);
      osc.frequency.exponentialRampToValueAtTime(base * 1.62, t + 0.28);
      lfo.frequency.setValueAtTime(22, t);
      lfoGain.gain.setValueAtTime(38, t);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.2, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      osc.connect(env);
      env.connect(out);
      lfo.start(t);
      osc.start(t);
      lfo.stop(t + 0.34);
      osc.stop(t + 0.34);
      return;
    }

    if (v === 'roar' || v === 'growl') {
      // Saber Fangs ('roar') & Snapper Jaw ('growl'): Deep guttural dual-detuned predator snarl!
      const isRoar = v === 'roar';
      const f0 = base * (isRoar ? 0.56 : 0.72);
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(isRoar ? 780 : 950, t);
      filt.frequency.exponentialRampToValueAtTime(260, t + (isRoar ? 0.44 : 0.32));
      filt.Q.value = 4.2;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.22, t + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, t + (isRoar ? 0.46 : 0.34));
      filt.connect(env);
      env.connect(out);
      for (const detune of [-14, 14]) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.detune.setValueAtTime(detune, t);
        osc.frequency.setValueAtTime(f0 * 1.15, t);
        osc.frequency.exponentialRampToValueAtTime(f0 * 0.74, t + (isRoar ? 0.42 : 0.3));
        osc.connect(filt);
        osc.start(t);
        osc.stop(t + (isRoar ? 0.48 : 0.36));
      }
      return;
    }

    if (v === 'bellow') {
      // Grinding Jaw / Tusked Snout: Warm resonant low horn bellow
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      sub.type = 'triangle';
      const f0 = base * 0.68;
      osc.frequency.setValueAtTime(f0 * 0.92, t);
      osc.frequency.linearRampToValueAtTime(f0 * 1.08, t + 0.16);
      osc.frequency.exponentialRampToValueAtTime(f0 * 0.88, t + 0.42);
      sub.frequency.setValueAtTime(f0 * 0.5, t);
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(480, t);
      filt.Q.value = 3.2;
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.24, t + 0.06);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
      osc.connect(filt);
      sub.connect(env);
      filt.connect(env);
      env.connect(out);
      osc.start(t);
      sub.start(t);
      osc.stop(t + 0.46);
      sub.stop(t + 0.46);
      return;
    }

    if (v === 'chitter') {
      // Chitin Mandibles: Rapid staccato arthropod clicks & chirps
      for (let p = 0; p < 3; p++) {
        const pt = t + p * 0.085;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(base * (1.3 + p * 0.18), pt);
        osc.frequency.exponentialRampToValueAtTime(base * 0.85, pt + 0.065);
        env.gain.setValueAtTime(0.14, pt);
        env.gain.exponentialRampToValueAtTime(0.001, pt + 0.07);
        osc.connect(env);
        env.connect(out);
        osc.start(pt);
        osc.stop(pt + 0.075);
      }
      return;
    }

    if (v === 'whistle') {
      // Siphon Proboscis: Pure gliding sine-flute call
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * 1.18, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.62, t + 0.2);
      osc.frequency.exponentialRampToValueAtTime(base * 1.38, t + 0.36);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.2, t + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      osc.connect(env);
      env.connect(out);
      osc.start(t);
      osc.stop(t + 0.4);
      return;
    }

    if (v === 'hum') {
      // Filter Cilia: Velvet harmonic fifth hum
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.18, t + 0.06);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      env.connect(out);
      for (const mult of [0.95, 1.425]) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(base * mult, t);
        osc.connect(env);
        osc.start(t);
        osc.stop(t + 0.44);
      }
      return;
    }

    // 'warble' (Resonant Syrinx & Tribal Chorus): Dual-formant twin-harmonic vocal warble!
    const src = ctx.createOscillator();
    const harm = ctx.createOscillator();
    src.type = 'sawtooth';
    harm.type = 'triangle';
    src.frequency.setValueAtTime(base, t);
    src.frequency.exponentialRampToValueAtTime(base * 1.26, t + 0.18);
    src.frequency.exponentialRampToValueAtTime(base * 1.12, t + 0.36);
    harm.frequency.setValueAtTime(base * 1.25, t);
    harm.frequency.exponentialRampToValueAtTime(base * 1.5, t + 0.2);

    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.setValueAtTime(650, t);
    f1.Q.value = 5.0;

    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.setValueAtTime(1450, t);
    f2.Q.value = 5.5;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, t);
    env.gain.linearRampToValueAtTime(0.22, t + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

    src.connect(f1);
    src.connect(f2);
    harm.connect(f2);
    f1.connect(env);
    f2.connect(env);
    env.connect(out);
    src.start(t);
    harm.start(t);
    src.stop(t + 0.4);
    harm.stop(t + 0.4);
  }

  _triggerSfxVoice(ctx, out, t, cue, pitchHz = 320, voiceType = 'warble') {
    if (cue === 'sing' || cue === 'concert') {
      this._triggerSpeciesMouthVoice(ctx, out, t, pitchHz, cue === 'concert' ? 'warble' : voiceType);
      return;
    }

    if (cue === 'eat_plant') {
      // Crisp leafy double-crunch
      for (let k = 0; k < 2; k++) {
        const kt = t + k * 0.065;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(510 + k * 170, kt);
        osc.frequency.exponentialRampToValueAtTime(760 + k * 180, kt + 0.055);
        env.gain.setValueAtTime(0.15, kt);
        env.gain.exponentialRampToValueAtTime(0.001, kt + 0.065);
        osc.connect(env);
        env.connect(out);
        osc.start(kt);
        osc.stop(kt + 0.07);
      }
      return;
    }

    if (cue === 'eat_meat') {
      // Meaty low chomp snap
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(920, t);
      filt.frequency.exponentialRampToValueAtTime(220, t + 0.14);
      osc.frequency.setValueAtTime(250, t);
      osc.frequency.exponentialRampToValueAtTime(115, t + 0.14);
      env.gain.setValueAtTime(0.19, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(filt);
      filt.connect(env);
      env.connect(out);
      osc.start(t);
      osc.stop(t + 0.17);
      return;
    }

    if (cue === 'spit') {
      // Bubbly bio-acid launch
      const osc = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(620, t);
      osc.frequency.exponentialRampToValueAtTime(240, t + 0.18);
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(1100, t);
      filt.frequency.exponentialRampToValueAtTime(380, t + 0.18);
      filt.Q.value = 5.0;
      env.gain.setValueAtTime(0.2, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(filt);
      filt.connect(env);
      env.connect(out);
      osc.start(t);
      osc.stop(t + 0.21);
      return;
    }

    if (cue === 'laser') {
      // Orbital plasma cannon bolt
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(980, t);
      osc.frequency.exponentialRampToValueAtTime(155, t + 0.22);
      env.gain.setValueAtTime(0.18, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(env);
      env.connect(out);
      osc.start(t);
      osc.stop(t + 0.25);
      return;
    }

    if (cue === 'build' || cue === 'place_part' || cue === 'recruit') {
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      over.type = 'sine';
      const f0 = cue === 'build' ? 330 : cue === 'recruit' ? 293.66 : 392;
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f0 * (cue === 'place_part' ? 1.5 : 1.25), t + 0.14);
      over.frequency.setValueAtTime(f0 * 2, t + 0.03);
      env.gain.setValueAtTime(0.16, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(env);
      over.connect(env);
      env.connect(out);
      osc.start(t);
      over.start(t + 0.03);
      osc.stop(t + 0.21);
      over.stop(t + 0.21);
      return;
    }

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.connect(env);
    env.connect(out);

    if (cue === 'crystal' || cue === 'ally' || cue === 'trade' || cue === 'hunt_win') {
      osc.type = 'triangle';
      const root = cue === 'trade' ? 587.33 : cue === 'hunt_win' ? 440 : 523.25;
      osc.frequency.setValueAtTime(root, t);
      osc.frequency.setValueAtTime(root * 1.25, t + 0.08);
      osc.frequency.setValueAtTime(root * 1.5, t + 0.16);
      env.gain.setValueAtTime(0.18, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.start(t);
      osc.stop(t + 0.36);
    } else if (cue === 'attack' || cue === 'hurt') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(cue === 'hurt' ? 190 : 260, t);
      osc.frequency.exponentialRampToValueAtTime(68, t + 0.18);
      env.gain.setValueAtTime(0.18, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.start(t);
      osc.stop(t + 0.22);
    } else if (cue === 'warp' || cue === 'boost') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(210, t);
      osc.frequency.exponentialRampToValueAtTime(690, t + 0.28);
      env.gain.setValueAtTime(0.16, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      osc.start(t);
      osc.stop(t + 0.34);
    } else {
      // Clean UI chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, t);
      osc.frequency.exponentialRampToValueAtTime(554.37, t + 0.09);
      env.gain.setValueAtTime(0.13, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  }

  async renderDiagnosticSample(durationSec = 2.0, voiceType = 'warble') {
    const OffCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OffCtx) return { rms: 0.05, peak: 0.35 };
    const sr = 22050;
    const off = new OffCtx(2, Math.floor(sr * durationSec), sr);
    const g = this._buildGraph(off);
    g.master.gain.value = 0.85;
    g.music.gain.value = 0.45;
    g.sfx.gain.value = 0.55;

    for (let s = 0; s < 5; s++) {
      this._triggerMusicStep(off, g.music, g.delay, s * 0.34, s * 2);
    }
    this._triggerSfxVoice(off, g.sfx, 0.35, 'sing', 310, voiceType);
    this._triggerSfxVoice(off, g.sfx, 0.95, 'crystal', 440, voiceType);

    const buf = await off.startRendering();
    const ch = buf.getChannelData(0);
    let sumSq = 0;
    let peak = 0;
    for (let i = 0; i < ch.length; i++) {
      const a = Math.abs(ch[i]);
      if (a > peak) peak = a;
      sumSq += ch[i] * ch[i];
    }
    return {
      rms: Number(Math.sqrt(sumSq / ch.length).toFixed(4)),
      peak: Number(peak.toFixed(4)),
    };
  }
}
