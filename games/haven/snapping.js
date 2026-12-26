import { onPlate, sitsOn, insidePlate, plateHeight, plantSupport, setPlantState } from './planting.js';
// The editor stores centimetres. Only the drawing tools and renderer use metres.
import { wall, floor, ground, roof, items, planting, roofPlant, gardenBase } from './catalogue.js';
import { baseY, rise, locateY, elevation, footprint, insideLoop, clamp } from './design.js';
import { model } from './models.js';

const rad = Math.PI / 180;
const round = Math.round;
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const fence = (i) => (i >= 220 && i <= 227) || [44, 242, 243, 261, 262, 263].includes(i);
export const segment = (i) => wall(i) || fence(i) || i === 42;
const outdoor = (i) => ['Garden', 'Landscape'].includes(items[i].category);
const type = (i) => items[i].type;
const rug = (i) => (i >= 120 && i <= 124) || type(i) === 29;
export const portable = (i) =>
  (i >= 288 && i < 320) ||
  [28, 30, 34, 35].includes(type(i)) ||
  [
    98, 114, 118, 125, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 150, 151, 155, 195, 198,
    204,
  ].includes(i);
export const stand = (i) =>
  (i >= 64 && i <= 79) ||
  (i >= 88 && i <= 99) ||
  [102, 105, 110, 135, 246, 264, 270, 276].includes(i) ||
  [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 21, 22, 23, 24, 38].includes(type(i));
const hanging = (i) =>
  i === 2354 ||
  [93, 94, 115, 116, 117, 119, 126, 127, 154, 192, 193, 194, 199, 254].includes(i) ||
  (i >= 128 && i <= 135) ||
  [17, 27, 31, 32, 33].includes(type(i));
const solid = (i) =>
  !hanging(i) &&
  !rug(i) &&
  !portable(i) &&
  (items[i].category === 'Furnish' ||
    (items[i].category === 'Luxury' && !items[i].suite) ||
    [112, 113, 148, 149, 152, 153, 156, 157, 159, 244, 245, 246, 251, 276].includes(i) ||
    [26, 36, 37, 38].includes(type(i)));
const tile = (i) => floor(i) || ground(i) || [256, 259, 260, 280, 281, 283].includes(i);
const pad = (i) =>
  !!items[i].suite || floor(i) || ground(i) || [259, 260, 280, 281, 283].includes(i) || rug(i);
