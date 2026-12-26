// Chrono Rift — Shared Browser & Server Cloud-Save / Score Contract
// Must stay byte-for-byte identical between functions/src/contracts/chrono-rift.js and games/chrono-rift/dist/progress.js
// Version 3 adds the station, galaxy, discoveries and three lost builds.
// Version 2 adds frame unlocks, frame mastery & paints, Rift Heat, the Daily Rift, branching routes,
// augment rarity/evolutions (IDs 24..31), rerolls/banishes and a fifth retained record (`heat`).
// Version 1 snapshots remain valid with their strict historical rules and migrate without rewards.
// Older versions can never replace a newer snapshot.

export const MODES = Object.freeze(['campaign', 'endless', 'blitz', 'daily']);
export const V1_MODES = Object.freeze(['campaign', 'endless', 'blitz']);
export const FRAMES = Object.freeze(['valkyrie', 'aegis', 'spectre', 'helios']);
export const FOUNDRY_KEYS = Object.freeze([
  'reactor',
  'hull',
  'shield',
  'chrono',
  'thrusters',
  'overclock',
  'prism',
  'salvage',
]);

export const BASE_AUGMENT_COUNT = 24;
export const AUGMENT_COUNT = 32; // 24 drafted augments + 8 evolutions (24..31)
export const V1_AUGMENT_COUNT = 24;
export const FOUNDRY_MAX_LEVEL = 5;
export const CODEX_MAX_V1 = 32_767; // 15 achievement bits (0..14)
export const CODEX_MAX = 1_048_575; // 20 achievement bits (0..19)
export const MAX_HEAT = 10;
export const PAINT_COUNT = 5;
export const ROUTE_NODE_COUNT = 5; // standard, elite, bazaar, repair, anomaly
export const ANOMALY_COUNT = 6;
export const MAX_DAY = 200_000;
export const MAX_MASTERY_XP = 1_000_000;
export const MASTERY_THRESHOLDS = Object.freeze([0, 400, 1000, 1900, 3200, 5000, 7400, 10500, 14500, 19500, 26000]);
// Frames unlocked by defeating a sector boss (Codex bit) — or purchased with Quantum Shards in the Hangar.
export const FRAME_UNLOCK_CODEX_BITS = Object.freeze([null, 1, 2, 3]);

export const MAX_SCORE = 1_000_000_000;
export const MAX_WAVE = 9_999;
export const MAX_BOSSES = 100_000;
export const MAX_COMBO = 9_999;
export const MAX_SHARDS = 10_000_000;
export const MAX_RUNS = 1_000_000;
export const MAX_KILLS = 100_000_000;

const V1_ROOT_KEYS = Object.freeze(['version', 'mode', 'frame', 'shards', 'foundry', 'options', 'codex', 'run', 'stats', 'records']);
const ROOT_KEYS = Object.freeze([
  'version',
  'mode',
  'frame',
  'shards',
  'foundry',
  'options',
  'codex',
  'unlocks',
  'mastery',
  'paints',
  'heat',
  'daily',
  'run',
  'stats',
  'records',
]);

const V1_OPTION_KEYS = Object.freeze(['autoFire', 'screenShake', 'gridFx']);
const OPTION_KEYS = Object.freeze(['autoFire', 'screenShake', 'gridFx', 'damageNumbers']);

const V1_RUN_KEYS = Object.freeze([
  'mode',
  'frame',
  'sector',
  'wave',
  'score',
  'comboBest',
  'kills',
  'bosses',
  'hull',
  'maxHull',
  'shield',
  'maxShield',
  'flux',
  'maxFlux',
  'xp',
  'level',
  'timeLeftMs',
  'augments',
]);
const RUN_KEYS = Object.freeze([
  ...V1_RUN_KEYS,
  'heat',
  'day',
  'stage',
  'node',
  'nodeMod',
  'draftTier',
  'choices',
  'routes',
  'rerolls',
  'banishes',
  'banished',
]);

