export const MODES = Object.freeze(['lineage', 'expedition', 'sandbox']);

export const BIO_PARTS = Object.freeze([
  // Mouths (9)
  'm_filter',
  'm_proboscis',
  'm_beak',
  'm_molar',
  'm_maw',
  'm_fang',
  'm_mandible',
  'm_tusk',
  'm_syrinx',
  // Locomotion (6)
  'l_flagella',
  'l_jet',
  'l_reptile',
  'l_sprinter',
  'l_pillar',
  'l_insect',
  // Graspers (5)
  'g_claw',
  'g_pincer',
  'g_suction',
  'g_feather',
  'g_hand',
  // Weapons & Armor (6)
  'w_horn',
  'w_poison',
  'w_shell',
  'w_mace',
  'w_quill',
  'w_spark',
  // Senses & Social (6)
  's_beady',
  's_stalk',
  's_compound',
  's_crest',
  's_vocal',
  's_frill',
  // Wings & Fins (4)
  'f_glide',
  'f_insect',
  'f_pinion',
  'f_fin',
]);

export const STARTER_PARTS = Object.freeze([
  'm_filter',
  'm_proboscis',
  'm_maw',
  'l_flagella',
  'l_jet',
  'w_quill',
  's_beady',
]);

export const OUTFIT_PARTS = Object.freeze([
  't_leaf_crown',
  't_bone_helm',
  't_shaman_mask',
  't_sun_crest',
  't_pelt_pauldron',
  't_shell_armor',
  't_totem_pack',
  't_spirit_lantern',
  't_war_paint',
  't_coral_charm',
  't_chitin_guard',
  't_sage_cloak',
]);

export const BLOCK_KINDS = Object.freeze([
  'hull',
  'dome',
  'spire',
  'arch',
  'column',
  'turret',
  'wheel',
  'tread',
  'pontoon',
  'sail',
  'rotor',
  'wing',
  'thruster',
  'saucer',
  'cockpit',
  'beacon',
]);

export const PATTERNS = Object.freeze([
  'smooth',
  'spots',
  'stripes',
  'scales',
  'carapace',
  'biolum',
]);

export const DIETS = Object.freeze(['herbivore', 'omnivore', 'carnivore']);
export const CELL_TRAITS = Object.freeze(['', 'herbivore', 'omnivore', 'carnivore']);
export const CREATURE_TRAITS = Object.freeze(['', 'social', 'adaptable', 'predator']);
export const TRIBAL_TRAITS = Object.freeze(['', 'friendly', 'industrious', 'aggressive']);
export const CIV_TRAITS = Object.freeze(['', 'cultural', 'economic', 'military']);
export const ARCHETYPES = Object.freeze([
  '',
  'ecologist',
  'bard',
  'diplomat',
  'shaman',
  'wanderer',
  'trader',
  'knight',
  'zealot',
  'warrior',
]);

export const BLUEPRINT_KINDS = Object.freeze([
  'cell',
  'creature',
  'tribal',
  'building',
  'vehicle',
  'ufo',
]);

export const RIVAL_STATUSES = Object.freeze(['active', 'allied', 'extinct', 'conquered']);
export const CARGO_KINDS = Object.freeze(['spice', 'flora', 'herbivore', 'carnivore', 'tool']);

export const MAX_SCORE = 1_000_000_000;
export const MAX_ERAS = 999;
export const MAX_TERRAFORMED = 9_999;
export const MAX_EXPEDITIONS = 9_999;
export const MAX_RESOURCE = 999_999_999;
export const MAX_COLOR = 0xffffff;
export const MAX_VERTEBRAE = 10;
export const MAX_BIO_ATTACH = 28;
export const MAX_OUTFIT_ATTACH = 12;
export const MAX_BLOCKS = 32;
export const MAX_RIVALS = 12;
export const MAX_PLANET_DELTAS = 64;
export const MAX_EMPIRES = 8;
export const MAX_CARGO = 12;
export const MAX_SPOREPEDIA = 24;
export const MAX_EXPEDITION_COUNT = 8;

