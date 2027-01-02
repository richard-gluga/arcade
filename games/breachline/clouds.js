// Small cached, turbulent density fields. The flash heats the interior of a
// cloud first. Soot rolls out over the hot spots as the shock front disperses.
import { sin, cos, random, clamp } from './math.js'
let sprites
function clouds() {
  const r = random(971),
    n = 128,
    bank = []
  const field = new Float32Array(n * n)
  for (let size = 32; size > 1; size /= 2) {
    const values = Float32Array.from({ length: n * n }, () => r() - 0.5)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const i = Math.floor(y / size) * n + Math.floor(x / size),
          u = (x % size) / size,
          v = (y % size) / size
        field[y * n + x] +=
          Math.sqrt(size / 32) *
          ((1 - v) * (values[i] * (1 - u) + values[i + 1] * u) +
            v * (values[i + n] * (1 - u) + values[i + n + 1] * u))
      }
  }
  for (let k = 0; k < 4; k++) {
    const c = document.createElement('canvas')
    c.width = c.height = n
    const ctx = c.getContext('2d'),
      im = ctx.createImageData(n, n)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const i = y * n + x,
          noise = field[i],
          edge = Math.hypot(x - 64, y - 64) / 64,
          d = clamp(1 - edge * 1.15 + noise * 0.51),
          light = clamp(0.75 - 0.004 * y + 0.65 * noise),
          heat = clamp(d * 1.36 + noise * 0.33)
        const color =
          k === 0
            ? [190 + 90 * light, 142 + 91 * light, 94 + 107 * light]
            : k === 1
              ? [36 + 81 * light, 37 + 76 * light, 39 + 68 * light]
              : k === 2
                ? [48 + heat * 464, 35 + heat ** 2 * 247, 22 + heat ** 4 * 169]
                : [124 + light * 100, 197 + light * 50, 225 + light * 28]
        im.data.set([...color, 255 * clamp(d * 2) * clamp(5 - 5 * edge)], 4 * i)
      }
    ctx.putImageData(im, 0, 0)
    bank.push(c)
  }
  return bank
}
export function plume(ctx, id, x, y, size, spin, opacity) {
  sprites ??= clouds()
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(spin)
  ctx.globalAlpha *= opacity
  ctx.drawImage(sprites[id], -size * 0.5, -size * 0.5, size, size)
  ctx.restore()
}
export function detonation(ctx, x, y, r, t, seed) {
  for (let j = 0; j < 9; j++) {
    const a = seed + j * 2.402,
      d = r * (0.21 + 0.041 * j),
      b = (j % 3) * 0.064
    plume(
      ctx,
      t > 0.496 + b ? 1 : 2,
      x + cos(a) * d,
      y + sin(a) * d * 0.737 - r * t * 0.69,
      r * (1.2 - 0.029 * j),
      a + t * 1.33,
      0.866,
    )
  }
}