const V1_STAT_KEYS = Object.freeze([
  'runsPlayed',
  'campaignsWon',
  'sectorsCleared',
  'highestWave',
  'bossesDefeated',
  'totalKills',
  'bestCombo',
  'bestCampaignScore',
  'bestEndlessScore',
  'bestBlitzScore',
]);
const STAT_KEYS = Object.freeze([...V1_STAT_KEYS, 'bestDailyScore', 'evolutionsFormed', 'perfectTimings', 'elitesDefeated']);

const V1_RECORD_KEYS = Object.freeze(['score', 'wave', 'bosses', 'combo']);
const RECORD_KEYS = Object.freeze(['score', 'wave', 'bosses', 'combo', 'heat']);
const HEAT_KEYS = Object.freeze(['unlocked', 'selected', 'best']);
const DAILY_KEYS = Object.freeze(['lastDay', 'streak', 'bestStreak', 'todayScore', 'runs']);

const exact = (v, keys) =>
  !!v &&
  typeof v === 'object' &&
  !Array.isArray(v) &&
  Object.keys(v).length === keys.length &&
  keys.every(k => Object.hasOwn(v, k));

const intIn = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;
const clampInt = (v, min, max) => {
  const n = Math.trunc(Number(v) || 0);
  return Math.max(min, Math.min(max, n));
};
const intArray = (arr, maxLen, min, max) =>
  Array.isArray(arr) && arr.length <= maxLen && arr.every(v => intIn(v, min, max));

export function masteryLevel(xp) {
  let lv = 0;
  for (let i = 1; i < MASTERY_THRESHOLDS.length; i++) if ((xp || 0) >= MASTERY_THRESHOLDS[i]) lv = i;
  return lv;
}

// Paint index p unlocks at mastery level 2p (paint 0 is the factory finish).
export function paintsUnlocked(xp) {
  return Math.min(PAINT_COUNT, 1 + Math.floor(masteryLevel(xp) / 2));
}

export function foundryUpgradeCost(key, currentLevel) {
  if (!FOUNDRY_KEYS.includes(key)) return Infinity;
  const lv = clampInt(currentLevel, 0, FOUNDRY_MAX_LEVEL);
  if (lv >= FOUNDRY_MAX_LEVEL) return Infinity;
  const baseTable = {
    reactor: 75,
    hull: 60,
    shield: 65,
    chrono: 70,
    thrusters: 60,
    overclock: 80,
    prism: 85,
    salvage: 55,
  };
  const base = baseTable[key] || 70;
  return Math.round(base * Math.pow(1.65, lv));
}

export function defaultFoundry() {
  return { reactor: 0, hull: 0, shield: 0, chrono: 0, thrusters: 0, overclock: 0, prism: 0, salvage: 0 };
}

export function defaultOptions() {
  return { autoFire: false, screenShake: true, gridFx: 2, damageNumbers: true };
}

const frameRecord = value => Object.fromEntries(FRAMES.map(f => [f, value]));

// Keep active equipment separate from hangar choices so changing a preview
// cannot change a saved sortie. System values are intact, rubble, void, defended.
const bounds = {
  vessel: 8, activeVessel: 8, mission: 3, week: MAX_DAY, mutation: 3, mutations: 7,
  signals: 3, received: 1, endings: 15, artifacts: 31, sightings: 65535, legends: 255,
  prestige: 15, alternate: 15, weeklyBest: MAX_SCORE, bestWeek: MAX_DAY, weeklyWins: MAX_RUNS,
  fleet: 255, recovered: 1, sortie: MAX_RUNS, pact: 4, tech: 1, future: 1,
};
export function emptyHistory() {
  return {
    ...Object.fromEntries(Object.keys(bounds).map(key => [key, 0])),
    systems: [0, 0, 0, 0, 0], station: [0, 0, 0],
    last: null, older: null, oldest: null,
  };
}

function validEcho(e) {
  return e === null || (exact(e, ['frame', 'vessel', 'wave', 'augments']) &&
    FRAMES.includes(e.frame) && intIn(e.vessel, 0, 8) && intIn(e.wave, 1, MAX_WAVE) &&
    intArray(e.augments, 48, 0, AUGMENT_COUNT - 1));
}