export const RECORD_KEYS = Object.freeze(['score', 'eras', 'terraformed', 'expeditions']);
export const STAT_KEYS = Object.freeze([
  'totalScore',
  'erasCleared',
  'worldsTerraformed',
  'expeditionsCleared',
  'speciesAllied',
  'speciesHunted',
  'tribesUnited',
  'citiesUnified',
  'ascensions',
  'creationsSaved',
]);

export const VERTEBRA_KEYS = Object.freeze(['x', 'y', 'z', 'r']);
export const BIO_ATTACH_KEYS = Object.freeze(['id', 'bone', 'u', 'v', 'rx', 'ry', 'rz', 's', 'm']);
export const OUTFIT_ATTACH_KEYS = Object.freeze(['id', 'bone', 's']);
export const BLOCK_ATTACH_KEYS = Object.freeze([
  'kind',
  'x',
  'y',
  'z',
  'rx',
  'ry',
  'rz',
  'sx',
  'sy',
  'sz',
  'c',
  'm',
]);
export const SPECIES_KEYS = Object.freeze([
  'prefix',
  'suffix',
  'diet',
  'c0',
  'c1',
  'c2',
  'pattern',
  'spine',
  'parts',
  'outfit',
  'cityBlocks',
  'vehicleBlocks',
  'ufoBlocks',
]);
export const RIVAL_KEYS = Object.freeze(['id', 'status', 'rel', 'hp', 'x', 'y', 'z', 'spec']);
export const PLANET_DELTA_KEYS = Object.freeze([
  'star',
  'planet',
  'tScore',
  'temp',
  'atmo',
  'flora',
  'fauna',
  'colonies',
  'spice',
  'owner',
]);
export const EMPIRE_KEYS = Object.freeze(['id', 'rel', 'allied', 'war', 'systems']);
export const CARGO_KEYS = Object.freeze(['kind', 'code', 'qty']);
export const LINEAGE_KEYS = Object.freeze([
  'seed',
  'stage',
  'moltTier',
  'brainTier',
  'totemCount',
  'citiesOwned',
  'driveRank',
  'dna',
  'food',
  'money',
  'energy',
  'hull',
  'starIdx',
  'planetIdx',
  'cellTrait',
  'creatureTrait',
  'tribalTrait',
  'civTrait',
  'archetype',
  'staffCharges',
  'ascended',
  'runScore',
  'species',
  'rivals',
  'planetDeltas',
  'empires',
  'cargo',
]);
export const SPOREPEDIA_ENTRY_KEYS = Object.freeze([
  'slot',
  'kind',
  'prefix',
  'suffix',
  'c0',
  'c1',
  'c2',
  'pattern',
  'spine',
  'parts',
  'outfit',
  'blocks',
]);
export const EXPEDITION_REC_KEYS = Object.freeze(['id', 'cleared', 'bestScore', 'stars']);
export const STATE_KEYS = Object.freeze([
  'version',
  'mode',
  'unlockedStage',
  'unlockedParts',
  'activeExpedition',
  'lineage',
  'expeditions',
  'sporepedia',
  'stats',
  'records',
]);

const MODE_SET = new Set(MODES);
const BIO_SET = new Set(BIO_PARTS);
const OUTFIT_SET = new Set(OUTFIT_PARTS);
const BLOCK_SET = new Set(BLOCK_KINDS);
const PATTERN_SET = new Set(PATTERNS);
const DIET_SET = new Set(DIETS);
const CELL_TRAIT_SET = new Set(CELL_TRAITS);
const CREATURE_TRAIT_SET = new Set(CREATURE_TRAITS);
const TRIBAL_TRAIT_SET = new Set(TRIBAL_TRAITS);
const CIV_TRAIT_SET = new Set(CIV_TRAITS);
const ARCHETYPE_SET = new Set(ARCHETYPES);
const BP_KIND_SET = new Set(BLUEPRINT_KINDS);
const RIVAL_STATUS_SET = new Set(RIVAL_STATUSES);
const CARGO_KIND_SET = new Set(CARGO_KINDS);

const exact = (value, keys) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  Object.keys(value).length === keys.length &&
  keys.every(k => Object.hasOwn(value, k));

const int = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;
const bool = v => typeof v === 'boolean';

