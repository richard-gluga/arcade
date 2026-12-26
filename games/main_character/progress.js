// Main Character — Shared Browser & Server Cloud-Save / Score Contract
// Must stay byte-for-byte identical between functions/src/contracts/main-character.js and games/main-character/dist/progress.js

export const MODES = Object.freeze(['standard', 'pressure', 'sandbox']);
export const STAT_KEYS = Object.freeze(['happiness', 'health', 'intelligence', 'looks', 'socials', 'conformity']);
export const NPC_KEYS = Object.freeze(['family', 'maya', 'chloe', 'dev', 'sloane', 'partner']);
export const OUTFIT_KEYS = Object.freeze(['head', 'top', 'bottom', 'shoes']);

export const HEAD_COUNT = 6;
export const TOP_COUNT = 7;
export const BOTTOM_COUNT = 6;
export const SHOE_COUNT = 6;
export const HAIR_STYLE_COUNT = 6;

const SLOT_OFFSETS = Object.freeze({
  head: 0,
  top: HEAD_COUNT,
  bottom: HEAD_COUNT + TOP_COUNT,
  shoes: HEAD_COUNT + TOP_COUNT + BOTTOM_COUNT,
});
const SLOT_COUNTS = Object.freeze({
  head: HEAD_COUNT,
  top: TOP_COUNT,
  bottom: BOTTOM_COUNT,
  shoes: SHOE_COUNT,
});

export const TOTAL_GARMENTS = HEAD_COUNT + TOP_COUNT + BOTTOM_COUNT + SHOE_COUNT; // 25
export const MAX_CLOTHES_MASK = (1 << TOTAL_GARMENTS) - 1;

export function garmentBit(slot, index) {
  if (!Object.hasOwn(SLOT_OFFSETS, slot)) return 0;
  const max = SLOT_COUNTS[slot];
  if (!Number.isInteger(index) || index < 0 || index >= max) return 0;
  return 1 << (SLOT_OFFSETS[slot] + index);
}

export const STARTER_CLOTHES_MASK =
  garmentBit('head', 0) |
  garmentBit('head', 1) |
  garmentBit('top', 0) |
  garmentBit('top', 1) |
  garmentBit('bottom', 0) |
  garmentBit('bottom', 1) |
  garmentBit('shoes', 0) |
  garmentBit('shoes', 1) |
  garmentBit('shoes', 2);

export const TURNS_PER_YEAR = 3;
export const MAX_AGE = 120;
export const MAX_SCORE = 10_000_000;
export const MAX_FOLLOWERS = 100_000_000;
export const MAX_MONEY = 1_000_000_000;
export const MAX_ACADEMIC = 1_000;
export const CAREER_COUNT = 7;
export const MAX_CAREER_LEVEL = 10;
export const MAX_HOUSING_TIER = 4;
export const TREND_COUNT = 6;
export const AVATAR_STYLE_COUNT = 6;
export const MAX_DILEMMA_ID = 40;
export const MAX_ACTIONS = 100_000;
export const MAX_LIVES = 100_000;
export const ARCHETYPE_MASK_MAX = 65_535;
export const QUEST_MASK_MAX = 65_535;
export const MAX_TICKETS = 999;
export const MAX_STREAK = 200;
export const MAX_FOOTPRINT = 31;
export const NPC_MET_MAX = (1 << NPC_KEYS.length) - 1;
export const MAX_SEED = 2_147_483_647;

const ROOT_KEYS = Object.freeze([
  'version',
  'mode',
  'options',
  'archetypes',
  'wardrobeUnlocks',
  'run',
  'stats',
  'records',
]);

const OPTION_KEYS = Object.freeze(['particles', 'cameraMotion', 'graphicsQuality']);

const RUN_KEYS = Object.freeze([
  'mode',
  'age',
  'turn',
  'seed',
  'trend',
  'avatarStyle',
  'hairStyle',
  'stats',
  'money',
  'lifetimeEarned',
  'followers',
  'peakFollowers',
  'academic',
  'careerTrack',
  'careerLevel',
  'housingTier',
  'burnout',
  'streak',
  'tickets',
  'questsClaimed',
  'footprint',
  'outfit',
  'ownedClothes',
  'npcs',
  'npcMet',
  'dilemma',
  'postsCount',
  'dressCount',
  'focusCount',
  'turnFlags',
  'score',
]);

const CAREER_STAT_KEYS = Object.freeze([
  'livesPlayed',
  'livesCompleted',
  'totalPosts',
  'viralHits',
  'totalOutfits',
  'focusSessions',
]);

const RECORD_KEYS = Object.freeze(['score', 'followers', 'earned', 'years']);

