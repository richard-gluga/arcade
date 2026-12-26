import { decode, encodeRoom } from './city.js';
import * as T from './engine.js';
import { colors, listing, rooms, newStudio } from './economy.js';

// Geometry and materials are shared across redraws. Each solid primitive is a single batch,
// including picking IDs so that a window, a sofa or a garden plot can open the relevant job.
const pi = Math.PI,
  tau = pi * 2,
  oak = 0xad663a,
  cream = 0xfff1d2,
  chalk = 0xfffbeb,
  slate = 0x35445b,
  leaf = 0x5f9738,
  gold = 0xfba938;
const shape = {
  cube: new T.BoxGeometry(),
  soft: new T.RoundedBoxGeometry(1, 1, 1, 2, 0.115),
  ball: new T.IcosahedronGeometry(0.5, 1),
  rock: new T.IcosahedronGeometry(0.5, 0),
  tube: new T.CylinderGeometry(0.5, 0.5, 1, 14),
  pot: new T.CylinderGeometry(0.5, 0.36, 1, 10),
  cone: new T.ConeGeometry(0.5, 1, 9),
};
const solid = new T.MeshLambertMaterial({ flatShading: true }),
  glow = new T.MeshBasicMaterial({ color: 0xffdd84 });
// Soft contact shadows keep small objects planted even when facing away from the sun.
const shadeCanvas = document.createElement('canvas');
shadeCanvas.width = shadeCanvas.height = 64;
const ctx = shadeCanvas.getContext('2d');
const fade = ctx.createRadialGradient(32, 32, 5, 32, 32, 32);
fade.addColorStop(0, '#25183775');
fade.addColorStop(0.6, '#221c3b40');
fade.addColorStop(1, '#17102500');
ctx.fillStyle = fade;
ctx.fillRect(0, 0, 64, 64);
shape.shade = new T.PlaneGeometry();
const shade = new T.MeshBasicMaterial({
  map: new T.CanvasTexture(shadeCanvas),
  transparent: true,
  depthWrite: false,
});
function contact(x, y, z, w, d) {
  part('shade', x, y, z, w, d, 1, 0xffffff, -pi / 2);
}
const actor = new T.Object3D(),
  tint = new T.Color(),
  ray = new T.Raycaster();
let scene,
  renderer,
  camera,
  sun,
  batches,
  items,
  night = false,
  view = -1,
  angle = 0.43,
  slope = 0.39,
  zoom = 1,
  callback,
  canvas,
  drag,
  job,
  seed,
  cache;
const inside = () => view === 1 || view === 4,
  garden = () => view === 3;
const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const pick = (a) => a[Math.floor(rand() * a.length)];
function part(type, x, y, z, w, h, d, c, rx = 0, ry = 0, rz = 0) {
  actor.position.set(x, y, z);
  actor.rotation.set(rx, ry, rz, 'YXZ');
  actor.scale.set(w, h, d);
  actor.updateMatrix();
  (batches[type] ??= []).push([actor.matrix.clone(), c, job]);
}
const box = (...args) => part('cube', ...args),
  soft = (...args) => part('soft', ...args),
  ball = (...args) => part('ball', ...args);
