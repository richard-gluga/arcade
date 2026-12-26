// ../slop/functions/src/contracts/scoring.js
function bestTupleRecord(a, b, { valid, mode, tuple }) {
  if (!valid(a)) return valid(b) ? structuredClone(b) : null;
  if (!valid(b)) return structuredClone(a);
  if (mode(a) !== mode(b)) throw new Error("Incompatible record modes.");
  const left = tuple(a), right = tuple(b);
  for (let i = 0; i < left.length; i++) {
    if (left[i] !== right[i]) return structuredClone(left[i] > right[i] ? a : b);
  }
  return structuredClone(a);
}

// ../slop/functions/src/contracts/neon-strike.js
var integer = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;
var object = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var keys = (v, fields) => object(v) && Object.keys(v).every((k) => fields.includes(k));
var exact = (v, fields) => keys(v, fields) && fields.every((k) => Object.hasOwn(v, k));
var ranks = { reactor: 5, cycler: 4, rack: 2, signature: 3, plating: 4, aegis: 3, capacitor: 3, repair: 2, thrusters: 3, tractor: 3, bounty: 3, ordnance: 2 };
var droneIds = ["wasp", "prism", "comet", "halo"];
var refits = ["overclock", "arc", "splitter", "drone", "crit", "glass", "aegis", "retaliation", "repair", "chrono", "graze", "salvager", "magnet", "nova", "echo", "burn", "rally", "barrier"];
var scoreMetric = Object.freeze({ id: "neon-strike/style-score", rules: 1, direction: "max", unit: "points", max: 1e9 });
var recordMode = (r) => `${r.ship}:${r.difficulty}:${r.depth}`;
function validRecord(r) {
  return exact(r, ["rules", "ship", "difficulty", "depth", "score", "rank", "won", "chain", "grazes", "hits", "novas", "timeMs"]) && r.rules === 1 && integer(r.ship, 0, 5) && ["easy", "normal", "hard"].includes(r.difficulty) && integer(r.depth, 1, 8) && integer(r.score, 1, scoreMetric.max) && ["S", "A", "B", "D"].includes(r.rank) && typeof r.won === "boolean" && r.won === (r.rank !== "D") && integer(r.chain, 0, 1e5) && integer(r.grazes, 0, 1e6) && integer(r.hits, 0, 1e5) && integer(r.novas, 0, 1e5) && integer(r.timeMs, 1, 864e5);
}
var recordRules = { valid: validRecord, mode: recordMode, tuple: (r) => [r.score, { S: 4, A: 3, B: 2, D: 1 }[r.rank], -r.hits, -r.novas, r.chain, r.grazes, -r.timeMs] };
var betterRecord = (a, b) => bestTupleRecord(a, b, recordRules);
function validProgress(p) {
  return exact(p, ["version", "credits", "lifetime", "flights", "wins", "highest", "ships", "discovered", "drones", "droneLoadouts"]) && [1, 2].includes(p.version) && ["credits", "lifetime", "flights", "wins"].every((k) => integer(p[k], 0, 99999999)) && integer(p.highest, 1, 8) && Array.isArray(p.ships) && p.ships.length === (p.version === 1 ? 3 : 6) && p.ships.every((s) => keys(s, Object.keys(ranks)) && Object.entries(s).every(([k, v]) => integer(v, 0, ranks[k]))) && Array.isArray(p.discovered) && p.discovered.length <= refits.length && new Set(p.discovered).size === p.discovered.length && p.discovered.every((id) => refits.includes(id)) && keys(p.drones, droneIds) && Object.values(p.drones).every((n) => integer(n, 0, 3)) && Array.isArray(p.droneLoadouts) && p.droneLoadouts.length === p.ships.length && p.droneLoadouts.every((id) => id === null || droneIds.includes(id) && p.drones[id] > 0);
}
function validState(s) {
  return exact(s, ["version", "profile", "best", "records"]) && s.version === 1 && validProgress(s.profile) && integer(s.best, 0, scoreMetric.max) && exact(s.records, ["version", "records"]) && s.records.version === 1 && object(s.records.records) && Object.keys(s.records.records).length <= s.profile.ships.length * 24 && Object.entries(s.records.records).every(([key, r]) => validRecord(r) && r.ship < s.profile.ships.length && key === recordMode(r));
}
function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw new Error("Invalid record snapshot.");
  const result = structuredClone(chosen);
  result.best = Math.max(chosen.best, other.best);
  for (const [key, record] of Object.entries(other.records.records)) result.records.records[key] = betterRecord(result.records.records[key], record);
  if (result.profile.version === 1 && Object.values(result.records.records).some((r) => r.ship >= 3)) {
    result.profile.version = 2;
    result.profile.ships.push({}, {}, {});
    result.profile.droneLoadouts.push(null, null, null);
  }
  return result;
}
var recordsFromState = (s) => ({ best: Math.max(s.best, ...Object.values(s.records.records).map((r) => r.score)) });
var mergeAllTime = (a = {}, b = {}) => ({ best: Math.max(a.best ?? 0, b.best ?? 0) });
export {
  betterRecord,
  mergeAllTime,
  mergeRecords,
  recordMode,
  recordsFromState,
  scoreMetric,
  validProgress,
  validRecord,
  validState
};
