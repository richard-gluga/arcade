// All sound is local, including the mallet notes cut from the instrumental.
function clip(name) {
  return 'assets/' + name + '.mp3';
}

export class Sound {
  voice = new Audio();
  tune = new Audio(clip('song'));
  notes = Array.from({length:5}, (_,i) => new Audio(clip('note'+i)));
  muted = false;
  suspended = false;
  music = false;

  constructor(changed) {
    this.changed = changed;
    this.tune.loop = true;
    this.tune.volume = .42;
  }

  unlock() {
    if (this.muted || this.suspended) return;
    try {
      this.ctx ??= new AudioContext();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch { /* All actions also have visual feedback. */ }
    if (this.music && this.tune.paused) this.tune.play().catch(() => {});
  }

  song(on) {
    this.music = on;
    if (!on) {
      this.tune.pause();
      this.tune.currentTime = 0;
    } else this.unlock();
    this.changed();
  }

  say(name, ...follow) {
    if (!name || this.muted || this.suspended) return;
    this.tune.volume = .14;
    this.voice.onended = () => {
      this.tune.volume = .42;
      if (follow.length) this.say(...follow);
    };
    this.voice.src = clip(name);
    this.voice.play().catch(() => { if (this.voice.paused) this.tune.volume = .42; });
  }

  silence() {
    this.voice.onended = null;
    this.voice.pause();
    this.tune.volume = .42;
  }

  sync(paused) {
    this.suspended = paused;
    if (!paused && !this.muted) return this.unlock();
    this.silence();
    this.tune.pause();
    for (const n of this.notes) n.pause();
    this.ctx?.suspend().catch(() => {});
  }

  note(index) {
    if (this.muted || this.suspended) return;
    const n = this.notes[index % this.notes.length];
    n.currentTime = 0;
    n.volume = .65;
    n.play().catch(() => {});
  }

  pop() {
    if (this.muted || this.suspended || !this.ctx) return;
    const t = this.ctx.currentTime;
    const tone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    tone.frequency.setValueAtTime(350, t);
    tone.frequency.exponentialRampToValueAtTime(600, t + .1);
    gain.gain.setValueAtTime(.001,t);
    gain.gain.linearRampToValueAtTime(.085, t + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, t + .15);
    tone.connect(gain).connect(this.ctx.destination);
    tone.start(t);
    tone.stop(t + .16);
  }
}
