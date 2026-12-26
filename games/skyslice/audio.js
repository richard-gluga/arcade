// Eight bars in D major. A second pass changes the melody and percussion.
const chords = [
  [47, 54, 62, 66, 69, 73],
  [43, 50, 59, 62, 66, 69],
  [38, 45, 57, 61, 66, 69],
  [45, 52, 59, 64, 69, 73],
  [47, 54, 57, 62, 66, 73],
  [42, 49, 57, 61, 64, 69],
  [43, 50, 59, 62, 66, 71],
  [45, 52, 61, 64, 69, 71],
];
const tune = [
  [78, 0, 81, 85, 0, 83, 81, 0],
  [78, 0, 0, 76, 74, 0, 73, 0],
  [69, 73, 0, 76, 78, 0, 0, 81],
  [80, 0, 76, 0, 73, 0, 0, 0],
  [73, 74, 0, 78, 0, 81, 0, 85],
  [83, 0, 81, 0, 76, 78, 0, 0],
  [74, 0, 71, 73, 74, 78, 0, 81],
  [76, 0, 0, 73, 69, 0, 0, 0],
];
const key = 'arcade.skyslice.mix.v1';
const frequency = (note) => 440 * 2 ** ((note - 69) / 12);

export function soundscape() {
  const mix = { music: 52, effects: 72, muted: false };
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    for (const k of ['music', 'effects'])
      if (saved?.[k] >= 0 && saved[k] <= 100 && Number.isInteger(saved[k])) mix[k] = saved[k];
    mix.muted = saved?.muted === true;
  } catch {}
  let ctx,
    main,
    music,
    effects,
    echo,
    noise,
    timer,
    beat = 0,
    next = 0,
    quiet = true,
    blocked = false;
  let lastBounce = -1,
    level = 1,
    zone = -1;
  const voices = new Set();

  function connect() {
    ctx = new AudioContext();
    const gain = (destination) => {
      const node = ctx.createGain();
      node.connect(destination);
      return node;
    };
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.ratio.value = 5;
    compressor.connect(ctx.destination);
    main = gain(compressor);
    music = gain(main);
    effects = gain(main);
    echo = ctx.createDelay();
    echo.delayTime.value = 0.45;
    const feedback = gain(echo);
    feedback.gain.value = 0.26;
    echo.connect(feedback);
    const wet = gain(music);
    wet.gain.value = 0.31;
    echo.connect(wet);
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    update();
  }

  function play(bus, wave, hz, end, when, length, volume, attack = 0.007, send = false) {
    if (!ctx || blocked || mix.muted || voices.size >= 48) return;
    const t = Math.max(when, ctx.currentTime),
      v = ctx.createGain();
    let source, filter;
    if (wave === 'noise') {
      source = ctx.createBufferSource();
      source.buffer = noise;
      filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(hz, t);
      filter.frequency.exponentialRampToValueAtTime(end, t + length);
      source.connect(filter).connect(v);
    } else {
      source = ctx.createOscillator();
      source.type = wave;
      source.frequency.setValueAtTime(hz, t);
      if (end !== hz) source.frequency.exponentialRampToValueAtTime(end, t + length);
      source.connect(v);
    }
    v.gain.setValueAtTime(0.0001, t);
    v.gain.linearRampToValueAtTime(volume, t + attack);
    v.gain.exponentialRampToValueAtTime(0.0001, t + length);
    v.connect(bus);
    if (send) v.connect(echo);
    voices.add(source);
    source.onended = () => {
      voices.delete(source);
      source.disconnect();
      filter?.disconnect();
      v.disconnect();
    };
    source.start(t);
    source.stop(t + length + 0.01);
  }

  function arrange(t, n) {
    const bar = Math.floor(n / 8) % 8,
      k = n % 8,
      lift = n % 128 >= 64;
    const chord = chords[bar];
    const transpose = [0, 5, -2, 3][zone] || 0;
    const note = (pitch, wave, length, volume, attack, send) => {
      const hz = frequency(pitch + transpose);
      play(music, wave, hz, hz, t, length, volume, attack, send);
    };
    if (zone === 0 && k === 6) note(chord[3] + 24, 'sine', 1.8, 0.034, 0.02, true);
    if (zone === 1 && k % 2) note(chord[2 + (k % 4)] + 12, 'triangle', 0.25, 0.047, 0.004, true);
    if (zone === 2 && k % 2 === 0) note(chord[0] - 12, 'triangle', 0.22, 0.12, 0.005);
    if (zone === 3 && k === 2) note(chord[5] + 19, 'sine', 2.3, 0.052, 0.3, true);
    if (k === 0) {
      for (const p of chord.slice(2)) {
        note(p, 'sine', 3.5, 0.063, 0.38);
        note(p + 0.055, 'triangle', 2.9, 0.025, 0.4);
      }
    }
    if (k === 0 || k === 4 || k === 7)
      note(chord[k === 7 ? 1 : 0] - 12, 'triangle', k === 7 ? 0.4 : 1.55, 0.17, 0.018);
    const index = [2, 3, 4, 5, 3, 4, 2, 4][lift ? 7 - k : k];
    note(chord[index] + 12, 'sine', 0.61, 0.046, 0.01, true);
    const melody = tune[(bar + (lift ? 4 : 0)) % 8][k];
    if (melody) note(melody, 'triangle', 0.88, 0.068, 0.025, true);
    if (k === 0 || k === 4 || (k === 3 && lift)) play(music, 'sine', 125, 43, t, 0.32, 0.19);
    if (k % 4 === 2) play(music, 'noise', 2800, 800, t, 0.23, 0.091);
    if (k % 2 || level >= 5) play(music, 'noise', 8200, 6000, t, 0.095, 0.048);
  }

  function schedule() {
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (next < now - 0.07) next = now;
    while (next < now + 0.135) {
      arrange(next, beat++);
      next += 30 / (98 + Math.floor((level - 1) / 3) * 4);
    }
  }

  function update() {
    if (!ctx) return;
    const off = blocked || mix.muted;
    main.gain.setTargetAtTime(off ? 0 : 0.84, ctx.currentTime, 0.01);
    effects.gain.setTargetAtTime(mix.effects / 100, ctx.currentTime, 0.014);
    music.gain.setTargetAtTime((mix.music / 100) * (quiet ? 0.23 : 1), ctx.currentTime, 0.07);
    if (off || quiet || !mix.music) {
      clearInterval(timer);
      timer = null;
    } else if (!timer) {
      schedule();
      timer = setInterval(schedule, 60);
    }
    if (blocked && ctx.state === 'running') void ctx.suspend().catch(() => {});
    if (!blocked && ctx.state === 'suspended') void ctx.resume().catch(() => {});
  }

  function cue(name, variant = 0) {
    if (!ctx || blocked || mix.muted || !mix.effects) return;
    const t = ctx.currentTime;
    const fx = (wave, hz, end, len, vol, delay = 0) => play(effects, wave, hz, end, t + delay, len, vol);
    const chime = (pitch, delay, vol = 0.16) => {
      const hz = frequency(pitch);
      fx('sine', hz, hz, 0.68, vol, delay);
      fx('sine', hz * 2.004, hz * 2, 0.19, vol * 0.34, delay);
    };
    if (name === 'bounce' && t - lastBounce > 0.105) {
      lastBounce = t;
      const f = frequency([74, 81, 78, 76, 85, 83, 69][variant % 7]);
      fx('sine', f, f * 0.82, 0.14, 0.082);
    }
    if (name === 'reward' || name === 'pickup')
      [74, 81, 86].forEach((n, i) => chime(n, 0.04 + i * 0.075, 0.1));
    if (name === 'combo')
      [69, 74, 78, 81, 86, 90].slice(0, 2 + variant).forEach((n, i) => chime(n, i * 0.056, 0.09));
    if (name === 'warp') fx('sine', 360, 1120, 0.2, 0.13);
    if (name === 'shield') fx('triangle', 240, 860, 0.24, 0.2);
    if (name === 'turn') fx('sine', 420, 770, 0.1, 0.13);
    if (name === 'cut') {
      fx('noise', 1400, 8400, 0.23, 0.25);
      fx('triangle', 270, 1040, 0.21, 0.14);
    }
    if (name === 'split') {
      chime(74, 0);
      chime(81, 0.07);
    }
    if (name === 'tick') fx('sine', variant < 3 ? 988 : 740, 525, 0.14, 0.12);
    if (name === 'finish') [81, 76, 74, 69, 62].forEach((n, i) => chime(n, i * 0.12));
    if (name === 'stars')
      [83, 86, 90, 93, 95, 98].slice(0, variant + 1).forEach((n, i) => chime(n, 0.1 + i * 0.085, 0.12));
    if (name === 'capture') {
      const root = [69, 71, 74, 76, 78][Math.max(0, Math.min(4, variant - 1))];
      chime(root, 0);
      chime(root + 12, 0.085, 0.11);
      fx('sine', 135, 64, 0.2, 0.21);
    }
    if (name === 'break') {
      fx('noise', 7200, 340, 0.39, 0.46);
      fx('triangle', 255, 48, 0.45, 0.32);
    }
    if (name === 'slow') {
      fx('noise', 2300, 190, 0.48, 0.18);
      [86, 81, 78, 74].forEach((n, i) => chime(n, i * 0.075));
    }
    if (name === 'clear' || name === 'lost') {
      const line = name === 'clear' ? [62, 66, 69, 74, 78, 81, 86] : [66, 62, 59, 54];
      line.forEach((n, i) => chime(n, 0.15 + i * 0.115, 0.18));
    }
  }
  return {
    mix,
    cue,
    unlock() {
      try {
        if (!ctx && !mix.muted) connect();
        if (ctx?.state === 'suspended' && !blocked) void ctx.resume().catch(() => {});
      } catch {
        ctx = null;
      }
    },
    set(k, value) {
      mix[k] = value;
      try {
        localStorage.setItem(key, JSON.stringify(mix));
      } catch {}
      this.unlock();
      update();
    },
    scene(silence, menu, stage, region) {
      zone = region;
      blocked = silence;
      quiet = menu;
      level = Math.min(12, stage);
      update();
    },
  };
}
