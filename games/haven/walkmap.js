import { items, floor, wall, ground, roof, roofPlant } from './catalogue.js';
import { locateY, elevation, tile, baseY, footprint, insideLoop } from './design.js';
import { dimensions, fence } from './snapping.js';

const N = 161,
  area = N * N,
  size = area * 4;
const round = Math.round,
  abs = Math.abs,
  step = 0.25;
const idx = (x, z, f) => (f + 1) * area + z * N + x;
const grid = (x) => round(x * 4) + 80;
const pos = (i) => i * step - 20;
export const rad = Math.PI / 180;
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
// Convert a furnishing's local metres into the same world space as the renderer.
export function local(p, x = 0, z = 0) {
  const r = p.r * rad,
    c = Math.cos(r),
    s = Math.sin(r),
    u = x * p.w * (p.v & 2 ? -1 : 1),
    v = z * p.d;
  return { x: (p.x + c * u + s * v) / 100, z: (p.z - s * u + c * v) / 100, f: p.f };
}
const directions = [1, -1, N, -N, N + 1, N - 1, 1 - N, -1 - N];
const opening = (i) => i === 7 || (i >= 16 && i <= 23) || [221, 226, 263].includes(i);
export function walkmap(plot) {
  const walk = new Uint8Array(size),
    solid = new Uint8Array(size),
    heights = new Float32Array(size),
    indoor = new Uint8Array(size),
    links = new Map(),
    stairs = [],
    doors = [],
    starts = [];
  for (let z = 1; z < N - 1; z++)
    for (let x = 1; x < N - 1; x++) {
      const v = idx(x, z, 0);
      heights[v] = elevation(plot.land, pos(x), pos(z));
      walk[v] = !plot.land || (tile(plot.land, round(x / 4), round(z / 4)) & 15) !== 4;
    }
  function rect(p, w, d, fn, ox = 0, oz = 0, pad = 0) {
    const mid = local(p, ox, oz),
      angle = p.r * rad,
      c = Math.cos(angle),
      s = Math.sin(angle);
    w = (w * p.w) / 100 + pad;
    d = (d * p.d) / 100 + pad;
    const rx = Math.ceil((abs(w * c) + abs(d * s)) * 4) + 1,
      rz = Math.ceil((abs(w * s) + abs(d * c)) * 4) + 1;
    for (let z = Math.max(1, grid(mid.z) - rz); z <= Math.min(N - 2, grid(mid.z) + rz); z++)
      for (let x = Math.max(1, grid(mid.x) - rx); x <= Math.min(N - 2, grid(mid.x) + rx); x++) {
        const dx = pos(x) - mid.x,
          dz = pos(z) - mid.z;
        const u = dx * c - dz * s,
          v = dx * s + dz * c;
        if (abs(u) <= w + 0.00001 && abs(v) <= d + 0.00001) fn(idx(x, z, p.f), u, v);
      }
  }
  for (const p of plot.items) {
    const { i } = p,
      suite = items[i].suite;
    if (!floor(i) && !ground(i) && !suite && ![46, 234, 280, 281, 283].includes(i)) continue;
    const height =
      locateY(plot, p) + ((suite ? 0.1 : i === 46 ? 0.105 : floor(i) ? 0.08 : 0.045) * p.h) / 100;
    const open = (j, u, v) => {
      const h = i === 234 ? height + Math.max(0.04, 0.55 - 0.127 * v * v) : height;
      if (!walk[j] || heights[j] < h) heights[j] = h;
      walk[j] = 1;
      if (floor(i) || (suite && i !== 2323)) indoor[j] = 1;
    };
    if (p.plan) {
      const points = footprint(p);
      for (let z = 1; z < N - 1; z++)
        for (let x = 1; x < N - 1; x++)
          if (insideLoop({ x: pos(x), z: pos(z) }, points)) open(idx(x, z, p.f));
    } else if (suite) rect(p, suite[0] / 2, suite[1] / 2, open);
    else if (i === 46) rect(p, 0.87, 0.59, open);
    else if (i === 234) rect(p, 0.63, 2.18, open);
    else rect(p, 1, 1, open);
  }
  const block = (j) => {
    walk[j] = 0;
  };
  const barrier = (j) => {
    block(j);
    solid[j] = 1;
  };
  for (const [id, p] of plot.items.entries()) {
    const { i } = p,
      { type, suite, category } = items[i];
    if (roofPlant(p) || floor(i) || roof(i) || ground(i) || [42, 43, 46, 234, 280, 281, 283].includes(i))
      continue;
    if (opening(i)) {
      const gap = (([18, 19, 20, 7, 23, 221, 226, 263].includes(i) ? 0.79 : 0.595) * p.w) / 100;
      rect(
        p,
        1,
        0.11,
        (j, u) => {
          if (abs(u) > gap - 0.155) barrier(j);
        },
        0,
        0,
        0.16,
      );
      starts.push(local(p, 0, 0.76));
      if (i >= 16 && i <= 22) doors.push({ id, p });
      continue;
    }
    if (wall(i) || fence(i)) {
      rect(p, 1, 0.11, barrier, 0, 0, 0.17);
      continue;
    }
    if ([45, 257, 258].includes(i)) {
      rect(p, i === 45 ? 0.55 : i === 257 ? 1 : 1.26, i === 257 ? 1 : 1.9, block);
      continue;
    }
    if (suite) {
      const [w, d] = suite;
      const stop = (x, z, width, depth) => rect(p, width / 2, depth / 2, barrier, x, z, 0.135);
      if ([2323, 2331].includes(i)) {
        for (const a of [-1, 1]) stop(0, a * (d / 2 - 0.09), w, 0.08);
        if (i === 2323) stop(0, 0, 10.6, 0.08);
        continue;
      }
      if ([2330, 2334, 2352].includes(i)) continue;
      if ([2361, 2320, 2360].includes(i)) {
        rect(p, w / 2, d / 2, barrier);
        continue;
      }
      stop(0, 0.1 - d / 2, w, 0.2);
      for (const s of [-1, 1]) stop(s * (w / 2 - 0.1), 0, 0.2, d);
      if (i === 2322) {
        stop(-2.43, -1.2, 2.1, 2.1);
        stop(-0.33, -1.57, 0.81, 1.37);
        stop(1.5, -1.57, 2.16, 2.23);
        stop(3.15, -1.58, 0.87, 0.87);
        stop(-1.71, 1.4, 2.39, 2.52);
      } else if (i === 2324) {
        stop(0, -1.75, 2.75, 0.86);
        for (const s of [-1, 1]) stop(3.19 * s, 1.12, 1, 2.8);
      } else if (i === 2326) {
        for (const x of [-1.872, -0.624, 0.624, 1.872]) stop(x, 0.94, 1.04, 4.04);
      } else if (i === 2321) stop(0, -0.55, 2, 12);
      else if (i === 2327) {
        stop(0, -1.31, 6.1, 2.65);
        stop(0, 1.73, 2.24, 1);
      } else if ([2325, 2335].includes(i)) {
        if (i === 2325) stop(0, 0, 12.2, 4.8);
        if (!(p.v & 1)) stop(0, 3.35, 14, 0.26);
      } else if (i === 2329) stop(0, 0.72, 2.9, 1.65);
      else if (i === 2328) stop(0, 0.67, 3.37, 0.92);
      else if (i === 2332) for (const s of [-1, 1]) stop(s * 1.28, 0.373, 1, 2.22);
      else if (i === 2333) stop(-1.12, 0.58, 2.17, 2.46);
      continue;
    }
    if ([228, 229, 232, 233, 235, 273, 275].includes(i)) {
      const [w, d] = {
        228: [2.34, 1.79],
        229: [2.11, 3.1],
        232: [1.1, 0.96],
        233: [1, 1],
        235: [1.34, 1.03],
        273: [2.5, 1.5],
        275: [2.34, 1.79],
      }[i];
      rect(
        p,
        w,
        d,
        (j, u, v) => {
          if ([229, 233, 273].includes(i) || ((u * 100) / p.w / w) ** 2 + ((v * 100) / p.d / d) ** 2 < 1.16)
            block(j);
        },
        0,
        0,
        0.11,
      );
      continue;
    }
    if (i >= 160 && i <= 171) {
      rect(p, 0.24, 0.24, barrier, 0, 0, 0.15);
      continue;
    }
    if (
      (i >= 120 && i < 136) ||
      [17, 27, 29, 31, 32, 33, 39].includes(type) ||
      [93, 94, 115, 116, 117, 119, 154, 192, 193, 194, 199, 247, 248, 254, 259, 278, 2354].includes(i)
    )
      continue;
    if (
      !(
        category === 'Furnish' ||
        category === 'Luxury' ||
        i === 41 ||
        i === 159 ||
        i === 144 ||
        i === 146 ||
        (i >= 148 && i < 159) ||
        (i >= 172 && i < 180) ||
        [
          196, 197, 205, 230, 231, 236, 238, 244, 245, 246, 249, 250, 251, 252, 253, 255, 264, 276, 277, 279,
        ].includes(i)
      )
    )
      continue;
    if (p.y >= 190 && p.f !== 0) continue;
    const { w, d } = dimensions(i);
    rect(
      p,
      w,
      d,
      (j) => {
        const dy = locateY(plot, p) - heights[j];
        if (dy < 1.56 && dy > -1.6) block(j);
      },
      0,
      0,
      0.103,
    );
  }
  const get = (j) => ({
    x: pos(j % N),
    z: pos(Math.floor(j / N) % N),
    f: Math.floor(j / area) - 1,
    y: heights[j],
  });
  const toCell = (q) => idx(grid(q.x), grid(q.z), q.f);
  const prev = new Int32Array(size),
    steps = new Int32Array(size),
    queue = new Int32Array(size);
  function nearby(point, radius = 0.7, reached = false, accept) {
    let best = -1,
      dist = radius + 0.001;
    const w = Math.ceil(radius * 4);
    for (let z = Math.max(1, grid(point.z) - w); z <= Math.min(N - 2, grid(point.z) + w); z++)
      for (let x = Math.max(1, grid(point.x) - w); x <= Math.min(N - 2, grid(point.x) + w); x++) {
        const i = idx(x, z, point.f);
        if (!walk[i] || (reached && !prev[i])) continue;
        const d = Math.hypot(pos(x) - point.x, pos(z) - point.z);
        if (d < dist && (!accept || accept(get(i)))) {
          best = i;
          dist = d;
        }
      }
    return best;
  }
  function clear(a, b) {
    if (a.f !== b.f) return false;
    const count = Math.ceil(distance(a, b) * 6);
    for (let j = 1; j < count; j++)
      if (solid[toCell({ x: a.x + ((b.x - a.x) * j) / count, z: a.z + ((b.z - a.z) * j) / count, f: a.f })])
        return false;
    return true;
  }
  function link(a, b, waypoints) {
    if (a < 0 || b < 0) return;
    const connect = (u, v, path) => {
      if (!links.has(u)) links.set(u, new Map());
      links.get(u).set(v, path);
    };
    connect(a, b, waypoints);
    connect(b, a, [...waypoints].reverse());
  }
  for (const [id, p] of plot.items.entries()) {
    const { i, f } = p;
    if (i === 2320) {
      for (const q of plot.items)
        if (q.i === 2320 && q.x === p.x && q.z === p.z && q.f > f)
          link(
            nearby(local(p, 0, 1.39)),
            nearby(local(q, 0, 1.39)),
            [p, q].map((c) => ({ ...local(c), y: locateY(plot, c) + 0.1, lift: true })),
          );
    } else if ([45, 257, 258].includes(i) && f < 2) {
      const spiral = i === 257,
        count = i === 45 ? 15 : 18;
      const path = Array.from({ length: count }, (_, j) => {
        const pt = spiral
          ? local(p, 0.59 * Math.cos((-j * Math.PI) / 10), -0.59 * Math.sin((-j * Math.PI) / 10))
          : local(p, 0, i === 45 ? (6.5 - j) * 0.266 : 2.21 - j * 0.259);
        return {
          ...pt,
          y: locateY(plot, p) + ((baseY(plot, f + 1) - baseY(plot, f)) * (j + 1)) / count,
          f: j < count / 2 ? f : f + 1,
          stairs: true,
        };
      });
      const a = nearby(local(p, 0, spiral ? 1.23 : i === 45 ? 2.2 : 2.62), 0.85);
      const b = nearby({ ...local(p, 0, spiral ? -1.23 : i === 45 ? -2.23 : -2.57), f: f + 1 }, 1.14);
      if (a >= 0 && b >= 0 && abs(get(b).y - path.at(-1).y) < 0.52) {
        link(a, b, path);
        stairs.push({ id, from: get(a), to: get(b), path });
      }
    }
  }
  // Flood the reachable component once per decision. Reuse the workspace
  // while scoring seats, appliances and meeting spots, then retain one route.
  function search(from) {
    prev.fill(0);
    const start = nearby(from, 1.05);
    let head = 0,
      tail = 0;
    if (start < 0) return 0;
    queue[tail++] = start;
    prev[start] = -1;
    steps[start] = 0;
    const add = (j, i) => {
      prev[j] = i;
      steps[j] = steps[i] + 1;
      queue[tail++] = j;
    };
    while (head < tail) {
      const i = queue[head++];
      for (const dir of directions) {
        const j = i + dir;
        if (!walk[j] || prev[j] || abs(heights[j] - heights[i]) > 0.32) continue;
        if (abs(dir) > 1 && abs(dir) !== N) {
          const dz = dir < 0 ? -N : N;
          if (!walk[i + dz] || !walk[j - dz]) continue;
        }
        add(j, i);
      }
      if (links.has(i)) for (const j of links.get(i).keys()) if (!prev[j]) add(j, i);
    }
    return tail;
  }
  function path(end) {
    const route = [];
    if (!prev[end]) return route;
    for (let j = end; j !== -1; ) {
      const i = prev[j];
      route.push(get(j));
      if (links.has(i) && links.get(i).has(j)) route.push(...[...links.get(i).get(j)].reverse());
      j = i;
    }
    return route.reverse();
  }
  return { search, nearby, path, steps, get, queue, indoor, clear, doors, stairs, starts, walk, toCell };
}
