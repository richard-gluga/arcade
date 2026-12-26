// Pure shared save contract for The Channel Cipher. Keep byte-identical between
// functions/src/contracts/channel-cipher.js and games/channel-cipher/dist/contract.js.

export const LOCATIONS = Object.freeze([
  'eiffel', 'arc', 'seine', 'cite', 'louvre', 'orsay',
  'opera', 'passages', 'latin', 'montmartre', 'versailles', 'disneyland',
  'eurostar',
  'westminster', 'tower', 'city', 'british-museum', 'legal', 'south-ken',
  'west-end', 'mayfair', 'borough', 'hampton-court', 'wb-studio',
  'bodleian', 'christ-church', 'oxford-science',
]);

export const LOCATION_REGION = Object.freeze({
  eiffel: 'paris', arc: 'paris', seine: 'paris', cite: 'paris', louvre: 'paris', orsay: 'paris',
  opera: 'paris', passages: 'paris', latin: 'paris', montmartre: 'paris', versailles: 'paris', disneyland: 'paris',
  eurostar: 'channel',
  westminster: 'london', tower: 'london', city: 'london', 'british-museum': 'london', legal: 'london', 'south-ken': 'london',
  'west-end': 'london', mayfair: 'london', borough: 'london', 'hampton-court': 'london', 'wb-studio': 'london',
  bodleian: 'oxford', 'christ-church': 'oxford', 'oxford-science': 'oxford',
});

export const PUZZLES = Object.freeze([
  'eiffel-dial',
  'cite-rose',
  'louvre-ledger',
  'eurostar-signal',
  'westminster-poets',
  'british-cipher',
  'hampton-maze',
  'oxford-vault',
]);

export const CIPHER_PUZZLES = Object.freeze([
  'cite-rose',
  'louvre-ledger',
  'eurostar-signal',
  'westminster-poets',
  'british-cipher',
  'oxford-vault',
]);

export const LIMITS = Object.freeze({
  score: 50000,
  places: LOCATIONS.length,
  trivia: LOCATIONS.length,
  puzzles: PUZZLES.length,
  spots: LOCATIONS.length * 4,
  funds: 999999,
  day: 99,
  minute: 1439,
  energy: 100,
  oysterCapPence: 850,
  hints: 99,
  trips: 9999,
  kmTenths: 999999,
});

const LOCATION_SET = new Set(LOCATIONS);
const PUZZLE_SET = new Set(PUZZLES);
const PHASES = new Set(['new', 'active', 'solved']);

export function computeScore(s) {
  if (!s || typeof s !== 'object') return 0;
  const visitedCount = Array.isArray(s.visited) ? s.visited.length : 0;
  const spotCount = Array.isArray(s.spots) ? s.spots.length : 0;
  const expCount = Array.isArray(s.experiences) ? s.experiences.length : 0;
  const triviaCount = Array.isArray(s.trivia) ? s.trivia.length : 0;
  const puzzleCount = Array.isArray(s.puzzles) ? s.puzzles.length : 0;
  const hints = Number.isSafeInteger(s.hints) && s.hints >= 0 ? s.hints : 0;
  const solveBonus = s.phase === 'solved' ? Math.max(750, 1500 - hints * 50) : 0;
  const grandTourBonus = s.phase === 'solved' && visitedCount >= LOCATIONS.length ? 1000 : 0;
  return Math.min(
    LIMITS.score,
    visitedCount * 100 +
      spotCount * 35 +
      expCount * 120 +
      triviaCount * 150 +
      puzzleCount * 350 +
      solveBonus +
      grandTourBonus,
  );
}

export function emptyState() {
  const base = {
    version: 1,
    phase: 'new',
    loc: 'eiffel',
    region: 'paris',
    day: 1,
    minute: 540,
    eurCents: 32000,
    gbpPence: 30000,
    energy: 100,
    navigoDay: 0,
    oysterDay: 0,
    oysterSpentPence: 0,
    visited: ['eiffel'],
    spots: [],
    trivia: [],
    experiences: [],
    puzzles: [],
    stamps: [],
    hints: 0,
    trips: 0,
    kmTenths: 0,
    best: { score: 0, places: 0, trivia: 0, puzzles: 0 },
  };
  return base;
}

const KEYS = Object.keys(emptyState()).sort().join(',');
const BEST_KEYS = 'places,puzzles,score,trivia';

const int = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;

function uniqueStrings(arr, allowedSet) {
  if (!Array.isArray(arr) || arr.length > allowedSet.size) return false;
  const seen = new Set();
  for (const v of arr) {
    if (typeof v !== 'string' || !allowedSet.has(v) || seen.has(v)) return false;
    seen.add(v);
  }
  return true;
}

