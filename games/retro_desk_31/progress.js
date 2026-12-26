// Only game records leave the simulator. User-created files belong to the local virtual drive.
export const limits = { mines: 480, solitaire: 52, freecell: 52, reversi: 64, wins: 999999 };
export const emptyState = () => ({ version: 1, best: { mines: 0, solitaire: 0, freecell: 0, reversi: 0, wins: 0 } });
const valid = (key, n) => Number.isSafeInteger(n) && n >= 0 && n <= limits[key];
const object = o => !!o && typeof o === 'object' && !Array.isArray(o);
export function validState(s) {
  return object(s) && s.version === 1 && Object.keys(s).length === 2 &&
    object(s.best) && Object.keys(s.best).length === Object.keys(limits).length &&
    Object.keys(limits).every(k => Object.hasOwn(s.best, k) && valid(k, s.best[k]));
}
export const canReplace = (old, next) => (!old || old.version === 1) && validState(next);
export function mergeAllTime(previous, candidate) {
  return Object.fromEntries(Object.keys(limits).map(k => [k,
    Math.max(...[previous, candidate].map(b => valid(k, b?.[k]) ? b[k] : 0))]));
}
export const recordsFromState = s => mergeAllTime(null, s?.best);
export const mergeRecords = (preferred, other) => ({ version: 1, best: mergeAllTime(preferred?.best, other?.best) });
