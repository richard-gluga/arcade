import { dist, cos, sin, clamp } from './math.js'
import { hulls } from './data.js'
import { fx, sound, notify, repair, stun } from './combat.js'

const closest = (p, list) => list.reduce((a, b) => (dist(p, a) < dist(p, b) ? a : b))
function pulse(g, o, r = 5) {
  fx(g, 'pulse', o, 0.75, { r })
  sound(g, 'grid', o)
}
function droneScreen(g) {
  const b = g.prize
  g.screen = [-1, 1].map((side) =>
    g.unit('drone', b.x + side * 5, b.y, -1, { hp: 72, max: 72, shield: 0, side, sentry: true }),
  )
}
export function startSite(g) {
  if (!g.site) return
  g.extraction = { ...g.start, r: 5, progress: 0 }
  g.timer = 0
  g.clock = 0

  g.target = g.nodes[0]
  if (g.mode === 'recover') {
    const hull = 7 + g.f
    const [hp, speed] = [
      [765, 3.2],
      [505, 6.5],
      [690, 3.8],
    ][g.f]
    const { x, y } = g.target
    g.prize = g.unit('prototype', x, y, -1, {
      max: hp,
      hp,
      speed,
      r: 1.8,
      scale: 1.31,
      hull,
      name: hulls[hull].name,
      weapons: [14 + g.f],
      shield: 0,
      air: g.f === 1,
      z: g.f === 1 ? 0.6 : 0,
    })
    g.timer = 3
    if (g.f === 2) droneScreen(g)
  }
}
function ambush(g, u) {
  for (const i of [-1, 1]) {
    const x = u.x > 55 ? u.x - 15 : u.x + 15
    const y = clamp(u.y + i * 9, 4, 108)
    g.unit(g.roster[i < 0 ? 0 : 1], x, y, -1, { hunt: true, flank: i, cd: 1.45 })
    fx(g, 'pulse', { x, y }, 1.3, { r: 3 })
  }
}
function completeNode(g, n) {
  n.done = true
  n.progress = 1
  g.phase++
  g.cash += 90
  g.xp += 22
  repair(g.p, g.mode === 'sprint' ? 18 : 52)
  pulse(g, n)
}
function recover(g, dt) {
  const b = g.prize,
    p = g.p
  if (b.hp <= 0) {
    if (!g.wreck) {
      g.wreck = { x: b.x, y: b.y, r: 5, progress: 0 }
      // The disabled reactor emits an EMP, giving the pilot time to board.
      for (const u of g.units) if (u.team < 0 && dist(b, u) < 19) stun(g, u, 4.5)
      g.warnings = g.warnings.filter((shot) => shot.team !== -1 || dist(shot, b) >= 15)
      pulse(g, b, 19)
      notify(g, 'Reactor offline  /  Salvage the wreck')
    }
    const w = g.wreck
    g.target = w
    g.order = 'Salvage the ' + b.name
    if (dist(p, w) < 5) w.progress += dt / 2
    g.detail = 'Hold at wreck  /  ' + Math.floor(w.progress * 100) + '%'
    return w.progress >= 1
  }
  const active = dist(p, b) < 29 || b.hp < b.max
  const health = Math.ceil((100 * b.hp) / b.max) + '% hull'
  g.target = b
  g.order = 'Disable the ' + b.name
  g.detail = health
  if (active) g.timer -= dt
  if (g.f === 0) {
    if (g.power) {
      g.target = closest(
        p,
        g.plants.filter((o) => o.hp > 0),
      )
      g.order = 'Cut power to the Ram'
      g.detail = 'Disable one turbine'
    }
    if (g.timer <= 0) {
      g.timer = 6
      const a = Math.atan2(p.y - b.y, p.x - b.x) + Math.PI / 2
      for (let i = -2; i <= 2; i++)
        g.warnings.push({
          x: p.x + i * cos(a) * 4,
          y: p.y + i * sin(a) * 4,
          r: 3.2,
          d: 65,
          w: 1,
          team: -1,
          time: 2,
          total: 2,
          from: b,
        })
      sound(g, 'warn')
    }
  } else if (g.f === 1) {
    if (g.timer <= 0) {
      g.timer = 7
      for (const side of [-1, 1])
        g.unit('prototype', clamp(b.x + side * 6, 3, 109), b.y, -1, {
          hull: 8,
          fake: true,
          ttl: 5.2,
          scale: b.scale,
          air: true,
          z: 0.6,
          t: b.t,
          weapons: [15],
        })
      g.jam = 2
      pulse(g, b, 10)
    }
    g.detail = health + '  /  Ignore echoes'
  } else {
    if (b.hp <= b.max * 0.5 && !g.escortLaunched) {
      g.escortLaunched = true
      droneScreen(g)
      pulse(g, b, 9)
    }
    for (const o of g.screen) {
      const a = g.time * 0.68
      o.x = b.x + cos(a) * 5 * o.side
      o.y = b.y + sin(a) * 5 * o.side
    }
    const live = g.screen.filter((o) => o.hp > 0)
    if (live.length) {
      g.order = 'Break the drone shield'
      g.detail = live.length + ' online  /  ' + health
      g.target = closest(p, live)
    }
  }
  return false
}
// Objectives operate on world positions. Keyboard, gamepad and touch use
// identical capture windows and never require an extra interaction button.
export function siteMission(g, dt) {
  const p = g.p,
    m = g.mode,
    nodes = g.nodes
  if (g.cache && !g.foundCipher) {
    if (!g.cache.visible && (dist(p, g.cache) < 19 || g.scan)) {
      g.cache.visible = true
      notify(g, 'Cipher nearby  /  Violet radar marker')
      pulse(g, g.cache)
    }
    if (dist(p, g.cache) < 3.6) {
      g.foundCipher = true
      g.plans++
      pulse(g, g.cache)
      notify(g, 'Cipher recovered  ·  +1 BP')
    }
  }
  if (m === 'recover') return recover(g, dt)
  if (m === 'battery') {
    if (!g.main.hp) return true
    for (const n of nodes) {
      n.cool = Math.max(0, (n.cool || 0) - dt)
      if (n.cool === 0 && dist(n, p) < 4) {
        n.cool = 22
        g.clock = 16
        pulse(g, n)
        notify(g, 'Shield collapsed')
        g.cap = 100
      }
    }
    g.clock = Math.max(0, g.clock - dt)
    if (g.clock > 0) {
      g.target = g.main
      g.order = 'Breach the command hub'
      g.detail =
        'Exposed  /  ' + Math.ceil(g.clock) + 's  ·  ' + Math.ceil((100 * g.main.hp) / g.main.max) + '% hull'
    } else {
      const ready = nodes.filter((n) => !n.cool)
      g.target = closest(p, ready.length ? ready : nodes)
      g.detail = ready.length
        ? 'Drive through a blue cell'
        : 'Recharging  /  ' + Math.ceil(g.target.cool) + 's'
    }
    return false
  }
  if ((m === 'sprint' && g.phase) || (m === 'demolition' && g.phase === nodes.length)) {
    g.clock -= dt
    if (g.clock <= 0) {
      g.failure = m === 'sprint' ? 'Out of fuel' : 'Forge detonation'
      return false
    }
  }
  if (g.phase === nodes.length) {
    if (m === 'sprint' || m === 'ground') return true
    g.target = g.extraction
    g.order = 'Return to extraction'
    g.detail =
      m === 'demolition'
        ? 'Blast in ' + Math.ceil(g.clock) + 's'
        : m === 'rescue'
          ? 'All crews aboard'
          : 'Recordings secured'
    return dist(p, g.target) < 5
  }
  const n = (g.target =
    m === 'sprint'
      ? nodes[g.phase]
      : closest(
          p,
          nodes.filter((o) => !o.done),
        ))
  const inside = dist(p, n) < n.r
  const count = g.phase + ' / ' + nodes.length
  if (m === 'sprint') {
    g.order = 'Gate ' + (g.phase + 1) + ' of ' + nodes.length
    g.detail = g.phase ? 'Fuel  /  ' + Math.ceil(g.clock) + 's' : 'Cross to start the clock'
    if (inside) {
      completeNode(g, n)
      g.ability[2] = 0
      g.cap = 100
      g.clock = Math.min(14, g.clock + 10)
      return g.phase === nodes.length
    }
  } else if (m === 'ground') {
    if (g.strike) {
      g.target = g.strike.node
      g.order = 'Leave the red circle'
      g.detail = count + ' grounded  /  ' + Math.max(0, g.strike.shot.time).toFixed(1) + 's'
      if (g.strike.shot.time <= 0) {
        completeNode(g, g.strike.node)
        g.strike = null
        return g.phase === nodes.length
      }
    } else {
      g.detail = count + '  /  Stand inside to attract a bolt'
      if (inside) {
        n.progress += dt / 1.1
        if (n.progress >= 1) {
          const shot = { x: n.x, y: n.y, r: 6.2, d: 129, w: 11, team: -1, emp: true, time: 2.35, total: 2.35 }
          g.strike = { node: n, shot }
          g.warnings.push(shot)
          sound(g, 'warn')
        }
      }
    }
  } else {
    const silent = m === 'listen',
      noisy = silent && g.time - (g.lastShot ?? -10) < 0.55
    if (inside && !noisy) n.progress += dt / (silent ? 3.5 : m === 'rescue' ? 2 : 2.6)
    if (noisy && inside) n.progress = 0
    g.detail =
      count +
      '  /  ' +
      (inside
        ? noisy
          ? 'Cease fire'
          : Math.floor(n.progress * 100) + '%'
        : silent
          ? 'Record in silence'
          : 'Hold inside the ring')
    if (n.progress >= 1) {
      completeNode(g, n)
      if (m === 'rescue' || m === 'demolition') ambush(g, n)
      if (m === 'demolition' && g.phase === nodes.length) {
        g.clock = 27
        sound(g, 'warn')
        notify(g, 'Charges armed  ·  Escape now')
      }
      if (silent) {
        g.scan = 6
        g.jam = 0
      }
    }
  }
  return false
}
