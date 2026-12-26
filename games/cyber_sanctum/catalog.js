import { CLASSES, SLOTS, STAT_KEYS, MAX_DEPTH, MAX_STAT_BIG, MAX_STAT_PCT, emptyStats } from './progress.js';
import { ensureHeroSkillTree } from './skills.js';

export const RARITIES = Object.freeze([
  { id: 0, name: 'Common', color: '#b8c4d9', beam: null, mult: 1.0, affixes: 1 },
  { id: 1, name: 'Augmented', color: '#4da6ff', beam: '#4da6ff', mult: 1.22, affixes: 2 },
  { id: 2, name: 'Rare', color: '#ffd147', beam: '#ffd147', mult: 1.5, affixes: 3 },
  { id: 3, name: 'Epic', color: '#c266ff', beam: '#c266ff', mult: 1.85, affixes: 4 },
  { id: 4, name: 'Legendary', color: '#ff7b29', beam: '#ff7b29', mult: 2.3, affixes: 5 },
  { id: 5, name: 'Mythic', color: '#ff3877', beam: '#29f2ff', mult: 2.85, affixes: 6 },
]);

export const BLESSINGS = Object.freeze([
  { id: 0, name: 'None', desc: 'No active sanctum blessing.', cost: 0 },
  { id: 1, name: 'Overclock Synapse', desc: '+18% Haste, +12% Move Speed & +15% Cooldown Rate for 3 floors.', cost: 90 },
  { id: 2, name: 'Sanctum Aegis', desc: '+25% Max HP, +30% Defense & passive HP regeneration for 3 floors.', cost: 90 },
  { id: 3, name: 'Fortune Protocol', desc: '+45% Loot Find, +35% Cred drops & +20% XP gain for 3 floors.', cost: 110 },
]);

