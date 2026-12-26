import { getLevel } from './levels.js';
// Original generative techno score. All instruments are synthesized locally.
export class Soundtrack {
  constructor() { this.music = true; this.effects = true; this.active = false; this.focused = false; this.phase = 0; this.levelId = 'reactor'; this.bossPhase = -1; this.overdrive = false; this.step = 0; }
  unlock() {
    try {
      if (!this.context) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return;
        this.context = new Context(); this.master = this.context.createGain(); this.master.gain.value = .48;
        const limiter = this.context.createDynamicsCompressor(); limiter.threshold.value = -16; limiter.ratio.value = 8;
        this.master.connect(limiter); limiter.connect(this.context.destination);
        this.musicGain = this.context.createGain(); this.effectsGain = this.context.createGain(); this.musicFilter = this.context.createBiquadFilter(); this.musicFilter.type = 'lowpass'; this.musicFilter.frequency.value = 16000; this.musicFilter.Q.value = .65; this.musicGain.connect(this.musicFilter); this.musicFilter.connect(this.master); this.effectsGain.connect(this.master); this.bus = this.effectsGain;
        this.noise = this.context.createBuffer(1, this.context.sampleRate, this.context.sampleRate);
        const data = this.noise.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        this.timer = setInterval(() => this.schedule(), 25);
      }
      void this.context.resume().catch(() => {});
    } catch { /* Audio is optional. */ }
  }
  tone(freq, when, length, volume, type = 'sine', end = freq) {
    if (!this.context) return;
    const o = this.context.createOscillator(), g = this.context.createGain(); o.type = type;
    o.frequency.setValueAtTime(freq, when); o.frequency.exponentialRampToValueAtTime(Math.max(20, end), when + length);
    g.gain.setValueAtTime(.001, when); g.gain.linearRampToValueAtTime(volume, when + .006); g.gain.exponentialRampToValueAtTime(.001, when + length);
    o.connect(g); g.connect(this.bus || this.master); o.start(when); o.stop(when + length + .02); o.onended = () => { o.disconnect(); g.disconnect(); };
  }
  hiss(when, length, volume, frequency) {
    const source = this.context.createBufferSource(), filter = this.context.createBiquadFilter(), gain = this.context.createGain();
    source.buffer = this.noise; filter.type = 'highpass'; filter.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, when); gain.gain.exponentialRampToValueAtTime(.001, when + length);
    source.connect(filter); filter.connect(gain); gain.connect(this.bus || this.master); source.start(when); source.stop(when + length); source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
  }
  setActive(active) { if (active && !this.active && this.context) this.next = this.context.currentTime + .025; this.active = active; const audible = active && this.music; if (this.musicGain && this.audible !== audible) { this.musicGain.gain.setTargetAtTime(audible ? 1 : 0, this.context.currentTime, .025); this.audible = audible; } }
  setFocus(focused) { if (this.focused === focused) return; this.focused = focused; if (this.musicFilter) this.musicFilter.frequency.setTargetAtTime(focused ? 950 : 16000, this.context.currentTime, .12); }
  schedule() {
    if (!this.context || !this.active || !this.music || this.context.state !== 'running') return;
    this.bus = this.musicGain;
    const now = this.context.currentTime; if (this.next < now) this.next = now + .015;
    while (this.next < now + .09) {
      const s = this.step % 16, bar = Math.floor(this.step / 16) % 8, t = this.next;
      const track = getLevel(this.levelId).music, root = track.roots[Math.floor(bar / 2)] * (this.bossPhase === 2 ? .8909 : 1) * (this.focused ? .75 : 1);
      if (track.kicks.includes(s)) { this.tone(155, t, .22, .9, 'sine', 42); this.hiss(t, .018, .16, 2500); }
      if (track.snares.includes(s)) { this.hiss(t, .13, .23, 1100); this.tone(180, t, .07, .1, 'triangle', 80); }
      if (s % 2 === 0 || this.phase > 1) this.hiss(t, s % 4 === 2 ? .1 : .027, s % 2 ? .045 : .095, 6200);
      if (track.bass.includes(s)) this.tone(root * (s === 14 ? 2 : 1), t, this.levelId === 'void' ? .25 : .14, this.levelId === 'void' ? .3 : .19, track.bassWave);
      const notes = track.notes;
      if (s % 2 === 0 || this.phase > 0) {
        const f = root * 4 * 2 ** (notes[(s + bar) % 8] / 12);
        this.tone(f, t, .11, this.overdrive ? .09 : this.levelId === 'foundry' ? .03 : .055, track.lead);
        this.tone(f, t + track.echo, .22, .025, 'sine');
      }
      if (s === 0) for (const semitone of [0, 7, 15]) this.tone(root * 2 * 2 ** (semitone / 12), t, 1.7, .025, 'triangle');
      if (this.phase === 3 && s % 4 === 2) this.tone(root * 8, t, .13, .045, 'square');
      if (this.bossPhase >= 1 && [3, 7, 10, 15].includes(s)) this.tone(root * 2, t, .09, .065, 'square', root);
      if (this.bossPhase === 2 && s >= 12) { this.hiss(t, .055, .11, 1700); this.tone(root * (s % 2 ? 6 : 4), t, .08, .06, 'sawtooth'); }
      if (this.levelId === 'glacier' && [7, 11, 15].includes(s)) this.hiss(t, .035, .055, 1900);
      if (this.levelId === 'glacier' && s % 4 === 2) this.tone(root * 12, t, .3, .04, 'sine');
      if (this.levelId === 'foundry' && [2, 7, 10, 15].includes(s)) { this.tone(root * 5.37, t, .11, .045, 'square', root * 2.11); this.hiss(t, .06, .07, 800); }
      if (this.levelId === 'void' && [1, 7, 11].includes(s)) { this.tone(root * 8, t, .55, .07, 'sine'); this.tone(root * 8, t + track.echo * 2, .6, .025, 'sine'); }
      this.step++; this.next += 60 / track.bpm / 4 / (this.focused ? .55 : 1);
    }
  }
  fx(type, data = {}) {
    if (!this.context || !this.effects) return;
    this.bus = this.effectsGain;
    const t = this.context.currentTime;
    if (type === 'enemyLock') this.tone(580, t, .13, .035, 'sine', 920);
    if (type === 'enemyVolley') { this.tone(240, t, .1, .035, 'sawtooth', 75); this.hiss(t, .045, .025, 1600); }
    if (type === 'enemyDiveLock') { this.tone(330, t, .2, .045, 'triangle', 660); this.tone(660, t + .12, .15, .035, 'sine', 990); }
    if (type === 'enemyDive') { this.hiss(t, .24, .055, 1200); this.tone(180, t, .2, .045, 'sawtooth', 65); }
    if (type === 'enemyMine') { this.tone(420, t, .14, .045, 'square', 160); this.tone(850, t + .1, .09, .025, 'sine', 600); }
    if (type === 'boost') { this.tone(80, t, .32, .17, 'sawtooth', 360); this.hiss(t, .4, .13, 650); this.tone(480, t + .08, .3, .06, 'sine', 960); }
    if (type === 'boostEnd') this.tone(220, t, .16, .04, 'triangle', 90);
    if (type === 'boostReady') { this.tone(440, t, .1, .045, 'triangle'); this.tone(880, t + .09, .15, .045, 'triangle'); }
    if (type === 'focus') { this.tone(1100, t, .5, .12, 'sine', 80); this.hiss(t, .32, .07, 2800); }
    if (type === 'focusEnd') this.tone(220, t, .28, .07, 'sine', 880);
    if (type === 'focusReady') { this.tone(660, t, .12, .05); this.tone(990, t + .1, .18, .05); }
    if (type === 'powerup') {
      const melodies = { prism: [660, 990, 1320], seeker: [220, 440, 880], aegis: [523, 784, 1046], chrono: [880, 660, 330], arc: [330, 990, 1980], nova: [110, 220, 440] };
      (melodies[data.type] || melodies.prism).forEach((f, i) => this.tone(f, t + i * .08, .24, .12, data.type === 'arc' ? 'sawtooth' : 'triangle'));
      if (data.type === 'nova') { this.hiss(t, .5, .25, 180); this.tone(90, t, .6, .25, 'sine', 25); }
    }
    if (type === 'shatter') { [880, 1320, 1980].forEach((f, i) => this.tone(f, t + i * .025, .18, .06, 'sine')); this.hiss(t, .12, .1, 4200); }
    if (type === 'vent') { this.hiss(t, .6, .22, 350); this.tone(90, t, .35, .17, 'sawtooth', 30); }
    if (type === 'rift') { this.tone(180, t, .36, .12, 'sine', 1400); this.tone(940, t + .09, .4, .08, 'triangle', 220); }
    if (type === 'riftWarning' || type === 'hazardWarning') this.tone(this.levelId === 'glacier' ? 1320 : this.levelId === 'foundry' ? 440 : 660, t, .14, .06, 'sine');
    if (type === 'shield') { this.tone(440, t, .24, .14, 'sine', 180); this.hiss(t, .1, .08, 3500); }
    if (type === 'missile') this.tone(280, t, .14, .035, 'sawtooth', 820);
    if (type === 'warning') { this.tone(880, t, .1, .09, 'square'); this.tone(880, t + .2, .1, .09, 'square'); }
    if (type === 'laser') { this.tone(1800, t, .32, .11, 'sawtooth', 150); this.hiss(t, .2, .12, 4000); }
    if (type === 'boss' || type === 'bossPhase') {
      this.tone(65, t, .8, .25, 'sawtooth', 35); this.hiss(t, .5, .18, 700);
      [0, .12, .24, .36].forEach((delay, i) => this.tone(180 - i * 22, t + delay, .12, .12, 'triangle', 50));
    }
    if (type === 'node' || type === 'mine') { this.hiss(t, .18, .17, 600); this.tone(350, t, .23, .12, 'triangle', 60); }
    if (type === 'core') { this.hiss(t, .9, .35, 100); this.tone(120, t, 1.1, .3, 'sawtooth', 22); }
    if (type === 'flap') this.tone(180, t, .09, .055, 'sine', 480);
    if (type === 'shot') this.tone(1250, t, .04, .018, 'triangle', 420);
    if (type === 'kill' || type === 'bossHit') { this.hiss(t, .08, .07, 1400); this.tone(140, t, .09, .07, 'sawtooth', 45); }
    if (type === 'gate') { this.tone(880, t, .11, .1, 'sine'); this.tone(1320, t + .07, .15, .07); }
    if (type === 'hit' || type === 'death') { this.hiss(t, .3, .22, 200); this.tone(140, t, .4, .2, 'sawtooth', 30); }
    if (['overdrive', 'core', 'win'].includes(type)) [0, 4, 7, 12, 19].forEach((n, i) => this.tone(330 * 2 ** (n / 12), t + i * .075, .4, .09, 'triangle'));
  }
}