export function defaultSpecies() {
  return {
    prefix: 0,
    suffix: 3,
    diet: 'omnivore',
    c0: 0x22d3ee,
    c1: 0x0ea5e9,
    c2: 0xfef08a,
    pattern: 'spots',
    spine: [
      { x: 0, y: 0, z: -420, r: 190 },
      { x: 0, y: 20, z: 0, r: 280 },
      { x: 0, y: 0, z: 420, r: 220 },
    ],
    parts: [
      { id: 'm_proboscis', bone: 2, u: 0, v: 900, rx: 0, ry: 0, rz: 0, s: 100, m: false },
      { id: 's_beady', bone: 2, u: 420, v: 460, rx: 0, ry: 20, rz: 0, s: 95, m: true },
      { id: 'l_flagella', bone: 0, u: 260, v: -850, rx: 0, ry: 180, rz: 0, s: 105, m: true },
    ],
    outfit: [],
    cityBlocks: [
      { kind: 'column', x: 0, y: 120, z: 0, rx: 0, ry: 0, rz: 0, sx: 140, sy: 180, sz: 140, c: 0, m: false },
      { kind: 'dome', x: 0, y: 280, z: 0, rx: 0, ry: 0, rz: 0, sx: 150, sy: 120, sz: 150, c: 1, m: false },
      { kind: 'spire', x: 0, y: 420, z: 0, rx: 0, ry: 0, rz: 0, sx: 45, sy: 140, sz: 45, c: 2, m: false },
    ],
    vehicleBlocks: [
      { kind: 'hull', x: 0, y: 90, z: 0, rx: 0, ry: 0, rz: 0, sx: 110, sy: 70, sz: 210, c: 0, m: false },
      { kind: 'cockpit', x: 0, y: 150, z: 30, rx: 0, ry: 0, rz: 0, sx: 85, sy: 60, sz: 110, c: 1, m: false },
      { kind: 'wheel', x: 115, y: 55, z: 100, rx: 0, ry: 0, rz: 0, sx: 55, sy: 55, sz: 55, c: 2, m: true },
      { kind: 'wheel', x: 115, y: 55, z: -100, rx: 0, ry: 0, rz: 0, sx: 55, sy: 55, sz: 55, c: 2, m: true },
      { kind: 'turret', x: 0, y: 195, z: -30, rx: 0, ry: 0, rz: 0, sx: 50, sy: 45, sz: 85, c: 2, m: false },
    ],
    ufoBlocks: [
      { kind: 'saucer', x: 0, y: 100, z: 0, rx: 0, ry: 0, rz: 0, sx: 240, sy: 55, sz: 240, c: 0, m: false },
      { kind: 'dome', x: 0, y: 145, z: 0, rx: 0, ry: 0, rz: 0, sx: 120, sy: 90, sz: 120, c: 1, m: false },
      { kind: 'thruster', x: 120, y: 90, z: -110, rx: 0, ry: 0, rz: 0, sx: 45, sy: 45, sz: 80, c: 2, m: true },
      { kind: 'beacon', x: 0, y: 55, z: 0, rx: 180, ry: 0, rz: 0, sx: 60, sy: 40, sz: 60, c: 2, m: false },
    ],
  };
}

export function defaultLineage(seed = 104729) {
  return {
    seed: int(seed, 1, 999_999_999) ? seed : 104729,
    stage: 1,
    moltTier: 0,
    brainTier: 0,
    totemCount: 0,
    citiesOwned: 1,
    driveRank: 1,
    dna: 25,
    food: 40,
    money: 1500,
    energy: 1000,
    hull: 1000,
    starIdx: 0,
    planetIdx: 0,
    cellTrait: '',
    creatureTrait: '',
    tribalTrait: '',
    civTrait: '',
    archetype: '',
    staffCharges: 0,
    ascended: false,
    runScore: 0,
    species: defaultSpecies(),
    rivals: [],
    planetDeltas: [],
    empires: [],
    cargo: [],
  };
}

