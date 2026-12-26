const key = 'wobble-workshop:preferences:v1';
const defaults = {music: 34, effects: 66, speech: 88, muted: false};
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

// A plucked bass, a soft wooden mallet and a syncopated answering phrase.
const chords = [[50,57,66],[55,59,62],[52,59,67],[45,52,61],[47,54,62],[43,50,59],[45,52,61],[50,57,66]];
const melody = [
  74,0,78,81,0,78,76,0, 74,71,0,67,0,71,74,0,
  76,79,0,83,0,79,76,0, 73,0,69,0,71,73,0,0,
  74,0,78,0,81,83,81,0, 79,0,74,76,0,71,74,0,
  76,0,73,69,0,73,76,0, 78,76,74,0,0,0,0,0,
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
    this.timer ??= setInterval(() => this.tick(), 295);
  }

  tick() {
    if (this.ctx.state !== 'running' || !this.prefs.music) return;
    const i = this.beat++ % melody.length;
    const chord = chords[Math.floor(i/8)];
    if (i%4===0) {
      this.note(chord[0] + (i%8 ? 7 : 0),0,1.3,.092);
      chord.forEach((n,j) => this.note(n+12,.12+j*.027,.79,.042));
    }
    const phrase = Math.floor(this.beat/64)%3;
    const n = melody[i];
    if (n && (phrase !== 1 || !(i%2))) {
      this.note(n-(phrase===2?12:0),0,.68,.121);
      this.note(n+19,0,.123,.022);
    }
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
    if (!this.active || this.prefs.muted || this.notes.size>45) return;
    const pop = (n,t=.0,k=1,d=.28,v=.14) => this.note(n,t,d,v,'effects',k);
    if (kind==='bump') {
      for(let i=0;i<3;i++){pop(54,i*.38,.43,.26,.24);pop(76,i*.38+.04,.77,.15,.12);}
    } else if (kind==='wobble') {
      for(let i=0;i<4;i++) pop(i%2?80:64,i*.19,i%2?.47:1.81);
    } else if (kind==='roll') {
      pop(46,0,3,.77,.13); pop(78,.21,1,.35); pop(78,.42,1,.32);
    } else if (kind==='water') {
      [75,66,76,83,81,69,75,79].forEach((n,i)=>pop(n,i*.092,1.4,.23));
    } else if (kind==='boing') {
      for(let i=0;i<3;i++)pop(51,i*.65,3.6,.46,.19);
    } else if (kind==='launch') {
      pop(48,0,10,1.48,.21); pop(57,.3,6,1.02,.13);
    } else if (kind==='win' || kind==='town') {
      const chime = kind==='town'?[74,78,81,86,90,93,98]:[74,78,81,86];
      chime.forEach((n,i)=>pop(n,.11*i,1,.65,.12));
    } else if (kind==='try') { pop(66,0,.86); pop(57,.18,.86); }
    else if (typeof kind==='number') {pop([74,78,81][kind%3],0,1,.75,.2);}
    else {pop(59,0,2,.14,.18);pop(78,.065,1.2,.18,.075);}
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
    if (!name || !this.active || !this.ctx || this.prefs.muted || !this.prefs.speech) return Promise.resolve();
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
