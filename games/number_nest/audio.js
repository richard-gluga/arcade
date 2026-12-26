import { clips } from './voice.js';

const key = 'number-nest:audio:v1';
const prefs = { muted: false, music: 42, effects: 80 };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  prefs.muted = saved?.muted === true;
  for (const name of ['music', 'effects']) {
    if (Number.isInteger(saved?.[name])) prefs[name] = Math.max(0, Math.min(saved[name], 100));
  }
} catch { /* Audio preferences can be session-only. */ }

const file = fetch('./assets/chicks.mp3?v=2').then(r => r.arrayBuffer()).catch(() => null);
let ctx, melody, effects, track, speech, interval, playing = false;
let beat = 0, pending;
const notes = [
  76, 79, 81, 79, 76, 72, 74, 76, 77, 81, 84, 81, 79, 76, 74, 0,
  76, 79, 84, 86, 88, 86, 84, 81, 77, 76, 74, 71, 72, 0, 67, 0,
];
const bass = [48, 45, 41, 43, 48, 45, 43, 48];
const hz = midi => 440 * 2 ** ((midi - 69) / 12);

function note(bus, midi, duration, level, delay = 0, end = midi) {
  if (!playing || !ctx || prefs.muted) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const voice = ctx.createGain();
  osc.frequency.setValueAtTime(hz(midi), t);
  osc.frequency.exponentialRampToValueAtTime(hz(end), t + duration);
  voice.gain.setValueAtTime(0, t);
  voice.gain.linearRampToValueAtTime(level, t + .018);
  voice.gain.exponentialRampToValueAtTime(.0001, t + duration);
  osc.connect(voice).connect(bus);
  osc.onended = () => { osc.disconnect(); voice.disconnect(); };
  osc.start(t);
  osc.stop(t + duration + .01);
}
function bar() {
  if (ctx.state !== 'running' || !prefs.music) return;
  const i = beat % notes.length;
  const root = bass[Math.floor(i / 4)];
  if (i % 4 === 0) note(melody, root, 1.25, .21);
  if (i % 2 === 1) note(melody, root + 19, .32, .072);
  const lead = notes[i];
  if (lead) {
    note(melody, lead, .74, .13);
    note(melody, lead + 12, .35, .028);
    if (beat >= 32 && i % 4 === 0) note(melody, lead - 12, .7, .095, .14);
  }
  beat = (beat + 1) % 64;
}
function mix() {
  if (!ctx) return;
  melody.gain.setTargetAtTime(playing && !prefs.muted ? prefs.music / (speech ? 330 : 100) : 0, ctx.currentTime, .025);
  effects.gain.setValueAtTime(playing && !prefs.muted ? prefs.effects / 100 : 0, ctx.currentTime);
}
function quiet() {
  pending = null;
  if (speech) {
    speech.onended = null;
    speech.stop();
    speech.disconnect();
    speech = null;
    mix();
  }
}

export const audio = {
  prefs,
  unlock() {
    if (ctx) return;
    try {
      ctx = new AudioContext();
      melody = ctx.createGain();
      effects = ctx.createGain();
      melody.connect(ctx.destination);
      effects.connect(ctx.destination);
      file.then(data => data && ctx.decodeAudioData(data)).then(decoded => {
        track = decoded;
        // Decoding all the equations can outlast a quick first tap. Only
        // play the latest request, while its question is still current.
        if (pending && performance.now() - pending.since < 2000) this.say(pending.word);
      }).catch(() => {});
      mix();
    } catch { ctx = null; }
  },
  active(value) {
    playing = value;
    if (!ctx) return;
    mix();
    if (playing && !prefs.muted) {
      ctx.resume().catch(() => {});
      interval ??= setInterval(bar, 364);
    } else {
      clearInterval(interval);
      interval = null;
      ctx.suspend().catch(() => {});
    }
  },
  set(name, value) {
    prefs[name] = value;
    if (!prefs.effects || prefs.muted) quiet();
    try { localStorage.setItem(key, JSON.stringify(prefs)); } catch { /* device storage denied */ }
    this.active(playing);
  },
  quiet,
  say(word) {
    quiet();
    if (!playing || !ctx || prefs.muted || !prefs.effects) return;
    if (!track) { pending = {word, since: performance.now()}; return; }
    const [offset, duration] = clips[word];
    speech = ctx.createBufferSource();
    speech.buffer = track;
    speech.connect(effects);
    speech.onended = () => { speech.disconnect(); speech = null; mix(); };
    speech.start(0, offset, duration);
    mix();
  },
  speaking: () => !!speech && ctx.state === 'running',
  chirp(n) { note(effects, 77 + n, .13, .105, 0, 84 + n); },
  tryAgain() { note(effects, 67, .23, .14); note(effects, 64, .28, .12, .13); },
  reward(hatch) {
    const melody = hatch ? [72, 76, 79, 84, 88, 91] : [76, 79, 84];
    melody.forEach((n, i) => note(effects, n, .49, .145, i * .118));
  },
};
