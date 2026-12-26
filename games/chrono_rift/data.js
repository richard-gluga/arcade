// Chrono Rift — Exo-Frames, Sectors, Quantum Augments (rarity, sets, evolutions), Rift Heat, Anomalies,
// Branching Routes, Paints, Frame Unlocks, Mastery, Overclock Tiers, Daily Rift & Codex

import { MASTERY_THRESHOLDS, masteryLevel, paintsUnlocked } from './progress.js';

export { MASTERY_THRESHOLDS, masteryLevel, paintsUnlocked };

export const EXO_FRAMES = Object.freeze([
  {
    id: 'valkyrie',
    index: 0,
    name: 'Valkyrie-X',
    role: 'Tachyon Interceptor',
    color: '#38f8ff',
    accent: '#9cfbff',
    trail: '#00c8ff',
    baseHull: 100,
    baseShield: 55,
    baseFlux: 100,
    speed: 445,
    fireInterval: 0.145,
    shotSpeed: 980,
    skillCooldown: 4.2,
    weaponName: 'Twin Tachyon Rail-Lances',
    skillName: 'Phase Blink & Echo Decoy',
    summary: 'Blistering twin plasma rails. Blink in your movement direction and leave an explosive decoy.',
  },
  {
    id: 'aegis',
    index: 1,
    name: 'Aegis-9',
    role: 'Graviton Warden',
    color: '#ffc845',
    accent: '#fff1a8',
    trail: '#ff8c24',
    baseHull: 125,
    baseShield: 80,
    baseFlux: 105,
    speed: 395,
    fireInterval: 0.21,
    shotSpeed: 740,
    skillCooldown: 4.6,
    weaponName: 'Ricochet Photon Chakrams',
    skillName: 'Aegis Reflector Pulse',
    summary: 'Bouncing photon discs. Reflector Pulse parries enemy lasers back as hyper-velocity golden bolts.',
  },
  {
    id: 'spectre',
    index: 2,
    name: 'Spectre-Zero',
    role: 'Singularity Weaver',
    color: '#c86bff',
    accent: '#f2c4ff',
    trail: '#8a38ff',
    baseHull: 95,
    baseShield: 65,
    baseFlux: 125,
    speed: 425,
    fireInterval: 0.16,
    shotSpeed: 820,
    skillCooldown: 5.4,
    weaponName: 'Phase Tether & Void Bolts',
    skillName: 'Singularity Rift',
    summary: 'Homing bolts and a tether beam. Cast a black hole and clear nearby shots.',
  },
  {
    id: 'helios',
    index: 3,
    name: 'Helios-Prime',
    role: 'Orbital Sovereign',
    color: '#ff4d8d',
    accent: '#ffb5cf',
    trail: '#ff2e63',
    baseHull: 115,
    baseShield: 70,
    baseFlux: 110,
    speed: 410,
    fireInterval: 0.185,
    shotSpeed: 840,
    skillCooldown: 5.8,
    weaponName: 'Solar Cannon & Wing-Drones',
    skillName: 'Dyson Orbital Lance',
    summary: 'Piercing solar cannon and twin drones. Call down an orbital beam and clear nearby shots.',
  },
]);

export const FRAME_BY_ID = Object.freeze(Object.fromEntries(EXO_FRAMES.map(f => [f.id, f])));

// Hangar unlocks: defeat the named sector boss in any mode, or purchase outright with Quantum Shards.
export const FRAME_UNLOCKS = Object.freeze([
  { frame: 'valkyrie', price: 0, codexBit: null, requirement: 'Standard issue' },
  { frame: 'aegis', price: 350, codexBit: 1, requirement: 'Defeat SOL-ARCHON (Wave 4)' },
  { frame: 'spectre', price: 650, codexBit: 2, requirement: 'Defeat CRYO-HYDRA (Wave 8)' },
  { frame: 'helios', price: 950, codexBit: 3, requirement: 'Defeat PARADOX ENGINE (Wave 12)' },
]);

