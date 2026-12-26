// Ironworks — Procedural Factorio-Inspired Industrial Ambient Soundtrack & Coalesced Web Audio SFX
// Supports saved mute + independent Music/SFX volumes, gesture unlock, background/overlay silence,
// bounded polyphony (<= 24 voices), and deterministic offline mix verification.

export const AUDIO_PREFS_KEY = 'ironworks:audio:v1';
export const TRACKS = Object.freeze(['title', 'ambient', 'alert', 'launch']);

const SCALES = {
  title:   [110.0, 130.81, 146.83, 164.81, 196.0, 220.0, 261.63], // A Dorian moody frontier
  ambient: [98.0, 116.54, 130.81, 146.83, 174.61, 196.0, 233.08], // G minor industrial
  alert:   [82.41, 92.50, 98.0, 123.47, 130.81, 164.81],         // E Phrygian tension
  launch:  [130.81, 164.81, 196.0, 246.94, 261.63, 329.63, 392.0], // C Maj7 triumphant liftoff
};

export class IronworksAudio {
  constructor() {
    this.prefs = { muted: false, music: 0.48, sfx: 0.65 };
    this.loadPrefs();
    this.ctx = null;
    this.master = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.unlocked = false;
    this.active = false;
    this.track = 'title';
    this.stepIdx = 0;
    this.timer = null;
    this.voices = 0;
    this.maxVoices = 24;
    this.cooldowns = new Map();
  }

  loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_PREFS_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (typeof p.muted === 'boolean') this.prefs.muted = p.muted;
      if (typeof p.music === 'number' && Number.isFinite(p.music)) this.prefs.music = Math.max(0, Math.min(1, p.music));
      if (typeof p.sfx === 'number' && Number.isFinite(p.sfx)) this.prefs.sfx = Math.max(0, Math.min(1, p.sfx));
    } catch { /* ignore */ }
  }

  savePrefs() {
    try {
      localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(this.prefs));
    } catch { /* ignore */ }
  }

  ensureContext() {
    if (this.ctx) return true;
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.musicBus = this.ctx.createGain();
      this.sfxBus = this.ctx.createGain();
      this.musicBus.connect(this.master);
      this.sfxBus.connect(this.master);
      this.master.connect(this.ctx.destination);
      this.applyGains();
      return true;
    } catch {
      return false;
    }
  }

  unlock() {
    if (!this.ensureContext()) return false;
    this.unlocked = true;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.applyGains();
    if (!this.timer) {
      this.timer = setInterval(() => this.tickMusic(), 440);
    }
    return true;
  }

  setMuted(m) {
    this.prefs.muted = !!m;
    this.savePrefs();
    this.applyGains();
  }

  setMusicVolume(v) {
    this.prefs.music = Math.max(0, Math.min(1, Number(v) || 0));
    this.savePrefs();
    this.applyGains();
  }

  setSfxVolume(v) {
    this.prefs.sfx = Math.max(0, Math.min(1, Number(v) || 0));
    this.savePrefs();
    this.applyGains();
  }

  setTrack(name) {
    if (TRACKS.includes(name) && this.track !== name) {
      this.track = name;
    }
  }

  update(shouldPlay) {
    this.active = !!shouldPlay;
    this.applyGains();
    if (!this.ctx) return;
    if (!this.active || this.prefs.muted) {
      if (this.ctx.state === 'running') {
        this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      }
    } else if (this.unlocked && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  applyGains() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const silent = this.prefs.muted || !this.active;
    this.master.gain.setTargetAtTime(silent ? 0 : 0.9, now, 0.05);
    this.musicBus.gain.setTargetAtTime(this.prefs.music * 0.42, now, 0.06);
    this.sfxBus.gain.setTargetAtTime(this.prefs.sfx * 0.65, now, 0.04);
  }

  canSpawnVoice(tag, minGapMs = 35) {
    if (!this.unlocked || !this.active || this.prefs.muted || !this.ctx || this.ctx.state !== 'running') return false;
    if (this.voices >= this.maxVoices) return false;
    const now = performance.now();
    const last = this.cooldowns.get(tag) || 0;
    if (now - last < minGapMs) return false;
    this.cooldowns.set(tag, now);
    return true;
  }

  spawnTone(bus, { type = 'sine', freq = 220, freqEnd = null, dur = 0.25, gain = 0.2, attack = 0.01, filterHz = 2400 }) {
    if (!this.ctx || this.voices >= this.maxVoices) return;
    const t0 = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(filterHz, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(filt);
    filt.connect(g);
    g.connect(bus);
    this.voices++;
    osc.onended = () => { this.voices = Math.max(0, this.voices - 1); };
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  tickMusic() {
    if (!this.unlocked || !this.active || this.prefs.muted || this.prefs.music <= 0.01) return;
    if (!this.ctx || this.ctx.state !== 'running') return;
    const scale = SCALES[this.track] || SCALES.ambient;
    const s = this.stepIdx++;

    // Deep atmospheric analog pad every 8 steps
    if (s % 8 === 0) {
      const root = scale[(Math.floor(s / 8) * 2) % 4];
      this.spawnTone(this.musicBus, { type: 'sawtooth', freq: root * 0.5, dur: 3.6, gain: 0.16, attack: 0.7, filterHz: 420 });
      this.spawnTone(this.musicBus, { type: 'triangle', freq: root * 1.5, dur: 3.4, gain: 0.10, attack: 0.8, filterHz: 680 });
    }

    // Subtle mechanical polyrhythmic metallic tick (Factorio soundtrack signature!)
    if (this.track === 'ambient' && (s % 4 === 0 || s % 7 === 0)) {
      const note = scale[(s * 3) % scale.length] * 2;
      this.spawnTone(this.musicBus, { type: 'triangle', freq: note, dur: 0.38, gain: 0.08, attack: 0.008, filterHz: 1100 });
    } else if (this.track === 'title' && s % 3 === 0) {
      const note = scale[(s * 2) % scale.length] * 2;
      this.spawnTone(this.musicBus, { type: 'sine', freq: note, dur: 0.9, gain: 0.09, attack: 0.04, filterHz: 900 });
    } else if (this.track === 'alert' && s % 2 === 0) {
      const note = scale[s % 3];
      this.spawnTone(this.musicBus, { type: 'sawtooth', freq: note, dur: 0.28, gain: 0.14, attack: 0.01, filterHz: 750 });
    } else if (this.track === 'launch') {
      const note = scale[s % scale.length] * 2;
      this.spawnTone(this.musicBus, { type: 'sawtooth', freq: note, dur: 0.65, gain: 0.12, attack: 0.04, filterHz: 1800 });
    }
  }

  playSfx(kind) {
    if (this.prefs.sfx <= 0.01) return;
    if (kind === 'place') {
      if (!this.canSpawnVoice('place', 45)) return;
      this.spawnTone(this.sfxBus, { type: 'triangle', freq: 185, freqEnd: 92, dur: 0.09, gain: 0.28, attack: 0.004, filterHz: 1400 });
      this.spawnTone(this.sfxBus, { type: 'square', freq: 440, freqEnd: 260, dur: 0.045, gain: 0.08, attack: 0.002, filterHz: 1800 });
    } else if (kind === 'mine') {
      if (!this.canSpawnVoice('mine', 80)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 310, freqEnd: 110, dur: 0.11, gain: 0.22, attack: 0.005, filterHz: 1100 });
    } else if (kind === 'rotate' || kind === 'ui_click') {
      if (!this.canSpawnVoice('ui', 40)) return;
      this.spawnTone(this.sfxBus, { type: 'triangle', freq: 520, freqEnd: 680, dur: 0.05, gain: 0.12, attack: 0.003, filterHz: 2200 });
    } else if (kind === 'inserter') {
      if (!this.canSpawnVoice('ins', 240)) return;
      this.spawnTone(this.sfxBus, { type: 'sine', freq: 310, freqEnd: 230, dur: 0.035, gain: 0.05, attack: 0.004, filterHz: 900 });
    } else if (kind === 'craft_done') {
      if (!this.canSpawnVoice('craft', 90)) return;
      this.spawnTone(this.sfxBus, { type: 'triangle', freq: 440, freqEnd: 587, dur: 0.12, gain: 0.15, attack: 0.006, filterHz: 2200 });
    } else if (kind === 'research_done') {
      if (!this.canSpawnVoice('res', 300)) return;
      const notes = [329.63, 440, 554.37, 659.25];
      notes.forEach((f, i) => setTimeout(() => {
        if (this.unlocked && this.active && !this.prefs.muted) {
          this.spawnTone(this.sfxBus, { type: 'triangle', freq: f, dur: 0.45, gain: 0.22, attack: 0.02, filterHz: 2800 });
        }
      }, i * 95));
    } else if (kind === 'gun_fire' || kind === 'turret_fire') {
      if (!this.canSpawnVoice('gun', 65)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 240, freqEnd: 55, dur: 0.08, gain: 0.24, attack: 0.002, filterHz: 1400 });
    } else if (kind === 'laser_fire') {
      if (!this.canSpawnVoice('laser', 85)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 980, freqEnd: 220, dur: 0.12, gain: 0.18, attack: 0.003, filterHz: 3200 });
    } else if (kind === 'flame_fire') {
      if (!this.canSpawnVoice('flame', 140)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 145, freqEnd: 68, dur: 0.19, gain: 0.16, attack: 0.015, filterHz: 620 });
      this.spawnTone(this.sfxBus, { type: 'triangle', freq: 290, freqEnd: 110, dur: 0.16, gain: 0.10, attack: 0.02, filterHz: 920 });
    } else if (kind === 'artillery_fire') {
      if (!this.canSpawnVoice('arty', 250)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 88, freqEnd: 24, dur: 0.55, gain: 0.36, attack: 0.004, filterHz: 420 });
      this.spawnTone(this.sfxBus, { type: 'square', freq: 220, freqEnd: 62, dur: 0.14, gain: 0.16, attack: 0.002, filterHz: 1100 });
    } else if (kind === 'drone_weld') {
      if (!this.canSpawnVoice('weld', 160)) return;
      this.spawnTone(this.sfxBus, { type: 'sine', freq: 720, freqEnd: 940, dur: 0.09, gain: 0.11, attack: 0.005, filterHz: 2600 });
    } else if (kind === 'explosion') {
      if (!this.canSpawnVoice('boom', 120)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 110, freqEnd: 28, dur: 0.42, gain: 0.35, attack: 0.005, filterHz: 480 });
    } else if (kind === 'raid_alert') {
      if (!this.canSpawnVoice('alert', 2500)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 440, freqEnd: 330, dur: 0.35, gain: 0.2, attack: 0.02, filterHz: 1200 });
    } else if (kind === 'rocket_liftoff' || kind === 'rocket_launched') {
      if (!this.canSpawnVoice('rocket', 600)) return;
      this.spawnTone(this.sfxBus, { type: 'sawtooth', freq: 92, freqEnd: 46, dur: 1.4, gain: 0.32, attack: 0.08, filterHz: 520 });
      this.spawnTone(this.sfxBus, { type: 'triangle', freq: 261.63, freqEnd: 523.25, dur: 1.1, gain: 0.2, attack: 0.1, filterHz: 2400 });
    }
  }

  inspect() {
    return {
      muted: this.prefs.muted,
      music: this.prefs.music,
      sfx: this.prefs.sfx,
      unlocked: this.unlocked,
      active: this.active,
      track: this.track,
      voices: this.voices,
      state: this.ctx?.state || 'uninitialized',
    };
  }
}

