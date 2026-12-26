import { createScore } from './music.js';

const key = 'lunaris:mix:v1';
export const mix = { muted: false, music: 45, effects: 62 };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (typeof saved?.muted === 'boolean') mix.muted = saved.muted;
  for (const k of ['effects', 'music']) if (saved?.[k] >= 0 && saved[k] <= 100) mix[k] = Number(saved[k]);
} catch {}
let ctx,
  bed,
  fx,
  off = true,
  duck = false,
  score,
  timer,
  scene = [0, 0, 0],
  started = false;
export function soundscape(night, travel, space) {
  scene = [night, travel, space];
  score?.arrange(...scene);
}
function tone(out, n, t, d, vol, wave = 'sine', attack = 0.012, slide = 0) {
  const a = ctx.createOscillator(),
    g = ctx.createGain();
  a.type = wave;
  const hz = 440 * 2 ** ((n - 69) / 12);
  a.frequency.value = hz;
  if (slide) a.frequency.exponentialRampToValueAtTime(hz * slide, t + d);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  a.connect(g).connect(out);
  a.onended = () => {
    a.disconnect();
    g.disconnect();
  };
  a.start(t);
  a.stop(t + d);
}
// Schedule against audio time so simulation speed and frame rate never change
// the tempo. All focus, pause and volume changes share the same transport.
function schedule() {
  if (ctx.state === 'running') score.schedule(ctx.currentTime + 0.65);
}
function apply() {
  if (!ctx) return;
  const now = ctx.currentTime;
  const silent = off || mix.muted;
  bed.gain.setTargetAtTime(mix.muted ? 0 : mix.music * (duck ? 0.0034 : 0.01), now, 0.06);
  fx.gain.setTargetAtTime(mix.muted ? 0 : mix.effects * 0.008, now, 0.014);
  if (silent || !mix.music) {
    clearInterval(timer);
    timer = null;
  }
  if (silent) {
    ctx.suspend().catch(() => {});
    return;
  }
  ctx
    .resume()
    .then(() => {
      if (off || mix.muted || !mix.music || timer || !score) return;
      schedule();
      timer = setInterval(schedule, 200);
    })
    .catch(() => {});
}
export function setMix(k, v) {
  mix[k] = v;
  try {
    localStorage.setItem(key, JSON.stringify(mix));
  } catch {}
  apply();
}
export function audioState(silent, quiet) {
  off = silent;
  duck = quiet;
  apply();
}
export function unlock() {
  try {
    if (started) {
      if (ctx?.state === 'suspended' && !off && !mix.muted) apply();
      return;
    }
    started = true;
    ctx = new AudioContext();
    bed = ctx.createGain();
    fx = ctx.createGain();
    bed.gain.value = fx.gain.value = 0;
    bed.connect(ctx.destination);
    fx.connect(ctx.destination);
    // A reduced Web Audio implementation can still play effects.
    try {
      score = createScore(ctx, bed);
      score.arrange(...scene);
    } catch {
      score = null;
    }
    apply();
  } catch {
    ctx = null;
  }
}
const motifs = {
  start: [45, 57],
  tool: [49, 52],
  dock: [55, 62, 67],
  build: [44, 51, 63],
  scan: [68, 80],
  discover: [75, 79, 82],
  research: [62, 69, 76],
  supply: [67, 71, 74, 79],
  warning: [57, 52, 57],
  hit: [41, 30],
  intercept: [42, 66],
  launch: [38, 50, 57, 64],
  chapter: [64, 69, 73, 76, 81],
  drive: [45, 52],
  garage: [50, 57, 62],
  trade: [72, 76, 83],
  award: [62, 69, 74, 81],
  alien: [52, 63, 68, 79],
  mission: [55, 60, 67],
  settle: [62, 67, 71, 74],
  crew: [62, 69],
  response: [71, 59],
  walk: [45, 43],
  hatch: [43, 50, 69],
  industry: [55, 50],
  fleet: [60, 67, 72],
  click: [72],
};
export function sound(id) {
  if (!ctx || off || mix.muted || !mix.effects) return;
  const t = ctx.currentTime;
  if (id === 'boot') {
    tone(fx, 39, t, 0.12, 0.059, 'sine', 0.007, 0.14);
    tone(fx, 55, t + 0.018, 0.064, 0.019, 'triangle', 0.004);
    return;
  }
  (motifs[id] || motifs.click).forEach((n, i) =>
    tone(
      fx,
      n,
      t + i * 0.092,
      id === 'click' ? 0.11 : 0.68,
      id === 'click' ? 0.078 : 0.18,
      'triangle',
      0.009,
      id === 'hit' ? 0.19 : id === 'scan' ? 1.5 : 0,
    ),
  );
}
