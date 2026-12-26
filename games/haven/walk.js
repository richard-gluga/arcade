import { local, rad, distance } from './walkmap.js';
import { activityLabel } from './catalogue.js';
import { interaction } from './design.js';

export const reach = 3.2;
export const floorName = (f) => (f < 0 ? 'Basement' : 'Floor ' + (f + 1));
export function label(p) {
  const kind = interaction(p.i);
  if (!kind) return '';
  if (kind === 'Door' || kind === 'Window') return (p.v & 1 ? 'Close ' : 'Open ') + kind.toLowerCase();
  if (kind === 'Lamp') return p.l === 0 ? 'Switch on' : 'Switch off';
  if (kind === 'Fire') return p.l === 0 ? 'Light fire' : 'Put out fire';
  if (kind === 'TV') return p.v & 1 ? 'Turn off TV' : 'Turn on TV';
  if (kind === 'Stereo') return p.v & 1 ? 'Stop music' : 'Play music';
  return activityLabel(p) || kind;
}

// The household routes through doors automatically. A visitor must open them,
// unless someone else is already holding the door for them.
function offsets(p, q) {
  const r = p.r * rad,
    c = Math.cos(r),
    s = Math.sin(r);
  const x = q.x - p.x / 100,
    z = q.z - p.z / 100;
  return { along: x * c - z * s, across: x * s + z * c };
}
export function inDoor(p, q) {
  if (p.f !== q.f) return false;
  const { along, across } = offsets(p, q);
  return Math.abs(along) <= p.w / 100 + 0.1 && Math.abs(across) < 0.16 + 0.0011 * p.d;
}
export function openThreshold(p, ray, max) {
  const { along, across } = offsets(p, ray.origin);
  const r = p.r * rad,
    c = Math.cos(r),
    s = Math.sin(r);
  const d = -across / (ray.direction.x * s + ray.direction.z * c);
  if (!(d > 0.05 && d < max)) return false;
  return Math.abs(along + d * (ray.direction.x * c - ray.direction.z * s)) < 0.0079 * p.w ? d : false;
}

export function walker(map, held = () => false) {
  const blocked = (q) => map.doors.some(({ p, id }) => !(p.v & 1) && inDoor(p, q) && !held(id));
  function safe(q, radius = 2) {
    const cell = map.nearby(q, radius, false, (a) => !blocked(a));
    return cell < 0 ? null : map.get(cell);
  }
  function start(target, f, inside) {
    if (!inside) {
      const doors = map.doors
        .filter(({ p }) => p.f === f)
        .sort((a, b) => b.p.z - a.p.z || Math.abs(a.p.x) - Math.abs(b.p.x));
      for (const { p } of doors) {
        const sign = Math.cos(p.r * rad) < 0 ? -1 : 1;
        for (const d of [2.75, 1.75, 1]) {
          const desired = local({ ...p, d: 100 }, 0, sign * d);
          const spot = safe(desired, 0.55);
          const aim = local(p);
          if (spot && map.clear(spot, aim) && !map.indoor[map.toCell(spot)])
            return { ...spot, heading: Math.atan2(spot.x - aim.x, spot.z - aim.z) };
        }
      }
    }
    return safe({ x: target.x, z: target.z + (inside ? 1.25 : 6), f }, 60) || safe({ x: 0, z: 0, f: 0 }, 30);
  }
  function move(origin, dx, dz) {
    const q = { ...origin };
    const count = Math.ceil(Math.hypot(dx, dz) / 0.065);
    function tryAxis(key, delta) {
      if (!delta) return;
      const next = { ...q, [key]: q[key] + delta };
      if (Math.abs(next[key]) > 19.75) return;
      const j = map.toCell(next);
      if (!map.walk[j]) return;
      const y = map.get(j).y;
      if (Math.abs(y - q.y) > 0.4 || blocked(next)) return;
      q[key] = next[key];
      q.y = y;
    }
    for (let i = 0; i < count; i++) {
      tryAxis('x', dx / count);
      tryAxis('z', dz / count);
    }
    return q;
  }
  // In compact layouts the nearest grid cell at a landing can be in a
  // doorway. Stop on the staircase side of the panel if it is closed.
  function endpoint(q, tread) {
    if (!blocked(q)) return q;
    for (let i = 1; i <= 10; i++) {
      const point = { ...q, x: q.x + ((tread.x - q.x) * i) / 10, z: q.z + ((tread.z - q.z) * i) / 10 };
      if (!blocked(point) && map.walk[map.toCell(point)]) return point;
    }
  }
  // At the top the staircase often sits below the sight line. Offer the
  // return trip at the landing, even when only the floor is under the cursor.
  function landing(q, id) {
    for (const link of map.stairs) {
      const up = q.f === link.from.f;
      const approach = up ? link.from : link.to;
      if (approach.f !== q.f || distance(approach, q) > (id === link.id ? 2.1 : 1.05)) continue;
      const from = endpoint(link.from, link.path[0]),
        to = endpoint(link.to, link.path.at(-1));
      if (!from || !to) continue;
      const entry = up ? from : to;
      if (!map.clear(q, entry) || distance(move(q, entry.x - q.x, entry.z - q.z), entry) > 0.05) continue;
      const stair = { ...link, from, to };
      return {
        stair,
        up,
        id: stair.id,
        label: up ? 'Go upstairs' : 'Go downstairs',
        name: floorName(up ? stair.to.f : stair.from.f),
      };
    }
  }
  return { map, start, safe, move, landing };
}
