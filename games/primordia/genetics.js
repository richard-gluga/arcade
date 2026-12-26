// Primordia — Genetic Part Catalogue, Species Stat Derivation, Syllable Naming & Procedural Generators

import {
  BIO_PARTS,
  OUTFIT_PARTS,
  BLOCK_KINDS,
  PATTERNS,
  defaultSpecies,
} from './progress.js';

export const PREFIX_SYLLABLES = Object.freeze([
  'Aqua', 'Velo', 'Lumi', 'Chiti', 'Tera', 'Zephy', 'Astra', 'Myco',
  'Kora', 'Sylva', 'Pyro', 'Cryo', 'Nauti', 'Brio', 'Cera', 'Draco',
  'Echo', 'Fungi', 'Gale', 'Helio', 'Iridi', 'Jovi', 'Kelo', 'Lyra',
  'Manta', 'Nebu', 'Orbi', 'Proto', 'Quill', 'Rapto', 'Spira', 'Thala',
  'Ulva', 'Vibri', 'Whorl', 'Xeno', 'Yucca', 'Zygot', 'Aether', 'Boreal',
  'Cilia', 'Dune', 'Elasmo', ' Flora', 'Glypto', 'Hydra', 'Ichthy', 'Jade',
  'Krill', 'Lichen', 'Morpho', 'Nectar', 'Opal', 'Plume', 'Quartz', 'Reef',
  'Solis', 'Tide', 'Umbra', 'Verdan', 'Wisp', 'Xylo', 'Yonder', 'Zenith',
].map(s => s.trim()));

export const SUFFIX_SYLLABLES = Object.freeze([
  'rix', 'odon', 'morph', 'vela', 'rex', 'poda', 'naut', 'flora',
  'saur', 'cilia', 'fin', 'claw', 'wing', 'crest', 'horn', 'shell',
  'spire', 'bloom', 'tail', 'strider', 'glider', 'weaver', 'dancer', 'singer',
  'grazer', 'stalker', 'delver', 'hopper', 'drifter', 'runner', 'swimmer', 'leaper',
  'mite', 'zoon', 'cephal', 'derm', 'gnath', 'meris', 'ops', 'soma',
  'trix', 'vorax', 'wyrm', 'xanth', 'ytes', 'zoa', 'ling', 'beak',
  'frill', 'plume', 'scute', 'tusk', 'maw', 'gale', 'spark', 'pulse',
  'tide', 'star', 'sage', 'kin', 'folk', 'born', 'prime', 'nova',
]);

export function speciesName(prefix = 0, suffix = 3) {
  const p = PREFIX_SYLLABLES[((prefix | 0) % 64 + 64) % 64];
  const s = SUFFIX_SYLLABLES[((suffix | 0) % 64 + 64) % 64];
  return `${p}${s}`;
}