const localHeight = (plot, p) => round((locateY(plot, p) - baseY(plot, p.f)) * 100);
const earth = (plot, p) => (p.f ? 0 : round(100 * elevation(plot.land, p.x / 100, p.z / 100)));
const origin = (plot, p) => (outdoor(p.i) && !roofPlant(p) ? earth(plot, p) : 0);
const bounds = new Map();
// Cache model-space extents once. Ignore shadow decals and lighting halos.
export function dimensions(i) {
  if (bounds.has(i)) return bounds.get(i);
  let w = 0,
    d = 0,
    top = 0;
  for (const { key, m } of model(i)) {
    if (['ao', 'halo'].includes(key)) continue;
    const a = m.elements;
    const radius = (j) => (Math.abs(a[j]) + Math.abs(a[j + 4]) + Math.abs(a[j + 8])) / 2;
    w = Math.max(w, Math.abs(a[12]) + radius(0));
    d = Math.max(d, Math.abs(a[14]) + radius(2));
    top = Math.max(top, a[13] + radius(1));
  }
  const size = { w, d, top };
  bounds.set(i, size);
  return size;
}
function size(p) {
  const i = p.i;
  if (items[i].suite) return { w: (p.w * items[i].suite[0]) / 2, d: (p.d * items[i].suite[1]) / 2 };
  if (segment(i)) return { w: p.w * (i === 42 ? 2 : 1), d: p.d * (i === 261 ? 0.21 : 0.12) };
  if (floor(i) || ground(i) || i === 256) return { w: p.w, d: p.d };
  if ([259, 260].includes(i)) return { w: p.w * 2, d: p.d * 1.5 };
  const box = dimensions(i);
  return { w: p.w * box.w, d: p.d * box.d };
}
function axes(r) {
  const c = Math.cos(r * rad),
    s = Math.sin(r * rad);
  return [
    { x: c, z: -s },
    { x: s, z: c },
  ];
}
const dot = (a, b) => a.x * b.x + a.z * b.z;
const delta = (a, b) => ({ x: a.x - b.x, z: a.z - b.z });
const offset = (p, axis, d) => ({ x: p.x + axis.x * d, z: p.z + axis.z * d });
const rounded = (p) => ({ x: round(p.x), z: round(p.z) });
const nearer = (p, q, limit) => Math.abs(p.x - q.x) < limit && Math.abs(p.z - q.z) < limit;
export function ends(p) {
  const axis = axes(p.r)[0],
    w = size(p).w;
  return [-w, w].map((n) => offset(p, axis, n));
}
function nearestOnLine(p, q) {
  const axis = axes(q.r)[0],
    w = size(q).w;
  return offset(q, axis, clamp(dot(delta(p, q), axis), -w, w));
}
const metres = ({ x, z }) => ({ x: x / 100, z: z / 100 });
export function drawSnap(point, path, plot, f, close, range = 0.38) {
  const last = path.at(-1),
    threshold = range * 100;
  const cm = { x: point.x * 100, z: point.z * 100 };
  if (close && path.length > 2 && distance(point, path[0]) < range * 1.5)
    return { ...path[0], guide: 'Close room' };
  let best = threshold,
    target,
    line;
  for (const q of plot.items) {
    if (q.f !== f || !wall(q.i) || !nearer(q, cm, q.w + threshold)) continue;
    for (const end of ends(q)) {
      const d = distance(cm, end);
      if (d < best) {
        best = d;
        target = end;
      }
    }
    const a = nearestOnLine(cm, q);
    if (distance(cm, a) < threshold * 0.69 && (!line || distance(cm, a) < distance(cm, line))) line = a;
  }
  if (target) return { ...metres(rounded(target)), guide: 'Wall end' };
  const out = line ? metres(rounded(line)) : { ...point };
  if (line) out.guide = 'Wall joint';
  if (!last) return out;
  // Match the last corner, or an earlier one when closing a rectangular outline.
  for (const k of ['x', 'z']) {
    let gap = Math.min(range * 0.77, distance(last, out) * 0.22);
    for (const ref of [...path].reverse()) {
      const d = Math.abs(ref[k] - out[k]);
      if (d < gap) {
        gap = d;
        out[k] = ref[k];
        out.guide = line ? 'Wall joint' : 'Aligned';
      }
    }
  }
  return out;
}
function link(p, near) {
  let best = 49,
    match;
  for (const q of near) {
    if (!segment(q.i) || fence(q.i) !== fence(p.i) || (p.i === 42) !== (q.i === 42)) continue;
    const r = (q.r + 90 * round((p.r - q.r) / 90) + 360) % 360;
    const parallel = (r - q.r) % 180 === 0;
    // Tapping directly on a tip extends a run without judging the next centre.
    for (const tip of ends(q)) {
      const d = distance(tip, p);
      if (d > 37 || d >= best) continue;
      const u = axes(r)[0];
      const sign = Math.sign(dot(delta(parallel ? tip : p, parallel ? q : tip), u)) || 1;
      const at = offset(tip, u, size(p).w * sign);
      best = d;
      match = { ...rounded(at), r, at: rounded(tip), guide: 'End joined', support: q };
    }
    for (const rotation of new Set([p.r, r])) {
      for (const a of ends({ ...p, r: rotation })) {
        const candidates = ends(q);
        if (!parallel) candidates.push(nearestOnLine(a, q));
        candidates.forEach((b, j) => {
          const score = distance(a, b) + (j === 2 ? 13 : 0) + (rotation === p.r ? 0 : 3);
          if (score >= best) return;
          const at = rounded(offset(p, delta(b, a), 1));
          // Reject the reverse joint which would lay a segment on top of its neighbour.
          if (parallel && distance(q, at) < size(q).w + size(p).w - 2) return;
          best = score;
          match = {
            ...at,
            r: rotation,
            guide: j === 2 ? 'T-joint' : 'End joined',
            at: rounded(b),
            support: q,
          };
        });
      }
    }
  }
  return match;
}
function tileSnap(p, near) {
  if (p.plan) return;
  let match,
    best = 52;
  for (const q of near) {
    if (floor(p.i) && wall(q.i)) {
      const [u, v] = axes(q.r);
      const r = (q.r + 90 * round((p.r - q.r) / 90) + 360) % 360;
      const span = (r - q.r) % 180 ? p.w : p.d;
      const at = offset(q, v, (Math.sign(dot(delta(p, q), v)) || 1) * span);
      const score = distance(p, at) + 7;
      if (score < best) {
        best = score;
        match = { ...rounded(at), r, at: rounded(q), guide: 'Wall aligned', support: q };
      }
    }
    if (
      q.plan ||
      !tile(q.i) ||
      floor(p.i) !== floor(q.i) ||
      ground(p.i) !== ground(q.i) ||
      (!floor(q.i) && !ground(q.i) && q.i !== p.i)
    )
      continue;
    const r = (q.r + 90 * round((p.r - q.r) / 90) + 360) % 360,
      b = size(q),
      a = size(p);
    const axesQ = axes(q.r),
      flip = (r - q.r) % 180 !== 0;
    for (let j = 0; j < 2; j++) {
      const span = (j ? b.d : b.w) + (!!j !== flip ? a.d : a.w);
      for (const sign of [-1, 1]) {
        const at = offset(q, axesQ[j], sign * span),
          d = distance(p, at);
        if (d < best) {
          best = d;
          match = {
            ...rounded(at),
            r,
            at: rounded(offset(q, axesQ[j], sign * (j ? b.d : b.w))),
            guide: 'Edges joined',
            support: q,
          };
        }
      }
    }
  }
  return match;
}
function contains(q, p, margin = 0) {
  if (q.plan) return insideLoop(metres(p), footprint(q));
  const [u, v] = axes(q.r),
    d = delta(p, q),
    s = size(q);
  return Math.abs(dot(d, u)) <= s.w + margin && Math.abs(dot(d, v)) <= s.d + margin;
}
function surface(q) {
  if (items[q.i].suite) return round((q.i === 2352 ? 0.145 : 0.1) * q.h);
  if (q.i === 135) return round(q.h * 0.034);
  if (floor(q.i)) return round(0.08 * q.h);
  if (q.i === 46) return round(0.105 * q.h);
  if (q.i === 259 || q.i === 260) return round((q.i === 259 ? 2.151 : 1.551) * q.h);
  return round(dimensions(q.i).top * q.h);
}
export function propHeight(plot, q, hit) {
  const pointHeight = round((hit.y - baseY(plot, q.f)) * 100);
  if (hit.part == null) return pointHeight;
  // A click on the apron or a leg should still choose the work surface.
  const top = localHeight(plot, q) + surface(q);
  const part = model(q.i)[hit.part];
  if (part && ['box', 'round', 'cyl'].includes(part.key)) {
    const m = part.m.elements;
    if (Math.abs(m[5]) < 0.21 && Math.abs(m[0] * m[10]) > 0.09) {
      return localHeight(plot, q) + round(q.h * (m[13] + Math.abs(m[5]) * 0.5));
    }
  }
  return Math.max(top, pointHeight);
}
function baseSupport(plot, p, near) {
  let height = earth(plot, p),
    guide = p.f ? 'Storey' : 'Ground';
  for (const q of near) {
    const table = portable(p.i) && stand(q.i);
    if (planting(p.i) && plantSupport(q.i)) {
      if (roof(q.i) !== roofPlant(p) || !insidePlate(q, p)) continue;
      const top = localHeight(plot, q) + round(plateHeight(q) * q.h);
      if (top >= height) {
        height = top;
        guide = roof(q.i) ? 'Roof' : q.i === 46 ? 'Balcony' : floor(q.i) ? 'Floor' : 'Deck';
      }
      continue;
    }
    if (items[q.i].suite && items[p.i].suite) continue;
    if ((!pad(q.i) && !table) || (rug(p.i) && rug(q.i)) || !contains(q, p)) continue;
    const top = localHeight(plot, q) + surface(q);
    if (top >= height) {
      height = top;
      guide = table ? 'Tabletop' : rug(q.i) ? 'Rug' : floor(q.i) ? 'Floor' : 'Deck';
    }
  }
  return { height, guide };
}
// Separation along all four axes of two rotated rectangles. A small gap
// attracts neighbouring edges. Larger intersections slide to the nearest side.
function separate(p, q, reach) {
  const a = size(p),
    b = size(q),
    u = axes(p.r),
    v = axes(q.r),
    d = delta(p, q);
  const extent = (s, axes, n) => Math.abs(dot(axes[0], n)) * s.w + Math.abs(dot(axes[1], n)) * s.d;
  let smallest = Infinity,
    move;
  for (const axis of [...v, ...u]) {
    const dir = dot(d, axis);
    const overlap = extent(a, u, axis) + extent(b, v, axis) - Math.abs(dir);
    if (overlap < -reach) return;
    if (overlap < smallest) {
      smallest = overlap;
      move = { axis, dir };
    }
  }
  if (smallest <= 0.95 && smallest >= -0.95) return;
  const result = offset(p, move.axis, Math.sign(move.dir || 1) * (smallest + 1));
  if (!segment(q.i) && reach) {
    const cross = { x: -move.axis.z, z: move.axis.x };
    const shift = dot(delta(q, result), cross);
    if (Math.abs(shift) < reach) Object.assign(result, offset(result, cross, shift));
  }
  return rounded(result);
}
function alignFurniture(p, plot, near, height) {
  const blockers = near
    .filter((q) => {
      if (!solid(q.i) && !wall(q.i) && !fence(q.i)) return false;
      const bottom = localHeight(plot, q);
      return (
        height < bottom + (wall(q.i) ? rise(plot, q.f) * q.h : surface(q)) - 1 &&
        bottom < height + surface(p) - 1
      );
    })
    .sort((a, b) => distance(a, p) - distance(b, p));
  let guide;
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    for (const q of blockers) {
      const d = separate(p, q, pass || guide ? 0 : 16);
      if (!d) continue;
      Object.assign(p, d);
      guide = segment(q.i) ? 'Wall edge' : 'Furniture edge';
      changed = true;
    }
    if (!changed) break;
  }
  return { guide, blocked: blockers.some((q) => separate(p, q, 0)) };
}
// Keep an entire rotated suite on the plot. Catch a nearby wall or the
// edge of another suite, but don't send the preview across a whole house.
function fitSuite(p, near, align) {
  let guide;
  const obstacles = near.filter(
    (q) => (items[q.i].suite || segment(q.i) || solid(q.i)) && Math.abs(q.y - p.y) < 100,
  );
  if (align) {
    for (const q of obstacles) {
      if (!items[q.i].suite && !segment(q.i)) continue;
      const move = separate(p, q, 25);
      if (move && distance(p, move) < 39) {
        Object.assign(p, move);
        guide = 'Aligned edge';
        break;
      }
    }
  }
  const s = size(p),
    [u, v] = axes(p.r);
  const x = Math.ceil(Math.abs(u.x) * s.w + Math.abs(v.x) * s.d - 1e-6);
  const z = Math.ceil(Math.abs(u.z) * s.w + Math.abs(v.z) * s.d - 1e-6);
  const cx = clamp(p.x, x - 2000, 2000 - x),
    cz = clamp(p.z, z - 2000, 2000 - z);
  if (x > 2000 || z > 2000) return { blocked: true };
  if (cx !== p.x || cz !== p.z) {
    p.x = cx;
    p.z = cz;
    guide = 'Plot edge';
  }
  return { guide, blocked: obstacles.some((q) => separate(p, q, 0)) };
}
function park(p, near) {
  const garage = near.find((q) => [2325, 2335].includes(q.i) && contains(q, p));
  if (!garage) return;
  if (garage.i === 2325) return { blocked: true };
  const [across] = axes(garage.r);
  const spots = [-5.1, -1.7, 1.7, 5.1].map((x) => rounded(offset(garage, across, x * garage.w)));
  const spot = spots.sort((a, b) => distance(a, p) - distance(b, p))[0];
  Object.assign(p, spot, { r: (garage.r + (Math.cos((garage.r - p.r) * rad) < -0.001 ? 180 : 0)) % 360 });
  const car = size(p);
  return {
    at: spot,
    guide: 'Garage bay',
    blocked:
      car.w > 1.52 * garage.w || car.d > 2.51 * garage.d || near.some((q) => solid(q.i) && separate(p, q, 0)),
  };
}
export function settle(plot, p, exclude = -1, options = {}) {
  const near = plot.items.filter(
    (q, i) =>
      i !== exclude && p.f === q.f && (items[p.i].suite || items[q.i].suite || q.plan || nearer(q, p, 1600)),
  );
  let guide,
    at,
    blocked = false;
  let match =
    options.align === false ? null : segment(p.i) ? link(p, near) : tile(p.i) ? tileSnap(p, near) : null;
  if (options.align !== false && (p.i === 41 || p.i === 42)) {
    let gap = 45;
    for (const q of near) {
      if (!wall(q.i) && q.i !== 41) continue;
      for (const tip of wall(q.i) ? ends(q) : [q])
        for (const end of p.i === 42 ? ends(p) : [p]) {
          const d = distance(end, tip);
          if (d >= gap) continue;
          gap = d;
          const at = rounded(tip);
          match = {
            ...rounded(offset(p, delta(tip, end), 1)),
            r: p.r,
            at,
            guide: p.i === 42 ? 'Beam support' : 'Corner post',
            support: q,
          };
        }
    }
  }
  if (match) {
    ({ guide, at } = match);
    Object.assign(p, { x: match.x, z: match.z, r: match.r });
    if (!options.keepLift) {
      p.y = localHeight(plot, match.support) - origin(plot, p);
      if (guide === 'Beam support')
        p.y += round(match.support.h * (wall(match.support.i) ? rise(plot, p.f) : 3));
      if (roof(p.i)) p.y -= round(100 * (rise(plot, p.f) - 3));
    }
  }
  if (roofPlant(p) && !options.keepLift) {
    const top = near.find((q) => gardenBase(q.i) && roof(q.i) && insidePlate(q, p));
    if (top) return { p: onPlate(plot, p, top), guide: 'On roof' };
    setPlantState(p, false);
  }
  if (segment(p.i) || floor(p.i)) {
    if (!match && !options.keepLift) {
      const base = near.find((q) => floor(q.i) && contains(q, p, 12));
      p.y = (base ? base.y : earth(plot, p)) - origin(plot, p);
    }
    if (segment(p.i)) {
      const [along, across] = axes(p.r);
      blocked = near.some((q) => {
        if (!segment(q.i) || (q.r - p.r) % 180 !== 0) return false;
        const d = delta(q, p);
        return (
          Math.abs(dot(d, along)) < size(p).w + size(q).w - 3 &&
          Math.abs(dot(d, across)) < Math.min(size(p).d + size(q).d, 20) &&
          Math.abs(localHeight(plot, q) - localHeight(plot, p)) < Math.min(p.h, q.h)
        );
      });
    }
  } else if (roof(p.i)) {
    if (!match && !options.keepLift) {
      const top = near
        .filter((q) => wall(q.i) && nearer(q, p, 420))
        .sort((a, b) => distance(p, a) - distance(p, b))[0];
      if (top) {
        p.y = top.y + 300 + round((top.h - 100) * rise(plot, p.f));
        guide = 'Wall top';
      }
    }
  } else if (ground(p.i)) {
    if (!match && !options.keepLift) p.y = 0;
  } else if (!hanging(p.i) && !(p.i === 41 && match)) {
    const parking = p.i >= 2344 && p.i <= 2349 && options.align !== false && park(p, near);
    if (items[p.i].suite) {
      if (!options.keepLift) p.y = baseSupport(plot, p, near).height;
      ({ guide, blocked } = fitSuite(p, near, options.align !== false));
    } else if (parking) {
      ({ guide, at, blocked } = parking);
    } else if (solid(p.i) && options.align !== false) {
      const level = baseSupport(plot, p, near);
      ({ guide, blocked } = alignFurniture(p, plot, near, level.height));
    }
    if (
      !options.keepLift &&
      (!outdoor(p.i) || planting(p.i) || portable(p.i) || solid(p.i) || [206, 207, 234].includes(p.i))
    ) {
      const support = baseSupport(plot, p, near);
      const wet = [206, 207, 234].includes(p.i) && earth(plot, p) < 0;
      if (wet) {
        support.height = p.i === 234 ? 0 : -5;
        support.guide = 'Waterline';
      }
      p.y = Math.max(-300, support.height - origin(plot, p));
      if (planting(p.i) && p.f && support.guide === 'Storey')
        return { p, unsupported: true, guide: support.guide };
      guide ??= support.guide;
    }
  }
  return { p, guide, at, blocked };
}
// Move, turn and resize a stand with its contents as one undoable edit.
// Only carry small objects actually resting on the old top.
export function changeSupport(plot, index, next) {
  const old = plot.items[index],
    list = plot.items.slice();
  if (next) list[index] = next;
  // Follow a roof, deck or floor using the original planting point, even
  // on a mirrored polygon. Carry only plants actually rooted on that surface.
  const carried = new Set();
  if (old && plantSupport(old.i)) {
    const [u, v] = axes(old.r);
    for (const [j, q] of plot.items.entries()) {
      if (j === index || !sitsOn(plot, q, old)) continue;
      carried.add(j);
      if (!next || !plantSupport(next.i)) {
        const child = setPlantState({ ...q }, false);
        // When the last balcony is removed, lower its plants to the next
        // actual support rather than leaving them suspended on an empty level.
        let support;
        do {
          const remaining = list.filter((b, k) => k !== index && k !== j && b.f === child.f);
          support = baseSupport(plot, child, remaining);
          if (support.guide !== 'Storey' || child.f <= 0) break;
          child.f--;
        } while (true);
        child.y = support.height - origin(plot, child);
        list[j] = child;
      } else {
        const [a, b] = axes(next.r),
          d = delta(q, old),
          mirror = (old.v ^ next.v) & 2 ? -1 : 1;
        const moved = offset(
          offset(next, a, ((dot(d, u) * next.w) / old.w) * mirror),
          b,
          (dot(d, v) * next.d) / old.d,
        );
        list[j] = onPlate(plot, { ...q, ...rounded(moved), r: (q.r + next.r - old.r + 360) % 360 }, next);
      }
    }
  }
  if (old && stand(old.i)) {
    const top = localHeight(plot, old) + surface(old);
    const [u, v] = axes(old.r);
    for (let j = 0; j < list.length; j++) {
      const q = list[j];
      if (
        j === index ||
        q.f !== old.f ||
        !portable(q.i) ||
        !contains(old, q, 2) ||
        Math.abs(localHeight(plot, q) - top) > 5
      )
        continue;
      if (!next) {
        const support = baseSupport(
          plot,
          q,
          list.filter((a) => a.f === q.f && a !== q && a !== old),
        );
        list[j] = { ...q, y: support.height - origin(plot, q) };
      } else {
        const [a, b] = axes(next.r),
          d = delta(q, old);
        const xz = offset(offset(next, a, (dot(d, u) * next.w) / old.w), b, (dot(d, v) * next.d) / old.d);
        const child = { ...q, ...rounded(xz), f: next.f, r: (q.r + next.r - old.r + 360) % 360 };
        child.y = localHeight(plot, next) + surface(next) - origin(plot, child);
        list[j] = child;
      }
    }
  }
  // A floor added below a chair or removed below a table changes its
  // support. Preserve any deliberate lift and the offsets of tabletop props.
  if ((old && pad(old.i)) || (next && pad(next.i))) {
    const f = old?.f ?? next.f;
    const before = plot.items.filter((a) => pad(a.i) && a.f === f);
    const after = list.filter((a, j) => a.f === f && pad(a.i) && (next || j !== index));
    for (let j = 0; j < list.length; j++) {
      const q = list[j];
      if (
        j === index ||
        carried.has(j) ||
        roofPlant(q) ||
        q.f !== f ||
        (!solid(q.i) && !portable(q.i) && !planting(q.i))
      )
        continue;
      if (!(old && contains(old, q)) && !(next && contains(next, q))) continue;
      const change = baseSupport(plot, q, after).height - baseSupport(plot, q, before).height;
      if (change) list[j] = { ...q, y: q.y + change };
    }
  }
  if (!next) list.splice(index, 1);
  return { ...plot, items: list };
}

