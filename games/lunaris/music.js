// Earthrise • 62.5 bpm in 4/4. Each line of the score spans two bars.
// The bass moves independently of the four upper string parts.
const eighth = 0.48;
const harmony = {
  D: [38, 45, 54, 57, 64],
  'A/C#': [37, 45, 52, 59, 64],
  Bm: [35, 42, 50, 57, 61],
  G: [31, 43, 50, 59, 62],
  'D/F#': [30, 45, 50, 57, 64],
  Em: [40, 47, 55, 59, 66],
  A: [33, 45, 52, 57, 61],
  'Asus4': [33, 45, 52, 59, 62],
  'F#m7': [30, 42, 52, 57, 61],
  'Gmaj7/D': [38, 43, 50, 59, 66],
  C: [36, 43, 52, 59, 62],
  'Bm/A': [33, 47, 54, 59, 62],
};
// [eighth, MIDI key, optional touch]. Leave room for the reflections to answer.
// prettier-ignore
const phrases = [
  // The first sunrise
  ['D',       [[0, 57], [1, 62, 0.7], [3, 66], [7, 64, 0.8], [10, 69, 0.76], [13, 66, 0.55]]],
  ['A/C#',    [[1, 64], [6, 61, 0.7], [8, 59, 0.65], [12, 57, 0.56]]],
  ['Bm',      [[0, 54], [3, 59, 0.84], [5, 62], [10, 66, 0.75], [13, 69, 0.48]]],
  ['G',       [[1, 67, 0.85], [5, 66, 0.8], [8, 62], [14, 59, 0.5]]],
  ['D/F#',    [[0, 57, 0.68], [3, 62], [6, 66, 0.86], [9, 73, 0.62], [11, 74, 0.76]]],
  ['Em',      [[2, 71, 0.8], [6, 69, 0.7], [10, 67, 0.8], [14, 62, 0.45]]],
  ['G',       [[1, 59, 0.65], [4, 62], [9, 69, 0.82], [12, 66, 0.62]]],
  ['Asus4',   [[0, 64], [4, 62, 0.75], [11, 57, 0.48]]],

  // Shadow across the plain
  ['Bm',      [[2, 50, 0.8], [6, 57], [7, 61, 0.5], [10, 62, 0.86]]],
  ['F#m7',    [[1, 61, 0.8], [8, 57, 0.73]]],
  ['G',       [[0, 55], [4, 62, 0.74], [9, 66, 0.83], [13, 67, 0.64]]],
  ['D',       [[3, 66, 0.68], [7, 64, 0.6], [11, 57, 0.54]]],
  ['C',       [[0, 55, 0.85], [3, 60], [5, 64, 0.8], [10, 71, 0.65], [13, 69, 0.46]]],
  ['G',       [[2, 67, 0.8], [8, 62, 0.76], [10, 59, 0.56]]],
  ['Em',      [[0, 52], [4, 59, 0.78], [7, 64, 0.73], [12, 66, 0.56]]],
  ['Asus4',   [[0, 64, 0.72], [5, 59, 0.65]]],

  // Above the rim
  ['Gmaj7/D', [[0, 62, 0.82], [2, 66, 0.65], [3, 69], [7, 71, 0.9], [11, 74, 0.68]]],
  ['A',       [[1, 73, 0.85], [6, 71, 0.6], [8, 69], [12, 64, 0.62]]],
  ['Bm',      [[0, 62, 0.78], [3, 66, 0.9], [6, 69, 0.86], [9, 76, 0.52], [11, 74, 0.76], [14, 71, 0.5]]],
  ['Bm/A',    [[3, 69], [6, 66, 0.7], [12, 62, 0.62]]],
  ['G',       [[0, 59], [2, 62, 0.7], [4, 67, 0.9], [9, 74, 0.76], [12, 78, 0.46]]],
  ['D/F#',    [[0, 76, 0.67], [3, 74, 0.8], [8, 69], [11, 66, 0.65]]],
  ['Em',      [[1, 67, 0.74], [5, 71, 0.86], [8, 69, 0.63], [11, 64, 0.85]]],
  ['A',       [[1, 61, 0.68], [6, 57, 0.7], [12, 52, 0.46]]],

  // The way home
  ['Bm',      [[0, 54, 0.7], [3, 62, 0.78], [9, 61, 0.66]]],
  ['G',       [[2, 59, 0.92], [6, 57, 0.63], [9, 55, 0.78]]],
  ['D',       [[0, 50], [5, 57, 0.7], [8, 64, 0.76], [12, 66, 0.5]]],
  ['A/C#',    [[3, 64, 0.8], [9, 57, 0.5]]],
  ['C',       [[0, 52, 0.64], [2, 55, 0.82], [5, 62, 0.67], [11, 64, 0.62]]],
  ['G',       [[1, 62, 0.8], [7, 59, 0.77], [11, 57, 0.58]]],
  ['Asus4',   [[0, 52, 0.75], [4, 59, 0.58], [7, 62, 0.76], [12, 64, 0.52]]],
  ['A',       [[1, 61, 0.72], [6, 57, 0.56]]],
];

