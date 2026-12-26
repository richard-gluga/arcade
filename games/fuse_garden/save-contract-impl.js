// ../slop/functions/src/contracts/fuse-garden.js
var exact = (v, fields) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === fields.length && fields.every((k) => Object.hasOwn(v, k));
var int = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
var stageCount = 21;
var characterIds = ["sprout", "ember", "miso", "nova", "puddle", "poppy"];
var emptyState = () => ({ version: 2, stars: { solo: Array(stageCount).fill(0), coop: Array(stageCount).fill(0) }, records: { solo: 0, coop: 0, stages: 0 }, resume: null });
var validRecords = (r) => exact(r, ["solo", "coop", "stages"]) && int(r.solo, 1e7) && int(r.coop, 1e7) && int(r.stages, stageCount);
var mergeAllTime = (a = {}, b = {}) => ({ solo: Math.max(a.solo ?? 0, b.solo ?? 0), coop: Math.max(a.coop ?? 0, b.coop ?? 0), stages: Math.max(a.stages ?? 0, b.stages ?? 0) });
function validState(s) {
  const count = s?.version === 1 ? 9 : s?.version === 2 ? stageCount : 0;
  if (!count || !exact(s, ["version", "stars", "records", "resume"]) || !validRecords(s.records) || s.records.stages > count || !exact(s.stars, ["solo", "coop"]) || !["solo", "coop"].every((mode) => Array.isArray(s.stars[mode]) && s.stars[mode].length === count && s.stars[mode].every((n) => int(n, 3)))) return false;
  if (s.resume === null) return true;
  const r = s.resume;
  return exact(r, ["stage", "mode", "score", "characters"]) && int(r.stage, count - 1) && ["solo", "coop"].includes(r.mode) && int(r.score, 1e7) && r.score <= s.records[r.mode] && Array.isArray(r.characters) && r.characters.length === 2 && r.characters.every((c) => characterIds.includes(c));
}
function normalize(s) {
  if (!validState(s)) throw Error("Unsupported Fuse Garden save.");
  const result = structuredClone(s);
  result.version = 2;
  for (const mode of ["solo", "coop"]) while (result.stars[mode].length < stageCount) result.stars[mode].push(0);
  return result;
}
var canReplace = (previous, next) => !previous || previous.version <= next.version;
function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error("Unsupported Fuse Garden save.");
  return { ...normalize(chosen), records: mergeAllTime(chosen.records, other.records) };
}
var recordsFromState = (s) => ({ ...s.records });
export {
  canReplace,
  characterIds,
  emptyState,
  mergeAllTime,
  mergeRecords,
  normalize,
  recordsFromState,
  stageCount,
  validRecords,
  validState
};
