// Slots 1–3 retain their original snapshot. Each added home has a separate
// revision and size budget. Positions are centimetres,
// rotations are degrees and scale factors are percentages. IDs are append-only.
export const originalSlots = 3;
export const homeSlots = 8;
export const homeSlotId = (index) => 'home-' + (index + 1);
export const capacity = 1200;
export const catalogueSize = 2368;
export const maxPlaced = 1_000_000;
const int = (n, lo, hi) => Number.isSafeInteger(n) && n >= lo && n <= hi;
const shape = (obj, keys, extra = []) =>
  obj &&
  typeof obj === 'object' &&
  !Array.isArray(obj) &&
  Object.keys(obj).every((k) => keys.includes(k) || extra.includes(k)) &&
  keys.every((k) => Object.hasOwn(obj, k));
export function validPiece(p) {
  return (
    shape(p, ['i', 'x', 'z', 'y', 'r', 'w', 'd', 'h', 'c', 'f'], ['m', 'g', 'v', 'l', 'detail', 'plan']) &&
    (p.detail === undefined ||
      (typeof p.detail === 'string' &&
        /^(?:[0-9a-f]{5}){1,600}$/.test(p.detail) &&
        p.detail.match(/...../g).every((v) => parseInt(v.slice(3), 16) <= 240))) &&
    (p.m === undefined ||
      (typeof p.m === 'string' &&
        /^(?:[0-9a-f]{2}){1,6}$/.test(p.m) &&
        p.m.match(/../g).every((v) => parseInt(v, 16) <= 240))) &&
    (p.g === undefined || int(p.g, 1, capacity)) &&
    (p.v === undefined || int(p.v, 0, 3)) &&
    (p.l === undefined || int(p.l, 0, 200)) &&
    (p.plan === undefined ||
      ([24, 25, 26, 27, 28, 29, 30, 31, 35, 36, 256].includes(p.i) &&
        typeof p.plan === 'string' &&
        /^(?:[0-9a-f]{8}){3,64}$/.test(p.plan) &&
        p.plan.match(/..../g).every((v) => parseInt(v, 16) <= 8000))) &&
    int(p.i, 0, catalogueSize - 1) &&
    int(p.x, -2000, 2000) &&
    int(p.z, -2000, 2000) &&
    int(p.y, -300, 1500) &&
    int(p.r, 0, 359) &&
    int(p.f, -1, 2) &&
    int(p.c, -1, 0xffffff) &&
    [p.w, p.d, p.h].every((n) => int(n, 10, 600))
  );
}
export const householdLimit = 12;
export function validMember(m) {
  return (
    shape(m, ['name', 'kind', 'tone', 'hair', 'style', 'colour', 'trait']) &&
    typeof m.name === 'string' &&
    m.name.length <= 20 &&
    m.name.trim().length > 0 &&
    !/[\u0000-\u001f\u007f]/.test(m.name) &&
    int(m.kind, 0, 11) &&
    int(m.tone, 0, 7) &&
    int(m.hair, 0, 7) &&
    int(m.style, 0, 7) &&
    int(m.colour, 0, 11) &&
    int(m.trait, 0, m.kind >= 4 ? 4 : 9)
  );
}
export function validPlot(p) {
  return (
    shape(
      p,
      ['name', 'items', 'light'],
      ['site', 'weather', 'season', 'clock', 'pace', 'pet', 'land', 'rise', 'household'],
    ) &&
    (p.household === undefined ||
      (Array.isArray(p.household) &&
        p.household.length + (p.pet ? 1 : 0) <= householdLimit &&
        p.household.every(validMember))) &&
    Object.entries({ site: 8, weather: 8, season: 3, clock: 1439, pace: 3, pet: 2 }).every(
      ([key, max]) => p[key] === undefined || int(p[key], 0, max),
    ) &&
    (p.rise === undefined ||
      (Array.isArray(p.rise) && p.rise.length === 4 && p.rise.every((v) => int(v, 180, 550)))) &&
    (p.land === undefined || (typeof p.land === 'string' && /^(?:[0-9a-f]{2}[0-8]){1681}$/.test(p.land))) &&
    typeof p.name === 'string' &&
    p.name.length <= 32 &&
    p.name.trim().length > 0 &&
    !/[\u0000-\u001f]/.test(p.name) &&
    int(p.light, 0, 3) &&
    Array.isArray(p.items) &&
    p.items.length <= capacity &&
    p.items.every(validPiece) &&
    JSON.stringify(p).length <= 171000
  );
}
export function validState(s) {
  return !!(
    shape(s, ['version', 'active', 'plots', 'placed']) &&
    (s.version === 1 || s.version === 2) &&
    int(s.active, 0, (s.version === 1 ? originalSlots : homeSlots) - 1) &&
    int(s.placed, 0, maxPlaced) &&
    Array.isArray(s.plots) &&
    s.plots.length === originalSlots &&
    s.plots.every(validPlot)
  );
}
// Only the selected slot index changes format. Never let an older build
// replace progress after the player has opened an additional home.
export const canReplace = (old, next) =>
  validState(next) && (!old || old.version === 1 || (old.version === 2 && next.version === 2));
export const validHome = (s) => !!(shape(s, ['version', 'plot']) && s.version === 1 && validPlot(s.plot));
export const canReplaceHome = (old, next) => (!old || old.version === 1) && validHome(next);
export function mergeAllTime(a, b) {
  return { placed: Math.max(...[a, b].map((v) => (int(v?.placed, 0, maxPlaced) ? v.placed : 0))) };
}
export const recordsFromState = (s) => mergeAllTime(null, s);
export const mergeRecords = (preferred, other) => ({
  ...preferred,
  version: Math.max(preferred.version, other?.version ?? 1),
  ...mergeAllTime(preferred, other),
});
