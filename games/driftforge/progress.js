// A hold, its locked-in sale value and its flight plan form a single save choice.
export const limits = { earned: 1_000_000_000, haul: 10_000_000, tons: 10_000_000, surveys: 4000 };
export const rockCount = 88;
export const span = 3600;
export const missions = 72;
export const stageCount = (id) => (id === missions ? 1 : id === 0 ? 2 : id < 3 ? 4 : id < 18 ? 5 : 6);
export function freshFront() {
  return {
    ratings: Array(missions).fill(0),
    gear: [0, 0, 0, 0],
    cores: 0,
    kills: 0,
    weapon: 0,
    heat: 0,
    job: null,
  };
}
export function unlockedMission(front) {
  const n = front.ratings.indexOf(0);
  return n < 0 ? missions : n;
}
export function emptyState() {
  return {
    version: 2,
    front: freshFront(),
    credits: 250,
    ship: 0,
    fleet: 1,
    parts: [0, 0, 0, 0],
    world: 0,
    unlocked: 0,
    signals: 0,
    cycle: 0,
    contract: 0,
    progress: 0,
    cargo: [0, 0, 0],
    value: [0, 0, 0],
    active: false,
    x: 0,
    y: 0,
    replacements: Array(rockCount).fill(0),
    best: { earned: 0, haul: 0, tons: 0, surveys: 0 },
  };
}
export const capacity = (s) => 24 + 8 * s.parts[1] + [0, 24, 12][s.ship] + (s.signals & 4 ? 8 : 0);
export const load = (s) => s.cargo.reduce((a, b) => a + b, 0);
const integer = (n, max, min = 0) => Number.isSafeInteger(n) && n >= min && n <= max;
const exact = (o, schema) =>
  !!o &&
  typeof o === 'object' &&
  !Array.isArray(o) &&
  Object.keys(o).length === Object.keys(schema).length &&
  Object.keys(schema).every((k) => Object.hasOwn(o, k));
const array = (v, n, max) =>
  Array.isArray(v) && v.length === n && Array.from(v).every((x) => integer(x, max));
export const maxHull = (s) => 100 + 12 * s.front.gear[1] + (s.ship === 1 ? 35 : 0);
export function newJob(id, hp) {
  return {
    id,
    leg: 0,
    phase: id === missions ? 'hail' : 'flight',
    hp,
    pot: 0,
    risk: false,
    risks: 0,
    retries: 0,
  };
}
function validFront(s) {
  const p = s.front;
  if (
    !exact(p, freshFront()) ||
    !array(p.ratings, missions, 3) ||
    !array(p.gear, 4, 10) ||
    !integer(p.cores, 99999) ||
    !integer(p.kills, 9999999) ||
    !integer(p.heat, 9) ||
    !integer(p.weapon, 2)
  )
    return false;
  const unlocked = unlockedMission(p);
  if (p.ratings.slice(unlocked).some(Boolean) || unlocked < [0, 2, 6][p.weapon]) return false;
  const j = p.job;
  if (j === null) return true;
  if (
    !s.active ||
    !exact(j, newJob(0, 1)) ||
    !integer(j.id, missions) ||
    !integer(j.hp, maxHull(s), 1) ||
    !integer(j.pot, 10000000) ||
    typeof j.risk !== 'boolean' ||
    !integer(j.leg, stageCount(j.id) - 1) ||
    !integer(j.risks, j.leg) ||
    !integer(j.retries, 9999)
  )
    return false;
  if (j.id === missions) return load(s) > 0 && ['hail', 'flight'].includes(j.phase) && !j.risk && j.pot === 0;
  return (
    j.id <= unlocked &&
    load(s) === 0 &&
    ['flight', 'choice', 'retry'].includes(j.phase) &&
    (j.phase !== 'choice' || j.leg > 0) &&
    (!j.risk || j.leg > 0)
  );
}
export function upgradeState(state) {
  if (!validState(state)) return emptyState();
  const s = structuredClone(state);
  if (s.version === 1) {
    s.version = 2;
    s.front = freshFront();
  }
  return s;
}
export function validState(s) {
  const schema = emptyState();
  if (s?.version === 1) delete schema.front;
  return (
    exact(s, schema) &&
    (s.version === 1 || s.version === 2) &&
    integer(s.credits, limits.earned) &&
    integer(s.ship, 2) &&
    integer(s.fleet, 7) &&
    !!(s.fleet & 1) &&
    !!(s.fleet & (1 << s.ship)) &&
    array(s.parts, 4, 5) &&
    integer(s.unlocked, 3) &&
    integer(s.world, s.unlocked) &&
    integer(s.signals, (2 << s.unlocked) - 1) &&
    integer(s.cycle, 999) &&
    integer(s.contract, 999999) &&
    integer(s.progress, 999) &&
    array(s.cargo, 3, 96) &&
    load(s) <= capacity(s) &&
    array(s.value, 3, limits.haul) &&
    s.value.every((n, i) => !!n === !!s.cargo[i]) &&
    typeof s.active === 'boolean' &&
    (s.active || !load(s)) &&
    integer(s.x, span / 2, -span / 2) &&
    integer(s.y, span / 2, -span / 2) &&
    array(s.replacements, rockCount, 999999) &&
    exact(s.best, limits) &&
    Object.entries(limits).every(([k, v]) => integer(s.best[k], v)) &&
    (s.version === 1 || validFront(s))
  );
}
export function mergeAllTime(a, b) {
  return Object.fromEntries(
    Object.entries(limits).map(([k, n]) => [
      k,
      Math.max(...[a, b].map((o) => (integer(o?.[k], n) ? o[k] : 0))),
    ]),
  );
}
export const recordsFromState = (s) => mergeAllTime(s?.best, null);
export const canReplace = (old, next) =>
  validState(next) && (!old || old.version === 1 || (old.version === 2 && next.version === 2));
export function mergeRecords(preferred, other) {
  const s = upgradeState(preferred);
  if (validState(other)) s.best = mergeAllTime(s.best, other.best);
  return s;
}
