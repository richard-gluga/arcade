import { SECTORS } from './content.js';
// Original generative score: three harmonic palettes, adaptive boss layers,
// synthesized drums and filtered bass. Audio starts only after a user gesture.
export class Soundtrack {
  constructor() { this.music = true; this.effects = true; this.active = false; this.sector = 0; this.boss = false; this.step = 0; this.next = 0; }
  unlock() {
    try {
      if (!this.context) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext; if (!Audio) return;
        this.context = new Audio(); const c = this.context;
        this.master = c.createGain(); this.master.gain.value = .35;
        const compressor = c.createDynamicsCompressor(); compressor.threshold.value = -16; compressor.ratio.value = 5; this.master.connect(compressor); compressor.connect(c.destination);
        this.musicBus = c.createGain(); this.musicBus.gain.value = .65; this.musicBus.connect(this.master); this.fxBus = c.createGain(); this.fxBus.gain.value = .6; this.fxBus.connect(this.master);
        this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        this.timer = setInterval(() => this.schedule(), 25);
      }
      if (this.context.state === 'suspended') void this.context.resume().catch(() => {});
    } catch {}
  }
  tone(freq, time, duration, type = 'sine', volume = .1, end = freq, bus = this.musicBus) {
    if (!this.context) return; const c = this.context, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, time); o.frequency.exponentialRampToValueAtTime(Math.max(20, end), time + duration);
    g.gain.setValueAtTime(.0001, time); g.gain.exponentialRampToValueAtTime(volume, time + .008); g.gain.exponentialRampToValueAtTime(.0001, time + duration); o.connect(g); g.connect(bus); o.start(time); o.stop(time + duration + .02); o.onended = () => { o.disconnect(); g.disconnect(); };
  }
  percussion(time, duration, volume, cutoff = 6000) {
    const c = this.context, n = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); n.buffer = this.noise; f.type = 'highpass'; f.frequency.value = cutoff; g.gain.setValueAtTime(volume, time); g.gain.exponentialRampToValueAtTime(.0001, time + duration); n.connect(f); f.connect(g); g.connect(this.musicBus); n.start(time); n.stop(time + duration); n.onended = () => { n.disconnect(); f.disconnect(); g.disconnect(); };
  }
  setActive(active) {
    if (active && !this.active && this.context) this.next = this.context.currentTime + .04;
    this.active = active;
    if (this.context) { this.musicBus.gain.setTargetAtTime(active && this.music ? .65 : 0, this.context.currentTime, .04); this.fxBus.gain.setTargetAtTime(this.effects ? .6 : 0, this.context.currentTime, .02); }
  }
  schedule() {
    if (!this.active || !this.music || !this.context || this.context.state !== 'running') return;
    const c = this.context, level = SECTORS[this.sector], beat = 60 / level.bpm / 4;
    if (this.next < c.currentTime - .2) this.next = c.currentTime + .03;
    while (this.next < c.currentTime + .12) {
      const s = this.step, t = this.next, bar = Math.floor(s / 16) % 4, root = level.root + [0, -3, 5, -5][bar], freq = n => 440 * 2 ** ((n - 69) / 12);
      if (s % 4 === 0) this.tone(140, t, .18, 'sine', .65, 38);
      if (s % 8 === 4) { this.percussion(t, .13, .2, 1100); this.tone(170, t, .11, 'triangle', .12, 90); }
      if (s % 2 === 0 || this.boss) this.percussion(t, s % 8 === 6 ? .1 : .035, s % 4 === 2 ? .055 : .025);
      if ([0, 3, 6, 8, 11, 14].includes(s % 16)) this.tone(freq(root), t, beat * 1.8, 'triangle', .28);
      const arp = this.sector === 0 ? [0, 7, 12, 15, 19, 12, 7, 3] : this.sector === 1 ? [0, 12, 7, 10, 15, 7, 12, 19] : [0, 7, 10, 14, 19, 14, 10, 7];
      if (s % 2 === 0 || this.boss) { const note = freq(root + 24 + arp[Math.floor(s / (this.boss ? 1 : 2)) % 8]); this.tone(note, t, beat * 2, 'sine', .07); this.tone(note, t + beat * 1.5, beat * 3, 'sine', .024); }
      if (s % 16 === 0) for (const n of [0, 7, 15]) this.tone(freq(root + 12 + n), t, beat * 14, 'sine', .05);
      this.step++; this.next += beat;
    }
  }
  fx(type) {
    if (!this.effects || !this.context || !this.active) return; const t = this.context.currentTime, bus = this.fxBus;
    if (['sling', 'gate', 'beacon'].includes(type)) { this.tone(type === 'sling' ? 140 : 350, t, .3, 'sine', .3, type === 'sling' ? 620 : 1100, bus); this.tone(700, t + .05, .2, 'triangle', .1, 180, bus); }
    if (type === 'shot') { if (t - (this.lastShot || 0) < .08) return; this.lastShot = t; this.tone(920, t, .07, 'triangle', .045, 260, bus); }
    else if (type === 'explosion') { this.tone(90, t, .22, 'sawtooth', .08, 25, bus); }
    else if (type === 'damage') this.tone(190, t, .25, 'sawtooth', .17, 40, bus);
    else if (type === 'power') [440, 554, 660, 880].forEach((f, i) => this.tone(f, t + i * .055, .18, 'sine', .13, f, bus));
    else if (type === 'nova') { this.tone(180, t, .8, 'sawtooth', .2, 22, bus); this.tone(1600, t, .65, 'sine', .1, 70, bus); }
    else if (type === 'dash') this.tone(100, t, .2, 'triangle', .15, 1200, bus);
    else if (type === 'warning') this.tone(330, t, .3, 'square', .04, 220, bus);
    else if (type === 'laser') this.tone(1200, t, .35, 'sawtooth', .1, 80, bus);
  }
}
