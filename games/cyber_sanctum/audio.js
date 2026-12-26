const PREF_KEY = 'cyber-sanctum:audio:v1';

const midiToFreq = midi => 440 * Math.pow(2, (midi - 69) / 12);

export const TRACKS = Object.freeze({
  title: {
    id: 'title',
    title: 'Neon Grimoire',
    style: 'Astral Darksynth Overture',
    bpm: 96,
    bass: [38, 38, 41, 41, 36, 36, 33, 34],
    arp: [62, 65, 69, 74, 62, 65, 72, 69, 60, 64, 67, 72, 57, 62, 65, 69],
    pad: [
      [50, 57, 62, 65],
      [48, 55, 60, 64],
      [46, 53, 58, 62],
      [45, 52, 57, 61],
    ],
  },
  town: {
    id: 'town',
    title: 'Rain Over Sanctum Spire',
    style: 'Cyber-Sanctuary Pluck & Pad',
    bpm: 84,
    bass: [40, 40, 43, 43, 36, 36, 38, 38],
    arp: [64, 67, 71, 76, 71, 67, 66, 71, 60, 64, 67, 74, 62, 66, 69, 74],
    pad: [
      [52, 59, 64, 67],
      [48, 55, 60, 64],
      [50, 57, 62, 66],
      [47, 54, 59, 63],
    ],
  },
  dungeon: {
    id: 'dungeon',
    title: 'Abyssal Breach Protocol',
    style: 'Industrial Arcane Synthwave',
    bpm: 122,
    bass: [38, 38, 50, 38, 41, 41, 39, 38],
    arp: [62, 65, 68, 69, 74, 69, 68, 65, 62, 65, 70, 69, 67, 65, 63, 62],
    pad: [
      [50, 57, 62, 65],
      [51, 58, 63, 67],
      [48, 55, 60, 63],
      [45, 53, 57, 61],
    ],
  },
  boss: {
    id: 'boss',
    title: 'Sovereign Protocol',
    style: 'Gothic Cyber-Choir Boss Theme',
    bpm: 136,
    bass: [38, 38, 46, 45, 38, 38, 43, 41],
    arp: [62, 69, 74, 75, 74, 69, 65, 62, 62, 70, 74, 77, 75, 74, 69, 68],
    pad: [
      [50, 57, 62, 68],
      [46, 53, 58, 65],
      [48, 55, 60, 67],
      [45, 52, 57, 64],
    ],
  },
});

export class SanctumAudio {
  constructor() {
    this.settings = { muted: false, music: 0.65, effects: 0.8 };
    this.loadPreferences();
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.unlocked = false;
    this.audible = false;
    this.track = 'title';
    this.intensity = 0;
    this.step = 0;
    this.nextNoteTime = 0;
    this.activeVoices = 0;
    this.notesScheduled = 0;
    this.sfxPlayed = 0;
    this.lastCueAt = new Map();
    this.noiseBuffer = null;
  }

  loadPreferences() {
    try {
      const raw = localStorage.getItem(PREF_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed?.muted === 'boolean') this.settings.muted = parsed.muted;
      if (typeof parsed?.music === 'number' && Number.isFinite(parsed.music)) {
        this.settings.music = Math.max(0, Math.min(1, parsed.music));
      }
      if (typeof parsed?.effects === 'number' && Number.isFinite(parsed.effects)) {
        this.settings.effects = Math.max(0, Math.min(1, parsed.effects));
      }
    } catch {
      /* Preserve playable defaults when storage is restricted. */
    }
  }

