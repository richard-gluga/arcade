// A quiet sequence of broken ninth chords and a shifting pentatonic melody.
const key = 'haven:mix:1';
export const mix = { music: 36, effects: 58, mute: false };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved) {
    for (const k of ['music', 'effects'])
      if (Number.isFinite(saved[k])) mix[k] = Math.max(0, Math.min(100, saved[k]));
    mix.mute = !!saved.mute;
  }
} catch {}
let ctx,
  song,
  fx,
  next,
  beat = 0,
  focused = true,
  ducked = false;
const chords = [
  [50, 57, 61, 64, 66, 69],
  [45, 52, 59, 61, 64, 68],
  [47, 54, 57, 62, 66, 69],
  [43, 50, 57, 59, 62, 66],
  [40, 47, 54, 55, 59, 62],
  [45, 52, 57, 62, 64, 69],
  [42, 49, 57, 61, 64, 69],
  [43, 50, 54, 59, 62, 69],
];
const melody = [76, 74, 69, 71, 73, 69, 66, 64, 69, 71, 74, 76, 78, 81, 76, 74];
function voice(bus, midi, at, length, peak, type = 'sine') {
  const oscillator = ctx.createOscillator(),
    gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(peak, at + Math.min(0.095, length * 0.14));
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  oscillator.connect(gain);
  gain.connect(bus);
  oscillator.start(at);
  oscillator.stop(at + length + 0.01);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
}
function schedule() {
  if (!ctx || ctx.state !== 'running' || !focused || mix.mute || !mix.music) return;
  if (next < ctx.currentTime) next = ctx.currentTime + 0.025;
  while (next < ctx.currentTime + 0.2) {
    const measure = Math.floor(beat / 8),
      chord = chords[measure % 8],
      pos = beat % 8;
    if (pos === 0) {
      voice(song, chord[0], next, 4.9, 0.155);
      voice(song, chord[1], next + 0.02, 4, 0.069, 'triangle');
    }
    if (pos !== 6) voice(song, chord[[2, 3, 5, 4, 1, 3, 5, 4][pos]], next, 2.4, pos % 2 ? 0.078 : 0.116);
    if (pos === 2 || (pos === 5 && measure % 3 !== 1)) {
      const m = melody[(measure * 2 + (pos === 5 ? 1 : 0) + Math.floor(measure / 8) * 3) % melody.length];
      voice(song, m, next + 0.045, 2.74, 0.088);
      voice(song, m + 12, next + 0.06, 1.28, 0.018);
    }
    if (stereo) {
      voice(song, chord[0] - 12, next, 0.5, 0.11, 'triangle');
      voice(song, chord[2 + (pos % 4)] + 12, next + 0.16, 0.6, 0.045);
    }
    if (disco) {
      // A soft four-on-the-floor pulse and offbeat chords, on the music bus.
      if (pos % 2 === 0) {
        voice(song, 36, next, 0.24, 0.205);
        voice(song, 48, next, 0.073, 0.108);
      } else {
        voice(song, chord[2], next, 0.205, 0.093, 'triangle');
        voice(song, chord[4], next, 0.231, 0.075);
      }
    }
    next += disco ? 0.288 : stereo ? 0.346 : 0.434;
    beat++;
  }
}
export function unlock() {
  if (!ctx) {
    try {
      ctx = new AudioContext();
      song = ctx.createGain();
      fx = ctx.createGain();
      song.connect(ctx.destination);
      fx.connect(ctx.destination);
      createAmbience();
      next = ctx.currentTime;
      setInterval(schedule, 110);
      ctx.onstatechange = schedule;
    } catch {
      ctx = null;
      return;
    }
  }
  sync();
}
export function sync(active = focused, menu = ducked) {
  focused = active;
  ducked = menu;
  if (!ctx) return;
  const on = active && !mix.mute;
  song.gain.setTargetAtTime(on ? (mix.music / 100) * (menu ? 0.24 : 0.78) : 0, ctx.currentTime, 0.04);
  fx.gain.setTargetAtTime(on ? mix.effects / 100 : 0, ctx.currentTime, 0.012);
  if (on && ctx.state !== 'running')
    ctx
      .resume()
      .then(schedule)
      .catch(() => {});
  if (!on && ctx.state === 'running') ctx.suspend().catch(() => {});
}
export function saveMix() {
  try {
    localStorage.setItem(key, JSON.stringify(mix));
  } catch {}
  sync();
}
let previous = -1;
export function cue(kind = 'pick') {
  if (!ctx || !focused || mix.mute || !mix.effects || ctx.currentTime - previous < 0.056) return;
  previous = ctx.currentTime;
  if (['step', 'grass', 'door'].includes(kind)) {
    const latch = kind === 'door',
      onTile = kind === 'step';
    voice(fx, latch ? 47 : onTile ? 34 : 30, ctx.currentTime, 0.096, latch ? 0.12 : 0.056, 'triangle');
    voice(
      fx,
      latch ? 55 : onTile ? 48 : 41,
      ctx.currentTime + (latch ? 0.118 : 0.04),
      0.072,
      latch ? 0.077 : 0.024,
    );
    return;
  }
  if (kind === 'bowl') {
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.1 : 1.54;
    for (let j = 0; j < 10; j++)
      voice(fx, [78, 71, 81, 74][j % 4], ctx.currentTime + delay + 0.024 * j, 0.13, 0.092, 'triangle');
  }
  const notes = {
    pick: [76],
    hello: [69, 76, 74],
    pet: [76, 81],
    place: [55, 62, 71],
    paint: [74, 78],
    remove: [62, 55],
    turn: [69, 74],
    photo: [79, 83, 86],
    lift: [76, 83],
    bowl: [46, 42, 40],
    undo: [67, 62],
  }[kind];
  notes.forEach((n, j) => voice(fx, n, ctx.currentTime + j * 0.051, 0.36 + j * 0.07, 0.136, 'triangle'));
}
window.addEventListener('pagehide', () => sync(false));