export function emptyState(mode = 'lineage') {
  const safeMode = MODE_SET.has(mode) ? mode : 'lineage';
  return {
    version: 1,
    mode: safeMode,
    unlockedStage: 1,
    unlockedParts: [...STARTER_PARTS],
    activeExpedition: 1,
    lineage: defaultLineage(104729),
    expeditions: [],
    sporepedia: [],
    stats: {
      totalScore: 0,
      erasCleared: 0,
      worldsTerraformed: 0,
      expeditionsCleared: 0,
      speciesAllied: 0,
      speciesHunted: 0,
      tribesUnited: 0,
      citiesUnified: 0,
      ascensions: 0,
      creationsSaved: 0,
    },
    records: {
      score: 0,
      eras: 0,
      terraformed: 0,
      expeditions: 0,
    },
  };
}

export function validVertebra(v) {
  return (
    exact(v, VERTEBRA_KEYS) &&
    int(v.x, -2500, 2500) &&
    int(v.y, -2500, 2500) &&
    int(v.z, -2500, 2500) &&
    int(v.r, 40, 900)
  );
}

export function validBioAttach(p, spineLen = MAX_VERTEBRAE) {
  return (
    exact(p, BIO_ATTACH_KEYS) &&
    BIO_SET.has(p.id) &&
    int(p.bone, 0, Math.max(0, spineLen - 1)) &&
    int(p.u, -1000, 1000) &&
    int(p.v, -1000, 1000) &&
    int(p.rx, -360, 360) &&
    int(p.ry, -360, 360) &&
    int(p.rz, -360, 360) &&
    int(p.s, 25, 300) &&
    bool(p.m)
  );
}

export function validOutfitAttach(o, spineLen = MAX_VERTEBRAE) {
  return (
    exact(o, OUTFIT_ATTACH_KEYS) &&
    OUTFIT_SET.has(o.id) &&
    int(o.bone, 0, Math.max(0, spineLen - 1)) &&
    int(o.s, 40, 250)
  );
}

export function validBlockAttach(b) {
  return (
    exact(b, BLOCK_ATTACH_KEYS) &&
    BLOCK_SET.has(b.kind) &&
    int(b.x, -2500, 2500) &&
    int(b.y, -2500, 2500) &&
    int(b.z, -2500, 2500) &&
    int(b.rx, -360, 360) &&
    int(b.ry, -360, 360) &&
    int(b.rz, -360, 360) &&
    int(b.sx, 10, 400) &&
    int(b.sy, 10, 400) &&
    int(b.sz, 10, 400) &&
    int(b.c, 0, 2) &&
    bool(b.m)
  );
}

export function validSpecies(sp) {
  if (!exact(sp, SPECIES_KEYS)) return false;
  if (!int(sp.prefix, 0, 63) || !int(sp.suffix, 0, 63)) return false;
  if (!DIET_SET.has(sp.diet) || !PATTERN_SET.has(sp.pattern)) return false;
  if (!int(sp.c0, 0, MAX_COLOR) || !int(sp.c1, 0, MAX_COLOR) || !int(sp.c2, 0, MAX_COLOR)) return false;
  if (!Array.isArray(sp.spine) || sp.spine.length < 2 || sp.spine.length > MAX_VERTEBRAE) return false;
  if (!sp.spine.every(validVertebra)) return false;
  if (!Array.isArray(sp.parts) || sp.parts.length > MAX_BIO_ATTACH) return false;
  if (!sp.parts.every(p => validBioAttach(p, sp.spine.length))) return false;
  if (!Array.isArray(sp.outfit) || sp.outfit.length > MAX_OUTFIT_ATTACH) return false;
  if (!sp.outfit.every(o => validOutfitAttach(o, sp.spine.length))) return false;
  for (const key of ['cityBlocks', 'vehicleBlocks', 'ufoBlocks']) {
    const arr = sp[key];
    if (!Array.isArray(arr) || arr.length < 1 || arr.length > MAX_BLOCKS) return false;
    if (!arr.every(validBlockAttach)) return false;
  }
  return true;
}

function validRival(r) {
  return (
    exact(r, RIVAL_KEYS) &&
    int(r.id, 0, 15) &&
    RIVAL_STATUS_SET.has(r.status) &&
    int(r.rel, -100, 100) &&
    int(r.hp, 0, 10_000) &&
    int(r.x, -2000, 2000) &&
    int(r.y, -2000, 2000) &&
    int(r.z, -2000, 2000) &&
    int(r.spec, 0, 15)
  );
}

