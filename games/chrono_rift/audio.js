// Chrono Rift — Procedural Futuristic Synthwave / Darksynth Soundtrack, Chrono-Warp Filter & Sci-Fi SFX

const PREFS_KEY = 'chrono-rift:audio:v1';
const MAX_VOICES = 22;

function clamp01(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { muted: false, music: 0.52, sfx: 0.76 };
    const p = JSON.parse(raw);
    return {
      muted: Boolean(p.muted),
      music: clamp01(p.music, 0.52),
      sfx: clamp01(p.sfx, 0.76),
    };
  } catch {
    return { muted: false, music: 0.52, sfx: 0.76 };
  }
}

export function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 16th-note step tables for 4 distinct futuristic arrangements (C minor / Dorian / Phrygian sci-fi palettes)
export const TRACKS = {
  title: {
    stepMs: 165, // Atmospheric Vangelis / holographic hangar pulse
    chords: [
      [48, 55, 60, 63, 67, 74], // Cm9
      [44, 51, 56, 60, 63, 67], // Abmaj7
      [41, 48, 53, 56, 60, 67], // Fm9
      [43, 50, 55, 60, 62, 67], // G7sus4
    ],
    bass: [36, 0, 0, 36, 0, 0, 43, 0, 32, 0, 0, 32, 0, 0, 39, 0],
    arp: [72, 75, 79, 86, 84, 79, 75, 79, 68, 72, 75, 84, 80, 75, 72, 75],
    lead: [
      0, 0, 79, 0, 75, 0, 74, 0, 72, 0, 0, 0, 67, 0, 70, 0,
      72, 0, 75, 0, 79, 0, 82, 0, 79, 0, 74, 0, 75, 0, 0, 0,
    ],
    drums: false,
  },
  combat: {
    stepMs: 116, // ~129 BPM driving Darksynth / Cyber-Trance
    chords: [
      [48, 55, 60, 63, 67], // Cm
      [44, 51, 56, 60, 63], // Ab
      [46, 53, 58, 62, 65], // Bb
      [43, 50, 55, 58, 62], // Gm
      [41, 48, 53, 56, 60], // Fm
      [44, 51, 56, 60, 63], // Ab
      [46, 53, 58, 62, 65], // Bb
      [43, 50, 55, 59, 62], // G
    ],
    bass: [
      36, 36, 48, 36, 36, 48, 36, 43,
      32, 32, 44, 32, 32, 44, 32, 39,
      34, 34, 46, 34, 34, 46, 34, 41,
      31, 31, 43, 31, 31, 43, 34, 35,
    ],
    arp: [
      72, 75, 79, 84, 79, 75, 72, 79,
      68, 72, 75, 80, 75, 72, 68, 75,
      70, 74, 77, 82, 77, 74, 70, 77,
      67, 70, 74, 79, 74, 71, 67, 74,
    ],
    lead: [
      72, 0, 75, 0, 79, 0, 75, 74, 72, 0, 67, 0, 70, 0, 72, 0,
      75, 0, 79, 0, 84, 0, 82, 79, 77, 0, 74, 0, 75, 0, 0, 0,
      79, 0, 82, 0, 84, 0, 86, 84, 79, 0, 75, 0, 77, 0, 74, 0,
      72, 0, 75, 74, 72, 0, 70, 0, 67, 0, 71, 0, 72, 0, 0, 0,
    ],
    drums: true,
  },
  boss: {
    stepMs: 106, // ~141 BPM urgent Megastructure Titan encounter
    chords: [
      [48, 55, 60, 63, 68], // Cm(b13)
      [49, 56, 61, 65, 68], // DbMaj7 (Phrygian tension)
      [48, 55, 60, 63, 67], // Cm
      [43, 50, 55, 59, 65], // G7b9
    ],
    bass: [
      36, 36, 48, 36, 37, 37, 49, 37,
      36, 36, 48, 36, 31, 31, 43, 35,
    ],
    arp: [
      84, 79, 75, 72, 85, 80, 77, 73,
      84, 79, 75, 72, 83, 79, 74, 71,
    ],
    lead: [
      84, 0, 79, 80, 79, 0, 75, 0, 73, 0, 77, 75, 72, 0, 71, 0,
      84, 0, 87, 0, 85, 0, 80, 0, 79, 0, 75, 74, 72, 0, 0, 0,
    ],
    drums: true,
  },
  victory: {
    stepMs: 135,
    chords: [
      [48, 55, 60, 64, 67, 74], // Cmaj9
      [53, 60, 65, 69, 72, 76], // Fmaj7
      [55, 62, 67, 71, 74, 79], // G6
      [48, 55, 60, 64, 67, 79], // Cmaj7
    ],
    bass: [36, 0, 48, 0, 41, 0, 53, 0, 43, 0, 55, 0, 36, 0, 48, 0],
    arp: [72, 76, 79, 84, 86, 84, 79, 76, 77, 81, 84, 88, 86, 83, 79, 84],
    lead: [76, 0, 79, 0, 84, 0, 86, 0, 88, 0, 86, 84, 79, 0, 84, 0],
    drums: false,
  },
};

