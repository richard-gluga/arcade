// ../slop/functions/src/contracts/neon-stack-journey.js
var journeyStages = Object.freeze([
  Object.freeze({ id: "circuit", score: 3e3, metric: "lines", target: 10 }),
  Object.freeze({ id: "aurora", score: 7e3, metric: "multiClears", target: 4 }),
  Object.freeze({ id: "solar", score: 12e3, metric: "tetrises", target: 2 })
]);
var createJourney = (stage = 1, startScore = 0, startLines = 0, entryStage = 1) => ({ stage, entryStage, startScore, startLines, multiClears: 0, tetrises: 0, completed: false, extended: false });
function journeyGoals(run) {
  const j = run.journey, s = journeyStages[j.stage - 1];
  return [{ metric: "score", value: run.score - j.startScore, target: s.score }, { metric: s.metric, value: s.metric === "lines" ? run.lines - j.startLines : j[s.metric], target: s.target }];
}
var journeyComplete = (run) => journeyGoals(run).every((g) => g.value >= g.target);
var int = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;
function validJourney(j, run) {
  const keys = ["stage", "startScore", "startLines", "multiClears", "tetrises", "completed", "extended"];
  if (run.version >= 4) keys.push("entryStage");
  if (!j || typeof j !== "object" || Array.isArray(j) || Object.keys(j).length !== keys.length || !keys.every((k) => Object.hasOwn(j, k))) return false;
  if (!int(j.stage, 1, 3) || !int(j.startScore, 0, run.score) || !int(j.startLines, 0, run.lines) || !int(j.multiClears, 0, 5e5) || !int(j.tetrises, 0, 25e4) || typeof j.completed !== "boolean" || typeof j.extended !== "boolean") return false;
  if (j.multiClears < j.tetrises || 2 * (j.multiClears - j.tetrises) + 4 * j.tetrises > run.lines - j.startLines) return false;
  const entryStage = run.version >= 4 ? j.entryStage : 1;
  if (!int(entryStage, 1, j.stage)) return false;
  const preceding = journeyStages.slice(entryStage - 1, j.stage - 1);
  const minimumScore = preceding.reduce((sum, s) => sum + s.score, 0);
  const minimumLines = preceding.reduce((sum, s) => sum + s.target * (s.metric === "multiClears" ? 2 : s.metric === "tetrises" ? 4 : 1), 0);
  if (j.stage === entryStage ? j.startScore !== 0 || j.startLines !== 0 : j.startScore < minimumScore || j.startLines < minimumLines) return false;
  if (j.completed && !journeyComplete(run) || j.extended && !j.completed) return false;
  if (run.status === "cleared" && !j.completed || run.status === "paused" && j.completed && !j.extended) return false;
  return run.status !== "won" || j.stage === 3 && j.completed;
}

