// Adaptive 4-region procedural Web Audio soundtrack & foley effects for The Channel Cipher.
// Uses a clean 3-gain-bus layout (master=0, music=1, effects=2), gesture-only unlock,
// saved device preferences (retained across resets), and clean blur/hidden/overlay silence.

const STORAGE_KEY = 'channel-cipher:mix:v1';

export const prefs = { mute: false, music: 50, effects: 72 };
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (saved && typeof saved === 'object') {
    if (saved.mute === true) prefs.mute = true;
    for (const k of ['music', 'effects']) {
      if (Number.isInteger(saved[k]) && saved[k] >= 0 && saved[k] <= 100) prefs[k] = saved[k];
    }
  }
} catch {}

// Four distinct original regional themes:
// - paris: Warm Parisian musette 3/4 waltz (D minor / F major gentle sway)
// - channel: Crisp driving Eurostar high-speed pulse (E minor / G major propulsion)
// - london: Baroque-Sherlock chamber promenade in 4/4 (C minor / Eb major)
// - oxford: Luminous dreaming-spires chimes & cello harmony (D major / B minor)
const THEMES = {
  paris: {
    tempo: 0.34,
    meter: 6,
    chords: [
      [50, 57, 62, 65], [48, 55, 60, 64], [46, 53, 58, 62], [45, 52, 57, 61],
      [50, 57, 62, 65], [53, 57, 60, 65], [55, 58, 62, 67], [45, 55, 57, 61],
    ],
    melody: [74, 72, 70, 69, 65, 69, 72, 70, 69, 67, 65, 64, 65, 69, 74, 76],
    wave: 'triangle',
  },
  channel: {
    tempo: 0.22,
    meter: 8,
    chords: [
      [52, 59, 64, 67], [55, 59, 62, 67], [48, 55, 60, 64], [50, 57, 62, 66],
      [52, 59, 64, 67], [57, 60, 64, 69], [55, 59, 62, 67], [54, 59, 63, 66],
    ],
    melody: [76, 79, 78, 74, 76, 71, 74, 72, 76, 79, 81, 78, 79, 76, 74, 71],
    wave: 'sine',
  },
  london: {
    tempo: 0.29,
    meter: 8,
    chords: [
      [48, 55, 60, 63], [46, 53, 58, 62], [44, 51, 56, 60], [43, 50, 55, 59],
      [48, 55, 60, 63], [51, 55, 58, 63], [53, 56, 60, 65], [43, 53, 55, 59],
    ],
    melody: [72, 74, 75, 74, 72, 70, 68, 67, 72, 75, 77, 75, 74, 72, 71, 72],
    wave: 'triangle',
  },
  oxford: {
    tempo: 0.36,
    meter: 6,
    chords: [
      [50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61],
      [50, 57, 62, 66], [54, 57, 61, 66], [55, 59, 62, 67], [45, 55, 57, 61],
    ],
    melody: [74, 78, 81, 78, 76, 74, 71, 74, 76, 78, 74, 73, 74, 78, 81, 86],
    wave: 'sine',
  },
};

let ctx = null;
let master = null;
let music = null;
let effects = null;
let timer = null;
let pursuit = false;
export function setPursuit(active) {
  pursuit = active;
}
let step = 0;
let nextTime = 0;
let region = 'paris';
let stopped = true;
let overlayOpen = false;
let ducked = false;
let blurred = false;
let suspendTimer = null;
const voices = new Set();

