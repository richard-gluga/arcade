import test from 'node:test'
import assert from 'node:assert/strict'
import { battle, tick, hack } from '../battle.js'
import { activate, canAutoFire, destroy, hit, ordnance, reward, shoot } from '../combat.js'
import { initial, upgrade, validate, settle, merge } from '../progress.js'
import { available, hulls, weapons, missions, fits } from '../data.js'
import { siteMission } from '../blacksites.js'
import { branchStart, study, projects } from '../vault.js'
import { wet, mount } from '../field.js'
import { dist } from '../math.js'
import { candidate, partOptions, menu } from '../menu.js'

const park = (g, q) => Object.assign(g.p, { x: q.x, y: q.y, vx: 0, vy: 0 })
const run = (g, seconds) => {
  for (let i = 0; i < seconds * 60 && !g.end; i++) tick(g, { aim: g.main, x: 0, y: 0 }, 1 / 60)
}

test('a 1.3 pilot retains progress and menus after upgrading, merging and reloading', () => {
  const v = initial()
  v.maps.length = 16
  v.kits.length = 7
  v.mods.length = v.mastery.length = 14
  for (const name of ['ciphers', 'research', 'protocol']) delete v[name]
  v.credits = 1826
  v.plans = 6
  v.wins = [0, 1, 3, 4, 5]
  v.maps[15].best = 125
  v.aces = [15, 1, 0]
  v.mastery[6] = 903
  v.owned.push(4)
  v.bay[1] = 4
  v.maps[5].seen = [61, 62]
  v.maps[1].medals = [2]
  assert(validate(v))
  const s = upgrade(structuredClone(v))
  assert(validate(s))
  assert.equal(s.maps[15].best, 125)
  assert.equal(s.mastery[6], 903)
  assert.deepEqual(s.bay, v.bay)
  assert.deepEqual(s.maps.slice(0, 16), v.maps)
  assert.equal(s.credits, 1826)
  assert(available(s, 16) && available(s, 19) && !available(s, 22))
  s.ciphers = [0]
  s.wins.push(16)
  s.rev++
  study(s, 0)
  const synced = merge(v, JSON.parse(JSON.stringify(s)))
  assert(validate(synced))
  assert.equal(synced.protocol, 0)
  assert.equal(synced.plans, 5)
  assert.deepEqual(synced.ciphers, [0])
  assert.equal(synced.aces[0], 15)
  assert(!validate({ ...s, protocol: 4 }))
  assert(!validate({ ...s, ciphers: [3] }))
  assert(!validate({ ...s, research: [20] }))
  assert(!validate({ ...s, wins: [15] }))
  assert(!validate({ ...s, mastery: v.mastery }))
})

test('nine new operations have distinct layouts with dry, clear objectives', () => {
  const plans = new Set()
  for (let id = 16; id < missions.length; id++) {
    const g = battle(initial(), id)
    plans.add(JSON.stringify(g.roads))
    const items = [g.p, ...g.pads, g.main, ...g.plants, ...g.nodes, g.cache].filter(Boolean)
    for (const [j, obj] of items.entries()) {
      const message = missions[id].name + ' at ' + obj.x + ',' + obj.y
      assert(!wet(g, obj), message)
      for (const v of items.slice(j + 1)) assert(dist(obj, v) > (obj.r || 4) + (v.r || 4), message)
      for (const u of g.units)
        if (u.solid && obj !== u) assert(dist(obj, u) > (obj.r || 2) + u.r - 0.4, message + ' ' + u.kind)
    }
  }
  assert.equal(plans.size, 9)
})

