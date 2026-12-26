const MIX_KEY = 'starbore:mix:v1';
export const mix = { muted: false, music: 58, effects: 72 };
try {
  const saved = JSON.parse(localStorage.getItem(MIX_KEY));
  if (saved && typeof saved === 'object') {
    mix.muted = saved.muted === true;
    for (const k of ['music', 'effects']) {
      if (Number.isInteger(saved[k]) && saved[k] >= 0 && saved[k] <= 100) mix[k] = saved[k];
    }
  }
} catch {}

let ctx, master, musicBus, effectsBus;
let running = false;
let scene = 'space'; // 'space' | 'dig' | 'station'
let ducked = false;
let timer = 0;
let beat = 0;
let nextTime = 0;
const lastCue = {};

const midiHz = (n) => 440 * 2 ** ((n - 69) / 12);

function applyLevels() {
  if (!ctx || ctx.state === 'closed') return;
  const now = ctx.currentTime;
  musicBus.gain.setTargetAtTime((mix.music / 100) * (ducked ? 0.32 : 0.95), now, 0.03);
  effectsBus.gain.setTargetAtTime(mix.effects / 100, now, 0.02);
  master.gain.setTargetAtTime(running && !mix.muted ? 0.78 : 0, now, 0.025);
}

export function preference(name, value) {
  mix[name] = value;
  try {
    localStorage.setItem(MIX_KEY, JSON.stringify(mix));
  } catch {}
  applyLevels();
}

export function unlock() {
  try {
    const Ctor = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Ctor) return;
    if (!ctx) {
      ctx = new Ctor();
      // Keep exact 3-bus creation order: master(0), music(1), effects(2)
      master = ctx.createGain();
      musicBus = ctx.createGain();
      effectsBus = ctx.createGain();
      musicBus.connect(master);
      effectsBus.connect(master);
      master.connect(ctx.destination);
      master.gain.value = 0;
      musicBus.gain.value = 0;
      effectsBus.gain.value = 0;
      applyLevels();
    }
    if (running && ctx.state !== 'running') {
      void ctx.resume().catch(() => {});
    }
    if (running && !timer) {
      nextTime = ctx.currentTime + 0.03;
      timer = setInterval(tickMusic, 70);
      tickMusic();
    }
  } catch {}
}

export function soundState(active, nextScene = scene, isMenu = false) {
  scene = nextScene;
  ducked = isMenu;
  const changed = running !== active;
  running = active;
  applyLevels();
  if (!ctx || !changed) return;
  if (active) {
    unlock();
  } else {
    clearInterval(timer);
    timer = 0;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.value = 0;
    void ctx.suspend().catch(() => {});
  }
}

function voice(bus, hz, duration, volume, type = 'sine', offset = 0, endHz = hz, attack = 0.015) {
  if (!ctx || !bus || !running || mix.muted || ctx.state === 'closed') return;
  const start = ctx.currentTime + offset;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(24, hz), start);
  if (endHz !== hz) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(24, endHz), start + duration);
  }
  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), start + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(env);
  env.connect(bus);
  osc.onended = () => {
    osc.disconnect();
    env.disconnect();
  };
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

// Adaptive original 3-theme soundtrack progressions
const SPACE_CHORDS = [
  [50, 57, 62, 66, 69], // Dmaj9
  [45, 52, 57, 61, 64], // A
  [47, 54, 59, 62, 66], // Bm7
  [43, 50, 55, 59, 62], // Gmaj7
  [50, 57, 62, 66, 71], // D6/9
  [42, 49, 54, 57, 61], // F#m7
  [43, 50, 55, 61, 64], // Gmaj13
  [45, 52, 57, 62, 64], // Asus4
];
const SPACE_MELODY = [
  74, 0, 78, 81, 0, 76, 74, 71,
  73, 0, 76, 78, 0, 74, 71, 69,
  74, 76, 78, 83, 81, 78, 76, 0,
  71, 74, 78, 76, 74, 73, 74, 0,
];

const DIG_CHORDS = [
  [45, 52, 57, 60, 64], // Am7
  [41, 48, 53, 57, 60], // Fmaj7
  [48, 55, 60, 64, 67], // C
  [43, 50, 55, 59, 62], // G
  [45, 52, 57, 60, 67], // Am7
  [38, 45, 50, 53, 57], // Dm7
  [41, 48, 53, 57, 62], // F6
  [40, 47, 52, 56, 59], // E7
];
const DIG_GROOVE = [
  69, 72, 76, 72, 69, 74, 72, 67,
  65, 69, 72, 76, 74, 72, 69, 0,
  72, 76, 79, 76, 74, 72, 69, 71,
  67, 71, 74, 79, 76, 74, 72, 69,
];

