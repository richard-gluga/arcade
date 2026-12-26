export const MODES = Object.freeze(['campaign', 'sandbox', 'challenge']);
export const MATERIALS = Object.freeze([
  'wood',
  'deck',
  'stone',
  'cable',
  'steel',
  'concrete',
  'hydraulic',
  'damper',
  'carbon',
]);
export const SANDBOX_TERRAINS = Object.freeze([
  'meadow',
  'gorge',
  'canal',
  'faultline',
  'spires',
]);

export const MAX_LEVELS = 18;
export const MAX_STARS = MAX_LEVELS * 3;
export const MAX_SCORE = 10_000_000;
export const MAX_CHALLENGES = 9_999;
export const MAX_COST = 10_000_000;
export const MAX_BLUEPRINTS = 24;
export const MAX_JOINTS = 240;
export const MAX_MEMBERS = 480;
export const COORD_MIN = -6_000;
export const COORD_MAX = 6_000;

export const RECORD_KEYS = Object.freeze(['score', 'stars', 'cleared', 'challenges']);
export const STAT_KEYS = Object.freeze([
  'totalScore',
  'starsEarned',
  'levelsCleared',
  'challengesCleared',
  'structuresTested',
  'unbreakableClears',
]);
export const LEVEL_REC_KEYS = Object.freeze([
  'id',
  'stars',
  'bestScore',
  'bestCost',
  'bestStress',
  'cleared',
]);
export const JOINT_KEYS = Object.freeze(['id', 'x', 'y', 'split']);
export const MEMBER_KEYS = Object.freeze(['a', 'b', 'mat', 'hydro']);
export const BLUEPRINT_KEYS = Object.freeze(['slot', 'terrain', 'joints', 'members']);
export const STATE_KEYS = Object.freeze([
  'version',
  'mode',
  'currentLevel',
  'challengeSeed',
  'unlocked',
  'levels',
  'blueprints',
  'stats',
  'records',
]);

const MAT_SET = new Set(MATERIALS);
const TERRAIN_SET = new Set(['', ...SANDBOX_TERRAINS]);

const exact = (value, keys) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  Object.keys(value).length === keys.length &&
  keys.every(key => Object.hasOwn(value, key));

const int = (value, min, max) =>
  Number.isSafeInteger(value) && value >= min && value <= max;

export function unlockedForClearedCount(clearedHighest = 0) {
  const list = ['wood', 'deck'];
  if (clearedHighest >= 2) list.push('stone');
  if (clearedHighest >= 4) list.push('cable');
  if (clearedHighest >= 6) list.push('steel');
  if (clearedHighest >= 8) list.push('concrete');
  if (clearedHighest >= 10) list.push('hydraulic');
  if (clearedHighest >= 12) list.push('damper');
  if (clearedHighest >= 15) list.push('carbon');
  return list;
}

export function starterUnlocked() {
  return ['wood', 'deck'];
}

export function emptyState(mode = 'campaign') {
  const m = MODES.includes(mode) ? mode : 'campaign';
  return {
    version: 1,
    mode: m,
    currentLevel: 1,
    challengeSeed: 104729,
    unlocked: starterUnlocked(),
    levels: [],
    blueprints: [],
    stats: {
      totalScore: 0,
      starsEarned: 0,
      levelsCleared: 0,
      challengesCleared: 0,
      structuresTested: 0,
      unbreakableClears: 0,
    },
    records: {
      score: 0,
      stars: 0,
      cleared: 0,
      challenges: 0,
    },
  };
}

function validSlotId(slot) {
  if (typeof slot !== 'string') return false;
  if (slot === 'sandbox' || slot === 'challenge') return true;
  if (!/^L([1-9]|1[0-8])$/.test(slot)) return false;
  return true;
}

