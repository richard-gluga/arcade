import { dist, cos, sin, clamp } from './math.js'
import { notify, repair, sound, fx } from './combat.js'

// A transmission also has a text channel. Never queue stale warnings behind chatter.
export const calls = [
  'Pilot, this is Kestrel. Clear the pass.',
  'Eyes up. Armor on the move.',
  'Grid down. Push forward.',
  'Landing zone secure. Call your ride.',
  "Good hack. They're fighting for us.",
  'Incoming barrage. Keep moving!',
  'Hull critical. Find cover!',
  'Heavy contact. Watch the flanks.',
  'Target exposed. Hit it now!',
  'Sector clear. Bring it home.',
  "Signal lost. I'm pulling you out.",
  "Convoy's rolling. Stay close.",
  'New orders. Check your map.',
  'I see the carrier. This ends here.',
  'All stations, stand down. The valley is ours.',
]
export function dispatch(g, n) {
  if (g.radio?.until > g.time && ![3, 5, 6, 8, 9, 10, 14].includes(n)) return
  g.radio = { n, until: g.time + 3.25 }
  g.call = n
}

export function award(g, key, title, amount) {
  if (key in g.awards) return
  g.awards[key] = amount
  g.cash += amount
  g.xp += Math.floor(amount / 5)
  notify(g, title + '  +' + amount + ' CR')
}

// Crossfire comes from announced approach lanes, never on top of the player.
function squad(g, x, y, types) {
  for (const [j, type] of types.entries()) {
    const a = { x: x + j * 2.4, y: y + (j % 2) * 2.6 }
    if (dist(a, g.p) < 12) {
      a.x = g.p.x > 55 ? g.p.x - 18 : g.p.x + 18
    }
    g.unit(type, a.x, a.y, -1, { hunt: true, flank: j % 2 ? -1 : 1, cd: 1.25 })
    fx(g, 'pulse', a, 1.5, { r: 3 })
  }
}

export function opening(g, dt) {
  const pad = g.pads[0],
    p = g.p
  if (!g.gateClear && (g.gate.dead || g.gate.team === 1)) {
    g.gateClear = true
    notify(g, g.gate.dead ? 'Gate clear' : 'Gun captured')
  }
  if (!g.gateClear) {
    g.order = 'Silence the gate cannon'
    g.target = g.gate
    g.detail = 'Destroy it or hack up close'
    return false
  }
  if (pad.progress < 1) {
    g.order = 'Secure the landing zone'
    g.target = pad
    g.detail = 'Clear hostiles and park inside'
    return false
  }
  if (!g.linked) {
    if (!g.uplinkStarted) {
      g.uplinkStarted = true
      dispatch(g, 3)
      repair(p, 95)
      squad(g, 69, 63, ['bike', 'rifle', 'bike'])
    }
    const inside = dist(p, pad) < 13
    const accelerated = g.gate.team === 1 || g.pill.team === 1
    g.link += inside ? dt * (accelerated ? 1.45 : 1) : 0
    if (g.link >= 9 && !g.reinforced) {
      g.reinforced = true
      squad(g, 34, 43, ['tank', 'rifle', 'bike'])
      dispatch(g, 1)
    }
    g.target = pad
    g.order = inside ? 'Defend the uplink' : 'Return to the uplink'
    g.detail =
      'Link ' +
      Math.min(100, Math.floor(g.link * 5)) +
      '%  /  ' +
      (accelerated ? 'Hacked gun boost' : 'Hold within 13 m')
    if (g.link < 20) return false
    g.linked = true
    award(g, 'hold', 'Pass secured', 180)
    dispatch(g, 12)
  }
  if (!g.breached && g.power) {
    g.target = g.plants.reduce((a, b) => (dist(p, a) < dist(p, b) ? a : b))
    g.order = 'Cut power to the shield'
    g.detail = 'Hack or destroy either turbine'
    return false
  }
  if (!g.breached) {
    g.breached = true
    dispatch(g, 2)
    squad(g, 77, 43, ['tank', 'bike'])
    notify(g, 'Command shield down')
  }
  g.order = 'Break the command center'
  g.detail = 'Check your flanks'
  g.target = g.main
  return g.main.hp <= 0
}

function salvo(g, x, y, r, delay, d, emp = false) {
  g.warnings.push({
    x: clamp(x, 2, 110),
    y: clamp(y, 2, 110),
    r,
    d,
    time: delay,
    total: delay,
    team: -1,
    w: 7,
    emp,
    from: g.boss,
  })
}