function midiToHz(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function playTone(bus, midi, offset, duration, level, type = 'sine', attack = 0.014) {
  if (!ctx || !bus || stopped || voices.size >= 30) return;
  const now = ctx.currentTime + offset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  voices.add(osc);
  osc.type = type;
  osc.frequency.setValueAtTime(midiToHz(midi), now);
  gain.gain.setValueAtTime(0.00001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, level), now + attack);
  gain.gain.exponentialRampToValueAtTime(0.00001, now + duration);
  osc.connect(gain).connect(bus);
  osc.onended = () => {
    voices.delete(osc);
    osc.disconnect();
    gain.disconnect();
  };
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function schedule() {
  if (!ctx || stopped || prefs.music <= 0) return;
  if (nextTime < ctx.currentTime) nextTime = ctx.currentTime;
  const theme = THEMES[region] || THEMES.paris;
  while (nextTime < ctx.currentTime + 0.2) {
    const bar = Math.floor(step / theme.meter) % theme.chords.length;
    const pulse = step % theme.meter;
    const chord = theme.chords[bar];
    const offset = Math.max(0.01, nextTime - ctx.currentTime + 0.015);

    if (pulse === 0) {
      // Warm acoustic bass + lyrical melody note
      playTone(music, chord[0] - 12, offset, theme.tempo * theme.meter * 0.9, 0.13, 'sine', 0.03);
      playTone(music, chord[1], offset, theme.tempo * 2.6, 0.065, theme.wave, 0.04);
      const melNote = theme.melody[(bar * 2) % theme.melody.length];
      playTone(music, melNote, offset + 0.02, theme.tempo * 2.2, 0.095, 'sine', 0.018);
      if (region === 'oxford') {
        // Subtle cathedral bell overtone
        playTone(music, melNote + 12, offset + 0.02, 1.4, 0.028, 'sine', 0.008);
      }
    } else if (pulse === 2 || pulse === 4) {
      // Waltz / chamber accompaniment chords
      const note = chord[pulse === 2 ? 2 : 3];
      playTone(music, note, offset, theme.tempo * 1.4, 0.055, theme.wave, 0.012);
      if (region === 'paris') {
        playTone(music, chord[1], offset + 0.01, theme.tempo * 1.1, 0.04, 'triangle', 0.015);
      }
    } else if (region === 'channel' && pulse % 2 === 1) {
      // Soft Eurostar high-speed rail pulse
      playTone(music, chord[0], offset, 0.11, 0.038, 'triangle', 0.005);
    } else if (pulse === theme.meter - 1 && bar % 2 === 1) {
      const pickup = theme.melody[(bar * 2 + 1) % theme.melody.length];
      playTone(music, pickup, offset, theme.tempo * 1.2, 0.06, 'sine', 0.015);
    }

    if (pursuit) {
      // Bring the existing regional theme forward with a syncopated low pulse.
      playTone(music, chord[pulse % 2] - 12, offset, .18, .15, 'triangle', .004);
      if (pulse % 2) playTone(music, chord[0] - 5, offset + .075, .08, .08, 'triangle', .004);
    }
    nextTime += theme.tempo * (pursuit ? .72 : 1);
    step = (step + 1) % (theme.meter * theme.chords.length);
  }
}

export function setRegion(nextRegion) {
  if (!THEMES[nextRegion] || region === nextRegion) return;
  region = nextRegion;
  step = 0;
}

export function setBlurred(isBlurred) {
  blurred = !!isBlurred;
  updateMix();
}

export function updateMix(blocked = overlayOpen, quiet = ducked) {
  overlayOpen = blocked;
  ducked = quiet;
  if (!ctx || !master || !music || !effects) return;
  const hidden = typeof document !== 'undefined' && (document.hidden || !document.hasFocus());
  const shouldStop = overlayOpen || hidden || blurred || prefs.mute;
  const now = ctx.currentTime;

  master.gain.setTargetAtTime(prefs.mute ? 0 : 0.9, now, 0.012);
  music.gain.setTargetAtTime((ducked ? 0.28 : 0.85) * (prefs.music / 100), now, 0.035);
  effects.gain.setTargetAtTime(prefs.effects / 100, now, 0.015);

  if (shouldStop === stopped) return;
  stopped = shouldStop;
  clearTimeout(suspendTimer);
  if (stopped) {
    clearInterval(timer);
    timer = null;
    if (prefs.mute && !overlayOpen && !hidden && !blurred) {
      // Short fade-out prevents click pops and drains audio buffer before suspending
      suspendTimer = setTimeout(() => {
        if (stopped) void ctx?.suspend().catch(() => {});
      }, 280);
    } else {
      void ctx.suspend().catch(() => {});
    }
  } else {
    void ctx.resume().catch(() => {});
    nextTime = ctx.currentTime + 0.03;
    schedule();
    timer = setInterval(schedule, 110);
  }
}

export function unlock() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      // Exact 3-bus order for clean routing & metering: master (0), music (1), effects (2)
      master = ctx.createGain();
      music = ctx.createGain();
      effects = ctx.createGain();
      music.connect(master);
      effects.connect(master);
      master.connect(ctx.destination);
    }
    updateMix();
    if (!stopped && ctx.state === 'suspended') void ctx.resume().catch(() => {});
  } catch {
    // Unavailable audio never blocks gameplay
  }
}