export const PART_CATALOG = Object.freeze({
  // Mouths (9)
  m_filter: {
    id: 'm_filter', name: 'Filter Cilia', category: 'mouth', stage: 1, cost: 15,
    diet: 'herbivore', shape: 'filter', voice: 'hum',
    stats: { bite: 1, sing: 2, charm: 1, health: 10 },
    desc: 'Sifts green plankton & fruit pulp; gentle harmonic hum.',
  },
  m_proboscis: {
    id: 'm_proboscis', name: 'Siphon Proboscis', category: 'mouth', stage: 1, cost: 20,
    diet: 'omnivore', shape: 'proboscis', voice: 'whistle',
    stats: { bite: 2, sing: 2, speed: 0.2 },
    desc: 'Adaptive feeding tube that digests both flora and cells.',
  },
  m_beak: {
    id: 'm_beak', name: 'Songbird Beak', category: 'mouth', stage: 2, cost: 30,
    diet: 'herbivore', shape: 'beak', voice: 'chirp',
    stats: { bite: 2, sing: 4, charm: 2 },
    desc: 'Crisp seed-cracking beak with bright melodic calls.',
  },
  m_molar: {
    id: 'm_molar', name: 'Grinding Jaw', category: 'mouth', stage: 2, cost: 35,
    diet: 'herbivore', shape: 'molar', voice: 'bellow',
    stats: { bite: 2, sing: 3, health: 25 },
    desc: 'Sturdy herbivore jaw granting hearty digestion.',
  },
  m_maw: {
    id: 'm_maw', name: 'Snapper Jaw', category: 'mouth', stage: 1, cost: 15,
    diet: 'carnivore', shape: 'maw', voice: 'growl',
    stats: { bite: 3, sing: 1 },
    desc: 'Toothy predatory jaws built for tearing meat.',
  },
  m_fang: {
    id: 'm_fang', name: 'Saber Fangs', category: 'mouth', stage: 2, cost: 45,
    diet: 'carnivore', shape: 'fang', voice: 'roar',
    stats: { bite: 5, sing: 1, charge: 1 },
    desc: 'Apex razor canines dealing devastating bite damage.',
  },
  m_mandible: {
    id: 'm_mandible', name: 'Chitin Mandibles', category: 'mouth', stage: 2, cost: 35,
    diet: 'carnivore', shape: 'mandible', voice: 'chitter',
    stats: { bite: 4, strike: 2, sing: 1 },
    desc: 'Scissoring arthropod pincers with rapid snap.',
  },
  m_tusk: {
    id: 'm_tusk', name: 'Tusked Snout', category: 'mouth', stage: 2, cost: 40,
    diet: 'omnivore', shape: 'tusk', voice: 'bellow',
    stats: { bite: 3, charge: 3, sing: 2, health: 15 },
    desc: 'Omnivorous forager tusks suited to rooting and ramming.',
  },
  m_syrinx: {
    id: 'm_syrinx', name: 'Resonant Syrinx', category: 'mouth', stage: 2, cost: 50,
    diet: 'omnivore', shape: 'syrinx', voice: 'warble',
    stats: { bite: 2, sing: 5, charm: 3 },
    desc: 'Twin-chambered vocal mouth prized by social diplomats.',
  },

  // Locomotion (6)
  l_flagella: {
    id: 'l_flagella', name: 'Whip Flagellum', category: 'limb', stage: 1, cost: 15,
    isLeg: false, shape: 'flagella',
    stats: { speed: 1.4, dance: 1 },
    desc: 'Undulating cellular tail filament for brisk swimming.',
  },
  l_jet: {
    id: 'l_jet', name: 'Siphon Jet', category: 'limb', stage: 1, cost: 25,
    isLeg: false, shape: 'jet',
    stats: { speed: 2.2, glide: 1 },
    desc: 'Water-pulse nozzle giving burst propulsion.',
  },
  l_reptile: {
    id: 'l_reptile', name: 'Saurian Leg', category: 'limb', stage: 2, cost: 30,
    isLeg: true, segments: 2, shape: 'reptile_leg',
    stats: { speed: 1.8, dance: 2, health: 10 },
    desc: 'Balanced terrestrial stride with sturdy clawed feet.',
  },
  l_sprinter: {
    id: 'l_sprinter', name: 'Raptor Hindleg', category: 'limb', stage: 2, cost: 45,
    isLeg: true, segments: 2, shape: 'sprinter_leg',
    stats: { speed: 3.1, charge: 2, dance: 3 },
    desc: 'Digitigrade tendon leg built for high-speed pursuit.',
  },
  l_pillar: {
    id: 'l_pillar', name: 'Titan Pillar Leg', category: 'limb', stage: 2, cost: 45,
    isLeg: true, segments: 2, shape: 'pillar_leg',
    stats: { speed: 1.2, health: 40, charge: 2, pose: 2 },
    desc: 'Massive column limb increasing fortitude and stomp poise.',
  },
  l_insect: {
    id: 'l_insect', name: 'Arthropod Leg', category: 'limb', stage: 2, cost: 35,
    isLeg: true, segments: 2, shape: 'insect_leg',
    stats: { speed: 2.4, dance: 4 },
    desc: 'Nimble jointed leg ideal for 4-, 6-, or 8-legged gaits.',
  },

  // Graspers (5)
  g_claw: {
    id: 'g_claw', name: 'Rending Claw', category: 'grasper', stage: 2, cost: 30,
    isArm: true, shape: 'claw_arm',
    stats: { strike: 3, pose: 1 },
    desc: 'Three-taloned forelimb for slashing foes.',
  },
  g_pincer: {
    id: 'g_pincer', name: 'Mantis Scythe', category: 'grasper', stage: 2, cost: 45,
    isArm: true, shape: 'pincer_arm',
    stats: { strike: 5, pose: 2 },
    desc: 'Lightning-fast raptorial forelimb.',
  },
  g_suction: {
    id: 'g_suction', name: 'Tendril Grasper', category: 'grasper', stage: 2, cost: 30,
    isArm: true, shape: 'tendril_arm',
    stats: { dance: 3, charm: 2, strike: 1 },
    desc: 'Expressive curling tentacle arm.',
  },
  g_feather: {
    id: 'g_feather', name: 'Plumed Forearm', category: 'grasper', stage: 2, cost: 40,
    isArm: true, shape: 'feather_arm',
    stats: { pose: 4, dance: 3, glide: 1 },
    desc: 'Showy display forelimb for majestic social poses.',
  },
  g_hand: {
    id: 'g_hand', name: 'Opposable Hand', category: 'grasper', stage: 2, cost: 45,
    isArm: true, shape: 'hand_arm',
    stats: { strike: 2, pose: 3, charm: 2 },
    desc: 'Dexterous five-fingered manipulator ready for Tribal tools.',
  },

  // Weapons & Armor (6)
  w_horn: {
    id: 'w_horn', name: 'Ceratops Horn', category: 'weapon', stage: 2, cost: 35,
    shape: 'horn',
    stats: { charge: 4, pose: 2 },
    desc: 'Curved cranial horn for unstoppable charges.',
  },
  w_poison: {
    id: 'w_poison', name: 'Venom Sac', category: 'weapon', stage: 1, cost: 25,
    shape: 'poison',
    stats: { spit: 4, health: 5 },
    desc: 'Launches corrosive bio-globules from afar.',
  },
  w_shell: {
    id: 'w_shell', name: 'Osteoderm Plate', category: 'weapon', stage: 2, cost: 35,
    shape: 'shell',
    stats: { health: 35, pose: 1 },
    desc: 'Armored ridge scutes absorbing heavy blows.',
  },
  w_mace: {
    id: 'w_mace', name: 'Ankylo Tail Club', category: 'weapon', stage: 2, cost: 45,
    shape: 'mace',
    stats: { strike: 4, health: 20 },
    desc: 'Weighted bone club for sweeping impacts.',
  },
  w_quill: {
    id: 'w_quill', name: 'Defensive Spine', category: 'weapon', stage: 1, cost: 15,
    shape: 'quill',
    stats: { charge: 2, strike: 2, health: 10 },
    desc: 'Sharp keratin spike deterring hungry predators.',
  },
  w_spark: {
    id: 'w_spark', name: 'Bio-Volt Node', category: 'weapon', stage: 1, cost: 35,
    shape: 'spark',
    stats: { spit: 5, charm: 1 },
    desc: 'Crackling electro-receptor stunning nearby rivals.',
  },

  // Senses & Social (6)
  s_beady: {
    id: 's_beady', name: 'Simple Ocellus', category: 'sense', stage: 1, cost: 10,
    shape: 'eye_beady',
    stats: { sight: 2, charm: 1 },
    desc: 'Curious glossy eye spotting nearby food.',
  },
  s_stalk: {
    id: 's_stalk', name: 'Periscope Eyestalk', category: 'sense', stage: 1, cost: 20,
    shape: 'eye_stalk',
    stats: { sight: 4, dance: 1, charm: 2 },
    desc: 'Swiveling eyestalk peering across currents and brush.',
  },
  s_compound: {
    id: 's_compound', name: 'Faceted Eye', category: 'sense', stage: 2, cost: 30,
    shape: 'eye_compound',
    stats: { sight: 5, strike: 1 },
    desc: 'Wide-angle mosaic vision tracking fast targets.',
  },
  s_crest: {
    id: 's_crest', name: 'Crown Plume', category: 'sense', stage: 2, cost: 35,
    shape: 'crest',
    stats: { charm: 4, pose: 3 },
    desc: 'Iridescent head crest commanding pack respect.',
  },
  s_vocal: {
    id: 's_vocal', name: 'Chorus Throat Sac', category: 'sense', stage: 2, cost: 35,
    shape: 'vocal_sac',
    stats: { sing: 4, charm: 2 },
    desc: 'Inflating resonance pouch amplifying songs.',
  },
  s_frill: {
    id: 's_frill', name: 'Lumen Frill', category: 'sense', stage: 2, cost: 40,
    shape: 'frill',
    stats: { charm: 5, dance: 2, pose: 2 },
    desc: 'Bioluminescent neck fan mesmerizing onlookers.',
  },

  // Wings & Fins (4)
  f_glide: {
    id: 'f_glide', name: 'Patagium Wing', category: 'wing', stage: 2, cost: 45,
    isWing: true, shape: 'wing_glide',
    stats: { glide: 4, speed: 0.8, pose: 2 },
    desc: 'Leathery membrane wing enabling long soaring bounds.',
  },
  f_insect: {
    id: 'f_insect', name: 'Gossamer Wing', category: 'wing', stage: 2, cost: 50,
    isWing: true, shape: 'wing_insect',
    stats: { glide: 5, dance: 3, speed: 1.0 },
    desc: 'Shimmering veined wings for agile hover-leaps.',
  },
  f_pinion: {
    id: 'f_pinion', name: 'Sunbird Pinion', category: 'wing', stage: 2, cost: 55,
    isWing: true, shape: 'wing_pinion',
    stats: { glide: 5, pose: 4, charm: 2 },
    desc: 'Broad feathered wings with regal silhouette.',
  },
  f_fin: {
    id: 'f_fin', name: 'Hydrofoil Fin', category: 'wing', stage: 1, cost: 20,
    isWing: false, shape: 'fin',
    stats: { speed: 1.6, dance: 2 },
    desc: 'Streamlined lateral fin stabilizing turns.',
  },
});

