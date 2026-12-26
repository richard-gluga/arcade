// Shared pure save contract for Starbore (server & browser mirror identically).
// Supports strict historical v1 & v2 snapshots (lossless -> v3 migration) and rejects version downgrades.

export const WORLD_RADIUS = 9600;
export const V1_WORLD_RADIUS = 6400;
export const GRID_COLS = 28;
export const GRID_ROWS = 36;
export const GRID_BITS = GRID_COLS * GRID_ROWS; // 1008 tiles
export const HEX_LEN = Math.ceil(GRID_BITS / 4); // 252 hex chars

export const V1_MINERALS = Object.freeze([
  'iron', 'copper', 'quartz', 'cobalt', 'gold',
  'platinum', 'opal', 'ruby', 'aether', 'neutronium',
]);
export const MINERALS = Object.freeze([
  ...V1_MINERALS,
  'solarite', 'voidium', 'diamond',
]);

export const V1_STATIONS = Object.freeze(['solis', 'vesta', 'helios']);
export const STATIONS = Object.freeze([...V1_STATIONS, 'kronos', 'voidwatch']);

export const V1_BODIES = Object.freeze([
  'pebble-reach', 'copper-cradle', 'amber-drift', 'dusty-hollow',
  'cobalt-spire', 'gilded-shard', 'vesta-quarry', 'shattered-arch',
  'platinum-anvil', 'prism-geode', 'cryo-comet', 'monolith-nine',
  'cinder-meteor', 'obsidian-fang', 'irradiated-hulk', 'aurora-comet',
  'neutron-fall', 'eclipse-monolith',
]);
export const V2_BODIES = Object.freeze([
  ...V1_BODIES,
  'rust-crater', 'glint-spire', 'slag-meteor', 'shiver-rock',
  'tectonic-ridge', 'emberwake', 'sunken-barge', 'comet-vesper',
  'pyroclast-seven', 'kronos-anvil', 'stargrave-ark', 'abyssal-shard',
  'hypernova-comet', 'singularity-core',
]);
export const BODIES = Object.freeze([
  ...V2_BODIES,
  'phantom-geode', 'chrono-vault',
]);

export const V1_ARTIFACTS = Object.freeze([
  'chrono-compass', 'sun-forge-core', 'void-prism', 'astral-fossil',
  'precursor-key', 'pulsar-pearl', 'nebula-heart', 'eclipse-crown',
]);
export const ARTIFACTS = Object.freeze([
  ...V1_ARTIFACTS,
  'sunken-manifest', 'magma-astrolabe', 'stargrave-beacon', 'singularity-heart',
]);

export const SECRETS = Object.freeze([
  'solis-hidden-cache',
  'first-geode',
  'plasma-chain',
  'golden-comet',
  'wormhole-alpha',
  'wormhole-beta',
  'wormhole-omega',
  'ancient-shrine',
  'fever-master',
  'black-box',
]);

export const WORMHOLES = Object.freeze([
  'wormhole-alpha',
  'wormhole-beta',
  'wormhole-omega',
]);

export const V1_UPGRADE_LIMITS = Object.freeze({
  cargo: [1, 6],
  fuel: [1, 6],
  thrusters: [1, 6],
  drill: [1, 6],
  scanner: [0, 3],
  breacher: [0, 3],
  jetpack: [1, 4],
  shield: [1, 4],
  magnet: [0, 3],
});

export const UPGRADE_LIMITS = Object.freeze({
  cargo: [1, 10],
  fuel: [1, 10],
  thrusters: [1, 10],
  drill: [1, 10],
  scanner: [0, 5],
  breacher: [0, 5],
  jetpack: [1, 6],
  shield: [1, 6],
  magnet: [0, 5],
  refinery: [0, 5],
  scoop: [0, 5],
  warp: [0, 4],
  reach: [0, 4],
  lamp: [0, 4],
});

