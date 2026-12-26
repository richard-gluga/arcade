import { clamp, emptyLand, tile, length } from './design.js';
// The height field and surface IDs are the same as hand-painted terrain.
// Each feature stays editable with the regular land brushes after placement.
export const forms = [
  ['River', 'Draw bends', 3, 1.1, '#66bfc7'],
  ['Mountain', 'Tap a summit', 6, 5.8, '#839b92'],
  ['Lake', 'Tap a centre', 5, 1.4, '#60b0c8'],
  ['Ridge', 'Draw a range', 5, 5, '#698b8c'],
  ['Hill', 'Tap a hilltop', 5, 2, '#97bb58'],
  ['Canyon', 'Draw a ravine', 4, 2.8, '#e8aa75'],
  ['Island', 'Tap a centre', 6, 2.2, '#44aca6'],
  ['Terrace', 'Tap a plateau', 5, 1.8, '#bcbe71'],
];
export const linear = (k) => k === 0 || k === 3 || k === 5;
// A smooth curve passing through all of the player's control points.
export function route(path) {
  if (path.length < 3) return path;
  const points = [path[0]];
  for (let j = 1; j < path.length; j++) {
    const a = path[j - 2] || path[0],
      b = path[j - 1],
      c = path[j],
      d = path[j + 1] || c;
    const n = Math.ceil(length(b, c) * 2) + 1;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const at = (k) =>
        clamp(
          b[k] +
            0.5 *
              t *
              (c[k] -
                a[k] +
                t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k]))),
          -20,
          20,
        );
      points.push({ x: at('x'), z: at('z') });
    }
  }
  return points;
}
const smooth = (t) => t * t * (3 - 2 * t);
export function shapeLand(land, k, controls, span, height) {
  if (!controls.length) return land;
  const line = route(controls),
    radius = k === 0 ? span / 2 : span;
  const cells = (land || emptyLand()).match(/.../g);
  const dist = new Float32Array(1681).fill(Infinity);
  // Visit only cells under each short segment, independent of pointer event rate.
  const pad = radius + 2;
  for (let i = 0; i < line.length; i++) {
    const a = line[i - 1] || line[i],
      b = line[i],
      dx = b.x - a.x,
      dz = b.z - a.z;
    const len = dx * dx + dz * dz;
    for (
      let z = Math.max(-20, Math.floor(Math.min(a.z, b.z) - pad));
      z <= Math.min(20, Math.ceil(Math.max(a.z, b.z) + pad));
      z++
    )
      for (
        let x = Math.max(-20, Math.floor(Math.min(a.x, b.x) - pad));
        x <= Math.min(20, Math.ceil(Math.max(a.x, b.x) + pad));
        x++
      ) {
        const t = len ? clamp(((x - a.x) * dx + (z - a.z) * dz) / len, 0, 1) : 0;
        const m = (z + 20) * 41 + x + 20;
        dist[m] = Math.min(dist[m], Math.hypot(x - a.x - t * dx, z - a.z - t * dz));
      }
  }
  for (let j = 0; j < cells.length; j++) {
    if (dist[j] > pad) continue;
    const x = (j % 41) - 20,
      z = Math.floor(j / 41) - 20;
    const rough =
      0.5 * Math.sin(x * 1.57 + z * 0.71) + 0.32 * Math.cos(z * 2.5 - x * 0.84) + 0.18 * Math.sin(z * 8 + x);
    const roll = Math.sin(0.94 * x - 0.42 * z) + Math.cos(0.54 * x + 0.87 * z);
    const u = dist[j] / (radius * (1 + (k === 0 ? 0.025 : 0.07) * roll)),
      t = clamp(u, 0, 1);
    const old = tile(land, x + 20, z + 20);
    let h = ((old >> 4) - 128) / 20,
      surface = old & 15;
    if (k === 0 || k === 2 || k === 6) {
      if (u < 1) {
        h = -0.22 - height * (1 - t * t) * (0.9 + rough * 0.09);
        surface = 4;
        if (k === 6 && u < 0.66) {
          h = 0.13 + height * (1 - smooth(t / 0.66));
          surface = u > 0.48 ? 3 : 0;
        }
      } else if (surface !== 4 && (u - 1) * radius < 1.3) {
        h = Math.min(Math.max(h, 0), 0.13 + 0.07 * rough);
        surface = rough > 0.28 ? 6 : k === 6 ? 3 : 1;
      } else continue;
    } else {
      if (u >= 1) continue;
      const shoulder = 1 - smooth(t);
      if (k === 1 || k === 3) {
        const angle = Math.atan2(z - controls[0].z, x - controls[0].x);
        const crag = k === 3 ? 0.13 * roll : 0.22 * Math.cos(5 * angle + 2 * t) * Math.sin(t * Math.PI);
        const peak = height * Math.pow(1 - t, 1.14) * (1 + 0.19 * rough + crag);
        h = Math.max(h, peak);
        surface = h > 1.45 ? 5 : h > 0.85 ? 6 : 8;
      } else if (k === 4) {
        h = Math.max(h, height * shoulder);
        surface = 8;
      } else if (k === 5) {
        h = Math.min(h, -height * (1 - smooth(clamp((u - 0.38) * 1.65, 0, 1))) + 0.12 * rough);
        surface = u < 0.39 ? 6 : u < 0.84 ? 2 : 1;
      } else {
        h = Math.max(h, (height * Math.ceil(shoulder * 3)) / 3);
        surface = u < 0.48 ? 8 : 6;
      }
    }
    cells[j] = ((clamp(Math.round(20 * h), -60, 120) + 128) * 16 + surface).toString(16).padStart(3, '0');
  }
  return cells.join('');
}