export const OUTFIT_CATALOG = Object.freeze({
  t_leaf_crown: { id: 't_leaf_crown', name: 'Forager Wreath', slot: 'head', gather: 3, diplomacy: 2, combat: 0, armor: 5 },
  t_bone_helm: { id: 't_bone_helm', name: 'Skull Crest Helm', slot: 'head', gather: 0, diplomacy: 0, combat: 4, armor: 20 },
  t_shaman_mask: { id: 't_shaman_mask', name: 'Spirit Mask', slot: 'head', gather: 1, diplomacy: 4, combat: 1, armor: 10 },
  t_sun_crest: { id: 't_sun_crest', name: 'Solar Plume', slot: 'head', gather: 2, diplomacy: 5, combat: 0, armor: 10 },
  t_pelt_pauldron: { id: 't_pelt_pauldron', name: 'Hunter Pauldron', slot: 'shoulder', gather: 2, diplomacy: 0, combat: 3, armor: 15 },
  t_shell_armor: { id: 't_shell_armor', name: 'Reef Carapace', slot: 'torso', gather: 1, diplomacy: 1, combat: 1, armor: 35 },
  t_totem_pack: { id: 't_totem_pack', name: 'Harvest Basket', slot: 'back', gather: 5, diplomacy: 1, combat: 0, armor: 5 },
  t_spirit_lantern: { id: 't_spirit_lantern', name: 'Ember Lantern', slot: 'back', gather: 2, diplomacy: 4, combat: 1, armor: 5 },
  t_war_paint: { id: 't_war_paint', name: 'Cinder Crest', slot: 'shoulder', gather: 0, diplomacy: 0, combat: 5, armor: 10 },
  t_coral_charm: { id: 't_coral_charm', name: 'Tide Chime', slot: 'charm', gather: 2, diplomacy: 4, combat: 0, armor: 5 },
  t_chitin_guard: { id: 't_chitin_guard', name: 'Spire Greaves', slot: 'shoulder', gather: 0, diplomacy: 0, combat: 3, armor: 30 },
  t_sage_cloak: { id: 't_sage_cloak', name: 'Elder Mantle', slot: 'back', gather: 3, diplomacy: 3, combat: 1, armor: 15 },
});

