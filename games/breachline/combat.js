import { sin, cos, dist, angle, turn, min, max, abs, hypot, tau } from './math.js'
import { weapons, skills } from './data.js'
import { at, cover, generators, on } from './field.js'
export const blast = [1, 2, 5, 6, 7, 8, 13, 14, 16]
export const notify = (g, msg) => {
  g.messages.unshift({ msg, until: g.time + 3 })
  g.messages.length = min(3, g.messages.length)
}
export const sound = (g, key, o = g.p) => {
  if (dist(g.p, o) < 31 && g.audio.length < 10) g.audio.push(key)
}
export function fx(g, type, o, life = 0.55, extra = {}) {
  if (g.fx.length < 320) g.fx.push({ x: o.x, y: o.y, z: o.z || 0, type, life, max: life, ...extra })
}
export function burst(g, o, r = 1) {
  fx(g, 'boom', o, 0.42, { r })
  for (let i = 0; i < 10 * r; i++) {
    const a = g.rand() * tau,
      v = 3 + g.rand() * 11
    fx(g, 'spark', o, 0.24 + g.rand() * 0.46, { vx: cos(a) * v, vy: sin(a) * v, vz: g.rand() * 9, z: 1 })
  }
  sound(g, 'blast', o)
  if (dist(g.p, o) < 15) g.shake = max(g.shake, r * 0.16)
}
export function repair(o, n) {
  if (o.hp > 0) o.hp = min(o.max, o.hp + n)
}
export function momentum(g, n) {
  g.vet = min(100, g.vet + n * (g.trees[0] > 1 ? 1.35 : 1))
  g.lastKill = g.time
}
export function stun(g, o, d = 4) {
  o.emp = max(o.emp, d * (o === g.p && g.tier === 3 ? 0.25 : g.f === 2 && g.counter === 4 ? 0.45 : 1))
  o.shield = 0
}
export function network(g) {
  const power = g.plants.filter(on).length >= (g.f === 2 ? 2 : g.plants.length)
  if (g.power !== power) {
    g.power = power
    notify(g, power ? 'Grid restored' : 'Low power  /  defenses offline')
    sound(g, 'grid')
    for (let o of g.units) if (o.building) o.off = !power
  }
}
export function reward(g, o) {
  let haul = ['train', 'collector'].includes(o.kind) ? 295 : o.building ? 85 : o.soft ? 12 : 35
  g.cash += Math.round(haul * (g.trees[2] ? 1.3 : 1))
  g.kills++
  if (g.save.protocol === 4 && g.kills % 4 === 0) {
    g.cap = min(g.hull === 2 ? 135 : 100, g.cap + 35)
    for (const u of g.units) if (u.team < 0 && dist(g.p, u) < 11) stun(g, u, 2.4)
    fx(g, 'pulse', g.p, 0.65, { r: 11 })
    notify(g, 'Flux loop  /  EMP')
  }
  g.xp += o.building ? 36 : 14
  if (o.kind === 'lab' || o === g.ace || o === g.boss) {
    g.plans += 3
    notify(g, 'Blueprints recovered')
  }
  if (o === g.ace || o === g.boss || (o === g.main && g.mods.length >= 2)) {
    const id = g.save.gear.includes(12) || g.loot.includes(12) ? 13 : 12
    g.loot.push(id)
    notify(g, 'Prototype  /  ' + weapons[id].name)
  }
  let close = dist(g.p, o) < 11
  momentum(g, (close ? 9 : 6) + (g.time - g.lastKill < 4 ? 3 : 0))
  if (g.tier === 3) {
    repair(g.p, 12)
    if (g.trees[0] > 2) g.p.shield = min(150, g.p.shield + 25)
  }
}
export function destroy(g, o, team = 1) {
  if (o.dead) return
  o.hp = 0
  o.dead = true
  if (team === 1 && o.team === -1 && !o.soft && dist(o, g.p) < 20) g.stop = 0.04
  if (o.solid) g.revision++
  burst(g, o, o.building ? 2 : o.soft ? 0.5 : 1.15)
  if (o === g.p) return
  if (o.team === -1 && team === 1 && !o.fake) reward(g, o)
  if (o.kind === 'fuel' || o.kind === 'silo' || o.kind === 'crystal') {
    const r = o.kind === 'fuel' ? 4.8 : 8
    g.fire.push({ ...at(o.x, o.y), r, time: 3.6, team })
    splash(g, o, r, 146, team, 2, true)
  }
  if (o.kind === 'dummy') stun(g, g.p)
  if (o.kind === 'crate' && team === 1) {
    g.cash += 55
    if (!g.mods.includes(3)) repair(g.p, 100)
    notify(g, g.mods.includes(3) ? '+55 credits' : 'Repair  /  +55 credits')
  }
  if (o.kind === 'dam') {
    g.water.push({ x: o.x, y: o.y - 10, w: 12, l: 21 })
    for (const u of g.units)
      if (!u.air && !u.building && u.team && abs(u.x - o.x) < 6 && abs(u.y - o.y + 10) < 10)
        hit(g, u, 400, 0, 1, o)
  }
  if (generators.includes(o.kind)) network(g)
  if (o === g.train || o === g.ore) g.funds = 0
  if (o.building || o.kind === 'tank' || o.solid) {
    g.drops.push({ ...at(o.x, o.y), size: o.r, time: g.time })
    if (g.drops.length > 80) g.drops.shift()
    if (o.solid) {
      for (let i = 0; i < 7; i++)
        fx(g, 'smoke', o, 1.3, { vx: cos(i) * 2, vy: sin(i) * 2, z: 0.3 + i * 0.19, vz: 1.5 })
    }
  }
  if (o.team === -1 && g.rand() < 0.12 && !g.mods.includes(3)) g.spawn('crate', o.x, o.y, 12, 0.75)
  if (g.mods.includes(2) && o.team === -1 && !o.building) splash(g, o, 4, 40, 1, 1, true)
}
export function armor(dot, sloped = false) {
  return dot > 0.64 ? (sloped ? 0.31 : 0.5) : dot < -0.64 ? (sloped ? 2.2 : 1.75) : 1
}
export function protectedTarget(g, o) {
  return (
    (o === g.main && g.mode === 'battery' && g.clock <= 0) ||
    (o === g.prize && ((g.f === 0 && g.power) || (g.f === 2 && g.screen.some((u) => u.hp > 0))))
  )
}
export function hit(g, o, damage, team, w, from) {
  if (
    !o ||
    o.hp <= 0 ||
    o.kind === 'cliff' ||
    (g.drill && (o === g.gate || (o === g.dummy && g.drill === 7)))
  )
    return
  const p = g.p,
    isPlayer = o === p,
    explosive = blast.includes(w)
  if (
    protectedTarget(g, o) ||
    (o === g.main && g.mode === 'siege' && !g.breached) ||
    (o === g.boss && (g.stageUntil > g.time || g.wards.some((w) => w.hp > 0)))
  ) {
    fx(g, 'shield', o, 0.22)
    return
  }
  if (o.kind === 'crystal' && !explosive) return
  if (o.kind === 'fuel' && o.burn) return
  if (o.kind === 'fuel' && explosive && dist(o, from) > 1 && !o.burn) {
    o.burn = 0.42
    return
  }
  if ((o.kind === 'tunnel' && (w === 8 || w === 9)) || (o.kind === 'pill' && w === 9)) damage = 1e4
  if (isPlayer) {
    if (from.kind === 'fuel') {
      if (g.time < (g.fuelGrace || 0)) return
      g.fuelGrace = g.time + 0.82
      damage *= 0.32
    }
    if (g.swap || g.jump > 0 || g.invuln > 0) return
    if (g.hull === 1 && hypot(p.vx, p.vy) > 12 && g.rand() < 0.45) return
    if (g.surge && damage >= 10) {
      g.surge = false
      splash(g, p, 7, 68, 1, 1)
      sound(g, 'grid')
      return
    }
    if (g.kit.parts[1] === 6) damage *= explosive ? 0.56 : w === 10 ? 1.6 : 1
    damage *= g.mods.includes(2) ? 1.3 : 1
    damage *= 0.93 ** g.aug[1]
    g.last = g.time
    g.hit = 0.26
    g.incoming = angle(p, from)
    if (damage >= 1)
      g.lastSource =
        from.name ||
        { fuel: 'Fuel blast', mine: 'Minefield', crystal: 'Crystal blast', boss: 'Command armor' }[
          from.kind
        ] ||
        from.kind ||
        'Artillery'
    sound(g, 'hit')
  }
  if (w === 0) damage *= o.shield > 0 || o.soft || o.kind === 'bike' ? 1.9 : o.building ? 0.38 : 0.48
  if (w === 5) damage *= o.air || o.soft ? 2.5 : 0.82
  if (w === 7 || w === 13) damage *= o.building ? 1.55 : 1
  if (o.acid > 0) damage *= 1.4
  if (w === 3) o.acid = 8
  if (o.team && o.shield > 0 && w !== 11 && w !== 12) {
    let n = min(damage, o.shield)
    o.shield -= n
    damage -= n
    fx(g, 'shield', o, 0.22)
  }
  if (!o.building && o.team && !o.air && !o.soft && w !== 11 && w !== 12) {
    const a = angle(o, from),
      dot = cos(a - o.a)
    damage *= armor(dot, isPlayer ? g.kit.parts[1] === 5 : o.kind === 'tank' && g.f === 0)
    if (dot < -0.64) {
      if (team === 1 && g.trees[0]) damage *= 1.35
      fx(g, 'smoke', o, 0.78, { z: 2 })
    }
    if (dot > 0.64 && w === 0) {
      damage *= 0.4
      fx(g, 'spark', o, 0.23, { vz: 10 })
      sound(g, 'ping', o)
    }
    if (w === 1) {
      o.vx -= cos(a) * (isPlayer ? 1.8 : 5)
      o.vy -= sin(a) * (isPlayer ? 1.8 : 5)
    }
  }
  if ((o === g.ace && o.resist === w) || (o.team === -1 && g.counter === 4 && g.history === w)) damage *= 0.4
  if (o === g.ace && g.f === 1 && o.resist >= 0 && [9, 10, 11, 12].includes(w)) damage *= 0.66
  if (g.scan && o.fake) damage = 1e4
  if (team === 1 && o.team === -1 && w >= 0) {
    g.usage[w] += Math.ceil(min(o.hp, damage))
    g.payout += min(o.hp, damage) * 0.05
    if (g.payout >= 1) {
      g.xp += Math.floor(g.payout)
      g.payout %= 1
    }
    if (w === 12) p.shield = min(170, p.shield + damage * 0.15)
    if (g.tier === 3) {
      o.acid = max(o.acid, 2)
      damage *= 1.25
    }
  }
  if (o === g.prize && g.f === 2 && !g.escortLaunched) damage = min(damage, max(0, o.hp - o.max * 0.5))
  if (o === g.boss && g.stage < 3) damage = min(damage, max(0, o.hp - o.max * (g.stage === 1 ? 0.66 : 0.32)))
  o.hp -= damage
  o.flash = 0.08
  o.seenAt = g.time
  if (o.hp <= 0) {
    if (isPlayer && g.trees[2] >= 2 && !g.second) {
      g.second = true
      p.hp = p.max * 0.33
      g.invuln = 2
      notify(g, 'Second wind')
      return
    }
    if (o === g.intel || o === g.depot || (g.mode === 'heist' && o === g.main)) {
      o.hp = 1
      return
    }
    destroy(g, o, team)
  }
}
export function splash(g, pos, r, d, team, w, both = false, ignore = null) {
  fx(g, 'boom', pos, 0.35, { r: r * 0.42 })
  for (const u of g.units) {
    if (u === ignore || u.hp <= 0 || (!both && u.team === team) || u.kind === 'cliff') continue
    let a = max(0, dist(u, pos) - u.r)
    if (a < r) hit(g, u, d * (1 - (a / r) * 0.7), team, w, pos)
  }
}
export function hidden(g, u) {
  const mine = u.kind === 'mine' || u.kind === 'gridmine'
  if (u === g.prize || u.sentry || (u.fake && u.kind === 'prototype')) return false
  if ((!mine && u.team !== -1) || g.scan || g.hull === 1 || dist(g.p, u) < 5 || g.time - u.seenAt < 1.5)
    return false
  if (mine) return !g.seen.has(u.key)
  return u.stealth || (g.veil && on(g.veil) && g.veil.team === -1 && u !== g.veil && dist(g.veil, u) < 11)
}
export function nearest(g, o, range, test) {
  let near = null
  for (let u of g.units)
    if (u !== o && u.hp > 0 && test(u)) {
      let d = dist(o, u) - u.r
      if (d < range) {
        range = d
        near = u
      }
    }
  return near
}
export function target(g, o, aim, range = 27, width = 1.1) {
  const a = angle(o, aim)
  return nearest(
    g,
    o,
    range,
    (u) =>
      u.team === -o.team &&
      !hidden(g, u) &&
      cos(angle(o, u) - a) > 0 &&
      abs(sin(angle(o, u) - a)) * dist(o, u) < u.r + width,
  )
}
function firemod(g, u, w) {
  if (!u || u.hp <= 0) return
  const mods = g.save.mods[w]
  if (mods.includes(1)) u.ember = 2
  if (mods.includes(3)) u.emp = max(u.emp, 0.17)
}
const reachOf = (w) => (w === 15 ? 19 : w === 9 ? 10 : w === 3 ? 13 : 29)

