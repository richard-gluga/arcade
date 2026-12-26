export const SECTORS = [
  { name: 'The Shattered Belt', short: 'SHATTERED BELT', label: '01 / LUNAR FRONTIER', color: '#7eeaff', secondary: '#b494ed', bg: '#081425', planet: '#32647a', boss: 'THE IRON REVENANT', track: 'Debris / 112 BPM', bpm: 112, root: 38, description: 'Drift through the ruins of a broken moon. Break the rocks. Hunt the raiders. Wake the Revenant.', hazard: 'Fragment fields', encounters: ['FIRST CONTACT', 'RAIDER PATROL', 'DEBRIS STORM', 'IRON REVENANT'] },
  { name: 'The Solar Foundry', short: 'SOLAR FOUNDRY', label: '02 / CORONAL EXCLUSION', color: '#ffc577', secondary: '#ff695c', bg: '#1b0d16', planet: '#b64822', boss: 'THE HELIOS ENGINE', track: 'Solar flare / 124 BPM', bpm: 124, root: 41, description: 'Thread abandoned solar collectors. Read the warning rings before they erupt. Silence a living furnace.', hazard: 'Solar eruptions', encounters: ['HOT ARRIVAL', 'SMELTER SWARM', 'CORONAL MASS', 'HELIOS ENGINE'] },
  { name: 'The Violet Abyss', short: 'VIOLET ABYSS', label: '03 / EVENT HORIZON', color: '#c4a1ff', secondary: '#71fbd1', bg: '#100c25', planet: '#523881', boss: 'THE WORLD EATER', track: 'Event horizon / 132 BPM', bpm: 132, root: 36, description: 'Slingshot around a singularity, slip between void lances, and take on the thing that swallowed the stars.', hazard: 'Gravity well', encounters: ['INTO THE ABYSS', 'GHOST SIGNAL', 'LAST LIGHT', 'WORLD EATER'] },
];
export const POWERS = {
  prism: { name: 'PRISM CANNON', symbol: '⋔', color: '#a4faff', description: 'Triple plasma fire · 14s', duration: 14 },
  rapid: { name: 'OVERDRIVE', symbol: 'ϟ', color: '#ffce74', description: 'Twice the fire rate · 12s', duration: 12 },
  seekers: { name: 'SEEKER POD', symbol: '⌁', color: '#e9a5ff', description: 'Homing missiles · 16s', duration: 16 },
  shield: { name: 'AEGIS FIELD', symbol: '⬡', color: '#79ffd1', description: 'Absorbs three hits', duration: 0 },
  repair: { name: 'NANOREPAIR', symbol: '+', color: '#9ff5a3', description: 'Restore two hull points', duration: 0 },
  nova: { name: 'NOVA CELL', symbol: '✳', color: '#ff9b83', description: 'Recharge your screen-clearing blast', duration: 0 },
};
export const UPGRADES = [
  { id: 'damage', name: 'HOT PLASMA', tag: 'WEAPONS', symbol: '↗', description: '+30% cannon damage. Make every hit count.', max: 4 },
  { id: 'rate', name: 'DOUBLE TIME', tag: 'WEAPONS', symbol: 'ϟ', description: 'Fire 18% faster. More light, more destruction.', max: 4 },
  { id: 'hull', name: 'REINFORCED', tag: 'SURVIVAL', symbol: '⬡', description: '+1 maximum hull. Repairs two damage now.', max: 4 },
  { id: 'thrusters', name: 'AFTERBURNER', tag: 'MOBILITY', symbol: '»', description: '+15% speed. Dash recharges a second faster.', max: 3 },
  { id: 'magnet', name: 'SALVAGE FIELD', tag: 'UTILITY', symbol: '◎', description: 'Collect capsules from farther away. +10% points.', max: 3 },
  { id: 'wing', name: 'WING CANNONS', tag: 'WEAPONS', symbol: '⋔', description: 'Add two diagonal shots to every volley.', max: 2 },
  { id: 'reactor', name: 'NOVA REACTOR', tag: 'ABILITY', symbol: '✳', description: '+35% nova charge from kills. Recharge nova now.', max: 3 },
  { id: 'repair', name: 'FIELD REPAIR', tag: 'SURVIVAL', symbol: '+', description: 'Restore your hull completely and gain a shield.', max: 99 },
];
export const SHIPS = {
  wayfarer: { name: 'WAYFARER', hull: 5, speed: 1, color: '#89edff', role: 'GRAVITY SPECIALIST', description: '5 hull · Heavy plasma. Q: long-range gravity throws. Prism capsules fire five shots.', range: 300, interval: .23, damage: 1.1, capsule: 'prism' },
  wraith: { name: 'WRAITH', hull: 4, speed: 1.22, color: '#c3a3ff', role: 'ECHO INTERCEPTOR', description: '4 hull · Fast pulse cannon. Dash leaves a firing decoy. Overdrive lasts 18s.', range: 230, interval: .17, damage: .8, capsule: 'rapid' },
  bulwark: { name: 'BULWARK', hull: 6, speed: .88, color: '#ffd18b', role: 'DRONE CARRIER', description: '6 hull · Twin cannons and two escort drones. Aegis capsules absorb five hits.', range: 230, interval: .3, damage: .58, capsule: 'shield' },
};
export const ENCOUNTERS = {
  salvage: { name: 'SALVAGE SPRINT', tip: 'Collect all 3 signal beacons before they fade.', color: '#9bffd5' },
  crystal: { name: 'CRYSTAL BLOOM', tip: 'Shatter violet rocks to trigger chain reactions.', color: '#d2a2ff' },
  hunter: { name: 'BOUNTY HUNTER', tip: 'Destroy the marked ace before it jumps away.', color: '#ffab7e' },
  gates: { name: 'SLIPSTREAM GATES', tip: 'Fly into a gate to teleport and gain overdrive.', color: '#80edff' },
};
export function dailySeed(date = new Date()) {
  let value = 2166136261;
  for (const c of date.toISOString().slice(0, 10)) value = Math.imul(value ^ c.charCodeAt(0), 16777619);
  return value >>> 0 || 1;
}