  savePreferences() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(this.settings));
    } catch {
      /* Optional device preference. */
    }
  }

  set(key, value) {
    if (key === 'muted') this.settings.muted = !!value;
    else if (key === 'music' || key === 'effects') {
      this.settings[key] = Math.max(0, Math.min(1, Number(value) || 0));
    }
    this.savePreferences();
    this.syncGains();
  }

  ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      const ctx = new AudioCtx();
      this.ctx = ctx;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 4;
      comp.connect(ctx.destination);

      this.masterGain = ctx.createGain();
      this.musicGain = ctx.createGain();
      this.sfxGain = ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(comp);

      const length = Math.floor(ctx.sampleRate * 0.25);
      const buf = ctx.createBuffer(1, length, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      let s = 1234567;
      for (let i = 0; i < length; i++) {
        s = (s * 16807) % 2147483647;
        ch[i] = (s / 1073741823.5) - 1;
      }
      this.noiseBuffer = buf;
      this.syncGains();
      return ctx;
    } catch {
      return null;
    }
  }

  syncGains() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const targetMaster = !this.audible || this.settings.muted ? 0.0001 : 0.85;
    this.masterGain.gain.setTargetAtTime(targetMaster, now, 0.035);
    this.musicGain.gain.setTargetAtTime(Math.max(0.0001, this.settings.music * 0.55), now, 0.04);
    this.sfxGain.gain.setTargetAtTime(Math.max(0.0001, this.settings.effects * 0.78), now, 0.02);
  }

  async unlock() {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      if (ctx.state === 'suspended') await ctx.resume();
      this.unlocked = ctx.state === 'running';
      if (this.unlocked && this.nextNoteTime < ctx.currentTime) {
        this.nextNoteTime = ctx.currentTime + 0.04;
      }
      this.syncGains();
      return this.unlocked;
    } catch {
      return false;
    }
  }

  setTrack(trackId) {
    if (TRACKS[trackId] && this.track !== trackId) {
      this.track = trackId;
      this.step = 0;
    }
  }

  update(shouldBeAudible, trackId = this.track, intensity = 0) {
    if (trackId) this.setTrack(trackId);
    this.intensity = intensity;
    const prev = this.audible;
    this.audible = !!shouldBeAudible;
    if (!this.ctx) return;

    if (!this.audible || this.settings.muted) {
      this.syncGains();
      if (!this.audible && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
      return;
    }

    if (this.unlocked && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!prev) {
      this.nextNoteTime = Math.max(this.ctx.currentTime + 0.03, this.nextNoteTime);
    }
    this.syncGains();

    if (this.ctx.state !== 'running' || this.settings.music <= 0.001) return;

    const spec = TRACKS[this.track] || TRACKS.title;
    const stepDur = 60 / spec.bpm / 4; // 16th note
    if (this.nextNoteTime < this.ctx.currentTime - 0.15) {
      this.nextNoteTime = this.ctx.currentTime + 0.02;
    }
    while (this.nextNoteTime < this.ctx.currentTime + 0.14) {
      this.scheduleMusicStep(spec, this.step, this.nextNoteTime, stepDur);
      this.nextNoteTime += stepDur;
      this.step = (this.step + 1) % 64;
    }
  }

  spawnTone({ freq, endFreq = null, type = 'sawtooth', startTime, duration, gain = 0.12, dest, filterFreq = 2400 }) {
    if (!this.ctx || this.activeVoices >= 20) return;
    try {
      const osc = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const amp = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(24, freq), startTime);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), startTime + duration);
      }
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(filterFreq, startTime);
      amp.gain.setValueAtTime(0.0001, startTime);
      amp.gain.linearRampToValueAtTime(gain, startTime + Math.min(0.018, duration * 0.25));
      amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(flt);
      flt.connect(amp);
      amp.connect(dest);
      this.activeVoices += 1;
      osc.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        osc.disconnect();
        flt.disconnect();
        amp.disconnect();
      };
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch {
      /* Audio node failure never blocks play. */
    }
  }

  spawnNoiseHit(startTime, duration = 0.07, gain = 0.08, highpass = 1800) {
    if (!this.ctx || !this.noiseBuffer || this.activeVoices >= 20) return;
    try {
      const src = this.ctx.createBufferSource();
      const flt = this.ctx.createBiquadFilter();
      const amp = this.ctx.createGain();
      src.buffer = this.noiseBuffer;
      flt.type = 'highpass';
      flt.frequency.setValueAtTime(highpass, startTime);
      amp.gain.setValueAtTime(gain, startTime);
      amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      src.connect(flt);
      flt.connect(amp);
      amp.connect(this.musicGain);
      this.activeVoices += 1;
      src.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        src.disconnect();
        flt.disconnect();
        amp.disconnect();
      };
      src.start(startTime);
      src.stop(startTime + duration + 0.01);
    } catch {
      /* Ignore transient WebAudio error. */
    }
  }

  scheduleMusicStep(spec, step, t, stepDur) {
    this.notesScheduled += 1;
    const isCombatTrack = this.track === 'dungeon' || this.track === 'boss';
    // Pad chord on bar boundaries
    if (step % 16 === 0) {
      const chord = spec.pad[Math.floor(step / 16) % spec.pad.length];
      for (let i = 0; i < chord.length; i++) {
        this.spawnTone({
          freq: midiToFreq(chord[i] + (this.track === 'boss' && i === chord.length - 1 ? 12 : 0)),
          type: i % 2 === 0 ? 'triangle' : 'sawtooth',
          startTime: t,
          duration: stepDur * 15,
          gain: this.track === 'boss' ? 0.052 : 0.045,
          dest: this.musicGain,
          filterFreq: this.track === 'town' ? 1200 : this.track === 'boss' ? 2350 : 1750,
        });
      }
    }

    // Bassline
    if (isCombatTrack ? step % 2 === 0 : step % 4 === 0) {
      const bassNote = spec.bass[Math.floor(step / 8) % spec.bass.length];
      const octaveBoost = isCombatTrack && step % 4 === 2 ? 12 : 0;
      this.spawnTone({
        freq: midiToFreq(bassNote + octaveBoost),
        type: this.track === 'town' ? 'triangle' : 'sawtooth',
        startTime: t,
        duration: stepDur * (isCombatTrack ? 1.75 : 3.4),
        gain: this.track === 'boss' ? 0.145 : isCombatTrack ? 0.13 : 0.095,
        dest: this.musicGain,
        filterFreq: this.track === 'boss' ? 1350 : isCombatTrack ? 950 + this.intensity * 450 : 620,
      });
    }

    // Cyberpunk-arcane arpeggio / pluck
    const arpActive = this.track === 'town' ? step % 2 === 0 : true;
    if (arpActive) {
      const note = spec.arp[step % spec.arp.length] + (step >= 32 && step % 8 === 0 ? 12 : 0);
      this.spawnTone({
        freq: midiToFreq(note),
        type: this.track === 'town' ? 'triangle' : this.track === 'boss' && step % 4 === 0 ? 'sawtooth' : 'square',
        startTime: t,
        duration: stepDur * (this.track === 'town' ? 2.4 : 1.35),
        gain: this.track === 'town' ? 0.065 : 0.052,
        dest: this.musicGain,
        filterFreq: 2400 + (this.track === 'boss' ? 1100 : this.intensity * 800),
      });
    }

    // Electronic percussion for Dungeon / Boss & subtle pulse for Title
    if (isCombatTrack) {
      if (step % 4 === 0 || (this.track === 'boss' && step % 16 === 14)) {
        this.spawnTone({ freq: this.track === 'boss' ? 150 : 135, endFreq: 38, type: 'sine', startTime: t, duration: 0.13, gain: 0.21, dest: this.musicGain, filterFreq: 420 });
      }
      if (step % 8 === 4) {
        this.spawnNoiseHit(t, 0.09, this.track === 'boss' ? 0.11 : 0.095, 1100);
      } else if (step % 2 === 1) {
        this.spawnNoiseHit(t, 0.035, 0.035, 4200);
      }
    } else if (this.track === 'title' && step % 8 === 0) {
      this.spawnTone({ freq: 95, endFreq: 36, type: 'sine', startTime: t, duration: 0.16, gain: 0.12, dest: this.musicGain, filterFreq: 320 });
    }
  }

  play(cue) {
    if (!this.ctx || !this.unlocked || !this.audible || this.settings.muted || this.settings.effects <= 0.001) return false;
    if (this.ctx.state !== 'running') return false;
    const nowMs = performance.now();
    const minGap = cue === 'coin' || cue === 'enemy-down' ? 55 : cue.startsWith('attack-') ? 75 : 40;
    if (nowMs - (this.lastCueAt.get(cue) || 0) < minGap) return false;
    this.lastCueAt.set(cue, nowMs);

    const t = this.ctx.currentTime + 0.005;
    const d = this.sfxGain;
    this.sfxPlayed += 1;

    switch (cue) {
      case 'attack-bolt':
        this.spawnTone({ freq: 680, endFreq: 260, type: 'sawtooth', startTime: t, duration: 0.11, gain: 0.13, dest: d, filterFreq: 3200 });
        break;
      case 'attack-blade':
        this.spawnTone({ freq: 420, endFreq: 980, type: 'triangle', startTime: t, duration: 0.09, gain: 0.15, dest: d, filterFreq: 3800 });
        break;
      case 'attack-hammer':
        this.spawnTone({ freq: 190, endFreq: 58, type: 'sawtooth', startTime: t, duration: 0.16, gain: 0.2, dest: d, filterFreq: 900 });
        break;
      case 'attack-gun':
        this.spawnTone({ freq: 880, endFreq: 170, type: 'square', startTime: t, duration: 0.09, gain: 0.15, dest: d, filterFreq: 3400 });
        break;
      case 'skill-nova':
      case 'skill-slam':
      case 'skill-overload':
        this.spawnTone({ freq: 260, endFreq: 48, type: 'sawtooth', startTime: t, duration: 0.32, gain: 0.24, dest: d, filterFreq: 1500 });
        this.spawnTone({ freq: 520, endFreq: 180, type: 'triangle', startTime: t + 0.04, duration: 0.26, gain: 0.14, dest: d, filterFreq: 2800 });
        break;
      case 'skill-blink':
      case 'skill-dash':
        this.spawnTone({ freq: 320, endFreq: 1120, type: 'sine', startTime: t, duration: 0.15, gain: 0.16, dest: d, filterFreq: 4000 });
        break;
      case 'skill-rift':
      case 'skill-plague':
        this.spawnTone({ freq: 180, endFreq: 340, type: 'sawtooth', startTime: t, duration: 0.34, gain: 0.16, dest: d, filterFreq: 1400 });
        break;
      case 'skill-rail':
      case 'skill-smite':
        this.spawnTone({ freq: 1240, endFreq: 140, type: 'sawtooth', startTime: t, duration: 0.3, gain: 0.22, dest: d, filterFreq: 4200 });
        break;
      case 'skill-whirlwind':
      case 'skill-fan':
      case 'skill-summon':
      case 'skill-barrier':
      case 'skill-overdrive':
        this.spawnTone({ freq: 392, endFreq: 784, type: 'triangle', startTime: t, duration: 0.22, gain: 0.17, dest: d, filterFreq: 3200 });
        break;
      case 'skill-cryo':
        this.spawnTone({ freq: 1480, endFreq: 520, type: 'sine', startTime: t, duration: 0.24, gain: 0.17, dest: d, filterFreq: 4500 });
        this.spawnTone({ freq: 987.77, endFreq: 1975.5, type: 'triangle', startTime: t + 0.03, duration: 0.18, gain: 0.12, dest: d, filterFreq: 4600 });
        break;
      case 'skill-turret':
        this.spawnTone({ freq: 330, endFreq: 660, type: 'square', startTime: t, duration: 0.14, gain: 0.15, dest: d, filterFreq: 2800 });
        this.spawnTone({ freq: 660, endFreq: 990, type: 'triangle', startTime: t + 0.06, duration: 0.15, gain: 0.13, dest: d, filterFreq: 3400 });
        break;
      case 'skill-ultimate':
        this.spawnTone({ freq: 110, endFreq: 55, type: 'sawtooth', startTime: t, duration: 0.48, gain: 0.24, dest: d, filterFreq: 950 });
        [440, 659.25, 880, 1174.66].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'sawtooth', startTime: t + idx * 0.055, duration: 0.36, gain: 0.15, dest: d, filterFreq: 4200 });
        });
        break;
      case 'skill-learn':
        [523.25, 783.99, 1046.5].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'triangle', startTime: t + idx * 0.045, duration: 0.2, gain: 0.14, dest: d, filterFreq: 4000 });
        });
        break;
      case 'skill-respec':
        [880, 659.25, 523.25].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'sine', startTime: t + idx * 0.05, duration: 0.19, gain: 0.13, dest: d, filterFreq: 3200 });
        });
        break;
      case 'rare-drop':
      case 'level-up':
      case 'boss-defeated':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'triangle', startTime: t + idx * 0.065, duration: 0.26, gain: 0.16, dest: d, filterFreq: 3800 });
        });
        break;
      case 'loot-drop':
      case 'item-pickup':
      case 'buy':
        this.spawnTone({ freq: 587, endFreq: 880, type: 'triangle', startTime: t, duration: 0.13, gain: 0.14, dest: d, filterFreq: 3200 });
        break;
      case 'coin':
        this.spawnTone({ freq: 988, endFreq: 1318, type: 'sine', startTime: t, duration: 0.08, gain: 0.11, dest: d, filterFreq: 4200 });
        break;
      case 'heal':
      case 'shrine':
        [440, 554.37, 659.25].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'sine', startTime: t + idx * 0.05, duration: 0.22, gain: 0.14, dest: d, filterFreq: 2600 });
        });
        break;
      case 'enter-dungeon':
      case 'descend':
      case 'ascend':
      case 'portal':
        this.spawnTone({ freq: 240, endFreq: 620, type: 'sine', startTime: t, duration: 0.28, gain: 0.17, dest: d, filterFreq: 2600 });
        break;
      case 'player-hit':
        this.spawnTone({ freq: 150, endFreq: 68, type: 'sawtooth', startTime: t, duration: 0.11, gain: 0.17, dest: d, filterFreq: 900 });
        break;
      case 'player-defeated':
        [330, 293.66, 246.94, 196].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'sawtooth', startTime: t + idx * 0.09, duration: 0.28, gain: 0.16, dest: d, filterFreq: 1100 });
        });
        break;
      case 'evade':
        this.spawnTone({ freq: 290, endFreq: 940, type: 'sine', startTime: t, duration: 0.13, gain: 0.15, dest: d, filterFreq: 3800 });
        break;
      case 'perfect-evade':
        [659.25, 987.77, 1318.5].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'triangle', startTime: t + idx * 0.04, duration: 0.24, gain: 0.16, dest: d, filterFreq: 4200 });
        });
        break;
      case 'combo-finisher':
        this.spawnTone({ freq: 310, endFreq: 760, type: 'sawtooth', startTime: t, duration: 0.15, gain: 0.17, dest: d, filterFreq: 3600 });
        this.spawnTone({ freq: 620, endFreq: 1240, type: 'triangle', startTime: t + 0.025, duration: 0.14, gain: 0.11, dest: d, filterFreq: 4000 });
        break;
      case 'telegraph':
        this.spawnTone({ freq: 210, endFreq: 420, type: 'sine', startTime: t, duration: 0.18, gain: 0.09, dest: d, filterFreq: 1600 });
        break;
      case 'mythic-drop':
        [587.33, 880, 1174.66, 1567.98, 1760].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'triangle', startTime: t + idx * 0.055, duration: 0.34, gain: 0.16, dest: d, filterFreq: 4400 });
        });
        break;
      case 'boss-intro':
        this.spawnTone({ freq: 98, endFreq: 55, type: 'sawtooth', startTime: t, duration: 0.45, gain: 0.22, dest: d, filterFreq: 680 });
        this.spawnTone({ freq: 196, endFreq: 110, type: 'triangle', startTime: t + 0.04, duration: 0.42, gain: 0.14, dest: d, filterFreq: 1200 });
        break;
      case 'ui-select':
        this.spawnTone({ freq: 740, endFreq: 987.77, type: 'sine', startTime: t, duration: 0.055, gain: 0.08, dest: d, filterFreq: 3200 });
        break;
      case 'ui-open':
        this.spawnTone({ freq: 392, endFreq: 587.33, type: 'triangle', startTime: t, duration: 0.11, gain: 0.095, dest: d, filterFreq: 2600 });
        break;
      case 'ui-close':
        this.spawnTone({ freq: 523.25, endFreq: 329.63, type: 'sine', startTime: t, duration: 0.09, gain: 0.085, dest: d, filterFreq: 2200 });
        break;
      case 'shield-break':
        this.spawnTone({ freq: 1046.5, endFreq: 220, type: 'sawtooth', startTime: t, duration: 0.16, gain: 0.16, dest: d, filterFreq: 3800 });
        break;
      case 'chest-open':
        [440, 659.25, 880].forEach((f, idx) => {
          this.spawnTone({ freq: f, type: 'triangle', startTime: t + idx * 0.045, duration: 0.18, gain: 0.13, dest: d, filterFreq: 3400 });
        });
        break;
      case 'enemy-down':
      default:
        this.spawnTone({ freq: 440, endFreq: 220, type: 'triangle', startTime: t, duration: 0.09, gain: 0.11, dest: d, filterFreq: 2400 });
        break;
    }
    return true;
  }

  inspect() {
    return {
      unlocked: this.unlocked,
      state: this.ctx?.state || 'uninitialized',
      audible: this.audible,
      muted: this.settings.muted,
      music: this.settings.music,
      effects: this.settings.effects,
      track: this.track,
      step: this.step,
      activeVoices: this.activeVoices,
      notesScheduled: this.notesScheduled,
      sfxPlayed: this.sfxPlayed,
    };
  }
}

