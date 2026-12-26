import { plantAt, plantSupport, cover, headroom, setPlantState } from './planting.js';
import { dimensions, changeSupport, grade, portable, settle, propHeight, stand } from './snapping.js';
import { elevation } from './design.js';
import { items, assembly, wall, roof, ground, floor, piece, planting, pitched } from './catalogue.js';
import { validPiece, validPlot, maxPlaced, homeSlots, originalSlots } from './contract.js';
export const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
export const angle = (v) => ((Math.round(v) % 360) + 360) % 360;
export const snap = (v, unit) => Math.round(v / unit) * unit;
export const defaultHeight = (i) =>
  i === 2354
    ? 178
    : items[i]?.type === 27
      ? 230
      : items[i]?.type === 17 || items[i]?.type === 32 || items[i]?.type === 33
        ? 158
        : items[i]?.type === 31
          ? 131
          : (i >= 288 && i < 320) || (i >= 320 && items[i].type <= 33)
            ? 8
            : roof(i)
              ? 300
              : i === 93 || i === 94
                ? 153
                : i === 95
                  ? 0
                  : i === 117 || (i >= 128 && i <= 135)
                    ? 168
                    : i === 115 || i === 116 || i === 119
                      ? 212
                      : i === 192
                        ? 50
                        : i === 126
                          ? 34
                          : i === 127
                            ? 99
                            : i >= 48 && i < 160 && !(i >= 120 && i <= 124)
                              ? 8
                              : 0;