export const LIMITS = Object.freeze({
  earned: 1_000_000_000,
  haul: 10_000_000,
  mined: 10_000_000,
  artifacts: ARTIFACTS.length, // 12
  secrets: SECRETS.length, // 10
  credits: 1_000_000_000,
  depth: 200,
  trips: 999_999,
  vaults: 9_999,
  contracts: 9_999,
  comets: 99_999,
  pods: 99_999,
  fever: 99,
  marketSeed: 999_999,
  seed: 999_999_999,
  tutorialStep: 7,
  questIndex: 14,
});

export const CARGO_CAPS = Object.freeze([0, 14, 24, 38, 56, 82, 120, 165, 225, 295, 380]);
export const PACK_CAPS = Object.freeze([0, 6, 10, 16, 24, 34, 48, 64, 82, 100, 125]);
export const FUEL_CAPS = Object.freeze([0, 110, 185, 280, 410, 560, 760, 1000, 1280, 1600, 1960]);
export const HULL_CAPS = Object.freeze([0, 100, 145, 200, 270, 355, 460]);
export const BREACHER_CHARGES = Object.freeze([0, 2, 4, 6, 9, 12]);

export const cargoCapacity = (level) => CARGO_CAPS[level] || CARGO_CAPS[1];
export const packCapacity = (level) => PACK_CAPS[level] || PACK_CAPS[1];
export const fuelCapacity = (level) => FUEL_CAPS[level] || FUEL_CAPS[1];
export const hullCapacity = (level) => HULL_CAPS[level] || HULL_CAPS[1];
export const maxCharges = (level) => BREACHER_CHARGES[level] || 0;

export const emptyMinerals = () => Object.fromEntries(MINERALS.map((id) => [id, 0]));
export const totalMinerals = (map) => MINERALS.reduce((sum, id) => sum + (map?.[id] || 0), 0);

export function emptyState() {
  return {
    version: 3,
    credits: 60,
    lifetimeEarned: 0,
    bestHaul: 0,
    mineralsMined: 0,
    deepestDepth: 0,
    tripsCompleted: 0,
    vaultsOpened: 0,
    contractsDone: 0,
    station: 'solis',
    docked: true,
    ship: { x: 0, y: 0 },
    fuel: fuelCapacity(1),
    hull: hullCapacity(1),
    upgrades: {
      cargo: 1, fuel: 1, thrusters: 1, drill: 1,
      scanner: 0, breacher: 0, jetpack: 1, shield: 1, magnet: 0,
      refinery: 0, scoop: 0, warp: 0, reach: 0, lamp: 0,
    },
    cargo: emptyMinerals(),
    discovered: ['pebble-reach', 'copper-cradle', 'amber-drift', 'rust-crater'],
    discoveredStations: ['solis'],
    artifacts: [],
    openedVaults: [],
    secrets: [],
    wormholes: [],
    cometsCaught: 0,
    podsOpened: 0,
    bestFever: 0,
    marketSeed: 1,
    contract: { mineral: 'iron', target: 5, progress: 0, reward: 150, station: 'solis' },
    tutorialStep: 0,
    tutorialDone: false,
    questIndex: 0,
    landed: null,
    best: { earned: 0, haul: 0, mined: 0, artifacts: 0 },
  };
}

const exactKeys = (v, fields) =>
  !!v && typeof v === 'object' && !Array.isArray(v) &&
  Object.keys(v).length === fields.length && fields.every((k) => Object.hasOwn(v, k));
const finiteRange = (n, low, high) => typeof n === 'number' && Number.isFinite(n) && n >= low && n <= high;
const intRange = (n, low, high) => Number.isSafeInteger(n) && n >= low && n <= high;
const uniqueEnumList = (v, allowed, maxLen) =>
  Array.isArray(v) && v.length <= maxLen && Object.keys(v).length === v.length &&
  new Set(v).size === v.length && v.every((item) => typeof item === 'string' && allowed.includes(item));
const hexMask = (v) => typeof v === 'string' && v.length === HEX_LEN && /^[0-9a-f]+$/.test(v);

function validMineralMap(m, cap, list = MINERALS) {
  if (!exactKeys(m, list)) return false;
  let sum = 0;
  for (const id of list) {
    if (!intRange(m[id], 0, cap)) return false;
    sum += m[id];
  }
  return sum <= cap;
}

