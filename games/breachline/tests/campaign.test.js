import test from 'node:test'
import assert from 'node:assert/strict'
import { battle, tick, choose, swap, hack } from '../battle.js'
import { initial, validate, merge, settle } from '../progress.js'
import { available, missions, hulls, weapons, rank, doctrine, fits } from '../data.js'
import { shoot, armor, hit, hidden, destroy, nearest, activate } from '../combat.js'
import { dist, angle, view } from '../math.js'
import { gamepadState } from '../controls.js'
import { candidate, letters } from '../menu.js'
import { wet } from '../field.js'

const step = (g, n = 1, input = {}) => {
  for (let j = 0; j < n; j++) tick(g, { x: 0, y: 0, aim: g.main, ...input }, 1 / 60)
}
const create = (id = 0) => battle(initial(), id)
test('sockets, kits, retrofit costs and malformed saves', () => {
  let s = initial()
  assert(validate(s))
  for (let [i, k] of s.kits.entries()) assert(fits(i, k), hulls[i].name)
  const kit = s.kits[0]
  assert(!fits(0, candidate(kit, 0, 'gun', 1, 4)))
  const utility = candidate(kit, 0, 'part', 2, 10)
  assert.equal(utility.guns.length, 4)
  assert(fits(0, utility))
  assert(!fits(0, candidate(candidate(kit, 0, 'gun', 0, 11), 0, 'part', 0, 2)))
  assert.equal(rank(0), 1)
  assert.equal(rank(10000), 10)
  assert(!validate({ ...s, bay: [2, 2, 2] }))
  assert(!validate({ ...s, xp: Infinity }))
  assert(!validate({ ...s, mastery: [] }))
  assert(!validate({ ...s, maps: Array(16).fill({ seen: [99999] }) }))
  assert(!validate({ ...s, records: { highScore: -1 } }))
})
test('orthographic projection round-trips at all frame sizes', () => {
  for (const [w, h] of [
    [1280, 960],
    [1920, 1080],
    [390, 800],
    [720, 326],
  ]) {
    let v = view(w, h, { x: 34, y: 88 }),
      q = { x: 11, y: 43, z: 2 }
    assert(dist(q, v.world(...v.project(q), q.z)) < 1e-5)
  }
})
test('drive, tank steering, traverse and frontal, flank and rear impacts', () => {
  let g = create(),
    p = g.p
  step(g, 26, { x: 0, y: -1, aim: { x: 4, y: 88 } })
  assert(p.x < 34 && p.y < 88 && Math.abs(p.t - p.a) > 0.4)
  g = create()
  g.save.prefs.tank = true
  step(g, 20, { x: 1, y: 0 })
  assert(g.p.a > -1 && g.p.x === 34 && g.p.y === 88)
  assert.deepEqual(
    [1, 0, -1].map((d) => armor(d)),
    [0.5, 1, 1.75],
  )
  for (const [y, d] of [
    [84, 5],
    [92, 17.5],
  ]) {
    const g = create()
    g.invuln = 0
    hit(g, g.p, 10, -1, 1, { x: 34, y })
    assert.equal(g.p.max - g.p.hp, d)
  }
})
test('a complete outpost run via driving and firing, with zero scripted damage', () => {
  const g = create(),
    p = g.p
  const route = [
    [34, 64],
    [43, 54],
    [55, 60],
    [76, 65],
    [76, 38],
    [76, 26],
  ].map(([x, y]) => ({ x, y }))
  let index = 0
  for (let j = 0; j < 7200 && !g.end; j++) {
    const pos = route[index] || g.main
    if (dist(p, pos) < 3) index++
    const aim = nearest(g, p, 23, (u) => u.team === -1 && !hidden(g, u)) || g.main
    const a = angle(p, pos) + 0.6435
    const go = dist(p, pos) > 3 && !(aim !== g.main && dist(p, aim) < 12 && dist(p, aim) > 6)
    step(g, 1, {
      x: go ? Math.cos(a) : 0,
      y: go ? Math.sin(a) : 0,
      aim,
      fire: dist(p, aim) < 25,
      alt: g.heat < 60 && dist(p, aim) < 18,
    })
  }
  assert.equal(g.end, 'won')
  assert.equal(g.main.hp, 0)
  assert(g.kills > 4)
  const result = settle(g.save, g, true)
  assert(result.credits > 400 && result.plans > 0 && validate(g.save))
  assert(available(g.save, 1) && available(g.save, 2) && !available(g.save, 3))
})
test('tactical hacks, plant fuse, production clock and rogue squads', () => {
  const g = create()
  const plant = g.plants[0]
  g.p.x = plant.x
  g.p.y = plant.y + 4
  step(g, 160, { hack: true })
  assert(plant.timer > 3.7)
  step(g, 220)
  assert(g.power)
  step(g, 22)
  assert(!g.power)
  let time = g.factory.cd
  step(g, 60)
  assert(Math.abs(time - g.factory.cd - 0.5) < 0.001)
  hack(g, g.factory)
  assert.equal(g.units.filter((o) => o.team === 1 && o.kind === 'tank').length, 3)
  let sentry = g.units.find((o) => o.kind === 'tower')
  hack(g, sentry)
  assert.equal(sentry.team, 1)
  hack(g, g.bank)
  assert(g.cash >= 400)
})
test('landing zones block swaps outside a pad and preserve damage between deployments', () => {
  const g = create()
  assert(!swap(g, 1))
  g.p.hp = 300
  g.pad = g.pads[0]
  g.pad.progress = 1
  Object.assign(g.p, { x: g.pad.x, y: g.pad.y })
  assert(swap(g, 1))
  step(g, 239)
  assert.equal(g.slot, 0)
  step(g, 3)
  assert.equal(g.slot, 1)
  assert(g.drop > 0)
  assert.equal(g.health[0], 300)
  assert(!swap(g, 0))
})
test('all weapon and ability handlers produce finite state', () => {
  for (let w = 0; w < weapons.length; w++) {
    let g = create(),
      u = g.units.find((o) => o.kind === 'bike')
    shoot(g, g.p, w, angle(g.p, u), u)
    step(g, 115)
    assert(
      g.units.every((o) => [o.hp, o.x, o.y].every(Number.isFinite)),
      weapons[w].name,
    )
  }
  for (let k = 0; k < 11; k++) {
    let g = create()
    g.kit.active[0] = k
    destroy(g, g.radar)
    activate(g, 0, g.main)
    assert(g.ability[0] > 0 && g.cap < 100)
    step(g, 60)
  }
})
test('terrain hazards, capture, tactical bridge and drop physics', () => {
  const g = create(5)
  destroy(g, g.pipes[0])
  step(g, 120)
  assert.equal(g.pipes[8].hp, 0)
  const q = { x: 64, y: 64 }
  assert(!wet(g, q))
  destroy(g, g.bridges[0])
  assert(wet(g, q))
  destroy(g, g.dam)
  assert(wet(g, { x: 66, y: 40 }))
})
test('failed sortie, scouted rematch, doctrine, conflict merge and settlement idempotence', () => {
  const s = initial(),
    g = battle(s, 0)
  step(g, 5)
  g.cash = 100
  g.xp = 100
  g.plans = 4
  g.profile = [0, 4, 0, 2]
  const a = settle(s, g, false),
    b = settle(s, g, false)
  assert.equal(a, b)
  assert.equal(s.credits, 420)
  assert.equal(s.plans, 4)
  assert.equal(s.xp, 100)
  assert(s.maps[0].seen.length > 0)
  assert.equal(doctrine(s, 0), 2)
  const cloud = initial()
  cloud.records.highScore = 88988
  cloud.maps[0].seen = [489]
  const merged = merge(cloud, JSON.parse(JSON.stringify(s)))
  assert(validate(merged) && merged.records.highScore >= 88988)
  assert(battle(merged, 0).seen.has(489))
})
test('objective resolution in every sector, including extraction and wave decisions', () => {
  for (let [i, m] of missions.entries()) {
    const g = create(i)
    step(g)
    switch (m.mode) {
      case 'siege':
      case 'clock':
        destroy(g, g.main)
        break
      case 'hold':
      case 'endless':
        for (let wave = 0; wave < (i === 15 ? 2 : 3); wave++) {
          g.nextWave = 0
          step(g)
          for (let u of g.units) if (u.wave) destroy(g, u)
          step(g)
          if (g.choice) choose(g, i === 15 && wave ? 3 : 0)
        }
        break
      case 'hunt':
      case 'ambush':
        for (let u of g.trucks) destroy(g, u)
        break
      case 'escort':
        g.trucks[0].x = 102
        break
      case 'scrap':
        g.score = 99.99
        g.zones[0].hold = 1
        step(g, 5)
        break
      case 'intel':
        hack(g, g.intel)
        hack(g, g.depot)
        step(g, 245)
        break
      case 'heist':
        hack(g, g.main)
        break
      case 'boss':
        if (g.wards.length) {
          hit(g, g.boss, 5000, 1, 1, g.p)
          assert(g.boss.hp > 0)
          for (const ward of g.wards) destroy(g, ward)
        }
        hit(g, g.boss, 5000, 1, 1, g.p)
        break
    }
    step(g)
    assert.equal(g.end, 'won', m.name)
    settle(g.save, g, true)
    assert(validate(g.save), m.name)
  }
})
test('gamepad face lettering, digital triggers, deadzones and shoulders', () => {
  const s = initial()
  assert.equal(letters(s), 'BAYX')
  s.prefs.layout = 1
  assert.equal(letters(s), 'ABXY')
  const p = {
    axes: [0.12, 0.04, 0.14, 0.15],
    buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
  }
  assert.deepEqual(gamepadState(p), { x: 0, y: 0, ax: 0, ay: 0, held: [] })
  for (const [index, key] of [
    'Space',
    'Escape',
    'KeyF',
    'KeyB',
    'KeyQ',
    'KeyE',
    'KeyX',
    'KeyZ',
    'KeyG',
    'KeyP',
  ].entries()) {
    p.buttons[index] = { pressed: true, value: 1 }
    assert.deepEqual(gamepadState(p).held, [key])
    p.buttons[index] = { pressed: false, value: 0 }
  }
  p.buttons[7].value = 0.32
  assert(!gamepadState(p).held.length)
  p.buttons[7].value = 0.34
  assert.deepEqual(gamepadState(p).held, ['KeyZ'])
  p.buttons[7].value = 0
  p.buttons[14].pressed = true
  assert.equal(gamepadState(p).x, -1)
})

