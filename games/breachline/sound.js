// A single engine oscillator follows track speed. Short noise bursts share a PCM buffer.
const cues = {
  ui: [610, 810, 0.07, 0.05],
  mg: [175, 62, 0.09, 0.08, 0.06],
  shot: [300, 48, 0.18, 0.08, 0.12],
  cannon: [124, 27, 0.41, 0.25, 0.31],
  beam: [410, 195, 0.14, 0.055],
  rail: [1140, 60, 0.29, 0.13, 0.17],
  charge: [101, 924, 0.48, 0.065],
  hit: [125, 32, 0.24, 0.11, 0.22],
  ping: [1740, 960, 0.13, 0.05],
  grid: [289, 910, 0.32, 0.09],
  blast: [80, 24, 0.65, 0.2, 0.42],
  boost: [90, 330, 0.48, 0.09, 0.13],
  warn: [650, 330, 0.6, 0.095],
  won: [350, 1400, 1, 0.12],
  lost: [177, 35, 1, 0.12, 0.08],
}
export function audio() {
  let ctx,
    master,
    noise,
    motor,
    rumble,
    last = {},
    music = new Audio('assets/steel.mp3')
  music.loop = true
  music.preload = 'auto'
  function unlock() {
    if (!ctx && window.AudioContext) {
      ctx = new AudioContext()
      master = ctx.createGain()
      master.connect(ctx.destination)
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
      const samples = noise.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
      motor = ctx.createOscillator()
      rumble = ctx.createGain()
      rumble.gain.value = 0
      motor.type = 'triangle'
      motor.connect(rumble).connect(master)
      motor.start()
    }
    if (ctx?.state === 'suspended') ctx.resume().catch(() => {})
  }
  function update(prefs, playing, speed = 0, paused = false) {
    if (!ctx) return
    master.gain.value = prefs.sound ? 0.7 : 0
    rumble.gain.setTargetAtTime(playing ? 0.045 : 0, ctx.currentTime, 0.06)
    motor.frequency.setTargetAtTime(37 + speed * 2, ctx.currentTime, 0.1)
    music.volume = playing ? 0.25 : 0.14
    if (prefs.music && !paused && !document.hidden) {
      if (music.paused) music.play().catch(() => {})
    } else if (!music.paused) music.pause()
  }
  function play(key) {
    if (!ctx || !master.gain.value) return
    const t = ctx.currentTime
    if (last[key] + 0.055 > t) return
    last[key] = t
    let [start, end, d, v, n] = cues[key] || cues.ui
    for (let b = 0; b < (n ? 2 : 1); b++) {
      const source = b ? ctx.createBufferSource() : ctx.createOscillator(),
        env = ctx.createGain()
      if (b) {
        source.buffer = noise
        const filter = ctx.createBiquadFilter()
        filter.frequency.setValueAtTime(2800, t)
        filter.frequency.exponentialRampToValueAtTime(98, t + d)
        source.connect(filter).connect(env)
      } else {
        source.type = key === 'beam' ? 'sawtooth' : 'triangle'
        source.frequency.setValueAtTime(start, t)
        source.frequency.exponentialRampToValueAtTime(end, t + d)
        source.connect(env)
      }
      env.gain.setValueAtTime(0.0001, t)
      env.gain.linearRampToValueAtTime(b ? n : v, t + 0.005)
      env.gain.exponentialRampToValueAtTime(0.0001, t + d)
      env.connect(master)
      source.start(t)
      source.stop(t + d + 0.02)
    }
  }
  return { unlock, update, play }
}