export const BLOCK_CATALOG = Object.freeze({
  hull: { kind: 'hull', name: 'Core Hull', hull: 25, speed: 0, power: 5, charm: 5 },
  dome: { kind: 'dome', name: 'Grand Dome', hull: 20, speed: 0, power: 0, charm: 20 },
  spire: { kind: 'spire', name: 'Resonance Spire', hull: 10, speed: 0, power: 5, charm: 25 },
  arch: { kind: 'arch', name: 'Colonnade Arch', hull: 20, speed: 0, power: 0, charm: 18 },
  column: { kind: 'column', name: 'Citadel Tower', hull: 30, speed: 0, power: 5, charm: 10 },
  turret: { kind: 'turret', name: 'Pulse Turret', hull: 10, speed: -2, power: 28, charm: 0 },
  wheel: { kind: 'wheel', name: 'All-Terrain Wheel', hull: 8, speed: 18, power: 0, charm: 0 },
  tread: { kind: 'tread', name: 'Heavy Tread', hull: 22, speed: 12, power: 8, charm: 0 },
  pontoon: { kind: 'pontoon', name: 'Hydro Pontoon', hull: 15, speed: 16, power: 0, charm: 5 },
  sail: { kind: 'sail', name: 'Solar Sail', hull: 8, speed: 15, power: 0, charm: 16 },
  rotor: { kind: 'rotor', name: 'Lift Rotor', hull: 8, speed: 22, power: 4, charm: 4 },
  wing: { kind: 'wing', name: 'Aero Wing', hull: 10, speed: 24, power: 4, charm: 8 },
  thruster: { kind: 'thruster', name: 'Ion Thruster', hull: 10, speed: 28, power: 6, charm: 4 },
  saucer: { kind: 'saucer', name: 'Gravitic Disc', hull: 35, speed: 20, power: 10, charm: 12 },
  cockpit: { kind: 'cockpit', name: 'Canopy Bridge', hull: 14, speed: 6, power: 4, charm: 12 },
  beacon: { kind: 'beacon', name: 'Harmony Projector', hull: 10, speed: 0, power: 8, charm: 26 },
});

