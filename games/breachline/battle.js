import { startSite, siteMission } from './blacksites.js'
import { exercise, opening, award, bossPhase, dispatch, situation } from './operations.js'
import { sin, cos, dist, angle, turn, clamp, min, max, hypot, PI, tau, floor } from './math.js'
import { hulls, missions } from './data.js'
import { field, mount, wet, hackable, producers, generators, guns, on, at } from './field.js'
import { scenery } from './scene.js'
import {
  hit,
  fx,
  sound,
  notify,
  network,
  nearest,
  canAutoFire,
  shoot,
  stun,
  repair,
  hidden,
  destroy,
  ordnance,
  momentum,
  weaponsTick,
} from './combat.js'
export function battle(save, id, mods, first, wave) {
  const g = field(save, id, mods, first, wave)
  startSite(g)
  g.salvo = []
  g.scenery = scenery(g)
  g.invuln = 2
  g.nextAPC = 1
  return g
}
export function hack(g, o, drone = false) {
  const p = g.p,
    k = o.kind,
    bonus = g.trees[1] > 1 ? 1.5 : 1
  if (!hackable(o)) return
  if (o === g.depot && g.phase === 0) {
    notify(g, 'Hack the uplink first')
    return
  }
  g.hacks++
  if (!drone && g.save.protocol === 2 && !g.core) g.cloak = Math.max(5, g.cloak)
  if (!drone && !o.rewarded) {
    award(g, 'override' + Math.min(3, g.hacks), 'System override', 200)
    o.rewarded = true
  }
  if ((guns.includes(k) || producers.includes(k)) && k !== 'tunnel') dispatch(g, 4)
  g.xp += 30
  g.profile[1] += 18
  momentum(g, 27)
  sound(g, 'grid')
  notify(g, 'Override successful')
  o.lock = 30 * bonus
  if (generators.includes(k) || k === 'dummy' || k === 'depot') {
    o.timer = 4
    notify(g, 'Overload  /  4 seconds')
  } else if (producers.includes(k)) {
    for (let i = 0; i < 3; i++)
      g.unit(
        k === 'helipad' ? 'jet' : k === 'barracks' ? 'rifle' : 'tank',
        o.x + 4 * cos(i * 2),
        o.y + 4 * sin(i * 2),
        1,
        { ttl: 45 * bonus },
      )
  } else if (k === 'refinery') {
    const n = min(400, g.funds)
    g.funds -= n
    g.cash += n
    g.cloak = g.core ? 0 : 5
    notify(g, 'Siphoned ' + n + ' credits')
    for (let i = 0; i < 14; i++) fx(g, 'smoke', at(p.x + g.rand() * 5 - 2, p.y + g.rand() * 5 - 2), 2)
  } else if (k === 'switch') {
    g.derailed = true
    notify(g, 'Train diverted to factory')
  } else if (k === 'pylon') {
    g.virus = 12
    for (const u of g.units) if (u.team === -1) u.shield = 0
  } else if (k === 'intel') {
    g.phase = 1
    g.scan = 12
    o.lock = 1e5
  } else if (k === 'lab') {
    g.plans += 2
    o.lock = 1e5
    if (g.mode === 'heist' && o === g.main) {
      g.core = true
      g.cloak = 0
      g.phase = 1
      notify(g, 'Core secured  /  return to drop')
    }
  } else if (k === 'prism') {
    for (let u of g.units)
      if (u.kind === 'prism') {
        u.team = 1
        u.lock = 30 * bonus
      }
  } else if (k === 'radar') {
    stun(g, o, 40)
    g.scan = 12
  } else {
    o.team = 1
    if (k === 'veil' && !g.core) g.cloak = 30
  }
}
export function swap(g, index) {
  if (g.swap || g.drop > 0 || g.slot === index || !g.health[index] || !g.pad || g.pad.progress < 1)
    return false
  g.swap = { index, time: 4 }
  g.p.vx = g.p.vy = 0
  sound(g, 'boost')
  return true
}
function move(g, o, dx, dy, air = false) {
  const p = o === g.p
  let x = clamp(o.x + dx, 1, 111),
    y = clamp(o.y + dy, 1, 111)
  if (!air) {
    for (const u of g.units) {
      if (u === o || u.hp <= 0 || (!u.solid && !u.soft && u.team === 0 && u.kind !== 'crate') || u.air)
        continue
      let d = hypot(u.x - x, u.y - y),
        limit = u.r + o.r * 0.85
      if (d >= limit) continue
      if (p) {
        if (u.team < 0) g.cloak = 0
        if (
          u.kind === 'crate' ||
          (u.kind === 'wall' && ([0, 6, 7].includes(g.hull) || g.kit.parts[0] === 1)) ||
          (u.soft && [0, 2, 4, 6, 7, 9].includes(g.hull))
        ) {
          destroy(g, u)
          if (u.soft) momentum(g, 4)
          if (u.kind === 'wall') {
            o.vx *= 0.72
            o.vy *= 0.72
            g.kick = 0.13
            sound(g, 'crush')
          }
          continue
        }
        if (g.boost && u.team === -1 && !u.building) {
          hit(g, u, 75 * (g.trees[0] === 4 ? 2 : 1), 1, 1, o)
          g.boost = 0
        }
        if (u.kind === 'wall' && [4, 9].includes(g.hull)) continue
      }
      if ((!u.solid && !p && u.team !== o.team) || u.soft || u.kind === 'crate') continue
      if (p && !g.save.prefs.assist && u.solid) return
      if (d > 0.001) {
        x += (x - u.x) * (limit / d - 1)
        y += (y - u.y) * (limit / d - 1)
      }
    }
  }
  o.x = clamp(x, 1, 111)
  o.y = clamp(y, 1, 111)
}
function pilot(g, i, dt) {
  const p = g.p,
    h = hulls[g.hull],
    kit = g.kit,
    hover = [3, 8].includes(g.hull)
  for (let k of [
    'boost',
    'scan',
    'invuln',
    'surgeTime',
    'hit',
    'cloak',
    'jump',
    'matrix',
    'over',
    'repair',
    'slow',
    'drop',
    'virus',
    'jam',
  ])
    g[k] = max(0, (g[k] || 0) - dt)
  if (g.swap) {
    if ((g.swap.time -= dt) <= 0) {
      g.health[g.slot] = p.hp
      g.shields[g.slot] = p.shield
      mount(g, g.swap.index)
      award(g, 'swap', 'Field relay', 250)
      g.swap = null
      g.drop = (g.hull === 6 ? 42 : 19) * (g.trees[1] > 2 ? 0.6 : 1)
      g.invuln = 2
      notify(g, hulls[g.hull].name + ' deployed')
    }
    return
  }
  let throttle = min(1, hypot(i.x, i.y)),
    dir = p.a
  if (g.save.prefs.tank) {
    p.a += i.x * dt * 3.5
    throttle = -i.y
    dir = p.a
  } else if (throttle) {
    dir = Math.atan2(i.y, i.x) - 0.6435
    p.a = turn(p.a, dir, dt * (hover ? 7 : g.hull === 6 ? 2.9 : 5))
  }
  let aim = angle(p, i.aim)
  p.t = turn(p.t, aim, dt * h.traverse * (g.tier ? 1.28 : 1))
  if (g.boost && !throttle) {
    dir = p.a
    throttle = 1
  }
  const water = wet(g, p) && !p.air && !hover && !g.jump && kit.parts[0] !== 3
  const speed =
    throttle *
    h.speed *
    (g.core ? 0.65 : 1) *
    (kit.parts[2] === 10 || kit.parts[2] === 9 ? 0.85 : 1) *
    (water ? 0.29 : 1) *
    (p.emp ? 0.27 : g.boost ? 2.25 : g.slow && !g.over ? 0.56 : 1)
  const heavy = [0, 2, 6, 7].includes(g.hull)
  const reversing = p.vx * cos(dir) + p.vy * sin(dir) < -1
  const blend = 1 - Math.exp(-dt * (heavy ? (reversing ? 3.1 : throttle ? 5 : 4.4) : hover ? 6 : 7))
  const oldSpeed = hypot(p.vx, p.vy)
  p.vx += (cos(dir) * speed - p.vx) * blend
  p.vy += (sin(dir) * speed - p.vy) * blend
  p.z = p.air ? 3.3 : hover ? 0.52 + 0.12 * sin(g.time * 4) : g.jump ? 5 * sin((g.jump * PI) / 1.25) : 0
  g.kick = (g.kick || 0) * Math.exp(-dt * 9)
  const speedNow = hypot(p.vx, p.vy)
  g.travel = (g.travel || 0) + speedNow * dt
  g.suspension = heavy
    ? (speedNow - oldSpeed) * 0.095 + Math.sin(g.travel * 3.4) * min(0.05, speedNow * 0.004) + g.kick
    : 0
  move(g, p, p.vx * dt, p.vy * dt, p.air || g.jump > 0)
  // Keep the visual tread history independent of projectile and AI timers.
  if (!water && [0, 6, 7].includes(g.hull)) {
    const marks = (g.imprints ??= []),
      last = marks.at(-1)
    if (!last || dist(last, p) > 0.274) {
      marks.push({ x: p.x, y: p.y, a: p.a, time: g.time, scale: p.scale })
      if (marks.length > 131) marks.shift()
    }
  }
  if (water) {
    p.hp -= dt * 9
    g.lastSource = 'Deep water'
  }
  if (throttle && g.rand() < dt * 22)
    fx(g, hover ? 'wake' : 'dust', at(p.x - 1.65 * cos(p.a), p.y - 1.65 * sin(p.a)), 0.7, { z: 0.4 })
  if (g.tier >= 2 && g.time - g.last > 5) repair(p, dt * 6)
  if (hover && g.time - g.last > 3) p.shield = min(160, p.shield + dt * 19)
  // The carrier can lose escorts. Each berth has a separate rebuild timer.
  if (g.hull === 9) {
    g.wings ??= [null, null]
    for (const j of [0, 1]) {
      const wing = g.wings[j]
      if (!wing || (!wing.hp && (wing.rebuild -= dt) <= 0)) {
        g.wings[j] = g.unit('drone', p.x, p.y, 1, {
          sentry: true,
          side: j ? 1 : -1,
          rebuild: 11,
          scale: 0.49,
        })
        fx(g, 'pulse', p, 0.32, { r: 3 })
      }
      const drone = g.wings[j]
      drone.x = p.x + cos(g.time * 1.8) * 3.3 * drone.side
      drone.y = p.y + sin(g.time * 1.8) * 3.3 * drone.side
    }
  }
  if (g.hull === 2) {
    if ((g.nextAPC -= dt) < 0) {
      g.spawn('pill', p.x - 2.6 * cos(p.a), p.y - 2.6 * sin(p.a), 130, 1, 1, {
        solid: false,
        ttl: 17,
        scale: 0.72,
      })
      g.nextAPC = 19
    }
    for (let o of g.units) if (o.team === 1 && o.hp > 0 && o !== p && dist(o, p) < 9) repair(o, dt * 10)
  }
  if (p.air) g.heat += dt * throttle * 8
  if (hover || p.shield) g.profile[0] += dt
  if (g.cloak) g.profile[1] += dt
  if (p.air) g.profile[2] += dt
  if ([0, 4, 6].includes(g.hull)) g.profile[3] += dt * 0.55
  g.range = (g.scan ? 48 : g.hull === 1 ? 36 : 24) + (g.trees[2] > 2 ? 7 : 0)
  for (let o of g.units)
    if (o.key != null && dist(o, p) < g.range && !hidden(g, o) && !g.seen.has(o.key)) {
      g.seen.add(o.key)
      g.xp += 4
    }
  g.pad = g.pads.find((q) => dist(q, p) < 5)
  if (g.pad && g.pad.progress < 1 && !nearest(g, p, 8, (u) => u.team === -1)) {
    g.pad.progress = min(1, g.pad.progress + dt / 1.7)
    if (g.pad.progress === 1) {
      if (g.id) dispatch(g, 3)
      notify(g, 'Landing zone secured')
      sound(g, 'grid')
    }
  }
  const near = nearest(g, p, 4.6, hackable)
  if (near !== g.near || !i.hack) g.hacking = 0
  g.near = near
  if (near && i.hack && !p.emp) {
    if (g.ace && g.ace.resist >= 0 && g.f === 1 && on(g.ace) && dist(g.ace, p) < 15) g.jam = 1
    g.hacking +=
      (dt * ([1, 2, 8].includes(g.hull) ? 2 : 1) * (g.trees[1] ? 1.45 : 1)) /
      (g.counter === 2 || g.jam ? 5 : 2.6)
    if (g.hacking >= 1) {
      hack(g, near)
      g.hacking = 0
      g.near = null
    }
  }
  if (i.signal && g.mode === 'escort') {
    g.signal = !g.signal
    if (g.signal) dispatch(g, 11)
  }
  if (i.switch !== undefined && (!g.drill || g.drill === 6)) swap(g, g.drill ? 0 : i.switch)
  weaponsTick(g, i, dt)
  for (const s of g.salvo)
    if ((s.time -= dt) <= 0 && (!s.automatic || canAutoFire(g, i, 2)))
      shoot(g, p, 2, p.t + (g.rand() - 0.5) * 0.15, i.aim, s.power)
  g.salvo = g.salvo.filter((s) => s.time > 0)
}
function navigate(g, o, t, dt, stop = 0) {
  const direct = dist(o, t)
  if (direct <= stop) return
  let through = o.air || o.kind === 'drill' || (o === g.boss && g.f === 1)
  if (!through && direct > 5 && (!o.node || o.update < g.time || dist(o, o.node) < 1.1)) {
    o.node = g.route(o, t)
    o.update = g.time + 0.58
  }
  const a = angle(o, through || direct <= 5 ? t : o.node),
    speed = o.speed * (wet(g, o) && !through ? 0.38 : 1)
  o.a = turn(o.a, a, dt * 3.5)
  move(g, o, (cos(a) * speed + o.vx) * dt, (sin(a) * speed + o.vy) * dt, through)
  o.vx *= 0.89
  o.vy *= 0.89
}
function ai(g, o, dt) {
  const p = g.p,
    k = o.kind,
    ally = o.team === 1
  if (o.practice || o.emp || o === p || o.fake || k === 'decoy') return
  if (producers.includes(k)) {
    if (o.lock || g.funds < 55 || g.units.filter((u) => u.team < 0 && !u.building && u.hp > 0).length > 32)
      return
    o.cd -= dt * (g.power ? 1 : 0.5)
    if (o.cd < 0) {
      let type = k === 'helipad' ? 'jet' : k === 'barracks' ? 'rifle' : g.roster[g.noArmor ? 1 : 2]
      if (k === 'tunnel') type = 'sapper'
      g.unit(type, o.x + 4, o.y, -1, { hunt: true })
      if (k === 'barracks') g.unit(type, o.x + 4, o.y + 2, -1, { hunt: true })
      g.funds -= 55
      o.cd = 17
    }
    return
  }
  if ((o.building && !guns.includes(k)) || ['vent', 'orbit', 'truck', 'train', 'collector'].includes(k))
    return
  if (o.building && !g.power && !ally && k !== 'pill') return
  if (o === g.ace && o.hp < 80) {
    if (!o.escape) {
      o.escape = 3
      notify(g, o.name + ' extracting')
    }
    if ((o.escape -= dt) <= 0) {
      o.left = true
      o.hp = 0
      notify(g, o.name + ' escaped')
      return
    }
  }
  if (o.kind === 'swarm' || o.role === 1) {
    const injured = nearest(g, o, 21, (u) => u.team === o.team && u.hp < u.max)
    if (injured) {
      navigate(g, o, injured, dt, 3)
      if (dist(o, injured) < 5) repair(injured, dt * (g.counter === 4 ? 18 : 8))
      return
    }
  }
  if (o.role === 2) {
    let bank = nearest(g, o, 17, hackable)
    if (bank) {
      navigate(g, o, bank, dt, 4)
      if (dist(o, bank) < 6 && o.cd <= 0) {
        hack(g, bank, true)
        o.cd = 5
      }
      return
    }
  }
  const sensor = g.units.some((u) => u.kind === 'sensor' && on(u) && dist(u, p) < 19)
  let t = nearest(
    g,
    o,
    ally ? 26 : 22,
    (u) => u.team === -o.team && !(u === p && g.cloak && !sensor) && !(ally && hidden(g, u)),
  )
  if (!ally) t = nearest(g, o, 28, (u) => u.kind === 'decoy') || t
  if (k === 'prism' && ally) t = g.main
  if (!ally && g.home && o.wave) t = g.home
  if (!ally && o.wave && !g.home && !g.cloak) t = p
  if (!t && (o.hunt || (o.relayUntil > g.time && dist(o, p) < 34)) && !g.cloak) t = p
  if (t === p && !g.cloak && !ally && (o.nextCall || 0) < g.time) {
    o.nextCall = g.time + 6
    let j = 0
    for (const u of g.units) {
      if (u.team !== -1 || u.hp <= 0 || u.building || u === o || u.speed <= 0 || u.fake || dist(u, o) > 14)
        continue
      u.relayUntil = g.time + 5
      if (u.kind === 'bike' || u.kind === 'lancer' || u.soft) u.flank = ++j % 2 ? 1 : -1
    }
  }
  if (!t || t.hp <= 0) {
    if (!o.building) {
      if (ally && !o.sentry) navigate(g, o, p, dt, 5)
      else if (o.escort && g.trucks[0]?.hp > 0) navigate(g, o, g.trucks[0], dt, 4)
      else if (o.patrol) {
        if (dist(o, o.patrol) < 2.5) [o.origin, o.patrol] = [o.patrol, o.origin]
        navigate(g, o, o.patrol, dt, 2)
      }
    }
    return
  }
  let range = k === 'flame' || k === 'scorch' ? 8 : o.soft ? 11 : k === 'siege' ? 26 : o.building ? 18 : 15
  const d = dist(o, t)
  if (!o.building && !o.sentry) {
    if (k === 'tank' && o.hp < o.max * 0.4 && g.depotRepair && on(g.depotRepair)) {
      navigate(g, o, g.depotRepair, dt, 4)
      if (dist(o, g.depotRepair) < 5) repair(o, dt * 28)
    } else if (t === p && o.flank && d > range * 0.55 && d < 24 && !g.cloak) {
      const side = p.a + o.flank * 1.92
      navigate(g, o, { x: clamp(p.x + cos(side) * 8, 2, 110), y: clamp(p.y + sin(side) * 8, 2, 110) }, dt, 2)
    } else if (k === 'siege' && d < 10 && !o.emp) {
      const retreat = angle(t, o)
      move(g, o, cos(retreat) * dt * 3, sin(retreat) * dt * 3, false)
    } else navigate(g, o, t, dt, range * 0.65)
  }
  if (d > range) return
  if (t === p) {
    g.detected = true
    o.alert = true
  }
  o.t = turn(o.t, angle(o, t), dt * (o.building ? 1.45 : 2.6))
  if (o.cd > 0 || cos(o.t - angle(o, t)) < 0.97) return
  let w =
    {
      rifle: 0,
      bike: 0,
      pill: 0,
      aa: 6,
      sam: 6,
      jet: 6,
      flak: 5,
      flame: 9,
      scorch: 9,
      spire: 10,
      prism: 10,
      lancer: 10,
      siege: 7,
      drone: 0,
      sapper: 3,
      mirage: 6,
    }[k] ?? 1
  if (o === g.prize) w = 14 + g.f
  if (o === g.ace) w = g.f === 1 ? 10 : o.resist < 0 ? 4 : g.f === 2 ? 11 : p.air || g.counter === 3 ? 5 : 7
  if (o === g.boss && g.stageUntil > g.time) return
  if (o === g.boss) w = g.f === 2 ? 6 : g.f === 1 ? 10 : 1
  if ((k === 'spire' || k === 'prism' || w === 4) && !o.charge) {
    o.charge = true
    o.cd = 1.25
    sound(g, 'charge', o)
    return
  }
  o.charge = false
  let power = ally ? 0.76 : w === 0 ? 0.94 : w === 9 || w === 10 ? 2.2 : w === 5 ? 0.62 : 0.21
  if (o === g.prize) power = g.f === 1 ? 0.39 : 0.4
  if (k === 'aa' || k === 'sam') power *= t.air ? 2.4 : 0.47
  if (k === 'prism') {
    let nodes = g.units.filter((u) => u !== o && u.kind === k && on(u))
    for (let u of nodes) fx(g, 'beam', u, 0.38, { end: o, z: 4, team: o.team })
    power *= 1.45 ** nodes.length
  }
  if (k === 'spire' && g.units.some((u) => u.kind === 'silo' && on(u))) power *= 1.5
  if (k === 'sapper' && t === p) {
    g.cap = max(0, g.cap - 22)
    g.jam = 2
  }
  if (k === 'sniper') g.jam = 4
  if (k === 'bearer')
    for (let u of g.units) if (u.team < 0 && dist(o, u) < 10) u.shield = min(90, u.shield + 18)
  shoot(g, o, w, o.t + (g.rand() - 0.5) * 0.095, t, power)
  o.cd =
    (w === 0 ? 0.7 : w === 7 ? 5 : w === 9 ? 0.43 : w === 10 ? 1.2 : 2.3) *
    (o === g.boss ? 0.63 - 0.08 * g.stage : 1)
}
function passive(g, o, dt) {
  let k = o.kind,
    p = g.p,
    d = dist(p, o)
  if (o.ttl && (o.ttl -= dt) <= 0) {
    o.hp = 0
    return
  }
  o.flash = max(0, o.flash - dt)
  o.emp = max(0, o.emp - dt)
  o.acid = max(0, o.acid - dt)
  if (!producers.includes(k)) o.cd -= dt
  if (o.burn && (o.burn -= dt) <= 0) {
    destroy(g, o)
    return
  }
  if (o.ember > 0) {
    o.ember -= dt
    hit(g, o, dt * 13, 1, 9, p)
  }
  if (o.lock && (o.lock = max(0, o.lock - dt)) === 0 && o.team === 1) o.team = -1
  if (o.timer && (o.timer = max(0, o.timer - dt)) === 0) {
    if (k === 'depot') g.phase = 2
    if (generators.includes(k))
      for (const unit of g.units) if (unit.team < 0 && !unit.building && dist(o, unit) < 16) stun(g, unit, 5)
    if (g.mode === 'clock') g.clock = 150
    for (let u of g.units)
      if (u.team < 0 && (dist(o, u) < 12 || g.links.some(([a, b]) => o === a && u === b))) {
        if (g.f === 0) {
          u.acid = 8
          hit(g, u, 108, 1, 1, o)
        } else stun(g, u, 8)
      }
    fx(g, 'pulse', o, 0.9, { r: 14 })
    destroy(g, o)
    return
  }
  if (o.team < 0) {
    if (g.f === 2 && !g.virus && g.power && !o.emp && g.time - (o.seenAt || 0) > 4)
      o.shield = min(90, o.shield + dt * 8)
    if (g.mods.includes(1) || (k === 'relay' && g.power)) repair(o, dt * 3)
  }
  if (k === 'crystal' && d < 3.4) {
    if (g.kit.parts[1] === 7 || [3, 8].includes(g.hull)) repair(p, dt * 22)
    else if (!p.air) {
      p.hp -= dt * 9
      g.lastSource = 'Crystal radiation'
    }
    p.shield = min(160, p.shield + dt * 15)
  }
  if ((k === 'mine' || k === 'gridmine') && d < 1.65 && !p.air && ![3, 8].includes(g.hull) && !g.jump) {
    if (k === 'gridmine') stun(g, p)
    if (g.kit.parts[0] !== 1) hit(g, p, 65, -1, 8, o)
    destroy(g, o)
  }
  if (k === 'train') {
    if (g.derailed) {
      const a = angle(o, g.factory)
      o.a = a
      o.x += cos(a) * dt * 16
      o.y += sin(a) * dt * 16
      if (dist(o, g.factory) < 2) {
        destroy(g, o)
        destroy(g, g.factory)
      }
    } else if ((o.x -= dt * 5) < 9) {
      o.x = 105
      if (g.bank.hp > 0) g.funds += 180
    }
  }
  if (k === 'collector') {
    const t = o.loaded ? g.bank : g.units.find((u) => u.kind === 'crystal' && u.hp > 0 && u.x > 80)
    if (t && g.bank.hp > 0) {
      const a = angle(o, t)
      o.a = a
      o.x += cos(a) * dt * 3
      o.y += sin(a) * dt * 3
      if (dist(o, t) < 3.5) {
        if (o.loaded) g.funds += 155
        o.loaded = !o.loaded
      }
    }
  }
  if (o.team && o.hp > 0) ai(g, o, dt)
}
export function choose(g, n) {
  if (!g.choice) return
  if (g.mode === 'hold') {
    if (n < 0 || n > 2 || g.req < 1) return
    g.req--
    repair(g.home, 275)
    if (n === 0) g.spawn('tower', 55, 57, 235, 1.6, 1)
    if (n === 1)
      for (let i = 0; i < 9; i++) g.mines.push({ x: 40 + i * 2, y: 51, time: 180, d: 170, team: 1 })
    if (n === 2) g.pads.push({ ...at(g.p.x, g.p.y), progress: 1 })
    g.wave++
    g.started = false
    g.nextWave = g.time + 3
  } else {
    if (n === 3) {
      g.end = 'won'
      g.choice = false
      return
    }
    let next = battle(g.save, 15, g.mods, g.slot, g.wave + 1)
    g.health[g.slot] = g.p.hp
    g.shields[g.slot] = g.p.shield
    for (let key of [
      'health',
      'shields',
      'cash',
      'xp',
      'plans',
      'awards',
      'hacks',
      'kills',
      'time',
      'aug',
      'profile',
      'usage',
      'loot',
      'second',
      'phoenix',
      'light',
    ])
      next[key] = g[key]
    // Remove the previous theater’s optional infrastructure and pending effects.
    for (const key of Object.keys(g)) if (!(key in next)) delete g[key]
    Object.assign(g, next)
    mount(g, g.slot)
    g.aug[n]++
    if (n === 2) repair(g.p, g.p.max * 0.45)
    g.nextWave = g.time + 2
    g.nextStrike = g.time + 15
    g.storm = g.time + 9
  }
  g.choice = false
}
function mission(g, dt) {
  let p = g.p,
    m = g.mode,
    won = false,
    lost = false
  g.order = missions[g.id].goal
  g.target = g.main
  g.detail = ''
  if (g.site) {
    won = siteMission(g, dt)
    lost = !!g.failure
  }
  if (m === 'siege') won = opening(g, dt)
  if (m === 'clock') {
    if (g.power) g.clock -= dt
    else g.clock -= dt * 0.25
    g.detail = Math.ceil(g.clock) + 's to launch'
    won = !g.main.hp
    lost = g.clock <= 0
  }
  if (m === 'intel' || m === 'heist') {
    let intel = m === 'intel'
    if (intel) {
      if (g.detected) g.alarm += dt
      g.detail = 'Lockdown  ' + floor((g.alarm / 60) * 100) + '%'
      lost = g.alarm >= 60
    }
    g.target = intel ? [g.intel, g.depot, g.start][g.phase] : g.core ? g.start : g.main
    if (intel && g.phase === 1) g.order = 'Overload the depot'
    if (g.target === g.start) {
      g.order = 'Return to extraction'
      won = dist(p, g.start) < 4
    }
    if (g.core && g.spawnTime < g.time) {
      g.spawnTime = g.time + 7
      g.unit(g.roster[1], clamp(p.x + 15, 2, 110), p.y, -1, { hunt: true })
    }
  }
  if (g.trucks.length) {
    let escort = m === 'escort',
      alive = g.trucks.filter((o) => o.hp > 0)
    g.target = alive[0] || g.exit
    for (let o of alive) {
      if (escort && dist(p, o) < 10 && g.cap > 1) {
        g.cap -= dt * 3
        o.shield = min(130, o.shield + dt * 30)
      }
      if (!escort || g.signal) {
        if (!wet(g, o) || escort) o.x += dt * (escort ? (wet(g, o) ? 0.42 : 2.25) : 1.13)
        else if (!escort) hit(g, o, dt * 30, 1, 8, p)
      }
      if (o.x >= g.exit.x) {
        if (escort) won = true
        else lost = true
      }
    }
    if (!alive.length) {
      lost = escort
      won = !escort
    }
    g.detail = escort
      ? (g.signal ? 'Moving' : 'Stopped') + '  /  Signal convoy'
      : alive.length + ' vehicles left'
  }
  if (g.boss) {
    const b = g.boss
    g.target = g.wards.find((o) => o.hp > 0) || b
    for (const o of g.wards) {
      let a = g.f ? g.time * 0.43 + (o.index * PI) / 2 : b.a + PI + (o.index ? 0.58 : -0.58)
      o.x = b.x + cos(a) * (g.f ? 6 : 4.1)
      o.y = b.y + sin(a) * (g.f ? 6 : 4.1)
    }
    if (g.f === 1 && g.time > g.spawnTime && dist(p, b) < 24) {
      g.spawnTime = g.time + 12
      for (let i of [-1, 1]) g.unit('boss', b.x + 5 * i, b.y, -1, { ttl: 9, fake: true, scale: 2.3 })
    }
    g.detail = g.wards.some((o) => o.hp > 0)
      ? g.f
        ? 'Destroy orbiting pylons'
        : 'Break rear vents'
      : 'Hull  ' + Math.ceil((b.hp / b.max) * 100) + '%'
    bossPhase(g)
    won = b.hp <= 0
  }
  if (g.zones) {
    for (let o of g.zones) {
      if (dist(p, o) < 5) o.hold = min(1, o.hold + dt * 0.55)
      else if (nearest(g, o, 5, (u) => u.team === -1 && !u.building)) o.hold = max(-1, o.hold - dt * 0.27)
      if (o.hold >= 1) g.score += dt * 1.6
      if (o.hold <= -1) g.rival += dt * 0.65
    }
    if (g.ore.hp > 0) g.rival += dt * 0.51
    if (g.spawnTime < g.time) {
      g.unit('lancer', 84, 54, -1, { hunt: true })
      g.spawnTime = g.time + 13
    }
    won = g.score >= 100
    lost = g.rival >= 100
    g.detail = floor(g.score) + '  /  100     Enemy ' + floor(g.rival)
    g.target = g.zones.find((o) => o.hold < 1) || g.zones[0]
  }
  if (m === 'hold' || m === 'endless') {
    if (!g.started && g.time >= g.nextWave) {
      g.started = true
      for (let j = 0; j < min(24, 3 + g.wave * 2); j++) {
        let a = g.rand() * tau
        g.unit(g.roster[j % 6], 48 + cos(a) * 24, 63 + sin(a) * 24, -1, {
          wave: true,
          speed: min(9, 4 + g.wave * 0.25),
        })
      }
    }
    let alive = g.units.filter((o) => o.hp > 0 && o.wave)
    g.target = alive[0] || g.home || g.pads[0]
    g.detail = 'Wave ' + g.wave + '   /   ' + alive.length + ' hostiles'
    if (g.home) {
      lost = g.home.hp <= 0
      g.detail += '   /   ' + Math.ceil(g.home.hp) + ' HP'
    }
    if (!alive.length && g.started) {
      if (m === 'hold' && g.wave === 3) won = true
      else g.choice = true
    }
  }
  if (p.hp <= 0 && g.save.protocol === 6 && !g.phoenix) {
    g.phoenix = true
    p.hp = p.max * 0.42
    p.dead = false
    g.health[g.slot] = p.hp
    p.shield = 80
    g.invuln = 3
    fx(g, 'pulse', p, 1, { r: 10 })
    notify(g, 'Phoenix  /  Hull restored')
  }
  if (lost || p.hp <= 0) {
    g.end = 'lost'
    g.reason =
      p.hp <= 0
        ? 'Hull breached  ·  ' + (g.lastSource || 'Enemy fire')
        : g.failure ||
          (m === 'intel'
            ? 'Base lockdown'
            : m === 'clock'
              ? 'Weapon launched'
              : m === 'hold'
                ? 'Relay lost'
                : m === 'scrap'
                  ? 'Resource race lost'
                  : m === 'escort'
                    ? 'Convoy lost'
                    : 'Target escaped')
  } else if (won) g.end = 'won'
}
export function tick(g, i, dt) {
  if (g.end || g.choice) return
  if (g.stop > 0) {
    g.stop -= dt
    return
  }
  g.time += dt
  g.shake *= 0.75
  g.detected = false
  for (let o of g.fx) {
    o.life -= dt
    o.x += (o.vx || 0) * dt
    o.y += (o.vy || 0) * dt
    o.z += (o.vz || 0) * dt
    if (o.vz) o.vz -= dt * 22
  }
  g.fx = g.fx.filter((o) => o.life > 0)
  if (g.time - g.lastKill > 7) g.vet = max(0, g.vet - dt * 3.2)
  const tier = g.vet >= 95 ? 3 : g.vet >= 56 ? 2 : g.vet >= 24 ? 1 : 0
  if (tier > g.tier) {
    sound(g, 'grid')
    notify(g, ['', 'Veteran', 'Elite', 'Heroic'][tier])
  }
  g.tier = tier
  pilot(g, i, dt)
  for (const o of g.units) if (o.hp > 0) passive(g, o, dt)
  ordnance(g, dt)
  network(g)
  if (g.power && on(g.radar) && g.time > g.nextStrike && g.detected) {
    let time = 2.7
    g.warnings.push({
      ...at(g.p.x, g.p.y),
      r: 5,
      d: 105,
      time,
      total: time,
      team: -1,
      w: 7,
      emp: g.counter === 1,
    })
    sound(g, 'warn')
    dispatch(g, 5)
    g.nextStrike = g.time + 14
  }
  if (g.mods.includes(0) && g.time > g.storm) {
    g.warnings.push({ ...at(g.p.x, g.p.y), r: 6, d: 85, time: 2, total: 2, team: 0, w: 11, emp: true })
    g.storm = g.time + 10
    sound(g, 'warn')
  }
  g.health[g.slot] = max(0, g.p.hp)
  if (g.drill) {
    exercise(g, i)
    return
  }
  mission(g, dt)
  situation(g)
}
