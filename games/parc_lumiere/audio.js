// The waltz streams locally. Short synthesized effects share a single bus.
const music = new Audio('art/waltz.mp3');
music.loop = true;
music.volume = 0.29;
let ctx,
  gain,
  wind,
  filter,
  source,
  muted = true,
  paused = false;
export function unlock(mute) {
  if (!ctx && globalThis.AudioContext) {
    ctx = new AudioContext();
    gain = ctx.createGain();
    gain.connect(ctx.destination);
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    wind = ctx.createGain();
    wind.gain.value = 0;
    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    source.connect(filter).connect(wind).connect(gain);
    source.start();
  }
  muted = mute;
  silence(paused);
}
export function silence(off) {
  paused = off;
  if (!ctx) return;
  gain.gain.value = muted || off ? 0 : 0.55;
  if (muted || off) {
    music.pause();
    ctx.suspend().catch(() => {});
  } else {
    ctx.resume().catch(() => {});
    if (music.paused) music.play().catch(() => {});
  }
}
export function fx(from, to, len = 0.16, volume = 0.16, type = 'sine') {
  if (!ctx || muted || paused) return;
  const osc = ctx.createOscillator(),
    env = ctx.createGain();
  const t = ctx.currentTime;
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + len);
  env.gain.setValueAtTime(0.001, t);
  env.gain.linearRampToValueAtTime(volume, t + 0.009);
  env.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(env).connect(gain);
  osc.start();
  osc.stop(t + len);
}
export function rush(a) {
  if (!ctx) return;
  const speed = a?.fair
    ? a.held
      ? 0.29
      : 0.11
    : a?.braking
      ? 0.15
      : a
        ? [0.42, 0.26, 0.19, 0.08, 0.14, 0.06][a.id]
        : 0;
  const amount = a ? 1 + Math.sin(a.t * 2.7) * 0.26 : 0;
  const t = ctx.currentTime;
  wind.gain.setTargetAtTime(speed * amount, t, 0.15);
  filter.frequency.setTargetAtTime((a?.fair ? 390 : a?.id === 4 ? 210 : 580) * amount + 100, t, 0.16);
  music.volume = a?.fair ? 0.24 : a?.id === 4 ? 0.04 : a?.id < 3 ? 0.13 : 0.29;
}
