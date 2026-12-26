const key = 'crownfall:mix:v1';
export const mix = { muted: false, music: 55, effects: 70 };
try {
  const v = JSON.parse(localStorage.getItem(key));
  if (v) {
    mix.muted = v.muted === true;
    for (const k of ['music', 'effects'])
      if (Number.isInteger(v[k]) && v[k] >= 0 && v[k] <= 100) mix[k] = v[k];
  }
} catch {}
let ctx,
  music,
  effects,
  master,
  beat = 0,
  next = 0,
  timer,
  running = false,
  battle = false,
  duck = false;
let urgent = false;
export function danger(active) {
  urgent = active;
}
function gain(bus, n) {
  bus.gain.setTargetAtTime(n, ctx.currentTime, 0.022);
}
function levels() {
  if (!ctx) return;
  gain(music, (mix.music / 100) * (duck ? 0.32 : 1));
  gain(effects, mix.effects / 100);
  gain(master, running && !mix.muted ? 0.8 : 0);
}
export function preference(name, value) {
  mix[name] = value;
  try {
    localStorage.setItem(key, JSON.stringify(mix));
  } catch {}
  levels();
}
export function unlock() {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      music = ctx.createGain();
      effects = ctx.createGain();
      music.connect(master);
      effects.connect(master);
      master.connect(ctx.destination);
      master.gain.value = 0;
      music.gain.value = effects.gain.value = 0;
      levels();
    }
    if (running && ctx.state !== 'running') void ctx.resume().catch(() => {});
    if (running && !timer) {
      next = ctx.currentTime + 0.03;
      timer = setInterval(sequence, 65);
      sequence();
    }
  } catch {}
}
export function soundState(active, combat, menu) {
  battle = combat;
  duck = menu;
  const changed = running !== active;
  running = active;
  levels();
  if (!ctx || !changed) return;
  if (active) unlock();
  else {
    clearInterval(timer);
    timer = 0;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.value = 0;
    void ctx.suspend().catch(() => {});
  }
}
function voice(bus, hz, duration, volume, shape = 'sine', offset = 0, end = hz, attack = 0.014) {
  if (!ctx || !bus || !running || mix.muted || ctx.state === 'closed') return;
  const start = ctx.currentTime + offset;
  const o = ctx.createOscillator(),
    env = ctx.createGain();
  o.type = shape;
  o.frequency.setValueAtTime(hz, start);
  o.frequency.exponentialRampToValueAtTime(end, start + duration);
  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(volume, start + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  o.connect(env);
  env.connect(bus);
  o.onended = () => {
    o.disconnect();
    env.disconnect();
  };
  o.start(start);
  o.stop(start + duration + 0.03);
}
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
const chords = [
  [50, 57, 62, 65, 69],
  [46, 53, 58, 62, 65],
  [48, 55, 60, 64, 67],
  [45, 52, 57, 61, 64],
  [50, 57, 62, 65, 69],
  [41, 48, 57, 60, 65],
  [43, 50, 55, 58, 62],
  [45, 52, 57, 61, 64],
];
const air = [
  74, 76, 77, 81, 79, 77, 74, 72, 76, 79, 84, 79, 76, 73, 69, 0, 69, 74, 77, 76, 72, 69, 65, 69, 70, 74, 79,
  77, 76, 73, 74, 0,
];
function sequence() {
  if (!running || !ctx) return;
  if (next < ctx.currentTime) next = ctx.currentTime + 0.02;
  while (next < ctx.currentTime + 0.15) {
    const k = beat % 8,
      bar = Math.floor(beat / 8),
      chord = chords[bar % 8],
      s = next - ctx.currentTime;
    const note = chord[[0, 1, 2, 3, 1, 4, 3, 2][k]];
    voice(music, hz(note), 1.25, 0.125, 'triangle', s);
    voice(music, hz(note) * 2, 0.35, 0.035, 'sine', s + 0.007);
    if (k === 0 || k === 4) voice(music, hz(chord[0] - 12), 1.8, 0.145, 'sine', s);
    if (k % 2 === 0 && bar % 16 < 12) {
      const lead = air[(beat / 2) % 32];
      if (lead)
        voice(
          music,
          hz(lead) * (bar % 16 < 8 ? 1 : 0.5),
          1.04,
          0.085,
          'sine',
          s,
          hz(lead) * (bar % 16 < 8 ? 1.004 : 0.502),
          0.13,
        );
    }
    if (battle && k % 2 === 0) voice(music, 142, 0.32, k % 4 === 0 ? 0.21 : 0.13, 'sine', s, 48, 0.004);
    if (battle && urgent) {
      voice(music, hz(chord[k % 2] - 12), 0.28, 0.105, 'triangle', s);
      if (k % 2) voice(music, 105, 0.23, 0.17, 'sine', s, 36, 0.005);
    }
    next += battle ? (urgent ? 0.159 : 0.205) : 0.31;
    beat++;
  }
}
const last = {};
export function cue(kind) {
  if (!running || !ctx || mix.muted) return;
  const now = ctx.currentTime;
  if (now - last[kind] < 0.105) return;
  last[kind] = now;
  const play = (n, d = 0.25, v = 0.14, type = 'triangle', at = 0, to = n) =>
    voice(effects, n, d, v, type, at, to, 0.006);
  if (['clear', 'won'].includes(kind)) {
    for (let i = 0; i < 16; i++) {
      const root = 125 + ((i * 39) % 110),
        at = 0.08 + ((i * 31) % 27) / 100;
      for (let harmonic = 1; harmonic < 5; harmonic++)
        play(
          root * harmonic,
          0.42 + (i % 5) * 0.055,
          0.024 / harmonic,
          'triangle',
          at,
          root * harmonic * (1.25 + 0.12 * (i % 4)),
        );
    }
  }
  if (['bolt', 'shatter', 'mage', 'necro', 'paladin', 'ranger'].includes(kind)) {
    play(275, 0.33, 0.09, 'triangle', 0, 1175);
    play(1640, 0.25, 0.045, 'sine', 0.09, 625);
  } else if (['fireball', 'sweep', 'boulder'].includes(kind)) {
    play(193, 0.72, 0.21, 'sawtooth', 0, 33);
  } else if (kind === 'build') {
    play(146, 0.22, 0.27, 'triangle', 0, 48);
    play(380, 0.24, 0.16, 'triangle', 0.09, 110);
  } else if (kind === 'cannon' || kind === 'rubble') {
    play(118, 0.55, 0.3, 'triangle', 0, 26);
    play(63, 0.32, 0.2, 'sine', 0.04, 36);
  } else if (kind === 'archer' || kind === 'keep') play(750, 0.14, 0.06, 'triangle', 0, 210);
  else if (kind === 'hit') play(173, 0.24, 0.17, 'triangle', 0, 44);
  else if (kind === 'frost') play(700, 0.36, 0.07, 'sine', 0, 1120);
  else if (kind === 'kill') play(430, 0.15, 0.07, 'triangle', 0, 690);
  else if (kind === 'volley') {
    for (let i = 0; i < 5; i++) play(1200 - i * 73, 0.28, 0.095, 'triangle', 0.04 * i, 130);
  } else if (kind === 'launch') {
    play(147, 0.7, 0.14);
    play(220, 0.72, 0.16, 'triangle', 0.2);
    play(293, 0.83, 0.12, 'triangle', 0.32);
  } else if (['clear', 'won', 'lost', 'research', 'upgrade'].includes(kind)) {
    const notes =
      kind === 'lost'
        ? [62, 60, 57, 50]
        : kind === 'won'
          ? [62, 66, 69, 74, 78, 81]
          : kind === 'clear'
            ? [62, 65, 69, 74]
            : [69, 76, 81];
    notes.forEach((n, i) => play(hz(n), 0.85, 0.15, 'triangle', i * 0.126));
  } else play(470, 0.15, 0.085, 'triangle', 0, 574);
}