export function bossPhase(g) {
  const b = g.boss,
    p = g.p,
    hp = b.hp / b.max
  if (b.hp <= 0) return
  const phase = hp <= 0.32 ? 3 : hp <= 0.66 ? 2 : 1
  if (phase > g.stage) {
    g.stage = phase
    g.stageUntil = g.time + 3.2
    g.barrage = g.time + 0.4
    b.speed *= g.f === 1 ? 1.26 : 1.15
    fx(g, 'pulse', b, 1, { r: 10 })
    const left = p.x > 55 ? 24 : 84
    if (g.f === 0) squad(g, left, 61, phase === 2 ? ['tank', 'bike'] : ['siege', 'tank'])
    if (g.f === 1) {
      for (let i = 0; i < phase; i++)
        g.unit('boss', b.x + 8 * cos(i * 2.2), b.y + 8 * sin(i * 2.2), -1, { fake: true, ttl: 8, scale: 2.3 })
      g.scan = 1.8
    }
    if (g.f === 2) {
      squad(g, left, 41, ['lancer', 'swarm', 'drone'])
      if (!g.virus && g.power) b.shield = 90 * phase
    }
    dispatch(g, 7)
  }
  if (phase > 1 && g.time >= g.barrage && dist(p, b) < 34) {
    g.barrage = g.time + (phase === 2 ? 9 : 6.5)
    const a = Math.atan2(p.y - b.y, p.x - b.x) + Math.PI / 2
    if (!g.f) {
      for (let i = -2; i <= 2; i++)
        salvo(g, p.x + cos(a) * i * 4, p.y + sin(a) * i * 4, 3.2, 2.4 + i * 0.22, 72)
    } else if (g.f === 1) {
      for (let i = 0; i < phase; i++)
        salvo(g, p.x + p.vx * 0.46 * i, p.y + p.vy * 0.46 * i, 3, 1.9 + i * 0.52, 55)
    } else {
      for (let i = 0; i < 6; i++)
        salvo(g, p.x + cos((i * Math.PI) / 3) * 7, p.y + sin((i * Math.PI) / 3) * 7, 2.8, 2.55, 38, true)
      if (phase === 3) salvo(g, p.x, p.y, 3.8, 3.6, 82)
    }
    sound(g, 'warn')
    dispatch(g, 5)
  }
  const wards = g.wards.some((o) => o.hp > 0)
  if (!wards && !g.vulnerable && g.f !== 1) {
    dispatch(g, 8)
    g.vulnerable = true
  }
  g.order = b.name + '  /  ' + ['I', 'II', 'III'][phase - 1]
  if (!wards)
    g.detail =
      (g.stageUntil > g.time
        ? 'Rearming'
        : ['Flank the guns', 'Track the real hull', 'Evade the lattice'][g.f]) +
      '  ·  ' +
      Math.ceil(hp * 100) +
      '%'
}

export function situation(g) {
  if (!g.radio && g.time < 0.2) dispatch(g, g.id === 0 ? 0 : g.id === 14 ? 13 : g.boss ? 7 : 12)
  if (g.p.hp / g.p.max < 0.28 && g.time > (g.lowWarning || 0)) {
    dispatch(g, 6)
    g.lowWarning = g.time + 25
  }
  if (g.end) dispatch(g, g.end === 'lost' ? 10 : g.id === 14 ? 14 : 9)
}

// Action-based field instruction. The game never takes driving or aiming away.
export function lesson(g, { touch, pad, caps }) {
  if (g.id !== 0 || g.save.wins.includes(0) || g.save.prefs.tips === false) return ''
  if (g.time < 5 && !g.autoFire && !g.kills && !g.hacks)
    return touch
      ? 'Left stick moves   /   Right stick fires'
      : pad
        ? 'Left stick drives   /   RT fires'
        : 'WASD to drive   ·   R toggles auto fire'
  if (!g.gateClear && !g.near) return 'Stay on the road. Red drums ignite in a chain.'
  if (g.near && !g.hacks && !g.hacking && !g.cloak)
    return 'Hold ' + (touch ? 'HACK' : pad ? caps[2] : 'F') + ' to override  ·  Guns pause while hacking'
  if (!g.gateClear) return 'Take the red gun or destroy it.'
  if (g.pads[0].progress < 1) return 'Follow the gold diamond. Stop on the landing pad.'
  if (!g.linked && !g.swap && !g.awards.swap)
    return (
      (touch ? 'Tap SWAP' : pad ? 'Press ' + caps[3] : 'Press 1, 2 or 3') + ' for a fresh hull  ·  +250 CR'
    )
  if (g.linked && !g.breached) return 'Follow the cable. Hack a turbine to stun its guards.'
  if (g.breached && g.time < g.lastKill + 7) return 'Face incoming fire. Your rear armor is weak.'
  return ''
}