function tickMusic() {
  if (!running || !ctx || ctx.state !== 'running') return;
  if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.02;

  while (nextTime < ctx.currentTime + 0.16) {
    const step = beat % 8;
    const bar = Math.floor(beat / 8);
    const offset = Math.max(0, nextTime - ctx.currentTime);

    if (scene === 'dig') {
      const chord = DIG_CHORDS[bar % DIG_CHORDS.length];
      // Warm rhythmic marimba / kalimba subterranean pulse
      const arp = chord[[0, 2, 1, 3, 2, 4, 3, 1][step]];
      voice(musicBus, midiHz(arp), 0.42, 0.105, 'triangle', offset, midiHz(arp), 0.008);
      if (step === 0 || step === 3 || step === 6) {
        voice(musicBus, midiHz(chord[0] - 12), 0.65, 0.125, 'sine', offset, midiHz(chord[0] - 12), 0.012);
      }
      if (step % 2 === 0 && bar % 12 < 9) {
        const lead = DIG_GROOVE[(beat / 2) % DIG_GROOVE.length];
        if (lead) {
          voice(musicBus, midiHz(lead), 0.48, 0.072, 'sine', offset, midiHz(lead), 0.01);
          voice(musicBus, midiHz(lead + 12), 0.22, 0.024, 'sine', offset + 0.01, midiHz(lead + 12), 0.01);
        }
      }
      nextTime += 0.24;
    } else if (scene === 'station') {
      const chord = SPACE_CHORDS[bar % SPACE_CHORDS.length];
      // Cozy warm workshop/market electric-piano shimmer
      if (step === 0 || step === 4) {
        for (let i = 0; i < 3; i++) {
          voice(musicBus, midiHz(chord[i + 1]), 1.15, 0.055, 'sine', offset + i * 0.02, midiHz(chord[i + 1]), 0.025);
        }
        voice(musicBus, midiHz(chord[0] - 12), 1.3, 0.11, 'triangle', offset, midiHz(chord[0] - 12), 0.02);
      }
      if (step === 2 || step === 6) {
        voice(musicBus, midiHz(chord[4]), 0.55, 0.05, 'triangle', offset, midiHz(chord[4]), 0.012);
      }
      nextTime += 0.30;
    } else {
      // Space Flight: luminous cosmic pads + starlight bell melody
      const chord = SPACE_CHORDS[bar % SPACE_CHORDS.length];
      const padNote = chord[[0, 1, 2, 4, 1, 3, 2, 4][step]];
      voice(musicBus, midiHz(padNote), 1.35, 0.095, 'triangle', offset, midiHz(padNote), 0.06);
      if (step === 0 || step === 4) {
        voice(musicBus, midiHz(chord[0] - 12), 1.9, 0.125, 'sine', offset, midiHz(chord[0] - 12), 0.08);
      }
      if (step % 2 === 0 && bar % 16 < 12) {
        const lead = SPACE_MELODY[(beat / 2) % SPACE_MELODY.length];
        if (lead) {
          voice(musicBus, midiHz(lead), 0.95, 0.075, 'sine', offset, midiHz(lead) * 1.002, 0.04);
          voice(musicBus, midiHz(lead + 12), 0.36, 0.025, 'sine', offset + 0.012, midiHz(lead + 12), 0.015);
        }
      }
      nextTime += 0.32;
    }
    beat++;
  }
}