// Global paint palette. Paint p unlocks at frame mastery level 2p. Paint 0 = factory finish.
export const PAINTS = Object.freeze([
  { id: 0, name: 'Factory Finish', level: 0 },
  { id: 1, name: 'Solar Gold', level: 2, color: '#ffc845', accent: '#fff3b8', trail: '#ff9a1f' },
  { id: 2, name: 'Void Violet', level: 4, color: '#b56bff', accent: '#ecc9ff', trail: '#7a2cff' },
  { id: 3, name: 'Crimson Nova', level: 6, color: '#ff3d5a', accent: '#ffb3bf', trail: '#ff1f3d' },
  { id: 4, name: 'Prismatic White', level: 8, color: '#f4fbff', accent: '#ffffff', trail: '#8ff0ff' },
]);

export function frameColors(frameId, paint = 0) {
  const f = FRAME_BY_ID[frameId] || EXO_FRAMES[0];
  const p = PAINTS[paint] && paint > 0 ? PAINTS[paint] : null;
  return {
    color: p ? p.color : f.color,
    accent: p ? p.accent : f.accent,
    trail: p ? p.trail : f.trail,
  };
}

// Mastery XP earned at the end of a run with a frame (capped per run).
export function masteryXpForRun({ score = 0, wavesCleared = 0, bosses = 0, heat = 0, victory = false }) {
  const raw = Math.floor(score / 300) + wavesCleared * 22 + bosses * 110 + (victory ? 350 : 0);
  return Math.max(0, Math.min(6000, Math.round(raw * (1 + heat * 0.1))));
}

export const SECTORS = Object.freeze([
  {
    id: 1,
    name: 'Helios Dyson Ring',
    subtitle: 'Solar Collector Lattice · Orbit 0.14 AU',
    gridColor: 'rgba(56, 248, 255, 0.24)',
    glowColor: '#38f8ff',
    accentColor: '#ffb838',
    bgInner: '#07142b',
    bgOuter: '#030611',
    bossName: 'SOL-ARCHON',
    bossTitle: 'Solar Mirror Sentinel',
    bossColor: '#ffb838',
    bossHint: 'Break the orbiting Solar Mirrors — they reflect your shots and shield the core.',
  },
  {
    id: 2,
    name: 'Cryo-Lattice Relay',
    subtitle: 'Sub-Zero Quantum Supercomputer Core',
    gridColor: 'rgba(77, 242, 208, 0.25)',
    glowColor: '#4df2d0',
    accentColor: '#6b8dff',
    bgInner: '#061c28',
    bgOuter: '#020812',
    bossName: 'CRYO-HYDRA',
    bossTitle: 'Zero-Kelvin Phase Serpent',
    bossColor: '#4df2d0',
    bossHint: 'Shatter the tail segments to expose the core. Frost shards slow your thrusters.',
  },
  {
    id: 3,
    name: 'Chronos Collider',
    subtitle: 'Relativistic Particle Accelerator Ring',
    gridColor: 'rgba(201, 107, 255, 0.25)',
    glowColor: '#c96bff',
    accentColor: '#ff3d9a',
    bgInner: '#18092c',
    bgOuter: '#05020e',
    bossName: 'PARADOX ENGINE',
    bossTitle: 'Counter-Rotating Temporal Core',
    bossColor: '#ff3d9a',
    bossHint: 'Destroy its Echo Clones — while they live, the Engine rewinds its own damage.',
  },
  {
    id: 4,
    name: 'Obsidian Singularity',
    subtitle: 'Event-Horizon Accretion Megastructure',
    gridColor: 'rgba(255, 120, 64, 0.25)',
    glowColor: '#ff7840',
    accentColor: '#9b59ff',
    bgInner: '#210c14',
    bgOuter: '#050208',
    bossName: 'EVENTIDE LEVIATHAN',
    bossTitle: 'Gravitational Dreadnought',
    bossColor: '#ff7840',
    bossHint: 'Survive the gravity Collapse (Chrono halves the pull) — its core is EXPOSED for double damage.',
  },
  {
    id: 5,
    name: 'Omega Nexus',
    subtitle: 'Hyper-Dimensional Citadel Apex',
    gridColor: 'rgba(255, 230, 122, 0.27)',
    glowColor: '#ffe67a',
    accentColor: '#38f8ff',
    bgInner: '#1b1635',
    bgOuter: '#04030c',
    bossName: 'ARCHITECT PRIME',
    bossTitle: 'Transcendent Dyson Intelligence',
    bossColor: '#ffe67a',
    bossHint: 'It copies every Exo-Frame skill. Auto-fire avoids its golden reflector shell.',
  },
]);

