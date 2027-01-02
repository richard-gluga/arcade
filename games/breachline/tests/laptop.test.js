import test from 'node:test'
import assert from 'node:assert/strict'
import { battle, tick } from '../battle.js'
import { canAutoFire, weaponsTick } from '../combat.js'
import { laptopTarget } from '../controls.js'
import { view, angle } from '../math.js'
import { initial } from '../progress.js'

const screen = (p) => view(1366, 768, { x: p.x, y: p.y - 1.7 })
const step = 1 / 60

test('auto fire clears the first gate while driving diagonally without a pointer', () => {
  const g = battle(initial(), 0),
    p = g.p
  let lock = null
  for (let frame = 0; frame < 155; frame++) {
    lock = laptopTarget(g, screen(p), lock)
    tick(g, { x: 1, y: -1, aim: lock || g.main, lock, autoFire: true }, step)
  }
  assert(p.y < 75)
  assert(g.kills >= 2)
  assert(p.hp > 0)
})

test('cycling is sticky and drops dead, hidden, hacked, blocked and offscreen enemies', () => {
  const g = battle(initial(), 0),
    p = g.p,
    v = screen(p)
  const a = laptopTarget(g, v, null)
  const b = laptopTarget(g, v, a, true)
  assert.equal(a.kind, 'tower')
  assert.equal(b.kind, 'bike')
  assert.equal(laptopTarget(g, v, b), b)
  assert.equal(laptopTarget(g, v, b, true), a)
  a.team = 1
  assert.equal(laptopTarget(g, v, a), b)
  b.stealth = true
  assert.equal(laptopTarget(g, v, b), null)
  g.scan = 2
  assert.equal(laptopTarget(g, v, b), b)
  b.hp = 0
  assert.equal(laptopTarget(g, v, b), null)
  a.team = -1
  assert.equal(laptopTarget(g, view(1280, 960, p, 6), a), null)
  g.cliffs.push({ x: (a.x + p.x) / 2, y: (a.y + p.y) / 2, r: 1 })
  assert.equal(laptopTarget(g, v, a), null)
  p.air = true
  assert.equal(laptopTarget(g, v, null), a)
})

test('assistance respects traverse, individual gun reach, heat and manual overrides', () => {
  const g = battle(initial(), 0),
    p = g.p,
    lock = laptopTarget(g, screen(p), null)
  const i = { aim: lock, lock, autoFire: true }
  weaponsTick(g, i, step)
  assert.equal(g.shots.length, 0)
  p.t = angle(p, lock)
  assert(canAutoFire(g, i, 1))
  assert(!canAutoFire(g, i, 3))
  assert(!canAutoFire(g, i, 8))
  g.heat = 110
  weaponsTick(g, i, step)
  assert.equal(g.shots.length, 0)
  g.heat = 0
  weaponsTick(g, i, step)
  assert.deepEqual(
    g.shots.map((s) => s.w),
    [1],
  )
  assert(g.heat > 0)
  assert(!canAutoFire(g, { ...i, autoFire: false }, 1))
  assert(!canAutoFire(g, { ...i, lock: null }, 1))
  g.cool.fill(0)
  p.t += Math.PI
  weaponsTick(g, { ...i, autoFire: false, lock: null, fire: true }, step)
  assert.equal(g.shots.length, 3)
})

test('auto fire holds during hacking, cloak and ongoing rocket bursts', () => {
  const g = battle(initial(), 0, [], 2),
    p = g.p,
    lock = laptopTarget(g, screen(p), null)
  const i = { x: 0, y: 0, aim: lock, lock, autoFire: true }
  p.t = angle(p, lock)
  weaponsTick(g, { ...i, hack: true }, step)
  assert.equal(g.salvo.length, 0)
  g.cloak = 3
  weaponsTick(g, i, step)
  assert.equal(g.cloak, 3)
  assert.equal(g.salvo.length, 0)
  g.cloak = 0
  tick(g, i, step)
  assert(g.salvo.length > 0)
  const firstRocket = p.fired[2]
  assert.equal(firstRocket, g.time)
  for (let t = 0; t < 28; t++) tick(g, { ...i, hack: true }, step)
  assert.equal(g.salvo.length, 0)
  assert.equal(p.fired[2], firstRocket)
})