export function cue(kind, level = 1) {
  if (!running || !ctx || mix.muted || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const minGap = kind === 'drill' ? 0.085 : kind === 'pickup' ? 0.06 : 0.11;
  if (now - (lastCue[kind] || 0) < minGap) return;
  lastCue[kind] = now;

  const play = (hz, dur = 0.2, vol = 0.14, type = 'triangle', at = 0, end = hz) =>
    voice(effectsBus, hz, dur, vol, type, at, end, 0.005);

  switch (kind) {
    case 'drill':
      play(125 + level * 26 + (Math.random() * 20), 0.08, 0.09, 'sawtooth', 0, 72);
      break;
    case 'breakRock':
      play(145 - level * 10, 0.18, 0.16, 'triangle', 0, 48);
      play(92, 0.14, 0.12, 'sine', 0.02, 42);
      break;
    case 'breakOre':
      play(180, 0.16, 0.15, 'triangle', 0, 68);
      play(540 + level * 95, 0.24, 0.12, 'sine', 0.03, 780 + level * 110);
      break;
    case 'pickup': {
      const note = 72 + Math.min(12, level * 2);
      play(midiHz(note), 0.22, 0.14, 'sine', 0, midiHz(note + 4));
      play(midiHz(note + 7), 0.24, 0.09, 'triangle', 0.05);
      break;
    }
    case 'deposit':
      [69, 73, 76, 81].forEach((n, i) => play(midiHz(n), 0.26, 0.12, 'triangle', i * 0.055));
      break;
    case 'clang':
      play(620, 0.14, 0.13, 'square', 0, 290);
      play(940, 0.11, 0.08, 'triangle', 0.02, 460);
      break;
    case 'land':
      play(165, 0.42, 0.2, 'triangle', 0, 44);
      play(320, 0.26, 0.1, 'sine', 0.12, 180);
      break;
    case 'launch':
      play(95, 0.55, 0.2, 'sawtooth', 0, 240);
      play(180, 0.6, 0.14, 'triangle', 0.08, 420);
      break;
    case 'dock':
      [62, 69, 74].forEach((n, i) => play(midiHz(n), 0.35, 0.12, 'sine', i * 0.08));
      break;
    case 'sell':
      [64, 68, 71, 76].forEach((n, i) => play(midiHz(n), 0.36, 0.14, 'triangle', i * 0.06));
      break;
    case 'contract':
      [62, 66, 69, 74, 78, 81].forEach((n, i) => play(midiHz(n), 0.45, 0.14, 'triangle', i * 0.075));
      break;
    case 'upgrade':
      play(260, 0.18, 0.14, 'triangle', 0, 390);
      [69, 74, 81].forEach((n, i) => play(midiHz(n), 0.4, 0.14, 'sine', 0.09 + i * 0.07));
      break;
    case 'refuel':
      play(220, 0.32, 0.12, 'sine', 0, 440);
      play(587, 0.24, 0.1, 'triangle', 0.2);
      break;
    case 'scan':
      play(880, 0.65, 0.16, 'sine', 0, 1320);
      play(660, 0.72, 0.1, 'triangle', 0.14, 990);
      break;
    case 'chargePlace':
      play(780, 0.1, 0.12, 'square', 0);
      play(920, 0.1, 0.12, 'square', 0.22);
      break;
    case 'blast':
      play(130, 0.65, 0.26, 'sawtooth', 0, 28);
      play(78, 0.55, 0.24, 'triangle', 0.04, 24);
      break;
    case 'vault':
      [57, 64, 69, 73, 76, 81].forEach((n, i) => play(midiHz(n), 0.62, 0.15, 'triangle', i * 0.085));
      break;
    case 'artifact':
      [62, 66, 69, 74, 78, 81, 86].forEach((n, i) => play(midiHz(n), 0.72, 0.15, 'sine', i * 0.09));
      break;
    case 'discover':
      [69, 73, 78].forEach((n, i) => play(midiHz(n), 0.38, 0.12, 'sine', i * 0.08));
      break;
    case 'hazard':
      play(210, 0.24, 0.15, 'sawtooth', 0, 140);
      break;
    case 'tow':
    case 'teleport':
      play(300, 0.42, 0.14, 'sine', 0, 740);
      break;
    case 'comet':
      [74, 78, 81, 86, 90].forEach((n, i) => play(midiHz(n), 0.42, 0.12, 'sine', i * 0.055));
      break;
    case 'wormhole':
      play(160, 0.72, 0.18, 'sine', 0, 520);
      [57, 64, 69, 76].forEach((n, i) => play(midiHz(n), 0.65, 0.11, 'triangle', 0.06 + i * 0.07));
      break;
    case 'secret':
      [69, 73, 76, 81, 85].forEach((n, i) => play(midiHz(n), 0.56, 0.14, 'triangle', i * 0.07));
      break;
    case 'fever': {
      const baseNote = 71 + Math.min(10, level * 2);
      play(midiHz(baseNote), 0.24, 0.13, 'triangle', 0, midiHz(baseNote + 2));
      play(midiHz(baseNote + 7), 0.28, 0.10, 'sine', 0.045);
      break;
    }
    case 'plasma':
      play(540, 0.14, 0.15, 'sawtooth', 0, 880);
      play(720, 0.16, 0.14, 'square', 0.18, 1180);
      break;
    case 'overdrive':
      [60, 67, 72, 79, 84].forEach((n, i) => play(midiHz(n), 0.52, 0.15, 'sawtooth', i * 0.055));
      break;
    default:
      play(520, 0.11, 0.09, 'triangle', 0, 620);
      break;
  }
}