export const RARITIES = Object.freeze({
  common: { id: 'common', label: 'COMMON', color: '#9fb7d6', rank: 0, price: 70 },
  rare: { id: 'rare', label: 'RARE', color: '#38c8ff', rank: 1, price: 120 },
  epic: { id: 'epic', label: 'EPIC', color: '#c86bff', rank: 2, price: 190 },
  legendary: { id: 'legendary', label: 'LEGENDARY', color: '#ffc845', rank: 3, price: 320 },
  evolved: { id: 'evolved', label: 'EVOLUTION', color: '#ff5cf0', rank: 4, price: 0 },
});

// Draft weights by tier: 0 standard, 1 elite reward, 2 anomaly reward.
export const DRAFT_WEIGHTS = Object.freeze([
  { common: 55, rare: 30, epic: 13, legendary: 2 },
  { common: 0, rare: 65, epic: 29, legendary: 6 },
  { common: 0, rare: 0, epic: 84, legendary: 16 },
]);

export const SET_BONUSES = Object.freeze({
  WEAPON: { tag: 'WEAPON', name: 'Armory Protocol', need: 3, color: '#38f8ff', desc: '+1 pierce on every projectile and +10% fire rate.' },
  CHRONO: { tag: 'CHRONO', name: 'Time Lord', need: 3, color: '#9c7bff', desc: 'Chrono-Dilation drains 35% less Flux and slows enemies even further.' },
  DEFENSE: { tag: 'DEFENSE', name: 'Bulwark', need: 3, color: '#5eff9c', desc: 'Shield regen ×1.6 and the first hit each wave is negated.' },
  OFFENSE: { tag: 'OFFENSE', name: 'Killing Edge', need: 3, color: '#ff4d8d', desc: '+10% crit chance and crits deal 250% damage.' },
  SKILL: { tag: 'SKILL', name: 'Overcharge', need: 3, color: '#ffc845', desc: '-20% Signature Skill cooldown; every kill refunds 0.25s.' },
});