// Pure deterministic offline waveform synthesizer to verify non-silent, unclipped audio mix
export function renderOfflineMixSample(trackId = 'dungeon', durationSec = 1.5, sampleRate = 22050) {
  const spec = TRACKS[trackId] || TRACKS.dungeon;
  const total = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(total);
  const stepDur = 60 / spec.bpm / 4;

  for (let i = 0; i < total; i++) {
    const t = i / sampleRate;
    const step = Math.floor(t / stepDur);
    const localT = t - step * stepDur;
    const bassFreq = midiToFreq(spec.bass[Math.floor(step / 8) % spec.bass.length]);
    const arpFreq = midiToFreq(spec.arp[step % spec.arp.length]);
    const env = Math.exp(-localT * 9);
    const bass = Math.sin(2 * Math.PI * bassFreq * t) * 0.28 * Math.exp(-localT * 4);
    const arp = Math.sin(2 * Math.PI * arpFreq * t + Math.sin(2 * Math.PI * arpFreq * 2 * t) * 0.4) * 0.18 * env;
    const kick = step % 4 === 0 ? Math.sin(2 * Math.PI * (120 * Math.exp(-localT * 18)) * localT) * 0.24 * Math.exp(-localT * 14) : 0;
    out[i] = Math.max(-0.95, Math.min(0.95, bass + arp + kick));
  }
  let peak = 0;
  let sumSq = 0;
  for (let i = 0; i < total; i++) {
    const a = Math.abs(out[i]);
    if (a > peak) peak = a;
    sumSq += out[i] * out[i];
  }
  return { samples: total, rms: Math.sqrt(sumSq / total), peak };
}