function validBlueprint(bp) {
  if (!exact(bp, BLUEPRINT_KEYS)) return false;
  if (!validSlotId(bp.slot)) return false;
  if (typeof bp.terrain !== 'string' || !TERRAIN_SET.has(bp.terrain)) return false;
  if (!Array.isArray(bp.joints) || bp.joints.length > MAX_JOINTS) return false;
  if (!Array.isArray(bp.members) || bp.members.length > MAX_MEMBERS) return false;

  const jointIds = new Set();
  for (const j of bp.joints) {
    if (!exact(j, JOINT_KEYS)) return false;
    if (!int(j.id, 1, 10_000) || jointIds.has(j.id)) return false;
    if (!int(j.x, COORD_MIN, COORD_MAX) || !int(j.y, COORD_MIN, COORD_MAX)) return false;
    if (typeof j.split !== 'boolean') return false;
    jointIds.add(j.id);
  }

  for (const m of bp.members) {
    if (!exact(m, MEMBER_KEYS)) return false;
    if (!int(m.a, 1, 10_000) || !int(m.b, 1, 10_000) || m.a === m.b) return false;
    if (!jointIds.has(m.a) || !jointIds.has(m.b)) return false;
    if (typeof m.mat !== 'string' || !MAT_SET.has(m.mat)) return false;
    if (!int(m.hydro, -60, 60)) return false;
  }
  return true;
}

function validLevelEntry(entry) {
  if (!exact(entry, LEVEL_REC_KEYS)) return false;
  if (!int(entry.id, 1, MAX_LEVELS)) return false;
  if (!int(entry.stars, 0, 3)) return false;
  if (!int(entry.bestScore, 0, 250_000)) return false;
  if (!int(entry.bestCost, 0, MAX_COST)) return false;
  if (!int(entry.bestStress, 0, 200)) return false;
  if (typeof entry.cleared !== 'boolean') return false;
  if (entry.cleared && entry.stars < 1) return false;
  if (!entry.cleared && entry.stars > 0) return false;
  return true;
}

export function validState(state) {
  if (!exact(state, STATE_KEYS)) return false;
  if (state.version !== 1) return false;
  if (typeof state.mode !== 'string' || !MODES.includes(state.mode)) return false;
  if (!int(state.currentLevel, 1, MAX_LEVELS)) return false;
  if (!int(state.challengeSeed, 1, 2_147_483_646)) return false;

  if (!Array.isArray(state.unlocked) || state.unlocked.length < 2 || state.unlocked.length > MATERIALS.length) {
    return false;
  }
  const seenMat = new Set();
  for (const mat of state.unlocked) {
    if (typeof mat !== 'string' || !MAT_SET.has(mat) || seenMat.has(mat)) return false;
    seenMat.add(mat);
  }
  if (!seenMat.has('wood') || !seenMat.has('deck')) return false;

  if (!Array.isArray(state.levels) || state.levels.length > MAX_LEVELS) return false;
  const seenLevels = new Set();
  for (const lv of state.levels) {
    if (!validLevelEntry(lv) || seenLevels.has(lv.id)) return false;
    seenLevels.add(lv.id);
  }

  if (!Array.isArray(state.blueprints) || state.blueprints.length > MAX_BLUEPRINTS) return false;
  const seenSlots = new Set();
  for (const bp of state.blueprints) {
    if (!validBlueprint(bp) || seenSlots.has(bp.slot)) return false;
    seenSlots.add(bp.slot);
  }

  if (!exact(state.stats, STAT_KEYS)) return false;
  if (!int(state.stats.totalScore, 0, MAX_SCORE)) return false;
  if (!int(state.stats.starsEarned, 0, MAX_STARS)) return false;
  if (!int(state.stats.levelsCleared, 0, MAX_LEVELS)) return false;
  if (!int(state.stats.challengesCleared, 0, MAX_CHALLENGES)) return false;
  if (!int(state.stats.structuresTested, 0, 10_000_000)) return false;
  if (!int(state.stats.unbreakableClears, 0, 10_000_000)) return false;

  if (!exact(state.records, RECORD_KEYS)) return false;
  if (!int(state.records.score, 0, MAX_SCORE)) return false;
  if (!int(state.records.stars, 0, MAX_STARS)) return false;
  if (!int(state.records.cleared, 0, MAX_LEVELS)) return false;
  if (!int(state.records.challenges, 0, MAX_CHALLENGES)) return false;

  return true;
}