export function shoot(g, o, w, a, aim, power = 1) {
  o.fired ??= {}
  o.fired[w] = g.time
  const p = o === g.p,
    team = o.team,
    gun = weapons[w],
    d = gun.damage * power
  const reach = reachOf(w)
  const point = (r) => at(o.x + cos(a) * r, o.y + sin(a) * r)
  let pos = point(p ? 2.7 : o.r)
  const z = (o.z || 0) + (o.soft ? 0.65 : 1.45)
  if (p) g.lastShot = g.time
  if (p && [1, 4, 7, 13, 14].includes(w)) g.kick = 0.11
  if (w === 8) {
    g.mines.push({ ...at(o.x, o.y), team, d, time: 68, emp: g.save.mods[8].includes(3) })
    return
  }
  if (w === 16) {
    const loc = point(min(reach, dist(o, aim)))
    g.warnings.push({
      ...loc,
      r: 5.8,
      time: 1.5,
      total: 1.5,
      team,
      w,
      d,
      from: { ...at(o.x, o.y), name: o.name },
      mods: p,
    })
    sound(g, 'charge', o)
    return
  }
  if (w === 7 || w === 13) {
    let loc = point(min(29, dist(o, aim)))
    g.warnings.push({ ...loc, r: 4.6, time: 1.6, team, w, d, total: 1.6, from: at(o.x, o.y) })
    sound(g, 'cannon', o)
    return
  }
  if ([4, 9, 10, 11, 12].includes(w)) {
    let targets = g.units
      .filter(
        (u) =>
          u.hp > 0 &&
          u !== o &&
          u.team !== team &&
          dist(o, u) < reach &&
          cos(angle(o, u) - a) > 0 &&
          abs(sin(angle(o, u) - a)) * dist(o, u) < u.r + (w === 9 ? 2 : 0.47),
      )
      .sort((x, y) => dist(x, o) - dist(y, o))
    let first = targets[0],
      end = first && w !== 4 ? first : point(reach)
    if (w === 10) {
      if (o.focus !== first) o.ramp = 0
      o.focus = first
      o.ramp = min(2.6, (o.ramp || 0) + 0.09)
      targets = targets.slice(0, 1)
    }
    if (w === 11 || w === 12) {
      targets = targets.slice(0, 1)
      for (let j = 0; targets.length && j < 3; j++) {
        let next = nearest(g, targets.at(-1), 8, (x) => x.team === -team && !targets.includes(x))
        if (!next) break
        targets.push(next)
      }
    }
    if (w === 9 && g.rand() < 0.32) g.fire.push({ ...point(7), r: 2.6, time: 1.6, team })
    let last = pos
    for (const u of targets) {
      if (w === 11 || w === 12) {
        stun(g, u, 0.85)
        fx(g, 'arc', last, 0.23, { end: u, z })
        last = u
      }
      hit(g, u, d * (w === 10 ? 1.62 ** o.ramp : 1), team, w, o)
      if (p) firemod(g, u, w)
    }
    fx(g, w === 9 ? 'flame' : 'beam', pos, w === 4 ? 0.28 : 0.13, { end, z, team, w })
    sound(g, w === 4 ? 'rail' : 'beam', o)
  } else {
    const vel = [69, 39, 28, 30, 0, 46, 18][w] || 32
    const speed = w === 15 ? (p ? 54 : 35) : p ? vel : vel * 0.68
    let lock = w === 6 ? (p ? target(g, o, aim, reach, 6) : aim) : null
    for (let j = w === 15 ? -2 : 0; j <= (w === 15 ? 2 : 0); j++)
      g.shots.push({
        ...at(o.x, o.y),
        team,
        z,
        w,
        d,
        life: reach / speed,
        vx: cos(a + j * 0.092) * speed,
        vy: sin(a + j * 0.092) * speed,
        lock,
        aim: at(aim.x, aim.y),
        from: { ...at(o.x, o.y), kind: o.kind, name: o.name },
        high: p && (o.air || [4, 9].includes(g.hull)),
        mods: p,
      })
    fx(g, 'flash', pos, 0.12, { z })
    sound(g, w === 0 ? 'mg' : w === 1 || w === 14 ? 'cannon' : 'shot', o)
  }
  if (p && (w === 1 || w === 4)) {
    const recoil = (w === 4 ? 7 : 3) * (g.hull === 6 || g.hull === 0 ? 0.52 : 1)
    g.shake = 0.18
    o.vx -= cos(a) * recoil
    o.vy -= sin(a) * recoil
  }
}
export function ordnance(g, dt) {
  const p = g.p
  for (let b of g.shots) {
    if (b.life <= 0) continue
    if (b.lock && b.lock.hp > 0 && !g.cloak) {
      let a = turn(Math.atan2(b.vy, b.vx), angle(b, b.lock), dt * 3.9),
        v = hypot(b.vx, b.vy)
      b.vx = cos(a) * v
      b.vy = sin(a) * v
    }
    b.x += b.vx * dt
    b.y += b.vy * dt
    b.life -= dt
    if (b.team === -1 && g.matrix && blast.includes(b.w) && dist(b, p) < 7) {
      b.life = 0
      fx(g, 'arc', p, 0.15, { end: b, z: 2 })
      sound(g, 'ping')
      continue
    }
    if (b.w === 5)
      for (const m of g.shots)
        if (m.team !== b.team && blast.includes(m.w) && dist(m, b) < 3) {
          m.life = 0
          b.life = 0
        }
    const u = nearest(
      g,
      b,
      b.w === 5 ? 1.25 : 0.26,
      (x) =>
        x.team !== b.team &&
        !(b.high && cover.includes(x.kind)) &&
        (x.kind !== 'bridge' || (b.team === 1 && blast.includes(b.w) && dist(b, b.aim) < 3)) &&
        !(b.team < 0 && x.kind === 'mine'),
    )
    if (!u) continue
    if (b.w === 5 || b.w === 1 || b.w === 2 || b.w === 6)
      splash(
        g,
        b,
        (b.w === 5 ? 3.6 : 2.25) * (g.tier === 3 && b.team === 1 ? 1.25 : 1),
        b.d * 0.64,
        b.team,
        b.w,
        false,
        u,
      )
    if (b.w === 14)
      g.warnings.push({
        ...at(u.x, u.y),
        r: 4.3,
        d: b.d * 1.55,
        w: 14,
        team: b.team,
        time: 0.9,
        total: 0.9,
        attached: u,
      })
    hit(g, u, b.d, b.team, b.w, b.from)
    if (b.mods) firemod(g, u, b.w)
    fx(g, 'flash', b, 0.15)
    b.life = 0
  }
  g.shots = g.shots.filter((b) => b.life > 0)
  for (const m of g.mines) {
    m.time -= dt
    if (nearest(g, m, 1.3, (u) => u.team === -m.team && !u.air)) {
      splash(g, m, 4, m.d, m.team, 8)
      if (m.emp) for (let u of g.units) if (u.team === -m.team && dist(m, u) < 6) stun(g, u)
      m.time = 0
    }
  }
  g.mines = g.mines.filter((m) => m.time > 0)
  for (const b of g.warnings) {
    if (b.attached) {
      b.x = b.attached.x
      b.y = b.attached.y
    }
    if (b.w === 16) {
      for (const o of g.units) {
        if (o.team !== -b.team || o.hp <= 0 || o.building || o.sentry || !o.speed || o === g.boss) continue
        const d = dist(o, b)
        if (d > 10 || d < 0.6) continue
        const strength = dt * (o === p ? 0.72 : 1.85)
        o.x += (b.x - o.x) * strength
        o.y += (b.y - o.y) * strength
      }
    }
    b.time -= dt
    if (b.time > 0) continue
    if (g.matrix && b.team === -1 && dist(p, b) < 8 && b.from) {
      fx(g, 'arc', p, 0.2, { end: b })
      continue
    }
    if (b.mods)
      for (const u of g.units) if (u.team !== b.team && u.hp > 0 && dist(u, b) < b.r) firemod(g, u, b.w)
    burst(g, b, 2)
    splash(g, b, b.r, b.d, b.team, b.w, b.team === 0)
    if (b.emp && dist(p, b) < b.r) stun(g, p, 2)
    if (b.w === 13)
      for (let i = 0; i < 3; i++)
        g.mines.push({ x: b.x + cos(i * 2.1) * 3, y: b.y + sin(i * 2.1) * 3, time: 60, team: 1, d: 100 })
  }
  g.warnings = g.warnings.filter((b) => b.time > 0)
  let burning = false
  for (const f of g.fire) {
    f.time -= dt
    for (const o of g.units)
      if (o.hp > 0 && !o.air && o.kind !== 'fuel' && dist(o, f) < f.r) {
        if (o === p) {
          if (burning) continue
          burning = true
          g.lastSource = 'Burning ground'
        }
        hit(g, o, dt * (o === p ? 14 : 27), f.team, 9, f)
      }
  }
  g.fire = g.fire.filter((o) => o.time > 0)
}
export function activate(g, j, aim) {
  let p = g.p,
    k = j === 2 ? 0 : g.kit.active[j],
    [name, cd, cost] = skills[k]
  if (g.cap < cost || g.ability[j] > 0 || p.emp > 0 || g.swap) return
  if (k === 6 && g.power && on(g.radar)) {
    notify(g, 'Radar jam  /  cut power first')
    return
  }
  if (k === 3 && g.core) {
    notify(g, 'Core blocks cloak')
    return
  }
  g.ability[j] = cd * (g.tier >= 2 ? 0.7 : 1)
  g.cap -= cost
  sound(g, 'grid')
  if (k === 0) {
    sound(g, 'boost')
    g.boost = j === 2 ? [0.4, 0.65, 0.52, 0.67, 0.7, 0.58, 0.32, 0.5, 0.59, 0.48][g.hull] : 0.55
    if (g.save.protocol === 0) {
      const amount = min(g.heat, 35)
      g.heat -= amount
      p.shield = min(175, p.shield + amount)
      if (amount) fx(g, 'shield', p, 0.36)
    }
    if (g.hull === 7) {
      for (const u of g.units)
        if (u.hp > 0 && u.team < 0 && dist(u, p) < 8) {
          stun(g, u, 1.4)
          hit(g, u, 62, 1, 1, p)
        }
      fx(g, 'pulse', p, 0.53, { r: 8 })
      sound(g, 'blast')
    }
    if (g.hull === 8 && !g.core) {
      g.cloak = Math.max(3, g.cloak)
      g.unit('decoy', p.x, p.y, 1, { ttl: 5, hp: 175, max: 175, speed: 0, hull: 8 })
    }
    if (g.hull === 4) g.jump = 1.25
    if (g.kit.parts[2] === 11) g.heat += 16
  }
  if (k === 1) g.matrix = 6
  if (k === 2) g.surge = true
  if (k === 3) g.cloak = 15
  if (k === 4) g.repair = 4
  if (k === 5) {
    g.over = 5
    g.slow = 7
  }
  if (k === 6)
    g.warnings.push({ ...aim, r: 7, time: g.trees[1] > 3 ? 1.6 : 3, total: 3, w: 7, d: 500, team: 1 })
  if (k === 7) {
    for (let u of g.units) if (u.team === -1 && dist(p, u) < 13) stun(g, u)
    fx(g, 'pulse', p, 0.6, { r: 13 })
    network(g)
  }
  if (k === 8) for (let i = 0; i < 3; i++) g.unit('drone', p.x, p.y, 1, { role: i, ttl: 18 })
  if (k === 9)
    g.unit('decoy', p.x + 4 * cos(p.a), p.y + 4 * sin(p.a), 1, { ttl: 14, hp: 270, max: 270, speed: 0 })
  if (k === 10) {
    g.scan = 9
    fx(g, 'pulse', p, 1.1, { r: 42 })
    for (const o of g.units) if (o.team === -1 && dist(o, p) < 42) o.acid = 8
  }
  notify(g, name)
}
// Assisted primary fire uses the same traverse speed, reloads and heat as a
// trigger pull. Test each mount separately so a short-range gun can stay idle.
export function canAutoFire(g, i, w) {
  const u = i.lock
  if (
    !i.autoFire ||
    !u ||
    protectedTarget(g, u) ||
    (g.mode === 'listen' && g.nodes.some((o) => !o.done && dist(o, g.p) < 5)) ||
    u.hp <= 0 ||
    u.team !== -1 ||
    g.cloak ||
    i.hack ||
    w === 8
  )
    return false
  const delta = angle(g.p, u) - g.p.t,
    distance = dist(g.p, u)
  return distance < reachOf(w) && cos(delta) > 0 && abs(sin(delta)) * distance < u.r * 0.8 + 0.1
}

