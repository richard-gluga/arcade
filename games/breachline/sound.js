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
  crush: [139, 28, 0.53, 0.095, 0.33],
  clank: [1270, 420, 0.115, 0.038, 0.04],
  distant: [65, 22, 1.7, 0.045, 0.075],
  squelch: [1380, 1120, 0.092, 0.023, 0.039],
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
    tracks = ['assets/iron.mp3', 'assets/steel.mp3', 'assets/ice.mp3', 'assets/siege.mp3'].map((path) => {
      const clip = new Audio(path)
      clip.loop = true
      clip.preload = 'none'
      clip.volume = 0
      return clip
    })
  const radio = new Audio('assets/kestrel.mp3')
  radio.preload = 'auto'
  radio.volume = 0.68
  let cut = 0,
    stamp = 0,
    nextClank = 0,
    nextThunder = 0
  const pending = new WeakSet()
  radio.addEventListener('timeupdate', () => {
    if (!radio.paused && radio.currentTime >= cut) {
      radio.pause()
      cut = 0
    }
  })
  function resume(clip) {
    if (clip.paused && !pending.has(clip)) {
      pending.add(clip)
      clip
        .play()
        .catch(() => {})
        .finally(() => pending.delete(clip))
    }
  }
  function silence() {
    for (const a of [...tracks, radio]) a.pause()
    cut = 0
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) silence()
  })
  // During a crossfade the mixer owns only the two audible music elements.
  function mix(g, prefs, playing, dt) {
    if (g?.call !== undefined) {
      if (prefs.sound && prefs.radio !== false) {
        const start = g.call * 3.6
        radio.currentTime = start
        cut = start + 3.41
        play('squelch')
        resume(radio)
      }
      delete g.call
    }
    if (radio.currentTime >= cut || !prefs.sound || prefs.radio === false) {
      radio.pause()
      cut = 0
    }
    const danger =
      g &&
      ((g.boss && g.stage > 1) ||
        (g.id === 0 && g.link > 0 && !g.linked) ||
        g.p.hp < g.p.max * 0.33 ||
        (g.mode === 'hold' && g.started) ||
        (g.mode === 'endless' && g.wave > 2))
    const selected = danger ? 3 : (g?.f ?? 1)
    for (let i = 0; i < tracks.length; i++) {
      const a = tracks[i]
      if (!prefs.music || (!playing && selected !== i)) {
        a.pause()
        a.volume = 0
        continue
      }
      const goal = selected === i ? (playing ? 0.25 : 0.135) * (cut && playing ? 0.37 : 1) : 0
      const amount = playing ? Math.min(1, dt * (cut ? 8 : 2.6)) : 1
      a.volume += (goal - a.volume) * amount
      if (a.volume > 0.002 || goal) resume(a)
      else a.pause()
    }
  }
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
  function update(prefs, playing, speed = 0, paused = false, g = null) {
    if (!ctx) return
    const now = ctx.currentTime,
      dt = Math.min(0.15, now - stamp)
    stamp = now
    master.gain.value = prefs.sound && !paused && !document.hidden ? 0.65 : 0
    rumble.gain.setTargetAtTime(playing ? 0.048 : 0, now, 0.07)
    motor.frequency.setTargetAtTime(35 + speed * 2.25, now, 0.09)
    if (paused || document.hidden) {
      silence()
      return
    }
    mix(g, prefs, playing, dt)
    if (playing && speed > 2 && now > nextClank && [0, 2, 6].includes(g?.hull)) {
      play('clank')
      nextClank = now + 1.3 / speed
    }
    if (playing && now > nextThunder) {
      play('distant')
      nextThunder = now + 6 + Math.random() * 10
    }
  }
  function play(key) {
    if (!ctx || !master.gain.value) return
    const t = ctx.currentTime
    if (last[key] + 0.055 > t) return
    last[key] = t
    let [start, end, d, v, n] = cues[key] || cues.ui
    if (['blast', 'cannon', 'crush'].includes(key)) {
      const body = ctx.createOscillator(),
        gain = ctx.createGain()
      body.frequency.setValueAtTime(key === 'crush' ? 145 : 72, t)
      body.frequency.exponentialRampToValueAtTime(25, t + 0.38)
      gain.gain.setValueAtTime(0.15, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.61)
      body.connect(gain).connect(master)
      body.start(t)
      body.stop(t + 0.62)
    }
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
        source.frequency.setValueAtTime(start * (0.95 + Math.random() * 0.1), t)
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
