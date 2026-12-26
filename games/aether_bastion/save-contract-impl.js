// ../slop/functions/src/contracts/aether-bastion.js
var exact = (v, fields2) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === fields2.length && fields2.every((k) => Object.hasOwn(v, k));
var int = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
var maps = ["verdant", "ember", "glacier", "tempest", "dunes", "hollow", "coral", "clockwork", "astral"];
var recordSets = [maps.slice(0, 3), maps.slice(0, 6), maps];
var needs = { arcana: [], frost: ["arcana"], resonance: ["arcana"], tempest: ["frost"], meteor: ["resonance"], archmage: ["tempest", "meteor"], engineering: [], artillery: ["engineering"], optics: ["engineering"], railgun: ["artillery"], overdrive: ["optics"], automation: ["railgun", "overdrive"], venom: ["arcana"], corrosion: ["venom"], singularity: ["resonance"], permafrost: ["frost"], conductivity: ["tempest"], chronostasis: ["singularity", "frost"], combustion: ["engineering"], napalm: ["combustion"], relay: ["optics"], capacitors: ["relay"], shrapnel: ["artillery"], salvage: ["engineering"] };
var costs = { arcana: 1, frost: 2, resonance: 2, tempest: 3, meteor: 3, archmage: 4, engineering: 1, artillery: 2, optics: 2, railgun: 3, overdrive: 3, automation: 4, venom: 2, corrosion: 2, singularity: 3, permafrost: 2, conductivity: 2, chronostasis: 3, combustion: 2, napalm: 2, relay: 2, capacitors: 3, shrapnel: 2, salvage: 2 };
var towers = { sentry: null, ember: null, frost: "frost", mortar: "artillery", storm: "tempest", rail: "railgun", venom: "venom", void: "singularity", flame: "combustion", relay: "relay" };
var fields = [...maps, "wave"];
var emptyRecords = () => Object.fromEntries(fields.map((k) => [k, 0]));
var validRecords = (r) => recordSets.some((keys) => exact(r, [...keys, "wave"]) && keys.every((k) => int(r[k], 1e7))) && int(r.wave, 16);
var mergeAllTime = (a = {}, b = {}) => Object.fromEntries(fields.map((k) => [k, Math.max(a?.[k] ?? 0, b?.[k] ?? 0)]));
function validRun(r) {
  if (r === null) return true;
  if (!exact(r, ["map", "wave", "health", "gold", "insight", "research", "towers", "score", "status"]) || !maps.includes(r.map) || !int(r.wave, 16) || !int(r.health, 20) || !int(r.gold, 1e5) || !int(r.insight, 22) || !int(r.score, 1e7) || !["build", "won", "lost"].includes(r.status)) return false;
  if (r.status === "won" && (r.wave !== 16 || r.health === 0) || r.status === "lost" && (r.health !== 0 || r.wave === 16) || r.status === "build" && (r.health === 0 || r.wave === 16)) return false;
  if (!Array.isArray(r.research) || r.research.length > 24 || new Set(r.research).size !== r.research.length || !r.research.every((id) => Object.hasOwn(needs, id) && needs[id].every((p) => r.research.includes(p)))) return false;
  if (r.insight + r.research.reduce((n, id) => n + costs[id], 0) !== 2 + r.wave + Math.floor(r.wave / 8) * 2) return false;
  return Array.isArray(r.towers) && r.towers.length <= 12 && new Set(r.towers.map((t) => t?.pad)).size === r.towers.length && r.towers.every((t) => exact(t, ["pad", "type", "level"]) && int(t.pad, 11) && Object.hasOwn(towers, t.type) && (!towers[t.type] || r.research.includes(towers[t.type])) && int(t.level, 3) && t.level >= 1);
}
function validState(s) {
  return exact(s, ["version", "run", "records"]) && s.version === 1 && validRun(s.run) && validRecords(s.records) && (!s.run || s.records[s.run.map] >= s.run.score && s.records.wave >= s.run.wave);
}
function checkpoint(value, records = {}) {
  const result = { version: 1, run: structuredClone(value.run), records: mergeAllTime(value.records, records) };
  if (result.run) {
    result.records[result.run.map] = Math.max(result.records[result.run.map], result.run.score);
    result.records.wave = Math.max(result.records.wave, result.run.wave);
  }
  if (!validState(result)) throw new Error("Unsupported or invalid Aether Bastion checkpoint.");
  return result;
}
function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw new Error("Invalid Aether Bastion checkpoint.");
  return { ...structuredClone(chosen), records: mergeAllTime(chosen.records, other.records) };
}
var recordsFromState = (s) => ({ ...s.records });
export {
  checkpoint,
  emptyRecords,
  maps,
  mergeAllTime,
  mergeRecords,
  recordsFromState,
  validRecords,
  validRun,
  validState
};