test('both assignments and a field cipher are required for each vault and losses preserve recovered ciphers', () => {
  const s = initial()
  for (const f of [0, 1, 2]) {
    const id = branchStart(f)
    if (!f) {
      assert(!available(s, id))
      s.wins.push(0)
    }
    assert(available(s, id))
    assert(!available(s, id + 1))
    for (const n of [id, id + 1]) {
      const g = battle(s, n)
      assert(g.cache)
      const result = settle(s, g, true)
      assert(result.plans >= 3)
      assert(!available(s, id + 2))
    }
    const replay = battle(s, id + 1)
    park(replay, replay.cache)
    run(replay, 0.1)
    assert(replay.foundCipher)
    const before = s.plans
    settle(s, replay, false)
    settle(s, replay, false)
    assert.equal(s.plans, before + 1)
    assert.equal(battle(s, id).cache, undefined)
    assert(available(s, id + 2))
    const vault = battle(s, id + 2)
    settle(s, vault, false)
    assert(!s.owned.includes(7 + f))
    settle(s, battle(s, id + 2), true)
    assert(s.owned.includes(7 + f))
    assert(validate(s))
    assert(!study(s, 6) || f === 2)
  }
  assert.equal(s.protocol, 6)
  assert.equal(s.owned.length, 6)
})

test('project costs, prerequisite locks, re-equipping and weapon sockets are enforced', () => {
  const s = initial()
  for (const i of projects.keys()) assert(!study(s, i))
  s.wins = [16, 17, 19, 20, 22, 23]
  assert(!study(s, 0))
  s.plans = 12
  for (let i = 0; i < 6; i++) {
    assert(study(s, i))
    const bp = s.plans
    if (i % 2) {
      const w = projects[i].weapon
      assert(s.gear.includes(w))
      const index = [0, 1, 2][(i - 1) / 2]
      const item = partOptions(s, 0, s.kits[0], 'gun', index).find((o) => o.i === w)
      assert.equal(item.price, 0)
      assert(fits(0, candidate(s.kits[0], 0, 'gun', index, w)))
      assert(!study(s, i))
    } else {
      assert.equal(s.protocol, i)
      study(s, i)
      assert.equal(s.protocol, -1)
      study(s, i)
    }
    assert.equal(s.plans, bp)
  }
  assert.equal(s.plans, 0)
  assert(validate(s))
})

test('the laboratory changes actual combat and the emergency repair triggers once', () => {
  const s = initial()
  s.plans = 40
  s.wins = [16, 19, 22, 18, 21, 24]
  study(s, 0)
  const g = battle(s, 0)
  g.heat = 67
  activate(g, 2, g.main)
  assert.equal(g.p.shield, 35)
  assert.equal(g.heat, 32)
  study(s, 2)
  hack(g, g.gate)
  assert(g.cloak > 4)
  study(s, 4)
  g.cap = 5
  const rival = g.unit('tank', g.p.x + 3, g.p.y)
  for (let j = 0; j < 4; j++) reward(g, rival)
  assert(rival.emp > 0 && g.cap === 40)
  study(s, 6)
  g.invuln = 0
  hit(g, g.p, 1e5, -1, 1, rival)
  run(g, 0.05)
  assert(g.phoenix && g.p.hp > 0 && !g.end)
  g.invuln = 0
  hit(g, g.p, 1e5, -1, 1, rival)
  run(g, 0.05)
  assert.equal(g.end, 'lost')
})

test('recording silences automatic fire, manual fire resets a partial recording and timers can expire', () => {
  const g = battle(initial(), 19)
  park(g, g.nodes[0])
  g.p.t = 0
  const u = g.unit('tank', g.p.x + 8, g.p.y)
  assert(!canAutoFire(g, { autoFire: true, lock: u }, 1))
  siteMission(g, 1)
  assert(g.nodes[0].progress > 0)
  shoot(g, g.p, 1, 0, u)
  siteMission(g, 0.1)
  assert.equal(g.nodes[0].progress, 0)
  const run = battle(initial(), 20)
  park(run, run.nodes[1])
  siteMission(run, 1)
  assert.equal(run.phase, 0)
  park(run, run.nodes[0])
  siteMission(run, 1)
  assert.equal(run.phase, 1)
  siteMission(run, 11)
  assert.equal(run.failure, 'Out of fuel')
  const forge = battle(initial(), 17)
  for (const n of forge.nodes) {
    park(forge, n)
    siteMission(forge, 3)
  }
  siteMission(forge, 28)
  assert.equal(forge.failure, 'Forge detonation')
})

