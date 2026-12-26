const exact = (v, keys) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every(k => Object.hasOwn(v, k));
const integer = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
export const evolutionIds = ['hydra', 'ouroboros', 'conductor', 'second-life'];
export const upgradeIds = ['capacitor', 'efficient', 'magnet', 'resonance', 'shield', 'pulse', ...evolutionIds];
// Envelope schema 1 remains stable. Profile 2 records evolutions and spent lives.
export const emptyState = () => ({ version: 2, records: { circuit: 0, endless: 0, sectors: 0 }, run: null });
export const validRecords = r => exact(r, ['circuit', 'endless', 'sectors']) && integer(r.circuit, 10_000_000) && integer(r.endless, 10_000_000) && integer(r.sectors, 99);
export function validRun(r, version = 2) {
  const ids = version === 1 ? upgradeIds.slice(0, 6) : upgradeIds;
  return r === null || exact(r, ['mode', 'sector', 'score', 'upgrades', ...(version === 2 ? ['secondLifeUsed'] : [])]) && ['circuit', 'endless'].includes(r.mode) && integer(r.sector, r.mode === 'circuit' ? 8 : 99) && r.sector > 0 && integer(r.score, 10_000_000) && Array.isArray(r.upgrades) && r.upgrades.length <= Math.min(version === 1 ? 11 : 15, r.sector - 1) && r.upgrades.every(id => ids.includes(id)) && ids.every(id => r.upgrades.filter(v => v === id).length <= (id === 'shield' || evolutionIds.includes(id) ? 1 : 2)) && (version === 1 || typeof r.secondLifeUsed === 'boolean' && (!r.secondLifeUsed || r.upgrades.includes('second-life')));
}
export const validState = s => exact(s, ['version', 'records', 'run']) && [1, 2].includes(s.version) && validRecords(s.records) && validRun(s.run, s.version);
export function normalize(s) {
  if (!validState(s)) throw Error('Unsupported Circuit Serpent checkpoint.');
  return { ...structuredClone(s), version: 2, run: s.run ? { ...structuredClone(s.run), secondLifeUsed: s.run.secondLifeUsed ?? false } : null };
}
export const canReplace = (previous, next) => !previous || previous.version <= next.version;
export const recordsFromState = s => ({ ...s.records });
export const mergeAllTime = (a = {}, b = {}) => Object.fromEntries(Object.keys(emptyState().records).map(k => [k, Math.max(a[k] ?? 0, b[k] ?? 0)]));
export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error('Unsupported Circuit Serpent checkpoint.');
  return { ...normalize(chosen), records: mergeAllTime(chosen.records, other.records) };
}