function validHistory(h) {
  return exact(h, Object.keys(emptyHistory())) &&
    Object.entries(bounds).every(([key, max]) => intIn(h[key], 0, max)) &&
    !(h.alternate & ~h.prestige) &&
    (!h.future || h.signals===3) &&
    [h.vessel,h.activeVessel].every(id => id<2 || (h.fleet & (1 << (id-1)))) &&
    intArray(h.systems, 5, 0, 3) && h.systems.length === 5 &&
    intArray(h.station, 3, 0, 3) && h.station.length === 3 &&
    validEcho(h.last) && validEcho(h.older) && validEcho(h.oldest);
}

export function emptyState(mode = 'campaign') {
  const validMode = MODES.includes(mode) ? mode : 'campaign';
  return {
    version: 3,
    history: emptyHistory(),
    mode: validMode,
    frame: 'valkyrie',
    shards: 0,
    foundry: defaultFoundry(),
    options: defaultOptions(),
    codex: 0,
    unlocks: 1,
    mastery: frameRecord(0),
    paints: frameRecord(0),
    heat: { unlocked: 0, selected: 0, best: 0 },
    daily: { lastDay: 0, streak: 0, bestStreak: 0, todayScore: 0, runs: 0 },
    run: null,
    stats: {
      runsPlayed: 0,
      campaignsWon: 0,
      sectorsCleared: 0,
      highestWave: 0,
      bossesDefeated: 0,
      totalKills: 0,
      bestCombo: 0,
      bestCampaignScore: 0,
      bestEndlessScore: 0,
      bestBlitzScore: 0,
      bestDailyScore: 0,
      evolutionsFormed: 0,
      perfectTimings: 0,
      elitesDefeated: 0,
    },
    records: { score: 0, wave: 0, bosses: 0, combo: 0, heat: 0 },
  };
}

export function validFoundry(f) {
  if (!exact(f, FOUNDRY_KEYS)) return false;
  return FOUNDRY_KEYS.every(k => intIn(f[k], 0, FOUNDRY_MAX_LEVEL));
}

function validOptionsV1(o) {
  return exact(o, V1_OPTION_KEYS) && typeof o.autoFire === 'boolean' && typeof o.screenShake === 'boolean' && intIn(o.gridFx, 0, 2);
}

export function validOptions(o) {
  return (
    exact(o, OPTION_KEYS) &&
    typeof o.autoFire === 'boolean' &&
    typeof o.screenShake === 'boolean' &&
    intIn(o.gridFx, 0, 2) &&
    typeof o.damageNumbers === 'boolean'
  );
}

function validRunCore(r, modes, augmentCount) {
  if (
    !modes.includes(r.mode) ||
    !FRAMES.includes(r.frame) ||
    !intIn(r.sector, 1, 5) ||
    !intIn(r.wave, 1, MAX_WAVE) ||
    !intIn(r.score, 0, MAX_SCORE) ||
    !intIn(r.comboBest, 0, MAX_COMBO) ||
    !intIn(r.kills, 0, MAX_KILLS) ||
    !intIn(r.bosses, 0, MAX_BOSSES) ||
    !intIn(r.maxHull, 50, 5_000) ||
    !intIn(r.hull, 1, r.maxHull) ||
    !intIn(r.maxShield, 20, 5_000) ||
    !intIn(r.shield, 0, r.maxShield) ||
    !intIn(r.maxFlux, 50, 1_000) ||
    !intIn(r.flux, 0, r.maxFlux) ||
    !intIn(r.xp, 0, 10_000_000) ||
    !intIn(r.level, 1, 999) ||
    !intIn(r.timeLeftMs, 0, 360_000)
  ) {
    return false;
  }
  if (r.mode === 'campaign' && r.wave > 20) return false;
  return intArray(r.augments, 48, 0, augmentCount - 1);
}

function validRunV1(r) {
  if (r === null) return true;
  return exact(r, V1_RUN_KEYS) && validRunCore(r, V1_MODES, V1_AUGMENT_COUNT);
}