// Hand-drawn miniatures keep the landscape palette readable at phone size.
const art = [
  '<path fill="#95b95a" d="M0 8H100V42H0z"/><path fill="#3ba7be" d="M29 5Q78 13 48 18T80 42H29Q-3 29 34 21T29 5"/>',
  '<path fill="#7e8e98" d="M0 42 47 2 95 42"/><path fill="#566c79" d="M47 2 43 32 95 42"/><path fill="white" d="M47 2 25 21 39 17 45 22 51 14 67 20Z"/>',
  '<path fill="#52916a" d="M0 33 13 5 27 32 52 5 77 35 91 6 100 36Z"/><ellipse cx="50" cy="30" rx="41" ry="10" fill="#50b8cf"/><path stroke="white" d="M29 30h13m14 4h12"/>',
  '<path fill="#6a8679" d="M0 33 24 6 45 27 60 4 100 37V42H0"/><path fill="#49646c" d="M0 42 37 11 57 31 78 6 100 33V42"/>',
  '<ellipse fill="#92b94e" cx="72" cy="37" rx="52" ry="28"/><ellipse fill="#61924d" cx="22" cy="43" rx="55" ry="24"/>',
  '<path fill="#be6a43" d="M0 8H35L43 42H0M100 4H70L61 42H100"/><path fill="#823e2f" d="M0 20H27L33 42H0M100 21H80L73 42H100"/>',
  '<ellipse cx="50" cy="28" rx="34" ry="11" fill="#ffda99"/><path fill="#539652" d="M21 29Q50 -14 79 29Z"/>',
  '<path fill="#9a7844" d="M0 42V29H18V20H30V10H73V20H85V29H100V42"/><path stroke="#83ad4b" stroke-width="6" d="M0 29H100M18 19H85M30 9H73"/>',
];
export function palette() {
  return (
    '<div class="landforms">' +
    forms
      .map(
        ([name, tip, w, h, c], i) =>
          '<button data-action="landform:' +
          i +
          '" title="' +
          tip +
          '"><svg viewBox="0 0 100 42" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#bfdfda" d="M0 0H100V42H0z"/><circle fill="#fff4c5" cx="79" cy="9" r="7"/><path fill="' +
          c +
          '" d="M0 22H100V42H0z"/>' +
          art[i] +
          '</svg>' +
          name +
          '</button>',
      )
      .join('') +
    '</div>'
  );
}
