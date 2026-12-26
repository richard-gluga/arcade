import { partnerFor } from './development.js';
import { connection, dist, grid, placement, vein, moduleSpacing } from './simulation.js';

export const modelName = (b) => b.kind + (b.rotation ? '-' + b.rotation : '');
export const linkNames = { power: 'Power cable', corridor: 'Corridor', tunnel: 'Tunnel' };
export const linkColors = { power: '#ffbd52', corridor: '#64e5ff', tunnel: '#c0a0ff' };

const directions = Array.from({ length: 8 }, (_, i) => [
  Math.round(Math.cos((i * Math.PI) / 4)),
  Math.round(Math.sin((i * Math.PI) / 4)),
]);

// Socket locations are relative to each module, including the original off-grid
// outpost. Offer only locations that could actually be built upon.
export function sockets(s, kind, p) {
  if (kind === 'mine') return [];
  const results = [];
  for (const b of s.buildings) {
    if (b.broken || dist(b, p) > (b.kind === 'tunnel' ? 19 : 13)) continue;
    for (const [dx, dy] of directions) {
      const diagonal = dx && dy;
      for (const d of b.kind === 'tunnel' ? [moduleSpacing, 2 * moduleSpacing] : [moduleSpacing]) {
        const stride = diagonal ? d / Math.SQRT2 : d;
        const v = { x: b.x + dx * stride, y: b.y + dy * stride };
        if (dist(v, p) > 7 || results.some((other) => dist(other, v) < 0.45) || placement(s, kind, v))
          continue;
        results.push(v);
      }
    }
  }
  return results;
}

export function planSite(s, kind, raw, snap = true, retained = null) {
  const points = snap ? sockets(s, kind, raw) : [];
  let point = raw,
    alignment = '';
  if (snap && kind === 'mine') {
    const seam = vein(s, raw);
    if (seam) {
      point = { x: seam.x, y: seam.y };
      alignment = 'Seam';
    }
  } else if (snap) {
    let closest = 1.55;
    for (const v of points) {
      const d = dist(raw, v);
      if (d < closest) {
        closest = d;
        point = v;
        alignment = 'Linked';
      }
    }
    if (!alignment) {
      const gridPoint = { x: Math.round(raw.x), y: Math.round(raw.y) };
      // Rounding near a clearance boundary must never spoil a valid manual site.
      if (!placement(s, kind, gridPoint)) {
        point = gridPoint;
        alignment = 'Grid';
      }
    }
  }
  // A meteor or a supply tick can invalidate a site. Never move a player's
  // pinned outline behind their back when refreshing the clearance message.
  if (retained && dist(retained, point) > 1e-6) {
    point = retained;
    alignment = '';
  }
  const error = placement(s, kind, point);
  const link = connection(s.buildings, point, kind);
  const partner = !error && partnerFor(s, { ...point, kind });
  return { point, points, error, link, alignment, partner };
}

export function powerAfter(s, kind, point) {
  return grid({ ...s, buildings: [...s.buildings, { ...point, kind }] }).power;
}
