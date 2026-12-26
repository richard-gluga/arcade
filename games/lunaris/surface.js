// EVA uses the normal player position, discovery catalogue and per-module visit log.
import { connection, dist, field, grid } from './simulation.js';
import { add, command, note, obstacles } from './frontier.js';
import { radius, reveal, terrain } from './terrain.js';

export const roomTypes = ['control', 'living', 'garden', 'lab', 'plant', 'transit'];
export function roomFor(kind) {
  if (['lab', 'collider', 'seismic', 'gallery', 'school', 'university', 'observatory'].includes(kind))
    return ['lab', 'Research', 'research'];
  if (
    [
      'hab',
      'lodge',
      'stadium',
      'apartment',
      'villa',
      'hospital',
      'cafe',
      'mall',
      'theatre',
      'arcology',
      'shelter',
    ].includes(kind)
  )
    return ['living', 'Residents', 'page:crew'];
  if (['dome', 'terrace', 'reef', 'park', 'lake', 'forest'].includes(kind))
    return ['garden', 'Life support', 'colony'];
  if (['tunnel', 'rail', 'outpost'].includes(kind)) return ['transit', 'Expedition', 'page:expedition'];
  if (['rocket', 'yard', 'elevator'].includes(kind)) return ['control', 'Flight desk', 'page:fleet'];
  if (['turret', 'lance', 'satellite', 'arms', 'repair'].includes(kind))
    return ['control', 'Safety', 'page:safety'];
  if (kind === 'beacon' || kind === 'uplink') return ['control', 'First Light', 'sky'];
  if (kind === 'hub') return ['control', 'Mission log', 'mission'];
  if (['solar', 'condenser', 'heliostat', 'flywheel', 'geothermal', 'stellarator', 'battery'].includes(kind))
    return ['plant', 'Power grid', 'colony'];
  return ['plant', 'Industry', 'page:factory'];
}
export function passages(s, current) {
  const links = [];
  s.buildings.forEach((b, i) => {
    if (!i || b.broken) return;
    const link = connection(s.buildings, b, b.kind, i);
    if (!link || link.type === 'power') return;
    if (b === current || link.parent === current)
      links.push({ module: b === current ? link.parent : b, type: link.type });
  });
  return links;
}
export function enter(s, b, from = null) {
  if (!s.x.walking || s.site || !b || b.broken) return null;
  if (from) {
    if (dist(s.rover, from) > 4 || !passages(s, from).some((link) => link.module === b)) return null;
    // Keep the actual surface position at the current airlock. The room view
    // can be closed or reloaded without placing a player inside a solid hull.
    const exit = airlock(s, b);
    if (!exit) return null;
    Object.assign(s.rover, exit);
  }
  const first = !s.x.visits.includes(b.kind);
  if (command(s, grid(s), 'visit', s.buildings.indexOf(b))) return null;
  const [art, label, action] = roomFor(b.kind);
  return { module: b, art, label, action, first, x: 0, y: 2.48, heading: 12 };
}
export const consolePoint = { x: 0, y: -1.23 };
export function walkInside(room, dx, dy, dt) {
  const a = Math.atan2(dy, dx);
  room.x = Math.max(-2.84, Math.min(2.84, room.x + Math.cos(a) * dt * 2.7));
  room.y = Math.max(-1.4, Math.min(3.2, room.y + Math.sin(a) * dt * 2.7));
  room.heading = (Math.round((a * 8) / Math.PI) + 16) % 16;
}
export const craters = (s) => (s.site ? [] : terrain(s.x.seed).craters);
export const remaining = (s) =>
  craters(s)
    .filter((v) => !s.taken.includes(v.id))
    .sort((a, b) => dist(a, s.rover) - dist(b, s.rover));