const SFX_COOLDOWN_MS = {
  rail: 52,
  chakram: 68,
  beam: 95,
  solar: 72,
  blink: 110,
  parry: 90,
  singularity: 180,
  orbital: 200,
  chrono_on: 140,
  chrono_off: 140,
  graze: 55,
  shard: 42,
  prism: 85,
  shield_hit: 75,
  hit: 95,
  explode: 48,
  boss_explode: 240,
  augment: 140,
  perfect: 140,
  tier_up: 180,
  streak_lost: 220,
  evolve: 220,
  telegraph: 160,
  elite: 180,
  reflect: 85,
  route: 110,
  buy: 90,
};

export class ChronoAudio {
  constructor() {
    this.prefs = loadPrefs();
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.chronoFilter = null;
    this.sfxGain = null;
    this.noiseBuffer = null;
    this.unlocked = false;
    this.track = 'title';
    this.ducked = false;
    this.dilated = false;
    this.intensity = 0.25;
    this.overclockTier = 0;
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
      // Ignore storage failures in private browsing
    }
  }

  createNoiseBuffer(audioCtx) {
    const sr = audioCtx.sampleRate;
    const buf = audioCtx.createBuffer(1, Math.floor(sr * 0.35), sr);
    const data = buf.getChannelData(0);
    let seed = 0x9e3779b9;
    for (let i = 0; i < data.length; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      data[i] = (seed / 0xffffffff) * 2 - 1;
    }
    return buf;
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      // Real-time Chrono-Dilation time-warp low-pass filter on music bus!
      this.chronoFilter = this.ctx.createBiquadFilter();
      this.chronoFilter.type = 'lowpass';
      this.chronoFilter.frequency.value = 18000;
      this.chronoFilter.Q.value = 1.0;

      this.musicGain.connect(this.chronoFilter);
      this.chronoFilter.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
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

  syncGains() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const allow = this.canPlay && !this.prefs.muted && this.unlocked;
    const masterTarget = allow ? 0.85 : 0.0;
    const duckFactor = this.ducked ? 0.34 : 1.0;
    const musicTarget = this.prefs.music * 0.56 * duckFactor;
    const sfxTarget = this.prefs.sfx * 0.72;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.025);

    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setTargetAtTime(musicTarget, now, 0.04);

    this.sfxGain.gain.cancelScheduledValues(now);
    this.sfxGain.gain.setTargetAtTime(sfxTarget, now, 0.02);

    if (this.chronoFilter) {
      const freq = this.dilated ? 560 : this.ducked ? 3200 : 18000;
      const q = this.dilated ? 3.2 : 0.9;
      this.chronoFilter.frequency.cancelScheduledValues(now);
      this.chronoFilter.frequency.setTargetAtTime(freq, now, 0.05);
      this.chronoFilter.Q.setTargetAtTime(q, now, 0.05);
    }
  }

  setMuted(muted) {
    this.prefs.muted = Boolean(muted);
    this.savePrefs();
    this.update(this.canPlay);
  }

  toggleMute() {
    this.setMuted(!this.prefs.muted);
    return this.prefs.muted;
  }

  setMusicVolume(v) {
    this.prefs.music = clamp01(v, 0.52);
    this.savePrefs();
    this.syncGains();
  }

  setSfxVolume(v) {
    this.prefs.sfx = clamp01(v, 0.76);
    this.savePrefs();
    this.syncGains();
  }

  setTrack(name) {
    if (!TRACKS[name] || this.track === name) return;
    this.track = name;
    this.stepIdx = 0;
    if (this.loopTimer) {
      this.stopLoop();
      this.startLoop();
    }
  }

  setDucked(ducked) {
    const next = Boolean(ducked);
    if (this.ducked === next) return;
    this.ducked = next;
    this.syncGains();
  }

  setChronoDilated(dilated) {
    const next = Boolean(dilated);
    if (this.dilated === next) return;
    this.dilated = next;
    this.syncGains();
  }

  setIntensity(level) {
    this.intensity = clamp01(level, 0.25);
  }

  setOverclockTier(tier) {
    this.overclockTier = Math.max(0, Math.min(4, Math.trunc(Number(tier) || 0)));
  }

  update(shouldPlay) {
    this.canPlay = Boolean(shouldPlay);
    this.syncGains();
    const wantLoop = this.canPlay && this.unlocked && !this.prefs.muted && this.prefs.music > 0.005;
    if (wantLoop && !this.loopTimer) {
      if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
      this.startLoop();
    } else if (!wantLoop && this.loopTimer) {
      this.stopLoop();
    }
  }

  startLoop() {
    if (this.loopTimer || !this.ctx) return;
    const tick = () => {
      if (!this.canPlay || this.prefs.muted || !this.unlocked || this.prefs.music <= 0.005) {
        this.stopLoop();
        return;
      }
      const cfg = TRACKS[this.track] || TRACKS.title;
      this.scheduleMusicStep(this.ctx, this.musicGain, this.noiseBuffer, this.ctx.currentTime + 0.015, cfg, this.stepIdx, true);
      this.stepIdx = (this.stepIdx + 1) % 64;
      const dilationStretch = this.dilated ? 1.24 : 1.0;
      this.loopTimer = setTimeout(tick, Math.round(cfg.stepMs * dilationStretch));
    };
    this.loopTimer = setTimeout(tick, 20);
  }

  stopLoop() {
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  trackVoice(node) {
    this.activeVoices++;
    let released = false;
    const done = () => {
      if (released) return;
      released = true;
      this.activeVoices = Math.max(0, this.activeVoices - 1);
      try {
        node.disconnect();
      } catch {
        // Ignore
      }
    };
    node.onended = done;
  }

  scheduleTone(audioCtx, dest, { type = 'sawtooth', freq = 440, freqEnd = null, start, dur = 0.16, gain = 0.12, filterHz = 3600, detune = 0 }, countVoice = false) {
    if (countVoice && this.activeVoices >= MAX_VOICES) return;
    const osc = audioCtx.createOscillator();
    const filt = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(24, freq), start);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, freqEnd), start + dur);
    }
    if (detune) osc.detune.setValueAtTime(detune, start);

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(filterHz, start);

    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(gain, start + Math.min(0.018, dur * 0.25));
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(filt);
    filt.connect(env);
    env.connect(dest);

    if (countVoice) this.trackVoice(osc);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  scheduleNoise(audioCtx, dest, noiseBuf, { start, dur = 0.09, gain = 0.1, filterType = 'bandpass', filterHz = 2400, q = 1.2 }, countVoice = false) {
    if (!noiseBuf || (countVoice && this.activeVoices >= MAX_VOICES)) return;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuf;
    const filt = audioCtx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.setValueAtTime(filterHz, start);
    filt.Q.setValueAtTime(q, start);

    const env = audioCtx.createGain();
    env.gain.setValueAtTime(gain, start);
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(filt);
    filt.connect(env);
    env.connect(dest);

    if (countVoice) this.trackVoice(src);
    src.start(start);
    src.stop(start + dur + 0.015);
  }

  scheduleMusicStep(audioCtx, dest, noiseBuf, t, cfg, step, countVoice = false) {
    const stepSec = cfg.stepMs / 1000;

    // 1. Lush Pad Chords on every 16-step bar boundary
    if (step % 16 === 0) {
      const chord = cfg.chords[Math.floor(step / 16) % cfg.chords.length];
      for (let i = 1; i < Math.min(4, chord.length); i++) {
        this.scheduleTone(
          audioCtx,
          dest,
          {
            type: 'triangle',
            freq: midiToHz(chord[i]),
            start: t,
            dur: stepSec * 15.2,
            gain: 0.055,
            filterHz: 1900,
            detune: i % 2 === 0 ? 7 : -7,
          },
          countVoice
        );
      }
    }

    // 2. Rolling Futuristic Synth Bassline
    const bassMidi = cfg.bass[step % cfg.bass.length];
    if (bassMidi > 0) {
      this.scheduleTone(
        audioCtx,
        dest,
        {
          type: 'sawtooth',
          freq: midiToHz(bassMidi),
          start: t,
          dur: stepSec * 0.88,
          gain: 0.145,
          filterHz: cfg.drums ? 920 : 620,
        },
        countVoice
      );
    }

    // 3. Crystalline Sci-Fi Arpeggiator (adapts to combat combo intensity!)
    const playArp = !cfg.drums || step % 2 === 0 || this.intensity > 0.45;
    if (playArp) {
      const arpMidi = cfg.arp[step % cfg.arp.length];
      if (arpMidi > 0) {
        const arpGain = cfg.drums ? 0.048 + this.intensity * 0.045 : 0.062;
        this.scheduleTone(
          audioCtx,
          dest,
          {
            type: 'sine',
            freq: midiToHz(arpMidi),
            start: t,
            dur: stepSec * 1.15,
            gain: arpGain,
            filterHz: 4800,
          },
          countVoice
        );
        if (cfg.drums && this.overclockTier >= 2 && step % 2 === 0) {
          this.scheduleTone(
            audioCtx,
            dest,
            {
              type: 'triangle',
              freq: midiToHz(arpMidi + 12),
              start: t,
              dur: stepSec * 0.72,
              gain: 0.024 + this.overclockTier * 0.008,
              filterHz: 6200,
            },
            countVoice
          );
        }
      }
    }

    // 4. Soaring Futuristic Lead Melody
    const leadMidi = cfg.lead[step % cfg.lead.length];
    if (leadMidi > 0) {
      this.scheduleTone(
        audioCtx,
        dest,
        {
          type: 'sawtooth',
          freq: midiToHz(leadMidi),
          start: t,
          dur: stepSec * 1.75,
          gain: 0.072,
          filterHz: 2700,
          detune: 5,
        },
        countVoice
      );
    }

    // 5. Electronic Darksynth Percussion (Kick, Snare, Off-beat Hi-Hat)
    if (cfg.drums) {
      if (step % 4 === 0) {
        // Punchy synth kick
        this.scheduleTone(
          audioCtx,
          dest,
          {
            type: 'sine',
            freq: 148,
            freqEnd: 42,
            start: t,
            dur: 0.14,
            gain: 0.21,
            filterHz: 400,
          },
          countVoice
        );
      }
      if (step % 8 === 4) {
        // Gated cyber snare
        this.scheduleNoise(
          audioCtx,
          dest,
          noiseBuf,
          {
            start: t,
            dur: 0.12,
            gain: 0.105,
            filterType: 'bandpass',
            filterHz: 1850,
            q: 0.9,
          },
          countVoice
        );
      } else if (step % 2 === 1) {
        // Crisp off-beat metallic hat
        this.scheduleNoise(
          audioCtx,
          dest,
          noiseBuf,
          {
            start: t,
            dur: 0.045,
            gain: 0.045,
            filterType: 'highpass',
            filterHz: 6500,
            q: 0.7,
          },
          countVoice
        );
      }
    }
  }

  playSfx(kind, pitchScale = 1) {
    if (!this.canPlay || this.prefs.muted || !this.unlocked || this.prefs.sfx <= 0.005) return false;
    if (!this.ensureContext()) return false;
    const nowMs = performance.now();
    const minGap = SFX_COOLDOWN_MS[kind] || 55;
    const prev = this.lastSfxTime.get(kind) || -9999;
    if (nowMs - prev < minGap) return false;
    this.lastSfxTime.set(kind, nowMs);

    const t = this.ctx.currentTime + 0.004;
    const p = Math.max(0.6, Math.min(1.8, Number(pitchScale) || 1));
    const dest = this.sfxGain;

    switch (kind) {
      case 'pursuit':
        for (const hz of [68, 71, 136]) {
          this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: hz * 2, freqEnd: hz * 0.7, start: t, dur: 1.32, gain: 0.095, filterHz: 550 }, true);
        }
        break;
      case 'rift_open':
      case 'reverse':
        for (let i = 0; i < 4; i++) {
          const freq = 164 * p * (1 + i * 0.5);
          this.scheduleTone(this.ctx, dest, { type: 'sine', freq, freqEnd: freq * (kind === 'reverse' ? 0.33 : 2.5), start: t + i * 0.075, dur: 0.54, gain: 0.10, filterHz: 2600 }, true);
        }
        break;
      case 'starburst':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 175 * p, freqEnd: 31, start: t, dur: 0.97, gain: 0.33, filterHz: 600 }, true);
        this.scheduleNoise(this.ctx, dest, this.noiseBuffer, { start: t, dur: 0.78, gain: 0.25, filterType: 'lowpass', filterHz: 1800 }, true);
        break;
      case 'pulse':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 800, freqEnd: 290, start: t, dur: 0.12, gain: 0.085, filterHz: 1600 }, true);
        break;
      case 'rail':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 1180 * p, freqEnd: 290 * p, start: t, dur: 0.085, gain: 0.13, filterHz: 5200 }, true);
        this.scheduleNoise(this.ctx, dest, this.noiseBuffer, { start: t, dur: 0.04, gain: 0.06, filterType: 'highpass', filterHz: 4200 }, true);
        break;
      case 'chakram':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 680 * p, freqEnd: 1240 * p, start: t, dur: 0.11, gain: 0.13, filterHz: 4500 }, true);
        break;
      case 'beam':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 520 * p, freqEnd: 780 * p, start: t, dur: 0.09, gain: 0.09, filterHz: 3200 }, true);
        break;
      case 'solar':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 440 * p, freqEnd: 140, start: t, dur: 0.13, gain: 0.15, filterHz: 2600 }, true);
        break;
      case 'blink':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 320, freqEnd: 1560, start: t, dur: 0.15, gain: 0.16, filterHz: 6000 }, true);
        this.scheduleNoise(this.ctx, dest, this.noiseBuffer, { start: t, dur: 0.11, gain: 0.09, filterType: 'bandpass', filterHz: 3400, q: 2.0 }, true);
        break;
      case 'parry':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 880 * p, freqEnd: 1760 * p, start: t, dur: 0.22, gain: 0.2, filterHz: 7000 }, true);
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 1320 * p, freqEnd: 2640 * p, start: t + 0.02, dur: 0.18, gain: 0.14, filterHz: 8000 }, true);
        break;
      case 'singularity':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 240, freqEnd: 46, start: t, dur: 0.38, gain: 0.22, filterHz: 750 }, true);
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 620, freqEnd: 110, start: t, dur: 0.34, gain: 0.14, filterHz: 1800 }, true);
        break;
      case 'orbital':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 180, freqEnd: 880, start: t, dur: 0.32, gain: 0.2, filterHz: 4200 }, true);
        this.scheduleNoise(this.ctx, dest, this.noiseBuffer, { start: t, dur: 0.28, gain: 0.14, filterType: 'bandpass', filterHz: 1900, q: 1.4 }, true);
        break;
      case 'chrono_on':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 740, freqEnd: 120, start: t, dur: 0.26, gain: 0.18, filterHz: 2400 }, true);
        break;
      case 'chrono_off':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 140, freqEnd: 820, start: t, dur: 0.2, gain: 0.16, filterHz: 3800 }, true);
        break;
      case 'graze':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 1480 * p, freqEnd: 2120 * p, start: t, dur: 0.055, gain: 0.09, filterHz: 7000 }, true);
        break;
      case 'shard':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 784 * p, freqEnd: 1175 * p, start: t, dur: 0.11, gain: 0.12, filterHz: 6000 }, true);
        break;
      case 'prism':
        for (const [idx, semi] of [0, 4, 7, 12].entries()) {
          this.scheduleTone(
            this.ctx,
            dest,
            {
              type: 'sine',
              freq: midiToHz(72 + semi) * p,
              start: t + idx * 0.018,
              dur: 0.16,
              gain: 0.09,
              filterHz: 6500,
            },
            true
          );
        }
        break;
      case 'shield_hit':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 420, freqEnd: 190, start: t, dur: 0.14, gain: 0.18, filterHz: 2200 }, true);
        break;
      case 'hit':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 190, freqEnd: 58, start: t, dur: 0.2, gain: 0.22, filterHz: 950 }, true);
        this.scheduleNoise(this.ctx, dest, this.noiseBuffer, { start: t, dur: 0.14, gain: 0.15, filterType: 'lowpass', filterHz: 1200 }, true);
        break;
      case 'explode':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 155 * p, freqEnd: 40, start: t, dur: 0.19, gain: 0.2, filterHz: 600 }, true);
        this.scheduleNoise(this.ctx, dest, this.noiseBuffer, { start: t, dur: 0.16, gain: 0.13, filterType: 'bandpass', filterHz: 1100, q: 0.8 }, true);
        break;
      case 'boss_explode':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 140, freqEnd: 32, start: t, dur: 0.55, gain: 0.26, filterHz: 680 }, true);
        this.scheduleNoise(this.ctx, dest, this.noiseBuffer, { start: t, dur: 0.34, gain: 0.2, filterType: 'lowpass', filterHz: 1500 }, true);
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 523.25, freqEnd: 1046.5, start: t + 0.08, dur: 0.38, gain: 0.15, filterHz: 4800 }, true);
        break;
      case 'augment':
        for (const [idx, midi] of [60, 67, 72, 79].entries()) {
          this.scheduleTone(
            this.ctx,
            dest,
            {
              type: 'triangle',
              freq: midiToHz(midi),
              start: t + idx * 0.04,
              dur: 0.24,
              gain: 0.12,
              filterHz: 5000,
            },
            true
          );
        }
        break;
      case 'evolve':
        for (const [idx, midi] of [60, 64, 67, 72, 76, 84].entries()) {
          this.scheduleTone(
            this.ctx,
            dest,
            {
              type: 'sawtooth',
              freq: midiToHz(midi),
              start: t + idx * 0.036,
              dur: 0.3,
              gain: 0.12,
              filterHz: 6400,
            },
            true
          );
        }
        break;
      case 'perfect':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 1046.5, freqEnd: 2093, start: t, dur: 0.24, gain: 0.2, filterHz: 8000 }, true);
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 1568, freqEnd: 3136, start: t + 0.03, dur: 0.22, gain: 0.14, filterHz: 9000 }, true);
        break;
      case 'tier_up':
        for (const [idx, semi] of [0, 7, 12].entries()) {
          this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: midiToHz(67 + semi) * p, start: t + idx * 0.04, dur: 0.22, gain: 0.14, filterHz: 6500 }, true);
        }
        break;
      case 'streak_lost':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 392, freqEnd: 174, start: t, dur: 0.26, gain: 0.16, filterHz: 1800 }, true);
        break;
      case 'telegraph':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 640, freqEnd: 980, start: t, dur: 0.14, gain: 0.13, filterHz: 4200 }, true);
        break;
      case 'elite':
        this.scheduleTone(this.ctx, dest, { type: 'sawtooth', freq: 260, freqEnd: 520, start: t, dur: 0.18, gain: 0.14, filterHz: 3200 }, true);
        break;
      case 'reflect':
        this.scheduleTone(this.ctx, dest, { type: 'sine', freq: 1720, freqEnd: 920, start: t, dur: 0.09, gain: 0.11, filterHz: 7500 }, true);
        break;
      case 'route':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 523.25, freqEnd: 783.99, start: t, dur: 0.14, gain: 0.13, filterHz: 5200 }, true);
        break;
      case 'buy':
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 659.25, start: t, dur: 0.1, gain: 0.13, filterHz: 5800 }, true);
        this.scheduleTone(this.ctx, dest, { type: 'triangle', freq: 987.77, start: t + 0.055, dur: 0.16, gain: 0.14, filterHz: 6500 }, true);
        break;
      default:
        return false;
    }
    return true;
  }

  async renderDiagnosticSample(durationSec = 2.0) {
    const OfflineCtx = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
    if (!OfflineCtx) return null;
    const sr = 44100;
    const totalFrames = Math.floor(sr * durationSec);
    const off = new OfflineCtx(2, totalFrames, sr);
    const bus = off.createGain();
    bus.gain.value = 0.55;
    bus.connect(off.destination);

    const noise = this.createNoiseBuffer(off);
    const cfg = TRACKS[this.track] || TRACKS.combat;
    const stepSec = cfg.stepMs / 1000;
    const steps = Math.floor(durationSec / stepSec);
    for (let s = 0; s < steps; s++) {
      this.scheduleMusicStep(off, bus, noise, s * stepSec + 0.01, cfg, s, false);
    }
    // Include one representative plasma rail & prism shimmer cue in diagnostic check
    this.scheduleTone(off, bus, { type: 'sawtooth', freq: 1120, freqEnd: 310, start: 0.35, dur: 0.09, gain: 0.14, filterHz: 4800 }, false);
    this.scheduleTone(off, bus, { type: 'triangle', freq: 880, freqEnd: 1760, start: 0.95, dur: 0.18, gain: 0.16, filterHz: 6000 }, false);

    const rendered = await off.startRendering();
    const ch0 = rendered.getChannelData(0);
    let sumSq = 0;
    let peak = 0;
    for (let i = 0; i < ch0.length; i++) {
      const a = Math.abs(ch0[i]);
      if (a > peak) peak = a;
      sumSq += ch0[i] * ch0[i];
    }
    const rms = Math.sqrt(sumSq / ch0.length);
    return {
      track: this.track,
      durationSec,
      rms: Number(rms.toFixed(5)),
      peak: Number(peak.toFixed(5)),
    };
  }
}
