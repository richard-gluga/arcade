// Classic Solitaire — Original Procedural Web Audio Parlour Soundtrack & Cardstock SFX

const PREFS_KEY = 'solitaire:audio:v1';
const MAX_VOICES = 16;

function clamp01(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { muted: false, music: 0.48, sfx: 0.72 };
    const p = JSON.parse(raw);
    return {
      muted: Boolean(p.muted),
      music: clamp01(p.music, 0.48),
      sfx: clamp01(p.sfx, 0.72),
    };
  } catch {
    return { muted: false, music: 0.48, sfx: 0.72 };
  }
}

function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Original warm card-parlour jazz/lounge progressions (MIDI notes)
const TRACKS = {
  title: {
    tempoMs: 520,
    chords: [
      [48, 55, 60, 64, 67, 71], // Cmaj7
      [45, 52, 57, 60, 64, 67], // Am7
      [50, 57, 62, 65, 69, 72], // Dm7
      [43, 50, 55, 59, 62, 65], // G7
    ],
    melody: [76, 74, 72, 71, 69, 72, 74, 76, 79, 76, 74, 72, 74, 71, 67, 71],
  },
  play: {
    tempoMs: 460,
    chords: [
      [48, 55, 60, 64, 67, 71], // Cmaj7
      [48, 55, 60, 64, 67, 71],
      [45, 52, 57, 60, 64, 67], // Am7
      [45, 52, 57, 60, 64, 67],
      [50, 57, 62, 65, 69, 74], // Dm9
      [50, 57, 62, 65, 69, 72],
      [43, 50, 55, 59, 64, 69], // G13
      [43, 50, 55, 59, 62, 65],
      [52, 59, 64, 67, 71, 74], // Em7
      [45, 52, 57, 61, 64, 67], // A7
      [50, 57, 62, 65, 69, 72], // Dm7
      [43, 50, 55, 59, 62, 65], // G7
    ],
    melody: [
      76, 0, 79, 76, 74, 72, 0, 71,
      72, 0, 76, 72, 69, 0, 67, 69,
      74, 76, 77, 74, 72, 0, 69, 72,
      71, 74, 76, 74, 71, 0, 67, 0,
      76, 79, 81, 79, 76, 74, 72, 71,
      69, 72, 74, 76, 74, 71, 72, 0,
    ],
  },
  victory: {
    tempoMs: 260,
    chords: [
      [48, 55, 60, 64, 67, 72], // Cmaj
      [53, 60, 65, 69, 72, 76], // Fmaj7
      [55, 62, 67, 71, 74, 79], // G6
      [48, 55, 60, 64, 67, 74], // Cadd9
    ],
    melody: [72, 76, 79, 84, 81, 79, 76, 79, 83, 79, 74, 79, 84, 86, 88, 84],
  },
};

export class SolitaireAudio {
  constructor() {
    this.prefs = loadPrefs();
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.noiseBuffer = null;
    this.unlocked = false;
    this.track = 'title';
    this.ducked = false;
    this.canPlay = false;
    this.loopTimer = null;
    this.stepIdx = 0;
    this.activeVoices = 0;
    this.lastSfxTime = new Map();
  }

  savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Shared white-noise buffer for realistic cardstock flicks & brushed rhythm
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, Math.floor(sr * 0.25), sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;

