// Section lofts share a unit bounding box. X points forward and Z is elevation.
// The fourth normal component carries edge wear through the lighting pass.
import { cos, sin, random, tau } from './math.js'
const cross = (a, b, c) => {
  const [u, v, w] = b.map((x, i) => x - a[i]),
    [x, y, z] = c.map((x, i) => x - a[i])
  return [v * z - w * y, w * x - u * z, u * y - v * x]
}
function triangle(m, a, b, c, edge = 0, normals) {
  const flat = normals || cross(a, b, c)
  for (const [i, p] of [a, b, c].entries()) m.push(...p, ...(normals ? normals[i] : flat), edge)
}
function ring(n) {
  return Array.from({ length: n }, (_, i) => [cos((i * tau) / n) * 0.5, sin((i * tau) / n) * 0.5])
}
function corners(x, y = x) {
  return [
    [-0.5 + x, -0.5],
    [0.5 - x, -0.5],
    [0.5, -0.5 + y],
    [0.5, 0.5 - y],
    [0.5 - x, 0.5],
    [-0.5 + x, 0.5],
    [-0.5, 0.5 - y],
    [-0.5, -0.5 + y],
  ]
}
function loft(outline, sections, smooth = false) {
  const m = [],
    levels = sections.map(([z, w, l = w, dx = 0]) => outline.map(([x, y]) => [dx + x * w, y * l, z]))
  for (let k = 0; k < levels.length; k++) {
    const r = levels[k],
      q = levels[k + 1]
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length,
        a = r[i],
        b = r[j]
      if (k === 0) triangle(m, [sections[0][3] || 0, 0, -0.5], b, a)
      if (!q) {
        triangle(m, [sections[k][3] || 0, 0, 0.5], a, b)
        continue
      }
      const c = q[j],
        d = q[i],
        e = sections[k][4] || 0
      let ni, nj
      if (smooth) {
        const slope = ((sections[k][1] - sections[k + 1][1]) * 0.25) / (d[2] - a[2])
        ni = [...outline[i], slope]
        nj = [...outline[j], slope]
      }
      triangle(m, a, b, c, e, smooth && [ni, nj, nj])
      triangle(m, c, d, a, e, smooth && [nj, ni, ni])
    }
  }
  return m
}
const bevel = [
  [-0.5, 0.93, 0.92, 0, 0.72],
  [-0.41, 1],
  [0.41, 1, 1, 0, 1],
  [0.5, 0.93, 0.92],
]
const armor = [
  [-0.42, -0.5],
  [0.26, -0.5],
  [0.48, -0.28],
  [0.5, -0.16],
  [0.5, 0.16],
  [0.48, 0.28],
  [0.26, 0.5],
  [-0.42, 0.5],
  [-0.5, 0.39],
  [-0.5, -0.39],
]
export function geometry() {
  return [
    loft(
      [
        [-0.5, -0.5],
        [0.5, -0.5],
        [0.5, 0.5],
        [-0.5, 0.5],
      ],
      [
        [-0.5, 1],
        [0.5, 1],
      ],
    ),
    loft(corners(0.08, 0.15), [
      [-0.5, 0.94, 0.96, 0, 0.65],
      [-0.35, 1],
      [0.36, 0.87, 0.85, 0, 1],
      [0.5, 0.785, 0.775],
    ]),
    loft(
      ring(24),
      [
        [-0.5, 0.9, 0.9, 0, 0.7],
        [-0.42, 1],
        [0.42, 1, 1, 0, 1],
        [0.5, 0.9],
      ],
      true,
    ),
    loft(ring(7), [
      [-0.5, 0.8],
      [-0.25, 1],
      [0.5, 0.03],
    ]),
    loft(ring(7), [
      [-0.5, 1],
      [0.5, 0.68],
    ]),
    loft(corners(0.08, 0.12), bevel),
    loft(
      ring(24),
      [
        [-0.5, 1],
        [0.5, 1.6],
      ],
      true,
    ),
    // Faceted turret, compound glacis, wrapped track, armored canopy.
    loft(armor, [
      [-0.5, 0.85, 0.8],
      [-0.24, 1, 1, 0, 0.84],
      [-0.14, 1, 1],
      [0.41, 0.74, 0.69, -0.082, 0.85],
      [0.5, 0.67, 0.61, -0.088],
    ]),
    loft(corners(0.055, 0.16), [
      [-0.5, 0.87, 0.83, -0.036],
      [-0.06, 1, 1, 0, 1],
      [0.02, 1],
      [0.43, 0.795, 0.935, -0.09, 0.95],
      [0.5, 0.756, 0.895, -0.095],
    ]),
    loft(
      [
        [-0.5, -0.29],
        [-0.47, -0.41],
        [-0.4, -0.5],
        [0.4, -0.5],
        [0.48, -0.37],
        [0.5, -0.2],
        [0.49, 0.06],
        [0.42, 0.39],
        [0.33, 0.5],
        [-0.34, 0.5],
        [-0.43, 0.39],
        [-0.5, 0.12],
      ],
      [
        [-0.5, 1],
        [0.5, 1],
      ],
    ),
    loft(armor, [
      [-0.5, 1],
      [0.29, 0.59, 0.76, -0.15, 0.8],
      [0.5, 0.43, 0.61, -0.16],
    ]),
    loft(
      ring(12),
      [
        [-0.5, 0.22],
        [-0.41, 0.59],
        [-0.2, 0.92],
        [0, 1],
        [0.2, 0.92],
        [0.41, 0.59],
        [0.5, 0.22],
      ],
      true,
    ),
    rock(39),
    rock(182),
    rock(437),
    pine(),
    tuft(),
    loft(ring(48), bevel, true),
    loft(
      ring(10),
      [
        [-0.5, 1],
        [0.5, 1],
      ],
      true,
    ),
    loft(corners(0.035, 0.065), [
      [-0.5, 1],
      [0.5, 0.98, 0.97],
    ]),
  ]
}
// Adjacent fault lines run through the full outcrop, with displaced ledges at
// each seam and a broken crest. The base extends through the soil.
function rock(seed) {
  const r = random(seed),
    m = [],
    sides = 14,
    phi = r() * tau
  const outline = ring(sides).map(([x, y]) => {
    const radius = 0.76 + r() * 0.4
    return [
      Math.sign(x) * Math.abs(x) ** 0.77 * radius,
      Math.sign(y) * Math.abs(y) ** 0.77 * radius,
      r() - 0.5,
    ]
  })
  let last
  for (const [z, w] of [
    [-0.5, 1],
    [-0.18, 0.96],
    [0.02, 0.82],
    [0.055, 0.89],
    [0.27, 0.78],
    [0.41, 0.62],
    [0.48, 0.41],
    [0.51, 0.07],
    [0.5, 0],
  ]) {
    const next = outline.map(([x, y, n]) => {
      const u = w * (0.91 + 0.18 * r())
      return [
        u * x + cos(phi) * z * 0.24,
        u * y + sin(phi) * z * 0.24,
        z + w * (n * 0.19 + x * 0.21 + y * 0.07 + (r() - 0.5) * 0.09),
      ]
    })
    if (last)
      for (let i = 0; i < sides; i++) {
        let j = (i + 1) % sides
        triangle(m, last[i], last[j], next[i])
        if (w) triangle(m, next[i], last[j], next[j])
      }
    last = next
  }
  return m
}
function pine() {
  const m = [],
    r = random(32)
  // Overlapping sprays of needles, with drooping tips and upward new growth.
  for (let i = 0; i < 90; i++) {
    let a = i * 2.4,
      h = i / 90,
      u = (1 - h) ** 0.75 * (0.26 + 0.2 * r()),
      z = 0.25 + h * 0.79
    let p = (l, w, d) => [u * (cos(a) * l - sin(a) * w), u * (sin(a) * l + cos(a) * w), z + u * d]
    const start = p(0, 0, 0),
      tip = p(1, 0, -0.17),
      ridge = p(0.47, 0, 0.08)
    for (let s of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        const l = 0.13 + j * 0.15
        const q = p(l + 0.08, s * (0.13 + r() * 0.22) * (1 - l * 0.78), -0.18 - r() * 0.19)
        const a = j === 0 ? start : ridge,
          b = j === 4 ? tip : p(l + 0.33, 0, -l * 0.16)
        triangle(m, a, b, q, j * 0.12)
        triangle(m, q, b, a, j * 0.12)
      }
    }
  }
  return m
}
function tuft() {
  const m = [],
    r = random(19)
  for (let i = 0; i < 56; i++) {
    const a = r() * tau,
      d = r() * 0.52,
      x = cos(a) * d,
      y = sin(a) * d,
      w = 0.02 + r() * 0.05
    const l = [x - w, y - 0.013, -0.04],
      b = [x + w, y + 0.013, -0.04],
      p = [x * 1.43 + 0.05, y * 1.38, 0.18 + r() * 0.64 - d * 0.22]
    triangle(m, l, b, p, r())
    triangle(m, l, p, b, r())
  }
  return m
}