const cyl = (x, y, z, w, h, c) => part('tube', x, y, z, w, h, w, c);
const bulb = (...args) => part(night ? 'lit' : 'cube', ...args);
function planter(x, y, z, r, c = 0xc56c46) {
  part('pot', x, y + 0.23 * r, z, 0.54 * r, 0.53 * r, 0.54 * r, c);
  cyl(x, y + 0.45 * r, z, 0.58 * r, 0.13 * r, c);
  for (let k = 0; k < 7; k++) {
    const a = k * 2.4;
    ball(
      x + 0.2 * r * Math.cos(a),
      y + (0.65 + k * 0.049) * r,
      z + 0.2 * r * Math.sin(a),
      0.22 * r,
      0.54 * r,
      0.18 * r,
      k % 2 ? 0x88bb3c : 0x288459,
      0,
      -a,
      -0.9 + k * 0.08,
    );
  }
}
function shrub(x, z, r, flowers = false, y = 0) {
  contact(x, y + 0.022, z, r * 2.17, r * 1.74);
  const green = pick([0x558e39, 0x93bf39, 0x4bab53, 0x2e9347]);
  ball(x, y + r * 0.3, z, r * 1.32, r, r * 1.32, green);
  for (let i = 0; i < 6; i++) {
    const a = (i * pi) / 3;
    ball(
      x + Math.cos(a) * 0.48 * r,
      y + r * 0.34,
      z + Math.sin(a) * r * 0.45,
      0.59 * r,
      0.68 * r,
      0.6 * r,
      green,
    );
    if (flowers)
      ball(
        x + Math.cos(a) * 0.47 * r,
        y + r * (0.65 + rand() * 0.15),
        z + Math.sin(a) * 0.48 * r,
        0.23 * r,
        0.22 * r,
        0.22 * r,
        flowers === 3 ? 0xdd2945 : pick([0xffdb53, 0xff809f, 0xff5272, 0xfffee4]),
      );
  }
}
function tree(x, z, r, d) {
  contact(x, 0.03, z, r * 3.21, r * 2.78);
  cyl(x, r * 1.38, z, 0.34 * r, 2.8 * r, oak);
  if (d === 4 || d === 1) {
    for (let i = 0; i < 3; i++) {
      let w = (2.7 - 0.51 * i) * r;
      part('cone', x, r * (1.8 + i), z, w, r * 2.5, w, [0x17665a, 0x287959, 0x43915f][i]);
      if (d === 4) part('cone', x, r * (2.3 + i), z, w * 0.84, r * 2.12, w, 0xf7ffff);
    }
  } else if (d === 2) {
    for (let i = 0; i < 9; i++)
      ball(
        x + 0.85 * r * Math.sin(i * 2.41),
        2.89 * r + r * (i % 3) * 0.15,
        z + 0.85 * r * Math.cos(i * 2.41),
        0.71 * r,
        0.27 * r,
        2.4 * r,
        i % 2 ? 0x3da467 : 0x99ca3c,
        0.42 - (i % 3) * 0.27,
        i * 2.41,
      );
    for (let i = -1; i <= 1; i++)
      ball(x + 0.22 * r * i, 2.7 * r, z + 0.2 * r, 0.44 * r, 0.47 * r, 0.43 * r, 0xaa672b);
  } else {
    const palette =
      x < 0
        ? [0xb8d72d, 0x84bd27, 0x5cac29]
        : d === 3
          ? [0xff97af, 0xffba9a, 0xea6284]
          : [0x58ad33, 0x258e4d, 0x99ce35];
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4,
        t = (1 - i / 12) * r;
      const dx = Math.cos(a) * t,
        dz = Math.sin(a) * t,
        y = 2.06 * r + 0.16 * i * r;
      if (i < 4)
        part('tube', x + dx * 0.5, 1.76 * r, z + dz * 0.5, 0.18 * r, 1.5 * r, 0.18 * r, oak, 0, -a, -0.78);
      ball(x + dx, y, z + dz, r * 1.91, r * 1.82, r * 1.75, pick(palette), 0, a);
    }
  }
  shrub(x, z, r * 0.87, true);
}
function grounds(h, p) {
  const j = p.jobs,
    snow = h.d === 4;
  job = null;
  soft(0, -0.66, 0, 16.2, 1.1, 15.6, 0xa75d43);
  soft(0, -0.31, 0, 16.3, 0.55, 15.7, 0xe3a361);
  soft(0, -0.15, 0, 16.4, 0.31, 15.8, snow ? 0xe6f7ff : h.d === 1 ? 0xd7af4e : 0x91c94b);
  for (let i = -3; i <= 3; i++) contact(i, 0.038, 0, 5.05, 8.78);
  // fence rails and pickets
  job = 5;
  for (let side of [-1, 1]) {
    for (let i = 0; i < 33; i++) {
      const x = side * 7.86,
        z = -7.42 + i * 0.45;
      box(x, 0.48, z, 0.13, 0.96, 0.33, cream);
      part('cone', x, 1, z, 0.3, 0.16, 0.38, cream);
    }
    for (let y of [0.25, 0.7]) box(side * 7.76, y, -0.23, 0.14, 0.12, 14.8, 0xddae74);
    for (let i = 0; i < 13; i++) box((1.56 + i * 0.48) * side, 0.4, 7.2, 0.34, 0.8, 0.13, cream);
    box(side * 4.54, 0.4, 7.13, 6.34, 0.15, 0.16, oak);
    for (const x of [1.36, 7.73]) {
      box(side * x, 0.56, 7.2, 0.3, 1.1, 0.3, cream);
      soft(side * x, 1.12, 7.2, 0.42, 0.15, 0.42, oak);
    }
  }
  for (let x = -7.7; x <= 7.8; x += 0.44) box(x, 0.49, -7.48, 0.35, 0.98, 0.12, cream);
  box(0, 0.55, -7.42, 15.7, 0.18, 0.13, oak);
  for (let i = 0; i < 5; i++) soft(0, 0.049, 4.74 + i * 0.61, 2, 0.09, 0.53, i % 2 ? 0xffe5bb : 0xf1cca2);
  tree(-6.57, 3.64, 1.14, h.d);
  tree(6.36, -3.3, 0.96, h.d);
  tree(-6.75, -3.45, 1.25, h.d);
  for (let i = 0; i < 55; i++) {
    const x = (rand() > 0.5 ? 1 : -1) * (1.3 + rand() * 6),
      z = 3 + rand() * 3.9;
    if (snow) ball(x, 0.035, z, 0.37, 0.12, 0.27, 0xffffff);
    else
      for (let k = -1; k <= 1; k++)
        part('cone', x + 0.07 * k, 0.09, z, 0.09, 0.22, 0.085, k ? 0xaed833 : 0x5b9829, 0, 0, k * -0.46);
  }
  for (let side of [-1, 1])
    for (let k = 0; k < 4; k++) {
      const x = side * (1.59 + 1.05 * k);
      if (j[5]) {
        shrub(x, 4.21, 0.75, j[5] === 1 ? false : j[5]);
        shrub(x, 6.66, 0.61, j[5]);
      } else if (k === 2 || k === 3) shrub(x, 6.54, 0.47);
    }
  box(-1.68, 0.74, 6.7, 0.15, 1.5, 0.15, oak);
  soft(-1.68, 1.55, 6.7, 0.59, 0.5, 0.75, 0xdb3a37);
  box(-1.68, 1.63, 7.08, 0.38, 0.06, 0.02, slate);
  box(-1.34, 1.86, 6.58, 0.06, 0.43, 0.06, cream);
  box(-1.34, 2.03, 6.69, 0.08, 0.18, 0.25, gold);
  if (!j[0]) {
    job = 0;
    for (let k = 0; k < 6; k++) {
      const x = 2.2 + rand() * 1.95,
        z = 4.9 + rand();
      ball(x, 0.41, z, 0.91, 0.96, 0.84, slate);
      ball(x, 0.9, z, 0.25, 0.23, 0.26, slate);
      box(-3, 0.16 + 0.13 * k, 5.54, 2.68, 0.13, 0.34, k % 2 ? oak : 0xd8995d, 0, k * 0.32);
    }
    for (let k = 0; k < 10; k++) ball(-4.6 + rand() * 2, 0.22, 4 + rand(), 0.68, 0.5, 0.64, 0x85897c);
  } else if (j[5]) {
    for (let side of [-1, 1])
      for (let k = 0; k < 2; k++) {
        const x = side * 1.28,
          z = 4.9 + k * 1.3;
        cyl(x, 0.32, z, 0.1, 0.64, slate);
        bulb(x, 0.68, z, 0.21, 0.26, 0.21, cream);
        cyl(x, 0.84, z, 0.3, 0.08, slate);
      }
  }
}
function facade(h, p) {
  const j = p.jobs,
    two = h.i % 3 !== 1 || h.d >= 3,
    top = two ? 5.39 : 3.55;
  const color = j[3]
    ? colors[p.paint]
    : [0xb49b77, 0x8ca897, 0xbaa581, 0x8b9fa0, 0xc5a686, 0x8c9486, 0xd1a37c][h.i];
  const trim = j[3] ? chalk : 0xf8ddab,
    roof = j[1]
      ? [0, 0x506b82, 0xc95537, 0x2f4661][j[1]]
      : [0x855345, 0x635347, 0x6a5c51, 0x66455b, 0xad5237, 0x505765, 0xaa6145][h.i];
  const accent = j[3] ? colors[(p.paint + 6) % 8] : 0x676352;
  job = 15;
  box(0, 0.36, 0, 8.3, 0.7, 5.55, 0x827570);
  for (let k = 0; k < 10; k++)
    box((k - 4.5) * 0.82, 0.42, 2.78, 0.79, 0.42, 0.12, k % 3 ? 0xb3856a : 0x9e644d);
  job = 3;
  box(0, (top + 0.56) / 2, 0, 8, top - 0.56, 5.33, color);
  for (let i = 0.73; i < top; i += 0.245) box(0, i, 0, 8.08, 0.22, 5.41, color);
  for (let x of [-4, 4]) for (let z of [-2.68, 2.68]) box(x, top / 2 + 0.25, z, 0.2, top - 0.5, 0.2, trim);
  if (two) box(0, 3.04, 0, 8.23, 0.17, 5.6, trim);
  if (!j[3]) {
    for (let i = 0; i < 68; i++) {
      let x = rand() * 7.9;
      box(
        x - 4,
        0.92 + rand() * (top - 1.1),
        2.72,
        0.15 + rand() * 0.36,
        0.055,
        0.034,
        pick([0x957158, 0x91684d, 0xdebd93]),
        0,
        0,
        rand() * 0.08,
      );
    }
  }
  if (!j[15]) {
    job = 15;
    for (let k = 0; k < 5; k++)
      box(0.98 + k * 0.068, 1.13 + 0.31 * k, 2.751, 0.095, 0.4, 0.045, 0x4b3937, 0, 0, k % 2 ? 0.43 : -0.71);
  }
  function windowAt(x, y, z, w = 1.23, height = 1.47, side = 0, broken = false) {
    job = 2;
    const pane = j[2] ? 0x68bada : 0x48484a,
      frame = j[2] === 3 ? oak : trim;
    const partAt = (a, b, c, u, v, t, color, lit = false) =>
      (lit ? bulb : box)(
        x + a * Math.cos(side) + c * Math.sin(side),
        y + b,
        z + c * Math.cos(side) - a * Math.sin(side),
        u,
        v,
        t,
        color,
        0,
        side,
      );
    partAt(0, 0, 0, w, height, 0.21, frame);
    partAt(0, 0, 0.11, w - 0.18, height - 0.22, 0.04, pane, !!j[11] || !!j[2]);
    partAt(0, 0, 0.15, 0.059, height, 0.055, frame);
    partAt(0, 0, 0.15, w, 0.075, 0.055, frame);
    partAt(0, -height * 0.51, 0.06, w + 0.24, 0.11, 0.33, trim);
    partAt(0, height * 0.51, 0.06, w + 0.2, 0.13, 0.3, trim);
    if (w > 1) {
      for (let sign of [-1, 1]) {
        partAt(sign * (w / 2 + 0.2), 0, 0, 0.29, height, 0.12, accent);
        for (let k = -2; k <= 2; k++) partAt(sign * (w / 2 + 0.2), k * 0.18, 0.08, 0.27, 0.047, 0.06, accent);
      }
    }
    if (!j[2] && broken) {
      for (let sign of [-1, 1]) {
        box(
          x,
          y,
          z + 0.25 + 0.04 * sign,
          w * 1.19,
          0.25,
          0.08,
          sign === 1 ? oak : 0xc4814d,
          0,
          0,
          sign * 0.46,
        );
        for (let k of [-1, 1])
          ball(
            x + k * w * 0.45,
            y + sign * k * 0.22 * w,
            z + 0.32 + 0.04 * sign,
            0.085,
            0.085,
            0.06,
            0x443434,
          );
      }
    }
  }
  for (let x of [-2.54, 2.54]) {
    windowAt(x, 1.87, 2.73, 1.42, 1.53, 0, x < 0);
    for (let z of [-1.39, 1.36]) windowAt(4.08 * Math.sign(x), 1.78, z, 1.12, 1.35, (Math.sign(x) * pi) / 2);
    if (two)
      for (let z of [-1.39, 1.36]) windowAt(4.08 * Math.sign(x), 4.2, z, 1, 1.29, (Math.sign(x) * pi) / 2);
  }
  for (let x of [-2.54, 0, 2.54]) {
    windowAt(x, 1.8, -2.73, 1.28, 1.43, pi);
    if (two)
      for (let dir of [-1, 1])
        windowAt(x, 4.19, dir * 2.73, 1.24, 1.42, dir < 0 ? pi : 0, x > 0 && dir === 1);
  }
  job = 4;
  box(0, 1.74, 2.75, 1.55, 2.33, 0.28, trim);
  box(0, 1.7, 2.91, 1.23, 2.13, 0.16, j[4] ? colors[p.door] : 0x8b5636);
  for (let i of [-1, 1]) {
    box(i * 0.26, 1.27, 3, 0.39, 0.77, 0.06, j[4] ? colors[p.door] : oak);
    bulb(i * 0.26, 2.2, 3, 0.4, 0.68, 0.06, j[4] >= 2 ? 0x72b9cd : 0x453e39);
    box(i * 0.94, 2.05, 2.84, 0.22, 0.51, 0.27, slate);
    bulb(i * 0.94, 2.06, 2.91, 0.17, 0.33, 0.23, 0xffcc74);
  }
  ball(0.43, 1.74, 3.06, 0.16, 0.16, 0.16, gold);
  job = 3;
  box(0, 0.56, 3.4, 7.8, 0.29, 1.5, oak);
  for (let i = 0; i < 3; i++)
    box(0, 0.14 + i * 0.2, 4.59 - i * 0.29, 2.53, 0.22, 0.37, i === 1 ? oak : 0xd2955c);
  for (let side of [-1, 1]) {
    for (let i = 0; i < 7; i++) box((1.43 + 0.37 * i) * side, 1, 4, 0.083, 0.71, 0.09, trim);
    box(2.56 * side, 1.35, 4, 2.65, 0.11, 0.17, trim);
    for (let x of [1.31, 3.73]) {
      box(side * x, 1.83, 4, 0.17, 2.42, 0.17, trim);
      box(side * x, 0.99, 4, 0.33, 0.65, 0.34, cream);
      box(side * x, 2.92, 4, 0.31, 0.18, 0.31, trim);
    }
    if (j[5]) planter(side * 1.47, 0.72, 3.6, 0.86);
  }
  job = 1;
  box(0, 3.14, 3.55, 8.12, 0.15, 1.98, roof, 0.18);
  box(0, 2.98, 4.5, 8.24, 0.16, 0.17, trim);
  // Stepped gables with fascia, course lines and ridge caps.
  function gable(x, z, w, d, y, rise, front = true) {
    job = 1;
    const ang = Math.atan2(rise, w / 2),
      length = Math.hypot(w / 2, rise);
    for (let k = 0; k < 14; k++) {
      const width = w * (1 - k / 14);
      box(x, y + (rise * (k + 0.5)) / 14, z, front ? width : d, rise / 14 + 0.007, front ? d : width, color);
    }
    for (let sign of [-1, 1]) {
      const bx = front ? x + (sign * w) / 4 : x,
        bz = front ? z : z + (sign * w) / 4;
      box(
        bx,
        y + rise / 2 + 0.04,
        bz,
        length + 0.58,
        0.21,
        d + 0.76,
        roof,
        0,
        front ? 0 : -pi / 2,
        -sign * ang,
      );
      for (let k = 1; k < 9; k++) {
        const v = (sign * w * k) / 18;
        box(
          front ? x + v : x,
          y + rise * (1 - k / 9) + 0.17,
          front ? z : z + v,
          0.105,
          0.065,
          d + 0.72,
          roof,
          0,
          front ? 0 : -pi / 2,
          -sign * ang,
        );
      }
      for (let face of [-1, 1])
        box(
          front ? bx : x + face * (d / 2 + 0.41),
          y + rise / 2 + 0.01,
          front ? z + face * (d / 2 + 0.41) : bz,
          length + 0.58,
          0.17,
          0.13,
          trim,
          0,
          front ? 0 : -pi / 2,
          -sign * ang,
        );
      box(
        front ? x + sign * (w / 2 + 0.22) : x,
        y - 0.09,
        front ? z : z + sign * (w / 2 + 0.22),
        0.16,
        0.21,
        d + 0.94,
        trim,
        0,
        front ? 0 : -pi / 2,
      );
    }
    box(x, y + rise + 0.16, z, front ? 0.27 : d + 0.91, 0.16, front ? d + 0.91 : 0.27, roof);
  }
  const rise = h.d === 4 ? 2.62 : two ? 1.62 : 2.15;
  gable(0, 0, 5.48, 8.16, top, rise, false);
  const fronts = [[0], [-2, 2], [0], [-2.26], [-2, 2], [2.22], [0]][h.i];
  for (const x of fronts) {
    const w = fronts.length > 1 ? 2.08 : 3.2;
    box(x, top + 0.38, 2.01, w, 0.9, 1.69, color);
    gable(x, 2.01, w, 1.69, top + 0.82, 0.91);
    windowAt(x, top + 0.63, 2.89, 0.92, 0.94);
  }
  job = 1;
  // Regional carpentry and roof details.
  const ch = top + rise;
  job = 1;
  if (h.d === 4) {
    for (const side of [-1, 1])
      box(
        0,
        top + rise * 0.5 + 0.25,
        side * 1.35,
        8.97,
        0.14,
        Math.hypot(2.75, rise) + 0.54,
        0xf2faff,
        side * Math.atan(rise / 2.74),
      );
    for (let i = 0; i < 32; i++) {
      const x = -4 + i * 0.26;
      ball(x, 3.15, 4.42, 0.42, 0.18, 0.36, 0xfffaff);
      bulb(x, 2.87, 4.62, 0.087, 0.12, 0.086, [0xff5046, 0xfac735, 0x92d26f][i % 3]);
    }
  }
  if (h.d === 1 || h.d === 4) {
    job = 3;
    for (let k of [-3.79, -1.28, 1.28, 3.79]) box(k, top / 2 + 0.41, 2.81, 0.18, top - 0.51, 0.18, oak);
    for (let y of [3.05, top - 0.18]) box(0, y, 2.81, 8.14, 0.18, 0.19, oak);
  }
  if ((h.i === 3 || h.d === 3) && two) {
    job = 12;
    const x = -3.48;
    cyl(x, top * 0.5 + 0.3, 2.39, 2.24, top + 0.58, color);
    for (let y of [0.6, 3.1, top + 0.53]) cyl(x, y, 2.39, 2.38, 0.19, trim);
    for (let y of [1.87, 4.19])
      for (let k = -1; k <= 1; k++) {
        const a = k * 0.92;
        windowAt(x + 1.1 * Math.sin(a), y, 2.39 + 1.1 * Math.cos(a), 0.78, 1.23, a);
      }
    job = 1;
    part('cone', x, top + 1.67, 2.39, 2.96, 2.34, 2.96, roof);
    ball(x, top + 2.89, 2.39, 0.29, 0.35, 0.29, gold);
  }
  if (h.d === 2 || h.i === 6) {
    for (let i = 0; i < 19; i++) {
      box(
        -3.83 + 0.425 * i,
        3.26,
        3.55,
        0.42,
        0.085,
        2,
        i % 2 ? (j[3] ? colors[p.door] : 0x399a95) : cream,
        0.18,
      );
    }
  }
  if (two && j[5]) {
    job = 5;
    for (const x of [-2.54, 0, 2.54]) {
      if (x < 0 && (h.i === 3 || h.d === 3)) continue;
      box(x, 3.28, 2.97, 1.46, 0.28, 0.44, oak);
      for (let i = -2; i <= 2; i++) {
        ball(x + 0.28 * i, 3.49, 3.02, 0.39, 0.28, 0.34, leaf);
        ball(x + 0.28 * i, 3.62, 3.06, 0.17, 0.2, 0.18, i % 2 ? 0xf85a5c : 0xffc932);
      }
    }
  }
  job = 1;
  box(-2.81, ch - 0.54, -0.9, 0.77, 2.3, 0.81, 0xaa503b);
  for (let i = 0; i < 6; i++) box(-2.81, ch + 0.45 - i * 0.25, -0.9, 0.8, 0.039, 0.84, 0xdd9668);
  box(-2.81, ch + 0.63, -0.9, 0.97, 0.23, 1, 0x77332b);
  if (!j[1]) {
    for (let k = 0; k < 9; k++) {
      let x = 1.33 + rand() * 2.42,
        z = 0.46 + rand() * 0.84;
      box(
        x,
        ch - (rise * z) / 2.74 + 0.22,
        z,
        0.58,
        0.099,
        0.42,
        k % 3 ? 0x3c3537 : 0x7f7d37,
        Math.atan(rise / 2.74),
        rand() * 0.16,
      );
    }
  }
  if (j[14]) {
    job = 14;
    for (let i = 0; i <= j[14]; i++) {
      const x = (i - j[14] / 2) * 1.71;
      box(x, ch - 0.25, -1.41, 1.65, 0.12, 2.45, cream, -Math.atan(rise / 2.74));
      for (let k = 0; k < 3; k++)
        box(x - 0.52 + k * 0.52, ch - 0.14, -1.41, 0.48, 0.1, 2.34, 0x204178, -Math.atan(rise / 2.74));
    }
  }
  for (let side of [-1, 1]) {
    const id = side === 1 ? 13 : 12;
    if (!j[id]) continue;
    job = id;
    box(5.46 * side, 1.43, 0.22, 2.87, 2.87, 4.69, color);
    gable(5.46 * side, 0.22, 2.96, 4.72, 2.86, 1.15);
    if (side < 0) windowAt(-5.47, 1.62, 2.6, 1.48, 1.51);
    else {
      job = 13;
      box(5.46, 1.21, 2.6, 2.48, 2.47, 0.18, cream);
      for (let i = 0; i < 8; i++) box(5.46, 0.21 + i * 0.28, 2.72, 2.28, 0.26, 0.14, 0xb7bebe);
      box(5.46, 0.93, 2.82, 0.54, 0.11, 0.15, slate);
    }
  }
}
function outdoors(p) {
  const slots = p.studio.yard;
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 4.03,
      z = -5.07,
      id = slots[i];
    job = 20 + i;
    if (!id) {
      if (garden()) {
        soft(x, 0.045, z, 3.8, 0.08, 3.54, 0x77ae49);
        for (let k = 0; k < 4; k++)
          for (let sign of [-1, 1]) {
            box(x + (k - 1.5) * 0.93, 0.095, z + sign * 1.68, 0.67, 0.034, 0.07, cream);
            box(x + sign * 1.8, 0.095, z + (k - 1.5) * 0.87, 0.07, 0.034, 0.57, cream);
          }
        box(x, 0.13, z, 0.92, 0.07, 0.21, chalk);
        box(x, 0.13, z, 0.21, 0.07, 0.92, chalk);
      }
      continue;
    }
    for (let k = -4; k <= 4; k++) box(x + 0.408 * k, 0.1, z, 0.398, 0.18, 3.31, k % 2 ? 0xd99055 : 0xebae6d);
    if (id === 1) {
      soft(x, 0.22, z, 3.62, 0.34, 3.25, cream);
      soft(x, 0.397, z, 3.19, 0.081, 2.82, 0x21bcea);
      for (let k = 0; k < 9; k++)
        box(x - 1.1 + 2.1 * rand(), 0.445, z - 1.16 + rand() * 2.32, 0.49, 0.015, 0.043, 0x86efff);
      for (let k = 0; k < 14; k++) {
        const a = (tau * k) / 14;
        ball(
          x + 0.55 + 0.51 * Math.cos(a),
          0.52,
          z + 0.47 + 0.51 * Math.sin(a),
          0.31,
          0.26,
          0.31,
          k % 2 ? 0xff613e : chalk,
        );
      }
      for (let k = -1; k <= 1; k += 2) cyl(x - 0.78 + k * 0.28, 0.72, z - 1.31, 0.081, 0.91, slate);
      for (let k = 0; k < 3; k++) box(x - 0.78, 0.56 + k * 0.25, z - 1.31, 0.63, 0.062, 0.081, slate);
    } else if ([2, 3, 8].includes(id)) {
      const color = id === 2 ? oak : id === 3 ? 0x449476 : 0x394d61;
      for (let dx of [-1.42, 1.42])
        for (let dz of [-1.26, 1.26]) box(x + dx, 1.35, z + dz, 0.18, 2.3, 0.18, color);
      if (id === 2) {
        for (let k = -3; k <= 3; k++) box(x + 0.49 * k, 2.53, z, 0.24, 0.19, 3.15, oak);
        for (let dir of [-1, 1]) box(x, 2.41, z + dir * 1.27, 3.42, 0.2, 0.16, oak);
        soft(x, 0.61, z + 0.71, 2.52, 0.56, 1.16, cream);
        soft(x, 1, z + 1.12, 2.52, 0.97, 0.34, 0xf78336);
        cyl(x, 0.61, z - 0.72, 1.07, 0.15, chalk);
        cyl(x, 0.39, z - 0.72, 0.21, 0.44, slate);
      } else {
        const glass = id === 3 ? 0x76d8df : 0x9b5735;
        box(x, 1.26, z, 2.85, 2.14, 2.51, glass);
        for (let dir of [-1, 1]) {
          box(x + 0.77 * dir, 2.85, z, 1.91, 0.16, 2.98, color, 0, 0, -dir * 0.49);
          for (let k = -2; k <= 2; k++) box(x + k * 0.56, 1.34, z + dir * 1.29, 0.07, 2.19, 0.095, color);
          box(x, 2.41, z + dir * 1.29, 2.94, 0.16, 0.14, color);
          box(x, 1.18, z + dir * 1.35, 1.09, 2, 0.1, cream);
          bulb(x, 1.63, z + dir * 1.42, 0.83, 0.72, 0.09, 0x6a9eb9);
        }
        planter(x + 1.4, 0.19, z - 1.4, 1);
      }
    } else if (id === 4) {
      for (let dir of [-1, 1]) box(x + 0.9, 1, z + dir * 0.6, 0.19, 1.85, 0.19, oak);
      box(x + 0.85, 1.8, z, 1.26, 0.22, 1.52, 0x3888cb);
      part('cone', x + 0.83, 2.75, z, 2.15, 1.12, 2.15, 0xec4c28);
      box(x - 0.62, 1, z, 2.14, 0.25, 1.1, gold, 0, 0, 0.78);
      for (let i = 0; i < 5; i++) box(x + 1.37, 0.3 + i * 0.33, z, 0.25, 0.13, 1, oak);
    } else if (id === 5) {
      cyl(x, 0.43, z, 1.49, 0.46, slate);
      for (let k = 0; k < 8; k++)
        part(
          'cone',
          x + 0.3 * Math.sin(2.4 * k),
          0.88,
          z + 0.28 * Math.cos(2.4 * k),
          0.42,
          0.69 + rand() * 0.69,
          0.43,
          k % 2 ? 0xffc636 : 0xff5723,
        );
      for (let dir of [-1, 1]) {
        soft(x + dir * 1.31, 0.57, z, 0.76, 0.53, 1.38, 0x3f9c9b);
        soft(x + dir * 1.68, 0.91, z, 0.22, 1.31, 1.38, 0x257879);
      }
    } else if (id === 6) {
      box(x, 0.71, z + 0.32, 3.1, 1.23, 1.23, slate);
      box(x, 1.33, z + 0.32, 3.32, 0.15, 1.37, cream);
      soft(x, 1.59, z + 0.35, 1.84, 0.55, 1.28, 0x545863);
      for (let k = -2; k <= 2; k++) ball(x + k * 0.3, 1.04, z - 0.31, 0.13, 0.13, 0.13, gold);
      planter(x + 1.37, 1.39, z + 0.35, 0.74);
    } else {
      cyl(x, 0.82, z, 2.96, 1.21, oak);
      cyl(x, 1.43, z, 3.08, 0.2, cream);
      cyl(x, 1.55, z, 2.64, 0.08, 0x4cd9db);
      for (let k = 0; k < 15; k++)
        ball(x + 0.88 * Math.cos(2.4 * k), 1.55, z + 0.86 * Math.sin(2.4 * k), 0.34, 0.24, 0.34, 0xb5f7ff);
    }
  }
}
function dollhouse(p, v) {
  const j = p.jobs;
  job = 8;
  soft(0, -0.26, 0, 10.68, 0.52, 9.39, oak);
  for (let k = 0; k < 4; k++) {
    const x = k % 2 ? 2.55 : -2.55,
      z = k > 1 ? 2.23 : -2.23;
    const id = rooms[k],
      q = j[id],
      style = p.studio.decor[k];
    const [wall, c, accent, wood] = !q
      ? [0xb09e80, 0x846b50, 0x645853, 0x855432]
      : [
          [
            [0x92cac4, 0x2a9188, 0xfab443, oak],
            [0xf9c8a1, 0xe27549, 0x67aba0, 0xa75b36],
            [0xb4cad6, 0x4971a5, 0xe5b841, 0x663f2c],
          ][q - 1],
          [0xd0e6b8, 0x7da650, 0xed8077, 0xad6643],
          [0xffead2, 0xdcb781, 0x648d91, 0xd59359],
          [0x45748a, 0x203f64, 0xf4b639, 0x5f3433],
          [0xffbe8c, 0xee5a75, 0xffc039, 0xbd5535],
        ][style];
    job = 8;
    for (let t = 0; t < 11; t++) {
      box(x, 0.055, z - 2.02 + t * 0.404, 5.09, 0.11, 0.394, [0x896d50, 0xdac297, 0xd78e50, 0x784334][j[8]]);
      if (!j[8]) box(x - 2 + rand() * 4, 0.12, z - 2.01 + t * 0.405, 0.91, 0.024, 0.16, 0x6e5143);
    }
    job = id;
    const high = view === 4 ? 3.52 : k < 2 ? 2.74 : 1.57;
    partitions(x, z, k, high, wall, wood, v);
    const selected = v.items.filter((n) => encodeRoom(n % 48) === k);
    if (selected.length) {
      for (const n of selected) fitting(x, z, decode(n));
      if (style) box(x, high - 0.31, z - 2.067, 4.75, 0.18, 0.048, accent);
      continue;
    }
    if (k < 2) {
      box(x, 1.93, z - 2.04, 2.15, 1.27, 0.12, cream);
      bulb(x, 1.93, z - 1.96, 1.94, 1.05, 0.05, 0x7bb4c9);
      box(x, 1.93, z - 1.91, 0.08, 1.15, 0.04, chalk);
      box(x, 1.93, z - 1.91, 2, 0.075, 0.04, chalk);
    }
    contact(x, 0.123, z, 5, 4.38);
    if (!q && !(k === 0 && v.clean & 2)) {
      for (let a = 0; a < 5; a++)
        ball(x + 1.15 + rand() * 0.63, 0.38, z + rand() * 1.41, 0.64, 0.67, 0.64, slate);
      for (let a = 0; a < 3; a++)
        box(x - 1, 0.46 + 0.22 * a, z + 0.41, 0.75, 0.61, 0.71, a % 2 ? 0x996139 : 0xb08047, 0, 0.28 * a);
      for (let a = 0; a < 4; a++)
        box(
          x - 1.46 + 0.13 * a,
          0.79 + 0.19 * a,
          z - 2.05,
          0.087,
          0.28,
          0.069,
          0x654b3d,
          0,
          0,
          a % 2 ? -0.87 : -0.15,
        );
    }
    if (k === 0) {
      for (let t = -2; t <= 2; t++) {
        box(x + t * 0.88, 0.66, z - 1.43, 0.86, 1.04, 1.06, t === 0 ? slate : c);
        box(x + t * 0.88, 0.98, z - 0.87, 0.43, 0.069, 0.09, gold);
      }
      box(x, 1.2, z - 1.43, 4.49, 0.15, 1.22, cream);
      box(x, 1.29, z - 1.43, 0.87, 0.036, 0.89, slate);
      for (let t = -1; t <= 1; t += 2) cyl(x + 0.19 * t, 1.33, z - 1.43, 0.28, 0.05, 0x858b87);
      soft(x + 1.84, 1.34, z - 0.14, 1.01, 2.39, 1.19, q ? 0xe6f0e9 : 0x765137);
      box(x + 1.84, 1.76, z + 0.47, 1, 0.09, 0.06, slate);
      if (q) {
        box(x - 0.43, 0.6, z + 0.67, 2.49, 0.93, 0.89, wood);
        soft(x - 0.43, 1.12, z + 0.67, 2.73, 0.19, 1.09, chalk);
        for (let t of [-1, 1]) {
          cyl(x - 0.43 + t * 0.61, 0.71, z + 1.54, 0.64, 0.2, accent);
          cyl(x - 0.43 + t * 0.61, 0.39, z + 1.54, 0.19, 0.66, wood);
        }
        cyl(x - 0.43, 1.28, z + 0.67, 0.64, 0.13, c);
        for (let t = -1; t <= 1; t++)
          ball(x - 0.43 + t * 0.17, 1.46, z + 0.67, 0.24, 0.24, 0.22, t ? 0xe63d3a : 0x6b981e);
      }
    } else if (k === 1) {
      soft(x - 0.54, 0.56, z - 0.84, 3.04, 0.91, 1.64, q ? chalk : 0xb29773);
      soft(x - 0.54, 1, z - 0.84, 2.61, 0.14, 1.27, q ? 0x5acbda : 0x766249);
      for (let t = 0; t < 9; t++)
        ball(x - 1.65 + rand() * 0.79, 1.09, z - 0.84 + rand() * 0.25, 0.31, 0.28, 0.32, cream);
      box(x + 1.7, 0.69, z - 1.34, 1.24, 1.12, 1.18, c);
      soft(x + 1.7, 1.3, z - 1.34, 1.39, 0.23, 1.21, cream);
      cyl(x + 1.72, 1.49, z - 1.7, 0.14, 0.35, gold);
      if (q) {
        soft(x - 0.4, 0.15, z + 0.79, 2.27, 0.08, 1.23, c);
        planter(x + 1.71, 0.12, z + 1.12, 1.44, accent);
      }
    } else if (k === 2) {
      if (q) soft(x, 0.16, z + 0.32, 3.89, 0.09, 2.89, accent);
      soft(x, 0.54, z - 1.03, 3.66, 0.84, 1.34, c);
      soft(x, 1.06, z - 1.63, 3.69, 1.22, 0.46, c);
      for (let a of [-1, 1]) {
        soft(x + a * 1.64, 0.86, z - 0.96, 0.41, 0.74, 1.47, c);
        soft(x + a * 0.76, 0.93, z - 0.94, 1.47, 0.26, 1.04, c);
        if (q)
          soft(x + a * 1.05, 1.32, z - 1.14, 0.68, 0.73, 0.34, a > 0 ? accent : cream, -0.31, 0, 0.24 * a);
      }
      if (q) {
        cyl(x, 0.69, z + 0.75, 1.61, 0.13, wood);
        cyl(x, 0.44, z + 0.75, 0.57, 0.45, wood);
        planter(x, 0.78, z + 0.75, 0.54);
      }
    } else {
      soft(x, 0.46, z, 2.65, 0.66, 3.59, wood);
      box(x, 0.96, z - 1.81, 2.7, 1.58, 0.23, wood);
      soft(x, 0.82, z, 2.54, 0.38, 3.45, cream);
      soft(x, 1, z + 0.48, 2.59, 0.39, 2.52, c);
      for (let a of [-1, 1]) {
        soft(x + a * 0.61, 1.12, z - 1.16, 1.1, 0.42, 0.69, q ? chalk : 0xb8a77c);
        box(x + a * 1.84, 0.56, z - 1.33, 0.79, 0.84, 0.89, wood);
      }
      if (q) soft(x, 1.21, z + 1.09, 2.58, 0.088, 0.74, accent);
    }
    if (style) {
      planter(x - 2, 0.11, z + 1.48, 1.27, accent);
      box(x - 1.72, high - 0.58, z - 2.04, 0.92, 0.9, 0.13, wood);
      box(x - 1.72, high - 0.58, z - 1.955, 0.77, 0.75, 0.05, cream);
      ball(x - 1.72, high - 0.58, z - 1.9, 0.51, 0.47, 0.05, accent);
      soft(x + 1.74, 1.01, z + 1.61, 0.96, 1.82, 0.56, wood);
      for (let t = 0; t < 3; t++)
        for (let m = 0; m < 4; m++)
          box(
            x + 1.45 + 0.19 * m,
            0.56 + 0.51 * t,
            z + 1.91,
            0.155,
            0.41,
            0.15,
            [accent, c, cream, 0x359875][(t + m) % 4],
          );
    }
    if (j[11]) {
      job = 11;
      const a = k === 3 ? x + 1.84 : x - 2.02,
        b = k === 3 ? z - 1.33 : z - 1.66;
      cyl(a, 1.22, b, 0.083, 1.65, gold);
      part('pot', a, 2, b, 0.56, 0.48, 0.56, night ? 0xffaf32 : cream);
      bulb(a, 1.79, b, 0.29, 0.21, 0.29, 0xffcf57);
    }
  }
}
function build(h, p, v) {
  for (const item of items) {
    scene.remove(item);
    item.dispose();
  }
  items = [];
  batches = {};
  seed = h.seed;
  if (inside()) {
    dollhouse(p, v);
    if (view === 4) loft(v);
  } else {
    grounds(h, p);
    facade(h, p);
    outdoors(p);
    curb(v);
  }
  for (const [kind, list] of Object.entries(batches)) {
    const light = kind === 'lit' || kind === 'shade';
    const mesh = new T.InstancedMesh(
      shape[kind] ?? shape.cube,
      kind === 'shade' ? shade : light ? glow : solid,
      list.length,
    );
    mesh.castShadow = !light;
    mesh.receiveShadow = !light;
    list.forEach(([mat, c], i) => {
      mesh.setMatrixAt(i, mat);
      if (!light) mesh.setColorAt(i, tint.set(c));
    });
    mesh.userData.jobs = list.map((v) => v[2]);
    items.push(mesh);
    scene.add(mesh);
  }
  batches = null;
  renderer.shadowMap.needsUpdate = true;
}
function render() {
  if (!canvas?.isConnected || !canvas.clientHeight) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (view === 4) {
    renderWalk(w, h);
    return;
  }
  const extent =
    (Math.max(inside() ? 12.35 : garden() ? 15.3 : 14.78, ((inside() ? 13.4 : 21) * h) / w) / zoom) *
    (extended && !inside() ? 1.21 : 1);
  camera.top = extent / 2;
  camera.bottom = -camera.top;
  camera.right = (camera.top * w) / h;
  camera.left = -camera.right;
  const y = inside() ? 0.61 : garden() ? 1.75 : 2.04,
    z = garden() ? -1.95 : 0;
  const focus = extended && !inside() ? 2.28 : 0;
  camera.position.set(
    focus + Math.sin(angle) * 30 * Math.cos(slope),
    y + 30 * Math.sin(slope),
    z + Math.cos(angle) * 30 * Math.cos(slope),
  );
  camera.lookAt(focus, y, z);
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
function resize() {
  if (!canvas?.isConnected) return;
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  render();
}
function reset() {
  angle = inside() ? 0.17 : garden() ? pi + 0.14 : 0.42;
  slope = inside() ? 0.94 : garden() ? 0.69 : 0.425;
  zoom = 1;
}
function setup() {
  canvas = document.createElement('canvas');
  canvas.setAttribute('aria-label', 'Drag to rotate. Tap a feature to work on it.');
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!gl) throw Error('No WebGL 2');
  renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  scene = new T.Scene();
  items = [];
  camera = new T.OrthographicCamera(-10, 10, 10, -10, 0.2, 72);
  sun = new T.DirectionalLight(0xffefd6, 2.13);
  sun.position.set(-8, 17, 9);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 38 });
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias = 0.032;
  sun.shadow.bias = -0.00023;
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0xffccae, 1.93));
  const watch = new ResizeObserver(resize);
  watch.observe(canvas);
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = {
      x: e.clientX,
      y: e.clientY,
      angle: view === 4 ? player.yaw : angle,
      slope: view === 4 ? player.tilt : slope,
      moved: false,
    };
  };
  canvas.onpointermove = (e) => {
    if (!drag || !e.isPrimary) return;
    let dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    if (view === 4) {
      player.yaw = drag.angle - dx * 0.006;
      player.tilt = Math.max(-1.19, Math.min(1.12, drag.slope + dy * 0.006));
      render();
      return;
    }
    angle = drag.angle - dx * 0.011;
    slope = Math.max(0.12, Math.min(1.53, drag.slope + dy * 0.008));
    render();
  };
  canvas.onpointercancel = () => (drag = null);
  canvas.onpointerup = (e) => {
    if (!drag || !e.isPrimary) return;
    const tap = !drag.moved;
    drag = null;
    if (!tap) return;
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(
      { x: ((e.clientX - b.left) / b.width) * 2 - 1, y: 1 - ((e.clientY - b.top) / b.height) * 2 },
      view === 4 ? eye : camera,
    );
    const hit = ray.intersectObjects(
        items.filter((m) => m.material !== shade),
        false,
      )[0],
      id = hit?.object.userData.jobs[hit.instanceId];
    if (id != null) callback(id);
  };
  canvas.onwheel = (e) => {
    e.preventDefault();
    if (view === 4) return;
    control(e.deltaY > 0 ? 'minus' : 'plus');
  };
  canvas.addEventListener('webglcontextlost', () => {
    canvas.hidden = true;
    canvas.parentElement?.classList.remove('rendered');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    canvas.hidden = false;
    cache = null;
    if (last) display(...last);
  });
}
let last;
export function control(name) {
  if (view === 4) return;
  if (name === 'night') {
    night = !night;
    display(...last);
    return;
  }
  if (name === 'resetCam') reset();
  else if (name === 'orbit') angle += pi / 2;
  else zoom = Math.max(0.7, Math.min(2.1, zoom + (name === 'plus' ? 0.16 : -0.16)));
  render();
}
export function display(root, s, tab, before, select) {
  if (!root?.isConnected) return;
  if (!renderer) setup();
  last = [root, s, tab, before, select];
  const h = listing(s),
    p = before ? { jobs: Array(16).fill(0), studio: newStudio() } : s.project;
  const v = before
    ? { layout: 0, items: [], clean: 0, clues: 0, secret: 0, style: 0, annex: 0 }
    : s.city.live;
  extended = !!v.annex;
  layout = v.layout;
  const next = tab === 2 ? 0 : tab;
  if (view !== next || h.seed !== cache?.seed) {
    view = next;
    reset();
  }
  callback = select;
  root.append(canvas);
  root.classList.add('rendered');
  root.closest('#workshop,dialog').classList.toggle('night', night);
  const toggle = root.querySelector('[data-do=night]');
  if (toggle) toggle.textContent = night ? '☀' : '☾';
  const key = JSON.stringify([h.seed, p.jobs, p.paint, p.door, p.studio, v, night, view]);
  if (key !== cache?.key) {
    sun.color.set(night ? 0xa4baff : 0xffefd6);
    sun.intensity = night ? 1.46 : 2.13;
    scene.children[1].color.set(night ? 0x91adff : 0xfffaff);
    scene.children[1].groundColor.set(night ? 0xb9a0cc : 0xffccae);
    scene.children[1].intensity = night ? 1.22 : 1.93;
    build(h, p, v);
    cache = { seed: h.seed, key };
  }
  resize();
}
let extended = false,
  layout = 0;