function uniqueInts(arr, maxVal, maxLen = maxVal + 1) {
  if (!Array.isArray(arr) || arr.length > maxLen) return false;
  const seen = new Set();
  for (const v of arr) {
    if (!int(v, 0, maxVal) || seen.has(v)) return false;
    seen.add(v);
  }
  return true;
}

export function validBest(b) {
  if (!b || typeof b !== 'object' || Array.isArray(b)) return false;
  if (Object.keys(b).sort().join(',') !== BEST_KEYS) return false;
  return (
    int(b.score, 0, LIMITS.score) &&
    int(b.places, 0, LIMITS.places) &&
    int(b.trivia, 0, LIMITS.trivia) &&
    int(b.puzzles, 0, LIMITS.puzzles)
  );
}

export function validState(s) {
  if (!s || typeof s !== 'object' || Array.isArray(s)) return false;
  if (Object.keys(s).sort().join(',') !== KEYS) return false;
  if (s.version !== 1) return false;
  if (!PHASES.has(s.phase)) return false;
  if (!LOCATION_SET.has(s.loc)) return false;
  if (s.region !== LOCATION_REGION[s.loc]) return false;
  if (
    !int(s.day, 1, LIMITS.day) ||
    !int(s.minute, 0, LIMITS.minute) ||
    !int(s.eurCents, 0, LIMITS.funds) ||
    !int(s.gbpPence, 0, LIMITS.funds) ||
    !int(s.energy, 0, LIMITS.energy) ||
    !int(s.navigoDay, 0, LIMITS.day) ||
    !int(s.oysterDay, 0, LIMITS.day) ||
    !int(s.oysterSpentPence, 0, LIMITS.oysterCapPence) ||
    !int(s.hints, 0, LIMITS.hints) ||
    !int(s.trips, 0, LIMITS.trips) ||
    !int(s.kmTenths, 0, LIMITS.kmTenths)
  ) {
    return false;
  }
  if (!uniqueStrings(s.visited, LOCATION_SET) || !s.visited.includes(s.loc)) return false;
  if (!uniqueInts(s.spots, LIMITS.spots - 1, LIMITS.spots)) return false;
  if (!uniqueStrings(s.trivia, LOCATION_SET)) return false;
  if (!uniqueStrings(s.experiences, LOCATION_SET)) return false;
  if (!uniqueStrings(s.puzzles, PUZZLE_SET)) return false;
  if (!uniqueInts(s.stamps, CIPHER_PUZZLES.length - 1, CIPHER_PUZZLES.length)) return false;
  // Every collected cipher stamp must correspond to its solved cipher puzzle
  for (const idx of s.stamps) {
    if (!s.puzzles.includes(CIPHER_PUZZLES[idx])) return false;
  }
  // Solved phase requires all 6 cipher stamps
  if (s.phase === 'solved' && s.stamps.length < CIPHER_PUZZLES.length) return false;
  if (!validBest(s.best)) return false;
  if (s.phase === 'new') {
    if (
      s.loc !== 'eiffel' ||
      s.visited.length !== 1 ||
      s.spots.length ||
      s.trivia.length ||
      s.experiences.length ||
      s.puzzles.length ||
      s.stamps.length ||
      s.trips
    ) {
      return false;
    }
  }
  const currentScore = s.phase === 'new' ? 0 : computeScore(s);
  const currentPlaces = s.phase === 'new' ? 0 : s.visited.length;
  if (
    s.best.score < currentScore ||
    s.best.places < currentPlaces ||
    s.best.trivia < s.trivia.length ||
    s.best.puzzles < s.puzzles.length
  ) {
    return false;
  }
  return true;
}

export function canReplace(old, next) {
  return (!old || old.version <= next?.version) && validState(next);
}

export function mergeAllTime(previous, candidate) {
  const pick = (field, max) =>
    Math.max(
      ...[previous, candidate].map((o) => (int(o?.[field], 0, max) ? o[field] : 0)),
    );
  return {
    score: pick('score', LIMITS.score),
    places: pick('places', LIMITS.places),
    trivia: pick('trivia', LIMITS.trivia),
    puzzles: pick('puzzles', LIMITS.puzzles),
  };
}

export function recordsFromState(s) {
  if (!s || typeof s !== 'object') return mergeAllTime(null, null);
  const current =
    s.phase === 'new'
      ? { score: 0, places: 0, trivia: 0, puzzles: 0 }
      : {
          score: computeScore(s),
          places: Array.isArray(s.visited) ? s.visited.length : 0,
          trivia: Array.isArray(s.trivia) ? s.trivia.length : 0,
          puzzles: Array.isArray(s.puzzles) ? s.puzzles.length : 0,
        };
  return mergeAllTime(s.best, current);
}

export function mergeRecords(preferred, other) {
  const out = validState(preferred) ? structuredClone(preferred) : emptyState();
  const a = recordsFromState(out);
  const b = validState(other) ? recordsFromState(other) : null;
  out.best = mergeAllTime(a, b);
  return out;
}