export const AUGMENTS = Object.freeze([
  { id: 0, name: 'Arc-Chain Capacitor', tag: 'WEAPON', rarity: 'rare', color: '#38f8ff', desc: 'Hits arc lightning to up to 2 nearby hostiles for 55% damage.' },
  { id: 1, name: 'Prismatic Split-Lens', tag: 'WEAPON', rarity: 'rare', color: '#ff6beb', desc: 'Primary weapon fires an additional angled twin-fan bolt.' },
  { id: 2, name: 'Hard-Light Orbitals', tag: 'SKILL', rarity: 'epic', color: '#ffc845', desc: 'Summons 2 spinning neon glaives around your hull that slice foes & bullets.' },
  { id: 3, name: 'Singularity Warheads', tag: 'OFFENSE', rarity: 'epic', color: '#c86bff', desc: 'Critical hits implode into mini gravity wells that pull enemies together.' },
  { id: 4, name: 'Ricochet Lattice', tag: 'WEAPON', rarity: 'rare', color: '#4df2d0', desc: 'Projectiles bounce +1 additional time off arena barriers and targets.' },
  { id: 5, name: 'Chrono Supernova', tag: 'CHRONO', rarity: 'epic', color: '#38f8ff', desc: 'Releasing Chrono-Dilation unleashes a radial shockwave around your frame.' },
  { id: 6, name: 'Flux Vampirism', tag: 'DEFENSE', rarity: 'common', color: '#ff4d8d', desc: 'Kills restore +3 Aegis Shield; boss kills restore +35 Hull.' },
  { id: 7, name: 'Seeker Micro-Pods', tag: 'WEAPON', rarity: 'rare', color: '#ffb838', desc: 'Every 3rd burst launches twin homing plasma micro-missiles.' },
  { id: 8, name: 'Ion Wake Thrusters', tag: 'CHRONO', rarity: 'common', color: '#4df2d0', desc: '+14% flight speed; leaves burning plasma trails during Chrono-Dilation.' },
  { id: 9, name: 'Tachyon Overclock', tag: 'WEAPON', rarity: 'common', color: '#38f8ff', desc: '+18% fire rate and +15% projectile velocity.' },
  { id: 10, name: 'Aegis Auto-Parry', tag: 'DEFENSE', rarity: 'rare', color: '#ffc845', desc: 'Periodically emits a free mini-reflector ring that parries nearby shots.' },
  { id: 11, name: 'Hyper-Rail Core', tag: 'WEAPON', rarity: 'rare', color: '#ff5277', desc: '+22% weapon damage and projectiles pierce +1 hostile hull.' },
  { id: 12, name: 'Quantum Crit Matrix', tag: 'OFFENSE', rarity: 'rare', color: '#ffe67a', desc: '+18% critical strike chance for 200% hyper-plasma damage.' },
  { id: 13, name: 'Nanoweave Hull Plating', tag: 'DEFENSE', rarity: 'common', color: '#5eff9c', desc: '+35 Max Hull and immediately repairs +40 Hull integrity.' },
  { id: 14, name: 'Zero-Point Capacitor', tag: 'CHRONO', rarity: 'common', color: '#9c7bff', desc: '+30 Max Chrono Flux and +25% Flux regeneration speed.' },
  { id: 15, name: 'Quantum Magnetizer', tag: 'UTILITY', rarity: 'common', color: '#38f8ff', desc: '+65% Shard attraction radius and +20% Quantum Shard yield.' },
  { id: 16, name: 'Phase Echo Twin', tag: 'SKILL', rarity: 'epic', color: '#38f8ff', desc: 'Signature Skill triggers a holographic twin volley of homing plasma shards.' },
  { id: 17, name: 'Harmonic Shield Matrix', tag: 'DEFENSE', rarity: 'common', color: '#6bb5ff', desc: '+30 Max Shield and 30% faster shield recharge delay.' },
  { id: 18, name: 'Executioner Optics', tag: 'OFFENSE', rarity: 'epic', color: '#ff4d8d', desc: '+35% damage to Bosses and enemies below 40% integrity.' },
  { id: 19, name: 'EMP Aegis Discharge', tag: 'DEFENSE', rarity: 'epic', color: '#ffe67a', desc: 'When Shield breaks, triggers an automatic bullet-clearing EMP blast.' },
  { id: 20, name: 'Synchrotron Cooldown', tag: 'SKILL', rarity: 'epic', color: '#c86bff', desc: '-24% Signature Skill cooldown and +15% skill power.' },
  { id: 21, name: 'Graze Dynamo', tag: 'CHRONO', rarity: 'common', color: '#4df2d0', desc: 'Doubles Flux & score gained from bullet Flux-Grazes.' },
  { id: 22, name: 'Prism Resonance', tag: 'OFFENSE', rarity: 'epic', color: '#ff94ff', desc: 'Prism Pylons refract 7 rainbow beams instead of 5 at +30% power.' },
  { id: 23, name: 'Omega Reactor Core', tag: 'APEX', rarity: 'legendary', color: '#ffe67a', desc: '+15% all damage, +15 Max Shield, +15 Max Hull, and +10% move speed.' },
  // Evolutions — offered automatically once you own both ingredients.
  { id: 24, name: 'Storm Lattice', tag: 'EVOLVED', rarity: 'evolved', color: '#7cfbff', recipe: [0, 9], desc: 'Every hit chains lightning through 3 targets at 80% damage.' },
  { id: 25, name: 'Prism Storm', tag: 'EVOLVED', rarity: 'evolved', color: '#ff94ff', recipe: [1, 22], desc: 'Every 5th burst refracts into a 7-beam rainbow fan straight from your frame.' },
  { id: 26, name: 'Event Horizon', tag: 'EVOLVED', rarity: 'evolved', color: '#c86bff', recipe: [3, 12], desc: 'Crit implosions double in radius and power, pulling whole swarms together.' },
  { id: 27, name: 'Infinite Ricochet', tag: 'EVOLVED', rarity: 'evolved', color: '#4df2d0', recipe: [4, 7], desc: 'Every bounce turns a projectile homing and adds +25% damage.' },
  { id: 28, name: 'Chronoshift', tag: 'EVOLVED', rarity: 'evolved', color: '#38f8ff', recipe: [5, 14], desc: 'Releasing Chrono-Dilation freezes nearby enemies solid for 1.5s.' },
  { id: 29, name: 'Aegis Eternal', tag: 'EVOLVED', rarity: 'evolved', color: '#ffc845', recipe: [10, 19], desc: 'Auto-Parry fires every 2.5s at double radius with homing golden returns.' },
  { id: 30, name: 'Nanite Phoenix', tag: 'EVOLVED', rarity: 'evolved', color: '#5eff9c', recipe: [13, 6], desc: 'Once per wave, lethal damage instead restores 50% Hull and triggers an EMP.' },
  { id: 31, name: 'Twin Paradox', tag: 'EVOLVED', rarity: 'evolved', color: '#ffe67a', recipe: [16, 20], desc: 'Your Signature Skill echoes a second time 0.4s later.' },
]);