function curb(v) {
  if (v.clean & 1) {
    job = 0;
    for (let t = 0; t < 6; t++)
      for (let sign of [-1, 1])
        box(sign * 0.47, 0.117, 4.66 + t * 0.49, 0.92, 0.056, 0.46, t % 2 ? 0xffe9bd : 0xfff2d0);
  }
  if (v.style) {
    job = 3;
    for (let a of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        if (v.style === 1) ball(a * (1.41 + i * 0.28), 2.84, 4.48, 0.32, 0.29, 0.15, cream);
        else box(a * (1.47 + i * 0.27), 2.1, 4.24, 0.06, 1.64, 0.11, slate);
      }
      if (v.style === 1) planter(a * 1.6, 0.7, 4.06, 0.98);
    }
    if (v.style === 2) box(0, 3.2, 4.06, 8.6, 0.24, 1.25, slate);
  }
  if (!v.annex) return;
  job = 12;
  soft(10.43, -0.69, 0, 5.1, 1.04, 15.46, 0xb87544);
  soft(10.43, -0.15, 0, 5.25, 0.32, 15.57, 0x86bf3e);
  for (let i = 0; i < 7; i++) shrub(12.48, -6 + i * 2, 0.67, true);
  for (let k = 0; k < 4; k++) soft(10, 0.04, 3.2 + k, 1.95, 0.1, 0.87, cream);
  if (v.annex === 1) {
    for (let i = 0; i < 3; i++)
      for (let z = -5; z < 3; z++) box(8.71 + i * 1.3, 0.17, z, 1.15, 0.27, 0.96, oak);
    for (let i = 0; i < 3; i++) for (let z = -5; z < 3; z++) shrub(8.71 + i * 1.3, z, 0.65, i + 1, 0.31);
    tree(10.52, 5.18, 1.15, 0);
  } else {
    box(10.16, 1.63, -0.6, 3.73, 3.22, 6.76, 0xf3bc79);
    for (let sign of [-1, 1]) {
      box(10.16 + sign, 3.96, -0.6, 2.72, 0.23, 7.44, 0x537485, 0, 0, -sign * 0.69);
      for (let i = -3; i <= 3; i++) {
        const w = 1.65 - Math.abs(i) * 0.42;
        box(10.16 + i * 0.5, 3.05 + w / 2, -0.6, 0.5, w, 6.7, 0xf3bc79);
      }
      for (let k = 0; k < 3; k++) {
        box(10.16 + sign * 1.88, 1.82, 1.45 - k * 2, 0.18, 1.73, 1.38, cream);
        bulb(10.16 + sign * 1.99, 1.82, 1.45 - k * 2, 0.08, 1.56, 1.21, 0x59a1b8);
      }
      planter(10.16 + sign * 1.13, 0.1, 3.14, 1.45);
    }
    box(10.16, 1.38, 2.86, 1.63, 2.76, 0.22, cream);
    box(10.16, 1.3, 3, 1.42, 2.61, 0.17, 0x44737a);
    ball(10.62, 1.36, 3.11, 0.18, 0.18, 0.18, gold);
  }
}
function partitions(x, z, k, h, c, wood, v) {
  const first = k < 2,
    walk = view === 4;
  const span = (x, z, w, d, high = h) => {
    box(x, high / 2, z, w, high, d, c);
    box(x, high, z, w + 0.04, 0.12, d + 0.03, wood);
    box(x, 0.2, z, w + 0.03, 0.17, d + 0.07, cream);
  };
  const outer = Math.sign(x);
  if (first) span(x, z - 2.19, 5.14, 0.18);
  if (!first && !(v.layout & (1 << k))) {
    const left = x < 0 ? 1 : -1;
    span(x - left * 0.96, 0, 3.14, 0.18);
    span(x + left * 2.3, 0, 0.44, 0.18);
    if (walk) box(x + 1.33 * left, 3.02, 0, 1.48, 1, 0.18, c);
  }
  if (!first && walk) {
    span(x, 4.44, 5.12, 0.15);
    box(x, 1.98, 4.28, 2.32, 1.75, 0.14, cream);
    bulb(x, 1.99, 4.17, 2.1, 1.51, 0.08, 0x93d0e6);
    box(x, 1.99, 4.12, 0.1, 1.5, 0.06, wood);
  }
  if (walk && k === 3 && v.secret) {
    span(5.09, 0.72, 0.17, 1.55, h);
    span(5.09, 3.8, 0.17, 1.41, h);
    box(5.09, 3, 2.28, 0.19, 1, 1.58, wood);
  } else span(x + 2.54 * outer, z, 0.17, 4.42, walk ? h : 1.22);
  if (x < 0 && !(v.layout & (first ? 1 : 2))) {
    const sign = Math.sign(z);
    span(0, sign * 2.95, 0.15, 2.99, walk ? h : 1.22);
    span(0, sign * 0.11, 0.15, 0.22, walk ? h : 1.22);
    if (walk) box(0, 3, sign * 0.82, 0.16, 1.06, 1.3, c);
  }
  if (walk) {
    cyl(x, 3.35, z, 0.05, 0.37, slate);
    part('pot', x, 3.14, z, 0.62, 0.32, 0.62, 0xffbf65);
    bulb(x, 2.99, z, 0.35, 0.18, 0.35, cream);
    if (k === 3 && v.secret) return;
    box(x + outer * 2.405, 2.12, z, 0.14, 1.46, 1.49, oak);
    box(x + outer * 2.326, 2.12, z, 0.055, 1.26, 1.31, cream);
    ball(x + outer * 2.29, 2.12, z, 0.06, 0.89, 0.89, 0x4eadaa);
  }
}
function fitting(x, z, { cell, type, rotation }) {
  job = 60 + cell;
  const a = (rotation * pi) / 2,
    s = Math.sin(a),
    c = Math.cos(a);
  const px = x + ((cell % 4) - 1.5) * 1.17,
    pz = z + (Math.floor((cell % 12) / 4) - 1) * 1.39;
  const partAt = (kind, u, y, v, w, h, d, color) =>
    part(kind, px + c * u + s * v, y + 0.12, pz - s * u + c * v, w, h, d, color, 0, a);
  const b = (...args) => partAt('soft', ...args),
    r = (...args) => partAt('cube', ...args);
  contact(px, 0.137, pz, 1.52, 1.44);
  if (type === 0 || type === 2) {
    const color = type === 0 ? 0x3e9986 : 0xb83533;
    b(0, 0.35, 0, 1.08, 0.49, 0.91, color);
    b(0, 0.74, -0.36, 1.08, 0.86, 0.26, color);
    for (let i of [-1, 1]) {
      b(i * 0.47, 0.65, 0, 0.18, 0.5, 0.95, color);
      b(i * 0.19, 0.64, 0.07, 0.37, 0.17, 0.69, 0xffd89c);
    }
  } else if (type === 1) {
    r(0, 0.82, 0, 1.07, 0.14, 1.04, oak);
    for (let i of [-1, 1]) for (let j of [-1, 1]) r(i * 0.39, 0.42, j * 0.38, 0.11, 0.82, 0.11, oak);
    planter(px, 1, pz, 0.44);
  } else if (type === 3) {
    b(0, 0.42, 0, 1.03, 0.55, 1.27, 0xb47a40);
    b(0, 0.76, 0, 0.98, 0.24, 1.22, 0xba776c);
    b(0, 0.94, -0.33, 0.79, 0.16, 0.39, cream);
    for (let i of [-1, 1]) for (let j of [-1, 1]) r(0.46 * i, 1.17, 0.55 * j, 0.064, 2.35, 0.064, oak);
    b(0, 2.29, 0, 1.16, 0.17, 1.31, 0xce8349);
  } else if (type === 4) {
    cyl(px, 0.17, pz, 0.52, 0.1, slate);
    cyl(px, 1, pz, 0.074, 1.72, gold);
    part('pot', px, 1.82, pz, 0.71, 0.51, 0.71, 0xffce63);
  } else if (type === 5) {
    r(0, 1.07, 0, 1.07, 2.14, 0.57, oak);
    for (let i = 0; i < 4; i++)
      for (let k = 0; k < 5; k++)
        r(
          (k - 2) * 0.18,
          0.33 + 0.48 * i,
          0.3,
          0.15,
          0.3 + 0.12 * rand(),
          0.22,
          pick([0x47799f, 0xad4236, 0xffcf55, 0xf7e4c8]),
        );
  } else if (type === 6) planter(px, 0.12, pz, 1.65);
  else if (type === 7) {
    r(0, 0.04, 0, 1.17, 0.06, 1.17, 0x146284);
    r(0, 0.08, 0, 0.94, 0.03, 0.94, cream);
    r(0, 0.1, 0, 0.85, 0.02, 0.85, 0x239ab2);
  } else if (type === 14) {
    cyl(px, 0.48, pz, 0.69, 0.72, cream);
    ball(px, 1.32, pz, 0.58, 1.12, 0.61, gold);
    ball(px, 2, pz, 0.38, 0.41, 0.38, gold);
  } else if (type === 15) {
    b(0, 0.71, -0.15, 1.15, 1.4, 0.68, 0x502923);
    r(0, 0.86, 0.31, 1.08, 0.12, 0.32, cream);
    for (let i = -4; i <= 4; i++) r(i * 0.12, 0.96, 0.29, 0.06, 0.07, 0.18, slate);
    b(0, 0.39, 0.65, 0.8, 0.29, 0.3, oak);
  } else {
    const h = [2.08, 1.1, 0.67, 1.11, 1.44, 1.25][type - 8];
    b(0, h / 2, 0, 1.04, h, 0.79, [0xc7d9d5, slate, oak, 0x77aec3, slate, 0x296f83][type - 8]);
    if (type === 8) {
      r(0, 1.46, 0.4, 1, 0.073, 0.08, slate);
      r(0.35, 1, 0.45, 0.079, 0.49, 0.1, slate);
    } else if (type === 11) partAt('ball', 0, 0.47, 0.41, 0.74, 0.74, 0.11, slate);
    else {
      r(0, h * 0.5, 0.41, 0.89, h * 0.57, 0.09, type === 13 ? 0x4ad1eb : 0x252b36);
      if (type === 13)
        for (let k = 0; k < 5; k++)
          partAt('ball', rand() * 0.65 - 0.32, 0.47 + rand() * 0.31, 0.47, 0.2, 0.1, 0.08, gold);
      else for (let k = -1; k <= 1; k++) b(0.25 * k, h * 0.87, 0.41, 0.12, 0.09, 0.08, gold);
    }
  }
}
function loft(v) {
  job = null;
  box(0, 3.71, 0, 10.43, 0.13, 9.22, 0xf8ebd2);
  if (!v.secret) return;
  // Concealed reading room outside the east wall. A bookcase passage leads in.
  box(7.2, 0.01, 2.28, 4.54, 0.2, 4.4, oak);
  for (const z of [0.1, 4.46]) box(7.19, 1.81, z, 4.46, 3.62, 0.18, 0xa9624f);
  box(9.39, 1.81, 2.3, 0.14, 3.62, 4.5, 0x2c676f);
  box(7.25, 3.7, 2.28, 4.7, 0.16, 4.55, cream);
  fitting(7.3, 2.34, { cell: 1, type: 5, rotation: 0 });
  fitting(8.44, 2.39, { cell: 9, type: 15, rotation: 2 });
  planter(8.64, 0.14, 0.81, 1.71);
  cyl(7.52, 0.46, 2.21, 1.06, 0.73, slate);
  ball(7.52, 1.32, 2.21, 0.61, 0.73, 0.61, gold);
}
const eye = new T.PerspectiveCamera(73, 1, 0.042, 42);
let player = { x: -1.26, z: 1.16, yaw: 0, tilt: 0.1 },
  lastRoom = -1;