function validContract(c, mineralList = MINERALS, stationList = STATIONS) {
  if (c === null) return true;
  return exactKeys(c, ['mineral', 'target', 'progress', 'reward', 'station']) &&
    mineralList.includes(c.mineral) &&
    stationList.includes(c.station) &&
    intRange(c.target, 1, 800) &&
    intRange(c.progress, 0, c.target) &&
    intRange(c.reward, 20, 2_000_000);
}

function validLanded(l, upgrades, bodyList = BODIES, mineralList = MINERALS) {
  if (l === null) return true;
  return exactKeys(l, ['bodyId', 'seed', 'dug', 'scanned', 'pack', 'px', 'py', 'charges', 'suitShield']) &&
    bodyList.includes(l.bodyId) &&
    intRange(l.seed, 1, LIMITS.seed) &&
    hexMask(l.dug) &&
    hexMask(l.scanned) &&
    validMineralMap(l.pack, packCapacity(upgrades.cargo), mineralList) &&
    finiteRange(l.px, 0, GRID_COLS) &&
    finiteRange(l.py, -3, GRID_ROWS) &&
    intRange(l.charges, 0, maxCharges(upgrades.breacher)) &&
    finiteRange(l.suitShield, 1, hullCapacity(upgrades.shield));
}

const V1_STATE_KEYS = Object.freeze([
  'version', 'credits', 'lifetimeEarned', 'bestHaul', 'mineralsMined',
  'deepestDepth', 'tripsCompleted', 'vaultsOpened', 'contractsDone',
  'station', 'docked', 'ship', 'fuel', 'hull', 'upgrades', 'cargo',
  'discovered', 'artifacts', 'openedVaults', 'marketSeed', 'contract', 'landed', 'best',
]);

const V2_STATE_KEYS = Object.freeze([
  ...V1_STATE_KEYS,
  'discoveredStations', 'tutorialStep', 'tutorialDone', 'questIndex',
]);

const V3_STATE_KEYS = Object.freeze([
  ...V2_STATE_KEYS,
  'secrets', 'wormholes', 'cometsCaught', 'podsOpened', 'bestFever',
]);

function validV1State(s) {
  if (!exactKeys(s, V1_STATE_KEYS) || s.version !== 1) return false;
  if (
    !intRange(s.credits, 0, LIMITS.credits) ||
    !intRange(s.lifetimeEarned, 0, LIMITS.earned) ||
    !intRange(s.bestHaul, 0, LIMITS.haul) ||
    !intRange(s.mineralsMined, 0, LIMITS.mined) ||
    !intRange(s.deepestDepth, 0, LIMITS.depth) ||
    !intRange(s.tripsCompleted, 0, LIMITS.trips) ||
    !intRange(s.vaultsOpened, 0, LIMITS.vaults) ||
    !intRange(s.contractsDone, 0, LIMITS.contracts) ||
    !V1_STATIONS.includes(s.station) ||
    typeof s.docked !== 'boolean' ||
    !intRange(s.marketSeed, 1, LIMITS.marketSeed)
  ) return false;

  if (!exactKeys(s.ship, ['x', 'y']) ||
    !finiteRange(s.ship.x, -V1_WORLD_RADIUS, V1_WORLD_RADIUS) ||
    !finiteRange(s.ship.y, -V1_WORLD_RADIUS, V1_WORLD_RADIUS)) return false;

  const upKeys = Object.keys(V1_UPGRADE_LIMITS);
  if (!exactKeys(s.upgrades, upKeys)) return false;
  for (const key of upKeys) {
    const [low, high] = V1_UPGRADE_LIMITS[key];
    if (!intRange(s.upgrades[key], low, high)) return false;
  }

  if (!finiteRange(s.fuel, 0, fuelCapacity(s.upgrades.fuel)) ||
    !finiteRange(s.hull, 1, hullCapacity(s.upgrades.shield))) return false;

  if (!validMineralMap(s.cargo, cargoCapacity(s.upgrades.cargo), V1_MINERALS)) return false;
  if (!uniqueEnumList(s.discovered, V1_BODIES, V1_BODIES.length)) return false;
  if (!uniqueEnumList(s.artifacts, V1_ARTIFACTS, V1_ARTIFACTS.length)) return false;
  if (!uniqueEnumList(s.openedVaults, V1_BODIES, V1_BODIES.length)) return false;
  if (!validContract(s.contract, V1_MINERALS, V1_STATIONS)) return false;
  if (s.docked && s.landed !== null) return false;
  if (!validLanded(s.landed, s.upgrades, V1_BODIES, V1_MINERALS)) return false;

  if (!exactKeys(s.best, ['earned', 'haul', 'mined', 'artifacts']) ||
    !intRange(s.best.earned, 0, LIMITS.earned) ||
    !intRange(s.best.haul, 0, LIMITS.haul) ||
    !intRange(s.best.mined, 0, LIMITS.mined) ||
    !intRange(s.best.artifacts, 0, V1_ARTIFACTS.length)) return false;

  return true;
}

