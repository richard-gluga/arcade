import { sin, cos, random, dist, PI, abs, angle } from './math.js'
import { armory } from './armor.js'
import { gpu } from './gpu.js'
import { hidden } from './combat.js'
const whiteMetal = 0xfff4dc,
  dark = 0x182331,
  iron = 0x384553,
  steel = 0x65717c,
  sand = 0xd7cbb2,
  red = 0xd44931,
  gold = 0xffad12,
  ice = 0x59faff
export const stripe = [gold, 0x36d2e3, 0xff5631, 0x935bef, 0x97f458]
function terrain(g) {
  const c = document.createElement('canvas')
  c.width = c.height = 3072
  const t = c.getContext('2d'),
    r = random(134 + g.seed)
  t.scale(c.width / 176, c.width / 176)
  t.translate(32, 32)
  const mask = document.createElement('canvas')
  mask.width = mask.height = c.width
  const m = mask.getContext('2d')
  m.setTransform(t.getTransform())
  const land = ['#95925e', '#987458', '#a6b7bf'][g.f]
  function patch(x, y, w, h, col, a = 0) {
    t.save()
    t.translate(x, y)
    t.rotate(a)
    t.fillStyle = col
    t.fillRect(-w / 2, -h / 2, w, h)
    t.restore()
  }
  patch(56, 56, 176, 176, g.theme === 'city' ? '#757674' : g.theme === 'port' ? '#768184' : land)
  const shades = [
    ['#b39563', '#59653e', '#6a7d45', '#534f3c', '#caad7b'],
    ['#9e7451', '#895946', '#c29973', '#966746'],
    ['#c0cfd1', '#bdcccb', '#879fa6', '#565e72'],
  ][g.f]
  for (let i = 0; i < 3500; i++) {
    let x = r() * 176 - 32,
      y = r() * 176 - 32,
      w = r() * 8 + 1
    let grad = t.createRadialGradient(x, y, 0, x, y, w)
    let color = shades[i % shades.length]
    grad.addColorStop(0, color + 'cc')
    grad.addColorStop(1, color + '00')
    patch(x, y, w * 2, w * 2, grad)
  }
  function road(x, y, w, l, rot = 0) {
    t.save()
    t.translate(x, y)
    t.rotate(rot)
    m.save()
    m.translate(x, y)
    m.rotate(rot)
    m.fillStyle = '#fff'
    m.shadowBlur = 15
    m.shadowColor = '#fff'
    m.fillRect(-w / 2 - 0.23, -l / 2, w + 0.46, l)
    m.restore()
    patch(0, 0, w + 1.41, l, '#8e80689e')
    patch(0, 0, w + 0.6, l, '#c0b18e')
    patch(0, 0, w, l, '#505456')
    for (let s of [-1, 1]) {
      patch(s * (w / 2 - 0.55), 0, 0.105, l, '#c8c0a1')
      patch(s * 0.14, 0, 0.105, l, '#e1a43e')
      for (let i = 0; i < 12; i++) patch(s * (1 + r() * 2), 0, r() * 0.6, l, '#22263216')
      for (let j = -l / 2; j < l / 2; j += 4.5) patch(s * (w / 2 - 0.22), j, 0.26, 1.6, '#262e31')
    }
    for (let j = -l / 2; j < l / 2; j += 7.4) {
      patch(0, j, w, 0.05, '#2b302d')
      patch(w / 4, j + 0.14, 0.4, 0.2, '#d5c79d')
    }
    // Gravel over the painted shoulders and fading rubber arcs.
    for (const side of [-1, 1]) {
      for (let j = 0; j < l * 8; j++) {
        const y = r() * l - l / 2
        patch(
          side * (w / 2 + r() * 0.69 - 0.12),
          y,
          r() * 0.476 + 0.08,
          r() * 1.4 + 0.1,
          j % 2 ? '#685c4d40' : '#d9b6801e',
          r() * 0.61 - 0.3,
        )
      }
      for (let j = 0; j < l / 16; j++) {
        let y = r() * l - l / 2
        for (let x of [-0.846, 0.846]) {
          t.lineWidth = 0.241
          t.strokeStyle = '#13171842'
          t.beginPath()
          t.moveTo(side * 1.642 + x, y)
          t.quadraticCurveTo(side * 1.78 + x, y + 4, side * 2.653 + x, y + 6.33)
          t.stroke()
        }
      }
    }
    for (let i = 0; i < 160; i++) {
      let x = (r() - 0.5) * w,
        y = (r() - 0.5) * l
      for (let n = 0; n < 4; n++) {
        patch(x, y, 0.52, 0.055, '#17232d79', r() * 2 - 1)
        x += 0.4
        y += r() * 0.35 - 0.18
      }
    }
    t.restore()
  }
  for (let [x, y, w, l, a] of g.roads) road(x, y, w, l, a)
  if (g.runway) {
    for (const i of [-1, 1]) {
      patch(g.runway + 7 * i, 54, 0.17, 96, '#eddfab')
      for (let j = 0; j < 6; j++) {
        patch(g.runway + i * (1 + j), 12, 0.56, 6, '#dddacd')
        patch(g.runway + i * (1 + j), 95, 0.56, 6, '#dddacd')
      }
      for (let j = 24; j < 90; j += 12) patch(g.runway + i * 4, j, 2, 0.49, '#fff0ce')
    }
  }
  for (let { x, y } of g.pads) {
    m.fillStyle = '#fff'
    m.fillRect(x - 5, y - 5, 10, 10)
    patch(x, y, 10, 10, '#313c40')
    patch(x, y, 9.65, 9.65, '#656e6a')
    t.strokeStyle = '#eed58b'
    t.lineWidth = 0.18
    t.beginPath()
    t.arc(x, y, 4, 0, PI * 2)
    t.stroke()
    for (let i of [-1, 1]) patch(x + i * 1.18, y, 0.52, 4, '#eed58b')
    patch(x, y, 2.36, 0.52, '#eed58b')
  }
  for (const o of g.units) {
    if (!o.building && o.kind !== 'wall') continue
    const s = o.r * 2
    patch(o.x, o.y, s + 1.4, s + 1.4, '#24242853', o.a)
    if (!o.building) continue
    patch(o.x, o.y, s + 0.94, s + 0.94, '#6b6963', o.a)
    patch(o.x, o.y, s + 0.72, s + 0.72, '#383a37', o.a)
    for (let side of [-1, 1])
      for (let j = -2; j <= 2; j++)
        patch(o.x + j * s * 0.191, o.y + side * (s / 2 + 0.197), s * 0.091, 0.249, '#da9b3b', 0.47)
  }
  for (let i = 0; i < 94000; i++)
    patch(
      r() * 146 - 15,
      r() * 146 - 15,
      r() * 0.4 + 0.04,
      r() * 0.21 + 0.03,
      i % 2 ? '#222a3233' : '#f6d89928',
      r() * 3,
    )
  for (const o of g.scenery) {
    const w = o.size
    let grad = t.createRadialGradient(0, 0, 0, 0, 0, w)
    grad.addColorStop(0, '#10171de0')
    grad.addColorStop(1, '#181e2500')
    patch(o.x, o.y, w * 2, w * 2, grad)
  }
  const img = t.getImageData(0, 0, c.width, c.height)
  const path = m.getImageData(0, 0, c.width, c.width).data
  for (let i = 0; i < img.data.length; i += 4) {
    img.data[i + 3] = 54 + 0.79 * path[i + 3]
    let n = r() * 15 - 7.5
    img.data[i] += n
    img.data[i + 1] += n
    img.data[i + 2] += n
  }
  t.putImageData(img, 0, 0)
  return c
}
export function scenery(g) {
  let r = random(235 + g.seed),
    out = []
  function add(kind, x, y, size) {
    out.push({ kind, x, y, size, a: r() * 6, b: r() })
  }
  for (let i = 0; i < 1250; i++) {
    let x = r() * 148 - 18,
      y = r() * 148 - 18
    if (x > 0 && x < 112 && y > 0 && y < 112) continue
    add('rock', x, y, 4 + r() * 12)
  }
  for (const o of g.cliffs) {
    for (let i = 0; i < 9; i++)
      add('rock', o.x + (r() - 0.5) * o.r * 1.6, o.y + (r() - 0.5) * o.r * 1.6, o.r * (0.55 + r()))
  }
  for (let i = 0; i < 600; i++) {
    let x = r() * 112,
      y = r() * 112
    if (
      g.roads.some(
        ([a, b, w, l, h]) => Math.abs(x - a) < (h ? l : w) / 2 + 1 && Math.abs(y - b) < (h ? w : l) / 2 + 1,
      )
    )
      continue
    if (g.units.some((o) => dist(o, { x, y }) < o.r + 2)) continue
    if (g.water.some((b) => abs(x - b.x) < b.w / 2 + 3 && abs(y - b.y) < b.l / 2 + 3)) continue
    if (['city', 'airstrip', 'port'].includes(g.theme) || (g.f === 1 && i % 10)) continue
    if (i < 130) for (let n = 0; n < 4; n++) add('pine', x + r() * 3, y + r() * 3, 1.2 + r() * 2.6)
    for (let n = 0; n < 6; n++) add('grass', x + r() * 4, y + r() * 4, 0.22 + r() * 0.65)
  }
  return out
}
export function renderer(canvas) {
  const engine = gpu(canvas),
    add = engine.add
  let baseX, baseY, baseZ, rot, c, s, k, hit
  function root(x, y, z, a = 0, scale = 1, flash = false) {
    baseX = x
    baseY = y
    baseZ = z
    rot = a
    c = cos(a)
    s = sin(a)
    k = scale
    hit = flash
  }
  function part(type, x, y, z, w, l, h, color, a = 0, glow = 0, axis = 0) {
    add(
      type,
      baseX + k * (x * c - y * s),
      baseY + k * (x * s + y * c),
      baseZ + k * z,
      w * k,
      l * k,
      h * k,
      rot + a,
      hit ? ((color >>> 1) & 0x7f7f7f) + 0x7f6542 : color,
      glow,
      axis,
    )
  }
  const gear = armory(part, root)
  const { gun, mobile } = gear
  // Prefabricated concrete bunkers share a cable trench, vertical expansion
  // joints and an access ladder. The roof silhouette identifies each service.
  function factory(o, color, power, t) {
    const size = o.r,
      live = power !== 0x364248
    part(19, 0, 0, 0.185, 2 * size, 2 * size, 0.386, iron)
    part(1, 0, 0, 1.202, 1.989 * size, 1.989 * size, 1.972, 0x878681, 0, -7)
    part(5, 0, 0, 2.133, 1.867 * size, 1.867 * size, 0.349, dark)
    part(5, 0, 0, 2.296, 1.769 * size, 1.769 * size, 0.194, steel)
    for (let axis = 0; axis < 4; axis++) {
      const a = (axis * PI) / 2,
        u = cos(a),
        v = sin(a)
      const panel = (d, x, z, w, h, l, c, e = 0) => part(5, d * u - x * v, d * v + x * u, z, w, h, l, c, a, e)
      for (const s of [-1, 1]) {
        panel(size * 0.886, s * size * 0.667, 1.252, 0.366, size * 0.224, 2.236, iron)
        panel(size * 0.92, s * size * 0.667, 1.341, 0.287, size * 0.185, 1.541, color)
        panel(size * 0.95, s * size * 0.667, 0.465, 0.371, size * 0.247, 0.312, steel)
        panel(size * 0.928, s * size * 0.494, 0.962, 0.183, 0.086, 1.228, iron)
        panel(size * 0.92, s * size * 0.668, 2.37, 0.259, 0.259, 0.148, power, live ? 0.86 : 0)
      }
      panel(size * 0.917, 0, 1.612, 0.241, size * 1.169, 0.635, dark)
      for (let j = -2; j <= 2; j++)
        panel(size * 0.983, j * size * 0.201, 1.632, 0.038, size * 0.176, 0.283, power, live ? 0.72 : 0)
      panel(size * 0.971, 0, 1.955, 0.33, size * 1.239, 0.118, steel)
      panel(size * 0.954, 0, 0.729, 0.102, size * 0.92, 0.448, iron)
      for (let j = -1; j <= 1; j++)
        panel(size * 0.99, 0, 0.726 + j * 0.137, 0.031, size * 0.869, 0.043, steel)
      if (axis % 2) {
        for (const j of [-1, 0, 1]) panel(size * 0.805, j * size * 0.59, 2.624, 0.057, 0.069, 0.545, steel)
        panel(size * 0.806, 0, 2.876, 0.05, size * 1.245, 0.055, 0xe2aa45)
        panel(size * 0.806, 0, 2.63, 0.052, size * 1.229, 0.036, steel)
      }
    }
    for (const j of [-1, 1]) part(18, size * 1.046, 0.39 + j * 0.329, 1.386, 0.066, 0.066, 2.84, steel)
    for (let j = 0; j <= 8; j++)
      part(18, size * 1.047, 0.39, 0.239 + j * 0.314, 0.05, 0.05, 0.688, 0xd4a343, 0, 0, 1)
    switch (o.kind) {
      case 'plant':
      case 'dummy':
      case 'depot':
      case 'refinery':
        for (let i of [-1, 1]) {
          const x = 0.923 * i
          part(2, x, 0, 3.499, 1.56, 1.56, 2.317, iron)
          for (let j = 0; j < 5; j++) {
            part(2, x, 0, 2.655 + j * 0.373, 1.602, 1.602, 0.221, steel)
            part(2, x, 0, 2.829 + j * 0.373, 1.579, 1.579, 0.096, power, 0, live ? 1 : 0)
          }
          for (let j = 0; j < 8; j++) {
            let a = (j * PI) / 4
            part(5, x + cos(a) * 0.798, sin(a) * 0.798, 3.473, 0.153, 0.154, 2.181, j % 2 ? iron : color, a)
          }
          part(2, x, 0, 4.599, 1.869, 1.869, 0.297, dark)
          part(6, x, 0, 4.978, 1.046, 1.046, 0.586, sand)
          gear.fan(x, 0, 5.273, 1.692, color, t * 3 * i * Number(live))
          for (let s of [-1, 1]) {
            part(2, x, s * 0.995, 3.145, 0.291, 0.291, 1.66, 0xc38851)
            part(2, x, s * 0.89, 3.949, 0.281, 0.281, 0.483, 0xc38851, 0, 0, 1)
            part(2, x, s * 0.993, 3.55, 0.338, 0.338, 0.128, steel)
          }
        }
        break
      case 'radar':
      case 'intel':
      case 'sensor':
      case 'veil': {
        const spin = live ? t * 0.819 : 0
        part(2, 0, 0, 2.668, 2.38, 2.38, 0.587, iron)
        part(2, 0, 0, 3.628, 1.007, 1.007, 1.981, steel)
        for (let i = 0; i < 4; i++) {
          let a = (i * PI) / 2
          part(5, 0.672 * cos(a), 0.672 * sin(a), 3.57, 1.748, 0.23, 0.255, color, a, 0, 8.707)
        }
        part(2, 0, 0, 4.237, 1.617, 1.617, 0.324, dark)
        part(2, 0, 0, 4.419, 1.391, 1.391, 0.136, power, 0, live ? 1 : 0)
        // Tilt the parabolic receiver on its spindle.
        part(6, 0, 0, 4.993, 2.126, 2.126, 0.972, steel, spin, 0, 10.392)
        part(2, -0.191 * cos(spin), -0.191 * sin(spin), 5.451, 3.426, 3.426, 0.117, iron, spin, 0, 10.392)
        for (let j = -5; j <= 5; j++) {
          const r = j * 0.288
          part(
            5,
            (-0.223 + r * 0.922) * cos(spin),
            (-0.223 + r * 0.922) * sin(spin),
            5.518 + r * 0.382,
            0.266,
            Math.sqrt(2.68 - r * r) * 2,
            0.085,
            sand,
            spin,
            0,
            10.392,
          )
        }
        part(2, -0.448 * cos(spin), -0.448 * sin(spin), 6.074, 0.116, 0.116, 1.422, dark, spin, 0, 10.392)
        part(11, -0.724 * cos(spin), -0.724 * sin(spin), 6.75, 0.429, 0.429, 0.434, power, 0, live ? 1 : 0)
        gear.slats(-1.289, 0.041, 2.425, 0.751, 1.88, 7)
        break
      }
      case 'hq':
      case 'home':
      case 'lab':
      case 'clock':
        part(1, 0, 0, 3.56, size * 1.43, size * 1.43, 2.28, sand)
        part(5, 0, 0, 4.35, size * 1.36, size * 1.36, 0.59, dark)
        part(5, 0, 0, 4.36, size * 1.39, size * 1.39, 0.19, power, 0, 1)
        part(1, 0, 0, 4.95, size * 1.27, size * 1.27, 0.59, color)
        for (let j = -1; j <= 1; j++)
          for (let i of [-1, 1]) {
            part(5, j * 0.371 * size, i * 0.646 * size, 3.172, 0.32 * size, 0.247, 1.242, iron)
            part(5, j * 0.371 * size, i * 0.676 * size, 3.687, 0.29 * size, 0.291, 0.165, color)
            part(0, j * 0.368 * size, i * 0.709 * size, 4.344, 0.101, 0.213, 0.582, steel)
          }
        gear.slats(-0.43 * size, 0, 5.261, 0.692, size * 0.96, 6)
        if (o.kind === 'clock') {
          part(2, 0, 0, 6.5, 2, 2, 3, sand)
          part(3, 0, 0, 8.85, 2, 2, 2, color)
        } else {
          part(0, 0, 0, 5.3, 2, 0.53, 0.1, whiteMetal)
          part(0, 0, 0, 5.3, 0.53, 2, 0.1, whiteMetal)
        }
        for (let i of [-1, 1]) {
          part(2, size * 0.5, i * size * 0.5, 5.6, 0.13, 0.13, 3.2, dark)
          part(2, size * 0.5, i * size * 0.5, 7.2, 0.24, 0.24, 0.31, power, 0, 1)
        }
        break
      case 'relay':
      case 'pylon':
      case 'silo':
        part(3, 0, 0, 4.6, 2.91, 2.91, 4.6, power, t * 0.6, 0.72)
        for (let i = 0; i < 4; i++)
          part(1, cos((PI * i) / 2) * 1.32, sin((PI * i) / 2) * 1.32, 3.8, 0.66, 0.66, 3, iron)
        break
      case 'helipad':
      case 'tunnel':
      case 'switch':
        part(2, 0, 0, 2.573, 3.406, 3.406, 0.202, steel)
        for (let j = 0; j < 12; j++)
          part(
            5,
            cos((j * PI) / 6) * 1.541,
            sin((j * PI) / 6) * 1.541,
            2.713,
            0.134,
            0.326,
            0.089,
            power,
            (j * PI) / 6,
            0.92,
          )
        part(2, 0, 0, 2.595, 2.991, 2.991, 0.179, dark)
        for (let i of [-1, 1]) part(0, i * 0.57, 0, 2.69, 0.35, 1.91, 0.09, color)
        part(0, 0, 0, 2.69, 1.44, 0.41, 0.08, color)
        break
      default:
        for (let i of [-1, 1]) {
          part(1, 0, i * size * 0.54, 2.82, size * 1.69, size * 0.53, 1.09, sand)
          for (let j = -2; j < 3; j++)
            part(0, j * size * 0.31, i * size * 0.54, 3.42, 0.15, size * 0.49, 0.14, iron)
        }
        for (let i of [-1, 1]) {
          gear.slats(-0.39 * size, i * 0.535 * size, 3.414, 1.036, 0.376 * size, 7)
          gear.fan(0.214 * size, i * 0.535 * size, 3.411, 0.431 * size, steel, t * 2)
        }
        part(5, 0, 0, 3.08, size * 1.63, 0.85, 1.26, color)
        for (let i = -3; i <= 3; i++) part(0, i * size * 0.188, 0, 3.715, 0.112, 0.728, 0.094, iron)
        part(0, 0, size * 0.91, 1.25, size * 0.93, 0.22, 2.15, dark)
        for (let j = 0; j < 5; j++) part(0, 0, size * 0.97, 0.65 + j * 0.3, size * 0.9, 0.1, 0.2, steel)
    }
  }
  function object(o, g) {
    let col = o.team === 1 ? stripe[g.paint] : [red, 0xc461d9, 0x3c9dff][g.f]
    let body = o.team === 1 ? 0xf3e5cc : [0x8f8376, 0x584866, 0x8296ad][g.f]
    let power = o.team === 1 ? ice : g.power && !o.emp ? [0xff6330, 0xf775ff, 0x9aebff][g.f] : 0x364248
    gear.detail(!g.units, o.team === 1 ? ice : power)
    const lift = o === g.p ? g.suspension || 0 : 0
    root(o.x, o.y, (o.z || 0) + lift, o.a || 0, o.scale || 1, o.flash > 0)
    if (o.kind === 'bridge' && o.span) part(5, 0, 0, 0.054, 7.6 * o.span, 7.3, 0.18, iron, 0, -7)
    if (o === g.p && o.hp < o.max * 0.6) {
      const side = g.incoming === undefined ? 1 : Math.sign(sin(g.incoming - o.a)) || 1
      for (let j = 0; j < 4; j++)
        part(12, -1.46 + j * 0.33, side * 1.04, 1.39, 0.55, 0.32, 0.19, dark, j * 0.38)
      if (o.hp < o.max * 0.3) part(2, -1.36, side * 0.82, 1.51, 0.27, 0.24, 0.25, 0xff5622, 0, 1)
    }
    switch (o.kind) {
      case 'block':
      case 'bastion': {
        const height = o.kind === 'block' ? 6 + Math.floor(o.x % 4) : 5.1
        const lit = g.f === 2 ? ice : gold
        part(5, 0, 0, 0.42, 6.6, 6.5, 0.84, iron)
        part(1, 0, 0, height * 0.5, 5.62, 5.52, height, 0x727981, 0, -7)
        for (let j = 1; j < height - 1; j += 1.55) {
          part(0, 0, 0, j + 0.4, 5.75, 5.71, 0.69, dark)
          for (const side of [-1, 1])
            for (let i = -2; i <= 2; i++) {
              part(0, i, 2.88 * side, j + 0.4, 0.65, 0.07, 0.41, (j + i) % 3 < 0.8 ? lit : steel, 0, 0.24)
              part(0, 2.89 * side, i, j + 0.4, 0.07, 0.67, 0.41, (j - i) % 4 < 1 ? lit : steel, 0, 0.21)
            }
        }
        part(5, 0, 0, height, 6.03, 6.06, 0.49, iron)
        part(5, 0, 0, height + 0.18, 5.56, 5.58, 0.23, g.f === 2 ? 0xc8dbdf : 0x92928b)
        part(5, -1, -1, height + 0.6, 2.31, 1.7, 0.85, steel)
        gear.fan(-1, -1, height + 1.1, 0.62, steel, g.time)
        if (o.kind === 'bastion') for (let j of [-1, 1]) part(1, 2.3 * j, 0, 3, 1.2, 4, 7, 0x324151)
        break
      }
      case 'hangar':
        part(0, 0, 0, 1.57, 7.4, 6.82, 3.14, steel, 0, -7)
        for (let j = -3; j <= 3; j++) part(5, j, 0, 3.4 - 0.112 * j * j, 1.25, 7.1, 0.81, 0xb7c1c2)
        for (let j of [-1, 1]) {
          part(0, 0, j * 3.5, 1.3, 5.5, 0.18, 2.6, dark)
          for (let k = 0; k < 6; k++) part(0, 0, j * 3.62, 0.2 + k * 0.36, 5.4, 0.12, 0.09, steel)
          part(0, 0, j * 3.73, 2.61, 5.59, 0.17, 0.15, gold, 0, 0.85)
        }
        break
      case 'cargo':
        for (let j = 0; j < 2; j++) {
          part(0, 0, 0, 1.1 + j * 2.2, 5, 2.41, 2.16, j ? 0xb75534 : 0x306977)
          for (let k = -5; k <= 5; k++) part(0, k * 0.43, 0, 1.1 + j * 2.2, 0.1, 2.5, 2.24, iron)
          for (let k of [-1, 1]) part(0, 2.38 * k, 0, 1.1 + j * 2.2, 0.17, 2.57, 2.31, steel)
        }
        break
      case 'crane':
        for (let k of [-1, 1]) for (let j of [-1, 1]) part(0, k * 1.4, j * 1.4, 3.5, 0.41, 0.41, 7, gold)
        part(5, 0, 0, 7, 4.1, 4.1, 0.73, iron)
        part(0, 2, 0, 8, 12, 1.1, 1.2, gold)
        part(5, -3, 0, 8, 2.1, 2, 1.5, dark)
        for (let k = 0; k < 11; k++) part(0, k - 3, 0, 8, 0.18, 1.25, 1.3, iron)
        part(0, 7.5, 0, 6, 0.09, 0.09, 4, dark)
        part(5, 7.5, 0, 4, 0.39, 0.4, 0.57, gold)
        break
      case 'stack':
        for (const j of [-1, 1]) {
          part(2, j * 1.05, 0, 3, 1.89, 1.89, 6, 0xba7554)
          for (let k = 0; k < 4; k++) part(2, j * 1.05, 0, 1 + k * 1.54, 2.03, 2.03, 0.38, iron)
          part(2, j * 1.05, 0, 6.07, 1.72, 1.72, 0.2, dark)
        }
        break
      case 'wall':
        part(5, 0, 0, 0.171, 2.391, 1.397, 0.343, iron)
        part(1, 0, 0, 0.739, 2.402, 1.195, 1.151, 0xa09a87, 0, -7)
        part(5, 0, 0, 1.336, 2.245, 0.873, 0.135, dark)
        for (let j = -2; j <= 2; j++) part(0, j * 0.387, 0, 1.408, 0.198, 0.804, 0.024, 0xe29a32, 0.359)
        for (let i of [-1, 1]) {
          part(5, 0, 0.54 * i, 0.798, 1.431, 0.07, 0.271, iron)
          part(0, 0, 0.582 * i, 0.801, 1.242, 0.051, 0.089, gold)
          for (let end of [-1, 1]) part(5, end * 0.949, 0.556 * i, 0.746, 0.154, 0.119, 0.921, steel)
        }
        break
      case 'fuel':
        part(2, 0, 0, 0.793, 1.175, 1.175, 1.578, red)
        for (let i of [0.124, 0.54, 1.052, 1.498]) part(2, 0, 0, i, 1.22, 1.22, 0.075, iron)
        part(2, 0, 0, 0.763, 1.191, 1.191, 0.189, gold)
        part(2, 0, 0, 1.553, 1.023, 1.023, 0.069, 0xb73722)
        part(2, 0.294, 0, 1.626, 0.233, 0.233, 0.103, dark)
        part(2, -0.342, 0.071, 1.619, 0.127, 0.127, 0.088, steel)
        for (let i of [-1, 1]) part(0, 0.021, 0.216 * i, 1.594, 0.467, 0.051, 0.029, sand, 0.342)
        break
      case 'cliff':
        break
      case 'mine':
      case 'gridmine':
        part(2, 0, 0, 0.11, 0.93, 0.93, 0.24, dark)
        part(2, 0, 0, 0.29, 0.44, 0.44, 0.15, red, 0, 1)
        break
      case 'crate':
        part(5, 0, 0, 0.616, 1.577, 1.503, 1.228, 0x285b48)
        part(5, 0, 0, 1.207, 1.681, 1.618, 0.241, 0x297058)
        for (let i of [-1, 1]) {
          part(5, 0, i * 0.632, 0.679, 1.718, 0.194, 1.367, iron)
          part(5, i * 0.652, 0, 0.688, 0.164, 1.662, 1.369, steel)
          part(5, i * 0.786, 0, 1.093, 0.121, 0.346, 0.467, 0xd8c795)
        }
        for (let j of [0, PI / 2]) part(0, 0, 0, 1.35, 1.05, 0.27, 0.06, 0x99ffbe, j, 1)
        break
      case 'bridge':
      case 'dam':
        part(5, 0, 0, 0.064, 6.697, 7.476, 0.196, steel, 0, -7)
        for (let i of [-1, 1])
          for (let j = -3; j <= 3; j++) {
            part(5, j, 3.526 * i, 0.51, 0.211, 0.37, 0.991, iron)
            part(0, j, 3.526 * i, 1.052, 0.247, 0.397, 0.131, j % 3 ? steel : gold)
            part(0, j, 2.927 * i, 0.179, 0.711, 0.126, 0.045, sand)
          }
        for (let i of [-1, 1]) part(0, 0, i * 3.5, 0.753, 7, 0.134, 0.152, gold)
        for (let j = -4; j <= 4; j++) part(0, j * 0.69, 0, 0.183, 0.057, 6.8, 0.04, iron)
        if (o.kind === 'dam') {
          part(1, 0, 0, 1.916, 1.516, 7.344, 3.732, 0x747773, 0, -7)
          for (let j = -3; j <= 3; j++) {
            part(5, 0, j, 1.864, 1.666, 0.213, 3.746, steel)
            part(5, 0, j, 3.812, 1.268, 0.782, 0.143, iron)
            part(0, 0, j, 3.891, 0.342, 0.676, 0.041, gold, 0.438)
          }
          for (let i of [-1, 1]) part(5, 0, i * 3.457, 2.151, 1.95, 0.638, 4.302, dark)
        }
        break
      case 'crystal':
      case 'orbit':
      case 'vent':
        part(2, 0, 0, 0.26, 2.45, 2.45, 0.52, dark)
        for (let i = 0; i < 6; i++)
          part(
            3,
            cos(i) * 0.95,
            sin(i) * 0.95,
            1.12 + 0.37 * sin(i * 4),
            1.33,
            1.36,
            2.36 + sin(i * 4),
            o.kind === 'crystal' ? 0x4fdfbc : power,
            i,
            0.35,
          )
        break
      case 'spire':
      case 'prism':
        part(1, 0, 0, 0.594, 3.742, 3.742, 1.219, steel, 0, -7)
        part(2, 0, 0, 1.183, 3.336, 3.336, 0.291, dark)
        for (let i = 0; i < 6; i++) {
          let a = (i * PI) / 3
          part(7, cos(a) * 1.12, sin(a) * 1.12, 2.843, 3.927, 0.436, 0.493, iron, a, 0, 11.792)
          part(5, cos(a) * 1.275, sin(a) * 1.275, 2.863, 3.744, 0.131, 0.154, col, a, 0.484, 11.793)
        }
        part(3, 0, 0, 3.49, 2.62, 2.62, 6, iron)
        part(3, 0, 0, 5.65, 1.42, 1.42, 3.1, power, g.time, 0.8)
        for (let i of [-1, 1]) part(1, i * 0.96, 0, 2.88, 0.35, 0.35, 4.75, col)
        break
      case 'pill':
      case 'aa':
      case 'tower':
        part(1, 0, 0, 0.629, 3.923, 3.923, 1.267, 0x827d6f, 0, -7)
        part(2, 0, 0, 1.327, 3.396, 3.396, 0.294, iron)
        part(2, 0, 0, 1.532, 3.106, 3.106, 0.378, dark)
        part(2, 0, 0, 1.577, 3.14, 3.14, 0.078, col)
        for (let i = 0; i < 4; i++) {
          let a = (i * PI) / 2,
            x = cos(a),
            y = sin(a)
          part(5, x * 1.826, y * 1.826, 0.692, 0.137, 2.116, 0.589, dark, a)
          for (let j = -1; j <= 1; j++)
            part(0, x * 1.895, y * 1.895, 0.683 + j * 0.164, 0.056, 1.913, 0.072, steel, a)
          for (let s of [-1, 1]) {
            part(5, x * 1.723 - y * s * 1.172, y * 1.723 + x * s * 1.172, 0.734, 0.314, 0.416, 1.43, iron, a)
            part(0, x * 1.725 - y * s * 1.171, y * 1.725 + x * s * 1.171, 1.452, 0.222, 0.369, 0.086, col, a)
          }
        }
        root(o.x, o.y, 2.133, o.t, 1, o.flash > 0)
        part(7, -0.238, 0, 0.061, 3.206, 2.863, 1.113, iron)
        part(7, -0.307, 0, 0.317, 3.109, 2.947, 0.796, col)
        part(7, -0.44, 0, 0.523, 2.649, 2.346, 0.574, steel)
        gear.slats(-0.831, 0, 0.813, 1.059, 1.327, 9)
        for (let i of [-1, 1]) {
          part(5, -0.282, i * 1.207, 0.257, 1.711, 0.615, 0.78, iron)
          part(5, -0.16, i * 1.281, 0.404, 1.061, 0.52, 0.563, col)
          gear.lamp(0.558, i * 1.17, 0.352, 0.54)
          gear.aerial(-1.41, i * 0.798, 0.596, 0.697)
        }
        if (o.kind === 'tower') gun(1, 0, col, Math.max(0, 0.29 - (g.time - (o.fired?.[1] ?? -1))))
        else for (let i of [-1, 1]) gun(o.kind === 'aa' ? 6 : 0, i * 0.47, col, 0, 0.222)
        gear.lamp(0.478, 0, 0.861, 0.78)
        break
      default:
        if (o.building) factory(o, col, power, g.time)
        else if (o.soft) gear.soldier(o, col, g.time)
        else {
          const model =
            o === g.p
              ? g.hull
              : o.hull !== undefined
                ? o.hull
                : o.kind === 'boss'
                  ? [6, 8, 5][g.f]
                  : o.kind === 'ace'
                    ? [0, 3, 5][g.f]
                    : ['train', 'collector', 'truck'].includes(o.kind)
                      ? 7
                      : o.air
                        ? 5
                        : o.kind === 'bike'
                          ? 1
                          : ['mirage', 'lancer'].includes(o.kind)
                            ? 3
                            : 0
          mobile(lift ? { ...o, z: (o.z || 0) + lift } : o, col, body, model, g.time)
        }
    }
  }
  function draw(g, v, garage = false) {
    if (garage) {
      root(0, 0, 0)
      part(0, 0, 0, -0.63, 72, 72, 0.22, 0x293644, 0, -5)
      for (let i = 0; i < 4; i++)
        part(
          17,
          0,
          0,
          -0.477 + i * 0.115,
          9.15 - i * 0.29,
          9.15 - i * 0.29,
          0.23,
          [iron, dark, steel, iron][i],
        )
      part(17, 0, 0, -0.066, 7.83, 7.83, 0.108, 0x465360, 0, -5)
      for (let i = 0; i < 64; i++) {
        const a = (i * PI) / 32
        part(
          5,
          cos(a) * 4.06,
          sin(a) * 4.06,
          -0.025,
          0.267,
          0.36,
          0.074,
          i % 8 === 0 ? ice : i % 2 ? dark : gold,
          a,
          i % 8 === 0 ? 1 : 0,
        )
        part(0, cos(a) * 3.799, sin(a) * 3.799, -0.003, i % 4 ? 0.095 : 0.25, 0.044, 0.022, steel, a)
      }
      for (let j = -5; j <= 5; j++) {
        let w = Math.sqrt(14 - j * j * 0.486) * 2
        for (let a of [0, PI / 2])
          part(0, a ? j * 0.697 : 0, a ? 0 : j * 0.697, -0.01, w, 0.016, 0.014, dark, a)
      }
      object(g.p, g)
      engine.draw(v, 50, 0, g)
      return
    }
    add(0, 56, 56, -0.22, 180, 180, 0.4, 0, 0, -1)
    const edgeX = v.w / (2 * v.scale),
      edgeY = v.h / (2 * v.scale * v.tilt)
    function inFrame(o, margin) {
      let x = o.x - v.eye.x,
        y = o.y - v.eye.y
      return abs(x * v.c - y * v.s) < edgeX + margin && abs(x * v.s + y * v.c) < edgeY + margin
    }
    for (const o of g.scenery) {
      let { x, y, size: w, b } = o
      if (!inFrame(o, w * 1.45)) continue
      // Cut a shallow window through foreground scenery along the camera ray.
      const dx = x - g.p.x,
        dy = y - g.p.y
      const across = abs(dx * v.c - dy * v.s),
        front = dx * v.s + dy * v.c
      const fade = Math.max(
        0,
        Math.min(1, Math.max(across - w * 0.48 - 1, front - w * 0.95 - 2, -front - w * 0.5 - 1) * 0.48),
      )
      if (o.kind === 'rock' || o.kind === 'pine') w *= 0.09 + 0.91 * fade
      root(x, y, 0, o.a, w * (o.kind === 'rock' ? 0.747 : 1))
      if (o.kind === 'rock') {
        const tone = [0x908a79, 0x966f60, 0x8295a2][g.f]
        part(12 + Math.floor(b * 3), 0, 0, 0.154, 1.27, 0.98, 0.682, tone, 0, -2)
        part(12, 0.056, 0.37, 0.087, 0.74, 0.49, 0.478, tone, 0.86, -2)
        part(13, -0.33, -0.26, 0.043, 0.52, 0.54, 0.32, tone, -0.571, -2)
      } else if (o.kind === 'pine') {
        part(18, 0, 0, 0.641, 0.083, 0.083, 1.289, 0x493e33)
        part(15, 0, 0, 0, 1.06, 1.06, 1.51, b > 0.5 ? 0x203e2c : 0x3d5226, 0, -3)
      } else if (b < 0.27) {
        part(14, 0, 0, 0.088, 0.96, 0.865, 0.56, 0x827d6c, 0, -2)
      } else {
        part(16, 0, 0, 0, 1.56, 1.14, 0.89, b > 0.61 ? 0xa79b55 : 0x646e2a, 0, -3)
      }
    }
    for (const water of g.water) {
      if (!inFrame(water, water.l * 0.62)) continue
      root(water.x, water.y, 0)
      part(0, 0, 0, 0.035, water.w, water.l, 0.08, 0x377c8b, 0, -4)
      for (let side of [-1, 1]) {
        let x = (water.w * 0.5 + 0.016) * side
        part(0, x, 0, 0.097, 0.316, water.l, 0.24, iron, 0, -7)
        for (let j = -water.l * 0.5 + 0.587; j < water.l * 0.5; j += 1.338) {
          part(5, x, j, 0.13, 0.325, 1.304, 0.281, steel, 0, -7)
          part(0, x, j, 0.286, 0.178, 0.56, 0.031, j % 4 < 1 ? 0xb39749 : iron)
        }
      }
    }
    for (const m of g.imprints || []) {
      if (!inFrame(m, 2)) continue
      const opacity = Math.max(0, 1 - (g.time - m.time) / 7)
      if (!opacity) continue
      root(m.x, m.y, 0, m.a, m.scale)
      for (let s of [-1, 1]) {
        part(0, 0, 1.11 * s, 0.001, 0.293, 0.537, 0.013, 0, 0, -8 - opacity)
      }
    }
    for (let o of g.drops) {
      if (!inFrame(o, 4)) continue
      root(o.x, o.y, 0, o.x)
      part(2, 0, 0, 0.013, o.size * 2.65, o.size * 2.36, 0.022, 0x302b25)
      part(2, 0, 0, 0.032, o.size * 1.8, o.size * 1.79, 0.028, dark)
      if (g.time - o.time < 6) part(2, 0, 0, 0.066, 0.71, 0.7, 0.085, 0xef5d19, 0, 0.84)
      for (let i = 0; i < 7; i++)
        part(
          12 + (i % 3),
          cos(i) * 1.6,
          sin(i) * 1.43,
          0.28,
          2,
          1.3,
          0.49 + sin(i) * 0.45,
          i % 2 ? iron : dark,
          i,
        )
    }
    if (!g.f) {
      for (let j of [-1, 1]) add(0, 56, 16 + j * 0.85, 0.14, 104, 0.14, 0.2, 0, steel)
      for (let i = 5; i < 108; i++) add(0, i, 16, 0.05, 0.31, 2.42, 0.11, 0, dark)
    }
    for (let b of g.pipes)
      if (b.hp > 0) {
        add(2, b.x, b.y, 0.37, 0.33, 0.33, 1.61, 0, iron, 0, 2)
      }
    // Service beacons sit at the perimeter, leaving the drive-through area clear.
    if (g.nodes)
      for (const n of [
        ...g.nodes,
        ...(g.extraction === g.target ? [g.extraction] : []),
        ...(g.wreck ? [g.wreck] : []),
      ]) {
        if (
          !inFrame(n, 7) ||
          n.done ||
          (g.mode === 'recover' && !g.wreck) ||
          (g.mode === 'recover' && n !== g.wreck)
        )
          continue
        const color = n.cool ? steel : n === g.target ? gold : ice
        root(n.x, n.y, 0)
        for (let j = 0; j < 12; j++) {
          const a = (j * PI) / 6
          part(
            5,
            cos(a) * n.r,
            sin(a) * n.r,
            0.09,
            0.29,
            1.38,
            0.16,
            j % 2 ? steel : color,
            a,
            j % 2 ? 0 : 0.6,
          )
          if (j % 3 !== 0) continue
          const x = cos(a) * n.r,
            y = sin(a) * n.r
          part(7, x, y, 0.46, 0.61, 0.61, 0.91, iron, a)
          part(5, x, y, 1, 0.47, 0.47, 0.28, color, a, 0.9)
          part(5, x, y, 1.2, 0.54, 0.54, 0.13, dark, a)
        }
        if (g.mode === 'rescue' && n !== g.extraction) {
          part(7, 2.73, 0, 0.44, 1.18, 1.54, 0.9, whiteMetal)
          for (const a of [0, PI / 2]) part(0, 2.73, 0, 0.924, 0.78, 0.25, 0.08, 0xff5031, a)
        }
      }
    if (g.cache?.visible && !g.foundCipher) {
      const { x, y } = g.cache
      root(x, y, 0.18, g.time * 0.5)
      part(7, 0, 0, 0.44, 1.66, 1.66, 1.15, dark)
      for (const i of [-1, 1]) part(5, i * 0.48, 0, 0.6, 0.15, 1.72, 1.27, 0xd760ff, 0, 1)
      part(12, 0, 0, 2.06 + sin(g.time * 3) * 0.28, 0.81, 0.81, 1.19, 0xef86ff, 0, 1)
    }
    for (const [a, b] of g.links) {
      if (g.f === 1 && !g.scan && g.hull !== 1) continue
      let mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      root(mid.x, mid.y, 0, angle(a, b))
      const length = dist(a, b)
      for (let s of [-1, 1]) part(18, 0, s * 0.146, 0.132, 0.149, 0.149, length, iron, 0, 0, 2)
      part(0, 0, 0, 0.115, length, 0.319, 0.191, dark)
      for (let i = -length / 2 + 0.45; i < length / 2; i += 1.562)
        part(5, i, 0, 0.152, 0.126, 0.523, 0.249, steel)
      part(
        0,
        0,
        0,
        0.212,
        length,
        0.086,
        0.08,
        g.power && a.hp && b.hp ? (g.f === 2 ? ice : gold) : iron,
        0,
        0.72,
      )
    }
    for (const o of g.units)
      if (
        o.hp > 0 &&
        inFrame(o, o.r + 7) &&
        !hidden(g, o) &&
        !(o.team < 0 && !(g.flyby > 0) && dist(o, g.p) > g.range && !g.seen.has(o.key))
      ) {
        if (o.solid && o.kind !== 'cliff' && o.r >= 2 && o !== g.target) {
          const dx = o.x - g.p.x,
            dy = o.y - g.p.y
          const front = dx * v.s + dy * v.c
          if (front > 0 && front < o.r + 10 && abs(dx * v.c - dy * v.s) < o.r + 1.8) {
            root(o.x, o.y, 0)
            part(5, 0, 0, 0.2, o.r * 1.8, o.r * 1.8, 0.43, iron)
            for (let i of [-1, 1]) part(0, 0, i * o.r * 0.8, 0.46, o.r * 1.6, 0.1, 0.09, gold)
            continue
          }
        }
        object(o, g)
      }
    if (g.swap) {
      const p = g.p
      root(p.x, p.y, 5 + Math.pow(abs(g.swap.time - 2), 3) * 3, p.a, 2)
      part(8, 0, 0, 0.711, 5.339, 2.4, 1.779, steel)
      part(10, 1.314, 0, 1.65, 2.211, 1.646, 0.946, iron, 0, -6)
      gear.slats(-1.283, 0, 1.63, 1.323, 1.751, 12)
      for (let i of [-1, 1]) {
        part(5, -0.34, i * 1.9, 0.63, 1.74, 3, 0.63, iron, i * 0.28)
        gear.detail(false, ice)
        gear.fan(-0.47, i * 2.91, 0.92, 2.177, gold, g.time * 15 * i)
        gear.lamp(1.909, 0.841 * i, 1, 0.481)
      }
    }
    engine.draw(v, g.flyby > 0 ? 44 : g.range, 1, g)
  }
  return {
    draw,
    init(g) {
      engine.texture(terrain(g))
    },
  }
}