function isPlainObject(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

function hasExactKeys(obj, keys) {
  if (!isPlainObject(obj)) return false;
  const actual = Object.keys(obj);
  if (actual.length !== keys.length) return false;
  for (const k of keys) {
    if (!Object.hasOwn(obj, k)) return false;
  }
  return true;
}

function isInt(v, min, max) {
  return Number.isSafeInteger(v) && v >= min && v <= max;
}

export function emptyRecords() {
  return {
    score: 0,
    followers: 0,
    earned: 0,
    years: 0,
  };
}

export function emptyState(mode = 'standard') {
  const safeMode = MODES.includes(mode) ? mode : 'standard';
  return {
    version: 1,
    mode: safeMode,
    options: {
      particles: true,
      cameraMotion: true,
      graphicsQuality: 2,
    },
    archetypes: 0,
    wardrobeUnlocks: STARTER_CLOTHES_MASK,
    run: null,
    stats: {
      livesPlayed: 0,
      livesCompleted: 0,
      totalPosts: 0,
      viralHits: 0,
      totalOutfits: 0,
      focusSessions: 0,
    },
    records: emptyRecords(),
  };
}

export function validOutfit(outfit, ownedClothes = MAX_CLOTHES_MASK) {
  if (!hasExactKeys(outfit, OUTFIT_KEYS)) return false;
  if (!isInt(outfit.head, 0, HEAD_COUNT - 1)) return false;
  if (!isInt(outfit.top, 0, TOP_COUNT - 1)) return false;
  if (!isInt(outfit.bottom, 0, BOTTOM_COUNT - 1)) return false;
  if (!isInt(outfit.shoes, 0, SHOE_COUNT - 1)) return false;
  for (const slot of OUTFIT_KEYS) {
    const bit = garmentBit(slot, outfit[slot]);
    if ((ownedClothes & bit) === 0) return false;
  }
  return true;
}

export function validRun(run) {
  if (!hasExactKeys(run, RUN_KEYS)) return false;
  if (!MODES.includes(run.mode)) return false;
  if (!isInt(run.age, 0, MAX_AGE)) return false;
  if (!isInt(run.turn, 0, TURNS_PER_YEAR - 1)) return false;
  if (!isInt(run.seed, 1, MAX_SEED)) return false;
  if (!isInt(run.trend, 0, TREND_COUNT - 1)) return false;
  if (!isInt(run.avatarStyle, 0, AVATAR_STYLE_COUNT - 1)) return false;
  if (!isInt(run.hairStyle, 0, HAIR_STYLE_COUNT - 1)) return false;

  if (!hasExactKeys(run.stats, STAT_KEYS)) return false;
  for (const k of STAT_KEYS) {
    if (!isInt(run.stats[k], 0, 100)) return false;
  }

  if (!isInt(run.money, 0, MAX_MONEY)) return false;
  if (!isInt(run.lifetimeEarned, 0, MAX_MONEY)) return false;
  if (!isInt(run.followers, 0, MAX_FOLLOWERS)) return false;
  if (!isInt(run.peakFollowers, run.followers, MAX_FOLLOWERS)) return false;
  if (!isInt(run.academic, 0, MAX_ACADEMIC)) return false;
  if (!isInt(run.careerTrack, 0, CAREER_COUNT - 1)) return false;
  if (!isInt(run.careerLevel, 0, MAX_CAREER_LEVEL)) return false;
  if (run.careerTrack === 0 && run.careerLevel !== 0) return false;
  if (!isInt(run.housingTier, 0, MAX_HOUSING_TIER)) return false;
  if (!isInt(run.burnout, 0, 1)) return false;
  if (!isInt(run.streak, 0, MAX_STREAK)) return false;
  if (!isInt(run.tickets, 0, MAX_TICKETS)) return false;
  if (!isInt(run.questsClaimed, 0, QUEST_MASK_MAX)) return false;
  if (!isInt(run.footprint, 0, MAX_FOOTPRINT)) return false;

  if (!isInt(run.ownedClothes, 0, MAX_CLOTHES_MASK)) return false;
  if ((run.ownedClothes & STARTER_CLOTHES_MASK) !== STARTER_CLOTHES_MASK) return false;
  if (!validOutfit(run.outfit, run.ownedClothes)) return false;

  if (!hasExactKeys(run.npcs, NPC_KEYS)) return false;
  for (const k of NPC_KEYS) {
    if (!isInt(run.npcs[k], 0, 100)) return false;
  }
  if (!isInt(run.npcMet, 1, NPC_MET_MAX)) return false;

  if (!isInt(run.dilemma, 0, MAX_DILEMMA_ID)) return false;
  if (!isInt(run.postsCount, 0, MAX_ACTIONS)) return false;
  if (!isInt(run.dressCount, 0, MAX_ACTIONS)) return false;
  if (!isInt(run.focusCount, 0, MAX_ACTIONS)) return false;
  if (!isInt(run.turnFlags, 0, 15)) return false;
  if (!isInt(run.score, 0, MAX_SCORE)) return false;

  return true;
}

export function validRecords(rec) {
  if (!hasExactKeys(rec, RECORD_KEYS)) return false;
  return (
    isInt(rec.score, 0, MAX_SCORE) &&
    isInt(rec.followers, 0, MAX_FOLLOWERS) &&
    isInt(rec.earned, 0, MAX_MONEY) &&
    isInt(rec.years, 0, MAX_AGE)
  );
}

export function validState(state) {
  if (!hasExactKeys(state, ROOT_KEYS)) return false;
  if (state.version !== 1) return false;
  if (!MODES.includes(state.mode)) return false;

  if (!hasExactKeys(state.options, OPTION_KEYS)) return false;
  if (typeof state.options.particles !== 'boolean') return false;
  if (typeof state.options.cameraMotion !== 'boolean') return false;
  if (!isInt(state.options.graphicsQuality, 0, 2)) return false;

  if (!isInt(state.archetypes, 0, ARCHETYPE_MASK_MAX)) return false;
  if (!isInt(state.wardrobeUnlocks, 0, MAX_CLOTHES_MASK)) return false;
  if ((state.wardrobeUnlocks & STARTER_CLOTHES_MASK) !== STARTER_CLOTHES_MASK) return false;

  if (state.run !== null && !validRun(state.run)) return false;

  if (!hasExactKeys(state.stats, CAREER_STAT_KEYS)) return false;
  for (const k of CAREER_STAT_KEYS) {
    if (!isInt(state.stats[k], 0, MAX_LIVES * 100)) return false;
  }
  if (state.stats.livesCompleted > state.stats.livesPlayed) return false;

  if (!validRecords(state.records)) return false;
  return true;
}

export function normalizeState(state) {
  if (!validState(state)) return emptyState();
  const copy = structuredClone(state);
  copy.records = recordsFromState(copy);
  if (copy.run) {
    copy.wardrobeUnlocks |= copy.run.ownedClothes;
  }
  return copy;
}

export function canReplace(previous, candidate) {
  if (!validState(candidate)) return false;
  if (!previous || !isPlainObject(previous) || typeof previous.version !== 'number') return true;
  return candidate.version >= previous.version;
}

function clampRecordField(val, max) {
  return isInt(val, 0, max) ? val : 0;
}

export function recordsFromState(state) {
  if (!isPlainObject(state) || !isPlainObject(state.records)) return emptyRecords();
  let score = clampRecordField(state.records.score, MAX_SCORE);
  let followers = clampRecordField(state.records.followers, MAX_FOLLOWERS);
  let earned = clampRecordField(state.records.earned, MAX_MONEY);
  let years = clampRecordField(state.records.years, MAX_AGE);

  if (state.run && validRun(state.run) && state.run.mode !== 'sandbox') {
    score = Math.max(score, state.run.score);
    followers = Math.max(followers, state.run.peakFollowers);
    earned = Math.max(earned, state.run.lifetimeEarned);
    years = Math.max(years, state.run.age);
  }
  return { score, followers, earned, years };
}

export function mergeAllTime(previous, candidate) {
  const a = isPlainObject(previous) ? previous : emptyRecords();
  const b = isPlainObject(candidate) ? candidate : emptyRecords();
  return {
    score: Math.max(clampRecordField(a.score, MAX_SCORE), clampRecordField(b.score, MAX_SCORE)),
    followers: Math.max(clampRecordField(a.followers, MAX_FOLLOWERS), clampRecordField(b.followers, MAX_FOLLOWERS)),
    earned: Math.max(clampRecordField(a.earned, MAX_MONEY), clampRecordField(b.earned, MAX_MONEY)),
    years: Math.max(clampRecordField(a.years, MAX_AGE), clampRecordField(b.years, MAX_AGE)),
  };
}

export function mergeRecords(preferred, other) {
  const base = validState(preferred) ? normalizeState(preferred) : emptyState();
  if (!validState(other)) return base;
  const alt = normalizeState(other);
  base.records = mergeAllTime(recordsFromState(base), recordsFromState(alt));
  base.archetypes |= alt.archetypes;
  base.wardrobeUnlocks |= alt.wardrobeUnlocks;
  return base;
}
