const key = 'word-pond:preferences:v1';
const defaults = {music: 30, effects: 65, speech: 90, muted: false, voice: true};
export function preferences() {
  const result = {...defaults};
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    for (const [name, value] of Object.entries(defaults)) {
      const v = saved?.[name];
      if (typeof value === 'boolean' ? typeof v === 'boolean' : Number.isFinite(v) && v >= 0 && v <= 100)
        result[name] = v;
    }
  } catch {}
  return result;
}

const chords = [[48,55,64], [45,52,60], [41,48,57], [43,50,59], [48,55,64], [41,48,57], [50,57,65], [43,50,59]];
const melody = [
  72,76,79,0, 76,74,72,0, 69,72,76,0, 79,76,72,0,
  69,72,77,76, 72,0,69,0, 67,71,74,0, 76,74,71,0,
  72,0,76,79, 84,0,79,76, 77,0,76,72, 69,0,72,0,
  74,77,81,0, 77,74,72,0, 71,74,79,0, 76,74,0,0,
];
export class Sound {
  prefs = preferences();
  clips = new Map();
  notes = new Set();
  beat = 0;

  save() {
    try { localStorage.setItem(key, JSON.stringify(this.prefs)); } catch {}
    this.sync(this.active);
  }

  unlock() {
    if (this.ctx) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      for (const name of ['music', 'effects', 'speech']) {
        this[name] = ctx.createGain();
        this[name].connect(ctx.destination);
      }
      this.ctx = ctx;
    } catch { /* Visual play is independent of audio support. */ }
  }

  mix() {
    for (const name of ['music', 'effects', 'speech']) {
      const volume = this.prefs[name] / 100 * (name === 'music' && this.speaking ? .16 : 1);
      this[name].gain.setTargetAtTime(volume, this.ctx.currentTime, .018);
    }
  }

  sync(active) {
    this.active = active;
    if (!this.ctx) return;
    if (!active || this.prefs.muted) {
      clearInterval(this.timer);
      this.timer = null;
      this.cancel();
      for (const node of this.notes) node.stop();
      this.notes.clear();
      void this.ctx.suspend().catch(() => {});
      return;
    }
    this.mix();
    void this.ctx.resume().catch(() => {});
    this.timer ??= setInterval(() => this.tick(), 365);
  }

  tick() {
    if (this.ctx.state !== 'running' || !this.prefs.music) return;
    const i = this.beat++ % melody.length;
    if (i % 8 === 0)
      chords[i / 8].forEach((n,j) => this.note(n, j*.08, 2.4, .065));
    if (melody[i]) this.note(melody[i], 0, .9, .104);
  }

  note(midi, delay, length, level, bus = 'music', sweep = 1) {
    if (!this.ctx || !this.active || this.prefs.muted) return;
    const ctx = this.ctx, at = ctx.currentTime + delay;
    const node = ctx.createOscillator(), gain = ctx.createGain();
    const frequency = 440 * 2 ** ((midi - 69) / 12);
    node.frequency.setValueAtTime(frequency, at);
    node.frequency.exponentialRampToValueAtTime(frequency * sweep, at + length * .5);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + .016);
    gain.gain.exponentialRampToValueAtTime(.0001, at + length);
    node.connect(gain).connect(this[bus]);
    this.notes.add(node);
    node.onended = () => { this.notes.delete(node); node.disconnect(); gain.disconnect(); };
    node.start(at);
    node.stop(at + length);
  }

  effect(kind) {
    if (kind === 'win' || kind === 'friend') {
      const bells = kind === 'friend' ? [72, 76, 79, 84, 91, 88, 91, 96] : [72, 76, 79, 84, 88, 91];
      bells.forEach((note,i) => {
        this.note(note, i*.085, .56, .15, 'effects');
        this.note(note+12, i*.085, .22, .043, 'effects');
      });
    } else if (kind === 'ready') {
      this.note(76, 0, .16, .095, 'effects');
      this.note(81, .085, .23, .09, 'effects');
    } else if (kind === 'try') this.note(65, 0, .27, .16, 'effects', .91);
    else this.note(kind === 'start' ? 63 : 70, 0, .23, .14, 'effects', 1.7);
  }

  load(name) {
    if (!this.clips.has(name)) {
      const clip = fetch('./assets/voice/' + name + '.mp3')
        .then(r => r.arrayBuffer()).then(bytes => this.ctx.decodeAudioData(bytes))
        .catch(() => { this.clips.delete(name); return null; });
      this.clips.set(name, clip);
    }
    return this.clips.get(name);
  }

  cancel() { this.speaking?.finish(); }

  say(name) {
    this.cancel();
    if (!this.active || !this.ctx || this.prefs.muted || !this.prefs.speech) return Promise.resolve();
    return new Promise(resolve => {
      const job = this.speaking = {};
      this.mix();
      job.finish = () => {
        if (this.speaking !== job) return;
        this.speaking = null;
        clearTimeout(job.timeout);
        job.node?.stop();
        job.node?.disconnect();
        this.mix();
        resolve();
      };
      job.timeout = setTimeout(job.finish, 4000);
      this.load(name).then(buffer => {
        if (this.speaking !== job) return;
        if (!buffer) return job.finish();
        job.node = this.ctx.createBufferSource();
        job.node.buffer = buffer;
        job.node.connect(this.speech);
        job.node.onended = job.finish;
        job.node.start();
      }).catch(job.finish);
    });
  }
}
