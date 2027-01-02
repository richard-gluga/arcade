// Vehicle coordinates use the suspension plane as z=0. Weapon mounts and
// sensors traverse with the turret. Lower hull equipment follows the tracks.
import { sin, cos, tau, min, PI, hypot } from './math.js'
const black = 0x10161c,
  rubber = 0x1f2325,
  steel = 0x78818a,
  bolt = 0xb6b5a8,
  iron = 0x39424c,
  glass = 0x22647a,
  sides = [-1, 1]
export function armory(part, root) {
  let close = false,
    lens = 0x65faff
  function detail(bay, power) {
    close = bay
    lens = power
  }
  function shaft(x, y, z, len, d, color, glow = 0) {
    part(2, x, y, z, d, d, len, color, 0, glow, 2)
  }
  function wheel(x, y, z, d, w, side, dye) {
    part(2, x, y, z, d, d, w, rubber, 0, 0, 1)
    for (const [scale, offset, color] of [
      [0.84, 0, iron],
      [0.64, 0.023, steel],
      [0.53, 0.042, black],
      [0.32, 0.06, dye],
      [0.18, 0.084, bolt],
    ])
      part(2, x, y + side * (w * 0.5 + offset), z, d * scale, d * scale, 0.055, color, 0, 0, 1)
    if (close)
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4
        part(
          18,
          x + cos(a) * d * 0.21,
          y + side * (w * 0.5 + 0.08),
          z + sin(a) * d * 0.21,
          0.038,
          0.038,
          0.055,
          bolt,
          0,
          0,
          1,
        )
      }
  }
  function slats(x, y, z, w, h, count) {
    part(5, x, y, z, w, h, 0.084, black)
    for (let j = 0; j < count; j++)
      part(
        0,
        x + ((j + 0.5) / count - 0.5) * w * 0.88,
        y,
        z + 0.058,
        (w * 0.45) / count,
        h * 0.86,
        0.05,
        steel,
        0,
        0,
        10.38,
      )
  }
  function lamp(x, y, z, width) {
    part(5, x, y, z, 0.25, width, 0.23, black)
    part(5, x + 0.13, y, z, 0.036, width * 0.82, 0.116, lens, 0, 1)
    part(0, x + 0.12, y, z + 0.112, 0.145, width, 0.038, steel)
    if (close) for (let j of sides) part(0, x + 0.16, y + j * width * 0.22, z, 0.028, 0.024, 0.17, iron)
  }
  function hatch(x, y, z, d, paint) {
    part(2, x, y, z, d, d, 0.117, black)
    part(2, x, y, z + 0.066, d * 0.86, d * 0.86, 0.091, paint)
    part(5, x - 0.03, y, z + 0.14, d * 0.44, 0.055, 0.044, iron)
    for (let j of sides) part(0, x - 0.03 + j * d * 0.192, y, z + 0.116, 0.045, 0.053, 0.075, iron)
    if (close)
      for (let i = 0; i < 10; i++)
        part(
          18,
          x + cos(i * 0.628) * d * 0.462,
          y + sin(i * 0.628) * d * 0.462,
          z + 0.064,
          0.033,
          0.033,
          0.027,
          bolt,
        )
  }
  function aerial(x, y, z, h) {
    part(2, x, y, z + 0.06, 0.14, 0.14, 0.19, iron)
    part(18, x, y, z + h * 0.5, 0.026, 0.026, h, black)
    part(18, x, y, z + h - 0.046, 0.035, 0.035, 0.064, bolt)
  }
  function gun(w, y, dye, kick = 0, z = 0.08) {
    if (w === 14) {
      shaft(1.36 - kick, y, z, 2.82, 0.41, black)
      for (let j = 0; j < 6; j++)
        shaft(0.7 + j * 0.32 - kick, y, z, 0.24, 0.59 - j * 0.035, j === 3 ? dye : steel)
      for (const i of sides) part(5, 1.9 - kick, y + i * 0.18, z + 0.18, 1.72, 0.065, 0.09, 0xff642a, 0, 1)
      shaft(2.71 - kick, y, z, 0.52, 0.58, iron)
      shaft(2.98 - kick, y, z, 0.05, 0.42, 0xff9431, 1)
      shaft(3.02 - kick, y, z, 0.05, 0.27, black)
      return
    }
    if (w === 15) {
      part(5, 0.83, y, z, 1.28, 0.59, 0.44, steel)
      for (let j = -2; j <= 2; j++) {
        part(5, 1.6 - kick, y + j * 0.143, z, 1.03, 0.12, 0.23, iron, j * 0.07)
        part(5, 2.13 - kick, y + j * 0.177, z, 0.06, 0.095, 0.14, 0xff79d3, 0, 0.85)
      }
      return
    }
    if (w === 16) {
      shaft(0.73, y, z, 0.85, 0.67, iron)
      for (const i of sides) {
        part(5, 1.5, y + i * 0.305, z, 1.53, 0.27, 0.38, dye, i * 0.11)
        part(5, 1.71, y + i * 0.195, z + 0.18, 0.96, 0.09, 0.11, 0x59faff, 0, 1)
      }
      part(12, 1.78, y, z, 0.48, 0.48, 0.48, 0x908aff, 0, 1)
      return
    }
    if ([2, 6, 7, 13].includes(w)) {
      const heavy = w === 7 || w === 13
      part(5, 0.33, y, z, 0.66, 0.46, 0.48, iron)
      part(5, 0.75, y, z + 0.19, 1.3, 0.62, 0.62, black)
      part(5, 0.68, y, z + 0.19, 1, 0.684, 0.684, steel)
      part(5, 0.84, y, z + 0.19, 0.36, 0.7, 0.7, dye)
      part(5, 1.4, y, z + 0.19, 0.12, 0.631, 0.641, iron)
      if (heavy) {
        shaft(1.52, y, z + 0.19, 0.46, 0.54, steel)
        shaft(1.76, y, z + 0.19, 0.04, 0.43, black)
      } else
        for (const i of sides)
          for (const j of sides) {
            const b = y + i * 0.142,
              h = z + 0.19 + j * 0.141
            shaft(1.46, b, h, 0.09, 0.26, steel)
            shaft(1.51, b, h, 0.03, 0.212, black)
            shaft(1.53, b, h, 0.025, 0.14, 0x9d4934)
            shaft(1.55, b, h, 0.048, 0.072, bolt)
          }
      for (let i = 0; i < 4; i++) part(0, 0.32 + i * 0.087, y, z + 0.538, 0.046, 0.42, 0.028, iron)
      return
    }
    if ([4, 10, 11, 12].includes(w)) {
      const length = w === 4 ? 3.52 : 2.4
      part(5, length * 0.5 - kick, y, z, length, 0.13, 0.137, lens, 0, 1)
      for (const i of sides) {
        part(5, length * 0.5 - kick, y + i * 0.17, z, length, 0.16, 0.32, iron)
        part(5, length * 0.5 - kick, y + i * 0.17, z + 0.159, length * 0.8, 0.132, 0.07, steel)
        for (let j = 0; j < 6; j++)
          part(5, 0.82 + j * 0.266 - kick, y + i * 0.2, z, 0.122, 0.21, 0.385, j % 2 ? dye : steel)
      }
      return
    }
    if (w === 0 || w === 5) {
      shaft(1.12, y, z, 1.13, 0.39, iron)
      shaft(1.52, y, z, 0.24, 0.41, dye)
      for (let i = 0; i < 5; i++)
        shaft(2.02, y + cos((i * tau) / 5) * 0.102, z + sin((i * tau) / 5) * 0.102, 0.91, 0.078, steel)
      for (let i = 0; i < 2; i++) shaft(1.76 + i * 0.57, y, z, 0.11, 0.34, black)
      return
    }
    if (w === 3 || w === 9) {
      part(5, 0.67, y, z, 1.05, 0.37, 0.4, iron)
      shaft(1.37, y, z, 0.85, 0.219, steel)
      shaft(1.7, y, z, 0.29, 0.31, black)
      shaft(1.69, y, z, 0.061, 0.32, dye)
      shaft(1.85, y, z, 0.025, 0.175, w === 3 ? 0x99c853 : 0xff7037, 0.68)
      return
    }
    // A jacketed barrel with an evacuator, thermal bands and ported brake.
    part(7, 0.86, y, z, 0.89, 0.69, 0.56, iron)
    shaft(1.18, y, z, 0.54, 0.49, black)
    shaft(1.88 - kick, y, z, 1.55, 0.304, steel)
    shaft(1.56 - kick, y, z, 0.39, 0.371, dye)
    shaft(2.47 - kick, y, z, 0.43, 0.33, iron)
    shaft(2.99 - kick, y, z, 0.94, 0.235, 0x929a99)
    for (let [x, d] of [
      [1.41, 0.39],
      [1.81, 0.36],
      [2.31, 0.35],
      [2.63, 0.35],
      [3.23, 0.27],
      [3.36, 0.29],
    ])
      shaft(x - kick, y, z, 0.061, d, black)
    part(5, 3.67 - kick, y, z, 0.56, 0.42, 0.363, iron)
    for (let i of sides)
      for (let j = 0; j < 3; j++)
        part(0, 3.536 + j * 0.117 - kick, y + 0.21 * i, z, 0.069, 0.014, 0.19, black, 0, 0, 10.25)
    shaft(3.949 - kick, y, z, 0.052, 0.345, steel)
    shaft(3.98 - kick, y, z, 0.024, 0.252, black)
    part(0, 3.76 - kick, y, z + 0.184, 0.142, 0.31, 0.015, dye)
  }
  function guns(o, dye, time, wing = false) {
    const list = (
      o.weapons ||
      {
        flame: [9],
        scorch: [9],
        jet: [6, 6],
        bike: [0],
        sam: [6, 6],
        mirage: [6],
        lancer: [10],
        siege: [7, 7],
        drone: [0],
        swarm: [0],
        bearer: [11],
        ace: [4, 6],
        boss: [1, 2, 2],
      }[o.kind] || [1]
    ).filter((w) => w >= 0 && w !== 8)
    // Reserve the central mantlet for a cannon and flank it with the pods.
    list.sort((a, b) => Number([1, 4].includes(b)) - Number([1, 4].includes(a)))
    for (const [j, w] of list.entries()) {
      const kick = Math.max(0, 1 - (time - (o.fired?.[w] ?? -1)) / 0.29) * 0.32
      if (wing) {
        const rail = [1.372, -1.372, 0, -1.925][j]
        const h = j === 2 ? 0.21 : 1.384
        part(5, 0.32, rail, h - 0.226, 0.83, 0.33, 0.41, iron)
        gun(w, rail, dye, kick, h)
      } else {
        gun(w, [0, -0.81, 0.81, 1.48, -1.48, 0][j], dye, kick, j === 0 ? 0.08 : j === 5 ? 0.792 : 0.23)
      }
    }
  }
  function tread(i, y, body, dye, phase) {
    part(9, 0, y, 0.51, 4.55, 1.01, 0.735, rubber, 0, 0, 1)
    for (let j = -3; j <= 3; j++)
      wheel(
        j * 0.586,
        y + i * 0.234,
        0.416 + Math.abs(j) ** 5 * 0.00062,
        0.602,
        0.32,
        i,
        j % 3 ? iron : steel,
      )
    // Shoes wrap the leading and trailing sprockets.
    for (let end of sides) {
      for (let j = 0; j < 9; j++) {
        let a = ((j + phase) * PI) / 9 - PI / 2
        let x = end * (1.79 + 0.48 * cos(a)),
          z = 0.52 + 0.48 * sin(a)
        part(0, x, y, z, 0.09, 0.797, 0.135, iron, 0, 0, 10 + end * a)
        part(
          0,
          x + end * 0.053 * cos(a),
          y,
          z + 0.053 * sin(a),
          0.046,
          0.62,
          0.058,
          steel,
          0,
          0,
          10 + end * a,
        )
      }
    }
    if (close) for (let j = -10; j <= 10; j++) part(0, (j + phase) * 0.17, y, 0.064, 0.143, 0.8, 0.107, iron)
    part(5, -0.036, y, 0.952, 4.25, 0.846, 0.196, black)
    for (let j = -2; j <= 2; j++) {
      let x = j * 0.809
      part(5, x, y, 1.061, 0.799, 0.782, 0.176, body)
      part(5, x, y + i * 0.395, 0.835, 0.776, 0.166, 0.565, iron)
      part(1, x, y + i * 0.462, 0.876, 0.741, 0.161, 0.49, j === 1 ? dye : body)
      part(0, x, y + i * 0.509, 0.679, 0.64, 0.059, 0.041, steel)
      if (close)
        for (let end of sides) {
          part(18, x + end * 0.261, y + i * 0.239, 1.157, 0.063, 0.063, 0.026, iron)
          part(18, x + end * 0.252, y + i * 0.55, 1, 0.054, 0.054, 0.024, black, 0, 0, 1)
        }
    }
    part(5, 0.809, y, 1.158, 0.712, 0.694, 0.035, dye)
    part(5, 2.02, y, 0.95, 0.624, 0.799, 0.146, body, 0, 0, 9.47)
    lamp(2.024, y, 1.099, 0.55)
    part(5, -2.067, y, 0.96, 0.227, 0.655, 0.175, iron)
    part(0, -2.19, y, 0.965, 0.03, 0.406, 0.094, 0xff4021, 0, 1)
    slats(-1.621, y, 1.159, 0.706, 0.54, 6)
  }
  function tank(o, dye, body, heavy, time) {
    const phase = ((o.x * cos(o.a) + o.y * sin(o.a)) / 0.17) % 1
    for (const s of sides) {
      tread(s, s * (heavy ? 1.41 : 1.089), body, dye, phase)
      if (heavy) {
        part(5, 0, s * 1.1, 1.01, 4.31, 0.8, 0.324, iron)
        for (const x of [-1.25, 1.25]) part(7, x, s * 1.67, 1.33, 1.98, 0.788, 0.58, body)
        for (let i = -1; i <= 1; i++)
          part(0, i * 0.14 - 1.25, s * 1.67, 1.626, 0.068, 0.439, 0.022, lens, 0, 1)
      }
    }
    part(8, 0, 0, 0.65, 4.51, 2.24, 0.79, iron)
    part(8, 0.019, 0, 0.97, 4.49, 2.29, 0.713, body)
    part(5, 2.158, 0, 0.718, 0.161, 1.664, 0.28, black)
    part(5, 2.245, 0, 0.668, 0.058, 1.342, 0.098, steel)
    for (const s of sides) {
      part(5, 2.232, s * 0.651, 0.788, 0.212, 0.223, 0.216, steel)
      part(5, 1.81, s * 0.633, 1.176, 0.78, 0.619, 0.081, body, 0, 0, 9.656)
      part(0, 1.821, s * 0.628, 1.222, 0.692, 0.05, 0.017, iron, 0, 0, 9.656)
      slats(-1.728, s * 0.512, 1.338, 0.778, 0.758, 8)
      shaft(-2.169, s * 0.54, 0.805, 0.343, 0.398, steel)
      shaft(-2.34, s * 0.54, 0.805, 0.056, 0.31, black)
      part(5, -0.72, s * 1.167, 1.217, 1.139, 0.36, 0.182, iron)
      for (let j = -2; j <= 2; j++) part(0, -0.725 + j * 0.207, s * 1.161, 1.306, 0.184, 0.28, 0.067, steel)
    }
    part(0, 1.839, -0.136, 1.181, 0.861, 0.398, 0.042, dye, 0, 0, 9.654)
    part(5, 1.187, -0.136, 1.332, 0.621, 0.398, 0.043, dye)
    part(5, 1.253, 0.396, 1.361, 0.36, 0.581, 0.119, black)
    part(0, 1.412, 0.396, 1.39, 0.066, 0.44, 0.063, lens, 0, 0.98)
    part(2, 0, 0, 1.397, 2.274, 2.274, 0.242, black)
    root(o.x, o.y, (o.z || 0) + (o.scale || 1) * 1.79, o.t, o.scale || 1, o.flash > 0)
    part(7, -0.19, 0, -0.093, 3.161, 2.408, 0.723, iron)
    part(7, -0.182, 0, 0.051, 3.206, 2.472, 0.728, body)
    part(7, -0.408, 0, 0.369, 2.351, 1.721, 0.186, body)
    part(5, -0.422, -0.371, 0.47, 2.066, 0.351, 0.044, dye)
    part(5, -0.422, -0.601, 0.47, 1.91, 0.041, 0.044, iron)
    for (const s of sides) {
      part(7, -0.077, s * 0.951, 0.027, 2.17, 0.669, 0.519, body)
      part(5, -0.398, s * 1.211, 0.095, 0.42, 0.11, 0.326, dye)
      part(5, -1.406, s * 0.828, 0.104, 0.77, 0.612, 0.603, iron)
      for (let j = 0; j < 3; j++) {
        part(5, -1.616 + j * 0.224, s * 0.817, 0.386, 0.19, 0.541, 0.111, j === 2 ? dye : steel)
        shaft(-0.224 + j * 0.199, s * 1.216, 0.239, 0.147, 0.117, black)
      }
      aerial(-1.267, s * 0.878, 0.433, s === 1 ? 1.13 : 0.714)
      lamp(0.793, s * 0.742, 0.13, 0.366)
    }
    hatch(-0.744, 0.261, 0.48, 0.757, body)
    hatch(-0.829, -0.482, 0.489, 0.396, iron)
    part(5, 0.077, 0.428, 0.579, 0.57, 0.524, 0.272, iron)
    lamp(0.277, 0.425, 0.631, 0.474)
    part(5, -1.706, 0, 0.077, 0.362, 1.507, 0.547, steel)
    for (let j = -3; j <= 3; j++) part(5, -1.897, 0.18 * j, 0.088, 0.069, 0.077, 0.391, iron)
    if (close) {
      // Commander sight and coaxial mount.
      part(2, -0.458, 0.617, 0.677, 0.221, 0.221, 0.422, black)
      part(5, -0.245, 0.619, 0.86, 0.807, 0.214, 0.212, iron)
      shaft(0.476, 0.617, 0.859, 0.808, 0.088, black)
      shaft(0.816, 0.617, 0.858, 0.206, 0.115, steel)
      part(5, -0.344, 0.775, 0.828, 0.351, 0.18, 0.33, 0x797451)
    }
    guns(o, dye, time)
  }
  function strut(x, y, z, u, v, h, w, col) {
    const length = hypot(u - x, v - y, h - z)
    part(
      5,
      (x + u) * 0.5,
      (y + v) * 0.5,
      (h + z) * 0.5,
      length,
      w,
      w,
      col,
      Math.atan2(v - y, u - x),
      0,
      10 + Math.asin((h - z) / length),
    )
  }
  function walker(o, dye, body, legs, time) {
    for (let j = 0; j < legs; j++) {
      const a = (tau * j) / legs + (legs === 4 ? PI / 4 : PI / 2),
        x = cos(a),
        y = sin(a)
      const stride = min(0.57, hypot(o.vx, o.vy) * 0.11),
        step = time * 6.4 + j * PI
      const footX = x * 1.21 + sin(step) * stride,
        footY = y * 1.21,
        z = 0.23 + Math.max(0, cos(step)) * stride * 0.6
      const kneeX = x * 1.46 + 0.41 + sin(step + 0.8) * stride * 0.48,
        kneeY = y * 1.46
      part(8, footX, footY, z, 1.26, 0.761, 0.423, iron)
      for (const s of [-1, 1]) part(5, footX + 0.44, footY + s * 0.171, z, 0.487, 0.269, 0.327, body)
      strut(footX, footY, z + 0.16, kneeX, kneeY, 1.54, 0.444, steel)
      strut(footX + 0.17, footY, z + 0.41, kneeX + 0.2, kneeY, 1.39, 0.423, body)
      strut(footX - 0.26, footY, z + 0.1, kneeX - 0.23, kneeY, 1.59, 0.142, dye)
      strut(kneeX, kneeY, 1.55, x * 0.64 - 0.23, y * 0.64, 2.17, 0.591, iron)
      strut(kneeX, kneeY, 1.83, x * 0.64 - 0.23, y * 0.64, 2.43, 0.34, body)
      for (const [r, offset, color] of [
        [0.76, 0, iron],
        [0.55, 0.396, dye],
        [0.318, 0.438, black],
        [0.187, 0.49, lens],
      ])
        part(
          2,
          kneeX + x * offset,
          kneeY + y * offset,
          1.52,
          r,
          r,
          offset ? 0.116 : 0.779,
          color,
          a - PI / 2,
          offset > 0.48 ? 1 : 0,
          1,
        )
    }
    for (const s of sides) {
      part(5, -0.686, s * 1.139, 2.974, 0.66, 0.84, 0.768, iron)
      for (let j = 0; j < 4; j++) part(5, -0.791 + j * 0.14, s * 1.561, 3.03, 0.086, 0.108, 0.421, steel)
      part(2, -1.154, s * 0.677, 2.872, 0.412, 0.412, 0.592, black, 0, 0, 2)
    }
    part(7, -0.08, 0, 2.167, 2.35, 2.18, 0.68, steel)
    part(2, 0, 0, 2.56, 1.68, 1.68, 0.42, black)
    part(7, 0, 0, 2.87, 2.49, 2.41, 0.91, body)
    part(10, 0.48, 0, 3.333, 1.59, 1.31, 0.603, glass, 0, -6)
    part(5, -0.473, 0, 3.34, 0.78, 1.32, 0.27, dye)
    lamp(1.12, 0, 2.962, 0.71)
    for (let side of sides) {
      part(7, -0.43, side * 1.16, 2.973, 1.73, 0.854, 0.942, body)
      slats(-0.639, side * 1.16, 3.43, 0.787, 0.51, 6)
      part(5, 0.433, side * 1.159, 3, 0.242, 0.731, 0.6, dye)
      aerial(-1, side * 1.069, 3.388, 0.676)
    }
    return 3.27
  }
  function car(o, dye, body, model) {
    const buggy = model === 1
    part(8, 0, 0, 0.683, 4.555, 2.045, 0.769, iron)
    part(8, 0.017, 0, 1.086, 4.324, 2.241, 0.734, body)
    for (const i of sides) {
      for (const x of buggy ? [-1.411, 1.411] : [-1.48, 0, 1.48]) {
        wheel(x, i * 1.235, 0.616, 1.23, 0.617, i, dye)
        if (close)
          for (let j = 0; j < 29; j++) {
            let t = (tau * j) / 29
            part(
              0,
              x + 0.594 * sin(t),
              i * 1.235,
              0.619 + 0.594 * cos(t),
              0.074,
              0.619,
              0.092,
              rubber,
              0,
              0,
              10 - t,
            )
          }
        part(8, x, i * 1.176, 1.252, 1.448, 0.816, 0.284, body)
        part(0, x + 0.14, i * 1.181, 1.398, 0.22, 0.697, 0.02, dye)
      }
      lamp(1.998, i * 0.723, 1.047, 0.56)
      strut(2.207, i * 1.012, 0.631, 2.204, i * 0.857, 0.974, 0.102, steel)
      aerial(-1.73, 0.82 * i, 1.411, 0.83)
      if (buggy) {
        part(5, 0, i * 1.061, 0.94, 1.189, 0.221, 0.769, iron)
        strut(-0.712, 0.91 * i, 1.39, 0.246, 0.825 * i, 2.104, 0.083, black)
        strut(-0.714, 1.179 * i, 0.49, 0.637, 1.176 * i, 0.49, 0.106, steel)
      }
    }
    part(5, 2.218, 0, 0.653, 0.185, 2.241, 0.178, iron)
    part(0, 1.81, -0.193, 1.332, 0.874, 0.359, 0.032, dye, 0, 0, 9.665)
    part(10, 0.728, 0, 1.686, 1.74, 1.86, 0.818, iron)
    part(10, 0.771, 0, 1.691, 1.696, 1.877, 0.741, glass, 0, -6)
    strut(1.561, 0, 1.407, 0.866, 0, 2.043, 0.094, iron)
    part(5, 0.422, 0, 2.022, 1.011, 1.536, 0.158, body)
    if (model === 7) {
      part(5, -0.984, 0, 1.641, 2.555, 2.287, 1.813, iron)
      for (let i = -4; i <= 4; i++)
        part(5, -0.962 + i * 0.257, 0, 1.636, 0.186, 2.376, 1.926, Math.abs(i) === 3 ? dye : steel)
      slats(-0.909, 0, 2.615, 0.85, 1.236, 7)
      return 0
    }
    part(5, -0.92, 0, 1.53, 1.837, 1.895, buggy ? 0.318 : 1.048, body)
    if (buggy) slats(-1.35, 0, 1.682, 0.831, 1.414, 8)
    else
      for (const i of sides) {
        hatch(-1.351, i * 0.423, 2.058, 0.651, steel)
        part(5, -0.95, i * 0.971, 1.678, 1.55, 0.18, 0.323, dye)
        for (let j = 0; j < 3; j++) part(5, -0.487 - j * 0.46, i * 1.056, 1.714, 0.362, 0.044, 0.173, black)
      }
    return 2.213
  }
  function fan(x, y, z, d, dye, t) {
    for (const [size, dz, color] of [
      [1, 0, iron],
      [0.959, 0.126, dye],
      [0.842, 0.204, steel],
      [0.788, 0.232, black],
    ]) {
      part(2, x, y, z + dz * d, d * size, d * size, d * (dz ? 0.069 : 0.28), color)
    }
    for (let j = 0; j < 9; j++) {
      const a = t + (j * tau) / 9
      part(
        5,
        x + 0.215 * d * cos(a),
        y + 0.215 * d * sin(a),
        z + d * 0.281,
        d * 0.312,
        d * 0.061,
        d * 0.016,
        steel,
        a + 0.216,
      )
    }
    part(2, x, y, z + d * 0.314, 0.276 * d, 0.276 * d, d * 0.126, iron)
    part(2, x, y, z + d * 0.376, 0.141 * d, 0.141 * d, d * 0.056, lens, 0, 1)
  }
  function aircraft(o, dye, body, fly, time) {
    const drone = o.kind === 'drone' || o.kind === 'swarm'
    if (drone) {
      part(7, 0, 0, 0.968, 2.332, 1.616, 0.765, body)
      lamp(1.032, 0, 0.94, 0.761)
      part(11, 0.363, 0, 1.239, 0.811, 0.713, 0.532, dye)
      for (const i of sides)
        for (const j of sides) {
          strut(0, 0, 1, 0.882 * i, 1.266 * j, 1.323, 0.21, steel)
          fan(0.884 * i, 1.268 * j, 1.322, 1.199, dye, time * 23 * i * j)
        }
      return 0.758
    }
    part(8, 0, 0, 0.833, fly ? 5.55 : 4.483, 1.713, 0.894, iron)
    part(7, 0.108, 0, 1.13, fly ? 5.064 : 4.271, 1.86, 0.829, body)
    part(10, 1.139, 0, 1.686, 2.109, 1.342, 0.821, glass, 0, -6)
    for (let s of sides) {
      strut(2.059, s * 0.302, 1.423, 1.29, s * 0.336, 2.073, 0.063, iron)
      part(5, 1.127, 0.692 * s, 1.542, 1.428, 0.138, 0.114, iron)
      part(5, 0.348, 0.968 * s, 1.293, 1.366, 1.097, 0.29, body)
      part(5, 0.391, 1.309 * s, 1.469, 1.241, 0.42, 0.147, dye)
      part(0, 0.344, 0.906 * s, 1.478, 1.067, 0.028, 0.024, iron)
      for (let j = 0; j < 5; j++) part(5, -1.943 + j * 0.162, s * 0.59, 1.579, 0.083, 0.281, 0.047, iron)
      if (o.kind === 'boss') {
        fan(-1.967, 1.686 * s, 1.141, 1.306, dye, -time * 9 * s)
        part(7, -1.684, 1.31 * s, 1.007, 2.067, 1.801, 0.549, body)
        part(5, 0.46, 2.059 * s, 1.243, 1.514, 0.387, 0.357, dye)
        lamp(1.161, 2.063 * s, 1.244, 0.432)
      }
      part(7, -0.526, s * 1.398, 0.947, fly ? 1.783 : 3.597, 2.073, 0.423, body, -s * 0.427)
      if (fly) {
        part(5, -0.85, s * 1.667, 1.181, 0.284, 1.497, 0.096, dye, -s * 0.427)
        part(7, -2.078, s * 0.884, 1.426, 1.75, 0.213, 1.389, body, 0, 0, 9.441)
        part(5, -2.458, s * 0.883, 1.827, 0.271, 0.239, 0.907, dye, 0, 0, 9.441)
        fan(-0.641, s * 2.144, 1.192, 1.951, dye, time * 11 * s)
      } else {
        part(7, 0.254, s * 1.61, 0.767, 4.624, 0.925, 0.824, body, s * 0.053)
        part(7, 0.272, s * 1.616, 0.519, 4.596, 0.956, 0.283, dye, s * 0.053)
        fan(-0.958, s * 1.59, 1.206, 1.315, dye, time * 9 * s)
        slats(0.459, s * 1.611, 1.186, 1.166, 0.518, 8)
        lamp(2.226, s * 1.726, 0.817, 0.367)
      }
      shaft(-1.586, 0.571 * s, 1.239, 1.878, 0.719, steel)
      shaft(-2.453, 0.571 * s, 1.24, 0.542, 0.779, iron)
      shaft(-2.736, 0.571 * s, 1.24, 0.07, 0.626, black)
      shaft(-2.779, 0.571 * s, 1.24, 0.03, 0.395, lens, 1)
    }
    part(5, -0.872, 0, 1.465, 1.378, 0.43, 0.26, dye)
    lamp(fly ? 2.474 : 2.021, 0, 1.072, 0.668)
    return 0.34
  }
  function ram(o, dye, body) {
    const phase = (o.x * cos(o.a) + o.y * sin(o.a)) / 0.31
    part(7, 0, 0, 0.75, 4.69, 2.3, 1.16, iron)
    part(8, 0, 0, 1.28, 4.63, 2.37, 0.55, body)
    for (const i of sides) {
      for (const j of sides) {
        const x = j * 1.24,
          y = 1.39 * i
        part(9, x, y, 0.61, 2.22, 1.15, 0.95, rubber, 0, 0, 1)
        for (let n = -1; n <= 1; n++) wheel(x + n * 0.69, y + i * 0.44, 0.5, 0.79, 0.26, i, dye)
        part(7, x, y, 1.14, 2.32, 1.11, 0.66, body)
        part(5, x, y + i * 0.3, 1.51, 1.99, 0.18, 0.09, dye)
        for (let n = -2; n <= 2; n++)
          part(0, x + (n + (phase % 1) * 0.36) * 0.32, y, 1.526, 0.15, 0.41, 0.046, iron)
      }
      // Angled hydraulic blades and a recessed pair of shock emitters.
      part(7, 2.54, i * 0.97, 0.71, 0.43, 2.16, 1.23, steel, i * 0.26)
      part(5, 2.62, i * 0.97, 1.31, 0.42, 2.14, 0.17, dye, i * 0.26)
      for (let n = 0; n < 4; n++)
        part(5, 2.9 - n * 0.12, i * (0.3 + n * 0.48), 0.62, 0.17, 0.28, 1.01, black, i * 0.26)
      shaft(2.32, i * 0.72, 1.44, 0.97, 0.46, black)
      shaft(2.83, i * 0.72, 1.44, 0.08, 0.29, lens, 1)
      fan(-1.75, i * 0.51, 1.59, 0.41, steel, phase * 0.38)
    }
    return 1.72
  }
  function nightjar(o, dye, body, time) {
    const z = 0.57 + sin(time * 3.8) * 0.055
    part(8, 0.25, 0, z, 4.37, 1.58, 0.74, iron)
    part(8, 0.67, 0, z + 0.29, 3.48, 1.43, 0.53, body)
    part(10, 1.32, 0, z + 0.52, 1.37, 0.87, 0.42, glass, 0, -6)
    for (const i of sides) {
      part(5, -0.48, i * 1.01, z + 0.23, 1.41, 1.96, 0.29, dye, -i * 0.67)
      part(8, -0.71, i * 1.62, z, 3.92, 0.83, 0.83, body, -i * 0.24)
      part(8, -1.15, i * 1.74, z + 0.32, 2.64, 0.65, 0.39, iron, -i * 0.24)
      part(5, -1.37, i * 1.8, z + 0.53, 1.88, 0.16, 0.09, lens, -i * 0.24, 0.9)
      fan(0.22, i * 1.34, z + 0.4, 0.78, steel, time * 8 * i)
      part(5, 1.35, i * 1.13, z + 0.04, 1.65, 0.19, 0.16, body, -i * 0.24)
      part(5, 1.65, i * 1.04, z + 0.145, 0.72, 0.13, 0.06, dye, -i * 0.24)
      for (const [x, d, c] of [
        [-2.41, 0.71, iron],
        [-2.64, 0.56, black],
        [-2.7, 0.41, lens],
      ])
        shaft(x, i * 2.04, z, 0.21, d, c, c === lens ? 1 : 0)
    }
    return z + 0.79
  }
  function seraph(o, dye, body, time) {
    const z = walker(o, dye, body, 4, time)
    for (const i of sides) {
      part(7, -0.71, i * 1.69, 2.72, 2.06, 0.73, 0.65, steel, i * 0.15)
      part(8, -1.14, i * 1.76, 3.06, 1.94, 0.73, 0.48, dye, i * 0.15)
      fan(-0.91, i * 1.73, 3.41, 0.74, iron, time * 7)
      for (let j = 0; j < 3; j++) part(5, 0.22 + j * 0.28, i * 1.52, 2.71, 0.17, 0.14, 0.42, lens, 0, 1)
    }
    return z + 0.15
  }
  function mobile(o, dye, body, model, time) {
    if (o.kind !== 'player' && o.hull === undefined) {
      if (model === 7) return car(o, dye, body, 7)
      if (model === 8) model = 10
    }
    if (model === 0 || model === 6) return tank(o, dye, body, model === 6, time)
    const airborne = model === 3 || model === 5
    const z =
      model === 7
        ? ram(o, dye, body)
        : model === 8
          ? nightjar(o, dye, body, time)
          : model === 9
            ? seraph(o, dye, body, time)
            : airborne
              ? aircraft(o, dye, body, model === 5, time)
              : model === 4 || model === 10
                ? walker(o, dye, body, model === 4 ? 2 : 6, time)
                : car(o, dye, body, model)
    if (!z) return
    const k = o.scale || 1
    root(o.x, o.y, (o.z || 0) + k * z, o.t, k * (airborne ? 0.83 : 0.922), o.flash > 0)
    part(2, 0, 0, -0.022, 1.526, 1.526, 0.376, iron)
    part(7, -0.188, 0, 0.124, 1.868, 1.817, 0.592, body)
    part(5, -0.46, 0, 0.413, 0.261, 1.061, 0.067, dye)
    if (!airborne) hatch(-0.162, 0.292, 0.426, 0.413, steel)
    guns(o, dye, time, airborne && o.kind !== 'swarm' && o.kind !== 'drone')
  }
  function soldier(o, color, time) {
    const step = min(0.31, hypot(o.vx, o.vy) * 0.098) * sin(time * 12 + o.x)
    for (const s of sides) {
      const x = s * step
      strut(-0.1, 0.16 * s, 0.946, x + 0.11, 0.182 * s, 0.562, 0.233, iron)
      strut(x + 0.11, 0.182 * s, 0.562, x - 0.1, 0.211 * s, 0.126, 0.199, black)
      part(5, x, 0.211 * s, 0.116, 0.416, 0.223, 0.212, black)
      part(5, x + 0.163, 0.184 * s, 0.54, 0.193, 0.19, 0.251, steel)
    }
    root(o.x, o.y, 0, o.t, o.scale, o.flash > 0)
    part(7, 0, 0, 1.206, 0.626, 0.677, 0.761, iron)
    part(5, -0.315, 0, 1.234, 0.231, 0.601, 0.565, black)
    part(1, 0.221, 0, 1.26, 0.25, 0.626, 0.49, color)
    for (let s of sides) {
      strut(0, 0.32 * s, 1.421, 0.221, 0.392 * s, 1.116, 0.227, iron)
      strut(0.221, 0.392 * s, 1.116, 0.532 - s * 0.114, 0.162 * s, 1.332, 0.187, steel)
      part(11, 0, 0.367 * s, 1.395, 0.332, 0.318, 0.346, color)
    }
    part(11, 0.102, 0, 1.767, 0.56, 0.563, 0.616, iron)
    part(5, 0.341, 0, 1.772, 0.181, 0.411, 0.174, black)
    part(5, 0.441, 0, 1.793, 0.028, 0.303, 0.061, lens, 0, 1)
    part(7, 0.051, 0, 1.942, 0.641, 0.582, 0.327, color)
    part(5, 0.613, 0.084, 1.353, 0.946, 0.204, 0.251, black)
    shaft(1.221, 0.084, 1.391, o.kind === 'sniper' ? 1 : 0.56, 0.116, steel)
    part(5, 0.601, 0.084, 1.538, 0.334, 0.144, 0.126, iron)
  }
  return { detail, gun, mobile, soldier, slats, lamp, aerial, fan }
}