export function canReplace(previous, next) {
  if (!validState(next)) return false;
  if (!previous) return true;
  return (previous.version || 1) <= next.version;
}

export function deriveCampaignTotals(state) {
  const levels = Array.isArray(state?.levels) ? state.levels : [];
  let campaignScore = 0;
  let stars = 0;
  let cleared = 0;
  let highestCleared = 0;
  for (const lv of levels) {
    if (!lv || typeof lv !== 'object') continue;
    if (lv.cleared) {
      cleared += 1;
      if (lv.id > highestCleared) highestCleared = lv.id;
    }
    stars += int(lv.stars, 0, 3) ? lv.stars : 0;
    campaignScore += int(lv.bestScore, 0, 250_000) ? lv.bestScore : 0;
  }
  const challenges = int(state?.stats?.challengesCleared, 0, MAX_CHALLENGES)
    ? state.stats.challengesCleared
    : 0;
  const totalScore = Math.min(MAX_SCORE, campaignScore + challenges * 2_500);
  return {
    totalScore,
    stars: Math.min(MAX_STARS, stars),
    cleared: Math.min(MAX_LEVELS, cleared),
    challenges,
    highestCleared,
  };
}

export function recordsFromState(state) {
  if (!state || typeof state !== 'object') {
    return { score: 0, stars: 0, cleared: 0, challenges: 0 };
  }
  const rec = state.records || {};
  const derived = deriveCampaignTotals(state);
  const st = state.stats || {};
  return {
    score: Math.min(
      MAX_SCORE,
      Math.max(
        int(rec.score, 0, MAX_SCORE) ? rec.score : 0,
        int(st.totalScore, 0, MAX_SCORE) ? st.totalScore : 0,
        derived.totalScore
      )
    ),
    stars: Math.min(
      MAX_STARS,
      Math.max(
        int(rec.stars, 0, MAX_STARS) ? rec.stars : 0,
        int(st.starsEarned, 0, MAX_STARS) ? st.starsEarned : 0,
        derived.stars
      )
    ),
    cleared: Math.min(
      MAX_LEVELS,
      Math.max(
        int(rec.cleared, 0, MAX_LEVELS) ? rec.cleared : 0,
        int(st.levelsCleared, 0, MAX_LEVELS) ? st.levelsCleared : 0,
        derived.cleared
      )
    ),
    challenges: Math.min(
      MAX_CHALLENGES,
      Math.max(
        int(rec.challenges, 0, MAX_CHALLENGES) ? rec.challenges : 0,
        derived.challenges
      )
    ),
  };
}

export function mergeAllTime(existing = {}, incoming = {}) {
  const num = (v, max) => (int(v, 0, max) ? v : 0);
  return {
    score: Math.max(num(existing.score, MAX_SCORE), num(incoming.score, MAX_SCORE)),
    stars: Math.max(num(existing.stars, MAX_STARS), num(incoming.stars, MAX_STARS)),
    cleared: Math.max(num(existing.cleared, MAX_LEVELS), num(incoming.cleared, MAX_LEVELS)),
    challenges: Math.max(num(existing.challenges, MAX_CHALLENGES), num(incoming.challenges, MAX_CHALLENGES)),
  };
}

