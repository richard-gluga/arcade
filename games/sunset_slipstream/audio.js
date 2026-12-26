import { SOUNDTRACKS, musicEvents, stepSeconds } from "./music-scores.js";
import { MusicSynth } from "./music-synth.js";
const KEY = "sunset-slipstream:audio:v1";
const defaults = { muted: false, music: 0.45, effects: 0.65 };
export class RacingAudio {
  constructor() {
    this.settings = { ...defaults };
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s) {
        this.settings = { muted: s.muted === true, music: Number.isFinite(s.music) ? Math.max(0, Math.min(1, s.music)) : 0.45, effects: Number.isFinite(s.effects) ? Math.max(0, Math.min(1, s.effects)) : 0.65 };
      }
    } catch {
    }
    this.ctx = null;
    this.active = false;
    this.voices = 0;
    this.step = 0;
    this.next = 0;
    this.timer = null;
    this.track = 0;
    this.finalLap = false;
    this.switches = 0;
    this.gear = 0;
    this.surface = 0;
    this.skid = 0;
  }
  async unlock() {
    if (this.unavailable) return;
    try {
      if (!this.ctx) {
        const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!AC) {
          this.unavailable = true;
          return;
        }
        this.ctx = new AC();
        const c = this.ctx;
        this.master = c.createGain();
        this.master.gain.value = 0;
        this.master.connect(c.destination);
        this.music = c.createGain();
        this.effects = c.createGain();
        this.music.connect(this.master);
        this.effects.connect(this.master);
        this.synth = new MusicSynth(c, this.music);
        this.synth.tempo(SOUNDTRACKS[this.track].bpm);
        this.engine = c.createOscillator();
        this.engine.type = "sawtooth";
        this.engineGain = c.createGain();
        this.engineGain.gain.value = 0;
        const filter = c.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 220;
        this.engine.connect(filter);
        filter.connect(this.engineGain);
        this.engineGain.connect(this.effects);
        this.engine.start();
        const buffer = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), data = buffer.getChannelData(0);
        let seed = 92813;
        for (let i = 0; i < data.length; i++) {
          seed = seed * 16807 % 2147483647;
          data[i] = seed / 1073741824 - 1;
        }
        this.roadNoise = c.createBufferSource();
        this.roadNoise.buffer = buffer;
        this.roadNoise.loop = true;
        this.roadFilter = c.createBiquadFilter();
        this.roadFilter.type = "lowpass";
        this.roadGain = c.createGain();
        this.roadGain.gain.value = 0;
        this.roadNoise.connect(this.roadFilter);
        this.roadFilter.connect(this.roadGain);
        this.roadGain.connect(this.effects);
        this.roadNoise.start();
        this.tires = c.createOscillator();
        this.tires.type = "triangle";
        this.tireGain = c.createGain();
        this.tireGain.gain.value = 0;
        this.tires.connect(this.tireGain);
        this.tireGain.connect(this.effects);
        this.tires.start();
        this.squealFilter = c.createBiquadFilter();
        this.squealFilter.type = "bandpass";
        this.squealFilter.Q.value = 0.8;
        this.squealNoise = c.createGain();
        this.squealNoise.gain.value = 0.45;
        this.roadNoise.connect(this.squealFilter);
        this.squealFilter.connect(this.squealNoise);
        this.squealNoise.connect(this.tireGain);
        this.analyser = c.createAnalyser();
        this.master.connect(this.analyser);
      }
      if (this.ctx.state === "suspended") await this.ctx.resume();
    } catch {
      this.unavailable = true;
      this.active = false;
      try {
        void this.ctx?.close().catch(() => {
        });
      } catch {
      }
      this.ctx = null;
      this.synth = null;
    }
  }
  setTrack(id, { force = false, offset = 0 } = {}) {
    if (!Number.isInteger(id) || !SOUNDTRACKS[id] || id === this.track && !force) return false;
    this.synth?.stop(0.06);
    this.track = id;
    this.switches++;
    this.step = Math.floor(Math.max(0, Number.isFinite(offset) ? offset : 0) / stepSeconds(SOUNDTRACKS[id])) % 512;
    this.next = (this.ctx?.currentTime || 0) + 0.065;
    this.synth?.tempo(SOUNDTRACKS[id].bpm);
    return true;
  }
  set(key, value) {
    if (!Object.hasOwn(defaults, key)) return;
    const n = Number(value);
    if (key !== "muted" && !Number.isFinite(n)) return;
    this.settings[key] = key === "muted" ? !!value : Math.max(0, Math.min(1, n));
    try {
      localStorage.setItem(KEY, JSON.stringify(this.settings));
    } catch {
    }
    this.mix();
    this.transport();
  }
  mix() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.active && !this.settings.muted ? 0.65 : 0, t, 0.025);
    this.music.gain.setTargetAtTime(this.settings.music, t, 0.03);
    this.effects.gain.setTargetAtTime(this.settings.effects, t, 0.03);
  }
  transport() {
    const enabled = this.active && !this.settings.muted && this.settings.music > 0 && this.ctx?.state === "running";
    if (enabled && !this.timer) {
      this.next = this.ctx.currentTime + 0.025;
      this.timer = setInterval(() => this.schedule(), 40);
      this.schedule();
    } else if (!enabled && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
      this.synth?.stop();
    }
  }
  update(enabled, driving = false, speed = 0, boost = false, voice = 1, slip = 0, offroad = false, zone = 0) {
    this.active = !!enabled && !!this.ctx;
    this.transport();
    if (this.ctx) {
      this.mix();
      const gear = driving ? Math.min(5, Math.floor(speed / 2100) + 1) : 0;
      if (this.gear && gear && gear !== this.gear && this.active) this.play("shift");
      this.gear = gear;
      this.surface = driving && offroad ? zone + 1 : 0;
      this.skid = driving && !offroad && speed > 1600 ? Math.min(1, Math.max(0, slip - 0.1) / 0.65) * Math.min(1, speed / 5e3) : 0;
      this.roadFilter.frequency.setTargetAtTime(offroad ? zone === 4 ? 800 : zone === 1 ? 1900 : 1200 : 450, this.ctx.currentTime, 0.08);
      this.roadGain.gain.setTargetAtTime(driving ? Math.min(1, speed / 9e3) * (offroad ? 0.1 : 0.014) : 0, this.ctx.currentTime, 0.06);
      this.tires.frequency.setTargetAtTime(690 + this.skid * 650 + speed * 0.025 + Math.sin(this.ctx.currentTime * 27) * this.skid * 32, this.ctx.currentTime, 0.045);
      this.squealFilter.frequency.setTargetAtTime(1100 + this.skid * 1800, this.ctx.currentTime, 0.06);
      this.tireGain.gain.setTargetAtTime(this.skid * 0.1, this.ctx.currentTime, this.skid ? 0.045 : 0.09);
      this.engine.frequency.setTargetAtTime((45 + Math.min(3200, Math.max(0, speed - (gear - 1) * 2100)) / 15 + gear * 6 + (boost ? 25 : 0)) * voice, this.ctx.currentTime, 0.08);
      this.engineGain.gain.setTargetAtTime(driving ? 0.035 + Math.min(speed, 18e3) / 5e5 + slip * 0.012 : 0, this.ctx.currentTime, 0.08);
    }
  }
  note(freq, time, length, volume, type = "triangle", bus = this.effects) {
    if (!this.ctx || this.voices > 35) return;
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, time);
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(volume, time + 8e-3);
    g.gain.exponentialRampToValueAtTime(1e-4, time + length);
    o.connect(g);
    g.connect(bus);
    o.start(time);
    o.stop(time + length + 0.02);
    this.voices++;
    o.onended = () => {
      o.disconnect();
      g.disconnect();
      this.voices--;
    };
  }
  schedule() {
    if (!this.active || !this.ctx || this.ctx.state !== "running" || this.settings.muted || this.settings.music === 0) return;
    const song = SOUNDTRACKS[this.track], seconds = stepSeconds(song), c = this.ctx;
    if (this.next < c.currentTime - 0.15) this.next = c.currentTime + 0.02;
    while (this.next < c.currentTime + 0.12) {
      const i = this.step++, time = this.next + (i % 2 ? song.swing * seconds : 0);
      for (const event of musicEvents(song, i, this.finalLap)) this.synth.play(event, time);
      this.next += seconds;
    }
  }
  play(kind) {
    if (!this.ctx || !this.active || this.settings.muted) return;
    const t = this.ctx.currentTime;
    if (kind === "shift") {
      this.note(90, t, 0.09, 0.035, "sawtooth", this.effects);
      this.note(150, t + 0.035, 0.06, 0.018, "triangle", this.effects);
    } else if (kind === "draft-ready") {
      [660, 880, 1320].forEach((f, i) => this.note(f, t + i * 0.07, 0.15, 0.045, "triangle", this.effects));
    } else if (kind === "slingshot") {
      [180, 360, 720, 1080].forEach((f, i) => this.note(f, t + i * 0.05, 0.24, 0.055, "sawtooth", this.effects));
    } else if (kind === "combo") {
      this.note(988, t, 0.18, 0.055, "triangle", this.effects);
      this.note(1480, t + 0.08, 0.18, 0.04, "triangle", this.effects);
    } else if (kind === "gate") {
      this.note(1047, t, 0.12, 0.05, "sine", this.effects);
    } else if (kind === "gate-miss") {
      this.note(185, t, 0.17, 0.045, "triangle", this.effects);
    } else if (kind === "crash") {
      for (let i = 0; i < 7; i++) this.note(45 + i * 37, t + i * 0.012, 0.19, 0.035, "sawtooth", this.effects);
    } else if (kind === "pass") {
      this.note(680, t, 0.06, 0.035, "sine", this.effects);
    } else if (kind === "count") {
      this.note(440, t, 0.15, 0.1, "square", this.effects);
    } else if (kind === "go") {
      this.note(880, t, 0.35, 0.1, "square", this.effects);
    } else if (kind === "checkpoint" || kind === "finish") {
      [523, 659, 784, 1047].forEach((f, i) => this.note(f, t + i * 0.1, 0.32, 0.08, "triangle", this.effects));
    } else if (kind === "timeout") {
      [440, 330, 220].forEach((f, i) => this.note(f, t + i * 0.2, 0.3, 0.08, "triangle", this.effects));
    } else this.note(660, t, 0.08, 0.05, "triangle", this.effects);
  }
  inspect() {
    let peak = 0;
    if (this.analyser) {
      const a = new Float32Array(this.analyser.fftSize);
      this.analyser.getFloatTimeDomainData(a);
      peak = Math.max(...a.map(Math.abs));
    }
    return { settings: { ...this.settings }, state: this.ctx?.state || "locked", active: this.active, scheduled: !!this.timer, voices: this.voices + (this.synth?.voices.size || 0), musicVoices: this.synth?.voices.size || 0, peakVoices: this.synth?.peakVoices || 0, peak, track: this.track, song: SOUNDTRACKS[this.track].title, bpm: SOUNDTRACKS[this.track].bpm, step: this.step, finalLap: this.finalLap, switches: this.switches, gear: this.gear, surface: this.surface, skid: this.skid };
  }
}
