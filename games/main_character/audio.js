// Main Character — Multi-Era Procedural Web Audio Soundtrack & Coalesced Gameplay SFX
// Four original era arrangements (nursery, youth, career, golden), saved device preferences,
// gesture unlock, background/overlay silence, bounded polyphony, and OfflineAudioContext QA diagnostic.

const PREFS_KEY = 'main-character:audio:v1';

const ERA_THEMES = Object.freeze({
  nursery: {
    bpm: 94,
    cutoff: 1950,
    chords: [
      [53, 57, 60, 64], // Fmaj7
      [50, 53, 57, 60], // Dm7
      [55, 58, 62, 65], // Gm7
      [48, 55, 58, 64], // C9
    ],
    arp: [65, 69, 72, 76, 74, 72, 69, 65],
    bass: [41, 38, 43, 36],
    perc: false,
  },
  youth: {
    bpm: 122,
    cutoff: 3200,
    chords: [
      [53, 57, 60, 64, 67], // Kawaii Future-Bass Fmaj9
      [55, 59, 62, 65, 69], // G13
      [52, 55, 59, 62, 67], // Em9
      [57, 60, 64, 67, 71], // Am9
    ],
    arp: [72, 76, 79, 84, 81, 79, 76, 84],
    bass: [41, 43, 40, 45],
    perc: true,
  },
  career: {
    bpm: 104,
    cutoff: 2350,
    chords: [
      [53, 57, 60, 64, 67], // Fmaj9
      [52, 55, 59, 62, 66], // Em9
      [50, 53, 57, 60, 64], // Dm9
      [43, 50, 53, 59, 64], // G13
    ],
    arp: [69, 72, 76, 79, 76, 74, 72, 67],
    bass: [41, 40, 38, 31],
    perc: true,
  },
  golden: {
    bpm: 84,
    cutoff: 1750,
    chords: [
      [50, 54, 57, 61], // Dmaj7
      [47, 50, 54, 57], // Bm7
      [52, 55, 59, 62], // Em7
      [45, 52, 55, 61], // A9
    ],
    arp: [66, 69, 73, 74, 73, 69, 66, 62],
    bass: [38, 35, 40, 33],
    perc: false,
  },
});