export const AUGMENT_BY_ID = AUGMENTS;
export const EVOLUTIONS = Object.freeze(AUGMENTS.filter(a => a.rarity === 'evolved'));

// Rift Heat — cumulative challenge modifiers unlocked by winning the Campaign (score ×(1 + 0.15·count)).
export const HEAT_MODS = Object.freeze([
  { id: 1, key: 'hardened', name: 'Hardened Hulls', desc: 'Enemies have +25% integrity.' },
  { id: 2, key: 'velocity', name: 'Velocity Shift', desc: 'Enemy projectiles fly 20% faster.' },
  { id: 3, key: 'elites', name: 'Elite Spawns', desc: '+20% of enemies spawn as Elites.' },
  { id: 4, key: 'salvage', name: 'Lean Salvage', desc: 'Quantum Shard drops reduced by 25%.' },
  { id: 5, key: 'swarm', name: 'Swarm Protocol', desc: '+30% enemies every wave.' },
  { id: 6, key: 'fractured', name: 'Fractured Aegis', desc: 'Shield regeneration −40%.' },
  { id: 7, key: 'overdrive', name: 'Boss Overdrive', desc: 'Bosses have +40% integrity and attack faster.' },
  { id: 8, key: 'drag', name: 'Temporal Drag', desc: 'Chrono Flux regenerates 30% slower.' },
  { id: 9, key: 'glass', name: 'Glass Frame', desc: 'Maximum Hull −30%.' },
  { id: 10, key: 'omega', name: 'Omega Rift', desc: 'Enemies fire 25% more often.' },
]);