// Pure deterministic offline mix sampler for automated audio QA (zero external dependencies)
export function renderOfflineMix(track = 'ambient', seconds = 2, sampleRate = 8000) {
  const scale = SCALES[track] || SCALES.ambient;
  const total = Math.floor(seconds * sampleRate);
  const out = new Float32Array(total);
  const root = scale[0];
  let peak = 0;
  let sumSq = 0;
  for (let i = 0; i < total; i++) {
    const t = i / sampleRate;
    const env = Math.min(1, t / 0.12) * Math.min(1, (seconds - t) / 0.15);
    const pad = Math.sin(2 * Math.PI * root * t) * 0.22 + Math.sin(2 * Math.PI * root * 1.5 * t) * 0.12;
    const step = Math.floor(t / 0.44);
    const localT = t - step * 0.44;
    const note = scale[(step * 3) % scale.length] * 2;
    const arp = Math.sin(2 * Math.PI * note * t) * Math.exp(-localT * 6) * 0.16;
    const v = Math.max(-0.98, Math.min(0.98, (pad + arp) * env));
    out[i] = v;
    const av = Math.abs(v);
    if (av > peak) peak = av;
    sumSq += v * v;
  }
  return { samples: out, peak, rms: Math.sqrt(sumSq / Math.max(1, total)) };
}