export function weaponsTick(g, i, dt) {
  const p = g.p
  g.heat = max(0, g.heat - dt * (g.tier ? 16 : 12))
  g.cap = min(g.hull === 2 ? 135 : 100, g.cap + dt * 7)
  if (g.heat >= 100) g.overheat = true
  if (g.heat < 42) g.overheat = false
  for (let j = 0; j < 3; j++) {
    g.ability[j] = max(0, g.ability[j] - dt)
    if (i.actions?.[j]) activate(g, j, i.aim)
  }
  if (g.repair) repair(p, p.max * dt * 0.1)
  if (p.emp || g.swap || g.repair || g.overheat) {
    g.charge = null
    return
  }
  if (g.charge) {
    const b = g.charge
    b.time -= dt
    if (b.time <= 0) {
      if (!b.automatic || canAutoFire(g, i, 4)) shoot(g, p, 4, p.t, i.aim, b.power)
      g.charge = null
    }
  }
  for (let j = 0; j < p.weapons.length; j++) {
    let w = p.weapons[j]
    if (w < 0) continue
    g.cool[j] -= dt
    if (g.cool[j] > 0) continue
    const primary = g.hull === 4 ? j === 2 : j % 2 === 0
    const automatic = primary && !i.fire && canAutoFire(g, i, w)
    if (!(primary ? i.fire || automatic : i.alt)) continue
    let spec = weapons[w],
      a = p.t,
      mods = g.save.mods[w]
    if (w === 10 && g.cap < 2) continue
    if (!automatic && mods.includes(2)) {
      let target = nearest(g, p, 13, (u) => u.soft && u.team < 0)
      if (target) a = angle(p, target)
    }
    if (g.kit.parts[0] !== 2 && hypot(p.vx, p.vy) > 6) a += (g.rand() - 0.5) * 0.084
    let power = (1 + g.aug[0] * 0.2) * (g.mods.includes(2) ? 1.3 : 1)
    g.cloak = 0
    g.cool[j] = spec.delay * (g.tier ? 0.8 : 1) * (g.over ? 0.5 : 1) * (mods.includes(0) ? 0.8 : 1)
    if (!g.over) g.heat += spec.cost
    if (w === 10) g.cap -= 1.7
    if (w === 4) {
      g.charge = { time: 0.48, power, automatic }
      sound(g, 'charge')
    } else if (w === 2) {
      for (let n = 0; n < 6; n++) g.salvo.push({ time: n * 0.075, power, automatic })
    } else shoot(g, p, w, a, i.aim, power)
  }
}