function validPlanetDelta(d) {
  return (
    exact(d, PLANET_DELTA_KEYS) &&
    int(d.star, 0, 63) &&
    int(d.planet, 0, 7) &&
    int(d.tScore, 0, 3) &&
    int(d.temp, -100, 100) &&
    int(d.atmo, 0, 100) &&
    int(d.flora, 0, 7) &&
    int(d.fauna, 0, 63) &&
    int(d.colonies, 0, 5) &&
    int(d.spice, 0, 999) &&
    int(d.owner, 0, 8)
  );
}

function validEmpire(e) {
  return (
    exact(e, EMPIRE_KEYS) &&
    int(e.id, 1, 8) &&
    int(e.rel, -100, 100) &&
    bool(e.allied) &&
    bool(e.war) &&
    int(e.systems, 0, 64)
  );
}

function validCargo(c) {
  return (
    exact(c, CARGO_KEYS) &&
    CARGO_KIND_SET.has(c.kind) &&
    int(c.code, 0, 15) &&
    int(c.qty, 1, 999)
  );
}

export function validLineage(lin) {
  if (!exact(lin, LINEAGE_KEYS)) return false;
  if (!int(lin.seed, 1, 999_999_999)) return false;
  if (!int(lin.stage, 1, 5)) return false;
  if (!int(lin.moltTier, 0, 3)) return false;
  if (!int(lin.brainTier, 0, 4)) return false;
  if (!int(lin.totemCount, 0, 5)) return false;
  if (!int(lin.citiesOwned, 1, 8)) return false;
  if (!int(lin.driveRank, 1, 5)) return false;
  if (!int(lin.dna, 0, MAX_RESOURCE)) return false;
  if (!int(lin.food, 0, MAX_RESOURCE)) return false;
  if (!int(lin.money, 0, MAX_RESOURCE)) return false;
  if (!int(lin.energy, 0, 10_000) || !int(lin.hull, 0, 10_000)) return false;
  if (!int(lin.starIdx, 0, 63) || !int(lin.planetIdx, 0, 7)) return false;
  if (!CELL_TRAIT_SET.has(lin.cellTrait)) return false;
  if (!CREATURE_TRAIT_SET.has(lin.creatureTrait)) return false;
  if (!TRIBAL_TRAIT_SET.has(lin.tribalTrait)) return false;
  if (!CIV_TRAIT_SET.has(lin.civTrait)) return false;
  if (!ARCHETYPE_SET.has(lin.archetype)) return false;
  if (!int(lin.staffCharges, 0, 42) || !bool(lin.ascended)) return false;
  if (!int(lin.runScore, 0, MAX_SCORE)) return false;
  if (!validSpecies(lin.species)) return false;
  if (!Array.isArray(lin.rivals) || lin.rivals.length > MAX_RIVALS || !lin.rivals.every(validRival)) {
    return false;
  }
  if (
    !Array.isArray(lin.planetDeltas) ||
    lin.planetDeltas.length > MAX_PLANET_DELTAS ||
    !lin.planetDeltas.every(validPlanetDelta)
  ) {
    return false;
  }
  const seenPlanets = new Set();
  for (const d of lin.planetDeltas) {
    const key = `${d.star}:${d.planet}`;
    if (seenPlanets.has(key)) return false;
    seenPlanets.add(key);
  }
  if (
    !Array.isArray(lin.empires) ||
    lin.empires.length > MAX_EMPIRES ||
    !lin.empires.every(validEmpire)
  ) {
    return false;
  }
  if (!Array.isArray(lin.cargo) || lin.cargo.length > MAX_CARGO || !lin.cargo.every(validCargo)) {
    return false;
  }
  return true;
}