// Keep walls and their floors on a common foundation. Edit the same height
// cells as the sculpting tools so that a single Undo restores the slope.
function foundation(list, visit) {
  for (const q of list) {
    if (q.f || (!floor(q.i) && !wall(q.i) && !items[q.i].suite)) continue;
    const polygon = q.plan ? footprint(q) : null;
    const s = size(q),
      radius = polygon ? Infinity : Math.ceil(Math.hypot(s.w, s.d) / 100 + 1);
    const x0 = round(q.x / 100),
      z0 = round(q.z / 100);
    for (let z = Math.max(-20, z0 - radius); z <= Math.min(20, z0 + radius); z++)
      for (let x = Math.max(-20, x0 - radius); x <= Math.min(20, x0 + radius); x++) {
        if (polygon ? insideLoop({ x, z }, polygon) : contains(q, { x: x * 100, z: z * 100 }, 72))
          visit((z + 20) * 41 + x + 20, q);
      }
  }
}
export function grade(plot, pieces) {
  if (!plot.land) return plot;
  const cells = plot.land.match(/.../g);
  const pads = new Map();
  for (const q of pieces)
    if (items[q.i].suite) {
      const slab = plot.items.find((p) => floor(p.i) && !p.f && contains(p, q) && p.y + surface(p) === q.y);
      if (slab) pads.set(q, slab.y);
    }
  foundation(pieces, (j, q) => {
    const before = parseInt(cells[j], 16);
    // A suite placed on a slab rests above the slab, while the ground stays below.
    const height = pads.get(q) ?? q.y;
    const texture = (before & 15) === 4 ? 0 : before & 15;
    cells[j] = ((clamp(round(height / 5), -120, 120) + 128) * 16 + texture).toString(16).padStart(3, '0');
  });
  return anchorBeds(plot, { ...plot, land: cells.join('') });
}
// A balcony's height and an outdoor deck's height can respond differently to
// sculpting. Recompute the root from the surface after the ground has moved.
function anchorBeds(plot, next) {
  if (plot.land === next.land) return next;
  const bases = [...plot.items.keys()].filter((i) => {
    const q = plot.items[i];
    return !q.f && plantSupport(q.i) && !roof(q.i);
  });
  if (!bases.length) return next;
  const updated = next.items.slice();
  for (const [id, p] of plot.items.entries()) {
    if (p.f || !planting(p.i) || roofPlant(p)) continue;
    const support = bases.find((i) => sitsOn(plot, p, plot.items[i]));
    if (support !== undefined) updated[id] = onPlate(next, { ...p }, next.items[support]);
  }
  return { ...next, items: updated };
}
export function followTerrain(plot, land) {
  const cells = land.match(/.../g);
  foundation(plot.items, (j) => {
    cells[j] = plot.land?.slice(j * 3, j * 3 + 3) || '800';
  });
  const next = { ...plot, land: cells.join('') };
  next.items = plot.items.map((q) => {
    if (q.f || wall(q.i) || floor(q.i) || roof(q.i) || roofPlant(q) || hanging(q.i)) return q;
    const before = earth(plot, q),
      after = earth(next, q);
    if (before === after) return q;
    if (outdoor(q.i)) {
      if ([206, 207, 234].includes(q.i)) return { ...q, y: after < 0 ? (q.i === 234 ? 0 : -5) - after : 0 };
      return q;
    }
    return { ...q, y: clamp(q.y + after - before, -300, 1500) };
  });
  return anchorBeds(plot, next);
}
export function foundationHeight(plot, points, f) {
  if (f || !plot.land) return 0;
  for (const p of points) {
    const at = { x: p.x * 100, z: p.z * 100 };
    for (const q of plot.items) {
      if (
        q.f === 0 &&
        ((wall(q.i) && distance(at, nearestOnLine(at, q)) < 15) || (floor(q.i) && contains(q, at, 10)))
      )
        return q.y;
    }
  }
  return clamp(round(elevation(plot.land, points[0].x, points[0].z) * 20) * 5, -300, 600);
}