export const CLASS_DEFS = Object.freeze({
  technomancer: {
    id: 'technomancer',
    name: 'Technomancer',
    title: 'Astral Hacker · Spell Artillery',
    badge: 'RANGED ARCANE BURST',
    color: '#22e6ff',
    secondary: '#ff3ec9',
    summary: 'Weaves forbidden star-runes through overclocked neural gauntlets, hurling plasma novas and gravity rifts.',
    passiveName: 'Flux Resonance',
    passiveDesc: 'Primary hits restore +3 Flux. Every 5th cast arcs chain lightning to nearby foes.',
    range: 7.5,
    primaryStyle: 'bolt',
    primaryCooldown: 0.42,
    base: { hp: 120, flux: 115, atk: 8, mag: 19, def: 7, crit: 8, haste: 6, speed: 100 },
    growth: { hp: 23, flux: 9, atk: 2, mag: 5, def: 2 },
    skills: [
      { key: '1 / Q', name: 'Plasma Supernova', cost: 22, cd: 3.8, desc: 'Hurls a volatile star-core that explodes in a wide AoE and ignites enemies.' },
      { key: '2 / E', name: 'Phase Blink', cost: 16, cd: 4.4, desc: 'Teleports instantly through danger, leaving an EMP sigil that stuns nearby foes.' },
      { key: '3 / R', name: 'Singularity Rift', cost: 34, cd: 8.5, desc: 'Tears open a black-hole rune vortex that pulls enemies inward and shocks them.' },
    ],
  },
  ronin: {
    id: 'ronin',
    name: 'Chrome Ronin',
    title: 'Cyber-Samurai · Astral Blademaster',
    badge: 'HIGH-SPEED MELEE CRIT',
    color: '#ff2e7e',
    secondary: '#3bf0ff',
    summary: 'Darts through monster packs at blinding speed with a monomolecular katana etched in blood-lotus runes.',
    passiveName: 'Edge Momentum',
    passiveDesc: 'Critical strikes inflict cyber-bleed, grant brief speed surge, and shave 0.35s off skill cooldowns.',
    range: 2.45,
    primaryStyle: 'cleave',
    primaryCooldown: 0.34,
    base: { hp: 150, flux: 85, atk: 19, mag: 7, def: 11, crit: 16, haste: 14, speed: 112 },
    growth: { hp: 29, flux: 6, atk: 5, mag: 2, def: 3 },
    skills: [
      { key: '1 / Q', name: 'Iaido Flash-Dash', cost: 18, cd: 3.6, desc: 'Lunges forward in a neon razor line, dealing guaranteed critical strike damage.' },
      { key: '2 / E', name: 'Blade Tempest', cost: 24, cd: 5.6, desc: 'Spins in a whirlwind of cyber-steel for 2.2s, shredding all surrounding foes.' },
      { key: '3 / R', name: 'Dragon Overdrive', cost: 30, cd: 9.5, desc: 'Awakens twin phantom blades for 6s with +35% Haste, +20% Crit & Life-Leech.' },
    ],
  },
  paladin: {
    id: 'paladin',
    name: 'Aegis Paladin',
    title: 'Solar Crusader · Exo-Templar',
    badge: 'TANK · BARRIERS · SMITE',
    color: '#ffbe3b',
    secondary: '#4ef2ff',
    summary: 'Clad in titanium reactor plate, crushing abyssal horrors beneath magnetized warhammers and orbital sun-lasers.',
    passiveName: 'Reactor Bulwark',
    passiveDesc: 'Passively regenerates Aegis Ward and unleashes radiant shock-sparks when struck.',
    range: 2.55,
    primaryStyle: 'hammer',
    primaryCooldown: 0.48,
    base: { hp: 195, flux: 85, atk: 15, mag: 13, def: 22, crit: 7, haste: 4, speed: 97 },
    growth: { hp: 37, flux: 6, atk: 4, mag: 3, def: 5 },
    skills: [
      { key: '1 / Q', name: 'Judgement Slam', cost: 20, cd: 4.3, desc: 'Slams the ground with solar gravity, dealing heavy AoE damage and stunning foes.' },
      { key: '2 / E', name: 'Sanctum Barrier', cost: 22, cd: 6.8, desc: 'Projects a 45% Max HP hardlight ward while pulsing radiant burn around you.' },
      { key: '3 / R', name: 'Orbital Sun-Smite', cost: 32, cd: 9.2, desc: 'Calls down a satellite pillar of holy plasma and leaves a healing consecrated zone.' },
    ],
  },
  hexslinger: {
    id: 'hexslinger',
    name: 'Hex-Slinger',
    title: 'Occult Gunslinger · Cursed Ballistics',
    badge: 'KITING · RICOCHET · SNIPE',
    color: '#b86bff',
    secondary: '#2dffb5',
    summary: 'Dual-wields rune-carved smart-revolvers that mark prey with eldritch hexes before lining up railgun executions.',
    passiveName: 'Deadeye Fortune',
    passiveDesc: 'Shots apply Hex Marks (+18% damage taken), ricochet on crits, and grant +15% innate Loot Find.',
    range: 7.9,
    primaryStyle: 'revolver',
    primaryCooldown: 0.37,
    base: { hp: 130, flux: 95, atk: 18, mag: 10, def: 9, crit: 15, haste: 12, speed: 110 },
    growth: { hp: 25, flux: 7, atk: 5, mag: 3, def: 2 },
    skills: [
      { key: '1 / Q', name: 'Fan the Runes', cost: 20, cd: 3.7, desc: 'Unleashes a 7-shot cone of piercing hex-rounds that detonate active Hex Marks.' },
      { key: '2 / E', name: 'Vault & Cryo-Mines', cost: 18, cd: 4.6, desc: 'Acrobatic evasive vault that drops 3 cryo-hex traps to chill and snare pursuers.' },
      { key: '3 / R', name: 'Ghost-Rail Execution', cost: 32, cd: 8.6, desc: 'Fires a room-piercing spectral railgun beam with +50% execution damage.' },
    ],
  },
  necrorigger: {
    id: 'necrorigger',
    name: 'Necro-Rigger',
    title: 'Cyber-Necromancer · Drone Commander',
    badge: 'SUMMONS · SIPHON · PLAGUE',
    color: '#3dff9e',
    secondary: '#a86bff',
    summary: 'Commands autonomous chrome skull-drones bound by soul-code while siphoning life and detonating nanite plagues.',
    passiveName: 'Soul Harvest',
    passiveDesc: 'Maintains a loyal Wraith-Drone automatically. Slain foes restore HP & Flux to you and your swarm.',
    range: 7.2,
    primaryStyle: 'lance',
    primaryCooldown: 0.43,
    base: { hp: 138, flux: 115, atk: 9, mag: 18, def: 10, crit: 9, haste: 8, speed: 102 },
    growth: { hp: 26, flux: 9, atk: 2, mag: 5, def: 3 },
    skills: [
      { key: '1 / Q', name: 'Assemble Wraith-Drones', cost: 22, cd: 4.8, desc: 'Summons and repairs autonomous Chrome Skull-Drones (up to 3, or 4 at Lv.8+).' },
      { key: '2 / E', name: 'Nanite Plague Swarm', cost: 22, cd: 5.4, desc: 'Deploys a bio-necrotic cloud that slows enemies, shreds armor, and heals you.' },
      { key: '3 / R', name: 'Protocol: Overload', cost: 32, cd: 8.4, desc: 'Triggers necrotic shockwaves around targets & drones and frenzies all drones.' },
    ],
  },
});