// ../slop/functions/src/contracts/neon-stack.js
var pieces = ["I", "O", "T", "S", "Z", "J", "L"];
var classicModes = ["marathon", "sprint", "ultra"];
var modes = [...classicModes, "journey"];
var exact = (v, keys) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every((k) => Object.hasOwn(v, k));
var int2 = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;
var time = (n) => Number.isFinite(n) && n >= 0 && n <= 6048e5;
var piece = (p) => pieces.includes(p);
var validBests = (b) => (exact(b, modes) || exact(b, classicModes)) && Object.values(b).every((n) => int2(n, 0, 1e9));
function validBoost(b) {
  if (!exact(b, ["multiplier", "remainingMs"]) || !int2(b.multiplier, 1, 4) || !Number.isFinite(b.remainingMs)) return false;
  return b.multiplier === 1 ? b.remainingMs === 0 : b.remainingMs > 0 && b.remainingMs <= { 2: 1e4, 3: 2e4, 4: 3e4 }[b.multiplier];
}
function validRun(r) {
  if (r === null) return true;
  if (!r || ![1, 2, 3, 4, 5].includes(r.version)) return false;
  const journey = r.mode === "journey";
  const keys = ["version", "mode", "status", "board", "queue", "held", "canHold", "active", "score", "lines", "level", "elapsed", "combo", "backToBack", "gravityClock", "lockClock", "lockResets", "clearClock", "clearing"];
  if (r.version >= 2) keys.push("boost");
  if (r.version >= 3 && (r.version < 5 || journey)) keys.push("journey");
  if (r.version === 5) keys.push("undoCooldown", "slowCooldown", "bulletTime", "turnStart", "undoTurn");
  if (!exact(r, keys) || r.version >= 2 && !validBoost(r.boost)) return false;
  if (!(r.version === 5 ? modes.includes(r.mode) : r.version >= 3 ? journey : classicModes.includes(r.mode)) || !(journey ? ["paused", "cleared", "over", "won"] : ["paused", "over", "won"]).includes(r.status) || !Array.isArray(r.board) || r.board.length !== 20 || !r.board.every((row) => typeof row === "string" && /^[.IOTSZJL]{10}$/.test(row))) return false;
  if (!Array.isArray(r.queue) || r.queue.length < 7 || r.queue.length > 13 || !r.queue.every(piece) || !(r.held === null || piece(r.held)) || typeof r.canHold !== "boolean" || typeof r.backToBack !== "boolean") return false;
  if (!int2(r.score, 0, 1e9) || !int2(r.lines, 0, 1e6) || !int2(r.level, 1, 100001) || !int2(r.combo, -1, 1e6) || !int2(r.lockResets, 0, 15) || !["elapsed", "gravityClock", "lockClock", "clearClock"].every((k) => time(r[k]))) return false;
  if (!Array.isArray(r.clearing) || r.clearing.length > 4 || new Set(r.clearing).size !== r.clearing.length || !r.clearing.every((y) => int2(y, 0, 19) && !r.board[y].includes("."))) return false;
  if (journey && !validJourney(r.journey, r)) return false;
  if (r.version === 5) {
    if (!int2(r.undoCooldown, 0, 3) || !int2(r.slowCooldown, 0, 3) || typeof r.bulletTime !== "boolean") return false;
    const validTurn = (t) => t === null || Boolean(t && t.version === (journey ? 4 : 2) && validRun(t) && t.mode === r.mode && t.status === "paused" && t.active && !t.clearing.length && t.elapsed <= r.elapsed && t.score <= r.score && t.lines <= r.lines && (!journey || t.journey.stage === r.journey.stage && t.journey.entryStage === r.journey.entryStage && t.journey.startScore === r.journey.startScore && t.journey.startLines === r.journey.startLines));
    if (!validTurn(r.turnStart) || !validTurn(r.undoTurn)) return false;
    if (r.bulletTime && (r.status !== "paused" || !r.active || r.clearing.length || r.slowCooldown === 0)) return false;
  }
  if (r.status === "cleared" && r.clearing.length) return false;
  if (r.active !== null) {
    const p = r.active;
    if (!exact(p, ["type", "matrix", "x", "y", "rotation"]) || !piece(p.type) || !int2(p.x, -3, 9) || !int2(p.y, -4, 19) || !int2(p.rotation, 0, 3)) return false;
    const size = p.type === "O" ? 2 : p.type === "I" ? 4 : 3;
    if (!Array.isArray(p.matrix) || p.matrix.length !== size || !p.matrix.every((row) => typeof row === "string" && row.length === size && /^[01]+$/.test(row)) || [...p.matrix.join("")].filter((n) => n === "1").length !== 4) return false;
    if (p.matrix.some((row, y) => [...row].some((v, x) => v === "1" && (p.x + x < 0 || p.x + x >= 10 || p.y + y >= 20)))) return false;
    if (["paused", "cleared"].includes(r.status) && (r.clearing.length || p.matrix.some((row, y) => [...row].some((v, x) => v === "1" && p.y + y >= 0 && r.board[p.y + y][p.x + x] !== ".")))) return false;
  } else if (r.status === "paused" && !r.clearing.length) return false;
  return true;
}
var validState = (s) => exact(s, ["version", "bests", "run"]) && s.version === 1 && validBests(s.bests) && validRun(s.run) && (!s.run || Object.hasOwn(s.bests, s.run.mode));
var recordsFromState = (s) => ({ ...s.bests, ...s.run ? { [s.run.mode]: Math.max(s.bests[s.run.mode], s.run.score) } : {} });
var mergeAllTime = (a = {}, b = {}) => Object.fromEntries(modes.map((m) => [m, Math.max(a[m] ?? 0, b[m] ?? 0)]));
var emptyState = () => ({ version: 1, bests: { marathon: 0, sprint: 0, ultra: 0, journey: 0 }, run: null });
export {
  createJourney,
  emptyState,
  journeyComplete,
  journeyGoals,
  journeyStages,
  mergeAllTime,
  modes,
  recordsFromState,
  validBests,
  validBoost,
  validRun,
  validState
};