test('shield windows and drone reinforcements prevent premature vault and hub kills', () => {
  const g = battle(initial(), 24),
    b = g.prize
  const strike = () => hit(g, b, 1e6, 1, 1, g.p)
  strike()
  assert.equal(b.hp, b.max)
  g.screen.forEach((o) => destroy(g, o))
  strike()
  siteMission(g, 0.1)
  assert.equal(b.hp, b.max * 0.5)
  assert(g.screen.every((o) => o.hp > 0))
  strike()
  assert(b.hp > 0)
  g.screen.forEach((o) => destroy(g, o))
  strike()
  assert.equal(b.hp, 0)
  assert(!siteMission(g, 0.1))
  park(g, g.wreck)
  assert(siteMission(g, 2.1))
  const port = battle(initial(), 23)
  hit(port, port.main, 1e6, 1, 1, port.p)
  assert.equal(port.main.hp, port.main.max)
  park(port, port.nodes[0])
  siteMission(port, 0.1)
  assert(port.clock > 15)
  siteMission(port, 17)
  hit(port, port.main, 1e6, 1, 1, port.p)
  assert.equal(port.main.hp, port.main.max)
})

test('research weapons attach charges, spread five projectiles and pull before detonation', () => {
  const g = battle(initial(), 0),
    p = g.p
  g.units = [p]
  p.x = 30
  p.y = 35
  const enemy = g.unit('tank', 38, 35, -1, { hp: 800, max: 800 })
  shoot(g, p, 14, 0, enemy)
  for (let i = 0; i < 20; i++) ordnance(g, 1 / 60)
  const before = enemy.hp
  assert(g.warnings.some((b) => b.attached === enemy))
  enemy.y += 7
  for (let i = 0; i < 60; i++) ordnance(g, 1 / 60)
  assert(enemy.hp < before)
  enemy.y = 35
  shoot(g, p, 15, 0, enemy)
  assert.equal(new Set(g.shots.map((b) => b.vy)).size, 5)
  g.shots = []
  shoot(g, p, 16, 0, { x: 45, y: 35 })
  for (let i = 0; i < 50; i++) ordnance(g, 1 / 60)
  assert(enemy.x > 40)
  for (let i = 0; i < 50; i++) ordnance(g, 1 / 60)
  assert(g.usage[16] > 0 && g.usage[14] > 0)
  assert.equal(weapons.length, 17)
})

test('prototype boosts, escort rebuilding, swaps and ace memory work with the extended roster', () => {
  const s = initial()
  s.owned.push(7, 8, 9)
  s.bay = [7, 8, 9]
  const g = battle(s, 1)
  const u = g.unit('tank', g.p.x + 4, g.p.y)
  activate(g, 2, g.main)
  assert(u.emp && u.hp < u.max)
  mount(g, 1)
  activate(g, 2, g.main)
  assert(g.cloak && g.units.some((o) => o.kind === 'decoy'))
  mount(g, 2)
  run(g, 0.1)
  assert.equal(g.wings.length, 2)
  const [drone] = g.wings
  destroy(g, drone)
  drone.rebuild = 0.01
  run(g, 0.15)
  assert(g.wings[0] !== drone && g.wings[0].hp > 0)
  mount(g, 0)
  assert(!g.wings)
  g.usage[14] = 1200
  g.ace.alert = true
  settle(s, g, false)
  assert(validate(s))
  assert.equal(battle(s, 1).ace.resist, 14)
  assert.equal(hulls.length, 10)
})

test('unrecovered vault names and vehicle names stay classified in the menus', () => {
  for (const id of [18, 21, 24]) {
    const state = { id, page: 'map', s: initial(), slot: 0, first: 0, tab: 0, threat: [] }
    const html = menu(state)
    assert(!html.includes(missions[id].name))
    assert(!html.includes('data-act="deploy"'))
    state.page = 'research'
    state.lab = missions[id].f
    assert(!menu(state).includes('>' + hulls[state.lab + 7].name + '<'))
  }
})