// Layered filtered noise and tuned calls use the effects bus. The music slider
// still controls both the ambient score and the record player's arrangement.
let soundSite = 0,
  climate = 0,
  hearth = false,
  stereo = false,
  disco = false,
  ambience;
export function environment(plot, relax) {
  soundSite = plot.site || 0;
  climate = plot.weather === 8 ? 0 : plot.weather || 0;
  hearth = relax && plot.items.some((p) => p.i === 111 && p.l !== 0);
  disco = plot.items.some((p) => p.v & 1 && [2324, 2352, 2353, 2354].includes(p.i));
  stereo = disco || plot.items.some((p) => p.v & 1 && ((relax && [143, 312].includes(p.i)) || p.i === 2358));
  tuneAmbience();
}

let gust = 0,
  showers = 0,
  covered = false,
  dark = false,
  previousMix = '';
export function weatherSound(w, inside) {
  climate = w.kind;
  gust = w.wind;
  showers = w.rain;
  covered = inside;
  dark = w.night > 0.58;
  const key = [climate, Math.round(gust * 12), Math.round(showers * 16), covered, dark].join('/');
  if (key !== previousMix) {
    previousMix = key;
    tuneAmbience();
  }
  if (
    !w.thunder ||
    !ctx ||
    !ambience ||
    !focused ||
    ctx.state !== 'running' ||
    mix.mute ||
    !mix.effects ||
    ducked
  )
    return;
  // A single distant roll follows the lightning. All voices use the effects bus.
  const src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain(),
    t = ctx.currentTime;
  src.buffer = ambience.buffer;
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(246, t);
  filter.frequency.exponentialRampToValueAtTime(54, t + 3.3);
  const peak = covered ? 0.37 : 0.63;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(peak, t + 0.17);
  gain.gain.linearRampToValueAtTime(peak * 0.33, t + 0.41);
  gain.gain.linearRampToValueAtTime(peak * 0.8, t + 0.84);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.7);
  src.connect(filter).connect(gain).connect(fx);
  src.start(t);
  src.stop(t + 3.8);
}
function tuneAmbience() {
  if (!ctx || !ambience) return;
  const frequency = [550, 740, 255, 1190, 830, 712, 520, 144, 421][soundSite];
  const level = [0.016, 0.086, 0.048, 0.022, 0.073, 0.042, 0.031, 0.075, 0.037][soundSite];
  const filter = showers > 0.02 ? 940 + showers * 1260 : gust > 0.25 ? 160 + gust * 344 : frequency;
  ambience.filter.frequency.setTargetAtTime(filter * (covered ? 0.55 : 1), ctx.currentTime, 0.33);
  ambience.gain.gain.setTargetAtTime(
    (level * (dark ? 0.62 : 1) + showers * 0.106 + gust * 0.118) * (covered ? 0.61 : 1),
    ctx.currentTime,
    0.28,
  );
}
function createAmbience() {
  const src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain();
  const buf = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate),
    data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++)
    data[i] =
      (Math.random() * 2 - 1) *
      (0.67 +
        0.24 * Math.cos((i / data.length) * 2 * Math.PI) +
        0.09 * Math.cos((i / data.length) * 6 * Math.PI));
  src.buffer = buf;
  src.loop = true;
  filter.type = 'lowpass';
  gain.gain.value = 0;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(fx);
  src.start();
  ambience = { filter, gain, buffer: buf };
  tuneAmbience();
  setInterval(() => {
    if (!focused || ctx.state !== 'running' || mix.mute || !mix.effects || ducked) return;
    const t = ctx.currentTime + 0.012;
    if (hearth && Math.random() < 0.44) voice(fx, 45 + Math.random() * 26, t, 0.061, 0.022, 'sawtooth');
    if (!dark && !climate && [0, 3, 4, 5, 6].includes(soundSite) && Math.random() < 0.027)
      for (let j = 0; j < 3; j++) voice(fx, [91, 94, 96][j] + soundSite, t + j * 0.14, 0.265, 0.013);
  }, 294);
}