function validV2OrV3Common(s, bodyList) {
  if (
    !intRange(s.credits, 0, LIMITS.credits) ||
    !intRange(s.lifetimeEarned, 0, LIMITS.earned) ||
    !intRange(s.bestHaul, 0, LIMITS.haul) ||
    !intRange(s.mineralsMined, 0, LIMITS.mined) ||
    !intRange(s.deepestDepth, 0, LIMITS.depth) ||
    !intRange(s.tripsCompleted, 0, LIMITS.trips) ||
    !intRange(s.vaultsOpened, 0, LIMITS.vaults) ||
    !intRange(s.contractsDone, 0, LIMITS.contracts) ||
    !STATIONS.includes(s.station) ||
    typeof s.docked !== 'boolean' ||
    !intRange(s.marketSeed, 1, LIMITS.marketSeed) ||
    !intRange(s.tutorialStep, 0, LIMITS.tutorialStep) ||
    typeof s.tutorialDone !== 'boolean' ||
    !intRange(s.questIndex, 0, LIMITS.questIndex)
  ) return false;

  if (!exactKeys(s.ship, ['x', 'y']) ||
    !finiteRange(s.ship.x, -WORLD_RADIUS, WORLD_RADIUS) ||
    !finiteRange(s.ship.y, -WORLD_RADIUS, WORLD_RADIUS)) return false;

  const upKeys = Object.keys(UPGRADE_LIMITS);
  if (!exactKeys(s.upgrades, upKeys)) return false;
  for (const key of upKeys) {
    const [low, high] = UPGRADE_LIMITS[key];
    if (!intRange(s.upgrades[key], low, high)) return false;
  }

  if (!finiteRange(s.fuel, 0, fuelCapacity(s.upgrades.fuel)) ||
    !finiteRange(s.hull, 1, hullCapacity(s.upgrades.shield))) return false;

  if (!validMineralMap(s.cargo, cargoCapacity(s.upgrades.cargo), MINERALS)) return false;
  if (!uniqueEnumList(s.discovered, bodyList, bodyList.length)) return false;
  if (!uniqueEnumList(s.discoveredStations, STATIONS, STATIONS.length) || s.discoveredStations.length < 1) return false;
  if (!uniqueEnumList(s.artifacts, ARTIFACTS, ARTIFACTS.length)) return false;
  if (!uniqueEnumList(s.openedVaults, bodyList, bodyList.length)) return false;
  if (!validContract(s.contract, MINERALS, STATIONS)) return false;
  if (s.docked && s.landed !== null) return false;
  if (!validLanded(s.landed, s.upgrades, bodyList, MINERALS)) return false;

  if (!exactKeys(s.best, ['earned', 'haul', 'mined', 'artifacts']) ||
    !intRange(s.best.earned, 0, LIMITS.earned) ||
    !intRange(s.best.haul, 0, LIMITS.haul) ||
    !intRange(s.best.mined, 0, LIMITS.mined) ||
    !intRange(s.best.artifacts, 0, LIMITS.artifacts)) return false;

  return true;
}