export function computeSpeciesStats(species) {
  const sp = species || defaultSpecies();
  const totals = {
    diet: sp.diet || 'omnivore',
    speed: 2.2,
    health: 100,
    bite: 1,
    charge: 0,
    strike: 0,
    spit: 0,
    sing: 1,
    dance: 1,
    charm: 1,
    pose: 1,
    sight: 2,
    glide: 0,
    legCount: 0,
    armCount: 0,
    wingCount: 0,
    tribalCombat: 0,
    tribalGather: 0,
    tribalDiplomacy: 0,
    mass: 1.0,
    voice: 'warble',
    pitchHz: 260,
  };

  let hasHerb = false;
  let hasCarn = false;
  let hasOmni = false;
  let primaryVoice = null;

  let spineVol = 0;
  for (const v of sp.spine || []) {
    spineVol += (v.r / 220) ** 2;
  }
  totals.mass = Math.max(0.55, Math.min(2.6, spineVol / 3.2));
  totals.health += Math.round((totals.mass - 1) * 35);

  // Track best-of-category + diminishing stacking so creatures feel balanced
  const seenCounts = new Map();
  for (const att of sp.parts || []) {
    const meta = PART_CATALOG[att.id];
    if (!meta) continue;
    const count = (seenCounts.get(att.id) || 0) + 1;
    seenCounts.set(att.id, count);
    const mult = count === 1 ? 1.0 : count === 2 ? 0.45 : 0.15;
    const pairCount = att.m ? 2 : 1;

    if (meta.diet === 'herbivore') hasHerb = true;
    if (meta.diet === 'carnivore') hasCarn = true;
    if (meta.diet === 'omnivore') hasOmni = true;
    if (meta.voice && !primaryVoice) primaryVoice = meta.voice;

    if (meta.isLeg) totals.legCount += pairCount;
    if (meta.isArm) totals.armCount += pairCount;
    if (meta.isWing) totals.wingCount += pairCount;

    for (const [k, val] of Object.entries(meta.stats || {})) {
      if (k in totals) totals[k] += val * mult;
    }
  }

  if (hasOmni || (hasHerb && hasCarn)) totals.diet = 'omnivore';
  else if (hasCarn) totals.diet = 'carnivore';
  else if (hasHerb) totals.diet = 'herbivore';

  for (const out of sp.outfit || []) {
    const meta = OUTFIT_CATALOG[out.id];
    if (!meta) continue;
    totals.tribalCombat += meta.combat;
    totals.tribalGather += meta.gather;
    totals.tribalDiplomacy += meta.diplomacy;
    totals.health += meta.armor;
  }

  totals.speed = Math.max(1.4, Math.min(8.5, Number(totals.speed.toFixed(2))));
  totals.health = Math.max(60, Math.min(450, Math.round(totals.health)));
  for (const k of ['bite', 'charge', 'strike', 'spit', 'sing', 'dance', 'charm', 'pose', 'sight', 'glide']) {
    totals[k] = Math.min(10, Math.round(totals[k]));
  }
  totals.combatRating = Math.max(1, totals.bite + totals.charge + totals.strike + totals.spit + totals.tribalCombat);
  totals.socialRating = Math.max(1, totals.sing + totals.dance + totals.charm + totals.pose + totals.tribalDiplomacy);
  totals.voice = primaryVoice || 'warble';
  totals.pitchHz = Math.round(390 / Math.sqrt(totals.mass));
  return totals;
}

