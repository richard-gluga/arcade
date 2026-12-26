// ../../functions/src/contracts/moss-marble.js
var exact = (v, keys) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every((k) => Object.hasOwn(v, k));
var int = (v) => Number.isSafeInteger(v) && v >= 0 && v <= 1e6;
var emptyState = () => ({ version: 1, started: false, mode: "solo", difficulty: "warden", human: "w", moves: [], result: null, assisted: false, records: { wins: 0, sageWins: 0 } });
var validRecords = (r) => exact(r, ["wins", "sageWins"]) && int(r.wins) && int(r.sageWins) && r.sageWins <= r.wins;
function validState(s) {
  if (!exact(s, ["version", "started", "mode", "difficulty", "human", "moves", "result", "assisted", "records"]) || s.version !== 1 || typeof s.started !== "boolean" || !["solo", "local"].includes(s.mode) || !["sprout", "warden", "sage"].includes(s.difficulty) || !["w", "b"].includes(s.human) || typeof s.assisted !== "boolean" || !validRecords(s.records)) return false;
  if (!Array.isArray(s.moves) || s.moves.length > 512 || !s.moves.every((m) => typeof m === "string" && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m))) return false;
  if (!s.started && (s.moves.length || s.result !== null)) return false;
  return s.result === null || exact(s.result, ["winner", "reason"]) && [null, "w", "b"].includes(s.result.winner) && ["checkmate", "stalemate", "material", "repetition", "fifty-move", "resigned", "move-limit"].includes(s.result.reason) && (["checkmate", "resigned"].includes(s.result.reason) ? s.result.winner !== null : s.result.winner === null);
}
var recordsFromState = (s) => ({ ...s.records });
var mergeAllTime = (a = {}, b = {}) => ({ wins: Math.max(a.wins ?? 0, b.wins ?? 0), sageWins: Math.max(a.sageWins ?? 0, b.sageWins ?? 0) });
function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error("Unsupported chess checkpoint.");
  return { ...structuredClone(chosen), records: mergeAllTime(chosen.records, other.records) };
}
export {
  emptyState,
  mergeAllTime,
  mergeRecords,
  recordsFromState,
  validRecords,
  validState
};
