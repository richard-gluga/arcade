const key = 'flip-street:audio:1';
export const mix = { music: 40, effects: 64, muted: false };
try {
  const data = JSON.parse(localStorage.getItem(key));
  if (data)
    for (const k of Object.keys(mix))
      if (
        k === 'muted'
          ? typeof data[k] === 'boolean'
          : Number.isFinite(data[k]) && data[k] >= 0 && data[k] <= 100
      )
        mix[k] = data[k];
} catch {}
let ctx,
  band,
  fx,
  timer,
  next = 0,
  beat = 0,
  enabled = true,
  quiet = false,
  auction = false;
let neighborhood = 0,
  renovating = false;
export function scoreScene(d, working) {
  neighborhood = d;
  renovating = working;
}
const note = (n) => 440 * Math.pow(2, (n - 69) / 12);
function play(channel, t, hz, len, gain, type = 'sine', end = hz) {
  const o = ctx.createOscillator(),
    v = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(hz, t);
  o.frequency.exponentialRampToValueAtTime(end, t + len * 0.7);
  v.gain.setValueAtTime(0.0001, t);
  v.gain.exponentialRampToValueAtTime(gain, t + 0.009);
  v.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(v).connect(channel);
  o.start(t);
  o.stop(t + len + 0.02);
  o.onended = () => {
    o.disconnect();
    v.disconnect();
  };
}
// Swung acoustic trio. Rotate the voicing, syncopation and the answer melody every eight bars.
const charts = [
  [
    [48, 55, 59, 64, 67],
    [45, 52, 55, 60, 64],
    [50, 57, 60, 65, 69],
    [43, 50, 53, 59, 62],
    [41, 48, 52, 57, 60],
    [40, 47, 50, 55, 59],
    [38, 45, 48, 53, 57],
    [43, 50, 53, 57, 62],
  ],
  [
    [45, 52, 55, 60, 64],
    [41, 48, 52, 57, 60],
    [48, 55, 59, 64, 67],
    [43, 50, 53, 59, 62],
    [42, 49, 52, 57, 60],
    [41, 48, 52, 57, 60],
    [40, 47, 50, 56, 59],
    [45, 52, 55, 60, 64],
  ],
];
const figures = [
  [3, -1, 4, 3, -1, 2, 1, -1],
  [2, 3, 4, -1, 3, -1, -1, 1],
  [1, -1, -1, 2, 4, -1, 3, -1],
  [4, -1, 3, 2, 1, -1, -1, -1],
  [2, -1, 3, -1, 4, 3, -1, 2],
  [-1, 2, 1, -1, 3, 4, 3, -1],
];
function schedule() {
  if (!enabled || mix.muted || !ctx || ctx.state !== 'running' || !mix.music) return;
  next = Math.max(ctx.currentTime + 0.01, next);
  while (next < ctx.currentTime + 0.15) {
    const bar = Math.floor(beat / 8),
      b = beat % 8,
      part = Math.floor(bar / 8) % 4;
    const offset = [0, -3, 2, -2, 5][neighborhood];
    const c = charts[part === 2 || auction ? 1 : 0][(bar + (renovating ? 2 : 0)) % 8].map((n) => n + offset);
    if (renovating && !auction && b % 2 === 1)
      play(band, next, note(c[1 + ((b + bar) % 4)]), 0.33, 0.038, 'triangle');
    if (neighborhood === 4 && b === 0) play(band, next, note(c[4] + 12), 1.5, 0.042);
    if (b === 0 || b === 4 || (b === 7 && bar % 2))
      play(band, next, note(c[0] + (b === 4 ? 7 : 0) - 12), 0.75, 0.185);
    if (b === 0 || b === 5 || (b === 3 && bar % 2 === 0)) {
      c.slice(1, 4).forEach((n, i) => play(band, next + 0.017 * i, note(n), 0.65, 0.047, 'triangle'));
    }
    const voice = figures[(bar + part * 3) % 6][b];
    if (voice > 0 && (part !== 3 || bar % 2)) {
      const pitch = note(c[voice] + (part % 2 ? 12 : 5 + 7));
      play(band, next, pitch, 0.61, 0.102);
      play(band, next, pitch * 2, 0.23, 0.022, 'triangle');
    }
    if (b === 2 || b === 6) play(band, next, 820, 0.06, 0.034, 'triangle', 145);
    if (auction || b % 2) play(band, next, 3500, 0.028, 0.016, 'triangle', 2600);
    beat++;
    next += ((b % 2 ? 0.425 : 0.575) * 60) / (auction ? 121 : [93, 84, 102, 91, 80][neighborhood]);
  }
}
export function unlock() {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      band = ctx.createGain();
      fx = ctx.createGain();
      band.connect(ctx.destination);
      fx.connect(ctx.destination);
      update();
    }
    if (enabled && ctx.state === 'suspended')
      ctx
        .resume()
        .then(schedule)
        .catch(() => {});
  } catch {}
}
export function update(live = enabled, duck = quiet, auctioning = auction) {
  enabled = live && !document.hidden && true;
  quiet = duck;
  auction = auctioning;
  if (!ctx) return;
  const on = enabled && !mix.muted;
  band.gain.setTargetAtTime(on ? (mix.music / 100) * (quiet ? 0.28 : 0.82) : 0, ctx.currentTime, 0.018);
  fx.gain.setTargetAtTime(on ? mix.effects / 100 : 0, ctx.currentTime, 0.009);
  if (on && mix.music && !timer) {
    schedule();
    timer = setInterval(schedule, 55);
  }
  if (!on || !mix.music) {
    clearInterval(timer);
    timer = 0;
  }
}
export function saveMix() {
  try {
    localStorage.setItem(key, JSON.stringify(mix));
  } catch {}
  update();
}
export function cue(name) {
  if (!ctx || !enabled || !mix.effects || mix.muted) return;
  const t = ctx.currentTime + 0.01;
  if (['hammer', 'work', 'sold'].includes(name)) {
    for (let i = 0; i < (name === 'work' ? 3 : 1); i++) {
      play(fx, t + i * 0.12, 330, 0.105, 0.29, 'triangle', 69);
      play(fx, t + i * 0.12, 1360, 0.056, 0.12, 'sine', 150);
    }
  }
  const notes = {
    tap: [72],
    buy: [60, 64, 67, 72],
    sold: [67, 72, 76, 79, 84],
    bid: [76, 83],
    coin: [81, 88],
    work: [67, 72, 79],
    loss: [56, 52, 45],
    garden: [72, 79, 83, 86],
    furnishing: [69, 72, 76, 81],
    star: [72, 79, 84, 88],
  }[name];
  notes?.forEach((n, i) => {
    const start = t + i * 0.083 + (name === 'work' ? 0.34 : 0);
    play(fx, start, note(n), name === 'tap' ? 0.09 : 0.44, name === 'tap' ? 0.085 : 0.18);
    play(fx, start, note(n) * 2, 0.15, 0.033, 'triangle');
  });
}
