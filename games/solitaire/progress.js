// Classic Solitaire — Shared Browser & Server Cloud-Save / Score Contract
// Must stay byte-for-byte identical between functions/src/contracts/solitaire.js and games/solitaire/dist/progress.js

export const MODES = Object.freeze(['draw1', 'draw3', 'vegas1', 'vegas3']);
export const SCORING_MODES = Object.freeze(['standard', 'vegas', 'none']);
export const CARD_BACK_COUNT = 12;
export const TABLE_THEME_COUNT = 4;

export const MAX_SCORE = 100_000;
export const MAX_WINS = 1_000_000;
export const MAX_STREAK = 9_999;
export const MAX_VEGAS = 1_000_000;
export const MIN_VEGAS = -100_000;
export const MAX_TIME_SEC = 86_400;
export const MAX_MOVES = 100_000;
export const MAX_RECYCLES = 10_000;
export const MAX_SEED = 2_147_483_647;

const ROOT_KEYS = Object.freeze(['version', 'mode', 'options', 'deal', 'stats', 'records']);
const OPTION_KEYS = Object.freeze([
  'scoring',
  'drawCount',
  'timed',
  'cumulative',
  'outlineDrag',
  'statusBar',
  'cardBack',
  'tableTheme',
]);
const DEAL_KEYS = Object.freeze([
  'seed',
  'drawCount',
  'scoring',
  'timed',
  'started',
  'won',
  'score',
  'elapsedSec',
  'moves',
  'recycles',
  'wasteShown',
  'stock',
  'waste',
  'f0',
  'f1',
  'f2',
  'f3',
  't0',
  't1',
  't2',
  't3',
  't4',
  't5',
  't6',
]);
const STAT_KEYS = Object.freeze([
  'gamesPlayed',
  'gamesWon',
  'currentStreak',
  'bestStreak',
  'draw1Wins',
  'draw3Wins',
  'vegasWins',
  'bestScore',
  'bestDraw3Score',
  'bestVegasBank',
  'fastestWinSec',
  'vegasBankroll',
]);
const RECORD_KEYS = Object.freeze(['score', 'wins', 'streak', 'vegas']);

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

export function modeForOptions(scoring, drawCount) {
  if (scoring === 'vegas') return drawCount === 3 ? 'vegas3' : 'vegas1';
  return drawCount === 3 ? 'draw3' : 'draw1';
}

export function defaultOptions(mode = 'draw1') {
  const isVegas = mode === 'vegas1' || mode === 'vegas3';
  const drawCount = mode === 'draw3' || mode === 'vegas3' ? 3 : 1;
  return {
    scoring: isVegas ? 'vegas' : 'standard',
    drawCount,
    timed: true,
    cumulative: false,
    outlineDrag: false,
    statusBar: true,
    cardBack: 5, // Classic Palm Beach default; 0..11 selectable
    tableTheme: 0, // Classic Windows Emerald Green Felt
  };
}

export function emptyState(mode = 'draw1') {
  const validMode = MODES.includes(mode) ? mode : 'draw1';
  const options = defaultOptions(validMode);
  return {
    version: 1,
    mode: modeForOptions(options.scoring, options.drawCount),
    options,
    deal: null,
    stats: {
      gamesPlayed: 0,
      gamesWon: 0,
      currentStreak: 0,
      bestStreak: 0,
      draw1Wins: 0,
      draw3Wins: 0,
      vegasWins: 0,
      bestScore: 0,
      bestDraw3Score: 0,
      bestVegasBank: 0,
      fastestWinSec: 0,
      vegasBankroll: 0,
    },
    records: {
      score: 0,
      wins: 0,
      streak: 0,
      vegas: 0,
    },
  };
}

export function validOptions(o) {
  if (!exact(o, OPTION_KEYS)) return false;
  return (
    SCORING_MODES.includes(o.scoring) &&
    (o.drawCount === 1 || o.drawCount === 3) &&
    typeof o.timed === 'boolean' &&
    typeof o.cumulative === 'boolean' &&
    typeof o.outlineDrag === 'boolean' &&
    typeof o.statusBar === 'boolean' &&
    intIn(o.cardBack, 0, CARD_BACK_COUNT - 1) &&
    intIn(o.tableTheme, 0, TABLE_THEME_COUNT - 1)
  );
}