export function validSporepediaEntry(entry) {
  if (!exact(entry, SPOREPEDIA_ENTRY_KEYS)) return false;
  if (typeof entry.slot !== 'string' || !/^[A-Za-z0-9_-]{1,24}$/.test(entry.slot)) return false;
  if (!BP_KIND_SET.has(entry.kind)) return false;
  if (!int(entry.prefix, 0, 63) || !int(entry.suffix, 0, 63)) return false;
  if (!int(entry.c0, 0, MAX_COLOR) || !int(entry.c1, 0, MAX_COLOR) || !int(entry.c2, 0, MAX_COLOR)) {
    return false;
  }
  if (!PATTERN_SET.has(entry.pattern)) return false;
  const isBio = entry.kind === 'cell' || entry.kind === 'creature' || entry.kind === 'tribal';
  if (!Array.isArray(entry.spine) || entry.spine.length > MAX_VERTEBRAE) return false;
  if (isBio && entry.spine.length < 2) return false;
  if (!entry.spine.every(validVertebra)) return false;
  const spineCap = Math.max(1, entry.spine.length);
  if (
    !Array.isArray(entry.parts) ||
    entry.parts.length > MAX_BIO_ATTACH ||
    !entry.parts.every(p => validBioAttach(p, spineCap))
  ) {
    return false;
  }
  if (
    !Array.isArray(entry.outfit) ||
    entry.outfit.length > MAX_OUTFIT_ATTACH ||
    !entry.outfit.every(o => validOutfitAttach(o, spineCap))
  ) {
    return false;
  }
  if (!Array.isArray(entry.blocks) || entry.blocks.length > MAX_BLOCKS || !entry.blocks.every(validBlockAttach)) {
    return false;
  }
  if (!isBio && entry.blocks.length < 1) return false;
  return true;
}

export function validExpeditionRec(e) {
  return (
    exact(e, EXPEDITION_REC_KEYS) &&
    int(e.id, 1, MAX_EXPEDITION_COUNT) &&
    bool(e.cleared) &&
    int(e.bestScore, 0, 5_000_000) &&
    int(e.stars, 0, 3) &&
    (!e.cleared || e.stars >= 1)
  );
}

export function validState(state) {
  if (!exact(state, STATE_KEYS)) return false;
  if (state.version !== 1) return false;
  if (!MODE_SET.has(state.mode)) return false;
  if (!int(state.unlockedStage, 1, 5)) return false;
  if (!int(state.activeExpedition, 1, MAX_EXPEDITION_COUNT)) return false;
  if (
    !Array.isArray(state.unlockedParts) ||
    state.unlockedParts.length < 1 ||
    state.unlockedParts.length > BIO_PARTS.length
  ) {
    return false;
  }
  const seenParts = new Set();
  for (const p of state.unlockedParts) {
    if (!BIO_SET.has(p) || seenParts.has(p)) return false;
    seenParts.add(p);
  }
  if (!validLineage(state.lineage)) return false;
  if (
    !Array.isArray(state.expeditions) ||
    state.expeditions.length > MAX_EXPEDITION_COUNT ||
    !state.expeditions.every(validExpeditionRec)
  ) {
    return false;
  }
  const seenExp = new Set();
  for (const ex of state.expeditions) {
    if (seenExp.has(ex.id)) return false;
    seenExp.add(ex.id);
  }
  if (
    !Array.isArray(state.sporepedia) ||
    state.sporepedia.length > MAX_SPOREPEDIA ||
    !state.sporepedia.every(validSporepediaEntry)
  ) {
    return false;
  }
  const seenSlots = new Set();
  for (const bp of state.sporepedia) {
    if (seenSlots.has(bp.slot)) return false;
    seenSlots.add(bp.slot);
  }
  if (!exact(state.stats, STAT_KEYS)) return false;
  if (
    !int(state.stats.totalScore, 0, MAX_SCORE) ||
    !int(state.stats.erasCleared, 0, MAX_ERAS) ||
    !int(state.stats.worldsTerraformed, 0, MAX_TERRAFORMED) ||
    !int(state.stats.expeditionsCleared, 0, MAX_EXPEDITIONS) ||
    !int(state.stats.speciesAllied, 0, 99_999) ||
    !int(state.stats.speciesHunted, 0, 99_999) ||
    !int(state.stats.tribesUnited, 0, 99_999) ||
    !int(state.stats.citiesUnified, 0, 99_999) ||
    !int(state.stats.ascensions, 0, 999) ||
    !int(state.stats.creationsSaved, 0, 99_999)
  ) {
    return false;
  }
  if (!exact(state.records, RECORD_KEYS)) return false;
  if (
    !int(state.records.score, 0, MAX_SCORE) ||
    !int(state.records.eras, 0, MAX_ERAS) ||
    !int(state.records.terraformed, 0, MAX_TERRAFORMED) ||
    !int(state.records.expeditions, 0, MAX_EXPEDITIONS)
  ) {
    return false;
  }
  return true;
}

