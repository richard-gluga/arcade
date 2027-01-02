export const { sin, cos, hypot, atan2, min, max, abs, PI, floor } = Math
export const tau = PI * 2,
  clamp = (x, l = 0, h = 1) => max(l, min(h, x))
export const dist = (a, b) => hypot(a.x - b.x, a.y - b.y)
export const angle = (a, b) => atan2(b.y - a.y, b.x - a.x)
export const turn = (a, b, r) => a + clamp(atan2(sin(b - a), cos(b - a)), -r, r)
export function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
export function view(w, h, p, zoom = 1.17, rot = 0, tilt = 0.66) {
  const scale = (min(w / 0.96, h) / 33) * zoom,
    c = cos(0.6435 + rot),
    s = sin(0.6435 + rot),
    up = Math.sqrt(1 - tilt * tilt)
  const eye = { x: p.x, y: p.y }
  function project({ x, y, z = 0 }) {
    x -= eye.x
    y -= eye.y
    return [w / 2 + (c * x - s * y) * scale, h / 2 + ((s * x + c * y) * tilt - z * up) * scale]
  }
  function world(x, y, z = 0) {
    let a = (x - w / 2) / scale,
      b = ((y - h / 2) / scale + z * up) / tilt
    return { x: eye.x + c * a + s * b, y: eye.y - s * a + c * b }
  }
  return { w, h, c, s, eye, scale, tilt, up, project, world }
}
