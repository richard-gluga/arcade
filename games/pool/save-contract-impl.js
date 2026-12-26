// ../slop/functions/src/contracts/pool.js
var object = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var exact = (v, fields) => object(v) && Object.keys(v).length === fields.length && fields.every((k) => Object.hasOwn(v, k));
var integer = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
var text = (v, max) => typeof v === "string" && v.length > 0 && v.length <= max && !/[\u0000-\u001f<>]/.test(v);
var bool = (v) => typeof v === "boolean";
var nullableText = (v, max) => v === null || text(v, max);
var totals = ["wins", "titles", "earnings"];
var limit = { wins: 1e6, titles: 1e6, earnings: 1e12 };
var metrics = Object.freeze({ wins: "Most career wins", titles: "Most career titles", earnings: "Highest career prize money" });
var validRecords = (r) => exact(r, totals) && totals.every((k) => integer(r[k], limit[k]));
var mergeAllTime = (a = {}, b = {}) => Object.fromEntries(totals.map((k) => [k, Math.max(a?.[k] ?? 0, b?.[k] ?? 0)]));
var events = ["The Club Open", "Metropolitan Masters", "The Baize Championship"];
function validMatch(m) {
  const fields = ["practice", "turn", "groups", "isBreak", "shots", "completed", "opponent"];
  if (!object(m) || !bool(m.completed) || !exact(m, m.completed ? [...fields, "winner", "foul", "result"] : fields)) return false;
  if (!bool(m.practice) || !["human", "ai"].includes(m.turn) || !bool(m.isBreak) || !integer(m.shots, 1e6) || !text(m.opponent, 40) || !exact(m.groups, ["human", "ai"])) return false;
  if (![[null, null], ["solids", "stripes"], ["stripes", "solids"]].some(([a, b]) => m.groups.human === a && m.groups.ai === b)) return false;
  if (!m.completed) return true;
  const r = m.result;
  return ["human", "ai"].includes(m.winner) && nullableText(m.foul, 120) && exact(r, ["won", "title", "detail", "prize", "next", "practice", "foul"]) && r.won === (m.winner === "human") && text(r.title, 100) && text(r.detail, 200) && [0, 1e3, 5e3, 12e3].includes(r.prize) && bool(r.next) && r.practice === m.practice && r.foul === m.foul;
}
function validProgress(p) {
  if (!exact(p, ["version", "profile", "career", "tournament", "match", "balls", "placement"]) || p.version !== 1) return false;
  if (!exact(p.profile, ["name", "avatar"]) || !text(p.profile.name, 24) || !p.profile.name.trim() || !["male", "female"].includes(p.profile.avatar)) return false;
  const c = p.career;
  if (!exact(c, ["wins", "losses", "earnings", "titles", "history"]) || !totals.every((k) => integer(c[k], limit[k])) || !integer(c.losses, 1e6) || c.titles > c.wins || !Array.isArray(c.history) || c.history.length > 20) return false;
  if (!c.history.every((h) => exact(h, ["event", "result", "prize", "date"]) && events.includes(h.event) && ["Champion", "Final", "Semifinal", "Quarterfinal"].includes(h.result) && [0, 1e3, 5e3, 12e3].includes(h.prize) && integer(h.date, 41024448e5))) return false;
  const t = p.tournament;
  if (t !== null && (!exact(t, ["id", "round"]) || !["club", "city", "championship"].includes(t.id) || !integer(t.round, t.id === "club" ? 1 : 2))) return false;
  return validMatch(p.match) && bool(p.placement) && (!p.placement || p.match.turn === "human") && Array.isArray(p.balls) && p.balls.length === 16 && p.balls.every((b, id) => exact(b, ["id", "x", "z", "vx", "vz", "side", "roll", "active"]) && b.id === id && Number.isFinite(b.x) && Math.abs(b.x) <= 2.2 && Number.isFinite(b.z) && Math.abs(b.z) <= 1.2 && bool(b.active) && ["vx", "vz", "side", "roll"].every((k) => b[k] === 0));
}
function validState(s) {
  return exact(s, ["version", "progress", "records"]) && s.version === 1 && validProgress(s.progress) && validRecords(s.records) && totals.every((k) => s.records[k] >= s.progress.career[k]);
}
function checkpoint(progress, records = {}) {
  const p = structuredClone(progress);
  if (!p?.balls?.every((b) => b.vx === 0 && b.vz === 0)) throw new Error("Wait for the Pool table to settle.");
  for (const b of p.balls) b.side = b.roll = 0;
  const state = { version: 1, progress: p, records: mergeAllTime(records, p.career) };
  if (!validState(state)) throw new Error("Unsupported or invalid Pool save.");
  return state;
}
function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw new Error("Invalid Pool snapshot.");
  return { ...structuredClone(chosen), records: mergeAllTime(chosen.records, other.records) };
}
var recordsFromState = (s) => mergeAllTime(s.records, s.progress.career);
export {
  checkpoint,
  mergeAllTime,
  mergeRecords,
  metrics,
  recordsFromState,
  validProgress,
  validRecords,
  validState
};