export const roomAt = () => (player.x > 5.08 ? 4 : Number(player.x >= 0) + 2 * Number(player.z >= 0));
function renderWalk(w, h) {
  eye.aspect = w / h;
  eye.updateProjectionMatrix();
  eye.position.set(player.x, 1.86, player.z);
  eye.rotation.set(-player.tilt, player.yaw, 0, 'YXZ');
  renderer.render(scene, eye);
  const k = roomAt();
  if (k !== lastRoom) {
    lastRoom = k;
    callback(100 + k);
  }
}
function passable(x, z) {
  const secret = last?.[1].city.live.secret;
  if (x > 4.8 && x < 5.34) return !!secret && z > 1.62 && z < 2.94;
  if (x > 5.3) return x < 9.14 && z > 0.35 && z < 4.19;
  if (z < -4.14 || z > 4.14 || x < -4.82) return false;
  if (Math.abs(x) < 0.23 && !(layout & (z < 0 ? 1 : 2)) && (Math.abs(z) < 0.36 || Math.abs(z) > 1.31))
    return false;
  if (Math.abs(z) < 0.23 && !(layout & (x < 0 ? 4 : 8)) && (Math.abs(x) < 0.79 || Math.abs(x) > 1.96))
    return false;
  return true;
}
export function walkTo(room) {
  const east = room === 4;
  player = {
    x: east ? 5.62 : room % 2 ? 1.32 : -1.32,
    z: east ? 2.26 : room < 2 ? -0.46 : 3.83,
    yaw: east ? -pi / 2 : room % 2 ? -0.36 : 0.36,
    tilt: 0.24,
  };
  lastRoom = -1;
  if (view === 4) render();
}
export function stepWalk(dx, dz, turn = 0) {
  if (view !== 4) return;
  player.yaw += turn;
  const x = player.x + dx * Math.cos(player.yaw) - dz * Math.sin(player.yaw);
  const z = player.z - dx * Math.sin(player.yaw) - dz * Math.cos(player.yaw);
  if (passable(x, player.z)) player.x = x;
  if (passable(player.x, z)) player.z = z;
  render();
}