function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class LifeAudio {
  constructor() {
    this.prefs = { muted: false, music: 0.72, sfx: 0.82 };
    this.loadPrefs();

    this.ctx = null;
    this.masterGain = null;
    this.musicFilter = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.compressor = null;

    this.unlocked = false;
    this.shouldPlay = false;
    this.ducked = false;
    this.track = 'youth';

    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.loopTimer = null;
    this.activeVoices = 0;
    this.maxVoices = 20;
    this.lastSfxAt = new Map();
  }

  loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.muted === 'boolean') this.prefs.muted = parsed.muted;
      if (typeof parsed.music === 'number' && Number.isFinite(parsed.music)) {
        this.prefs.music = Math.max(0, Math.min(1, parsed.music));
      }
      if (typeof parsed.sfx === 'number' && Number.isFinite(parsed.sfx)) {
        this.prefs.sfx = Math.max(0, Math.min(1, parsed.sfx));
      }
    } catch {
      // Ignore unavailable storage
    }
  }

  savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage failures
    }
  }

  ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      this.ctx = new AudioCtx();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.005;
      this.compressor.release.value = 0.18;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.prefs.muted ? 0 : 0.88;

      this.musicFilter = this.ctx.createBiquadFilter();
      this.musicFilter.type = 'lowpass';
      this.musicFilter.frequency.value = 2400;
      this.musicFilter.Q.value = 0.7;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.prefs.music * 0.42;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.prefs.sfx * 0.62;

      this.musicGain.connect(this.musicFilter);
      this.musicFilter.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);
      return this.ctx;
    } catch {
      this.ctx = null;
      return null;
    }
  }

  unlockFromGesture() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this.unlocked = true;
    this.syncGains();
    if (this.shouldPlay) this.startLoop();
  }

  setMuted(muted) {
    this.prefs.muted = Boolean(muted);
    this.savePrefs();
    this.syncGains();
  }

  toggleMute() {
    this.setMuted(!this.prefs.muted);
  }

  setMusicVolume(v) {
    this.prefs.music = Math.max(0, Math.min(1, Number(v) || 0));
    this.savePrefs();
    this.syncGains();
  }

  setSfxVolume(v) {
    this.prefs.sfx = Math.max(0, Math.min(1, Number(v) || 0));
    this.savePrefs();
    this.syncGains();
  }

  setTrack(track) {
    if (ERA_THEMES[track] && this.track !== track) {
      this.track = track;
      this.syncGains();
    }
  }

  setDucked(ducked) {
    if (this.ducked !== Boolean(ducked)) {
      this.ducked = Boolean(ducked);
      this.syncGains();
    }
  }

  syncGains() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const active = this.shouldPlay && !this.prefs.muted;
    this.masterGain.gain.setTargetAtTime(active ? 0.88 : 0.0001, now, 0.04);

    const theme = ERA_THEMES[this.track] || ERA_THEMES.youth;
    const targetCutoff = this.ducked ? 920 : theme.cutoff;
    const musicVol = this.prefs.music * (this.ducked ? 0.24 : 0.42);
    this.musicFilter.frequency.setTargetAtTime(targetCutoff, now, 0.08);
    this.musicGain.gain.setTargetAtTime(musicVol, now, 0.06);
    this.sfxGain.gain.setTargetAtTime(this.prefs.sfx * 0.62, now, 0.04);
  }

  update(shouldPlay) {
    const next = Boolean(shouldPlay);
    if (this.shouldPlay === next) return;
    this.shouldPlay = next;
    this.syncGains();

    if (next && this.unlocked && !this.prefs.muted) {
      if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
      this.startLoop();
    } else if (!next) {
      this.stopLoop();
    }
  }

  startLoop() {
    if (this.loopTimer || !this.ctx) return;
    this.nextNoteTime = Math.max(this.ctx.currentTime + 0.04, this.nextNoteTime);
    if (this.nextNoteTime < this.ctx.currentTime) {
      this.nextNoteTime = this.ctx.currentTime + 0.04;
    }
    this.loopTimer = setInterval(() => this.scheduleSteps(), 60);
  }

  stopLoop() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  scheduleSteps() {
    if (!this.ctx || !this.shouldPlay || this.prefs.muted) return;
    const theme = ERA_THEMES[this.track] || ERA_THEMES.youth;
    const eighthSec = 60 / theme.bpm / 2;

    // Reset stale clock if tab resumed after a pause so we never replay missed notes!
    if (this.nextNoteTime < this.ctx.currentTime - 0.15) {
      this.nextNoteTime = this.ctx.currentTime + 0.03;
    }

    while (this.nextNoteTime < this.ctx.currentTime + 0.18) {
      this.scheduleMusicalStep(this.ctx, this.musicGain, theme, this.stepIndex, this.nextNoteTime, eighthSec, true);
      this.nextNoteTime += eighthSec;
      this.stepIndex = (this.stepIndex + 1) % 32;
    }
  }

  scheduleMusicalStep(ctx, dest, theme, step, t, eighthSec, countPolyphony = false) {
    const bar = Math.floor(step / 8) % 4;
    const sub = step % 8;
    const chord = theme.chords[bar];

    // 1. Warm Electric Rhodes Chord Pad on beat 1 & gentle syncopated comp on step 5
    if (sub === 0 || sub === 5) {
      const dur = sub === 0 ? eighthSec * 4.4 : eighthSec * 2.5;
      const amp = sub === 0 ? 0.075 : 0.045;
      for (let i = 0; i < chord.length; i++) {
        this.spawnTone(ctx, dest, {
          freq: midiToHz(chord[i]),
          type: i % 2 === 0 ? 'triangle' : 'sine',
          start: t + i * 0.012,
          dur,
          amp,
          attack: 0.025,
          countPolyphony,
        });
      }
    }

    // 2. Smooth Sub-Bass Groove
    if (sub === 0 || sub === 3 || sub === 6) {
      const rootMidi = theme.bass[bar] + (sub === 6 ? 7 : 0);
      this.spawnTone(ctx, dest, {
        freq: midiToHz(rootMidi),
        type: 'sine',
        start: t,
        dur: eighthSec * 1.9,
        amp: 0.16,
        attack: 0.015,
        countPolyphony,
      });
    }

    // 3. Plucky Kalimba / Synth Melody Arp
    if (sub % 2 === 0 || sub === 7) {
      const note = theme.arp[(step + bar * 2) % theme.arp.length];
      this.spawnTone(ctx, dest, {
        freq: midiToHz(note),
        type: 'triangle',
        start: t,
        dur: eighthSec * 1.35,
        amp: 0.065,
        attack: 0.008,
        countPolyphony,
      });
    }

    // 4. Soft Lo-Fi Pocket Percussion for Youth & Career tracks
    if (theme.perc) {
      if (sub === 0 || sub === 4) {
        // Warm Kick
        this.spawnPitchDrop(ctx, dest, t, sub === 0 ? 115 : 98, 42, 0.11, 0.15, countPolyphony);
      }
      if (sub === 2 || sub === 6) {
        // Brushed Rim / Soft Snare burst
        this.spawnTone(ctx, dest, {
          freq: 290,
          type: 'triangle',
          start: t,
          dur: 0.055,
          amp: 0.055,
          attack: 0.003,
          countPolyphony,
        });
      }
    }
  }

  spawnTone(ctx, dest, { freq, type = 'sine', start, dur, amp = 0.08, attack = 0.01, countPolyphony = false }) {
    if (countPolyphony && this.activeVoices >= this.maxVoices) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(amp, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(attack + 0.02, dur));

    osc.connect(g);
    g.connect(dest);
    if (countPolyphony) {
      this.activeVoices += 1;
      osc.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        osc.disconnect();
        g.disconnect();
      };
    }
    osc.start(start);
    osc.stop(start + dur + 0.03);
  }

  spawnPitchDrop(ctx, dest, start, f0, f1, dur, amp, countPolyphony = false) {
    if (countPolyphony && this.activeVoices >= this.maxVoices) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f0, start);
    osc.frequency.exponentialRampToValueAtTime(f1, start + dur);

    g.gain.setValueAtTime(amp, start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(g);
    g.connect(dest);
    if (countPolyphony) {
      this.activeVoices += 1;
      osc.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        osc.disconnect();
        g.disconnect();
      };
    }
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  playSfx(kind, pitchMult = 1.0) {
    if (!this.unlocked || this.prefs.muted || this.prefs.sfx <= 0.001 || !this.shouldPlay) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    // Rate-limit frequent cues so rapid interactions never stack into distortion
    const nowMs = performance.now();
    const minGap = kind === 'like' || kind === 'focus' ? 65 : 45;
    const prev = this.lastSfxAt.get(kind) || 0;
    if (nowMs - prev < minGap) return;
    this.lastSfxAt.set(kind, nowMs);

    const t = ctx.currentTime + 0.005;
    const out = this.sfxGain;

    if (kind === 'action') {
      this.spawnTone(ctx, out, { freq: 440 * pitchMult, type: 'triangle', start: t, dur: 0.09, amp: 0.14, countPolyphony: true });
      this.spawnTone(ctx, out, { freq: 554 * pitchMult, type: 'sine', start: t + 0.04, dur: 0.11, amp: 0.12, countPolyphony: true });
    } else if (kind === 'birthday') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        this.spawnTone(ctx, out, { freq: f, type: 'triangle', start: t + i * 0.065, dur: 0.28, amp: 0.14, countPolyphony: true });
      });
    } else if (kind === 'ping') {
      this.spawnTone(ctx, out, { freq: 880, type: 'sine', start: t, dur: 0.08, amp: 0.15, countPolyphony: true });
      this.spawnTone(ctx, out, { freq: 1318.5, type: 'sine', start: t + 0.06, dur: 0.14, amp: 0.14, countPolyphony: true });
    } else if (kind === 'like') {
      this.spawnTone(ctx, out, { freq: 660 * pitchMult, type: 'sine', start: t, dur: 0.075, amp: 0.12, countPolyphony: true });
    } else if (kind === 'viral') {
      [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, i) => {
        this.spawnTone(ctx, out, { freq: f, type: 'triangle', start: t + i * 0.05, dur: 0.36, amp: 0.13, countPolyphony: true });
      });
    } else if (kind === 'equip') {
      this.spawnTone(ctx, out, { freq: 370 * pitchMult, type: 'triangle', start: t, dur: 0.07, amp: 0.13, countPolyphony: true });
      this.spawnTone(ctx, out, { freq: 587 * pitchMult, type: 'sine', start: t + 0.035, dur: 0.09, amp: 0.11, countPolyphony: true });
    } else if (kind === 'fashion_win') {
      [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
        this.spawnTone(ctx, out, { freq: f, type: 'triangle', start: t + i * 0.055, dur: 0.3, amp: 0.14, countPolyphony: true });
      });
    } else if (kind === 'fashion_fail' || kind === 'negative') {
      this.spawnTone(ctx, out, { freq: 260, type: 'triangle', start: t, dur: 0.14, amp: 0.15, countPolyphony: true });
      this.spawnTone(ctx, out, { freq: 196, type: 'triangle', start: t + 0.1, dur: 0.2, amp: 0.15, countPolyphony: true });
    } else if (kind === 'focus') {
      this.spawnTone(ctx, out, { freq: 587.33 * pitchMult, type: 'sine', start: t, dur: 0.12, amp: 0.15, countPolyphony: true });
    } else if (kind === 'money') {
      this.spawnTone(ctx, out, { freq: 987.77, type: 'sine', start: t, dur: 0.08, amp: 0.13, countPolyphony: true });
      this.spawnTone(ctx, out, { freq: 1318.5, type: 'triangle', start: t + 0.06, dur: 0.18, amp: 0.13, countPolyphony: true });
    } else if (kind === 'dilemma') {
      [349.23, 440, 523.25].forEach((f, i) => {
        this.spawnTone(ctx, out, { freq: f, type: 'sine', start: t + i * 0.03, dur: 0.25, amp: 0.11, countPolyphony: true });
      });
    } else if (kind === 'gacha') {
      // Sparkling Kawaii Capsule Unbox Arpeggio!
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
        this.spawnTone(ctx, out, { freq: f, type: 'triangle', start: t + i * 0.045, dur: 0.32, amp: 0.13, countPolyphony: true });
      });
    } else if (kind === 'dm') {
      this.spawnTone(ctx, out, { freq: 783.99, type: 'sine', start: t, dur: 0.06, amp: 0.14, countPolyphony: true });
      this.spawnTone(ctx, out, { freq: 1174.66, type: 'triangle', start: t + 0.055, dur: 0.12, amp: 0.14, countPolyphony: true });
    }
  }

  async renderDiagnosticSample(seconds = 2.0) {
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx) return null;
    const sr = 22050;
    const off = new OfflineCtx(1, Math.floor(sr * seconds), sr);

    const filter = off.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2500;
    const gain = off.createGain();
    gain.gain.value = 0.55;
    gain.connect(filter);
    filter.connect(off.destination);

    const theme = ERA_THEMES[this.track] || ERA_THEMES.youth;
    const eighthSec = 60 / theme.bpm / 2;
    let t = 0.02;
    let step = 0;
    while (t < seconds - 0.1) {
      this.scheduleMusicalStep(off, gain, theme, step, t, eighthSec, false);
      t += eighthSec;
      step++;
    }
    // Also render one representative birthday chord cue
    this.spawnTone(off, gain, { freq: 659.25, type: 'triangle', start: 0.4, dur: 0.2, amp: 0.14 });

    const buf = await off.startRendering();
    const data = buf.getChannelData(0);
    let sumSq = 0;
    let peak = 0;
    for (let i = 0; i < data.length; i++) {
      const a = Math.abs(data[i]);
      sumSq += a * a;
      if (a > peak) peak = a;
    }
    return {
      rms: Math.sqrt(sumSq / data.length),
      peak,
      track: this.track,
    };
  }
}