export function validDeal(d) {
  if (d === null) return true;
  if (!exact(d, DEAL_KEYS)) return false;
  if (
    !intIn(d.seed, 0, MAX_SEED) ||
    (d.drawCount !== 1 && d.drawCount !== 3) ||
    !SCORING_MODES.includes(d.scoring) ||
    typeof d.timed !== 'boolean' ||
    typeof d.started !== 'boolean' ||
    typeof d.won !== 'boolean' ||
    !intIn(d.score, MIN_VEGAS, MAX_VEGAS) ||
    !intIn(d.elapsedSec, 0, MAX_TIME_SEC) ||
    !intIn(d.moves, 0, MAX_MOVES) ||
    !intIn(d.recycles, 0, MAX_RECYCLES) ||
    !intIn(d.wasteShown, 0, 3)
  ) {
    return false;
  }

  const seen = new Uint8Array(52);
  let total = 0;

  const checkFlat = (arr, maxLen, allowFaceUpBit) => {
    if (!Array.isArray(arr) || arr.length > maxLen) return false;
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (!Number.isSafeInteger(v)) return false;
      const card = allowFaceUpBit && v >= 64 ? v - 64 : v;
      if (card < 0 || card > 51) return false;
      if (!allowFaceUpBit && v !== card) return false;
      if (seen[card]) return false;
      seen[card] = 1;
      total++;
    }
    return true;
  };

  if (!checkFlat(d.stock, 24, false)) return false;
  if (!checkFlat(d.waste, 24, false)) return false;
  if (d.wasteShown > d.waste.length) return false;

  for (const fk of ['f0', 'f1', 'f2', 'f3']) {
    if (!checkFlat(d[fk], 13, false)) return false;
  }
  for (const tk of ['t0', 't1', 't2', 't3', 't4', 't5', 't6']) {
    if (!checkFlat(d[tk], 20, true)) return false;
  }

  return total === 52;
}

export function validStats(st) {
  if (!exact(st, STAT_KEYS)) return false;
  return (
    intIn(st.gamesPlayed, 0, MAX_WINS * 10) &&
    intIn(st.gamesWon, 0, MAX_WINS) &&
    st.gamesWon <= st.gamesPlayed &&
    intIn(st.currentStreak, 0, MAX_STREAK) &&
    intIn(st.bestStreak, 0, MAX_STREAK) &&
    st.currentStreak <= st.bestStreak &&
    intIn(st.draw1Wins, 0, MAX_WINS) &&
    intIn(st.draw3Wins, 0, MAX_WINS) &&
    intIn(st.vegasWins, 0, MAX_WINS) &&
    st.draw1Wins + st.draw3Wins + st.vegasWins <= st.gamesWon &&
    intIn(st.bestScore, 0, MAX_SCORE) &&
    intIn(st.bestDraw3Score, 0, MAX_SCORE) &&
    intIn(st.bestVegasBank, 0, MAX_VEGAS) &&
    intIn(st.fastestWinSec, 0, MAX_TIME_SEC) &&
    intIn(st.vegasBankroll, MIN_VEGAS, MAX_VEGAS)
  );
}

export function validRecords(r) {
  if (!exact(r, RECORD_KEYS)) return false;
  return (
    intIn(r.score, 0, MAX_SCORE) &&
    intIn(r.wins, 0, MAX_WINS) &&
    intIn(r.streak, 0, MAX_STREAK) &&
    intIn(r.vegas, 0, MAX_VEGAS)
  );
}

export function validState(s) {
  if (!exact(s, ROOT_KEYS)) return false;
  if (s.version !== 1) return false;
  if (!MODES.includes(s.mode)) return false;
  if (!validOptions(s.options)) return false;
  if (!validDeal(s.deal)) return false;
  if (!validStats(s.stats)) return false;
  if (!validRecords(s.records)) return false;
  return true;
}

export function recordsFromState(state) {
  if (!state || typeof state !== 'object') {
    return { score: 0, wins: 0, streak: 0, vegas: 0 };
  }
  const st = state.stats || {};
  const rec = state.records || {};
  const deal = state.deal;
  const activeStandardScore =
    deal && deal.scoring === 'standard' && Number.isSafeInteger(deal.score) && deal.score > 0
      ? deal.score
      : 0;
  const activeVegas =
    deal && deal.scoring === 'vegas' && Number.isSafeInteger(deal.score) && deal.score > 0
      ? deal.score
      : 0;
  return {
    score: clampInt(Math.max(rec.score || 0, st.bestScore || 0, st.bestDraw3Score || 0, activeStandardScore), 0, MAX_SCORE),
    wins: clampInt(Math.max(rec.wins || 0, st.gamesWon || 0), 0, MAX_WINS),
    streak: clampInt(Math.max(rec.streak || 0, st.bestStreak || 0, st.currentStreak || 0), 0, MAX_STREAK),
    vegas: clampInt(Math.max(rec.vegas || 0, st.bestVegasBank || 0, st.vegasBankroll || 0, activeVegas), 0, MAX_VEGAS),
  };
}

