const exact = (v, keys) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every(k => Object.hasOwn(v, k));
const integer = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
export const levelIds = ['reactor', 'glacier', 'foundry', 'void'];
export const fieldsFor = id => {
  if (!levelIds.includes(id)) throw Error('Unknown Pulsewing sector.');
  return id === 'reactor' ? { best: 'best', gates: 'gates', clears: 'clears' } : { best: id + 'Best', gates: id + 'Gates', clears: id + 'Clears' };
};
const fields = levelIds.flatMap(id => Object.values(fieldsFor(id)));
// Envelope schema 1 remains stable. Profile 2 adds independent sector records and resettable medals.
export const emptyState = () => ({ version: 2, records: Object.fromEntries(fields.map(k => [k, 0])), medals: Object.fromEntries(levelIds.map(id => [id, 0])) });
export function validState(s) {
  if (!s || ![1, 2].includes(s.version) || !exact(s, s.version === 1 ? ['version', 'records'] : ['version', 'records', 'medals'])) return false;
  const ids = s.version === 1 ? ['reactor'] : levelIds;
  if (!exact(s.records, ids.flatMap(id => Object.values(fieldsFor(id))))) return false;
  for (const id of ids) { const f = fieldsFor(id); if (!integer(s.records[f.best], 10_000_000) || !integer(s.records[f.gates], 40) || !integer(s.records[f.clears], 1_000_000)) return false; }
  return s.version === 1 || exact(s.medals, levelIds) && levelIds.every(id => integer(s.medals[id], 3) && (s.medals[id] === 0 || s.records[fieldsFor(id).clears] > 0));
}
export function normalize(s) {
  if (!validState(s)) throw Error('Unsupported Pulsewing records.');
  if (s.version === 2) return structuredClone(s);
  const next = emptyState(); Object.assign(next.records, s.records); next.medals.reactor = s.records.clears > 0 ? 1 : 0; return next;
}
export const canReplace = (previous, next) => !previous || previous.version <= next.version;
export const recordsFromState = s => ({ ...s.records });
export const mergeAllTime = (a = {}, b = {}) => Object.fromEntries(fields.map(k => [k, Math.max(a[k] ?? 0, b[k] ?? 0)]));
export function mergeRecords(chosen, other) {
  const a = normalize(chosen), b = normalize(other);
  return { version: 2, records: mergeAllTime(a.records, b.records), medals: Object.fromEntries(levelIds.map(id => [id, Math.max(a.medals[id], b.medals[id])])) };
}