export const ROUTE_NODES = Object.freeze([
  { id: 0, key: 'standard', icon: '⚔', name: 'Standard Breach', color: '#38f8ff', desc: 'A regular wave.', reward: 'Standard augment draft' },
  { id: 1, key: 'elite', icon: '☠', name: 'Elite Incursion', color: '#ff4d6d', desc: 'Nearly half the wave spawns as armored Elites.', reward: 'Rare+ draft · +40% shards' },
  { id: 2, key: 'bazaar', icon: '⬡', name: 'Quantum Bazaar', color: '#ffc845', desc: 'Dock at a black-market trader before a regular wave.', reward: 'Buy augments, repairs & tokens' },
  { id: 3, key: 'repair', icon: '✚', name: 'Repair Dock', color: '#5eff9c', desc: 'Restore 60% Hull and gain a reroll token now.', reward: 'No augment draft after this wave' },
  { id: 4, key: 'anomaly', icon: '◈', name: 'Rift Anomaly', color: '#c86bff', desc: 'An unpredictable spacetime event warps the next wave.', reward: 'Epic+ draft · +60% shards' },
]);

export const ANOMALIES = Object.freeze([
  { id: 0, key: 'gravity', name: 'Gravity Storm', color: '#9b59ff', desc: 'Roaming gravity wells drag ships and bullets.' },
  { id: 1, key: 'prism', name: 'Prism Surge', color: '#ff94ff', desc: 'Six Prism Pylons appear and refract 7 beams.' },
  { id: 2, key: 'bullets', name: 'Bullet Storm', color: '#ff4d6d', desc: 'Enemies fire twice as often — and drop twice the shards.' },
  { id: 3, key: 'golden', name: 'Golden Swarm', color: '#ffc845', desc: 'A swarm of fragile golden drones worth triple shards.' },
  { id: 4, key: 'temporal', name: 'Temporal Flux', color: '#38f8ff', desc: 'Flux surges ×3 and Chrono is cheap — but enemies move 25% faster.' },
  { id: 5, key: 'cores', name: 'Volatile Cores', color: '#7cfbff', desc: 'Four Tachyon Cores drift in and keep respawning.' },
]);

export const SHOP_PRICES = Object.freeze({ repair: 60, reroll: 25, banish: 30 });

export const OVERCLOCK_TIERS = Object.freeze([
  { tier: 0, min: 0, name: 'OVERCLOCK', color: '#ffc845' },
  { tier: 1, min: 5, name: 'OVERCLOCK', color: '#4df2d0' },
  { tier: 2, min: 10, name: 'HYPERDRIVE', color: '#ffc845' },
  { tier: 3, min: 25, name: 'SINGULARITY', color: '#ff4d8d' },
  { tier: 4, min: 50, name: 'TRANSCENDENT', color: '#f4fbff' },
]);

export function overclockTier(combo) {
  let t = 0;
  for (const o of OVERCLOCK_TIERS) if (combo >= o.min) t = o.tier;
  return t;
}

export const FOUNDRY_UPGRADES = Object.freeze([
  { key: 'reactor', index: 0, name: 'Reactor Output', icon: '⚡', unit: '+10% Weapon DMG / Lv', desc: 'Amplifies primary plasma & beam core output.' },
  { key: 'hull', index: 1, name: 'Nanoweave Hull', icon: '🛡', unit: '+20 Max Hull / Lv', desc: 'Reinforces Exo-Frame structural armor integrity.' },
  { key: 'shield', index: 2, name: 'Aegis Shielding', icon: '❖', unit: '+16 Max Shield / Lv', desc: 'Expands regenerating hexagonal energy barrier.' },
  { key: 'chrono', index: 3, name: 'Chrono Capacitor', icon: '⏳', unit: '+15% Flux & Regen / Lv', desc: 'Extends spacetime dilation duration and recovery.' },
  { key: 'thrusters', index: 4, name: 'Vector Thrusters', icon: '➤', unit: '+7% Speed & Cooldown / Lv', desc: 'Boosts maneuvering thrust and Signature Skill haste.' },
  { key: 'overclock', index: 5, name: 'Overclock Bus', icon: '✦', unit: '+12% Score & Grace / Lv', desc: 'Extends combo decay window and score multiplier.' },
  { key: 'prism', index: 6, name: 'Skill Amplifier', icon: '◈', unit: '+14% Skill Power / Lv', desc: 'Supercharges Blink, Parry, Singularity & Orbital skills.' },
  { key: 'salvage', index: 7, name: 'Shard Harvester', icon: '⬡', unit: '+15% Shards & Magnet / Lv', desc: 'Increases permanent Quantum Shard extraction.' },
]);

