import test from 'node:test'
import assert from 'node:assert/strict'
import { battle, tick, hack } from '../battle.js'
import { initial, validate, settle } from '../progress.js'
import { view, dist, angle } from '../math.js'
import { laptopTarget } from '../controls.js'
import { hit, destroy } from '../combat.js'
import { wet } from '../field.js'
import { missions, par } from '../data.js'
import { prepareRange } from '../operations.js'

function play(g, seconds, controls) {
  let lock
  for (let j = 0; j < seconds * 60 && !g.end; j++) {
    const p = g.p,
      screen = view(1366, 723, { x: p.x, y: p.y - 1.7 })
    lock = laptopTarget(g, screen, lock)
    tick(
      g,
      { x: 0, y: 0, aim: lock || g.target || g.gate, lock, autoFire: true, ...controls(j / 60) },
      1 / 60,
    )
  }
}

test('the old diagonal rush cannot win and the straight road no longer explodes at spawn', () => {
  const straight = battle(initial(), 0)
  play(straight, 4, () => ({ x: 1 }))
  assert(straight.p.hp > straight.p.max * 0.5)
  const flank = battle(initial(), 0)
  play(flank, 24, (t) => ({ x: +(t < 11.75), y: -(t < 6.6) }))
  assert.notEqual(flank.end, 'won')
  assert.equal(flank.breached, undefined)
  assert.equal(flank.main.hp, flank.main.max)
  const gate = battle(initial(), 0)
  play(gate, 4, () => ({ x: 1, y: -1 }))
  assert(gate.tier < 3)
})

test('the command shield requires the gate, occupied uplink and a cut grid', () => {
  const g = battle(initial(), 0)
  hit(g, g.main, 9999, 1, 1, g.p)
  assert.equal(g.main.hp, g.main.max)
  hack(g, g.gate)
  g.pads[0].progress = 1
  destroy(g, g.plants[0])
  play(g, 2, () => ({}))
  assert.equal(g.link, 0)
  assert(!g.breached)
  hit(g, g.main, 9999, 1, 1, g.p)
  assert.equal(g.main.hp, g.main.max)
})

test('blast protection limits one fuel chain while leaving environmental fire dangerous', () => {
  const g = battle(initial(), 0)
  const drum = g.pipes[1]
  Object.assign(g.p, { x: drum.x, y: drum.y })
  g.invuln = 0
  const max = g.p.hp
  destroy(g, drum)
  const hurt = g.p.hp
  assert(hurt < max)
  destroy(g, g.pipes[0])
  assert.equal(g.p.hp, hurt)
  play(g, 1.2, () => ({ autoFire: false }))
  assert(g.p.hp < hurt && g.p.hp > 0)
})

test('each sector has a different road plan and reachable deployment and power sites', () => {
  const layouts = new Set()
  for (let id = 0; id < 15; id++) {
    const g = battle(initial(), id)
    layouts.add(JSON.stringify(g.roads))
    for (const point of [
      g.p,
      g.main,
      g.home,
      g.intel,
      g.depot,
      ...g.pads,
      ...g.plants,
      ...(g.zones || []),
    ].filter(Boolean)) {
      assert(!wet(g, point), missions[id].name)
      for (const u of g.units)
        if (u.solid && u !== point)
          assert(dist(point, u) > (point.r || 2) + u.r - 0.4, missions[id].name + ' ' + u.kind)
    }
  }
  assert.equal(layouts.size, 15)
})

test('training completes with driving, cloaking, hacking, capture, swap, rockets and boost', () => {
  const g = battle(initial(), 0, [], 1)
  prepareRange(g)
  const visited = new Set()
  play(g, 55, () => {
    visited.add(g.drill)
    const goal = g.target || g.rangeStart
    const a = angle(g.p, goal) + 0.6435
    const drive = [1, 3, 5, 8].includes(g.drill) && dist(g.p, goal) > (g.drill === 3 ? 4 : 1.5)
    return {
      x: drive ? Math.cos(a) : 0,
      y: drive ? Math.sin(a) : 0,
      autoFire: g.drill >= 4,
      hack: g.drill === 3,
      alt: g.drill === 7,
      actions: [g.drill === 2, false, g.drill === 8],
      switch: g.drill === 6 ? 0 : undefined,
    }
  })
  assert.equal(visited.size, 8)
  assert.equal(g.end, 'won')
  assert.equal(g.slot, 0)
  assert(g.hacks && g.boosted)
  assert.equal(g.save.xp, 0)
})

test('legacy pilots load and the timed medal is awarded at each individual par', () => {
  const pilot = initial()
  for (const k of ['tips', 'large', 'radio', 'intro']) delete pilot.prefs[k]
  assert(validate(pilot))
  assert(new Set(par).size > 6)
  for (const value of [par[0], par[0] + 0.1]) {
    const s = initial(),
      g = battle(s, 0)
    g.time = value
    assert.equal(settle(s, g, true).medals.includes(0), value <= par[0])
  }
})