export function normalizeState(state) {
  if (!validState(state)) return emptyState();
  const derived = deriveCampaignTotals(state);
  const autoUnlocked = unlockedForClearedCount(derived.highestCleared);
  const unlockedSet = new Set([...state.unlocked, ...autoUnlocked]);
  const unlocked = MATERIALS.filter(m => unlockedSet.has(m));
  const stats = {
    ...state.stats,
    totalScore: Math.max(state.stats.totalScore, derived.totalScore),
    starsEarned: derived.stars,
    levelsCleared: derived.cleared,
  };
  const next = {
    ...state,
    unlocked,
    stats,
  };
  return {
    ...next,
    records: recordsFromState(next),
  };
}

function mergeLevelLists(listA = [], listB = []) {
  const map = new Map();
  for (const item of [...listA, ...listB]) {
    if (!validLevelEntry(item)) continue;
    const prev = map.get(item.id);
    if (!prev) {
      map.set(item.id, { ...item });
    } else {
      const cleared = prev.cleared || item.cleared;
      const stars = Math.max(prev.stars, item.stars);
      const bestScore = Math.max(prev.bestScore, item.bestScore);
      const bestCost =
        prev.bestCost > 0 && item.bestCost > 0
          ? Math.min(prev.bestCost, item.bestCost)
          : Math.max(prev.bestCost, item.bestCost);
      const bestStress =
        prev.bestStress > 0 && item.bestStress > 0
          ? Math.min(prev.bestStress, item.bestStress)
          : Math.max(prev.bestStress, item.bestStress);
      map.set(item.id, {
        id: item.id,
        cleared,
        stars: cleared ? Math.max(1, stars) : 0,
        bestScore,
        bestCost,
        bestStress,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.id - b.id);
}

export function mergeRecords(localState, cloudState) {
  const localOk = validState(localState);
  const cloudOk = validState(cloudState);
  if (!localOk && !cloudOk) return emptyState();
  if (!localOk) return normalizeState(cloudState);
  if (!cloudOk) return normalizeState(localState);

  const combinedRecords = mergeAllTime(recordsFromState(localState), recordsFromState(cloudState));
  const localDerived = deriveCampaignTotals(localState);
  const cloudDerived = deriveCampaignTotals(cloudState);
  const localWeight =
    localDerived.totalScore +
    localDerived.stars * 500 +
    localState.blueprints.length * 100 +
    localState.stats.structuresTested * 5;
  const cloudWeight =
    cloudDerived.totalScore +
    cloudDerived.stars * 500 +
    cloudState.blueprints.length * 100 +
    cloudState.stats.structuresTested * 5;

  const primary = cloudWeight >= localWeight ? cloudState : localState;
  const secondary = cloudWeight >= localWeight ? localState : cloudState;

  const bpMap = new Map();
  for (const bp of secondary.blueprints) bpMap.set(bp.slot, bp);
  for (const bp of primary.blueprints) bpMap.set(bp.slot, bp);

  const unlockedSet = new Set([...localState.unlocked, ...cloudState.unlocked]);
  const merged = normalizeState({
    ...primary,
    unlocked: MATERIALS.filter(m => unlockedSet.has(m)),
    levels: mergeLevelLists(localState.levels, cloudState.levels),
    blueprints: [...bpMap.values()].slice(0, MAX_BLUEPRINTS),
    stats: {
      totalScore: Math.max(localState.stats.totalScore, cloudState.stats.totalScore),
      starsEarned: Math.max(localState.stats.starsEarned, cloudState.stats.starsEarned),
      levelsCleared: Math.max(localState.stats.levelsCleared, cloudState.stats.levelsCleared),
      challengesCleared: Math.max(localState.stats.challengesCleared, cloudState.stats.challengesCleared),
      structuresTested: Math.max(localState.stats.structuresTested, cloudState.stats.structuresTested),
      unbreakableClears: Math.max(localState.stats.unbreakableClears, cloudState.stats.unbreakableClears),
    },
    records: combinedRecords,
  });
  return { ...merged, records: mergeAllTime(merged.records, combinedRecords) };
}