function validV2State(s) {
  if (!exactKeys(s, V2_STATE_KEYS) || s.version !== 2) return false;
  return validV2OrV3Common(s, V2_BODIES);
}

function validV3State(s) {
  if (!exactKeys(s, V3_STATE_KEYS) || s.version !== 3) return false;
  if (!validV2OrV3Common(s, BODIES)) return false;
  if (!uniqueEnumList(s.secrets, SECRETS, SECRETS.length)) return false;
  if (!uniqueEnumList(s.wormholes, WORMHOLES, WORMHOLES.length)) return false;
  if (
    !intRange(s.cometsCaught, 0, LIMITS.comets) ||
    !intRange(s.podsOpened, 0, LIMITS.pods) ||
    !intRange(s.bestFever, 0, LIMITS.fever)
  ) return false;
  return true;
}

export function validState(s) {
  if (!s || typeof s !== 'object' || Array.isArray(s)) return false;
  if (s.version === 1) return validV1State(s);
  if (s.version === 2) return validV2State(s);
  if (s.version === 3) return validV3State(s);
  return false;
}

export function migrateState(s) {
  if (!validState(s)) return emptyState();
  if (s.version === 3) return JSON.parse(JSON.stringify(s));
  if (s.version === 2) {
    return {
      ...JSON.parse(JSON.stringify(s)),
      version: 3,
      secrets: [],
      wormholes: [],
      cometsCaught: 0,
      podsOpened: 0,
      bestFever: 0,
    };
  }
  // Lossless v1 -> v3 migration without granting un-earned rewards
  const cargo = { ...emptyMinerals(), ...s.cargo };
  const landed = s.landed
    ? { ...s.landed, pack: { ...emptyMinerals(), ...s.landed.pack } }
    : null;
  const alreadyExperienced = s.tripsCompleted > 0 || s.lifetimeEarned > 0 || s.upgrades.drill > 1 || s.upgrades.fuel > 1 || s.upgrades.cargo > 1;
  const discoveredStations = ['solis'];
  if (s.station && !discoveredStations.includes(s.station)) discoveredStations.push(s.station);
  return {
    ...JSON.parse(JSON.stringify(s)),
    version: 3,
    upgrades: {
      ...s.upgrades,
      refinery: 0,
      scoop: 0,
      warp: 0,
      reach: 0,
      lamp: 0,
    },
    cargo,
    discoveredStations,
    secrets: [],
    wormholes: [],
    cometsCaught: 0,
    podsOpened: 0,
    bestFever: 0,
    tutorialStep: alreadyExperienced ? LIMITS.tutorialStep : 0,
    tutorialDone: alreadyExperienced,
    questIndex: 0,
    landed,
  };
}

export function canReplace(previous, candidate) {
  if (!validState(candidate)) return false;
  if (!previous) return true;
  return candidate.version >= (previous.version || 1);
}

export function mergeAllTime(a, b) {
  const safe = (v, max) => (intRange(v, 0, max) ? v : 0);
  return {
    earned: Math.max(safe(a?.earned, LIMITS.earned), safe(b?.earned, LIMITS.earned)),
    haul: Math.max(safe(a?.haul, LIMITS.haul), safe(b?.haul, LIMITS.haul)),
    mined: Math.max(safe(a?.mined, LIMITS.mined), safe(b?.mined, LIMITS.mined)),
    artifacts: Math.max(safe(a?.artifacts, LIMITS.artifacts), safe(b?.artifacts, LIMITS.artifacts)),
  };
}

export function recordsFromState(s) {
  if (!s || typeof s !== 'object') return mergeAllTime(null, null);
  return mergeAllTime(s.best, {
    earned: s.lifetimeEarned,
    haul: s.bestHaul,
    mined: s.mineralsMined,
    artifacts: Array.isArray(s.artifacts) ? s.artifacts.length : 0,
  });
}

export function mergeRecords(chosen, other) {
  if (!validState(chosen)) return chosen;
  return {
    ...chosen,
    best: mergeAllTime(recordsFromState(chosen), recordsFromState(other)),
  };
}