export function validRun(r) {
  if (r === null) return true;
  if (!exact(r, RUN_KEYS) || !validRunCore(r, MODES, AUGMENT_COUNT)) return false;
  if (
    !intIn(r.heat, 0, MAX_HEAT) ||
    !intIn(r.day, 0, MAX_DAY) ||
    !intIn(r.stage, 0, 3) ||
    !intIn(r.node, 0, ROUTE_NODE_COUNT - 1) ||
    !intIn(r.nodeMod, 0, ANOMALY_COUNT - 1) ||
    !intIn(r.draftTier, 0, 2) ||
    !intIn(r.rerolls, 0, 9) ||
    !intIn(r.banishes, 0, 9) ||
    !intArray(r.choices, 4, 0, AUGMENT_COUNT - 1) ||
    !intArray(r.routes, 3, 0, ROUTE_NODE_COUNT * ANOMALY_COUNT - 1) ||
    !intArray(r.banished, BASE_AUGMENT_COUNT, 0, BASE_AUGMENT_COUNT - 1)
  ) {
    return false;
  }
  if ((r.mode === 'blitz' || r.mode === 'daily') && r.heat !== 0) return false;
  if (r.mode !== 'daily' && r.day !== 0) return false;
  if (r.node !== 4 && r.nodeMod !== 0) return false;
  if (r.stage !== 1 && r.choices.length !== 0) return false;
  if (r.stage !== 2 && r.routes.length !== 0) return false;
  return true;
}

function validStatsV1(st) {
  if (!exact(st, V1_STAT_KEYS)) return false;
  return validStatsCore(st);
}

function validStatsCore(st) {
  return (
    intIn(st.runsPlayed, 0, MAX_RUNS) &&
    intIn(st.campaignsWon, 0, MAX_RUNS) &&
    st.campaignsWon <= st.runsPlayed &&
    intIn(st.sectorsCleared, 0, MAX_RUNS * 5) &&
    intIn(st.highestWave, 0, MAX_WAVE) &&
    intIn(st.bossesDefeated, 0, MAX_BOSSES) &&
    intIn(st.totalKills, 0, MAX_KILLS) &&
    intIn(st.bestCombo, 0, MAX_COMBO) &&
    intIn(st.bestCampaignScore, 0, MAX_SCORE) &&
    intIn(st.bestEndlessScore, 0, MAX_SCORE) &&
    intIn(st.bestBlitzScore, 0, MAX_SCORE)
  );
}

export function validStats(st) {
  return (
    exact(st, STAT_KEYS) &&
    validStatsCore(st) &&
    intIn(st.bestDailyScore, 0, MAX_SCORE) &&
    intIn(st.evolutionsFormed, 0, MAX_RUNS * 8) &&
    intIn(st.perfectTimings, 0, MAX_KILLS) &&
    intIn(st.elitesDefeated, 0, MAX_KILLS)
  );
}

function validRecordsV1(r) {
  return (
    exact(r, V1_RECORD_KEYS) &&
    intIn(r.score, 0, MAX_SCORE) &&
    intIn(r.wave, 0, MAX_WAVE) &&
    intIn(r.bosses, 0, MAX_BOSSES) &&
    intIn(r.combo, 0, MAX_COMBO)
  );
}

export function validRecords(r) {
  return (
    exact(r, RECORD_KEYS) &&
    intIn(r.score, 0, MAX_SCORE) &&
    intIn(r.wave, 0, MAX_WAVE) &&
    intIn(r.bosses, 0, MAX_BOSSES) &&
    intIn(r.combo, 0, MAX_COMBO) &&
    intIn(r.heat, 0, MAX_HEAT)
  );
}

function validStateV1(s) {
  return (
    exact(s, V1_ROOT_KEYS) &&
    s.version === 1 &&
    V1_MODES.includes(s.mode) &&
    FRAMES.includes(s.frame) &&
    intIn(s.shards, 0, MAX_SHARDS) &&
    validFoundry(s.foundry) &&
    validOptionsV1(s.options) &&
    intIn(s.codex, 0, CODEX_MAX_V1) &&
    validRunV1(s.run) &&
    validStatsV1(s.stats) &&
    validRecordsV1(s.records)
  );
}

function validFrameRecord(rec, max) {
  return exact(rec, FRAMES) && FRAMES.every(f => intIn(rec[f], 0, max));
}