export function computeBlockStats(blocks = []) {
  let hull = 60;
  let speed = 20;
  let power = 10;
  let charm = 10;
  for (const b of blocks) {
    const meta = BLOCK_CATALOG[b.kind];
    if (!meta) continue;
    const mult = b.m ? 1.5 : 1.0;
    hull += meta.hull * mult;
    speed += meta.speed * mult;
    power += meta.power * mult;
    charm += meta.charm * mult;
  }
  return {
    hull: Math.max(50, Math.min(600, Math.round(hull))),
    speed: Math.max(10, Math.min(120, Math.round(speed))),
    power: Math.max(5, Math.min(150, Math.round(power))),
    charm: Math.max(5, Math.min(150, Math.round(charm))),
  };
}

const PALETTES = [
  [0x22d3ee, 0x0284c7, 0xfef08a],
  [0x34d399, 0x059669, 0xfde047],
  [0xf97316, 0xb91c1c, 0xfef3c7],
  [0xa855f7, 0x4c1d95, 0x67e8f9],
  [0xf43f5e, 0x881337, 0xfda4af],
  [0xeab308, 0x854d0e, 0xd9f99d],
  [0x38bdf8, 0x1e3a8a, 0xf472b6],
  [0x4ade80, 0x14532d, 0xfb923c],
];

export function generateProceduralSpecies(seed = 1, stage = 2, role = 'balanced') {
  let s = (seed >>> 0) || 1;
  const rnd = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = arr => arr[Math.floor(rnd() * arr.length)];

  const sp = defaultSpecies();
  const pal = PALETTES[Math.floor(rnd() * PALETTES.length)];
  sp.prefix = Math.floor(rnd() * 64);
  sp.suffix = Math.floor(rnd() * 64);
  sp.c0 = pal[0];
  sp.c1 = pal[1];
  sp.c2 = pal[2];
  sp.pattern = pick(PATTERNS);

  if (stage === 1) {
    sp.spine = [
      { x: 0, y: 0, z: -380, r: Math.round(150 + rnd() * 90) },
      { x: 0, y: 0, z: 0, r: Math.round(230 + rnd() * 110) },
      { x: 0, y: 0, z: 380, r: Math.round(170 + rnd() * 80) },
    ];
    const mouth = role === 'predator' ? 'm_maw' : role === 'herbivore' ? 'm_filter' : 'm_proboscis';
    sp.diet = PART_CATALOG[mouth].diet;
    sp.parts = [
      { id: mouth, bone: 2, u: 0, v: 920, rx: 0, ry: 0, rz: 0, s: 105, m: false },
      { id: rnd() > 0.45 ? 's_stalk' : 's_beady', bone: 2, u: 450, v: 420, rx: 0, ry: 20, rz: 0, s: 100, m: true },
      { id: rnd() > 0.5 ? 'l_jet' : 'l_flagella', bone: 0, u: 280, v: -880, rx: 0, ry: 180, rz: 0, s: 110, m: true },
    ];
    if (role === 'predator' || rnd() > 0.55) {
      sp.parts.push({
        id: rnd() > 0.5 ? 'w_quill' : 'w_spark',
        bone: 1,
        u: 650,
        v: 0,
        rx: 0,
        ry: 90,
        rz: 0,
        s: 95,
        m: true,
      });
    }
    return sp;
  }

  // Terrestrial / Sapient 3D Creature (4-6 spine nodes)
  const upright = stage >= 3 || rnd() > 0.48;
  sp.spine = upright
    ? [
        { x: 0, y: 120, z: -340, r: 140 },
        { x: 0, y: 240, z: -80, r: 250 },
        { x: 0, y: 460, z: 80, r: 220 },
        { x: 0, y: 650, z: 210, r: 195 },
      ]
    : [
        { x: 0, y: 160, z: -560, r: 130 },
        { x: 0, y: 260, z: -180, r: 260 },
        { x: 0, y: 290, z: 200, r: 250 },
        { x: 0, y: 420, z: 540, r: 195 },
      ];

  const headIdx = sp.spine.length - 1;
  const mouthChoices =
    role === 'predator'
      ? ['m_fang', 'm_mandible', 'm_maw']
      : role === 'social'
        ? ['m_syrinx', 'm_beak', 'm_molar']
        : ['m_tusk', 'm_proboscis', 'm_syrinx'];
  const mouth = pick(mouthChoices);
  sp.diet = PART_CATALOG[mouth].diet;

  const legChoices = ['l_reptile', 'l_sprinter', 'l_pillar', 'l_insect'];
  const legId = pick(legChoices);
  const armChoices = ['g_hand', 'g_claw', 'g_feather', 'g_pincer', 'g_suction'];
  const eyeChoices = ['s_beady', 's_stalk', 's_compound'];

  sp.parts = [
    { id: mouth, bone: headIdx, u: 0, v: 900, rx: 0, ry: 0, rz: 0, s: 105, m: false },
    { id: pick(eyeChoices), bone: headIdx, u: 420, v: 460, rx: 0, ry: 20, rz: 0, s: 100, m: true },
    { id: legId, bone: 1, u: 520, v: -120, rx: 0, ry: 0, rz: 0, s: 110, m: true },
  ];

  if (!upright || legId === 'l_insect') {
    sp.parts.push({ id: legId, bone: 2, u: 520, v: 120, rx: 0, ry: 0, rz: 0, s: 105, m: true });
  } else {
    sp.parts.push({ id: pick(armChoices), bone: 2, u: 560, v: 80, rx: 0, ry: 15, rz: 0, s: 100, m: true });
  }

  if (role === 'predator') {
    sp.parts.push({ id: pick(['w_horn', 'w_mace', 'w_shell']), bone: headIdx, u: 0, v: 320, rx: -25, ry: 0, rz: 0, s: 105, m: false });
  } else {
    sp.parts.push({ id: pick(['s_crest', 's_frill', 'f_glide']), bone: 2, u: 300, v: 260, rx: 0, ry: 0, rz: 0, s: 105, m: true });
  }

  if (stage >= 3) {
    sp.outfit = [
      { id: role === 'predator' ? 't_bone_helm' : 't_sun_crest', bone: headIdx, s: 105 },
      { id: role === 'predator' ? 't_war_paint' : 't_sage_cloak', bone: 2, s: 100 },
    ];
  }

  return sp;
}

