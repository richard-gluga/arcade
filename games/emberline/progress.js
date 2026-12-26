// The browser saves the departure manifest. A fight never mutates it in place.
export const limits = { score: 10_000_000, wave: 12, combo: 999, rescues: 9999 };
function legacy() {
  return {
    version: 1,
    cinders: 0,
    tech: [0, 0, 0, 0, 0, 0],
    engine: 0,
    runs: 0,
    best: { score: 0, wave: 0, combo: 0, rescues: 0 },
    run: null,
  };
}
const career = () => ({ trade: 0, training: [0, 0, 0, 0], discovered: 0 });
export const manifest = () => ({
  routes: 0,
  report: { damage: 0, repaired: 0, stops: 0, passengers: 0, parts: 0, links: 0 },
});
export const emptyState = () => ({ ...legacy(), ...career(), version: 2 });
export function migrate(value) {
  if (!validState(value)) throw new TypeError('Unsupported crossing');
  const s = structuredClone(value);
  if (s.version === 1) {
    Object.assign(s, career(), { version: 2 });
    if (s.run) Object.assign(s.run, manifest());
  }
  return s;
}
const int = (x, max, min = 0) => Number.isSafeInteger(x) && x >= min && x <= max;
const keys = (obj, names) =>
  obj &&
  typeof obj === 'object' &&
  !Array.isArray(obj) &&
  Object.keys(obj).length === names.length &&
  names.every((k) => Object.hasOwn(obj, k));
const list = (a, min, max, check) => Array.isArray(a) && int(a.length, max, min) && Array.from(a).every(check);
function validCar(c, index) {
  return (
    keys(c, ['type', 'rank', 'path', 'hp']) &&
    int(c.type, 8) &&
    (index === 0) === (c.type === 0) &&
    int(c.rank, 5, 1) &&
    (c.rank < 3 ? c.path === 0 : int(c.path, 2, 1)) &&
    int(c.hp, 400, 1)
  );
}
export function validState(s) {
  const modern = s?.version === 2;
  if (modern && (!int(s.trade, 3) || !int(s.discovered, 31) || !list(s.training, 4, 4, (x) => int(x, 3))))
    return false;
  if (
    !keys(s, Object.keys(modern ? emptyState() : legacy())) ||
    (!modern && s.version !== 1) ||
    !int(s.cinders, 99999) ||
    !list(s.tech, 6, 6, (x) => int(x, 4)) ||
    !int(s.runs, 999999) ||
    !int(s.engine, 2) ||
    !keys(s.best, Object.keys(limits)) ||
    !Object.entries(limits).every(([k, n]) => int(s.best[k], n))
  )
    return false;
  const r = s.run;
  if (r === null) return true;
  if (
    modern &&
    (!int(r.routes, 15) ||
      !keys(r.report, Object.keys(manifest().report)) ||
      !int(r.report.links, 31) ||
      !int(r.report.stops, 48) ||
      !int(r.report.parts, 8) ||
      !int(r.report.passengers, 999) ||
      !int(r.report.damage, 1_000_000) ||
      !int(r.report.repaired, 1_000_000))
  )
    return false;
  return !!(
    keys(r, [
      'seed',
      'stage',
      'wave',
      'difficulty',
      'scrap',
      'score',
      'combo',
      'rescues',
      'cars',
      'relics',
      ...(modern ? ['routes', 'report'] : []),
    ]) &&
    int(r.seed, 0xffffffff) &&
    ['station', 'fight', 'draft'].includes(r.stage) &&
    int(r.wave, 12, 1) &&
    int(r.difficulty, 1) &&
    int(r.scrap, 99999) &&
    int(r.score, limits.score) &&
    int(r.combo, limits.combo) &&
    int(r.rescues, limits.rescues) &&
    list(r.cars, 3, 6, validCar) &&
    list(r.relics, 0, 3, (x) => int(x, 8)) &&
    new Set(r.relics).size === r.relics.length &&
    (r.stage !== 'draft' || [4, 7, 10].includes(r.wave)) &&
    r.relics.length === Math.floor((r.wave - 1) / 3) - Number(r.stage === 'draft')
  );
}
export const canReplace = (previous, next) =>
  validState(next) && (!previous || previous.version <= next.version);
export function mergeAllTime(a, b) {
  return Object.fromEntries(
    Object.entries(limits).map(([k, n]) => [k, Math.max(...[a, b].map((x) => (int(x?.[k], n) ? x[k] : 0)))]),
  );
}
export function recordsFromState(s) {
  return mergeAllTime(s?.best, s?.run && { ...s.run, wave: s.run.wave - 1 });
}
export function mergeRecords(preferred, other) {
  const base = validState(preferred) ? migrate(preferred) : emptyState();
  if (validState(other)) base.best = mergeAllTime(recordsFromState(base), recordsFromState(other));
  return base;
}