export const ARCHETYPES = Object.freeze({
  weapon: [
    { name: 'Astral Conduit Staff', weights: { mag: 1.35, atk: 0.45, flux: 1.0, cdr: 1 } },
    { name: 'Monowire Cyber-Katana', weights: { atk: 1.35, mag: 0.4, crit: 1.2, haste: 1 } },
    { name: 'Solar Reactor Maul', weights: { atk: 1.15, mag: 0.7, def: 0.8, hp: 0.9 } },
    { name: 'Hex-Smart Twin Irons', weights: { atk: 1.25, mag: 0.55, crit: 1.0, speed: 1 } },
    { name: 'Soul-Code Scythe', weights: { mag: 1.25, atk: 0.55, leech: 1.2, hp: 0.7 } },
  ],
  armor: [
    { name: 'Runed Weave Trenchcoat', weights: { def: 0.9, hp: 0.9, flux: 1.2, cdr: 1 } },
    { name: 'Carbon-Lotus Exo-Suit', weights: { def: 1.05, hp: 1.0, crit: 0.8, speed: 1 } },
    { name: 'Sanctum Crusader Plate', weights: { def: 1.45, hp: 1.4 } },
    { name: 'Mirage-Wire Duster', weights: { def: 0.95, hp: 1.0, haste: 1, find: 1 } },
    { name: 'Necro-Chassis Mantle', weights: { def: 1.05, hp: 1.15, flux: 0.9, leech: 1 } },
  ],
  helm: [
    { name: 'Holo-Sigil Circlet', weights: { mag: 0.65, def: 0.65, flux: 1.0, cdr: 1 } },
    { name: 'Oni Neural Visor', weights: { atk: 0.65, def: 0.7, crit: 1.2 } },
    { name: 'Aegis Halo Helm', weights: { def: 1.05, hp: 1.15 } },
    { name: 'Hex-Sight Optics', weights: { atk: 0.55, crit: 1.0, find: 1.2 } },
    { name: 'Skull-Link Crown', weights: { mag: 0.65, hp: 0.85, leech: 1 } },
  ],
  boots: [
    { name: 'Phase-Step Treads', weights: { def: 0.6, flux: 0.7, speed: 1.5, cdr: 0.8 } },
    { name: 'Razor-Drift Greaves', weights: { def: 0.7, atk: 0.4, speed: 1.6, haste: 1 } },
    { name: 'Mag-Lock Sabatons', weights: { def: 1.05, hp: 1.0, speed: 1.1 } },
    { name: 'Ghost-Spur Striders', weights: { def: 0.65, crit: 0.8, speed: 1.6, find: 0.8 } },
    { name: 'Wraith-Hover Boots', weights: { def: 0.7, hp: 0.75, speed: 1.4, leech: 0.8 } },
  ],
  implant: [
    { name: 'Quantum Synapse Chip', weights: { mag: 0.8, flux: 0.8, cdr: 1.3, haste: 0.9 } },
    { name: 'Adrenal Reflex Core', weights: { atk: 0.8, crit: 1.3, haste: 1.3 } },
    { name: 'Titan Subdermal Mesh', weights: { def: 0.95, hp: 1.25, leech: 0.9 } },
    { name: 'Ricochet Targeting Rig', weights: { atk: 0.75, crit: 1.2, find: 1.2 } },
    { name: 'Vampiric Nanite Node', weights: { mag: 0.7, hp: 0.8, leech: 1.5 } },
  ],
  relic: [
    { name: 'Chrome Grimoire', weights: { mag: 0.95, flux: 1.0, cdr: 1.2 } },
    { name: 'Blood-Lotus Seal', weights: { atk: 0.9, crit: 1.2, leech: 1.0 } },
    { name: 'Sun-Core Reliquary', weights: { atk: 0.55, mag: 0.65, hp: 1.1, def: 0.8 } },
    { name: 'Cursed Astral Coin', weights: { atk: 0.65, mag: 0.55, crit: 1.0, find: 1.6 } },
    { name: 'Phylactery Data-Cube', weights: { mag: 0.9, hp: 0.85, flux: 0.8, leech: 1.1 } },
  ],
});