export const CODEX_ACHIEVEMENTS = Object.freeze([
  { bit: 0, name: 'First Breach', desc: 'Clear your first Quantum Rift wave.' },
  { bit: 1, name: 'Mirror Breaker', desc: 'Defeat SOL-ARCHON — unlocks Aegis-9.' },
  { bit: 2, name: 'Absolute Zero', desc: 'Defeat CRYO-HYDRA — unlocks Spectre-Zero.' },
  { bit: 3, name: 'Paradox Resolved', desc: 'Defeat PARADOX ENGINE — unlocks Helios-Prime.' },
  { bit: 4, name: 'Event Horizon', desc: 'Defeat EVENTIDE LEVIATHAN.' },
  { bit: 5, name: 'Omega Vanguard', desc: 'Conquer ARCHITECT PRIME & complete the Campaign.' },
  { bit: 6, name: 'Return to Sender', desc: 'Parry 5+ projectiles with Aegis Reflector Pulse.' },
  { bit: 7, name: 'Prismatic Maestro', desc: 'Refract 15 shots through Prism Pylons in one run.' },
  { bit: 8, name: 'Time Walker', desc: 'Flux-Graze 10 enemy projectiles during Chrono-Dilation.' },
  { bit: 9, name: 'Overclocked ×25', desc: 'Reach a 25× Overclock streak in a single run.' },
  { bit: 10, name: 'Endless Depth 12', desc: 'Reach Wave 12 or higher in Endless Breach.' },
  { bit: 11, name: 'Blitz Ace', desc: 'Score 50,000+ points in a 180s Blitz Trial.' },
  { bit: 12, name: 'Cyber Foundry', desc: 'Upgrade any Hangar Foundry system to Level 3.' },
  { bit: 13, name: 'Full Spectrum', desc: 'Clear a wave with all 4 Exo-Frame classes.' },
  { bit: 14, name: 'Augmented Apex', desc: 'Equip 6+ Quantum Augments in a single run.' },
  { bit: 15, name: 'Evolved Arsenal', desc: 'Form your first Augment Evolution.' },
  { bit: 16, name: 'Heat Seeker', desc: 'Win the Campaign at Rift Heat 5 or higher.' },
  { bit: 17, name: 'Flawless Reflexes', desc: 'Land 10 Perfect Timings in a single run.' },
  { bit: 18, name: 'Daily Devotee', desc: 'Reach a 7-day Daily Rift streak.' },
  { bit: 19, name: 'Full Synergy', desc: 'Have 3 set bonuses active at once.' },
]);

// Daily Rift — one shared configuration per local calendar day.
function hashInt(n) {
  let h = (n ^ 0x9e3779b9) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

export function todayIndex(now = Date.now()) {
  const offsetMs = new Date(now).getTimezoneOffset() * 60_000;
  return Math.max(0, Math.floor((now - offsetMs) / 86_400_000));
}

export function dailyConfig(day) {
  const h = hashInt(day);
  const frame = EXO_FRAMES[h % 4].id;
  const modA = 1 + ((h >>> 3) % 10);
  let modB = 1 + ((h >>> 9) % 10);
  if (modB === modA) modB = (modA % 10) + 1;
  const startAugment = (h >>> 15) % 23; // never the legendary core
  return {
    day,
    seed: h,
    frame,
    mods: [modA, modB].sort((a, b) => a - b),
    startAugment,
  };
}
