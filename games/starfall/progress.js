const exact = (v, keys) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every(k => Object.hasOwn(v, k));
const integer = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
export const upgradeIds = ['damage', 'rate', 'hull', 'thrusters', 'magnet', 'wing', 'reactor', 'repair'];
// Shared pure rules: this file is also the server's exact save contract.
export const modules = {
  damage: { parent: null, max: 3, cost: 120, data: 1, weight: 2 },
  rate: { parent: 'damage', max: 3, cost: 180, data: 2, weight: 2 },
  wing: { parent: 'rate', max: 2, cost: 320, data: 4, weight: 5 },
  hull: { parent: null, max: 2, cost: 120, data: 1, weight: 1 },
  shield: { parent: 'hull', max: 3, cost: 180, data: 2, weight: 1 },
  reactor: { parent: 'shield', max: 3, cost: 240, data: 4, weight: 1.5 },
  thrusters: { parent: null, max: 3, cost: 120, data: 1, weight: 1 },
  magnet: { parent: 'thrusters', max: 3, cost: 160, data: 2, weight: .5 },
  signature: { parent: 'magnet', max: 3, cost: 280, data: 4, weight: 2 },
};
export const emptyFit = () => Object.fromEntries(Object.keys(modules).map(id => [id, 0]));
export const emptyHangar = () => ({ credits: 240, data: 2, researched: Object.fromEntries(Object.keys(modules).map(id => [id, false])), levels: emptyFit() });
export const emptyState = () => ({ version: 3, records: { campaign: 0, endless: 0, waves: 0 }, hangar: emptyHangar(), run: null });
export const validFit = fit => exact(fit, Object.keys(modules)) && Object.entries(modules).every(([id, m]) => integer(fit[id], m.max));
export function validHangar(h) {
  return exact(h, ['credits', 'data', 'researched', 'levels']) && integer(h.credits, 1000000) && integer(h.data, 9999) && validFit(h.levels) && exact(h.researched, Object.keys(modules)) && Object.entries(modules).every(([id, m]) => typeof h.researched[id] === 'boolean' && (!h.researched[id] || !m.parent || h.researched[m.parent]) && (!h.levels[id] || h.researched[id]));
}
export const moduleCost = (h, id) => Object.hasOwn(modules, id) ? modules[id].cost * (1 + h.levels[id]) : Infinity;
export function researchModule(h, id) {
  if (!validHangar(h) || !Object.hasOwn(modules, id)) return null;
  const m = modules[id];
  if (h.researched[id] || h.data < m.data || m.parent && !h.researched[m.parent]) return null;
  const next = structuredClone(h); next.data -= m.data; next.researched[id] = true; return next;
}
export function buyModule(h, id) {
  if (!validHangar(h) || !Object.hasOwn(modules, id) || !h.researched[id] || h.levels[id] >= modules[id].max || h.credits < moduleCost(h, id)) return null;
  const next = structuredClone(h); next.credits -= moduleCost(h, id); next.levels[id]++; return next;
}
export const waveReward = wave => ({ credits: 90 + Math.min(wave, 24) * 15 + (wave % 4 === 0 ? 120 : 0), data: wave % 4 === 0 ? 3 : 1 });
export function validState(s) {
  if (!s || ![1, 2, 3].includes(s.version) || !exact(s, s.version === 3 ? ['version', 'records', 'run', 'hangar'] : ['version', 'records', 'run']) || !exact(s.records, ['campaign', 'endless', 'waves'])) return false;
  if (!integer(s.records.campaign, 10000000) || !integer(s.records.endless, 10000000) || !integer(s.records.waves, 99)) return false;
  if (s.version === 3 && !validHangar(s.hangar)) return false;
  if (s.run === null) return true;
  const r = s.run;
  const keys = ['mode', 'wave', 'score', 'hull', 'upgrades', ...(s.version >= 2 ? ['ship', 'seed', 'source'] : []), ...(s.version === 3 ? ['phase', 'fit'] : [])];
  if (!exact(r, keys) || !['campaign', 'endless'].includes(r.mode) || !integer(r.wave, r.mode === 'campaign' ? 12 : 99) || r.wave < 1 || !integer(r.score, 10000000) || !integer(r.hull, s.version === 3 ? 12 : 10) || r.hull < 1 || !exact(r.upgrades, upgradeIds)) return false;
  if (s.version >= 2 && (!['wayfarer', 'wraith', 'bulwark'].includes(r.ship) || !integer(r.seed, 4294967295) || r.seed < 1 || !['free', 'daily', 'shared'].includes(r.source))) return false;
  if (s.version === 3 && (!['flight', 'dock'].includes(r.phase) || !validFit(r.fit) || Object.keys(modules).some(id => r.fit[id] > s.hangar.levels[id]) || r.phase === 'dock' && r.wave === (r.mode === 'campaign' ? 12 : 99))) return false;
  const baseHull = s.version === 1 ? 5 : { wayfarer: 5, wraith: 4, bulwark: 6 }[r.ship];
  const limits = [4, 4, 4, 3, 3, 2, 3, 99];
  return upgradeIds.every((id, i) => integer(r.upgrades[id], limits[i])) && r.hull <= baseHull + r.upgrades.hull + (r.fit?.hull || 0) && Object.values(r.upgrades).reduce((a, b) => a + b, 0) <= r.wave - 1;
}
export function normalize(s) {
  if (!validState(s)) throw Error('Unsupported Starfall progress.');
  const next = structuredClone(s); next.version = 3;
  if (s.version === 1 && next.run) Object.assign(next.run, { ship: 'wayfarer', seed: 731941, source: 'free' });
  if (s.version < 3) { next.hangar = emptyHangar(); if (next.run) Object.assign(next.run, { phase: 'flight', fit: emptyFit() }); }
  return next;
}
export const canReplace = (previous, next) => !previous || previous.version <= next.version;
export const recordsFromState = s => ({ ...s.records });
export const mergeAllTime = (a = {}, b = {}) => Object.fromEntries(['campaign', 'endless', 'waves'].map(k => [k, Math.max(a[k] ?? 0, b[k] ?? 0)]));
export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error('Unsupported Starfall progress.');
  return { ...normalize(chosen), records: mergeAllTime(chosen.records, other.records) };
}