export function generateProceduralBlockDesign(seed = 1, mode = 'building', ethos = 'military') {
  let s = (seed >>> 0) || 1;
  const rnd = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  if (mode === 'building') {
    if (ethos === 'cultural') {
      return [
        { kind: 'dome', x: 0, y: 150, z: 0, rx: 0, ry: 0, rz: 0, sx: 135, sy: 120, sz: 135, c: 0, m: false },
        { kind: 'arch', x: 240, y: 130, z: 40, rx: 0, ry: 35, rz: 0, sx: 95, sy: 95, sz: 95, c: 1, m: true },
        { kind: 'spire', x: 210, y: 310, z: -90, rx: 0, ry: 0, rz: 0, sx: 75, sy: 135, sz: 75, c: 2, m: true },
        { kind: 'beacon', x: 0, y: 420, z: 0, rx: 0, ry: 0, rz: 0, sx: 95, sy: 95, sz: 95, c: 2, m: false },
      ];
    }
    if (ethos === 'economic') {
      return [
        { kind: 'hull', x: 0, y: 120, z: 0, rx: 0, ry: 0, rz: 0, sx: 140, sy: 105, sz: 140, c: 1, m: false },
        { kind: 'column', x: 185, y: 240, z: 60, rx: 0, ry: 0, rz: 0, sx: 85, sy: 145, sz: 85, c: 0, m: true },
        { kind: 'dome', x: 0, y: 290, z: 0, rx: 0, ry: 0, rz: 0, sx: 105, sy: 95, sz: 105, c: 2, m: false },
        { kind: 'sail', x: 240, y: 310, z: -70, rx: 0, ry: 20, rz: 0, sx: 85, sy: 115, sz: 85, c: 2, m: true },
      ];
    }
    // Military Citadel
    return [
      { kind: 'hull', x: 0, y: 120, z: 0, rx: 0, ry: 0, rz: 0, sx: 150, sy: 110, sz: 150, c: 1, m: false },
      { kind: 'column', x: 230, y: 210, z: 140, rx: 0, ry: 0, rz: 0, sx: 90, sy: 130, sz: 90, c: 0, m: true },
      { kind: 'turret', x: 200, y: 310, z: 140, rx: 0, ry: 0, rz: 0, sx: 85, sy: 85, sz: 115, c: 2, m: true },
      { kind: 'spire', x: 0, y: 340, z: -60, rx: 0, ry: 0, rz: 0, sx: 95, sy: 145, sz: 95, c: 0, m: false },
    ];
  }

  if (mode === 'vehicle') {
    if (ethos === 'cultural') {
      return [
        { kind: 'hull', x: 0, y: 95, z: 0, rx: 0, ry: 0, rz: 0, sx: 110, sy: 80, sz: 150, c: 0, m: false },
        { kind: 'wheel', x: 145, y: 45, z: 115, rx: 0, ry: 0, rz: 0, sx: 55, sy: 75, sz: 75, c: 1, m: true },
        { kind: 'wheel', x: 145, y: 45, z: -115, rx: 0, ry: 0, rz: 0, sx: 55, sy: 75, sz: 75, c: 1, m: true },
        { kind: 'sail', x: 0, y: 215, z: -20, rx: 0, ry: 0, rz: 0, sx: 95, sy: 120, sz: 95, c: 2, m: false },
        { kind: 'beacon', x: 0, y: 195, z: 120, rx: 0, ry: 0, rz: 0, sx: 75, sy: 75, sz: 75, c: 2, m: false },
      ];
    }
    if (ethos === 'economic') {
      return [
        { kind: 'hull', x: 0, y: 100, z: 0, rx: 0, ry: 0, rz: 0, sx: 125, sy: 90, sz: 165, c: 1, m: false },
        { kind: 'pontoon', x: 160, y: 45, z: 0, rx: 0, ry: 0, rz: 0, sx: 65, sy: 65, sz: 160, c: 0, m: true },
        { kind: 'dome', x: 0, y: 195, z: -30, rx: 0, ry: 0, rz: 0, sx: 95, sy: 85, sz: 95, c: 2, m: false },
        { kind: 'cockpit', x: 0, y: 175, z: 125, rx: 0, ry: 0, rz: 0, sx: 85, sy: 75, sz: 95, c: 0, m: false },
      ];
    }
    // Military Heavy Tank / Gunship
    return [
      { kind: 'hull', x: 0, y: 95, z: 0, rx: 0, ry: 0, rz: 0, sx: 130, sy: 85, sz: 165, c: 1, m: false },
      { kind: 'tread', x: 155, y: 45, z: 0, rx: 0, ry: 0, rz: 0, sx: 65, sy: 70, sz: 165, c: 0, m: true },
      { kind: 'turret', x: 0, y: 195, z: 35, rx: 0, ry: 0, rz: 0, sx: 95, sy: 85, sz: 135, c: 2, m: false },
      { kind: 'thruster', x: 110, y: 105, z: -165, rx: 0, ry: 0, rz: 0, sx: 65, sy: 65, sz: 85, c: 2, m: true },
    ];
  }

  // UFO / Alien Interceptor
  return [
    { kind: rnd() > 0.45 ? 'saucer' : 'hull', x: 0, y: 90, z: 0, rx: 0, ry: 0, rz: 0, sx: 145, sy: 55, sz: 145, c: 0, m: false },
    { kind: 'wing', x: 185, y: 95, z: -25, rx: 0, ry: 15, rz: 0, sx: 115, sy: 45, sz: 115, c: 1, m: true },
    { kind: 'cockpit', x: 0, y: 165, z: 45, rx: 0, ry: 0, rz: 0, sx: 95, sy: 75, sz: 105, c: 2, m: false },
    { kind: 'thruster', x: 125, y: 85, z: -175, rx: 0, ry: 0, rz: 0, sx: 65, sy: 65, sz: 90, c: 2, m: true },
    { kind: 'turret', x: 0, y: 45, z: 135, rx: 0, ry: 0, rz: 0, sx: 70, sy: 70, sz: 105, c: 1, m: false },
  ];
}

export const CURATED_PRESETS = Object.freeze({
  cell: [
    { name: 'Cilia Grazer', seed: 101, stage: 1, role: 'herbivore' },
    { name: 'Razor Jaws', seed: 204, stage: 1, role: 'predator' },
    { name: 'Siphon Drifter', seed: 309, stage: 1, role: 'balanced' },
  ],
  creature: [
    { name: 'Sunplume Strider', seed: 412, stage: 2, role: 'social' },
    { name: 'Sabertusk Ravager', seed: 518, stage: 2, role: 'predator' },
    { name: 'Hexapod Weaver', seed: 627, stage: 2, role: 'balanced' },
  ],
  tribal: [
    { name: 'Chorus Elder', seed: 731, stage: 3, role: 'social' },
    { name: 'Cinder Warlord', seed: 845, stage: 3, role: 'predator' },
    { name: 'Hearth Keeper', seed: 952, stage: 3, role: 'balanced' },
  ],
});

export { BIO_PARTS, OUTFIT_PARTS, BLOCK_KINDS, PATTERNS };
