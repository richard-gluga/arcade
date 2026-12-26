export const CLASSES = Object.freeze(['technomancer', 'ronin', 'paladin', 'hexslinger', 'necrorigger']);
export const SLOTS = Object.freeze(['weapon', 'armor', 'helm', 'boots', 'implant', 'relic']);
export const STAT_KEYS = Object.freeze(['atk', 'mag', 'def', 'hp', 'flux', 'crit', 'haste', 'leech', 'cdr', 'speed', 'find']);
export const ATTR_KEYS = Object.freeze(['vit', 'syn', 'ref', 'aeg']);
export const RECORD_KEYS = Object.freeze(['renown', 'depth', 'slain']);
export const ITEM_KEYS = Object.freeze(['uid', 'slot', 'rarity', 'ilvl', 'archetype', 'prefix', 'suffix', 'legendary', 'upgrade', 'stats']);
export const SKILL_TREE_KEYS = Object.freeze([
  'points',
  's0Core', 's0Branch', 's0Key',
  's1Core', 's1Branch', 's1Key',
  's2Core', 's2Branch', 's2Key',
  'ultCore', 'ultBranch',
]);
export const HERO_KEYS_V1 = Object.freeze([
  'level', 'xp', 'creds', 'zone', 'floor', 'seed', 'portalFloor', 'deepest', 'maxWaypoint',
  'hpPermille', 'fluxPermille', 'hpPots', 'fluxPots', 'points', 'attrs', 'blessing', 'blessingFloors',
  'nextUid', 'equipped', 'bag', 'shop',
]);
export const HERO_KEYS = Object.freeze([...HERO_KEYS_V1, 'skillTree']);
export const STATE_KEYS = Object.freeze(['version', 'activeClass', 'records', 'heroes']);

export const MAX_RENOWN = 1_000_000_000;
export const MAX_DEPTH = 9_999;
export const MAX_SLAIN = 10_000_000;
export const MAX_CREDS = 100_000_000;
export const MAX_XP = 1_000_000_000;
export const MAX_LEVEL = 999;
export const MAX_STAT_BIG = 1_000_000;
export const MAX_STAT_PCT = 500;
export const MAX_ATTR = 5_000;
export const MAX_BAG = 16;
export const MAX_SHOP = 8;
export const MAX_SEED = 2_147_483_646;
export const MAX_ITEM_UID = 999_999_999;

const exact = (value, keys) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  Object.keys(value).length === keys.length &&
  keys.every(key => Object.hasOwn(value, key));

const int = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;

export function emptyStats(overrides = {}) {
  const base = { atk: 0, mag: 0, def: 0, hp: 0, flux: 0, crit: 0, haste: 0, leech: 0, cdr: 0, speed: 0, find: 0 };
  for (const key of STAT_KEYS) {
    if (Object.hasOwn(overrides, key)) base[key] = overrides[key];
  }
  return base;
}

export function emptySkillTree(points = 2) {
  return {
    points: Math.max(0, Math.min(MAX_ATTR, Math.floor(points))),
    s0Core: 0,
    s0Branch: 0,
    s0Key: 0,
    s1Core: 0,
    s1Branch: 0,
    s1Key: 0,
    s2Core: 0,
    s2Branch: 0,
    s2Key: 0,
    ultCore: 0,
    ultBranch: 0,
  };
}

export function starterWeapon(classId) {
  const index = Math.max(0, CLASSES.indexOf(classId));
  const templates = [
    { atk: 5, mag: 14, flux: 18, crit: 4, cdr: 4 },
    { atk: 15, mag: 4, crit: 8, haste: 6, speed: 4 },
    { atk: 12, mag: 6, def: 10, hp: 32, leech: 2 },
    { atk: 13, mag: 6, crit: 7, haste: 5, find: 6 },
    { atk: 6, mag: 13, hp: 18, flux: 15, leech: 4 },
  ];
  return {
    uid: 1,
    slot: 'weapon',
    rarity: 0,
    ilvl: 1,
    archetype: index,
    prefix: 0,
    suffix: 0,
    legendary: 0,
    upgrade: 0,
    stats: emptyStats(templates[index]),
  };
}