function validStateV2(s) {
  if (!exact(s, ROOT_KEYS) || s.version !== 2) return false;
  if (!MODES.includes(s.mode) || !FRAMES.includes(s.frame)) return false;
  if (!intIn(s.shards, 0, MAX_SHARDS) || !validFoundry(s.foundry) || !validOptions(s.options)) return false;
  if (!intIn(s.codex, 0, CODEX_MAX)) return false;
  if (!intIn(s.unlocks, 1, 15) || (s.unlocks & 1) !== 1) return false;
  if ((s.unlocks & (1 << FRAMES.indexOf(s.frame))) === 0) return false;
  if (!validFrameRecord(s.mastery, MAX_MASTERY_XP) || !validFrameRecord(s.paints, PAINT_COUNT - 1)) return false;
  if (!FRAMES.every(f => s.paints[f] < paintsUnlocked(s.mastery[f]))) return false;
  const h = s.heat;
  if (!exact(h, HEAT_KEYS) || !intIn(h.unlocked, 0, MAX_HEAT) || !intIn(h.selected, 0, h.unlocked) || !intIn(h.best, 0, h.unlocked)) {
    return false;
  }
  const d = s.daily;
  if (
    !exact(d, DAILY_KEYS) ||
    !intIn(d.lastDay, 0, MAX_DAY) ||
    !intIn(d.streak, 0, 9_999) ||
    !intIn(d.bestStreak, d.streak, 9_999) ||
    !intIn(d.todayScore, 0, MAX_SCORE) ||
    !intIn(d.runs, 0, MAX_RUNS)
  ) {
    return false;
  }
  if (!validRun(s.run)) return false;
  if (s.run && s.run.mode !== 'daily' && (s.unlocks & (1 << FRAMES.indexOf(s.run.frame))) === 0) return false;
  return validStats(s.stats) && validRecords(s.records);
}

export function validState(s) {
  if (!s || typeof s !== 'object') return false;
  if (s.version === 1) return validStateV1(s);
  if (s.version === 2) return validStateV2(s);
  if (s.version === 3) {
    const { history, ...base } = s;
    return validHistory(history) && validStateV2({ ...base, version: 2 });
  }
  return false;
}

export function recordsFromState(state) {
  if (!state || typeof state !== 'object') {
    return { score: 0, wave: 0, bosses: 0, combo: 0, heat: 0 };
  }
  const st = state.stats || {};
  const rec = state.records || {};
  const run = state.run && typeof state.run === 'object' ? state.run : null;
  const runScore = run && Number.isSafeInteger(run.score) && run.score > 0 ? run.score : 0;
  const runClearedWaves = run && Number.isSafeInteger(run.wave) && run.wave > 1 ? run.wave - 1 : 0;
  const runCombo = run && Number.isSafeInteger(run.comboBest) && run.comboBest > 0 ? run.comboBest : 0;
  const heatBest = state.heat && Number.isSafeInteger(state.heat.best) ? state.heat.best : 0;

  return {
    score: clampInt(
      Math.max(
        rec.score || 0,
        st.bestCampaignScore || 0,
        st.bestEndlessScore || 0,
        st.bestBlitzScore || 0,
        st.bestDailyScore || 0,
        runScore
      ),
      0,
      MAX_SCORE
    ),
    wave: clampInt(Math.max(rec.wave || 0, st.highestWave || 0, runClearedWaves), 0, MAX_WAVE),
    bosses: clampInt(Math.max(rec.bosses || 0, st.bossesDefeated || 0), 0, MAX_BOSSES),
    combo: clampInt(Math.max(rec.combo || 0, st.bestCombo || 0, runCombo), 0, MAX_COMBO),
    heat: clampInt(Math.max(rec.heat || 0, heatBest), 0, MAX_HEAT),
  };
}

export function mergeAllTime(previous = {}, candidate = {}) {
  return {
    score: clampInt(Math.max(previous?.score || 0, candidate?.score || 0), 0, MAX_SCORE),
    wave: clampInt(Math.max(previous?.wave || 0, candidate?.wave || 0), 0, MAX_WAVE),
    bosses: clampInt(Math.max(previous?.bosses || 0, candidate?.bosses || 0), 0, MAX_BOSSES),
    combo: clampInt(Math.max(previous?.combo || 0, candidate?.combo || 0), 0, MAX_COMBO),
    heat: clampInt(Math.max(previous?.heat || 0, candidate?.heat || 0), 0, MAX_HEAT),
  };
}