// A diffuse stereo tail with a short pre-delay, progressively darker reflections
// and no samples or networking. Generate the impulse just once per audio context.
function hall(ctx) {
  const rate = ctx.sampleRate;
  const buffer = ctx.createBuffer(2, Math.floor(rate * 3.8), rate);
  let seed = 7123;
  const decay = Math.exp(-1.65 / rate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let tail = 1,
      air = 0;
    for (let i = Math.floor(rate * 0.032); i < data.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      air += (seed / 2147483648 - 1 - air) * (0.09 + 0.48 * tail);
      data[i] = air * tail;
      tail *= decay;
    }
  }
  return buffer;
}

export function createScore(ctx, output) {
  function gain(value, to) {
    const node = ctx.createGain();
    node.gain.value = value;
    node.connect(to);
    return node;
  }
  function lowpass(hz, to) {
    const node = ctx.createBiquadFilter();
    node.type = 'lowpass';
    node.frequency.value = hz;
    node.Q.value = -4;
    node.connect(to);
    return node;
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = hall(ctx);
  reverb.connect(gain(0.92, output));
  const echo = ctx.createDelay(1);
  echo.delayTime.value = eighth * 1.5;
  const returns = lowpass(2100, output);
  echo.connect(returns);
  returns.connect(gain(0.31, echo));
  returns.connect(reverb);

  function layer(wet, repeat = 0) {
    const node = gain(1, output);
    node.connect(gain(wet, reverb));
    if (repeat) node.connect(gain(repeat, echo));
    return node;
  }
  const strings = layer(0.87),
    keys = layer(0.86, 0.27),
    bass = layer(0.14);
  const motion = layer(0.46, 0.19),
    halo = layer(1.38, 0.31);
  const warmth = lowpass(1550, strings);
  function wave(partials) {
    const imaginary = Float32Array.of(0, ...partials);
    return ctx.createPeriodicWave(new Float32Array(imaginary.length), imaginary);
  }
  const velvet = wave([
    1, 0.48, 0.29, 0.15, 0.12, 0.088, 0.078, 0.054, 0.043, 0.041, 0.037, 0.032, 0.022, 0.026, 0.02, 0.018,
    0.014, 0.01,
  ]);
  const bow = wave([
    1, 0.28, 0.2, -0.13, 0.096, 0.07, -0.05, 0.047, 0.042, 0.032, 0.027, -0.022, 0.018, 0.017, -0.012, 0.011,
  ]);
  const cello = wave([1, 0.52, 0.2, 0.08, 0.038]);
  const felt = wave([1, 0.34, 0.17, -0.08, 0.039, 0.025]);
  const hammer = wave([0.1, 0.38, 0.57, 0.26, -0.28, 0.16, 0.13, 0.06, -0.045]);
  const glass = wave([1, 0.13, 0.035, 0.084, 0.037, 0.013, 0.018]);
  const wire = wave([1, 0.29, 0.44, 0.12, 0.23, -0.13, 0.092, 0.061, 0.063, 0.026, 0.051, 0.028]);

  // Share pan positions. Only the oscillators and envelopes are per note.
  function pan(value, bus) {
    const node = ctx.createStereoPanner();
    node.pan.value = value;
    node.connect(bus);
    return node;
  }
  const desks = [-0.73, 0.48, -0.34, 0.77].map((p) => [pan(p, warmth), pan(-p * 0.85, warmth)]);
  const piano = [-0.29, -0.12, 0.18, 0.32].map((p) => pan(p, keys));
  const stars = [pan(-0.64, halo), pan(0.64, halo)];
  const plucks = [pan(-0.37, motion), pan(0.37, motion)];

  // A key has a resonating body, a second slightly stretched string and a
  // much shorter hammer sound. The bowed voices drift apart as they swell.
  function note(bus, shape, midi, time, level, attack, length, cents = 0, drift = 0, hold = 0) {
    const osc = ctx.createOscillator();
    osc.setPeriodicWave(shape);
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    osc.detune.setValueAtTime(cents, time);
    if (drift) osc.detune.linearRampToValueAtTime(cents + drift, time + length);
    const env = gain(0, bus);
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(level, time + attack);
    if (hold) {
      env.gain.linearRampToValueAtTime(level * 0.75, time + hold);
      env.gain.linearRampToValueAtTime(0, time + length);
    } else {
      env.gain.exponentialRampToValueAtTime(level * 0.001, time + length);
    }
    osc.connect(env);
    osc.onended = () => {
      osc.disconnect();
      env.disconnect();
    };
    osc.start(time);
    osc.stop(time + length);
  }

  let step = 0,
    next = ctx.currentTime + 0.04;
  function play(t) {
    const i = step % 16,
      phrase = Math.floor(step / 16);
    const [name, melody] = phrases[phrase % phrases.length];
    const [root, ...parts] = harmony[name];
    const section = Math.floor(phrase / 8) % 4;
    const alternate = Math.floor(phrase / phrases.length) % 2;
    const strength = [1, 0.83, 1.08, 0.86][section];
    if (i === 0) {
      note(bass, cello, root, t, 0.102 * strength, 0.92, 8.75, 0, 0, 6.35);
      parts.forEach((pitch, k) => {
        const [left, right] = desks[k];
        const weight = strength * (0.067 - 0.005 * k);
        const entry = t + 0.09 * k;
        note(left, velvet, pitch, entry, weight, 1.86 + 0.28 * k, 10.3, -5, 4, 6.37);
        note(right, bow, pitch, entry, weight * 0.81, 2.53 + 0.09 * k, 9.74, 2, 5, 6.03);
      });
    }
    for (const [offset, pitch, touch = 1] of melody) {
      if (i !== offset) continue;
      const bus = piano[Math.max(0, Math.min(3, Math.floor((pitch - 48) / 8)))];
      const time = t + (i % 2 ? 0.026 : 0.006);
      const level = 0.13 * touch * (pitch > 70 ? 0.78 : 1);
      note(bus, felt, pitch, time, level, 0.013, 4.8);
      note(bus, glass, pitch, time + 0.007, level * 0.43, 0.04, 5.9, 4, -2);
      note(bus, hammer, pitch, time, level * 0.51, 0.004, 0.54, 9, -11);
    }
    // Quiet plucked ostinato on excursions, with a different answer each pass.
    const pattern = (phrase + alternate) % 2 ? [0, 2, 1, 3, 2, 1] : [0, 1, 2, 3, 1, 2];
    const accent = [0, 3, 6, 8, 11, 14].indexOf(i);
    if (accent >= 0 && motion.gain.value > 0.001) {
      const pitch = parts[pattern[accent]];
      const bus = plucks[accent % 2];
      const level = accent % 3 ? 0.082 : 0.114;
      note(bus, wire, pitch, t, level, 0.008, 1.41, 5, -6);
      note(bus, glass, pitch + 12, t, level * 0.48, 0.014, 1.98);
      if (i === 0 || i === 8) note(motion, cello, root, t, 0.134, 0.048, 1.66);
    }
    if (i === 2 || (i === 9 && (phrase + alternate) % 4 !== 3)) {
      const pitch = parts[(phrase + alternate + (i === 2 ? 1 : 2)) % 4] + 12;
      const bus = stars[Number(i === 2)];
      note(bus, glass, pitch, t, 0.061, 1.67, 6.4, -4, 6, 2.6);
      note(bus, glass, pitch + 12, t, 0.023, 1.45, 5.4, 7, -7, 2.25);
      // A faint harmonic just as the swell reaches its crest.
      if (i === ((phrase + alternate) % 2 ? 9 : 2))
        note(bus, wire, pitch + 12, t + 1.43, 0.016, 0.09, 3.7, 3, -3);
    }
  }

  let previous;
  function arrange(night, travel, space) {
    if (previous && previous[0] === night && previous[1] === travel && previous[2] === space) return;
    const now = ctx.currentTime;
    const blend = (param, value) => {
      if (!previous) param.value = value;
      else param.setTargetAtTime(value, now, 1.15);
    };
    blend(warmth.frequency, 2700 - 1800 * night + 760 * space);
    blend(keys.gain, 1 - 0.24 * night - 0.34 * space);
    blend(strings.gain, 1 - 0.24 * night - 0.25 * space);
    blend(motion.gain, travel * (1 - 0.48 * space));
    blend(halo.gain, Math.max(0.2 + 0.75 * night, 1.19 * space));
    previous = [night, travel, space];
  }
  // The clock belongs to the audio context. Never catch up by playing a burst
  // of old notes after the tab was suspended or the music slider was at zero.
  function schedule(until) {
    if (next < ctx.currentTime) {
      if (ctx.currentTime - next > 2) step += (16 - (step % 16)) % 16;
      next = ctx.currentTime + 0.04;
    }
    while (next < until) {
      play(next);
      step++;
      next += eighth;
    }
  }
  return { arrange, schedule };
}