export function starterArmor(classId) {
  const index = Math.max(0, CLASSES.indexOf(classId));
  const templates = [
    { def: 6, hp: 20, flux: 16 },
    { def: 8, hp: 26, speed: 3 },
    { def: 14, hp: 42 },
    { def: 7, hp: 24, crit: 3 },
    { def: 7, hp: 28, flux: 12 },
  ];
  return {
    uid: 2,
    slot: 'armor',
    rarity: 0,
    ilvl: 1,
    archetype: index,
    prefix: 1,
    suffix: 1,
    legendary: 0,
    upgrade: 0,
    stats: emptyStats(templates[index]),
  };
}

export function emptyHero(classId = 'technomancer') {
  const index = Math.max(0, CLASSES.indexOf(classId));
  return {
    level: 1,
    xp: 0,
    creds: 75,
    zone: 'town',
    floor: 0,
    seed: 10007 + index * 7919,
    portalFloor: 0,
    deepest: 0,
    maxWaypoint: 1,
    hpPermille: 1000,
    fluxPermille: 1000,
    hpPots: 3,
    fluxPots: 2,
    points: 0,
    attrs: { vit: 0, syn: 0, ref: 0, aeg: 0 },
    blessing: 0,
    blessingFloors: 0,
    nextUid: 3,
    equipped: {
      weapon: starterWeapon(classId),
      armor: starterArmor(classId),
      helm: null,
      boots: null,
      implant: null,
      relic: null,
    },
    bag: [],
    shop: [],
    skillTree: emptySkillTree(2),
  };
}

export function emptyRecords() {
  return { renown: 0, depth: 0, slain: 0 };
}

export function emptyState() {
  return {
    version: 2,
    activeClass: 'technomancer',
    records: emptyRecords(),
    heroes: Object.fromEntries(CLASSES.map(classId => [classId, emptyHero(classId)])),
  };
}

export function validStats(stats) {
  if (!exact(stats, STAT_KEYS)) return false;
  for (const key of ['atk', 'mag', 'def', 'hp', 'flux']) {
    if (!int(stats[key], 0, MAX_STAT_BIG)) return false;
  }
  for (const key of ['crit', 'haste', 'leech', 'cdr', 'speed', 'find']) {
    if (!int(stats[key], 0, MAX_STAT_PCT)) return false;
  }
  return true;
}

export function validItem(item) {
  if (!exact(item, ITEM_KEYS)) return false;
  if (!int(item.uid, 1, MAX_ITEM_UID)) return false;
  if (!SLOTS.includes(item.slot)) return false;
  if (!int(item.rarity, 0, 5)) return false;
  if (!int(item.ilvl, 1, MAX_DEPTH)) return false;
  if (!int(item.archetype, 0, 4)) return false;
  if (!int(item.prefix, 0, 19) || !int(item.suffix, 0, 19)) return false;
  if (!int(item.legendary, 0, 12)) return false;
  if (item.rarity < 4 && item.legendary !== 0) return false;
  if (!int(item.upgrade, 0, 10)) return false;
  return validStats(item.stats);
}

export function validSkillTree(st) {
  if (!exact(st, SKILL_TREE_KEYS)) return false;
  if (!int(st.points, 0, MAX_ATTR)) return false;
  let laneSpent = 0;
  for (const k of [0, 1, 2]) {
    const core = st[`s${k}Core`];
    const branch = st[`s${k}Branch`];
    const key = st[`s${k}Key`];
    if (!int(core, 0, 3) || !int(branch, 0, 2) || !int(key, 0, 2)) return false;
    if (branch > 0 && core < 1) return false;
    if (key > 0 && branch === 0) return false;
    laneSpent += core + (branch > 0 ? 1 : 0) + key;
  }
  if (!int(st.ultCore, 0, 2) || !int(st.ultBranch, 0, 2)) return false;
  if (st.ultCore > 0 && laneSpent < 1) return false;
  if (st.ultBranch > 0 && st.ultCore < 1) return false;
  return true;
}

