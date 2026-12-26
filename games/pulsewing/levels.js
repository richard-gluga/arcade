// Authored destinations: shared flight controls, distinct encounter and music scores.
export const LEVELS = Object.freeze([
  {
    id: 'reactor', number: '01', name: 'Neon Reactor', short: 'Reactor', tagline: 'Fly the frequency.',
    description: 'Thread live circuitry, choose a passage, and shut down the Warden.', mechanic: 'Moving shutters · mines · beam locks',
    accent: '#70ffed', danger: '#ff488d', highlight: '#e7ff89', background: '#070c17', glow: '#123043',
    phases: ['FIRST CONTACT', 'THE UNDERTOW', 'CRITICAL MASS', 'WARDEN / FINAL CONTACT'], seed: 47021,
    boss: { name: 'WARDEN', hp: 60, nodes: 8, frequency: .52, sway: [78, 78, 105], stages: ['SHIELD ARRAY', 'CROSS FIRE', 'MELTDOWN'], briefing: 'Break both satellites, dodge the beam locks, then destroy the exposed core.' },
    music: { title: 'Transmission 001', genre: 'DRIVING TECHNO', bpm: 136, roots: [55, 55, 65.406, 49], notes: [0, 7, 12, 15, 7, 19, 12, 7], kicks: [0, 4, 8, 12], snares: [4, 12], bass: [0, 3, 6, 8, 10, 14], lead: 'triangle', bassWave: 'sawtooth', echo: .225 },
  },
  {
    id: 'glacier', number: '02', name: 'Glacier Relay', short: 'Glacier', tagline: 'Shatter the silence.',
    description: 'An aurora-lit ice station. Break crystal barricades and weave through falling shards.', mechanic: 'Shatter walls · ice falls · frost storms',
    accent: '#9beaff', danger: '#bb9bff', highlight: '#eaffcb', background: '#071322', glow: '#14415b',
    phases: ['AURORA APPROACH', 'GLASS LABYRINTH', 'WHITEOUT', 'ARCHON / FINAL CONTACT'], seed: 62073,
    boss: { name: 'PRISM ARCHON', hp: 48, nodes: 7, frequency: .46, sway: [82, 88, 106], stages: ['CRYSTAL CROWN', 'SHARD STORM', 'ABSOLUTE ZERO'], briefing: 'Shatter its crystal crown. Leave the marked frost band before the shard storm hits.' },
    music: { title: 'Polar Current', genre: 'LIQUID DRUM & BASS', bpm: 164, roots: [73.416, 65.406, 58.27, 65.406], notes: [0, 3, 7, 10, 14, 10, 7, 3], kicks: [0, 6, 10], snares: [4, 12], bass: [0, 2, 6, 9, 10, 14], lead: 'sine', bassWave: 'triangle', echo: .274 },
  },
  {
    id: 'foundry', number: '03', name: 'Cinder Foundry', short: 'Foundry', tagline: 'Ride the fireline.',
    description: 'A molten orbital factory. Slip past piston presses and warning-marked furnace vents.', mechanic: 'Piston presses · furnace vents · ricochet slag',
    accent: '#ffb46f', danger: '#ff6454', highlight: '#ffe49b', background: '#180d16', glow: '#4f241f',
    phases: ['IGNITION SEQUENCE', 'THE PRESS WORKS', 'FURNACE OVERLOAD', 'TITAN / FINAL CONTACT'], seed: 81359,
    boss: { name: 'FURNACE TITAN', hp: 62, nodes: 7, frequency: .39, sway: [72, 80, 96], stages: ['IRON BASTIONS', 'VENT CYCLE', 'INFERNO'], briefing: 'Break its iron bastions. Watch the furnace edges: its eruptions alternate above and below.' },
    music: { title: 'Iron Pressure', genre: 'INDUSTRIAL TECHNO', bpm: 148, roots: [41.203, 41.203, 43.654, 36.708], notes: [0, 1, 7, 12, 7, 13, 12, 1], kicks: [0, 3, 6, 8, 11, 14], snares: [4, 12], bass: [0, 1, 5, 8, 9, 13, 15], lead: 'square', bassWave: 'sawtooth', echo: .152 },
  },
  {
    id: 'void', number: '04', name: 'Void Cathedral', short: 'Void', tagline: 'Bend the impossible.',
    description: 'A ruined sanctuary beyond orbit. Ride gravity wells and take optional vertical rifts.', mechanic: 'Gravity wells · phase gates · rift jumps',
    accent: '#cc9bff', danger: '#ff91d7', highlight: '#a3ffd6', background: '#10091d', glow: '#34205a',
    phases: ['EVENT HORIZON', 'THE FOLD', 'BROKEN ORBITS', 'SERAPH / FINAL CONTACT'], seed: 99173,
    boss: { name: 'NULL SERAPH', hp: 56, nodes: 7, frequency: .4, sway: [70, 80, 90], stages: ['HALO SEALS', 'RIFT WALK', 'SINGULARITY'], briefing: 'Break its halo seals. Follow its telegraphed rift shifts while gravity wells bend your flight.' },
    music: { title: 'Midnight Singularity', genre: 'COSMIC BASS', bpm: 122, roots: [55, 41.203, 49, 36.708], notes: [0, 7, 10, 14, 19, 14, 10, 7], kicks: [0, 8, 10], snares: [6, 14], bass: [0, 3, 8, 10, 13], lead: 'sine', bassWave: 'sine', echo: .369 },
  },
]);
export function getLevel(id = 'reactor') { const level = LEVELS.find(level => level.id === id); if (!level) throw new Error('Unknown flight destination.'); return level; }
