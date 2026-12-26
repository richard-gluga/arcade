// A minor-key synth score locked to an industrial 16-step pulse.
// All sources share the gesture-gated, suspendable audio context.
const key = 'emberline:mix:v1';
export const mix = { muted: false, music: 52, effects: 67 };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (typeof saved?.muted === 'boolean') mix.muted = saved.muted;
  for (const k of ['music', 'effects'])
    if (Number.isInteger(saved?.[k])) mix[k] = Math.max(0, Math.min(100, saved[k]));
} catch {}
let ctx,
  fx,
  music,
  timer,
  beat = 0,
  next = 0,
  enabled = false,
  active = false,
  zone = 0,
  pace = 1,
  encounter = false;
const recently = {};
const roots = [0, 0, -5, -5, -2, -2, -7, -5];
const pattern = [0, 7, 12, 15, 14, 7, 3, 7, 0, 7, 10, 12, 19, 15, 14, 7];
let noise;
const hz = (n) => 220 * Math.pow(2, n / 12);
function note(dest, pitch, time, duration, volume, wave = 'sine', end = null) {
  const osc = ctx.createOscillator(),
    env = ctx.createGain();
  osc.type = wave;
  osc.frequency.value = pitch;
  if (end) osc.frequency.exponentialRampToValueAtTime(end, time + duration);
  env.gain.setValueAtTime(0.00001, time);
  env.gain.exponentialRampToValueAtTime(volume, time + Math.min(0.023, duration * 0.18));
  env.gain.exponentialRampToValueAtTime(0.00001, time + duration);
  osc.connect(env).connect(dest);
  osc.onended = () => {
    osc.disconnect();
    env.disconnect();
  };
  osc.start(time);
  osc.stop(time + duration + 0.02);
}
// Filtered transients from one reusable noise buffer. Voices disconnect
// after decay and their gain never bypasses the effects/music mix.
function hiss(dest, time, length, pitch, level, type = 'lowpass') {
  if (!noise) {
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let j = 0; j < data.length; j++) data[j] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    env = ctx.createGain();
  src.buffer = noise;
  filter.type = type;
  filter.frequency.setValueAtTime(pitch, time);
  filter.frequency.exponentialRampToValueAtTime(pitch * 0.33, time + length);
  env.gain.setValueAtTime(0.0001, time);
  env.gain.exponentialRampToValueAtTime(level, time + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, time + length);
  src.connect(filter).connect(env).connect(dest);
  src.onended = () => {
    src.disconnect();
    filter.disconnect();
    env.disconnect();
  };
  src.start(time, Math.random() * 0.15, length);
}
function schedule() {
  if (!enabled || !ctx || ctx.state !== 'running') return;
  const dt = active ? (encounter ? [0.158, 0.17, 0.152, 0.144][zone] : 0.18 + (1 - pace) * 0.083) : 0.235;
  if (next < ctx.currentTime) next = ctx.currentTime + 0.015;
  while (next < ctx.currentTime + 0.13) {
    const step = beat % 16,
      bar = Math.floor(beat / 16),
      bass = roots[bar] + [0, 3, -2, -5][zone];
    const on = (pitch, len, vol, w = 'sine') => note(music, hz(bass + pitch), next, len, vol, w);
    if (step % 8 === 0) {
      on(-24, dt * 12, 0.32, 'triangle');
      on(-12.07, dt * 10, 0.16);
      on(-4.94, dt * 10, 0.09);
      on(bar % 4 === 3 ? 2 : 3, dt * 8, 0.065);
    }
    if (step % 4 === 3 || (encounter && step % 2 === 0)) {
      const pitch = pattern[(step + bar * 3) % 16];
      on(pitch, 0.58, 0.083, 'triangle');
      note(music, hz(bass + pitch), next + dt * 1.5, 0.43, 0.033);
    }
    if (active) {
      if (step === 0 || step === 8 || step === 11 || (encounter && step % 4 === 2)) {
        note(music, 123, next, 0.44, 0.31, 'sine', 37);
        hiss(music, next, 0.11, 930, 0.12);
      }
      if (step % 8 === 4) hiss(music, next, 0.33, 2900, 0.115, 'bandpass');
      if (step % 2 === 1) hiss(music, next, 0.07, 9200, 0.04, 'highpass');
      if (step % 4 !== 1) on(-12 + (step === 14 ? 7 : 0), dt * 1.5, 0.13, 'triangle');
    }
    beat = (beat + 1) % 128;
    next += dt;
  }
}
export function unlock() {
  if (!ctx) {
    try {
      ctx = new AudioContext();
      fx = ctx.createGain();
      music = ctx.createGain();
      fx.connect(ctx.destination);
      music.connect(ctx.destination);
      fx.gain.value = music.gain.value = 0;
    } catch {
      ctx = null;
      return;
    }
  }
  if (enabled && ctx.state !== 'running') void ctx.resume().catch(() => {});
}
export function updateAudio(allowed, playing, area, tempo = 1) {
  pace = tempo;
  active = playing;
  zone = area;
  enabled = allowed && !mix.muted;
  if (!ctx) return;
  fx.gain.setTargetAtTime(enabled ? mix.effects * 0.006 : 0, ctx.currentTime, 0.012);
  music.gain.setTargetAtTime(enabled ? mix.music * (active ? 0.005 : 0.0023) : 0, ctx.currentTime, 0.035);
  if (!enabled) {
    clearInterval(timer);
    timer = null;
    void ctx.suspend().catch(() => {});
  } else if (!timer) {
    void ctx.resume().catch(() => {});
    next = ctx.currentTime;
    timer = setInterval(schedule, 58);
  }
}
export function saveMix() {
  try {
    localStorage.setItem(key, JSON.stringify(mix));
  } catch {}
}
export function cue(id, kind) {
  if (id === 'boss') encounter = true;
  if (['depart', 'defeat', 'lost', 'clear', 'victory'].includes(id)) encounter = false;
  if (!enabled || !ctx) return;
  const t = ctx.currentTime;
  const channel = id === 'shot' ? 'shot' + kind : id;
  if ((recently[channel] ?? -1) > t - (id === 'shot' ? 0.15 : 0.075)) return;
  recently[channel] = t;
  const hit = (a, b, d, v, w = 'triangle') => note(fx, a, t, d, v, w, b);
  const bell = (seq, v = 0.19, len = 0.11) => seq.forEach((n, i) => note(fx, hz(n), t + len * i, 0.43, v));
  switch (id) {
    case 'depart':
      hiss(fx, t, 0.79, 3500, 0.2);
      for (const pitch of [64, 96, 127.5]) {
        hit(pitch * 0.73, pitch, 1.5, 0.16, 'triangle');
      }
      note(fx, 362, t + 0.23, 0.25, 0.09);
      break;
    case 'victory':
      bell([0, 7, 12, 15, 19, 22, 24, 19, 24, 27, 31], 0.16, 0.14);
      bell([-12, -5, 0, 3, 7, 10, 12], 0.15, 0.21);
      break;
    case 'seal':
    case 'skill':
    case 'stop':
      bell([7, 12, 19], 0.14, 0.075);
      break;
    case 'tell':
    case 'signal':
      bell([12, 7, 12], 0.13, 0.11);
      break;
    case 'defeat':
    case 'break':
    case 'rupture':
    case 'phase':
      hit(175, 30, 0.75, 0.25);
      hit(500, 65, 0.32, 0.1);
      break;
    case 'leak':
      hit(740, 240, 0.48, 0.09);
      break;
    case 'clear':
      bell([0, 7, 12, 15, 19, 24]);
      break;
    case 'lost':
      bell([3, 0, -4, -9], 0.22, 0.2);
      break;
    case 'bolt':
    case 'hurt':
      hit(156, 30, 0.32, 0.22);
      break;
    case 'burst':
      hiss(fx, t, 0.74, 2100, 0.42);
      hit(162, 30, 0.74, 0.37);
      hit(35, 744, 0.48, 0.11, 'sine');
      break;
    case 'boss':
      hit(180, 55, 0.9, 0.28);
      break;
    case 'alarm':
    case 'fire':
      bell([10, 5, 10], 0.13, 0.15);
      break;
    case 'lock':
      hit(440 * kind, 700 * kind, 0.12, 0.095, 'sine');
      break;
    case 'lockshot':
      hit(280, 39, 0.43, 0.34, 'sine');
      hit(1580, 190, 0.23, 0.115, 'sawtooth');
      hiss(fx, t, 0.24, 5200, 0.35);
      note(fx, 780, t + 0.08, 0.29, 0.09, 'sine', 128);
      break;
    case 'heist':
    case 'supply':
      bell([0, 7, 15, 19], 0.13, 0.075);
      break;
    case 'escort':
      hit(880, 162, 0.17, 0.089);
      break;
    case 'stasis':
      hiss(fx, t, 0.44, 2400, 0.22, 'bandpass');
      hit(520, 84, 0.42, 0.135, 'sine');
      break;
    case 'launch':
      hit(92, 230, 0.47, 0.12);
      hiss(fx, t, 0.44, 4800, 0.25, 'bandpass');
      break;
    case 'breach':
    case 'barrage':
    case 'blast':
      hit(108, 27, 0.79, 0.39, 'sine');
      hiss(fx, t, 0.78, 2300, 0.54);
      note(fx, 81, t + 0.06, 0.52, 0.18, 'triangle', 30);
      break;
    case 'shot':
      if (kind === 1) {
        for (const shift of [0, 0.056]) {
          hiss(fx, t + shift, 0.14, 4800, 0.24);
          note(fx, 188, t + shift, 0.19, 0.16, 'triangle', 48);
        }
        note(fx, 1880, t + 0.125, 0.12, 0.025);
      } else if (kind === 2) {
        hiss(fx, t, 0.52, 6800, 0.19, 'bandpass');
        hit(1050, 280, 0.42, 0.087, 'sine');
        hit(210, 75, 0.27, 0.19);
      } else if (kind === 3) {
        for (const a of [0, 0.04, 0.09]) {
          hiss(fx, t + a, 0.09, 4500, 0.18, 'bandpass');
          note(fx, 1240, t + a, 0.07, 0.044, 'sawtooth', 92);
        }
        hit(144, 51, 0.28, 0.16);
      } else if (kind === 8) {
        hit(1700, 73, 0.21, 0.16, 'sawtooth');
        hit(170, 29, 0.62, 0.42, 'sine');
        hiss(fx, t, 0.33, 5500, 0.39);
        note(fx, 440, t + 0.1, 0.69, 0.07, 'sine', 190);
        hiss(fx, t + 0.18, 0.51, 1300, 0.16);
      } else {
        hiss(fx, t, 0.39, 1200, 0.36);
        hit(190, 30, 0.58, 0.3);
      }
      break;
    case 'pop':
      hiss(fx, t, 0.32, 2400, 0.19);
      hit(160, 41, 0.32, 0.19);
      break;
    case 'doused':
    case 'fixed':
    case 'buy':
      bell([12, 19, 24], 0.13, 0.062);
      break;
    case 'click':
      hit(450, 750, 0.105, 0.13);
      break;
  }
}
