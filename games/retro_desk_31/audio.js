// Quiet, original FM-style waltz. Scheduling stops with the foreground session.
const key = 'win31:mix:1';
export const mix = { music: 22, effects: 55, mute: false };
try {
  const prefs = JSON.parse(localStorage.getItem(key));
  if (prefs) for (const k in mix) if (typeof prefs[k] === typeof mix[k]) mix[k] = prefs[k];
} catch {}
let ctx,
  out,
  music,
  effects,
  timer,
  beat = 0;
const blockers = new Set(),
  players = new Set();
export const audible = () => !document.hidden && true && !blockers.size && !mix.mute;
export function quiet(key, state) {
  if (state) blockers.add(key);
  else blockers.delete(key);
  update();
}
function voice(bus, n, duration, time = 0, amp = 0.1, shape = 'sine') {
  if (!ctx || !audible()) return;
  const t = ctx.currentTime + time,
    v = ctx.createOscillator(),
    env = ctx.createGain();
  v.type = shape;
  v.frequency.value = 440 * 2 ** ((n - 69) / 12);
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(amp, t + 0.013);
  env.gain.exponentialRampToValueAtTime(0.00001, t + duration);
  v.connect(env).connect(bus);
  v.start(t);
  v.stop(t + duration + 0.01);
  v.onended = () => {
    v.disconnect();
    env.disconnect();
  };
}
const chords = [
  [50, 57, 62, 66, 69],
  [47, 54, 62, 66, 71],
  [43, 55, 59, 62, 69],
  [45, 52, 57, 61, 64],
  [42, 54, 57, 61, 66],
  [47, 54, 59, 62, 66],
  [40, 52, 59, 62, 67],
  [45, 52, 59, 61, 69],
];
const lead = [4, -1, 3, 2, -1, 3, 4, -1, -1, 2, 1, -1, 3, 2, 1, -1, 3, 4, 2, -1, -1, -1, -1, -1];
function tick() {
  const i = beat % 6,
    ch = chords[Math.floor(beat / 6) % 8],
    note = lead[beat % 24];
  if (i === 0) voice(music, ch[0] - 12, 1.8, 0, 0.24, 'triangle');
  if (i === 2 || i === 4) for (const n of ch.slice(1, 4)) voice(music, n, 1.05, 0, 0.075);
  if (note > 0) {
    const pitch = ch[note] + (beat % 96 >= 48 ? 0 : 12);
    voice(music, pitch, 1.35, 0, 0.13);
    voice(music, pitch + 12, 0.21, 0, 0.022);
  }
  beat++;
}
export function cue(id = 'click') {
  const seq = {
    open: [67, 74],
    close: [69, 62],
    start: [57, 64, 69, 73, 76],
    win: [62, 66, 69, 74, 78],
    lose: [51, 48, 42],
    flag: [79, 76],
    deal: [64, 66],
    click: [82],
  }[id] || [68];
  seq.forEach((n, i) => voice(effects, n, seq.length > 2 ? 0.65 : 0.14, i * 0.085, 0.16, 'triangle'));
}
export function listen(audio) {
  players.add(audio);
  audio.volume = mix.effects / 100;
  audio.muted = !audible();
  return () => {
    audio.pause();
    players.delete(audio);
  };
}
export function update(save = false) {
  if (save === true)
    try {
      localStorage.setItem(key, JSON.stringify(mix));
    } catch {}
  for (const p of players) {
    p.muted = !audible();
    p.volume = Math.min(1, Math.max(0, mix.effects / 100));
  }
  if (!ctx) return;
  const on = audible();
  out.gain.value = on ? 1 : 0;
  music.gain.value = (mix.music / 100) * (document.querySelector('dialog[open],.popup') ? 0.25 : 1);
  effects.gain.value = mix.effects / 100;
  if (on && ctx.state !== 'running') ctx.resume().catch(() => {});
  if (!on && ctx.state === 'running') ctx.suspend().catch(() => {});
  if ((!on || !mix.music) && timer) {
    clearInterval(timer);
    timer = null;
  }
  if (on && mix.music && !timer) {
    tick();
    timer = setInterval(tick, 285);
  }
}
function start() {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      out = ctx.createGain();
      music = ctx.createGain();
      effects = ctx.createGain();
      music.connect(out);
      effects.connect(out);
      out.connect(ctx.destination);
      update();
      cue('start');
    } else update();
  } catch {}
}
for (const e of ['pointerdown', 'keydown']) window.addEventListener(e, start, true);
for (const e of ['focus', 'blur', 'pageshow']) window.addEventListener(e, () => update());
document.addEventListener('visibilitychange', () => update());