// Private practice range in the same simulation. Its stock vehicles never
// replace the campaign loadout and its sortie is never settled for currency.
export function prepareRange(g) {
  g.drill = 1
  g.mode = 'training'
  g.rangeStart = { x: 34, y: 81 }
  g.finishLine = { x: 61, y: 64 }
  g.gate.practice = true
  g.units = g.units.filter(
    (o) => o === g.gate || o === g.p || o.kind === 'cliff' || o.kind === 'wall' || o.kind === 'crate',
  )
  g.pipes = []
  g.links = []
  g.radar.hp = 0
  g.pads.length = 1
  g.pads[0].x = 46
  g.pads[0].y = 64
  g.pads[0].progress = 0
  g.invuln = 1e6
}

export function exercise(g, i) {
  const gun = g.gate,
    pad = g.pads[0],
    p = g.p
  const hint = (key, touch, button) => (i.touch ? touch : i.pad ? button : key)
  const stage = g.drill
  const order = (o, target, detail) => {
    g.order = o
    g.target = target
    g.detail = detail
  }
  if (stage === 1) {
    order(
      'Drive to the diamond',
      g.rangeStart,
      hint('WASD  /  Drive diagonally', 'Drag on the left to drive', 'Use the left stick'),
    )
    if (dist(p, g.rangeStart) < 3.3) g.drill++
  } else if (stage === 2) {
    order(
      'Engage phase cloak',
      gun,
      hint('Press Q  /  Approach the gun', 'Tap Phase near the gun', 'Press LB to cloak'),
    )
    if (g.cloak || g.hacks || g.ability[0] > 0) g.drill++
  } else if (stage === 3) {
    order(
      'Override the gate gun',
      gun,
      dist(p, gun) > 6
        ? 'Move closer to the red tower'
        : hint('Hold F until the ring fills', 'Hold HACK until complete', 'Hold the left face button'),
    )
    if (g.hacks) {
      gun.lock = 1e6
      g.dummy = g.unit('bike', 38, 66, -1, { practice: true, speed: 0 })
      g.cloak = 0
      g.drill++
    }
  } else if (stage === 4) {
    order(
      'Destroy the scout',
      g.dummy,
      hint('R  /  Auto fire    J  /  Shoot', 'Drag on the right to fire', 'Right stick  /  RT fires'),
    )
    if (!g.dummy.hp) g.drill++
  } else if (stage === 5) {
    order('Land on the blue pad', pad, 'Stop inside to secure the zone')
    if (g.pad === pad && pad.progress >= 1) g.drill++
  } else if (stage === 6) {
    order(
      'Call down Vanguard',
      pad,
      g.swap
        ? 'Orbital transfer in progress'
        : g.pad !== pad
          ? 'Return to the pad'
          : hint('Press 1 to swap hulls', 'Tap SWAP for Vanguard', 'Top face to swap hulls'),
    )
    if (g.slot === 0) {
      g.dummy = g.unit('tank', 60, 64, -1, { practice: true, speed: 0 })
      g.drill++
    }
  } else if (stage === 7) {
    order(
      'Launch a rocket salvo',
      g.dummy,
      hint('K  /  Secondary weapon', 'Hold ALT for rockets', 'LT fires rockets'),
    )
    if (p.fired?.[2] !== undefined) {
      g.dummy.hp = 0
      fx(g, 'boom', g.dummy, 0.5, { r: 2 })
      g.drill++
    }
  } else {
    order(
      'Boost into the last ring',
      g.finishLine,
      hint('Drive and press Space', 'Drive and tap Boost', 'Drive and press bottom face'),
    )
    if (g.boost) g.boosted = true
    if (g.boosted && dist(p, g.finishLine) < 4.5) g.end = 'won'
  }
  if (stage !== g.drill) sound(g, 'grid')
}