export function canReplace(previous, next) {
  if (!validState(next)) return false;
  if (!previous) return true;
  return (previous.version || 1) <= next.version;
}

export function deriveProgressTotals(state) {
  const lin = state?.lineage || {};
  const stageEras = int(lin.stage, 1, 5) ? lin.stage - 1 : 0;
  const ascendBonus = lin.ascended ? 1 : 0;
  let deltaTerraformed = 0;
  if (Array.isArray(lin.planetDeltas)) {
    for (const d of lin.planetDeltas) {
      if (d && int(d.tScore, 1, 3)) deltaTerraformed += 1;
    }
  }
  let expCleared = 0;
  let expScore = 0;
  if (Array.isArray(state?.expeditions)) {
    for (const ex of state.expeditions) {
      if (!ex || typeof ex !== 'object') continue;
      if (ex.cleared) expCleared += 1;
      if (int(ex.bestScore, 0, 5_000_000)) expScore += ex.bestScore;
    }
  }
  const runScore = int(lin.runScore, 0, MAX_SCORE) ? lin.runScore : 0;
  return {
    derivedScore: Math.min(MAX_SCORE, runScore + expScore),
    derivedEras: Math.min(MAX_ERAS, stageEras + ascendBonus),
    derivedTerraformed: Math.min(MAX_TERRAFORMED, deltaTerraformed),
    derivedExpeditions: Math.min(MAX_EXPEDITIONS, expCleared),
  };
}

export function recordsFromState(state) {
  if (!state || typeof state !== 'object') {
    return { score: 0, eras: 0, terraformed: 0, expeditions: 0 };
  }
  const rec = state.records || {};
  const st = state.stats || {};
  const d = deriveProgressTotals(state);
  return {
    score: Math.min(
      MAX_SCORE,
      Math.max(
        int(rec.score, 0, MAX_SCORE) ? rec.score : 0,
        int(st.totalScore, 0, MAX_SCORE) ? st.totalScore : 0,
        d.derivedScore
      )
    ),
    eras: Math.min(
      MAX_ERAS,
      Math.max(
        int(rec.eras, 0, MAX_ERAS) ? rec.eras : 0,
        int(st.erasCleared, 0, MAX_ERAS) ? st.erasCleared : 0,
        d.derivedEras
      )
    ),
    terraformed: Math.min(
      MAX_TERRAFORMED,
      Math.max(
        int(rec.terraformed, 0, MAX_TERRAFORMED) ? rec.terraformed : 0,
        int(st.worldsTerraformed, 0, MAX_TERRAFORMED) ? st.worldsTerraformed : 0,
        d.derivedTerraformed
      )
    ),
    expeditions: Math.min(
      MAX_EXPEDITIONS,
      Math.max(
        int(rec.expeditions, 0, MAX_EXPEDITIONS) ? rec.expeditions : 0,
        int(st.expeditionsCleared, 0, MAX_EXPEDITIONS) ? st.expeditionsCleared : 0,
        d.derivedExpeditions
      )
    ),
  };
}

export function mergeAllTime(existing = {}, incoming = {}) {
  const num = (v, max) => (int(v, 0, max) ? v : 0);
  return {
    score: Math.max(num(existing.score, MAX_SCORE), num(incoming.score, MAX_SCORE)),
    eras: Math.max(num(existing.eras, MAX_ERAS), num(incoming.eras, MAX_ERAS)),
    terraformed: Math.max(num(existing.terraformed, MAX_TERRAFORMED), num(incoming.terraformed, MAX_TERRAFORMED)),
    expeditions: Math.max(num(existing.expeditions, MAX_EXPEDITIONS), num(incoming.expeditions, MAX_EXPEDITIONS)),
  };
}

