import test from 'node:test'
import assert from 'node:assert/strict'
import { geometry } from '../meshes.js'
import { armory } from '../armor.js'
import { hulls } from '../data.js'
import { view } from '../math.js'

test('all meshes have complete triangles and valid surface normals', () => {
  for (const stream of geometry()) {
    assert(stream.length > 0 && stream.length % 21 === 0)
    assert(stream.every(Number.isFinite))
    for (let i = 0; i < stream.length; i += 7) assert(Math.hypot(...stream.slice(i + 3, i + 6)) > 0)
  }
})
test('all chassis and special mounts emit finite transforms at rest and in motion', () => {
  const count = geometry().length
  let draws = 0
  const gear = armory(
    (type, ...v) => {
      assert(type >= 0 && type < count)
      assert(v.every(Number.isFinite))
      assert(v.slice(3, 6).every((n) => n > 0))
      draws++
    },
    (...v) => assert(v.slice(0, 5).every(Number.isFinite)),
  )
  for (const close of [true, false]) {
    gear.detail(close, 0x66ffff)
    for (let id = 0; id <= 8; id++) {
      const o = {
        kind: 'player',
        x: 0,
        y: 0,
        t: 0.23,
        a: -1.4,
        scale: 1,
        vx: close ? 0 : 7,
        vy: 0,
        weapons: hulls[id]?.guns,
      }
      const before = draws
      gear.mobile(o, 0xfdc845, 0xfffdea, id, 2)
      assert(draws > before)
    }
    for (let i = 0; i <= 13; i++) gear.gun(i, 0, 0xffa510, 0.1)
  }
})
test('camera changes preserve mouse aiming and elevation across screen shapes', () => {
  for (const [w, h] of [
    [1280, 960],
    [1920, 1080],
    [390, 800],
    [720, 326],
  ]) {
    const camera = view(w, h, { x: 30, y: 53 })
    for (const z of [0, 3.5]) {
      const [x, y] = camera.project({ x: 38.7, y: 41.21, z })
      const world = camera.world(x, y, z)
      assert(Math.hypot(world.x - 38.7, world.y - 41.21) < 1e-8)
    }
  }
})