export function survey(s, site) {
  if (!s.x.walking || !craters(s).includes(site) || s.taken.includes(site.id) || dist(site, s.rover) > 3)
    return null;
  note(s.seen, site.id);
  note(s.taken, site.id);
  reveal(s, site, 22);
  const science = 12 + Math.floor(site.r),
    qty = site.r > 8 ? 8 : 4;
  add(s, 'science', science);
  add(s, site.mineral, qty);
  return { science, qty };
}
export function nearbyAction(s) {
  if (!s.x.walking) return null;
  const sample = field(s).find(
    (v) => !s.taken.includes(v.id) && s.seen.includes(v.id) && dist(v, s.rover) < 1.65,
  );
  if (sample) return { label: 'Collect', item: sample };
  const site = remaining(s)[0];
  if (site && dist(site, s.rover) <= 3) return { label: 'Survey', item: site };
  if (!s.site) {
    const b = s.buildings
      .filter((b) => !b.broken && dist(s.rover, b) <= 4)
      .sort((a, b) => dist(a, s.rover) - dist(b, s.rover))[0];
    if (b) return { label: 'Enter', item: b };
  }
  return null;
}

const clearance = (b, driving = false) => (b.kind === 'hub' ? 2.2 : 1.6) + (driving ? 0.6 : 0);
function clear(s, p, driving = false, base = obstacles(s)) {
  if (Math.max(Math.abs(p.x), Math.abs(p.y)) > radius(s.site)) return false;
  return s.site || base.every((b) => Math.abs(b.x - p.x) > 3 || dist(p, b) > clearance(b, driving) + 0.07);
}
export function airlock(s, b, driving = false) {
  for (const extra of [0.76, 0.25, 1.47])
    for (let j = 0; j < 16; j++) {
      const a = ((b.rotation || 0) * Math.PI) / 2 + (j * Math.PI) / 8,
        d = clearance(b, driving) + extra;
      const p = { x: b.x - Math.sin(a) * d, y: b.y + Math.cos(a) * d };
      if (clear(s, p, driving)) return p;
    }
}
// Find a walkable approach through the gaps between modules. A straight traverse
// across the mare needs just one waypoint, even at the far side of the map.
export function walkRoute(s, goal, reach, driving = false) {
  const start = s.rover,
    base = obstacles(s);
  if (dist(start, goal) <= reach) return [];
  const d = dist(start, goal);
  const end = {
    x: goal.x + ((start.x - goal.x) * reach * 0.87) / d,
    y: goal.y + ((start.y - goal.y) * reach * 0.87) / d,
  };
  const direct = (a, b) => {
    const dx = b.x - a.x,
      dy = b.y - a.y;
    return (
      s.site ||
      (driving && s.x.vehicle === 4) ||
      base.every((v) => {
        const f = Math.min(1, Math.max(0, ((v.x - a.x) * dx + (v.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
        return Math.hypot(a.x + dx * f - v.x, a.y + dy * f - v.y) > clearance(v, driving) + 0.035;
      })
    );
  };
  if (direct(start, end)) return [end];
  const open = [{ x: start.x, y: start.y, i: 0, j: 0, cost: 0, score: 0 }],
    seen = new Map([[0, 0]]);
  // A bounded grid search runs only on an explicit destination, never per frame.
  for (let n = 0; open.length && n < 4200; n++) {
    let best = 0;
    for (let i = 1; i < open.length; i++) if (open[i].score < open[best].score) best = i;
    const here = open[best];
    open[best] = open.at(-1);
    open.pop();
    if (dist(here, goal) < reach || direct(here, end)) {
      const path = [];
      if (dist(here, goal) >= reach) path.push(end);
      for (let v = here; v.prev; v = v.prev) {
        if (!path.length || !direct(v.prev, path.at(-1))) path.push({ x: v.x, y: v.y });
      }
      return path.reverse();
    }
    for (let a = -1; a <= 1; a++)
      for (let b = -1; b <= 1; b++) {
        const i = here.i + a,
          j = here.j + b,
          key = i * 2048 + j,
          cost = here.cost + 0.57 * Math.hypot(a, b);
        if ((seen.get(key) ?? Infinity) <= cost) continue;
        const v = { i, j, cost, x: start.x + i * 0.57, y: start.y + j * 0.57, prev: here };
        if (!clear(s, v, driving, base)) continue;
        seen.set(key, cost);
        v.score = cost + dist(v, goal) * 1.12;
        open.push(v);
      }
  }
  return null;
}
