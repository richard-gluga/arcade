import { createGameSaves, createGameScores } from '../../sdk/arcade-sdk.js'
import { study, projects, branchStart, projectReady, costOf } from './vault.js'
import { initial, validate, merge, settle, upgrade } from './progress.js'
import { view, clamp, min, hypot } from './math.js'
import { renderer } from './scene.js'
import { battle, tick, choose } from './battle.js'
import { hud, briefing } from './hud.js'
import { menu, icon, partOptions, candidate, points } from './menu.js'
import { hulls, rank, fits, available, skills, missions } from './data.js'
import { prepareRange } from './operations.js'
import { audio } from './sound.js'
import { controls } from './controls.js'

const el = (id) => document.getElementById(id)
const canvas = el('world'),
  overlay = el('hud'),
  ui = el('ui'),
  ctx = overlay.getContext('2d'),
  sound = audio()
const app = { s: initial(), page: 'home', id: 0, tab: 0, slot: 0, first: 0, threat: [], pad: false }
let game = null,
  r = null,
  preview = null,
  stack = [],
  prev = 0,
  acc = 0,
  low = false,
  toastTimer,
  liveButtons = '',
  held = 0,
  slow = 0,
  elapsed = 0,
  frames = 0
const saves = createGameSaves({
  gameId: 'breachline',
  slotId: 'progress',
  schemaVersion: 1,
  validate,
  merge,
  onIdentity({ snapshot }) {
    if (!game && validate(snapshot)) app.s = upgrade(snapshot)
  },
  onApply(s) {
    if (validate(s) && !game) {
      app.s = upgrade(s)
      drawPage()
    }
  },
})
createGameScores({ saves, isPlaying: () => app.page === 'play', sample: () => app.s.records })
await saves.open(app.s)
const control = controls(app, ui, canvas, command, sound)
function checkpoint() {
  app.s.rev++
  saves.stage(app.s).catch(() => toast('Progress could not be saved'))
}
function toast(t) {
  clearTimeout(toastTimer)
  el('toast').textContent = t
  toastTimer = setTimeout(() => (el('toast').textContent = ''), 2400)
}
function dimensions() {
  const w = el('app').clientWidth,
    h = el('app').clientHeight
  return { w, h, dpr: min(devicePixelRatio || 1, 2) }
}
function resize() {
  const { w, h, dpr } = dimensions()
  if (!w || !h) return
  let scale = dpr * (low ? 0.67 : 1)
  if (overlay.width !== Math.round(w * dpr) || overlay.height !== Math.round(h * dpr)) {
    overlay.width = Math.round(w * dpr)
    overlay.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
    canvas.width = Math.round(w * scale)
    canvas.height = Math.round(h * scale)
  }
  document.documentElement.style.fontSize =
    clamp(min(w / (w < h ? 29 : 72), h / (w < h ? 53 : 47)), w < h ? 12 : 10.5, 24) + 'px'
}
new ResizeObserver(resize).observe(el('app'))
resize()
function engine() {
  if (!r)
    try {
      r = renderer(canvas)
    } catch (e) {
      toast(e.message)
      return false
    }
  return true
}
function prompts() {
  const footer = ui.querySelector('footer')
  if (!footer) return
  const labels = app.pad
    ? ['D-PAD', app.s.prefs.layout ? 'A' : 'B', app.s.prefs.layout ? 'B' : 'A']
    : ['↑ ↓', 'ENTER', 'ESC']
  footer.querySelectorAll('kbd').forEach((node, i) => (node.textContent = labels[i]))
}
function drawPage(focus) {
  const { page, s } = app
  canvas.style.display = overlay.style.display =
    page === 'bay' ||
    (game && ['play', 'pause', 'choice', 'result', 'drop', 'settings', 'guide'].includes(page))
      ? ''
      : 'none'
  overlay.style.visibility = page === 'bay' ? 'hidden' : ''
  canvas.style.cursor = page === 'play' ? 'none' : ''
  ui.dataset.page = page
  ui.innerHTML = menu(app)
  liveButtons = ''
  if (page === 'home') {
    const holder = ui.querySelector('.embers')
    for (let i = 0; i < 34; i++) {
      let spark = document.createElement('i')
      spark.style.left = ((i * 23) % 92) + '%'
      spark.style.animationDelay = -(i * 0.69) + 's'
      spark.style.animationDuration = 4 + (i % 6) + 's'
      holder.append(spark)
    }
  }
  if (page === 'bay') {
    let id = s.bay[app.slot]
    preview = {
      p: {
        x: 0,
        y: 0,
        z: 0,
        a: 0,
        t: 0,
        vx: 0,
        vy: 0,
        kind: 'player',
        team: 1,
        scale: 1,
        weapons: s.kits[id].guns,
      },
      f: 0,
      time: 0,
      hull: id,
      paint: s.kits[id].paint,
    }
  }
  const node = focus && [...ui.querySelectorAll('button')].find((o) => o.dataset.act === focus)
  if (node) {
    node.focus({ preventScroll: true })
    node.scrollIntoView({ block: 'nearest' })
  } else if (app.pad && page !== 'play') {
    const next = ui.querySelector('.prime') || ui.querySelector('button')
    next?.focus({ preventScroll: true })
    next?.classList.add('focus')
  }
  sound.update(s.prefs, page === 'play', 0, page === 'pause')
}
function go(page, record = true) {
  if (record) stack.push({ page: app.page, tab: app.tab })
  control.clear()
  app.tab = 0
  app.page = page
  drawPage()
}
function back() {
  if (app.page === 'play') {
    checkpoint()
    go('pause')
    return
  }
  if (app.page === 'home' || app.page === 'choice') return
  if (app.page === 'result') {
    command('home')
    return
  }
  let state = stack.pop() || { page: 'home', tab: 0 }
  control.clear()
  Object.assign(app, state)
  if (game && state.page === 'play') prev = 0
  drawPage()
}
function deploy(training = false) {
  if (!available(app.s, app.id)) {
    toast(app.id >= 16 ? 'Check the site requirements in the briefing' : 'Clear an adjoining sector first')
    return
  }
  if (!engine()) return
  held = slow = elapsed = frames = 0
  if (training) {
    const local = initial()
    local.prefs = app.s.prefs
    game = app.g = battle(local, 0, [], 1)
    prepareRange(game)
  } else game = app.g = battle(app.s, app.id, app.threat, app.first)
  game.flyby =
    !training && app.s.prefs.intro !== false && !app.s.wins.includes(app.id) && app.page !== 'result'
      ? 5.5
      : 0
  stack = []
  r.init(game)
  acc = 0
  prev = 0
  go('play', false)
}
function finish() {
  if (game.drill) {
    sound.play('won')
    go('result', false)
    return
  }
  settle(app.s, game, game.end === 'won')
  checkpoint()
  sound.play(game.result.won ? 'won' : 'lost')
  go('result', false)
}
function command(action) {
  if (!action) return
  toast('')
  sound.play('ui')
  const [key, value] = action.split(':'),
    n = Number(value),
    s = app.s
  let sid = s.bay[app.slot],
    kit = s.kits[sid]
  if (key === 'back') return back()
  if (key === 'home') {
    stack = []
    game = app.g = null
    go('home', false)
    return
  }
  if (key === 'mute') {
    const on = !s.prefs.sound && !s.prefs.music
    s.prefs.sound = s.prefs.music = on
  }
  if (key === 'full') {
    if (document.fullscreenElement) document.exitFullscreen()
    else
      document.documentElement
        .requestFullscreen?.()
        .catch(() => toast('Fullscreen unavailable in this player'))
    return
  }
  if (key === 'research') {
    if (app.page === 'result') command('map')
    app.lab =
      app.page === 'home'
        ? s.protocol >= 0 && s.protocol < 6
          ? Math.floor(s.protocol / 2)
          : 0
        : missions[app.id].f
    go('research')
    return
  }
  if (key === 'labtab') app.lab = n
  if (key === 'study') {
    if (!projectReady(s, n)) {
      toast('Complete the listed operation first')
      return
    }
    if (!study(s, n)) {
      toast(
        s.research.includes(n) ? 'Mount this weapon in Strike bay' : 'Need ' + costOf(s, n) + ' blueprints',
      )
      return
    }
    checkpoint()
    toast(
      projects[n].name +
        (projects[n].weapon !== undefined
          ? ' ready in Strike bay'
          : s.protocol === n
            ? ' active'
            : ' offline'),
    )
  }
  if (key === 'sites' || key === 'campaign') {
    const f = key === 'sites' ? n : missions[app.id].f
    const base = branchStart(f)
    const picks = [base, base + 1, base + 2]
    app.id =
      key === 'campaign' ? f * 5 : (picks.find((id) => available(s, id) && !s.wins.includes(id)) ?? base)
    app.threat = []
    game = app.g = null
    stack = [{ page: 'home', tab: 0 }]
    go('map', false)
    return
  }
  if (key === 'training') {
    app.id = 0
    return deploy(true)
  }
  if (key === 'deploy') return deploy()
  if (key === 'quit') {
    game.end = 'lost'
    finish()
    return
  }
  if (['settings', 'pilot', 'guide', 'pause', 'drop', 'contracts', 'master', 'roster'].includes(key)) {
    go(key)
    return
  }
  if (key === 'map' || key === 'tide' || key === 'next') {
    if (key === 'tide') app.id = 15
    else if (key === 'next' && app.id >= 16) {
      if (app.id < 24 && available(s, app.id + 1)) app.id++
    } else if (key === 'next' && app.id < 14) {
      const next = missions.findIndex(
        (m, i) => i > app.id && i < 15 && available(s, i) && !s.wins.includes(i),
      )
      if (next >= 0) app.id = next
    } else if (
      app.page === 'home' &&
      (!available(s, app.id) || app.id >= 15 || (app.id === 0 && s.wins.includes(0)))
    ) {
      const done = s.wins.filter((i) => i < 15)
      app.id = done.length ? Math.min(14, Math.max(...done) + 1) : 0
    }
    if (app.id < 15 && !available(s, app.id)) app.id = 0
    game = app.g = null
    app.threat = []
    stack = [{ page: 'home', tab: 0 }]
    go('map', false)
    return
  }
  if (key === 'sector') {
    app.id = n
    app.threat = []
  }
  if (key === 'toggle')
    app.threat = app.threat.includes(n) ? app.threat.filter((i) => i !== n) : [...app.threat, n]
  if (key === 'bay') {
    if (!engine()) return
    if (app.page === 'result') {
      command('map')
    }
    app.slot = app.first
    go('bay')
    return
  }
  if (key === 'slot') {
    if (app.page === 'map') app.first = n
    else app.slot = n
  }
  if (key === 'tab') app.tab = n
  if (key === 'take') {
    const wave = game.wave
    choose(game, n)
    if (game.end) return finish()
    if (game.wave !== wave && game.mode === 'endless') r.init(game)
    go('play', false)
    return
  }
  if (key === 'tree') {
    if (points(s) < 1) {
      toast('Earn 370 XP per skill point')
      return
    }
    if (s.trees[n] < 4) s.trees[n]++
  }
  if (key === 'reset') s.trees = [0, 0, 0]
  if (key === 'pref') {
    if (value === 'quality') {
      s.prefs.quality = (s.prefs.quality + 1) % 3
      low = s.prefs.quality === 1
      resize()
    } else if (value === 'layout') s.prefs.layout = 1 - s.prefs.layout
    else if (['tips', 'intro', 'radio'].includes(value)) s.prefs[value] = s.prefs[value] === false
    else s.prefs[value] = !s.prefs[value]
  }
  if (key === 'paint') {
    let count = Math.min(5, 1 + Math.floor(s.maps.reduce((a, m) => a + m.medals.length, 0) / 3))
    if (count === 1) {
      toast('Earn three medals for a new livery')
      return
    }
    kit.paint = (kit.paint + 1) % count
  }
  if (key === 'hull') {
    if (!s.owned.includes(n)) {
      if (n >= 7) {
        toast('Recover this chassis in the classified Black Site')
        return
      }
      if (s.credits < hulls[n].price) {
        toast('Insufficient credits')
        return
      }
      s.credits -= hulls[n].price
      s.owned.push(n)
      for (let w of hulls[n].guns) if (!s.gear.includes(w)) s.gear.push(w)
    }
    let j = s.bay.indexOf(n)
    if (j >= 0) s.bay[j] = sid
    s.bay[app.slot] = n
    checkpoint()
    back()
    return
  }
  if (['gun', 'part', 'active', 'mod'].includes(key)) {
    app.choice = { kind: key, n }
    go('equip')
    return
  }
  if (key === 'equip') {
    let { kind, n: j } = app.choice
    if (kind === 'mod') {
      let list = s.mods[j],
        level = rank(s.mastery[j])
      if (list.includes(n)) s.mods[j] = list.filter((i) => i !== n)
      else if (list.length >= (level >= 7 ? 2 : level >= 3 ? 1 : 0)) {
        toast('Mod slots open at ranks 3 and 7')
        return
      } else list.push(n)
    } else {
      const newKit = candidate(kit, sid, kind, j, n),
        option = partOptions(s, sid, kit, kind, j).find((o) => o.i === n)
      if (newKit.active[0] === newKit.active[1]) {
        toast('Select two different abilities')
        return
      }
      if (!fits(sid, newKit)) {
        toast('Check budgets and the primary mount')
        return
      }
      if (option.price < 0) {
        toast(n >= 14 ? 'Develop this weapon in Research' : 'Defeat a rival ace to recover this prototype')
        return
      }
      if (option.price) {
        if (s.credits < option.price || s.plans < option.plans) {
          toast('Insufficient credits or blueprints')
          return
        }
        s.credits -= option.price
        s.plans -= option.plans
        if (kind === 'gun') s.gear.push(n)
        else s.parts.push(n)
      }
      s.kits[sid] = newKit
      checkpoint()
      back()
      return
    }
  }
  if (['equip', 'mute', 'tree', 'reset', 'pref', 'paint'].includes(key)) checkpoint()
  drawPage(action)
}
ui.addEventListener('click', (e) => command(e.target.closest('[data-act]')?.dataset.act))
function pause() {
  if (app.page === 'play') command('back')
  control.clear()
  prev = 0
  sound.update(app.s.prefs, false, 0, true)
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause()
})
window.addEventListener('blur', pause)
function touchButtons(i) {
  let keys = i.touch
    ? [
        ['KeyQ', skills[game.kit.active[0]][0].split(' ')[0]],
        ['KeyE', skills[game.kit.active[1]][0].split(' ')[0]],
        ['Space', 'Boost'],
        ['KeyX', 'Alt'],
      ]
    : []
  if (i.touch && game.near) keys.push(['KeyF', 'Hack'])
  if (i.touch && game.pad) keys.push(['KeyB', 'Swap'])
  if (i.touch && game.mode === 'escort') keys.push(['KeyG', game.signal ? 'Stop' : 'Go'])
  const html =
    '<button class="square pauseKey" data-act="back" aria-label="Pause">' +
    icon('pause') +
    '</button><div class="touch">' +
    keys.map(([k, t]) => '<button data-key="' + k + '">' + t + '</button>').join('') +
    '</div>'
  if (liveButtons !== html) {
    ui.innerHTML = html
    liveButtons = html
  }
}
function frame(now) {
  control.poll()
  if (app.prompt) {
    prompts()
    app.prompt = false
  }
  let dt = prev ? (now - prev) / 1000 : 0
  prev = now
  const { w, h } = dimensions()
  if (app.page === 'play' && w && h) {
    const g = game,
      p = g.p
    const shake = app.s.prefs.shake ? g.shake : 0
    const v = view(w, h, { x: p.x + Math.sin(now) * shake, y: p.y - 1.7 + Math.cos(now) * shake })
    let input = control.input(g, v)
    if (g.flyby > 0) {
      if (
        input.fire ||
        input.autoFire ||
        input.alt ||
        input.hack ||
        input.actions.some(Boolean) ||
        input.x ||
        input.y
      )
        g.flyby = 0
      else {
        g.flyby = Math.max(0, g.flyby - min(dt, 0.08))
        const t = 1 - g.flyby / 5.5,
          a = t * t * (3 - 2 * t)
        const focus =
          g.prize || g.nodes?.[0] || g.boss || g.intel || g.trucks[0] || g.home || g.zones?.[0] || g.main
        const pan = view(
          w,
          h,
          { x: p.x + (focus.x - p.x) * (1 - a), y: p.y - 1.7 + (focus.y - p.y) * (1 - a) },
          0.69 + 0.48 * a,
          0.31 * (1 - a),
        )
        pan.reduced = low
        r.draw(g, pan)
        briefing(ctx, pan, g, input, t)
        touchButtons(input)
        sound.update(app.s.prefs, true, 0, false, g)
        requestAnimationFrame(frame)
        return
      }
    }
    acc += min(0.16, dt)
    let steps = 0
    while (acc >= 1 / 60 && steps++ < 10) {
      tick(g, input, 1 / 60)
      input.switch = undefined
      input.actions = []
      input.signal = false
      control.consume()
      acc -= 1 / 60
    }
    if (!g.order) tick(g, { ...input, actions: [], signal: false }, 0)
    v.reduced = low
    r.draw(g, v)
    hud(ctx, v, g, input)
    touchButtons(input)
    sound.update(app.s.prefs, true, hypot(p.vx, p.vy), false, g)
    for (let cue of g.audio) sound.play(cue)
    g.audio.length = 0
    if (g.end) finish()
    else if (g.choice) go('choice', false)
    // Ignore transition stalls. Short windows let Auto respond to sustained load
    // without dropping resolution on the first upload or a single long frame.
    if (app.s.prefs.quality === 2 && dt > 0 && g.time > 0.5) {
      elapsed += dt
      frames++
      if (dt > 0.027) slow++
      if (elapsed >= 0.45 && frames >= 4) {
        const mean = elapsed / frames
        held = mean < 0.019 && !slow ? held + elapsed : 0
        if ((!low && (mean > 0.027 || slow / frames >= 0.25)) || (low && held > 6)) {
          low = !low
          held = 0
          resize()
        }
        elapsed = frames = slow = 0
      }
    }
  } else if (app.page === 'bay' && preview) {
    const area = el('display').getBoundingClientRect(),
      box = el('app').getBoundingClientRect()
    const v = view(
      w,
      h,
      { x: 0, y: 0 },
      (min(area.width / 6.68, area.height / 4.82) * 33) / min(w / 0.96, h),
      now * 0.000154 - 0.16,
      0.386,
    )
    const shift = v.world(area.x - box.x + area.width / 2, area.y - box.y + area.height / 2, 1)
    v.eye.x = -shift.x
    v.eye.y = -shift.y
    preview.time = now / 1000
    v.reduced = low
    r.draw(preview, v, true)
  }
  requestAnimationFrame(frame)
}
low = app.s.prefs.quality === 1
resize()
drawPage()
requestAnimationFrame(frame)