// Frames earned through Codex boss milestones (purchases are recorded directly in `unlocks`).
export function codexFrameUnlocks(codex) {
  let mask = 1;
  FRAME_UNLOCK_CODEX_BITS.forEach((bit, i) => {
    if (bit !== null && (codex & (1 << bit)) !== 0) mask |= 1 << i;
  });
  return mask;
}

function normalizeRun(raw, unlocks) {
  if (!raw || typeof raw !== 'object') return null;
  const core = {};
  for (const k of V1_RUN_KEYS) core[k] = raw[k];
  const run = {
    ...core,
    augments: Array.isArray(raw.augments) ? raw.augments.slice(0, 48) : [],
    heat: Number.isSafeInteger(raw.heat) ? raw.heat : 0,
    day: Number.isSafeInteger(raw.day) ? raw.day : 0,
    stage: Number.isSafeInteger(raw.stage) ? raw.stage : 0,
    node: Number.isSafeInteger(raw.node) ? raw.node : 0,
    nodeMod: Number.isSafeInteger(raw.nodeMod) ? raw.nodeMod : 0,
    draftTier: Number.isSafeInteger(raw.draftTier) ? raw.draftTier : 0,
    choices: Array.isArray(raw.choices) ? raw.choices.slice(0, 4) : [],
    routes: Array.isArray(raw.routes) ? raw.routes.slice(0, 3) : [],
    rerolls: Number.isSafeInteger(raw.rerolls) ? raw.rerolls : 1,
    banishes: Number.isSafeInteger(raw.banishes) ? raw.banishes : 2,
    banished: Array.isArray(raw.banished) ? raw.banished.slice(0, BASE_AUGMENT_COUNT) : [],
  };
  if (!validRun(run)) return null;
  if (run.mode !== 'daily' && (unlocks & (1 << FRAMES.indexOf(run.frame))) === 0) return null;
  return run;
}