export const PREFIXES = Object.freeze([
  'Standard', 'Overclocked', 'Astral', 'Monowire', 'Plasma-Forged',
  'Runebound', 'Cybernetic', 'Void-Touched', 'Solaris', 'Cursed',
  'Hyper-Threaded', 'Arcane', 'Vampiric', 'Quantum', 'Chrome-Plated',
  'Seraphic', 'Abyssal', 'Hex-Woven', 'Nanite', 'Omega',
]);

export const SUFFIXES = Object.freeze([
  'of the Street', 'of Precision', 'of the Sanctum', 'of Velocity', 'of Siphoning',
  'of the Rift', 'of Overdrive', 'of Warding', 'of Fortune', 'of Singularity',
  'of Thunder', 'of the Ronin', 'of Solar Wrath', 'of the Deadeye', 'of Soul-Code',
  'of Eternity', 'of Cataclysm', 'of the Archon', 'of Cyber-Grace', 'of the Abyss',
]);

export const LEGENDARY_POWERS = Object.freeze([
  null,
  { id: 1, name: 'Arc Discharge', desc: 'Hits unleash chain lightning jumping to nearby enemies for 55% Power.' },
  { id: 2, name: 'Supernova Echo', desc: 'Slaying a foe triggers a volatile plasma nova around them.' },
  { id: 3, name: 'Chrono-Synapse', desc: 'Critical strikes shave an extra 0.45s off all active skill cooldowns.' },
  { id: 4, name: 'Crimson Siphon', desc: 'Restores +4% Max HP on Elite hits and +3% HP on every kill.' },
  { id: 5, name: 'Aegis Protocol', desc: 'Generates a regenerating 20% Max HP barrier every 8 seconds.' },
  { id: 6, name: 'Twin-Thread Volley', desc: 'Primary attacks fire an extra spectral echo bolt or slash wave.' },
  { id: 7, name: 'Cryo-Hex Aura', desc: 'Chills nearby enemies, slowing movement by 30% and boosting crit damage.' },
  { id: 8, name: 'Starfall Conduit', desc: 'Casting any skill calls down an astral meteor on the nearest threat.' },
  { id: 9, name: 'Overdrive Core', desc: '+15% All Damage and +12% Move Speed while above 50% HP.' },
  { id: 10, name: 'Midas Algorithm', desc: 'Enemies drop +50% Creds and Cred pickups grant brief Haste.' },
  { id: 11, name: 'Soul-Wraith Pact', desc: 'Summons an extra autonomous Arcane Sentinel Wisp beside you.' },
  { id: 12, name: 'Omega Singularity', desc: '+22% Attack & Spell Power; Bosses and Elites take +25% bonus damage.' },
]);

export function xpForNextLevel(level) {
  return Math.floor(80 * Math.pow(level, 1.42) + level * 35);
}

export function ilvlMultiplier(ilvl) {
  const lv = Math.max(1, Math.min(MAX_DEPTH, ilvl));
  return 1 + (lv - 1) * 0.34 + Math.pow(lv - 1, 1.2) * 0.085;
}