export function drawGuide(ctx, world, plot, loc) {
  if (!loc) return;
  const { p, at, guide, blocked } = loc;
  if (!guide && !blocked && !segment(p.i)) return;
  const h = locateY(plot, p) + 0.09;
  const project = (q) => world.screen(q.x / 100, h, q.z / 100);
  const pos = project(at || p);
  if (!pos) return;
  const [x, y] = pos;
  ctx.save();
  ctx.lineWidth = 2;
  ctx.strokeStyle = blocked ? '#ed6548' : '#ffe79c';
  ctx.fillStyle = blocked ? '#87372e' : '#174e42';
  if (segment(p.i)) {
    const [a, b] = ends(p).map(project);
    if (a && b) {
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.stroke();
      for (const z of [a, b]) {
        ctx.beginPath();
        ctx.arc(...z, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  }
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, Math.PI * 2);
  ctx.stroke();
  const name = blocked ? 'No space' : guide || 'Length';
  const value = segment(p.i) ? (size(p).w / 50).toFixed(2) + ' m' : (h - 0.09).toFixed(2) + ' m';
  const text = name + '  ·  ' + value;
  ctx.font = 'bold 13px Nunito';
  const w = ctx.measureText(text).width + 22;
  const left = clamp(x - w / 2, 4, ctx.canvas.width - w - 4),
    top = Math.max(6, y - 49);
  ctx.beginPath();
  ctx.roundRect(left, top, w, 26, 13);
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#fffbed';
  ctx.fillText(text, left + 11, top + 17);
  ctx.restore();
}