test('infiltrate under cloak, hijack the gun tower, secure the LZ and finish with the tank', () => {
  const g = battle(initial(), 0, [], 1),
    p = g.p
  const route = [
    [34, 74],
    [32, 74],
    [34, 67],
    [49, 64],
    [76, 65],
    [76, 38],
    [76, 26],
  ].map(([x, y]) => ({ x, y }))
  let index = 0
  for (let j = 0; j < 6000 && !g.end; j++) {
    const current = route[index] || g.main
    if (dist(p, current) < 1.3 && (index !== 1 || g.hacks) && (index !== 3 || g.slot === 0)) index++
    const t = nearest(g, p, 24, (o) => o.team < 0 && !hidden(g, o)) || g.main
    const a = angle(p, current) + 0.6435,
      go = dist(p, current) > 0.8
    step(g, 1, {
      x: go ? Math.cos(a) : 0,
      y: go ? Math.sin(a) : 0,
      aim: t,
      fire: g.slot === 0 && dist(p, t) < 25,
      alt: g.slot === 0 && g.heat < 65 && dist(p, t) < 18,
      hack: index === 1,
      switch: g.pad?.progress === 1 ? 0 : undefined,
      actions: [j === 0, false, false],
    })
  }
  assert.equal(g.pads[0].progress, 1)
  assert.equal(g.hacks, 1)
  assert.equal(g.slot, 0)
  assert.equal(g.end, 'won')
})
test('ace escapes with counters and its prototype bounty can only be collected once', () => {
  const s = initial(),
    first = battle(s, 2)
  first.ace.hp = 65
  first.ace.alert = true
  first.usage[4] = 210
  step(first, 185)
  assert(first.ace.left)
  settle(s, first, false)
  const next = battle(s, 3)
  assert.equal(next.ace.resist, 4)
  destroy(next, next.ace)
  settle(s, next, false)
  assert(s.gear.includes(12))
  assert(!battle(s, 4).ace)
})
test('reprogrammed prism arrays, shield virus and cascading relay failure', () => {
  const g = create(14),
    prisms = g.units.filter((u) => u.kind === 'prism')
  hack(g, prisms[0])
  assert(prisms.every((o) => o.team === 1))
  hack(
    g,
    g.units.find((o) => o.kind === 'pylon'),
  )
  assert.equal(g.virus, 12)
  assert.equal(g.boss.shield, 0)
  destroy(g, g.plants[0])
  assert(g.power)
  destroy(g, g.plants[1])
  assert(!g.power)
})
test('storm contract and high-threat earnings include salvage and mastery challenges', () => {
  let s = initial(),
    g = battle(s, 0, [0, 1, 2, 3])
  g.cash = 100
  g.plans = 2
  g.hacks = 2
  g.light = true
  const result = settle(s, g, true)
  assert.equal(result.credits, 1200)
  assert.deepEqual(result.medals, [0, 1, 2])
  assert.equal(result.plans, 15)
  assert.equal(s.maps[0].medals.length, 3)
})

test('a scan exposes buried mines and the black box preserves them for a heavier hull', () => {
  const s = initial(),
    g = battle(s, 0)
  const mine = g.units.find((o) => o.kind === 'mine')
  Object.assign(g.p, { x: mine.x - 10, y: mine.y })
  assert(hidden(g, mine))
  g.scan = 5
  step(g)
  assert(g.seen.has(mine.key))
  settle(s, g, false)
  const replay = battle(s, 0)
  assert(
    !hidden(
      replay,
      replay.units.find((o) => o.key === mine.key),
    ),
  )
})

test('gauntlet waves drop old infrastructure while carrying forward hull wear and augments', () => {
  const g = create(15)
  g.p.hp = 285
  g.choice = true
  choose(g, 1)
  assert.equal(g.f, 1)
  assert(!g.train && g.veil)
  g.choice = true
  choose(g, 0)
  assert.equal(g.f, 2)
  assert(!g.veil)
  assert.equal(g.p.hp, 285)
  assert.deepEqual(g.aug, [1, 1, 0])
})