export function itemName(item) {
  const base = ARCHETYPES[item.slot]?.[item.archetype]?.name || 'Cyber Relic';
  const up = item.upgrade > 0 ? ` +${item.upgrade}` : '';
  if (item.rarity === 0) return `${base}${up}`;
  if (item.rarity === 1) return `${PREFIXES[item.prefix]} ${base}${up}`;
  if (item.rarity <= 3) return `${PREFIXES[item.prefix]} ${base} ${SUFFIXES[item.suffix]}${up}`;
  const leg = LEGENDARY_POWERS[item.legendary];
  return `${leg ? leg.name + ' · ' : ''}${PREFIXES[item.prefix]} ${base}${up}`;
}

export const CLASS_PORTRAIT_CELL = Object.freeze({
  technomancer: [0, 0],
  ronin: [1, 0],
  paladin: [2, 0],
  hexslinger: [3, 0],
  necrorigger: [4, 0],
});

export const CONSUMABLE_CELLS = Object.freeze({
  'hp-pot': [3, 2],
  'flux-pot': [4, 2],
  creds: [5, 2],
});

export function itemSpriteCell(item) {
  if (!item) return [2, 2];
  if (item.slot === 'weapon') {
    const arch = Math.max(0, Math.min(4, item.archetype || 0));
    return [
      [5, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
    ][arch];
  }
  if (item.slot === 'armor') return [4, 1];
  if (item.slot === 'helm') return [5, 1];
  if (item.slot === 'boots') return [0, 2];
  if (item.slot === 'implant') return [1, 2];
  return [2, 2];
}

export function effectiveItemStats(item) {
  const mult = 1 + (item.upgrade || 0) * 0.12;
  const out = emptyStats();
  for (const key of STAT_KEYS) {
    const raw = item.stats[key] || 0;
    if (['atk', 'mag', 'def', 'hp', 'flux'].includes(key)) {
      out[key] = Math.min(MAX_STAT_BIG, Math.round(raw * mult));
    } else {
      out[key] = Math.min(MAX_STAT_PCT, Math.round(raw * (1 + (item.upgrade || 0) * 0.06)));
    }
  }
  return out;
}

export function itemPower(item, classId = 'technomancer') {
  if (!item) return 0;
  const s = effectiveItemStats(item);
  const def = CLASS_DEFS[classId] || CLASS_DEFS.technomancer;
  const atkBias = def.base.atk >= def.base.mag ? 1.35 : 0.75;
  const magBias = def.base.mag >= def.base.atk ? 1.35 : 0.75;
  const score =
    s.atk * atkBias * 2.2 +
    s.mag * magBias * 2.2 +
    s.def * 1.35 +
    s.hp * 0.45 +
    s.flux * 0.35 +
    s.crit * 5.2 +
    s.haste * 4.4 +
    s.leech * 6.0 +
    s.cdr * 4.8 +
    s.speed * 3.5 +
    s.find * 2.4 +
    (item.legendary > 0 ? 45 + item.ilvl * 8 : 0);
  return Math.max(1, Math.round(score));
}

export function itemSellValue(item) {
  if (!item) return 0;
  const rarityFactor = [1, 1.8, 3.1, 5.2, 8.8, 14][item.rarity] || 1;
  return Math.max(4, Math.floor((8 + item.ilvl * 6.5) * rarityFactor * (1 + item.upgrade * 0.25)));
}

export function itemBuyPrice(item) {
  return Math.max(20, Math.round(itemSellValue(item) * 3.1));
}

export function reforgeCost(item) {
  if (!item || item.upgrade >= 10) return null;
  return Math.round((35 + item.ilvl * 14) * (1 + item.upgrade * 0.75) * (1 + item.rarity * 0.28));
}

export function rollItem(rng, ilvl, { magicFind = 0, sourceRank = 0, classId = null, uid = 1, forceRarity = null } = {}) {
  const clampedIlvl = Math.max(1, Math.min(MAX_DEPTH, Math.floor(ilvl)));
  const findBonus = 1 + magicFind * 0.012 + clampedIlvl * 0.035 + sourceRank * 0.48;
  let rarity = 0;
  if (forceRarity !== null) {
    rarity = Math.max(0, Math.min(5, forceRarity));
  } else {
    const roll = rng();
    const mythicChance = clampedIlvl >= 6 ? Math.min(0.16, 0.004 * findBonus + (sourceRank >= 3 ? 0.025 : 0)) : 0;
    const legChance = clampedIlvl >= 2 ? Math.min(0.32, 0.015 * findBonus + (sourceRank >= 3 ? 0.09 : 0)) : 0.008 * findBonus;
    const epicChance = Math.min(0.48, 0.055 * findBonus + (sourceRank >= 2 ? 0.12 : 0));
    const rareChance = Math.min(0.68, 0.16 * findBonus + (sourceRank >= 1 ? 0.15 : 0));
    const augChance = Math.min(0.88, 0.42 * findBonus);
    if (roll < mythicChance) rarity = 5;
    else if (roll < mythicChance + legChance) rarity = 4;
    else if (roll < mythicChance + legChance + epicChance) rarity = 3;
    else if (roll < mythicChance + legChance + epicChance + rareChance) rarity = 2;
    else if (roll < mythicChance + legChance + epicChance + rareChance + augChance) rarity = 1;
  }

  const slot = SLOTS[Math.floor(rng() * SLOTS.length)];
  let archetype = Math.floor(rng() * 5);
  if (classId && CLASSES.includes(classId) && rng() < 0.55) {
    archetype = CLASSES.indexOf(classId);
  }
  const template = ARCHETYPES[slot][archetype];
  const rInfo = RARITIES[rarity];
  const scale = ilvlMultiplier(clampedIlvl) * rInfo.mult;
  const stats = emptyStats();

  const baseMagnitude = slot === 'weapon' ? 13 : slot === 'armor' ? 11 : 8;
  for (const [key, weight] of Object.entries(template.weights)) {
    const jitter = 0.85 + rng() * 0.32;
    if (['atk', 'mag', 'def'].includes(key)) {
      stats[key] = Math.max(1, Math.round(baseMagnitude * weight * scale * jitter));
    } else if (key === 'hp') {
      stats.hp = Math.max(6, Math.round(26 * weight * scale * jitter));
    } else if (key === 'flux') {
      stats.flux = Math.max(4, Math.round(14 * weight * scale * jitter));
    } else {
      stats[key] = Math.min(45, Math.max(2, Math.round((3 + Math.min(22, clampedIlvl * 0.45)) * weight * (0.8 + rarity * 0.22) * jitter)));
    }
  }

  const affixPool = ['atk', 'mag', 'def', 'hp', 'flux', 'crit', 'haste', 'leech', 'cdr', 'speed', 'find'];
  for (let i = 0; i < rInfo.affixes; i++) {
    const pick = affixPool[Math.floor(rng() * affixPool.length)];
    const jitter = 0.8 + rng() * 0.45;
    if (['atk', 'mag', 'def'].includes(pick)) {
      stats[pick] = Math.min(MAX_STAT_BIG, stats[pick] + Math.max(1, Math.round(5.5 * scale * jitter)));
    } else if (pick === 'hp') {
      stats.hp = Math.min(MAX_STAT_BIG, stats.hp + Math.max(8, Math.round(18 * scale * jitter)));
    } else if (pick === 'flux') {
      stats.flux = Math.min(MAX_STAT_BIG, stats.flux + Math.max(4, Math.round(9 * scale * jitter)));
    } else {
      const cap = pick === 'leech' ? 18 : pick === 'cdr' ? 35 : pick === 'speed' ? 35 : 55;
      const add = Math.max(1, Math.round((2 + rarity * 1.15 + Math.min(10, clampedIlvl * 0.22)) * jitter));
      stats[pick] = Math.min(cap, stats[pick] + add);
    }
  }

  const prefix = Math.floor(rng() * PREFIXES.length);
  const suffix = Math.floor(rng() * SUFFIXES.length);
  const legendary = rarity >= 4 ? 1 + Math.floor(rng() * (LEGENDARY_POWERS.length - 1)) : 0;

  return {
    uid,
    slot,
    rarity,
    ilvl: clampedIlvl,
    archetype,
    prefix,
    suffix,
    legendary,
    upgrade: 0,
    stats,
  };
}

export function computeHeroStats(hero, classId) {
  const def = CLASS_DEFS[classId] || CLASS_DEFS.technomancer;
  const lv = hero.level - 1;
  const totals = {
    maxHp: def.base.hp + def.growth.hp * lv + hero.attrs.vit * 24,
    maxFlux: def.base.flux + def.growth.flux * lv + hero.attrs.syn * 5,
    atk: def.base.atk + def.growth.atk * lv + hero.attrs.syn * 3 + hero.attrs.ref * 2,
    mag: def.base.mag + def.growth.mag * lv + hero.attrs.syn * 4,
    def: def.base.def + def.growth.def * lv + hero.attrs.aeg * 5 + hero.attrs.vit * 2,
    crit: def.base.crit + hero.attrs.ref * 2,
    haste: def.base.haste + hero.attrs.ref * 2,
    leech: 0,
    cdr: Math.min(45, Math.floor(hero.attrs.syn * 0.6)),
    speed: def.base.speed,
    find: classId === 'hexslinger' ? 15 : 0,
    legendaries: new Set(),
  };

  for (const slot of SLOTS) {
    const item = hero.equipped[slot];
    if (!item) continue;
    const s = effectiveItemStats(item);
    totals.atk += s.atk;
    totals.mag += s.mag;
    totals.def += s.def;
    totals.maxHp += s.hp;
    totals.maxFlux += s.flux;
    totals.crit += s.crit;
    totals.haste += s.haste;
    totals.leech += s.leech;
    totals.cdr += s.cdr;
    totals.speed += s.speed;
    totals.find += s.find;
    if (item.legendary > 0) totals.legendaries.add(item.legendary);
  }

  if (hero.blessing === 1 && hero.blessingFloors > 0) {
    totals.haste += 18;
    totals.speed += 12;
    totals.cdr += 15;
  } else if (hero.blessing === 2 && hero.blessingFloors > 0) {
    totals.maxHp = Math.round(totals.maxHp * 1.25);
    totals.def = Math.round(totals.def * 1.3);
  } else if (hero.blessing === 3 && hero.blessingFloors > 0) {
    totals.find += 45;
  }

  const st = ensureHeroSkillTree(hero);
  totals.critMult = 1.68;
  totals.bonusEvade = 0;
  totals.evadeCdr = 0;

  if (classId === 'technomancer' && st.s2Key > 0) {
    totals.mag = Math.round(totals.mag * (1 + 0.14 * st.s2Key));
  } else if (classId === 'ronin') {
    if (st.s0Key > 0) totals.critMult = Number((1.68 + 0.2 * st.s0Key).toFixed(2));
    if (st.s1Key > 0) {
      totals.speed += 14 * st.s1Key;
      totals.evadeCdr = Number((0.14 * st.s1Key).toFixed(2));
      if (st.s1Key >= 2) totals.bonusEvade = 1;
    }
  } else if (classId === 'paladin') {
    if (st.s1Key > 0) totals.def = Math.round(totals.def * (1 + 0.16 * st.s1Key));
    if (st.s0Key > 0) totals.atk += Math.round(totals.def * (0.35 * st.s0Key));
  } else if (classId === 'hexslinger' && st.s1Key > 0) {
    totals.find += 18 * st.s1Key;
  } else if (classId === 'necrorigger' && st.s0Key > 0) {
    totals.mag = Math.round(totals.mag * (1 + 0.1 * st.s0Key));
    totals.def = Math.round(totals.def * (1 + 0.12 * st.s0Key));
  }

  if (totals.legendaries.has(12)) {
    totals.atk = Math.round(totals.atk * 1.22);
    totals.mag = Math.round(totals.mag * 1.22);
  }

  totals.crit = Math.min(75, totals.crit);
  totals.haste = Math.min(135, totals.haste);
  totals.leech = Math.min(35, totals.leech);
  totals.cdr = Math.min(55, totals.cdr);
  totals.speed = Math.min(175, totals.speed);
  return totals;
}