export function validHero(hero, version = 2) {
  if (!exact(hero, version === 1 ? HERO_KEYS_V1 : HERO_KEYS)) return false;
  if (!int(hero.level, 1, MAX_LEVEL) || !int(hero.xp, 0, MAX_XP) || !int(hero.creds, 0, MAX_CREDS)) return false;
  if (!['town', 'dungeon'].includes(hero.zone)) return false;
  if (!int(hero.floor, 0, MAX_DEPTH)) return false;
  if (hero.zone === 'town' && hero.floor !== 0) return false;
  if (hero.zone === 'dungeon' && hero.floor < 1) return false;
  if (!int(hero.seed, 1, MAX_SEED)) return false;
  if (!int(hero.portalFloor, 0, MAX_DEPTH) || !int(hero.deepest, 0, MAX_DEPTH) || !int(hero.maxWaypoint, 1, MAX_DEPTH)) return false;
  if (hero.deepest < hero.floor || hero.deepest < hero.portalFloor) return false;
  if (hero.maxWaypoint > Math.max(1, hero.deepest)) return false;
  if (!int(hero.hpPermille, 1, 1000) || !int(hero.fluxPermille, 0, 1000)) return false;
  if (!int(hero.hpPots, 0, 20) || !int(hero.fluxPots, 0, 20)) return false;
  if (!int(hero.points, 0, MAX_ATTR) || !exact(hero.attrs, ATTR_KEYS)) return false;
  for (const key of ATTR_KEYS) {
    if (!int(hero.attrs[key], 0, MAX_ATTR)) return false;
  }
  if (!int(hero.blessing, 0, 3) || !int(hero.blessingFloors, 0, 20)) return false;
  if (hero.blessing === 0 && hero.blessingFloors !== 0) return false;
  if (!int(hero.nextUid, 1, MAX_ITEM_UID)) return false;
  if (!exact(hero.equipped, SLOTS)) return false;
  for (const slot of SLOTS) {
    const eq = hero.equipped[slot];
    if (eq !== null && (!validItem(eq) || eq.slot !== slot)) return false;
  }
  if (!Array.isArray(hero.bag) || hero.bag.length > MAX_BAG || !hero.bag.every(validItem)) return false;
  if (!Array.isArray(hero.shop) || hero.shop.length > MAX_SHOP || !hero.shop.every(validItem)) return false;
  if (version >= 2 && !validSkillTree(hero.skillTree)) return false;
  return true;
}

export function validRecords(records) {
  return (
    exact(records, RECORD_KEYS) &&
    int(records.renown, 0, MAX_RENOWN) &&
    int(records.depth, 0, MAX_DEPTH) &&
    int(records.slain, 0, MAX_SLAIN)
  );
}

export function validState(state) {
  if (!exact(state, STATE_KEYS) || ![1, 2].includes(state.version)) return false;
  if (!CLASSES.includes(state.activeClass)) return false;
  if (!validRecords(state.records)) return false;
  if (!exact(state.heroes, CLASSES)) return false;
  for (const classId of CLASSES) {
    if (!validHero(state.heroes[classId], state.version)) return false;
  }
  return true;
}

export function normalizeState(state) {
  if (!validState(state)) throw new Error('Unsupported Cyber Sanctum save.');
  const next = structuredClone(state);
  if (next.version === 1) {
    next.version = 2;
    for (const classId of CLASSES) {
      const h = next.heroes[classId];
      const earned = 2 + Math.max(0, h.level - 1) + Math.floor(h.deepest / 5);
      h.skillTree = emptySkillTree(Math.min(MAX_ATTR, earned));
    }
  }
  return next;
}

export const canReplace = (previous, next) => validState(next) && (!previous || previous.version <= next.version);

export function recordsFromState(state) {
  if (!validState(state)) return emptyRecords();
  let maxDepth = state.records.depth;
  for (const classId of CLASSES) {
    if (state.heroes[classId].deepest > maxDepth) maxDepth = state.heroes[classId].deepest;
  }
  return {
    renown: state.records.renown,
    depth: Math.min(MAX_DEPTH, maxDepth),
    slain: state.records.slain,
  };
}

export function mergeAllTime(a, b) {
  const safe = (obj, key, max) => (obj && int(obj[key], 0, max) ? obj[key] : 0);
  return {
    renown: Math.max(safe(a, 'renown', MAX_RENOWN), safe(b, 'renown', MAX_RENOWN)),
    depth: Math.max(safe(a, 'depth', MAX_DEPTH), safe(b, 'depth', MAX_DEPTH)),
    slain: Math.max(safe(a, 'slain', MAX_SLAIN), safe(b, 'slain', MAX_SLAIN)),
  };
}

export function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw new Error('Unsupported Cyber Sanctum save.');
  const result = normalizeState(chosen);
  result.records = mergeAllTime(recordsFromState(chosen), recordsFromState(other));
  return result;
}