export function setPref(key, value) {
  if (key === 'mute') prefs.mute = !!value;
  else if (key === 'music' || key === 'effects') {
    prefs[key] = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {}
  updateMix();
}

const FOLEY = {
  click: [[72, 0, 0.09, 0.11, 'sine']],
  spot: [[69, 0, 0.16, 0.13, 'sine'], [76, 0.06, 0.28, 0.14, 'triangle']],
  stamp: [[45, 0, 0.12, 0.22, 'triangle'], [57, 0.04, 0.18, 0.16, 'sine'], [69, 0.1, 0.34, 0.14, 'sine']],
  trivia_ok: [[64, 0, 0.15, 0.14, 'sine'], [68, 0.08, 0.18, 0.14, 'sine'], [71, 0.16, 0.35, 0.16, 'triangle']],
  trivia_miss: [[52, 0, 0.18, 0.15, 'triangle'], [49, 0.12, 0.26, 0.13, 'triangle']],
  puzzle_tick: [[74, 0, 0.08, 0.11, 'triangle']],
  puzzle_solve: [
    [62, 0, 0.22, 0.14, 'sine'], [66, 0.09, 0.22, 0.14, 'sine'],
    [69, 0.18, 0.24, 0.15, 'sine'], [74, 0.27, 0.55, 0.18, 'triangle'],
  ],
  metro: [[67, 0, 0.14, 0.14, 'sine'], [72, 0.11, 0.28, 0.15, 'sine']],
  tube: [[64, 0, 0.12, 0.13, 'triangle'], [69, 0.1, 0.24, 0.14, 'sine']],
  eurostar: [[62, 0, 0.14, 0.14, 'sine'], [69, 0.1, 0.16, 0.14, 'sine'], [74, 0.22, 0.35, 0.16, 'triangle']],
  boat: [[48, 0, 0.38, 0.18, 'triangle'], [55, 0.04, 0.34, 0.12, 'sine']],
  walk: [[55, 0, 0.06, 0.1, 'triangle'], [57, 0.09, 0.06, 0.09, 'triangle']],
  fireworks: [[84, 0, 0.18, 0.13, 'sine'], [79, 0.08, 0.25, 0.13, 'triangle'], [88, 0.18, 0.3, 0.12, 'sine']],
  victory: [
    [62, 0, 0.25, 0.15, 'sine'], [66, 0.1, 0.25, 0.15, 'sine'],
    [69, 0.2, 0.28, 0.16, 'sine'], [74, 0.32, 0.35, 0.17, 'triangle'],
    [78, 0.44, 0.45, 0.16, 'sine'], [81, 0.56, 0.7, 0.18, 'triangle'],
  ],
};

let lastCueAt = 0;
export function sfx(name) {
  if (name === 'clatter') return impact(name);
  if (!ctx || stopped || prefs.mute || prefs.effects <= 0) return;
  const now = performance.now();
  if (name === 'puzzle_tick' && now - lastCueAt < 45) return;
  lastCueAt = now;
  const notes = FOLEY[name] || FOLEY.click;
  for (const [midi, off, dur, lvl, wave] of notes) {
    playTone(effects, midi, off, dur, lvl, wave, 0.008);
  }
}

// Each playable abbey bell has an inharmonic partial and a short brass attack.
export function bell(i) {
  const note = [55, 60, 64, 69][i];
  playTone(effects, note, 0, 1.85, 0.31, 'sine', 0.004);
  playTone(effects, note + 12.2, 0, 1.35, 0.14, 'sine', 0.008);
  playTone(effects, note + 19.7, 0, 0.36, 0.072, 'triangle', 0.003);
}

// Short, filtered noise transients share the effects bus and its gesture/mute controls.
export function impact(name) {
  if (!ctx || stopped || prefs.mute || prefs.effects <= 0) return;
  const sweep = name === 'rush',
    sharp = name === 'glass' || name === 'clatter';
  const seconds = sweep ? 0.43 : sharp ? 0.32 : 0.19;
  const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    const t = i / samples.length;
    samples[i] = (Math.random() * 2 - 1) * (sweep ? Math.sin(t * Math.PI) ** 2 : (1 - t) ** 3);
  }
  const source = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain();
  source.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(sweep ? 1800 : sharp ? 6600 : 440, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(sharp ? 2400 : 85, ctx.currentTime + seconds);
  gain.gain.value = sharp ? 0.39 : 0.64;
  source.connect(filter).connect(gain).connect(effects);
  source.start();
  if (sharp)
    for (let i = 0; i < 6; i++)
      playTone(effects, 81 + Math.random() * 22, i * 0.029, 0.14, 0.042, 'sine', 0.002);
  else playTone(effects, 38, 0, 0.19, 0.22, 'sine', 0.003);
}