export function mergeAllTime(previous = {}, candidate = {}) {
  return {
    score: clampInt(Math.max(previous?.score || 0, candidate?.score || 0), 0, MAX_SCORE),
    wins: clampInt(Math.max(previous?.wins || 0, candidate?.wins || 0), 0, MAX_WINS),
    streak: clampInt(Math.max(previous?.streak || 0, candidate?.streak || 0), 0, MAX_STREAK),
    vegas: clampInt(Math.max(previous?.vegas || 0, candidate?.vegas || 0), 0, MAX_VEGAS),
  };
}

export function normalizeState(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;

  const optIn = raw.options && typeof raw.options === 'object' ? raw.options : {};
  const scoring = SCORING_MODES.includes(optIn.scoring) ? optIn.scoring : base.options.scoring;
  const drawCount = optIn.drawCount === 3 ? 3 : 1;
  const options = {
    scoring,
    drawCount,
    timed: typeof optIn.timed === 'boolean' ? optIn.timed : true,
    cumulative: typeof optIn.cumulative === 'boolean' ? optIn.cumulative : false,
    outlineDrag: typeof optIn.outlineDrag === 'boolean' ? optIn.outlineDrag : false,
    statusBar: typeof optIn.statusBar === 'boolean' ? optIn.statusBar : true,
    cardBack: clampInt(optIn.cardBack ?? base.options.cardBack, 0, CARD_BACK_COUNT - 1),
    tableTheme: clampInt(optIn.tableTheme ?? base.options.tableTheme, 0, TABLE_THEME_COUNT - 1),
  };

  const stIn = raw.stats && typeof raw.stats === 'object' ? raw.stats : {};
  const draw1Wins = clampInt(stIn.draw1Wins, 0, MAX_WINS);
  const draw3Wins = clampInt(stIn.draw3Wins, 0, MAX_WINS);
  const vegasWins = clampInt(stIn.vegasWins, 0, MAX_WINS);
  const gamesWon = clampInt(Math.max(stIn.gamesWon || 0, draw1Wins + draw3Wins + vegasWins), 0, MAX_WINS);
  const gamesPlayed = clampInt(Math.max(stIn.gamesPlayed || 0, gamesWon), 0, MAX_WINS * 10);
  const currentStreak = clampInt(stIn.currentStreak, 0, MAX_STREAK);
  const bestStreak = clampInt(Math.max(stIn.bestStreak || 0, currentStreak), 0, MAX_STREAK);
  const bestDraw3Score = clampInt(stIn.bestDraw3Score, 0, MAX_SCORE);
  const bestScore = clampInt(Math.max(stIn.bestScore || 0, bestDraw3Score), 0, MAX_SCORE);
  const vegasBankroll = clampInt(stIn.vegasBankroll, MIN_VEGAS, MAX_VEGAS);
  const bestVegasBank = clampInt(Math.max(stIn.bestVegasBank || 0, vegasBankroll), 0, MAX_VEGAS);
  const fastestWinSec = clampInt(stIn.fastestWinSec, 0, MAX_TIME_SEC);

  const stats = {
    gamesPlayed,
    gamesWon,
    currentStreak,
    bestStreak,
    draw1Wins,
    draw3Wins,
    vegasWins,
    bestScore,
    bestDraw3Score,
    bestVegasBank,
    fastestWinSec,
    vegasBankroll,
  };

  const deal = raw.deal && validDeal(raw.deal) ? structuredClone(raw.deal) : null;
  const candidate = {
    version: 1,
    mode: modeForOptions(options.scoring, options.drawCount),
    options,
    deal,
    stats,
    records: raw.records && typeof raw.records === 'object' ? { ...raw.records } : { score: 0, wins: 0, streak: 0, vegas: 0 },
  };
  candidate.records = recordsFromState(candidate);
  return candidate;
}

export function canReplace(previous, next) {
  return validState(previous) && validState(next);
}

export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) {
    throw new Error('Unsupported Solitaire checkpoint.');
  }
  const merged = structuredClone(chosen);
  merged.records = mergeAllTime(recordsFromState(chosen), recordsFromState(other));
  merged.stats.bestScore = Math.max(merged.stats.bestScore, merged.records.score);
  merged.stats.bestStreak = Math.max(merged.stats.bestStreak, merged.records.streak);
  merged.stats.bestVegasBank = Math.max(merged.stats.bestVegasBank, merged.records.vegas);
  return normalizeState(merged);
}