export function normalizeState(state) {
  if (!validState(state)) return emptyState();
  const d = deriveProgressTotals(state);
  const partSet = new Set([...STARTER_PARTS, ...state.unlockedParts]);
  const unlockedParts = BIO_PARTS.filter(p => partSet.has(p));
  const unlockedStage = Math.max(state.unlockedStage, state.lineage.stage);
  const stats = {
    ...state.stats,
    totalScore: Math.max(state.stats.totalScore, d.derivedScore),
    erasCleared: Math.max(state.stats.erasCleared, d.derivedEras),
    worldsTerraformed: Math.max(state.stats.worldsTerraformed, d.derivedTerraformed),
    expeditionsCleared: Math.max(state.stats.expeditionsCleared, d.derivedExpeditions),
  };
  const next = {
    ...state,
    unlockedStage,
    unlockedParts,
    stats,
  };
  return {
    ...next,
    records: recordsFromState(next),
  };
}

function mergeExpeditions(listA = [], listB = []) {
  const map = new Map();
  for (const item of [...listA, ...listB]) {
    if (!validExpeditionRec(item)) continue;
    const prev = map.get(item.id);
    if (!prev) {
      map.set(item.id, { ...item });
    } else {
      const cleared = prev.cleared || item.cleared;
      const stars = Math.max(prev.stars, item.stars);
      map.set(item.id, {
        id: item.id,
        cleared,
        stars: cleared ? Math.max(1, stars) : 0,
        bestScore: Math.max(prev.bestScore, item.bestScore),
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
  const localWeight =
    localState.lineage.stage * 50_000 +
    localState.lineage.runScore +
    localState.stats.totalScore +
    localState.sporepedia.length * 250;
  const cloudWeight =
    cloudState.lineage.stage * 50_000 +
    cloudState.lineage.runScore +
    cloudState.stats.totalScore +
    cloudState.sporepedia.length * 250;

  const primary = cloudWeight >= localWeight ? cloudState : localState;
  const secondary = cloudWeight >= localWeight ? localState : cloudState;

  const bpMap = new Map();
  for (const bp of secondary.sporepedia) bpMap.set(bp.slot, bp);
  for (const bp of primary.sporepedia) bpMap.set(bp.slot, bp);

  const partSet = new Set([...STARTER_PARTS, ...localState.unlockedParts, ...cloudState.unlockedParts]);
  const merged = normalizeState({
    ...primary,
    unlockedStage: Math.max(localState.unlockedStage, cloudState.unlockedStage),
    unlockedParts: BIO_PARTS.filter(p => partSet.has(p)),
    expeditions: mergeExpeditions(localState.expeditions, cloudState.expeditions),
    sporepedia: [...bpMap.values()].slice(0, MAX_SPOREPEDIA),
    stats: {
      totalScore: Math.max(localState.stats.totalScore, cloudState.stats.totalScore),
      erasCleared: Math.max(localState.stats.erasCleared, cloudState.stats.erasCleared),
      worldsTerraformed: Math.max(localState.stats.worldsTerraformed, cloudState.stats.worldsTerraformed),
      expeditionsCleared: Math.max(localState.stats.expeditionsCleared, cloudState.stats.expeditionsCleared),
      speciesAllied: Math.max(localState.stats.speciesAllied, cloudState.stats.speciesAllied),
      speciesHunted: Math.max(localState.stats.speciesHunted, cloudState.stats.speciesHunted),
      tribesUnited: Math.max(localState.stats.tribesUnited, cloudState.stats.tribesUnited),
      citiesUnified: Math.max(localState.stats.citiesUnified, cloudState.stats.citiesUnified),
      ascensions: Math.max(localState.stats.ascensions, cloudState.stats.ascensions),
      creationsSaved: Math.max(localState.stats.creationsSaved, cloudState.stats.creationsSaved),
    },
    records: combinedRecords,
  });
  return { ...merged, records: mergeAllTime(merged.records, combinedRecords) };
}
