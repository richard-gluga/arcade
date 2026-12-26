// Slow rotating chords with a syncopated arpeggio over a filtered engine drone.
const key = 'driftforge:audio:v1';
export const mix = { muted: false, music: 52, effects: 68 };
try {
  const stored = JSON.parse(localStorage.getItem(key));
  if (typeof stored?.muted === 'boolean') mix.muted = stored.muted;
  for (const k of ['music', 'effects'])
    if (Number.isInteger(stored?.[k]) && stored[k] >= 0 && stored[k] <= 100) mix[k] = stored[k];
} catch {}
let ctx,
  master,
  music,
  fx,
  laser,
  noise,
  unlocked = false,
  visible = false,
  menu = false,
  cut = false,
  combat = false,
  world = 0;
let beat = 0,
  next = 0,
  lastPlay = -1;
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
function node(target, gain = 0) {
  const g = ctx.createGain();
  g.gain.value = gain;
  g.connect(target);
  return g;
}
function voice(out, freq, end, delay, len, level, type = 'sine', attack = 0.018) {
  const t = ctx.currentTime + delay;
  const v = type === 'noise' ? ctx.createBufferSource() : ctx.createOscillator();
  if (type === 'noise') {
    v.buffer = noise;
  } else {
    v.type = type;
    v.frequency.setValueAtTime(freq, t);
    v.frequency.exponentialRampToValueAtTime(end, t + len);
  }
  const env = node(out);
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(level, t + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, t + len);
  v.connect(env);
  v.onended = () => {
    v.disconnect();
    env.disconnect();
  };
  v.start(t);
  v.stop(t + len);
}
function update() {
  if (!ctx) return;
  const audible = visible && !mix.muted;
  const ramp = (n, to) => n.gain.setTargetAtTime(to, ctx.currentTime, 0.025);
  ramp(master, audible ? 0.77 : 0);
  ramp(music, (mix.music / 100) * (menu ? 0.34 : 1));
  ramp(fx, mix.effects / 100);
  ramp(laser, cut && !menu ? 0.055 : 0);
  if (!audible) {
    if (ctx.state === 'running') void ctx.suspend().catch(() => {});
    return;
  }
  if (unlocked && ctx.state !== 'running') void ctx.resume().catch(() => {});
}
export function settings(prefs) {
  Object.assign(mix, prefs);
  try {
    localStorage.setItem(key, JSON.stringify(mix));
  } catch {}
  update();
}
export function soundState(focus, paused, working, id, battle = false) {
  if (visible === focus && paused === menu && working === cut && id === world && combat === battle) return;
  visible = focus;
  menu = paused;
  cut = working;
  world = id;
  combat = battle;
  update();
}
export function unlock() {
  unlocked = true;
  if (ctx) {
    if (ctx.state !== 'running') update();
    return;
  }
  try {
    ctx = new AudioContext();
    master = node(ctx.destination);
    music = node(master);
    fx = node(master);
    laser = node(fx);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = last * 0.94 + (Math.random() - 0.5) * 0.23;
      data[i] = last;
    }
    for (const f of [82, 163, 165.5, 329]) {
      const osc = ctx.createOscillator();
      osc.frequency.value = f;
      osc.connect(laser);
      osc.start();
    }
    update();
    tick();
    setInterval(tick, 90);
  } catch {
    ctx = null;
  }
}
function tick() {
  if (!ctx || ctx.state !== 'running' || !visible || mix.muted || !mix.music) return;
  const t = ctx.currentTime;
  if (next < t) next = t + 0.03;
  if (next > t + 0.18) return;
  const delay = next - t;
  const chords = [
    [38, 45, 53, 60, 64],
    [34, 41, 50, 57, 60],
    [41, 48, 55, 60, 64],
    [36, 43, 52, 55, 62],
    [38, 45, 53, 60, 65],
    [33, 40, 48, 55, 60],
    [34, 41, 50, 57, 65],
    [36, 43, 52, 57, 62],
  ];
  const chord = chords[Math.floor(beat / 16) % 8].map((n) => n + [0, -2, 3, -5][world]);
  if (beat % 16 === 0) {
    chord.forEach((m, i) => {
      voice(music, hz(m), hz(m + 0.08), delay + i * 0.025, 7.8, i < 2 ? 0.175 : 0.092, 'sine', 0.76);
      voice(music, hz(m + 0.08), hz(m), delay + i * 0.05, 6.5, 0.039, 'triangle', 1.17);
    });
  }
  const note = [2, 4, 3, 4, 2, 3, 4, 3][(beat >> 1) % 8];
  if (!(beat % 2)) {
    const n = hz(chord[note] + (beat % 16 === 10 ? 24 : 12));
    voice(music, n, n, delay, 1.45, 0.059, 'sine', 0.035);
    voice(music, n, n, delay + 0.48, 1.2, 0.021);
  }
  if (beat % 4 === 0) voice(music, 93, 41, delay, 0.42, 0.086);
  if (beat % 8 === 6) voice(music, 1, 1, delay, 0.2, 0.063, 'noise');
  if (combat && !menu) {
    if (beat % 2 === 0) voice(music, hz(chord[0] - 12), hz(chord[0] - 12), delay, 0.19, 0.125, 'triangle');
    if (beat % 4 === 2) voice(music, 1, 1, delay, 0.095, 0.18, 'noise');
    voice(music, 146, 42, delay, 0.15, beat % 4 === 0 ? 0.14 : 0.049);
  }
  next += combat ? 0.195 : 0.28;
  beat++;
}
export function sound(name) {
  if (!ctx || mix.muted || !visible || !mix.effects) return;
  if (name === 'ui' && ctx.currentTime - lastPlay < 0.08) return;
  lastPlay = ctx.currentTime;
  if (name === 'shot') voice(fx, 320, 61, 0, 0.24, 0.073, 'sawtooth');
  if (name === 'jam') voice(fx, 136, 58, 0, 0.19, 0.1, 'triangle');
  if (name === 'gun') {
    voice(fx, 710, 122, 0, 0.105, 0.07, 'triangle', 0.004);
    return;
  }
  if (name === 'hurt') {
    voice(fx, 123, 39, 0, 0.28, 0.19, 'sawtooth');
    voice(fx, 1, 1, 0, 0.22, 0.28, 'noise');
    return;
  }
  if (name === 'dash') {
    voice(fx, 185, 995, 0, 0.24, 0.11, 'triangle');
    return;
  }
  if (name === 'pulse') {
    voice(fx, 670, 52, 0, 0.62, 0.22);
    voice(fx, 89, 39, 0, 0.44, 0.22);
    return;
  }
  const notes = {
    sell: [62, 66, 69, 74],
    buy: [59, 66, 71],
    signal: [62, 69, 74, 76, 81],
    perfect: [69, 74, 81],
    ore: [62, 69],
    warning: [49, 49, 49],
  }[name];
  if (notes) notes.forEach((n, i) => voice(fx, hz(n), hz(n), i * 0.095, 0.55, 0.125, 'sine'));
  if (['ore', 'perfect', 'blast', 'warp'].includes(name)) {
    voice(fx, 155, 29, 0, 0.56, 0.2, 'triangle');
    voice(fx, 1, 1, 0, 0.7, 0.54, 'noise');
  }
  if (name === 'warp') voice(fx, 60, 990, 0, 1.24, 0.26, 'sine', 0.43);
  if (name === 'scan') {
    voice(fx, 350, 1150, 0, 0.69, 0.12);
    voice(fx, 940, 750, 0.35, 0.95, 0.11);
  }
  if (name === 'ui') voice(fx, 510, 700, 0, 0.11, 0.08);
  if (name === 'lock') voice(fx, 125, 260, 0, 0.28, 0.13, 'triangle');
}
