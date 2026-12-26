// Original 128 BPM score and effects, synthesized locally. No audio downloads.
export class Synth {
  constructor() { this.enabled = true; this.music = true; this.active = false; this.step = 0; this.sector = 1; this.combo = 1; this.voices = new Set(); this.notes = []; this.heat = 0; this.drop = false; this.ghosts = 0; }
  unlock() {
    try {
      if (!this.context) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return;
        const c = this.context = new Context(); this.master = c.createGain(); this.master.gain.value = .45;
        const compressor = c.createDynamicsCompressor(); compressor.threshold.value = -20; compressor.ratio.value = 6; this.master.connect(compressor); compressor.connect(c.destination);
        this.bus = c.createGain(); this.bus.connect(this.master); this.bus.gain.value = 0;
        this.delay = c.createDelay(.7); this.delay.delayTime.value = 60 / 128 * .75;
        const feedback = c.createGain(); feedback.gain.value = .28; const wet = c.createGain(); wet.gain.value = .22;
        this.delay.connect(feedback); feedback.connect(this.delay); this.delay.connect(wet); wet.connect(this.bus);
        this.noiseBuffer = c.createBuffer(1, c.sampleRate, c.sampleRate); const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        this.timer = setInterval(() => this.schedule(), 25); this.next = c.currentTime + .04;
      }
      if (this.enabled) void this.context.resume().catch(() => {});
      this.setActive(this.active);
    } catch { /* Audio is optional; a silent arena remains playable. */ }
  }
  setActive(active) {
    this.active = active;
    if (!this.context) return;
    const time = this.context.currentTime;
    this.bus.gain.cancelScheduledValues(time); this.bus.gain.setTargetAtTime(this.enabled && active ? 1 : 0, time, .035);
    if (!active || !this.enabled) this.next = time + .08;
  }
  setEnabled(enabled) {
    this.enabled = enabled;
    if (enabled) this.unlock();
    if (this.master) this.master.gain.setTargetAtTime(enabled ? .45 : 0, this.context.currentTime, .03);
    this.setActive(this.active);
  }
  tone(freq, time, duration, type = 'sine', volume = .15, end = freq, echo = false, output = this.bus) {
    if (!this.context) return;
    const c = this.context, osc = c.createOscillator(), gain = c.createGain(); osc.type = type;
    osc.frequency.setValueAtTime(freq, time); osc.frequency.exponentialRampToValueAtTime(Math.max(20, end), time + duration);
    gain.gain.setValueAtTime(.0001, time); gain.gain.exponentialRampToValueAtTime(Math.max(.0002, volume), time + .008); gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    osc.connect(gain); gain.connect(output); if (echo) gain.connect(this.delay);
    osc.start(time); osc.stop(time + duration + .03); this.voices.add(osc);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); this.voices.delete(osc); };
  }
  noise(time, duration, frequency, volume = .08, output = this.bus) {
    const c = this.context, source = c.createBufferSource(), filter = c.createBiquadFilter(), gain = c.createGain();
    source.buffer = this.noiseBuffer; filter.type = 'highpass'; filter.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, time); gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    source.connect(filter); filter.connect(gain); gain.connect(output); source.start(time); source.stop(time + duration);
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
  }
  schedule() {
    const c = this.context; if (!c || !this.enabled || !this.active || !this.music || c.state !== 'running') { if (c) this.next = c.currentTime + .06; return; }
    if (this.next < c.currentTime - .1) this.next = c.currentTime + .04;
    while (this.next < c.currentTime + .1) {
      const s = this.step % 64, beat = s % 16, t = this.next;
      if (s % 4 === 0) { this.tone(150, t, .24, 'sine', .7, 43); this.tone(500, t, .018, 'triangle', .07, 80); }
      if (s % 2 === 0) this.noise(t, s % 4 === 2 ? .11 : .035, 7000, s % 4 === 2 ? .07 : .04);
      if (s % 8 === 4) { this.noise(t, .11, 1300, .10); this.noise(t + .012, .06, 1500, .07); }
      const roots = [38, 38, 41, 36], root = roots[Math.floor(s / 16)], midi = n => 440 * 2 ** ((n - 69) / 12);
      if ([0, 3, 6, 8, 10, 14].includes(beat)) this.tone(midi(root), t + .015, .12, 'triangle', .21, midi(root - 1));
      const melody = [12, 19, 24, 15, 12, 22, 19, 24];
      if (s % 2 === 1 && (this.combo > 1 || this.sector > 1 || s % 4 === 1)) this.tone(midi(root + melody[Math.floor(s / 2) % 8]), t, .13, 'sine', .055, midi(root + melody[Math.floor(s / 2) % 8]), true);
      if (this.sector > 3 && beat === 15) this.noise(t, .06, 4000, .045);
      if (this.overdrive) {
        const pitch = midi(root + [24, 31, 36, 39, 36, 31, 27, 31][s % 8]);
        this.tone(pitch, t, .09, 'triangle', .05, pitch, true);
        if (s % 2) this.noise(t, .025, 9500, .025);
      } else if (this.tension && s % 8 === 6) this.tone(midi(root - 12), t, .19, 'sawtooth', .045, midi(root - 13));
      // Gameplay writes a bounded musical phrase; the sequencer performs it.
      // No collision, input or simulation clock waits for a beat.
      const note = this.notes.shift();
      if (note !== undefined) { const f = midi(root + 24 + [0, 3, 7, 10, 12, 15, 19, 22][note]); this.tone(f, t, .24, 'triangle', .08, f, true); }
      if (this.heat > .15 && s % 2 === 1) { this.noise(t, .035, 4200 + this.heat * 4000, .035 * this.heat); if (this.heat > .65 && s % 4 === 3) this.tone(midi(root + 12), t, .045, 'square', .025); }
      this.heat = Math.max(0, this.heat - .018);
      if (this.ghosts && s % 2 === 0) { const f = midi(root + [19, 24, 22, 15, 19, 27, 24, 22][Math.floor(s / 2) % 8]); this.tone(f, t, .32, 'sine', .045 + Math.min(3, this.ghosts) * .008, f, true); }
      if (this.drop && s % 4 === 0) { this.drop = false; this.tone(95, t, .8, 'sine', .65, 29); this.noise(t, .5, 3500, .08); }
      this.next += 60 / 128 / 4; this.step++;
    }
  }
  play(event, detail = {}) {
    if (event === 'sector') { this.notes = []; this.heat = 0; this.drop = false; this.step = 0; }
    if (event === 'pickup' && this.music && this.enabled) { this.notes.push(Math.max(0, Math.min(7, (detail.combo || 1) - 1))); this.notes = this.notes.slice(-8); }
    if (event === 'graze' && this.music && this.enabled) this.heat = Math.min(1, this.heat + .38);
    if (event === 'overdrive' && this.music && this.enabled) this.drop = true;
    if (event === 'death') { this.notes = []; this.drop = false; }
    if (!this.context || !this.enabled) return;
    const t = this.context.currentTime + .008, out = this.master;
    const tone = (f, dt, duration, type, v, end) => this.tone(f, t + dt, duration, type, v, end ?? f, false, out);
    if (event === 'pickup') { const f = 440 * 2 ** ((detail.combo || 1) / 12); tone(f, 0, .07, 'sine', .12); tone(f * 1.5, .055, .16, 'triangle', .07); }
    if (['return', 'revive'].includes(event)) [330, 440, 660, 880, 1320].forEach((f, i) => tone(f, i * .07, .4, 'sine', .08));
    if (event === 'last_chance') { tone(220, 0, .6, 'triangle', .1, 55); tone(55, .65, .5, 'sine', .18); }
    if (['reflect', 'conduct'].includes(event)) { tone(1760, 0, .25, 'sine', .08, 660); this.noise(t, .1, 5000, .04, out); }
    if (event === 'remix') [220, 330, 220].forEach((f, i) => tone(f, i * .16, .12, 'square', .04));
    if (event === 'blackout') tone(120, 0, .7, 'sawtooth', .035, 30);
    if (event === 'echo') { tone(1600, 0, .3, 'triangle', .08, 120); tone(65, .22, .65, 'sine', .3, 38); [330, 495, 660].forEach((f, i) => tone(f, .18 + i * .09, .38, 'sine', .08, f * 2)); this.noise(t + .2, .35, 3600, .055, out); }
    if (event === 'kill' && detail.ghost) [880, 1175, 1760].forEach((f, i) => tone(f, i * .055, .22, 'triangle', .07));
    if (event === 'phase') { tone(130, 0, .35, 'sawtooth', .075, 1500); this.noise(t, .3, 2400, .08, out); tone(70, .08, .32, 'sine', .3, 35); }
    if (event === 'kill') { this.noise(t, .3, 700, .13, out); tone(170, 0, .35, 'sawtooth', .08, 35); tone(50, 0, .3, 'sine', .28); }
    if (event === 'death') { tone(220, 0, .7, 'sawtooth', .1, 30); this.noise(t, .6, 900, .1, out); }
    if (['gate', 'clear', 'sector'].includes(event)) [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, i * .085, .28, 'triangle', .065));
    if (['shield', 'powerup'].includes(event)) { tone(800, 0, .2, 'sine', .1, 1500); tone(1200, .08, .3, 'sine', .07); }
    if (event === 'graze') tone(1500, 0, .055, 'sine', .04, 2100);
    if (event === 'armor') { this.noise(t, .15, 2800, .1, out); tone(360, 0, .18, 'square', .04, 120); }
    if (event === 'charged') [660, 880, 1320].forEach((f, i) => tone(f, i * .12, .18, 'sine', .06));
    if (event === 'overdrive') { tone(55, 0, .75, 'sine', .34, 32); this.noise(t, .5, 4200, .09, out); [220, 440, 660, 880].forEach((f, i) => tone(f, i * .055, .23, 'sawtooth', .025)); }
    if (event === 'loop') [330, 440, 554, 660, 880, 1320].forEach((f, i) => tone(f, i * .045, .3, 'triangle', .07));
    if (event === 'contract') [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .3, 'sine', .07));
    if (event === 'rush') [880, 1109, 1320].forEach((f, i) => tone(f, i * .07, .16, 'triangle', .05));
    if (event === 'wave') { tone(220, 0, .12, 'sine', .07); tone(220, .23, .12, 'sine', .07); }
  }
}