// Always returns a valid version-3 snapshot. Version-1 input migrates without granting rewards:
// frames already in use or earned through Codex boss milestones stay unlocked; mastery starts at zero.
export function normalizeState(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;

  const mode = MODES.includes(raw.mode) ? raw.mode : base.mode;
  const shards = clampInt(raw.shards, 0, MAX_SHARDS);
  const codex = clampInt(raw.codex, 0, CODEX_MAX);

  const fIn = raw.foundry && typeof raw.foundry === 'object' ? raw.foundry : {};
  const foundry = {};
  for (const k of FOUNDRY_KEYS) foundry[k] = clampInt(fIn[k], 0, FOUNDRY_MAX_LEVEL);

  const oIn = raw.options && typeof raw.options === 'object' ? raw.options : {};
  const options = {
    autoFire: typeof oIn.autoFire === 'boolean' ? oIn.autoFire : false,
    screenShake: typeof oIn.screenShake === 'boolean' ? oIn.screenShake : true,
    gridFx: clampInt(oIn.gridFx ?? 2, 0, 2),
    damageNumbers: typeof oIn.damageNumbers === 'boolean' ? oIn.damageNumbers : true,
  };

  const rawFrame = FRAMES.includes(raw.frame) ? raw.frame : base.frame;
  let unlocks = raw.version >= 2 ? clampInt(raw.unlocks, 1, 15) | 1 : codexFrameUnlocks(codex);
  if (!(raw.version >= 2)) {
    unlocks |= 1 << FRAMES.indexOf(rawFrame);
    if (raw.run && FRAMES.includes(raw.run.frame)) unlocks |= 1 << FRAMES.indexOf(raw.run.frame);
  }
  unlocks |= codexFrameUnlocks(codex);
  const frame = (unlocks & (1 << FRAMES.indexOf(rawFrame))) !== 0 ? rawFrame : 'valkyrie';

  const mIn = raw.mastery && typeof raw.mastery === 'object' ? raw.mastery : {};
  const pIn = raw.paints && typeof raw.paints === 'object' ? raw.paints : {};
  const mastery = {};
  const paints = {};
  for (const f of FRAMES) {
    mastery[f] = clampInt(mIn[f], 0, MAX_MASTERY_XP);
    paints[f] = clampInt(pIn[f], 0, paintsUnlocked(mastery[f]) - 1);
  }

  const hIn = raw.heat && typeof raw.heat === 'object' ? raw.heat : {};
  const heatUnlocked = clampInt(hIn.unlocked, 0, MAX_HEAT);
  const heat = {
    unlocked: heatUnlocked,
    selected: clampInt(hIn.selected, 0, heatUnlocked),
    best: clampInt(hIn.best, 0, heatUnlocked),
  };

  const dIn = raw.daily && typeof raw.daily === 'object' ? raw.daily : {};
  const streak = clampInt(dIn.streak, 0, 9_999);
  const daily = {
    lastDay: clampInt(dIn.lastDay, 0, MAX_DAY),
    streak,
    bestStreak: clampInt(Math.max(dIn.bestStreak || 0, streak), 0, 9_999),
    todayScore: clampInt(dIn.todayScore, 0, MAX_SCORE),
    runs: clampInt(dIn.runs, 0, MAX_RUNS),
  };

  const stIn = raw.stats && typeof raw.stats === 'object' ? raw.stats : {};
  const campaignsWon = clampInt(stIn.campaignsWon, 0, MAX_RUNS);
  const runsPlayed = clampInt(Math.max(stIn.runsPlayed || 0, campaignsWon), 0, MAX_RUNS);
  const stats = {
    runsPlayed,
    campaignsWon,
    sectorsCleared: clampInt(stIn.sectorsCleared, 0, MAX_RUNS * 5),
    highestWave: clampInt(stIn.highestWave, 0, MAX_WAVE),
    bossesDefeated: clampInt(stIn.bossesDefeated, 0, MAX_BOSSES),
    totalKills: clampInt(stIn.totalKills, 0, MAX_KILLS),
    bestCombo: clampInt(stIn.bestCombo, 0, MAX_COMBO),
    bestCampaignScore: clampInt(stIn.bestCampaignScore, 0, MAX_SCORE),
    bestEndlessScore: clampInt(stIn.bestEndlessScore, 0, MAX_SCORE),
    bestBlitzScore: clampInt(stIn.bestBlitzScore, 0, MAX_SCORE),
    bestDailyScore: clampInt(stIn.bestDailyScore, 0, MAX_SCORE),
    evolutionsFormed: clampInt(stIn.evolutionsFormed, 0, MAX_RUNS * 8),
    perfectTimings: clampInt(stIn.perfectTimings, 0, MAX_KILLS),
    elitesDefeated: clampInt(stIn.elitesDefeated, 0, MAX_KILLS),
  };

  const candidate = {
    version: 3,
    history: raw.version === 3 && validHistory(raw.history) ? structuredClone(raw.history) : emptyHistory(),
    mode,
    frame,
    shards,
    foundry,
    options,
    codex,
    unlocks,
    mastery,
    paints,
    heat,
    daily,
    run: normalizeRun(raw.run, unlocks),
    stats,
    records: raw.records && typeof raw.records === 'object' ? { ...raw.records } : {},
  };
  candidate.records = recordsFromState(candidate);
  return candidate;
}

export function canReplace(previous, next) {
  return validState(next) && (!previous || !Number.isSafeInteger(previous.version) || previous.version <= next.version);
}

export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) {
    throw new Error('Unsupported Chrono Rift checkpoint.');
  }
  const merged = normalizeState(chosen);
  merged.records = mergeAllTime(recordsFromState(chosen), recordsFromState(other));
  merged.stats.highestWave = Math.max(merged.stats.highestWave, merged.records.wave);
  merged.stats.bossesDefeated = Math.max(merged.stats.bossesDefeated, merged.records.bosses);
  merged.stats.bestCombo = Math.max(merged.stats.bestCombo, merged.records.combo);
  return normalizeState(merged);
}