      this.syncGains();
      return true;
    } catch {
      return false;
    }
  }

  unlockFromGesture() {
    if (!this.ensureContext()) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.unlocked = true;
    this.update(this.canPlay);
  }

  setMuted(muted) {
    this.prefs.muted = Boolean(muted);
    this.savePrefs();
    this.syncGains();
    this.syncLoop();
  }

  toggleMute() {
    this.setMuted(!this.prefs.muted);
    return this.prefs.muted;
  }

  setMusicVolume(v) {
    this.prefs.music = clamp01(v, this.prefs.music);
    this.savePrefs();
    this.syncGains();
    this.syncLoop();
  }

  setSfxVolume(v) {
    this.prefs.sfx = clamp01(v, this.prefs.sfx);
    this.savePrefs();
    this.syncGains();
  }

  setTrack(name) {
    const next = TRACKS[name] ? name : 'play';
    if (this.track === next) return;
    this.track = next;
    this.stepIdx = 0;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
      this.syncLoop();
    }
  }

  setDucked(ducked) {
    this.ducked = Boolean(ducked);
    this.syncGains();
  }

  update(canPlay) {
    this.canPlay = Boolean(canPlay);
    if (!this.ctx) return;
    if (!this.canPlay || this.prefs.muted) {
      this.stopLoop();
      if (this.masterGain) {
        const t = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(t);
        this.masterGain.gain.setTargetAtTime(0, t, 0.03);
      }
      if (!this.canPlay && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
      return;
    }

    if (this.unlocked && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.syncGains();
    this.syncLoop();
  }

  syncGains() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const active = this.canPlay && !this.prefs.muted;
    const master = active ? 0.9 : 0;
    const music = this.prefs.music * (this.ducked ? 0.35 : 0.72);
    const sfx = this.prefs.sfx * 0.85;
    this.masterGain.gain.cancelScheduledValues(t);
    this.masterGain.gain.setTargetAtTime(master, t, 0.035);
    this.musicGain.gain.cancelScheduledValues(t);
    this.musicGain.gain.setTargetAtTime(music, t, 0.045);
    this.sfxGain.gain.cancelScheduledValues(t);
    this.sfxGain.gain.setTargetAtTime(sfx, t, 0.025);
  }

  stopLoop() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  syncLoop() {
    const shouldRun = this.unlocked && this.canPlay && !this.prefs.muted && this.prefs.music > 0.01;
    if (!shouldRun) {
      this.stopLoop();
      return;
    }
    if (this.loopTimer) return;
    const trackDef = TRACKS[this.track] || TRACKS.play;
    this.playMusicBeat();
    this.loopTimer = setInterval(() => this.playMusicBeat(), trackDef.tempoMs);
  }

  trackVoice(node, endSec) {
    this.activeVoices++;
    node.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };
    try {
      node.stop(endSec);
    } catch {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    }
  }

  scheduleRhodesNote(ctx, dest, freq, startTime, duration, gainPeak, warmDetune = 0) {
    if (this.activeVoices >= MAX_VOICES) return;
    const osc = ctx.createOscillator();
    const bell = ctx.createOscillator();
    const env = ctx.createGain();
    const bellGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    if (warmDetune) osc.detune.setValueAtTime(warmDetune, startTime);

    bell.type = 'triangle';
    bell.frequency.setValueAtTime(freq * 2, startTime);
    bellGain.gain.setValueAtTime(0.14, startTime);
    bellGain.gain.exponentialRampToValueAtTime(0.001, startTime + Math.min(0.16, duration * 0.4));

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainPeak, startTime + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    bell.connect(bellGain);
    bellGain.connect(env);
    env.connect(dest);

    osc.start(startTime);
    bell.start(startTime);
    this.trackVoice(osc, startTime + duration + 0.02);
    bell.stop(startTime + duration + 0.02);
  }

  scheduleUprightBass(ctx, dest, freq, startTime, duration, gainPeak) {
    if (this.activeVoices >= MAX_VOICES) return;
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(340, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainPeak, startTime + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(lp);
    lp.connect(env);
    env.connect(dest);
    osc.start(startTime);
    this.trackVoice(osc, startTime + duration + 0.02);
  }

  scheduleBrushTick(ctx, dest, noiseBuf, startTime, gainPeak, highFreq = 4200) {
    if (!noiseBuf || this.activeVoices >= MAX_VOICES) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(highFreq, startTime);
    hp.Q.setValueAtTime(1.6, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainPeak, startTime + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.075);

    src.connect(hp);
    hp.connect(env);
    env.connect(dest);
    src.start(startTime);
    this.trackVoice(src, startTime + 0.09);
  }

  playMusicBeat() {
    if (!this.ctx || !this.canPlay || this.prefs.muted || this.ctx.state !== 'running') return;
    const trackDef = TRACKS[this.track] || TRACKS.play;
    const t = this.ctx.currentTime + 0.02;
    const beat = this.stepIdx++;
    const barBeat = beat % 4;
    const chordIdx = Math.floor(beat / 4) % trackDef.chords.length;
    const chord = trackDef.chords[chordIdx];

    // Warm upright bass walking root/fifth on beats 0 and 2
    if (barBeat === 0) {
      this.scheduleUprightBass(this.ctx, this.musicGain, midiToHz(chord[0]), t, 0.78, 0.14);
    } else if (barBeat === 2) {
      this.scheduleUprightBass(this.ctx, this.musicGain, midiToHz(chord[1]), t, 0.62, 0.11);
    }

    // Soft Rhodes electric piano chord pad on beat 0, gentle comping stub on beat 3
    if (barBeat === 0) {
      for (let i = 2; i < Math.min(5, chord.length); i++) {
        this.scheduleRhodesNote(this.ctx, this.musicGain, midiToHz(chord[i]), t + (i - 2) * 0.02, 1.35, 0.055, (i - 3) * 3);
      }
    } else if (barBeat === 3 && this.track !== 'title') {
      this.scheduleRhodesNote(this.ctx, this.musicGain, midiToHz(chord[3]), t, 0.42, 0.036);
      this.scheduleRhodesNote(this.ctx, this.musicGain, midiToHz(chord[4]), t + 0.015, 0.42, 0.034);
    }

    // Gentle melodic parlour motif
    const mNote = trackDef.melody[beat % trackDef.melody.length];
    if (mNote > 0) {
      const dur = this.track === 'victory' ? 0.36 : 0.68;
      this.scheduleRhodesNote(this.ctx, this.musicGain, midiToHz(mNote), t, dur, 0.072);
    }

    // Subtle jazzy brush rhythm in play & victory
    if (this.track !== 'title') {
      const brushGain = barBeat === 1 || barBeat === 3 ? 0.028 : 0.014;
      this.scheduleBrushTick(this.ctx, this.musicGain, this.noiseBuffer, t, brushGain, barBeat % 2 ? 5200 : 3600);
    }
  }

  playSfx(cue, param = 0) {
    if (!this.ctx || !this.unlocked || !this.canPlay || this.prefs.muted || this.prefs.sfx <= 0.01) return;
    if (this.ctx.state !== 'running') return;

    const nowMs = performance.now();
    const minGap = cue === 'bounce' ? 75 : cue === 'deal' ? 32 : 20;
    const prev = this.lastSfxTime.get(cue) || 0;
    if (nowMs - prev < minGap) return;
    this.lastSfxTime.set(cue, nowMs);

    const ctx = this.ctx;
    const t = ctx.currentTime;
    const dest = this.sfxGain;

    if (cue === 'deal' || cue === 'flip' || cue === 'place' || cue === 'undo') {
      // Realistic crisp cardstock / baize felt noise burst + subtle low felt thump
      if (this.noiseBuffer && this.activeVoices < MAX_VOICES) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(cue === 'flip' ? 2800 : cue === 'deal' ? 2200 : cue === 'undo' ? 1400 : 1100, t);
        bp.Q.setValueAtTime(cue === 'flip' ? 2.1 : 1.3, t);
        const env = ctx.createGain();
        const peak = cue === 'flip' ? 0.24 : cue === 'deal' ? 0.18 : 0.16;
        const dur = cue === 'undo' ? 0.095 : 0.055;
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(peak, t + 0.006);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(bp);
        bp.connect(env);
        env.connect(dest);
        src.start(t);
        this.trackVoice(src, t + dur + 0.02);
      }
      if (cue === 'place' || cue === 'flip') {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(cue === 'place' ? 150 : 210, t);
        osc.frequency.exponentialRampToValueAtTime(70, t + 0.045);
        env.gain.setValueAtTime(0.14, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        osc.connect(env);
        env.connect(dest);
        osc.start(t);
        this.trackVoice(osc, t + 0.06);
      }
    } else if (cue === 'shuffle') {
      // Iconic rapid cardstock riffle shuffle!
      for (let i = 0; i < 8; i++) {
        const off = i * 0.026;
        this.scheduleBrushTick(ctx, dest, this.noiseBuffer, t + off, 0.14 - i * 0.008, 1900 + i * 160);
      }
    } else if (cue === 'foundation') {
      // Crisp snap + ascending chime rising gently with rank (1..13)
      const rank = Math.max(1, Math.min(13, param | 0 || 1));
      const scale = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 24];
      const freq = midiToHz(60 + scale[rank]);
      this.scheduleRhodesNote(ctx, dest, freq, t, 0.34, 0.2);
      this.scheduleRhodesNote(ctx, dest, freq * 1.5, t + 0.035, 0.25, 0.09);
      this.scheduleBrushTick(ctx, dest, this.noiseBuffer, t, 0.14, 2400);
    } else if (cue === 'hint') {
      this.scheduleRhodesNote(ctx, dest, midiToHz(74), t, 0.2, 0.14);
      this.scheduleRhodesNote(ctx, dest, midiToHz(79), t + 0.07, 0.28, 0.16);
    } else if (cue === 'invalid') {
      if (this.activeVoices >= MAX_VOICES) return;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(185, t);
      osc.frequency.exponentialRampToValueAtTime(110, t + 0.08);
      env.gain.setValueAtTime(0.14, t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      osc.connect(env);
      env.connect(dest);
      osc.start(t);
      this.trackVoice(osc, t + 0.1);
    } else if (cue === 'bounce') {
      // Classic bouncing card floor tick during ending waterfall cascade!
      const pitch = 240 + ((param * 160) % 140);
      if (this.activeVoices < MAX_VOICES) {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(pitch, t);
        osc.frequency.exponentialRampToValueAtTime(pitch * 0.55, t + 0.038);
        env.gain.setValueAtTime(0.11, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);
        osc.connect(env);
        env.connect(dest);
        osc.start(t);
        this.trackVoice(osc, t + 0.05);
      }
      this.scheduleBrushTick(ctx, dest, this.noiseBuffer, t, 0.09, 2600);
    } else if (cue === 'win') {
      // Joyful classic Solitaire victory fanfare arpeggio!
      const notes = [60, 64, 67, 72, 76, 79, 84];
      notes.forEach((m, idx) => {
        this.scheduleRhodesNote(ctx, dest, midiToHz(m), t + idx * 0.065, 0.65, 0.18);
      });
    }
  }

  // OfflineAudioContext diagnostic renderer for automated RMS & anti-clipping verification
  async renderDiagnosticSample(seconds = 2.0) {
    const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Offline) return null;
    const sr = 22050;
    const len = Math.max(1, Math.floor(sr * seconds));
    const offline = new Offline(1, len, sr);
    const master = offline.createGain();
    master.gain.value = 0.75;
    master.connect(offline.destination);

    const chord = TRACKS.play.chords[0];
    const savedVoices = this.activeVoices;
    this.activeVoices = 0;
    try {
      for (let b = 0; b < 4; b++) {
        const bt = b * 0.45;
        if (bt >= seconds) break;
        this.scheduleUprightBass(offline, master, midiToHz(chord[b % 2]), bt, 0.55, 0.16);
        this.scheduleRhodesNote(offline, master, midiToHz(chord[2 + (b % 3)]), bt, 0.75, 0.11);
        this.scheduleRhodesNote(offline, master, midiToHz(TRACKS.play.melody[b] || 76), bt + 0.04, 0.55, 0.12);
      }
      const rendered = await offline.startRendering();
      const samples = rendered.getChannelData(0);
      let sumSq = 0;
      let peak = 0;
      for (let i = 0; i < samples.length; i++) {
        const v = Math.abs(samples[i]);
        sumSq += v * v;
        if (v > peak) peak = v;
      }
      return {
        rms: Math.sqrt(sumSq / samples.length),
        peak,
        sampleRate: sr,
        length: samples.length,
      };
    } finally {
      this.activeVoices = savedVoices;
    }
  }
}