export const newPiece = (i, f) => piece(i, 0, 0, 0, { f, y: defaultHeight(i) });
export function locate(draft, point, hit, plot, grid, move = -1, smart = true, keepLift = false) {
  if (!point) return null;
  const p = { ...draft },
    other = plot.items[hit?.id];
  if (smart && !keepLift && planting(p.i)) {
    setPlantState(p, false);
    if (other && other !== plot.items[move] && hit.point) {
      if (pitched(other.i)) {
        Object.assign(p, {
          x: Math.round(hit.point.x * 100),
          z: Math.round(hit.point.z * 100),
          f: other.f,
          y: other.y,
        });
        return {
          p,
          blocked: true,
          reason: 'Select this roof and choose Garden to make a flat planting surface',
        };
      }
      if (plantSupport(other.i)) {
        const result = plantAt(plot, p, other, hit.point, grid);
        // Fit freshly selected trees under the ceiling, keeping custom scales intact.
        if (result && move < 0 && p.w === 100 && p.d === 100 && p.h === 100) {
          const box = dimensions(p.i);
          const space = headroom(plot, p, plot.items.filter(cover));
          let scale = Math.floor((100 * (space - 0.08)) / box.top);
          if (other.i === 46)
            scale = Math.min(
              scale,
              Math.floor(Math.min(0.86 * other.w, 0.62 * other.d) / Math.max(box.w, box.d)),
            );
          if (scale < 100) {
            p.w = p.h = p.d = clamp(scale, 10, 100);
            result.guide += ' · Fitted';
          }
        }
        return result;
      }
      if (stand(other.i) || wall(other.i)) p.f = other.f;
    }
  }
  if (smart && move < 0 && wall(p.i) && p.i >= 7 && (!other || !wall(other.i))) {
    const index = plot.items.findIndex(
      (q) => q.f === p.f && wall(q.i) && Math.hypot(q.x - point.x * 100, q.z - point.z * 100) < 36,
    );
    if (index !== -1) return locate(draft, point, { id: index }, plot, grid, move, smart, keepLift);
  }
  if (smart && other && other.f === p.f && other !== plot.items[move]) {
    // Windows and doors include the surrounding plasterwork.
    if (wall(p.i) && wall(other.i) && move < 0 && p.i >= 7) {
      for (const key of ['x', 'y', 'z', 'f', 'r', 'w', 'd', 'h', 'plan', 'g'])
        if (key in other) p[key] = other[key];
      return { p, replace: hit.id };
    }
    if (((floor(p.i) && floor(other.i)) || (ground(p.i) && ground(other.i))) && move < 0) {
      for (const key of ['x', 'y', 'z', 'f', 'r', 'w', 'd', 'h', 'plan', 'g'])
        if (key in other) p[key] = other[key];
      return { p, replace: hit.id };
    }
    if (
      wall(other.i) &&
      ([93, 94, 117, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 192, 193, 194].includes(p.i) ||
        [17, 31, 32, 33].includes(items[p.i].type))
    ) {
      const rad = (other.r * Math.PI) / 180;
      const nx = Math.sin(rad),
        nz = Math.cos(rad),
        dx = hit.point.x * 100 - other.x,
        dz = hit.point.z * 100 - other.z;
      const side = dx * nx + dz * nz >= 0 ? 1 : -1,
        offset = side * (other.d * 0.1 + (p.i === 192 ? 23 : p.i === 93 || p.i === 94 ? 20 : 6));
      const along = clamp(snap(dx * nz - dz * nx, 5), -other.w, other.w);
      p.x = Math.round(other.x + nx * offset + nz * along);
      p.z = Math.round(other.z + nz * offset - nx * along);
      p.r = angle(other.r + (side === 1 ? 0 : 180));
      if (!validPiece(p)) return null;
      if (!keepLift) {
        p.y = defaultHeight(p.i) + other.y;
        if (p.i >= 192 && p.i <= 194 && !p.f)
          p.y -= Math.round(elevation(plot.land, p.x / 100, p.z / 100) * 100);
      }
      return validPiece(p) ? { p, guide: 'Wall face' } : null;
    }
    if (portable(p.i) && !keepLift && stand(other.i)) {
      point = hit.point;
      p.x = Math.round(point.x * 100);
      p.z = Math.round(point.z * 100);
      p.y = propHeight(plot, other, hit);
      if (!p.f && ['Landscape', 'Garden'].includes(items[p.i].category))
        p.y -= Math.round(elevation(plot.land, point.x, point.z) * 100);
      return validPiece(p) ? { p, guide: 'On ' + items[other.i].name.split(' · ')[0] } : null;
    }
  }
  const unit = grid ? (assembly(p.i) || ground(p.i) ? 100 : 25) : 5;
  p.x = snap(point.x * 100, unit);
  p.z = snap(point.z * 100, unit);
  if (!validPiece(p)) return null;
  if (!smart) return { p };
  const loc = settle(plot, p, move, { keepLift });
  if (planting(p.i) && !keepLift && p.f && loc.unsupported) {
    return {
      ...loc,
      blocked: true,
      reason: 'Tap a balcony, floor or deck · Turn off the magnet for free placement',
    };
  }
  return validPiece(loc.p) ? loc : null;
}
// Snapshots only cover the open plot. An edit cannot rewind the account record.
export class Studio {
  constructor(state) {
    this.state = state;
    this.histories = new Map();
    this.clear();
  }
  get plot() {
    return this.state.plots[this.state.active];
  }
  clear() {
    this.past = [];
    this.future = [];
  }
  switchHome(index, newPlot) {
    const s = this.state;
    if (!Number.isInteger(index) || index < 0 || index >= homeSlots) return false;
    if (newPlot) {
      if (index < originalSlots || s.plots[index] || !validPlot(newPlot)) return false;
      s.plots[index] = structuredClone(newPlot);
      this.histories.delete(index);
    }
    if (!s.plots[index]) return false;
    if (index === s.active) return true;
    this.histories.set(s.active, { past: this.past, future: this.future });
    s.active = index;
    if (index >= originalSlots) s.version = 2;
    const history = this.histories.get(index);
    this.histories.delete(index);
    this.past = history?.past || [];
    this.future = history?.future || [];
    return true;
  }
  edit(next, placed = 0) {
    if (!validPlot(next)) return false;
    this.past.push(this.plot);
    if (this.past.length > 400) this.past.shift();
    this.future = [];
    this.state.plots[this.state.active] = next;
    this.state.placed = Math.min(maxPlaced, this.state.placed + placed);
    return true;
  }
  place(index, p, placed = 0, smart = true) {
    if (!smart) return this.change(index, p, placed);
    const next = changeSupport(this.plot, index, p);
    return this.edit(
      p &&
        (!this.plot.items[index] ||
          this.plot.items[index].y !== p.y ||
          this.plot.items[index].x !== p.x ||
          this.plot.items[index].z !== p.z ||
          (items[p.i].suite && ['r', 'w', 'd', 'f'].some((k) => p[k] !== this.plot.items[index][k])))
        ? grade(next, [p])
        : next,
      placed,
    );
  }
  change(index, p, placed = 0) {
    const items = this.plot.items.slice();
    if (p) items[index] = p;
    else items.splice(index, 1);
    return this.edit({ ...this.plot, items }, placed);
  }
  rewind(forward = false) {
    const [take, put] = forward ? [this.future, this.past] : [this.past, this.future];
    if (!take.length) return false;
    put.push(this.plot);
    this.state.plots[this.state.active] = take.pop();
    return true;
  }
}
