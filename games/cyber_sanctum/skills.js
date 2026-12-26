import { CLASSES, MAX_ATTR, emptySkillTree } from './progress.js';

export function ensureHeroSkillTree(hero) {
  if (!hero.skillTree) hero.skillTree = emptySkillTree(2);
  return hero.skillTree;
}

export function lanePointsSpent(st) {
  if (!st) return 0;
  let total = 0;
  for (const k of [0, 1, 2]) {
    total += (st[`s${k}Core`] || 0) + ((st[`s${k}Branch`] || 0) > 0 ? 1 : 0) + (st[`s${k}Key`] || 0);
  }
  return total;
}

export function totalSkillPointsSpent(st) {
  if (!st) return 0;
  return lanePointsSpent(st) + (st.ultCore || 0) + ((st.ultBranch || 0) > 0 ? 1 : 0);
}

// Bespoke vector SVG iconography for all Core Skills, Branching Morphs, Keystones & Awakening Ultimates
export function skillEmblemSVG(icon, col = '#3bf0ff', sec = '#ffd147') {
  const shapes = {
    supernova: `<circle cx="24" cy="24" r="9" fill="${col}" opacity="0.88"/><ellipse cx="24" cy="24" rx="19" ry="7" fill="none" stroke="${sec}" stroke-width="2" transform="rotate(-28 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="7" fill="none" stroke="#fff" stroke-width="1.3" transform="rotate(34 24 24)"/>`,
    cluster: `<circle cx="24" cy="24" r="6" fill="#fff"/><circle cx="13" cy="14" r="4.5" fill="${col}"/><circle cx="35" cy="14" r="4.5" fill="${col}"/><circle cx="12" cy="33" r="4.5" fill="${sec}"/><circle cx="36" cy="33" r="4.5" fill="${sec}"/><circle cx="24" cy="10" r="3.5" fill="${sec}"/><path d="M24 24L13 14M24 24L35 14M24 24L12 33M24 24L36 33" stroke="#fff" stroke-width="1.4" opacity="0.75"/>`,
    cryocomet: `<polygon points="39,9 24,29 19,24" fill="#fff"/><polygon points="39,9 19,24 29,11" fill="${col}"/><path d="M21 27L9 39M26 29L15 40M18 22L8 32" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/><circle cx="33" cy="15" r="7" fill="none" stroke="${sec}" stroke-width="1.4" stroke-dasharray="3 2"/>`,
    blink: `<path d="M9 32L23 16L21 25L39 13L25 32L27 23Z" fill="${col}" stroke="#fff" stroke-width="1.3"/><circle cx="13" cy="33" r="5" fill="none" stroke="${sec}" stroke-width="1.6" stroke-dasharray="2 2"/>`,
    decoy: `<circle cx="18" cy="15" r="5" fill="none" stroke="${col}" stroke-width="2"/><path d="M10 35C10 25 26 25 26 35Z" fill="${col}" opacity="0.45" stroke="${col}" stroke-width="1.6"/><circle cx="30" cy="15" r="5" fill="#fff"/><path d="M22 35C22 25 38 25 38 35Z" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="3 2"/>`,
    stormhalo: `<circle cx="24" cy="24" r="13" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="5 3"/><path d="M25 8L18 23H26L21 40L32 22H24Z" fill="#fff" stroke="${col}" stroke-width="1.2"/>`,
    rift: `<circle cx="24" cy="24" r="7" fill="#07030f" stroke="#fff" stroke-width="1.8"/><path d="M24 8A16 16 0 0 1 40 24M24 40A16 16 0 0 1 8 24" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="12" fill="none" stroke="${sec}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
    quasar: `<polygon points="24,5 28,20 43,24 28,28 24,43 20,28 5,24 20,20" fill="${col}" stroke="#fff" stroke-width="1.2"/><circle cx="24" cy="24" r="5" fill="#fff"/>`,
    binary: `<circle cx="15" cy="24" r="6" fill="#060410" stroke="${col}" stroke-width="2.2"/><circle cx="33" cy="24" r="6" fill="#060410" stroke="${sec}" stroke-width="2.2"/><path d="M21 24Q24 17 27 24Q24 31 21 24" fill="none" stroke="#fff" stroke-width="2"/>`,
    dash: `<path d="M8 37L39 10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M12 40L41 15" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`,
    xslash: `<path d="M9 10L39 38M39 10L9 38" stroke="${col}" stroke-width="4" stroke-linecap="round"/><path d="M11 12L37 36M37 12L11 36" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
    thunderstep: `<path d="M8 35L22 21L20 28L40 11" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="11" r="4" fill="#fff"/>`,
    whirlwind: `<path d="M24 9A15 15 0 1 1 10 29" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/><path d="M24 15A9 9 0 1 0 33 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    chakram: `<polygon points="24,6 28,19 42,24 28,29 24,42 20,29 6,24 20,19" fill="none" stroke="${col}" stroke-width="2.4"/><circle cx="24" cy="24" r="6" fill="none" stroke="#fff" stroke-width="2"/>`,
    overdrive: `<path d="M16 38L24 9L32 38L24 31Z" fill="${col}" stroke="#fff" stroke-width="1.4"/><path d="M10 28L24 16L38 28" fill="none" stroke="${sec}" stroke-width="2"/>`,
    oni: `<path d="M13 10L19 22L15 36L24 32L33 36L29 22L35 10L26 18H22Z" fill="${col}" stroke="#fff" stroke-width="1.4"/><circle cx="20" cy="24" r="2" fill="#fff"/><circle cx="28" cy="24" r="2" fill="#fff"/>`,
    slam: `<rect x="15" y="10" width="18" height="11" rx="2" fill="${col}" stroke="#fff" stroke-width="1.5"/><path d="M24 21V35M11 36H37" stroke="${sec}" stroke-width="3" stroke-linecap="round"/>`,
    fissure: `<path d="M24 8L20 20L27 27L21 40" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="24" cy="14" r="4" fill="${col}"/><circle cx="24" cy="26" r="5" fill="${col}" opacity="0.8"/><circle cx="22" cy="37" r="6" fill="${sec}" opacity="0.7"/>`,
    barrier: `<path d="M24 8L37 14V25C37 33 31 38 24 41C17 38 11 33 11 25V14Z" fill="${col}" fill-opacity="0.32" stroke="${col}" stroke-width="2.4"/><path d="M24 14V34M16 23H32" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    hammers: `<circle cx="24" cy="24" r="14" fill="none" stroke="${sec}" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="20" y="7" width="8" height="5" fill="${col}" stroke="#fff" stroke-width="1"/><rect x="8" y="29" width="8" height="5" fill="${col}" stroke="#fff" stroke-width="1"/><rect x="32" y="29" width="8" height="5" fill="${col}" stroke="#fff" stroke-width="1"/>`,
    smite: `<polygon points="20,6 28,6 32,38 16,38" fill="${col}" opacity="0.78"/><line x1="24" y1="6" x2="24" y2="40" stroke="#fff" stroke-width="2.8"/><ellipse cx="24" cy="38" rx="13" ry="3.5" fill="none" stroke="${sec}" stroke-width="2"/>`,
    trinity: `<line x1="24" y1="7" x2="24" y2="33" stroke="#fff" stroke-width="2.5"/><line x1="12" y1="14" x2="12" y2="38" stroke="${col}" stroke-width="2.4"/><line x1="36" y1="14" x2="36" y2="38" stroke="${col}" stroke-width="2.4"/><polygon points="24,12 12,35 36,35" fill="none" stroke="${sec}" stroke-width="1.5"/>`,
    fan: `<path d="M10 36L24 10M10 36L34 15M10 36L39 25M10 36L38 36" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/><circle cx="10" cy="36" r="4" fill="#fff"/>`,
    pirouette: `<circle cx="24" cy="24" r="5" fill="#fff"/><path d="M24 6V13M24 35V42M6 24H13M35 24H42M11 11L16 16M32 32L37 37M37 11L32 16M16 32L11 37" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`,
    seeker: `<path d="M9 36Q14 14 36 12" fill="none" stroke="${col}" stroke-width="2.6"/><path d="M12 39Q28 32 38 18" fill="none" stroke="${sec}" stroke-width="2.2"/><polygon points="39,10 32,11 36,17" fill="#fff"/>`,
    turret: `<rect x="16" y="15" width="14" height="10" rx="2" fill="${col}" stroke="#fff" stroke-width="1.5"/><line x1="30" y1="18" x2="41" y2="18" stroke="#fff" stroke-width="2.4"/><line x1="30" y1="22" x2="41" y2="22" stroke="${sec}" stroke-width="2.2"/><path d="M20 25L13 39M26 25L33 39M23 25V38" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`,
    rail: `<line x1="6" y1="38" x2="42" y2="10" stroke="${col}" stroke-width="5" opacity="0.55"/><line x1="6" y1="38" x2="42" y2="10" stroke="#fff" stroke-width="2.2"/><ellipse cx="26" cy="22" rx="4" ry="8" fill="none" stroke="${sec}" stroke-width="1.6" transform="rotate(-38 26 22)"/>`,
    trident: `<line x1="8" y1="38" x2="40" y2="10" stroke="#fff" stroke-width="2.2"/><line x1="8" y1="38" x2="31" y2="7" stroke="${col}" stroke-width="2.2"/><line x1="8" y1="38" x2="42" y2="23" stroke="${sec}" stroke-width="2.2"/>`,
    drones: `<circle cx="24" cy="18" r="6" fill="${col}" stroke="#fff" stroke-width="1.5"/><circle cx="13" cy="32" r="4.5" fill="none" stroke="${col}" stroke-width="2"/><circle cx="35" cy="32" r="4.5" fill="none" stroke="${sec}" stroke-width="2"/><path d="M24 24L13 32M24 24L35 32" stroke="#fff" stroke-width="1.3" stroke-dasharray="2 2"/>`,
    plague: `<circle cx="24" cy="20" r="8" fill="${col}" opacity="0.45" stroke="${col}" stroke-width="2"/><circle cx="16" cy="29" r="7" fill="${sec}" opacity="0.4" stroke="${sec}" stroke-width="1.8"/><circle cx="31" cy="29" r="7" fill="${col}" opacity="0.4" stroke="#fff" stroke-width="1.5"/>`,
    overload: `<polygon points="24,7 39,34 9,34" fill="none" stroke="${col}" stroke-width="2.2"/><circle cx="24" cy="24" r="5" fill="#fff"/><circle cx="24" cy="8" r="3" fill="${sec}"/><circle cx="38" cy="34" r="3" fill="${sec}"/><circle cx="10" cy="34" r="3" fill="${sec}"/>`,
    keystone: `<polygon points="24,6 39,24 24,42 9,24" fill="${col}" fill-opacity="0.28" stroke="${col}" stroke-width="2.4"/><polygon points="24,13 32,24 24,35 16,24" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="24" cy="24" r="3.2" fill="${sec}"/>`,
    ult_astro: `<circle cx="24" cy="24" r="16" fill="none" stroke="${sec}" stroke-width="1.8"/><polygon points="24,5 28,19 43,24 28,29 24,43 20,29 5,24 20,19" fill="${col}" stroke="#fff" stroke-width="1.4"/><circle cx="24" cy="24" r="4.5" fill="#fff"/>`,
    ult_omni: `<circle cx="24" cy="24" r="15" fill="none" stroke="${sec}" stroke-width="1.6" stroke-dasharray="4 2"/><path d="M8 16L40 32M40 16L8 32M24 6V42" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="#fff"/>`,
    ult_archon: `<path d="M24 10L16 26L6 16L12 34H36L42 16L32 26Z" fill="${col}" stroke="#fff" stroke-width="1.5"/><circle cx="24" cy="12" r="4" fill="#fff"/>`,
    ult_deadeye: `<circle cx="24" cy="24" r="14" fill="none" stroke="${col}" stroke-width="2.2"/><line x1="24" y1="5" x2="24" y2="15" stroke="#fff" stroke-width="2"/><line x1="24" y1="33" x2="24" y2="43" stroke="#fff" stroke-width="2"/><line x1="5" y1="24" x2="15" y2="24" stroke="#fff" stroke-width="2"/><line x1="33" y1="24" x2="43" y2="24" stroke="#fff" stroke-width="2"/><circle cx="24" cy="24" r="4" fill="${sec}"/>`,
    ult_colossus: `<path d="M14 14L24 7L34 14V28L24 40L14 28Z" fill="${col}" fill-opacity="0.38" stroke="${col}" stroke-width="2.4"/><circle cx="19" cy="20" r="2.6" fill="#fff"/><circle cx="29" cy="20" r="2.6" fill="#fff"/><path d="M18 30H30" stroke="${sec}" stroke-width="2.4"/>`,
  };
  const body = shapes[icon] || shapes.keystone;
  const gid = `sg-${icon}-${col.replace(/[^a-zA-Z0-9]/g, '')}`;
  return `<svg class="svg-skill-art" viewBox="0 0 48 48" aria-hidden="true">
    <defs><radialGradient id="${gid}" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="${col}" stop-opacity="0.38"/><stop offset="100%" stop-color="#07060d" stop-opacity="0.95"/></radialGradient></defs>
    <rect width="48" height="48" rx="6" fill="url(#${gid})"/>
    ${body}
  </svg>`;
}

export const SKILL_TREES = Object.freeze({
  technomancer: {
    doctrines: [
      {
        slot: 0,
        title: 'Solar Pyromancy',
        subtitle: 'Star-Core Artillery & Cryo-Lance',
        color: '#ff52c8',
        base: { name: 'Plasma Supernova', shortHud: 'NOVA', cost: 22, cd: 3.8, icon: 'supernova' },
        core: {
          id: 's0_core', field: 's0Core', kind: 'core', lane: 0, maxRank: 3,
          name: 'Supernova Overclock', icon: 'supernova', color: '#ff3ec9',
          vfxBadge: 'Expanded Star-Core Corona',
          desc: 'Increases Skill 1 damage by +16% and reduces cooldown by 6% per rank.',
        },
        morphA: {
          id: 's0_a', field: 's0Branch', branchVal: 1, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Cluster Star-Burst', shortHud: 'CLUSTER', icon: 'cluster', color: '#ff8533',
          vfxBadge: '3D 5-Orb Solar Cluster Mirv',
          desc: 'Transforms Plasma Supernova: fractures on impact into 5 radial solar bomblets that bounce and detonate in chained fiery shockwaves.',
        },
        morphB: {
          id: 's0_b', field: 's0Branch', branchVal: 2, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Cryo-Comet Lance', shortHud: 'COMET', icon: 'cryocomet', color: '#5ceeff',
          vfxBadge: '3D Piercing Glacial Crystal Spear',
          desc: 'Transforms Plasma Supernova: fires a hyper-velocity piercing Cryo-Comet that freezes all hit foes solid for 1.5s and shatters in an icy ring.',
        },
        keystone: {
          id: 's0_key', field: 's0Key', kind: 'keystone', lane: 0, maxRank: 2,
          name: 'Astral Twincast', icon: 'keystone', color: '#ff7be5',
          vfxBadge: '3-Shard Homing Star-Echo',
          desc: 'Casting any active skill has a 30% / 60% chance to unleash 3 bonus Astral Star-Shards at nearby threats.',
        },
      },
      {
        slot: 1,
        title: 'Quantum Chronomancy',
        subtitle: 'Holo-Decoys & Storm-Warp',
        color: '#22e6ff',
        base: { name: 'Phase Blink', shortHud: 'PHASE', cost: 16, cd: 4.4, icon: 'blink' },
        core: {
          id: 's1_core', field: 's1Core', kind: 'core', lane: 1, maxRank: 3,
          name: 'Phase Displacement', icon: 'blink', color: '#22e6ff',
          vfxBadge: 'Extended Warp Afterimage',
          desc: '+18% EMP Blink damage, +0.4m teleport distance, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's1_a', field: 's1Branch', branchVal: 1, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Mirror Decoy Singularity', shortHud: 'DECOY', icon: 'decoy', color: '#ff3ec9',
          vfxBadge: '3D Animated Hologram Clone Rig',
          desc: 'Blinking manifests a 3D Holographic Decoy at your origin for 3.2s that pulses arcane shockwaves before exploding in a neon pillar.',
        },
        morphB: {
          id: 's1_b', field: 's1Branch', branchVal: 2, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Volt-Storm Surge', shortHud: 'STORM', icon: 'stormhalo', color: '#38f8ff',
          vfxBadge: '3 Orbiting 3D Tesla Storm Spheres',
          desc: 'Blinking surrounds you with 3 orbiting 3D Volt-Storm Orbs for 5.5s that continuously zap nearby monsters with chain lightning.',
        },
        keystone: {
          id: 's1_key', field: 's1Key', kind: 'keystone', lane: 1, maxRank: 2,
          name: 'Chrono-Slip Flux', icon: 'keystone', color: '#22e6ff',
          vfxBadge: 'Temporal Haste Surge',
          desc: 'Phase Blink and Tactical Evade restore +12 / +24 Flux and grant +20% / +38% Haste for 3s.',
        },
      },
      {
        slot: 2,
        title: 'Void Graviton',
        subtitle: 'Quasar Implosions & Binary Rifts',
        color: '#b46bff',
        base: { name: 'Singularity Rift', shortHud: 'RIFT', cost: 34, cd: 8.5, icon: 'rift' },
        core: {
          id: 's2_core', field: 's2Core', kind: 'core', lane: 2, maxRank: 3,
          name: 'Graviton Compression', icon: 'rift', color: '#9b5cff',
          vfxBadge: 'Wider Accretion Event Horizon',
          desc: '+16% Singularity Rift damage, +10% pull radius, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's2_a', field: 's2Branch', branchVal: 1, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Quasar Collapse', shortHud: 'QUASAR', icon: 'quasar', color: '#e07bff',
          vfxBadge: 'Sky-Piercing Quasar Implosion Pillar',
          desc: 'Singularity pulls 45% harder and violently implodes when it expires, erupting in a massive 3D Quasar Pillar for 320% Spell Power.',
        },
        morphB: {
          id: 's2_b', field: 's2Branch', branchVal: 2, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Binary Pulsar Orbit', shortHud: 'PULSAR', icon: 'binary', color: '#38f8ff',
          vfxBadge: 'Twin Linked 3D Black-Hole Cores',
          desc: 'Tears open TWO twin 3D Singularities side-by-side bridged by crackling astral lightning, controlling entire vault rooms.',
        },
        keystone: {
          id: 's2_key', field: 's2Key', kind: 'keystone', lane: 2, maxRank: 2,
          name: 'Event Horizon Resonance', icon: 'keystone', color: '#b46bff',
          vfxBadge: 'Multi-Target Arc Resonance',
          desc: '+14% / +28% Spell Power, and passive chain-lightning triggers every 4th cast onto +1 / +2 extra foes.',
        },
      },
    ],
    ultimate: {
      title: 'Awakening · Astral Sovereignty',
      color: '#ffd147',
      core: {
        id: 'ult_core', field: 'ultCore', kind: 'ultCore', lane: 3, maxRank: 2,
        name: 'Astral Cataclysm', shortHud: 'CATACLYSM', cost: 32, cd: 17.5, icon: 'ult_astro', color: '#22e6ff',
        vfxBadge: '3D Astrolabe Gyroscope + 5 Starfall Pillars',
        desc: 'Unlocks Ultimate [4 / X]: Levitates inside a 3D Celestial Astrolabe for 6s while calling down 5 towering Starfall Pillars onto nearby enemies (Rank 2: +30% damage & -2.5s CD).',
      },
      ascA: {
        id: 'ult_a', field: 'ultBranch', branchVal: 1, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Prism Omega Beam', shortHud: 'OMEGA', icon: 'rail', color: '#ff3ec9',
        vfxBadge: '13m Twin-Helix 3D Orbital Prism Laser',
        desc: 'Ultimate Ascension: Fires a colossal 13m 3D Prismatic Orbital Beam piercing the entire room while raining Starfall craters along its path.',
      },
      ascB: {
        id: 'ult_b', field: 'ultBranch', branchVal: 2, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Chronosphere Sanctuary', shortHud: 'CHRONO', icon: 'ult_astro', color: '#5ceeff',
        vfxBadge: '5.4m 3D Geodesic Time-Stop Dome',
        desc: 'Ultimate Ascension: Expands a giant 3D Geodesic Chronosphere Dome that freezes enemies in time for 3s, restores 50% Flux, and boosts Crit by +35%.',
      },
    },
  },

  ronin: {
    doctrines: [
      {
        slot: 0,
        title: 'Blood-Lotus Iaido',
        subtitle: 'Cross-Slashes & Plasma Wake',
        color: '#ff2e7e',
        base: { name: 'Iaido Flash-Dash', shortHud: 'IAIDO', cost: 18, cd: 3.6, icon: 'dash' },
        core: {
          id: 's0_core', field: 's0Core', kind: 'core', lane: 0, maxRank: 3,
          name: 'Monowire Draw', icon: 'dash', color: '#ff2e7e',
          vfxBadge: 'Razor Mirage Afterimages',
          desc: '+16% Iaido Flash-Dash critical damage and -6% cooldown per rank.',
        },
        morphA: {
          id: 's0_a', field: 's0Branch', branchVal: 1, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Cross-Cut Blood Lotus', shortHud: 'X-LOTUS', icon: 'xslash', color: '#ff3864',
          vfxBadge: '3D Twin X-Slash + Kill Reset',
          desc: 'Carves a blazing 3D X-Shaped Crimson Cross-Slash at your destination and refunds 65% cooldown if any hit enemy dies or is a Boss.',
        },
        morphB: {
          id: 's0_b', field: 's0Branch', branchVal: 2, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Thunder-Step Severance', shortHud: 'THUNDER', icon: 'thunderstep', color: '#3bf0ff',
          vfxBadge: 'Delayed 3D Lightning Wake Pillars',
          desc: 'Etches an electrified severance line behind your dash that erupts in 3 chained 3D Lightning Shock-Pillars, stunning all foes in your wake.',
        },
        keystone: {
          id: 's0_key', field: 's0Key', kind: 'keystone', lane: 0, maxRank: 2,
          name: 'Razor Executioner', icon: 'keystone', color: '#ff2e7e',
          vfxBadge: 'CrimsonLotus Death-Burst',
          desc: '+20% / +40% Critical Strike Damage bonus, and bleeding enemies explode in a crimson razor-nova when slain.',
        },
      },
      {
        slot: 1,
        title: 'Cyclone Cyber-Steel',
        subtitle: 'Vortex Spin & Orbiting Chakrams',
        color: '#00f5d4',
        base: { name: 'Blade Tempest', shortHud: 'BLADE', cost: 24, cd: 5.6, icon: 'whirlwind' },
        core: {
          id: 's1_core', field: 's1Core', kind: 'core', lane: 1, maxRank: 3,
          name: 'Tempest Gyro-Core', icon: 'whirlwind', color: '#3bf0ff',
          vfxBadge: 'Accelerated Steel Cyclone',
          desc: '+16% Blade Tempest damage, +0.3s spin duration, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's1_a', field: 's1Branch', branchVal: 1, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Vacuum Razor Cyclone', shortHud: 'VORTEX', icon: 'rift', color: '#c95bff',
          vfxBadge: '3D Gravity-Pull Violet Razor Funnel',
          desc: 'Blade Tempest generates a vacuum vortex that drags nearby enemies directly into your spinning monowire arcs while granting 30% Ward.',
        },
        morphB: {
          id: 's1_b', field: 's1Branch', branchVal: 2, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Shuriken Saw-Ring', shortHud: 'CHAKRAM', icon: 'chakram', color: '#00f5d4',
          vfxBadge: '4 Orbiting 3D Neon Chakram Stars',
          desc: 'Deploys 4 spinning 3D Holographic Chakram Saw-Blades orbiting around you for 6s that shred enemies continuously while you attack freely!',
        },
        keystone: {
          id: 's1_key', field: 's1Key', kind: 'keystone', lane: 1, maxRank: 2,
          name: 'Wind-Walker Reflex', icon: 'keystone', color: '#00f5d4',
          vfxBadge: '+1 Evade Charge & Kunai Counter',
          desc: '+14% / +28% Move Speed & Evade recharge; Rank 2 grants +1 Max Evade Charge (3 total) and Evading fires 2 piercing neon kunai.',
        },
      },
      {
        slot: 2,
        title: 'Phantom Oni Protocol',
        subtitle: 'Crimson Oni & Holo-Clones',
        color: '#ff7b29',
        base: { name: 'Dragon Overdrive', shortHud: 'DRAGON', cost: 30, cd: 9.5, icon: 'overdrive' },
        core: {
          id: 's2_core', field: 's2Core', kind: 'core', lane: 2, maxRank: 3,
          name: 'Twin-Dragon Reactor', icon: 'overdrive', color: '#ff2e7e',
          vfxBadge: 'Amplified Blade-Wave Arcs',
          desc: '+1.0s Dragon Overdrive duration, +8% Haste, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's2_a', field: 's2Branch', branchVal: 1, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Crimson Oni Avatar', shortHud: 'ONI FURY', icon: 'oni', color: '#ff4733',
          vfxBadge: 'Triple-Fan Fiery Slash Waves',
          desc: 'Awakens a blazing Oni frenzy: every primary katana swing launches a 3-wave fan of scorching crimson crescent blades with +25% Life-Leech.',
        },
        morphB: {
          id: 's2_b', field: 's2Branch', branchVal: 2, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Mirage Clone Protocol', shortHud: 'MIRAGE', icon: 'decoy', color: '#3bf0ff',
          vfxBadge: '2 Flanking 3D Holo-Ronin Clones',
          desc: 'Summons 2 autonomous 3D Holographic Ronin Clones for 7s that flank nearby monsters and fire synchronized cyan slash-waves.',
        },
        keystone: {
          id: 's2_key', field: 's2Key', kind: 'keystone', lane: 2, maxRank: 2,
          name: 'Relentless Finisher', icon: 'keystone', color: '#ff7b29',
          vfxBadge: '360° Finisher Shock-Ring',
          desc: 'Every 3rd-hit Combo Finisher restores +6 / +12 Flux and unleashes an extra piercing blade-wave.',
        },
      },
    ],
    ultimate: {
      title: 'Awakening · Sovereign Blademaster',
      color: '#ffd147',
      core: {
        id: 'ult_core', field: 'ultCore', kind: 'ultCore', lane: 3, maxRank: 2,
        name: 'Seven-Star Omnislash', shortHud: 'OMNISLASH', cost: 28, cd: 16.5, icon: 'ult_omni', color: '#ff2e7e',
        vfxBadge: '3D Oni Spirit Horns + 7-Strike Blink Barrage',
        desc: 'Unlocks Ultimate [4 / X]: Ignites Oni Spirit Horns, goes invulnerable, and blinks through up to 7 foes with crisscrossing 3D neon katana arcs (Rank 2: +32% damage & -2.5s CD).',
      },
      ascA: {
        id: 'ult_a', field: 'ultBranch', branchVal: 1, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Judgement Cut: Severed Space', shortHud: 'SEVER', icon: 'xslash', color: '#c95bff',
        vfxBadge: '3D Spatial Cage of Razor Crescents',
        desc: 'Ultimate Ascension: Encloses the area in a 3D spatial dome of razor slashes that simultaneously sever and stun all nearby enemies.',
      },
      ascB: {
        id: 'ult_b', field: 'ultBranch', branchVal: 2, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Twin Cyber-Dragon Surge', shortHud: 'DRAGONS', icon: 'overdrive', color: '#00f5d4',
        vfxBadge: 'Dual Colossal Spiralling Dragon Waves',
        desc: 'Ultimate Ascension: Unleashes two massive piercing 3D Cyber-Dragon Blade Waves across the vault while granting 6s of Dragon Overdrive.',
      },
    },
  },

  paladin: {
    doctrines: [
      {
        slot: 0,
        title: 'Solar Tectonics',
        subtitle: 'Magma Fissures & Magnetic Pull',
        color: '#ffbe3b',
        base: { name: 'Judgement Slam', shortHud: 'SLAM', cost: 20, cd: 4.3, icon: 'slam' },
        core: {
          id: 's0_core', field: 's0Core', kind: 'core', lane: 0, maxRank: 3,
          name: 'Seismic Impact', icon: 'slam', color: '#ffbe3b',
          vfxBadge: 'Expanded Solar Crater',
          desc: '+16% Judgement Slam damage, +0.25s stun duration, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's0_a', field: 's0Branch', branchVal: 1, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Tectonic Magma Fissure', shortHud: 'FISSURE', icon: 'fissure', color: '#ff7b29',
          vfxBadge: '3 Cascading 3D Solar Eruption Pillars',
          desc: 'Slamming projects a line of 3 erupting 3D Solar Magma Pillars forward, scorching corridors and igniting every enemy hit.',
        },
        morphB: {
          id: 's0_b', field: 's0Branch', branchVal: 2, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Graviton Anchor Pull', shortHud: 'ANCHOR', icon: 'rift', color: '#4ef2ff',
          vfxBadge: '3D Magnetic Tether Pull + Ward Surge',
          desc: 'Yanks enemies within 4.8m inward with 3D magnetic lightning tethers before crushing them, granting +8% Max HP Ward per foe hit.',
        },
        keystone: {
          id: 's0_key', field: 's0Key', kind: 'keystone', lane: 0, maxRank: 2,
          name: "Crusader's Momentum", icon: 'keystone', color: '#ffbe3b',
          vfxBadge: 'Armor-Scaled Hammer Shockwaves',
          desc: 'Adds 35% / 70% of your Defense directly to Attack Power, and 3rd-hit hammer finishers restore +8% Max HP Ward.',
        },
      },
      {
        slot: 1,
        title: 'Immutable Bastion',
        subtitle: 'Ward Detonation & Orbiting Hammers',
        color: '#4ef2ff',
        base: { name: 'Sanctum Barrier', shortHud: 'BARRIER', cost: 22, cd: 6.8, icon: 'barrier' },
        core: {
          id: 's1_core', field: 's1Core', kind: 'core', lane: 1, maxRank: 3,
          name: 'Hardlight Reactor', icon: 'barrier', color: '#4ef2ff',
          vfxBadge: 'Reinforced Geodesic Aegis',
          desc: '+10% Max HP Ward capacity, +18% radiant burn damage, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's1_a', field: 's1Branch', branchVal: 1, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Supernova Retribution', shortHud: 'NOVA WARD', icon: 'quasar', color: '#ffd166',
          vfxBadge: 'Golden Ward-Shatter Pillar Blast',
          desc: 'Refreshing Sanctum Barrier discharges a blinding 4.4m golden shock-pillar dealing massive bonus damage scaled by your Max HP & Defense.',
        },
        morphB: {
          id: 's1_b', field: 's1Branch', branchVal: 2, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Blessed Reactor Hammers', shortHud: 'HAMMERS', icon: 'hammers', color: '#66f7ff',
          vfxBadge: '3 Orbiting 3D Golden Warhammers',
          desc: 'Conjures 3 sculpted 3D Golden Reactor Warhammers spinning in orbit around you for 6.5s, pummeling every monster in melee range!',
        },
        keystone: {
          id: 's1_key', field: 's1Key', kind: 'keystone', lane: 1, maxRank: 2,
          name: 'Iron Sanctum', icon: 'keystone', color: '#4ef2ff',
          vfxBadge: 'Templar Ward Fortification',
          desc: '+16% / +32% Defense and +10% / +20% Crit Chance while protected by Aegis Ward.',
        },
      },
      {
        slot: 2,
        title: 'Seraphic Verdict',
        subtitle: 'Tracking Heaven-Beams & Trinity Array',
        color: '#ffd166',
        base: { name: 'Orbital Sun-Smite', shortHud: 'SMITE', cost: 32, cd: 9.2, icon: 'smite' },
        core: {
          id: 's2_core', field: 's2Core', kind: 'core', lane: 2, maxRank: 3,
          name: 'Solar Convergence', icon: 'smite', color: '#ffd166',
          vfxBadge: 'Intensified Satellite Pillar',
          desc: '+16% Orbital Sun-Smite damage, +1.0s consecrated healing zone, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's2_a', field: 's2Branch', branchVal: 1, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Walking Heaven-Beam', shortHud: 'SEEKER RAY', icon: 'smite', color: '#ffe885',
          vfxBadge: 'Autonomous Boss-Tracking Solar Pillar',
          desc: 'The consecrated Sun-Smite zone actively glides across the floor chasing the nearest living threat for 6s, burning foes and healing you!',
        },
        morphB: {
          id: 's2_b', field: 's2Branch', branchVal: 2, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Trinity Cathedral Array', shortHud: 'TRINITY', icon: 'trinity', color: '#ff9e3b',
          vfxBadge: '3 Linked Orbital Pillars + Arc Triangle',
          desc: 'Calls down 3 simultaneous 3D Orbital Sun-Smite Pillars in a sacred triangle connected by golden lightning arcs.',
        },
        keystone: {
          id: 's2_key', field: 's2Key', kind: 'keystone', lane: 2, maxRank: 2,
          name: 'Solar Zealot', icon: 'keystone', color: '#ffd166',
          vfxBadge: 'Consecrated Overclock Aura',
          desc: 'Standing inside Consecrated ground grants +24% / +48% Attack Haste and +8 / +16 Flux per second.',
        },
      },
    ],
    ultimate: {
      title: 'Awakening · Solar Seraph Archon',
      color: '#ffd147',
      core: {
        id: 'ult_core', field: 'ultCore', kind: 'ultCore', lane: 3, maxRank: 2,
        name: 'Seraphic Archon Ascension', shortHud: 'ARCHON', cost: 30, cd: 18.5, icon: 'ult_archon', color: '#ffbe3b',
        vfxBadge: '4 Blazing 3D Hardlight Seraph Wings',
        desc: 'Unlocks Ultimate [4 / X]: Unfurls 4 glowing 3D Hardlight Seraph Wings for 8s, granting 65% Max HP Ward and calling down automatic Sun-Smites every 1.3s (Rank 2: +30% power & -2.5s CD).',
      },
      ascA: {
        id: 'ult_a', field: 'ultBranch', branchVal: 1, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Hammer of Dawn Cataclysm', shortHud: 'DAWN', icon: 'smite', color: '#ff8533',
        vfxBadge: 'Colossal 5m Sovereign Solar Impact',
        desc: 'Ultimate Ascension: Opens Archon form by dropping a colossal 5m Sovereign Solar Pillar that stuns the room for 2.5s and scorches all foes.',
      },
      ascB: {
        id: 'ult_b', field: 'ultBranch', branchVal: 2, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Immortal Aegis Sanctuary', shortHud: 'IMMORTAL', icon: 'barrier', color: '#66f7ff',
        vfxBadge: 'Invulnerability + Healing Halo Pulses',
        desc: 'Ultimate Ascension: Grants 2.6s complete Invulnerability, restores 40% HP immediately, and fills 100% Max HP Ward.',
      },
    },
  },

  hexslinger: {
    doctrines: [
      {
        slot: 0,
        title: 'Ricochet Trickshot',
        subtitle: '360° Blossom & Homing Seekers',
        color: '#b86bff',
        base: { name: 'Fan the Runes', shortHud: 'FAN', cost: 20, cd: 3.7, icon: 'fan' },
        core: {
          id: 's0_core', field: 's0Core', kind: 'core', lane: 0, maxRank: 3,
          name: 'Hex-Chambered Cylinder', icon: 'fan', color: '#b86bff',
          vfxBadge: 'High-Velocity Rune Tracers',
          desc: '+16% Fan the Runes damage and -6% cooldown per rank.',
        },
        morphA: {
          id: 's0_a', field: 's0Branch', branchVal: 1, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Bullet-Time Pirouette', shortHud: 'BLOSSOM', icon: 'pirouette', color: '#ff5cd6',
          vfxBadge: '12-Round 360° Neon Spiral Volley',
          desc: 'Spins in a 0.35s untargetable pirouette firing 12 piercing hex-rounds in a 360° blossom while surging Move Speed!',
        },
        morphB: {
          id: 's0_b', field: 's0Branch', branchVal: 2, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Eldritch Seeker Volley', shortHud: 'SEEKERS', icon: 'seeker', color: '#2dffb5',
          vfxBadge: '6 Curved 3D Homing Occult Bolts',
          desc: 'Fires 6 curved 3D Homing Occult Bolts that steer mid-flight into nearby enemies and stack +2 Hex Marks each.',
        },
        keystone: {
          id: 's0_key', field: 's0Key', kind: 'keystone', lane: 0, maxRank: 2,
          name: 'Cursed Ricochet', icon: 'keystone', color: '#b86bff',
          vfxBadge: 'Multi-Chain Emerald Ricochets',
          desc: '+25% / +50% Revolver ricochet chance, bouncing to +1 / +2 extra targets for amplified damage.',
        },
      },
      {
        slot: 1,
        title: 'Clockwork Saboteur',
        subtitle: 'Auto-Turrets & Gravity Bombs',
        color: '#2dffb5',
        base: { name: 'Vault & Cryo-Mines', shortHud: 'VAULT', cost: 18, cd: 4.6, icon: 'blink' },
        core: {
          id: 's1_core', field: 's1Core', kind: 'core', lane: 1, maxRank: 3,
          name: 'Saboteur Munitions', icon: 'blink', color: '#2dffb5',
          vfxBadge: 'Reinforced Cryo-Hex Traps',
          desc: '+18% trap/turret damage, +1 extra Cryo-Mine at Rank 2+, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's1_a', field: 's1Branch', branchVal: 1, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Clockwork Hex-Turret', shortHud: 'TURRET', icon: 'turret', color: '#3bf0ff',
          vfxBadge: '3D Twin-Barrel Autonomous Turret Rig',
          desc: 'Vaulting deploys a sculpted 3D Clockwork Hex-Turret for 10s that tracks enemies and rapidly fires hex-tipped tracer rounds!',
        },
        morphB: {
          id: 's1_b', field: 's1Branch', branchVal: 2, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Vortex Cluster Satchel', shortHud: 'SATCHEL', icon: 'cluster', color: '#ff8833',
          vfxBadge: 'Magnetic Implosion Bomb Cluster',
          desc: 'Vaulting hurls a magnetic Void-Satchel that pulls nearby foes together before erupting in 4 chained plasma explosions.',
        },
        keystone: {
          id: 's1_key', field: 's1Key', kind: 'keystone', lane: 1, maxRank: 2,
          name: "Acrobat's Gambit", icon: 'keystone', color: '#2dffb5',
          vfxBadge: 'Deadeye Reload Crit Glow',
          desc: '+18% / +36% Loot Find, and Vaulting or Evading chambers Guaranteed Critical Strikes for 1.5s / 2.6s.',
        },
      },
      {
        slot: 2,
        title: 'Eldritch Rail-Sniper',
        subtitle: 'Trident Prism Beams & Fault Lines',
        color: '#ff9b38',
        base: { name: 'Ghost-Rail Execution', shortHud: 'RAILGUN', cost: 32, cd: 8.6, icon: 'rail' },
        core: {
          id: 's2_core', field: 's2Core', kind: 'core', lane: 2, maxRank: 3,
          name: 'Overcharged Rail-Coils', icon: 'rail', color: '#2dffb5',
          vfxBadge: 'Multi-Ring Shockwave Rail',
          desc: '+18% Ghost-Rail Execution damage and -6% cooldown per rank.',
        },
        morphA: {
          id: 's2_a', field: 's2Branch', branchVal: 1, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Prism Trident Rail', shortHud: 'TRIDENT', icon: 'trident', color: '#c875ff',
          vfxBadge: '3 Simultaneous Diverging 3D Railbeams',
          desc: 'Splits Ghost-Rail Execution into 3 simultaneous 3D Spectral Railbeams (-14°, 0°, +14°), vaporizing entire packs at once!',
        },
        morphB: {
          id: 's2_b', field: 's2Branch', branchVal: 2, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Void-Fault Piercer', shortHud: 'FAULT RAIL', icon: 'fissure', color: '#00ffaa',
          vfxBadge: '3 Lingering Electrified Rift Zones',
          desc: 'Ghost-Rail tears open 3 lingering 3D Void-Fault zones along its beam path for 4s that shock and slow all enemies crossing it.',
        },
        keystone: {
          id: 's2_key', field: 's2Key', kind: 'keystone', lane: 2, maxRank: 2,
          name: "Reaper's Bounty", icon: 'keystone', color: '#ff9b38',
          vfxBadge: 'Hex-Kill Cooldown Reset',
          desc: 'Hex Marks deal +4% / +8% extra amp per stack, and slaying a Hexed foe shaves 1.0s / 2.0s off Ghost-Rail Execution.',
        },
      },
    ],
    ultimate: {
      title: 'Awakening · High-Noon Deadeye',
      color: '#ffd147',
      core: {
        id: 'ult_core', field: 'ultCore', kind: 'ultCore', lane: 3, maxRank: 2,
        name: 'Deadeye Reckoning', shortHud: 'HIGH NOON', cost: 28, cd: 16.5, icon: 'ult_deadeye', color: '#b86bff',
        vfxBadge: '3D Deadeye Clock-Sigil + 6 Lock-On Railbeams',
        desc: 'Unlocks Ultimate [4 / X]: Projects a 3D Occult Deadeye Wheel, marks up to 6 visible threats with max Hex, and fires locked-on Spectral Railbeams at ALL of them simultaneously! (Rank 2: +30% dmg & -2.5s CD).',
      },
      ascA: {
        id: 'ult_a', field: 'ultBranch', branchVal: 1, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Gatling Hex-Overclock', shortHud: 'GATLING', icon: 'fan', color: '#2dffb5',
        vfxBadge: '5s Dual-Barrel Hyper-Trigger Barrage',
        desc: 'Ultimate Ascension: Follows Deadeye Reckoning with 5s of Hyper-Trigger Overclock (+85% Attack Speed & twin piercing emerald-violet rounds).',
      },
      ascB: {
        id: 'ult_b', field: 'ultBranch', branchVal: 2, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Astral Coin-Shot Ricochet', shortHud: 'COIN-SHOT', icon: 'quasar', color: '#ffd147',
        vfxBadge: 'Chained Golden Rail-Lightning Web + Bonus Creds',
        desc: 'Ultimate Ascension: Chains golden rail-lightning between every hit target for +45% Crit bonus and showers bonus Creds on kills!',
      },
    },
  },

  necrorigger: {
    doctrines: [
      {
        slot: 0,
        title: 'Overlord Swarm',
        subtitle: 'Scythe-Drones & Arc-Conduits',
        color: '#3dff9e',
        base: { name: 'Assemble Wraith-Drones', shortHud: 'DRONES', cost: 22, cd: 4.8, icon: 'drones' },
        core: {
          id: 's0_core', field: 's0Core', kind: 'core', lane: 0, maxRank: 3,
          name: 'Chassis Overclock', icon: 'drones', color: '#3dff9e',
          vfxBadge: '+1 Max Drone & Faster Volleys',
          desc: '+16% Wraith-Drone damage per rank, and +1 Max Wraith-Drone capacity at Rank 2+!',
        },
        morphA: {
          id: 's0_a', field: 's0Branch', branchVal: 1, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Reaper Scythe-Drones', shortHud: 'SCYTHES', icon: 'chakram', color: '#ff4d8d',
          vfxBadge: '3D Spinning Crimson Saw-Halos on Drones',
          desc: 'Outfits all Wraith-Drones with spinning 3D Crimson Plasma Scythe-Rings that shred enemies on contact while firing necrotic bolts.',
        },
        morphB: {
          id: 's0_b', field: 's0Branch', branchVal: 2, kind: 'morph', lane: 0, maxRank: 1,
          name: 'Arc-Prism Conduit Drones', shortHud: 'PRISMS', icon: 'stormhalo', color: '#3bf0ff',
          vfxBadge: 'Instant 3D Chain-Arc Beams from Drones',
          desc: 'Converts Wraith-Drones into Arc-Prisms that zap enemies instantly with 3D chain-lightning arcs jumping to secondary foes.',
        },
        keystone: {
          id: 's0_key', field: 's0Key', kind: 'keystone', lane: 0, maxRank: 2,
          name: 'Neural Hive-Link', icon: 'keystone', color: '#3dff9e',
          vfxBadge: 'Swarm-Scaled Spell Power & Defense',
          desc: '+10% / +20% Spell Power and +12% / +24% Defense while commanding Wraith-Drones.',
        },
      },
      {
        slot: 1,
        title: 'Bio-Plague Alchemist',
        subtitle: 'Corpse Contagion & Blood-Siphon',
        color: '#8cff3b',
        base: { name: 'Nanite Plague Swarm', shortHud: 'PLAGUE', cost: 22, cd: 5.4, icon: 'plague' },
        core: {
          id: 's1_core', field: 's1Core', kind: 'core', lane: 1, maxRank: 3,
          name: 'Virulent Strain', icon: 'plague', color: '#3dff9e',
          vfxBadge: 'Expanded Bio-Necrotic Cloud',
          desc: '+16% Plague Swarm damage, +0.8s duration, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's1_a', field: 's1Branch', branchVal: 1, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Contagion Pandemic', shortHud: 'PANDEMIC', icon: 'plague', color: '#9bff3b',
          vfxBadge: 'Chain Corpse-Spore Explosions',
          desc: 'Enemies afflicted by Plague Swarm detonate on death in a 2.8m toxic shockwave and spread a fresh Plague cloud at their corpse!',
        },
        morphB: {
          id: 's1_b', field: 's1Branch', branchVal: 2, kind: 'morph', lane: 1, maxRank: 1,
          name: 'Crimson Blood-Siphon', shortHud: 'SIPHON', icon: 'rift', color: '#ff3864',
          vfxBadge: '3D Vampiric Gravity Vortex + Bone-Ward',
          desc: 'Transforms Plague Swarm into a crimson gravity vortex that pulls enemies inward, leeches 2x HP, and builds protective Bone-Ward.',
        },
        keystone: {
          id: 's1_key', field: 's1Key', kind: 'keystone', lane: 1, maxRank: 2,
          name: 'Corrosive Nanites', icon: 'keystone', color: '#8cff3b',
          vfxBadge: 'Armor-Shred Damage Amp',
          desc: 'Slowed or Plagued enemies take +16% / +32% increased damage from you and all summoned units.',
        },
      },
      {
        slot: 2,
        title: 'Soul-Lich Protocol',
        subtitle: 'Nova Detonation & Soul-Tether Web',
        color: '#a86bff',
        base: { name: 'Protocol: Overload', shortHud: 'OVERLOAD', cost: 32, cd: 8.4, icon: 'overload' },
        core: {
          id: 's2_core', field: 's2Core', kind: 'core', lane: 2, maxRank: 3,
          name: 'Synaptic Surge', icon: 'overload', color: '#a86bff',
          vfxBadge: 'Amplified Drone Shockwaves',
          desc: '+16% Overload blast damage, +1.0s Drone Frenzy duration, and -6% cooldown per rank.',
        },
        morphA: {
          id: 's2_a', field: 's2Branch', branchVal: 1, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Supercritical Nova Protocol', shortHud: 'SUPERNOVA', icon: 'quasar', color: '#ff9b38',
          vfxBadge: 'Chained Pillar Detonations on All Drones',
          desc: 'Triggers violent 3.4m Supercritical Pillars at every Drone and your target for +65% blast damage, instantly spawning +1 bonus Drone!',
        },
        morphB: {
          id: 's2_b', field: 's2Branch', branchVal: 2, kind: 'morph', lane: 2, maxRank: 1,
          name: 'Soul-Tether Matrix', shortHud: 'TETHER', icon: 'binary', color: '#c475ff',
          vfxBadge: 'Live 3D Necrotic Laser-Web Between Drones',
          desc: 'Weaves a live rotating 3D Necrotic Lightning Web linking you and every Drone for 6s, searing any monster caught in the matrix!',
        },
        keystone: {
          id: 's2_key', field: 's2Key', kind: 'keystone', lane: 2, maxRank: 2,
          name: 'Phylactery Harvest', icon: 'keystone', color: '#a86bff',
          vfxBadge: 'Soul-Kill Flux & Cooldown Surge',
          desc: 'Slaying any foe restores +6 / +12 extra Flux and shaves 0.45s / 0.9s off Protocol: Overload and your Awakening Ultimate.',
        },
      },
    ],
    ultimate: {
      title: 'Awakening · Dread-Lich Sovereign',
      color: '#ffd147',
      core: {
        id: 'ult_core', field: 'ultCore', kind: 'ultCore', lane: 3, maxRank: 2,
        name: 'Summon Dread-Colossus', shortHud: 'COLOSSUS', cost: 34, cd: 19.0, icon: 'ult_colossus', color: '#3dff9e',
        vfxBadge: 'Towering 3D Cyber-Bone Colossus Mecha-Summon',
        desc: 'Unlocks Ultimate [4 / X]: Tears open an Abyssal Gate to summon a towering 3D Cyber-Bone Colossus for 11s that fires twin plasma cannons and slams shockwaves while frenzying your Swarm! (Rank 2: +30% power & -2.5s CD).',
      },
      ascA: {
        id: 'ult_a', field: 'ultBranch', branchVal: 1, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Apocalypse Plague Titan', shortHud: 'PLAGUE TITAN', icon: 'plague', color: '#9bff3b',
        vfxBadge: 'Colossus Emits 4.2m Toxic Aura & Supernovas',
        desc: 'Ultimate Ascension: Your Dread-Colossus radiates a 4.2m corrosive Plague Aura and hurls explosive Necrotic Supernovas!',
      },
      ascB: {
        id: 'ult_b', field: 'ultBranch', branchVal: 2, kind: 'ultAsc', lane: 3, maxRank: 1,
        name: 'Immortal Lich Apotheosis', shortHud: 'LICH FORM', icon: 'overload', color: '#c475ff',
        vfxBadge: '3D Lich Crown + Multi-Target Soul-Drain Beams',
        desc: 'Ultimate Ascension: Grants 60% Max HP Bone-Ward and continuously drains 3D violet soul-lightning from nearby foes to heal you!',
      },
    },
  },
});

export function allNodesForClass(classId) {
  const tree = SKILL_TREES[classId] || SKILL_TREES.technomancer;
  const list = [];
  for (const d of tree.doctrines) {
    list.push(d.core, d.morphA, d.morphB, d.keystone);
  }
  list.push(tree.ultimate.core, tree.ultimate.ascA, tree.ultimate.ascB);
  return list;
}

export function findSkillNode(classId, nodeId) {
  return allNodesForClass(classId).find(n => n.id === nodeId) || null;
}

export function getNodeRank(st, node) {
  if (!st || !node) return 0;
  if (node.kind === 'morph' || node.kind === 'ultAsc') {
    return st[node.field] === node.branchVal ? 1 : 0;
  }
  return st[node.field] || 0;
}

export function getNodeStatus(hero, classId, nodeId) {
  const st = ensureHeroSkillTree(hero);
  const node = findSkillNode(classId, nodeId);
  if (!node) return null;
  const rank = getNodeRank(st, node);
  let prereqMet = true;
  let reason = '';

  if (node.kind === 'morph') {
    prereqMet = st[`s${node.lane}Core`] >= 1;
    if (!prereqMet) reason = 'Requires Rank 1 in Core Skill above.';
  } else if (node.kind === 'keystone') {
    prereqMet = st[`s${node.lane}Branch`] > 0;
    if (!prereqMet) reason = 'Specialize into either Branch Morph above first.';
  } else if (node.kind === 'ultCore') {
    prereqMet = lanePointsSpent(st) >= 1;
    if (!prereqMet) reason = 'Invest at least 1 Mastery Point in any Doctrine first.';
  } else if (node.kind === 'ultAsc') {
    prereqMet = st.ultCore >= 1;
    if (!prereqMet) reason = 'Unlock Awakening Ultimate Core first.';
  }

  const isBranch = node.kind === 'morph' || node.kind === 'ultAsc';
  const siblingActive = isBranch && st[node.field] > 0 && st[node.field] !== node.branchVal;
  const canSwitchMorph = isBranch && prereqMet && siblingActive;
  const canUpgrade = prereqMet && !siblingActive && rank < node.maxRank && st.points >= 1;

  return {
    node,
    rank,
    maxRank: node.maxRank,
    prereqMet,
    siblingActive,
    canSwitchMorph,
    canUpgrade,
    reason: !prereqMet ? reason : (!canUpgrade && !canSwitchMorph && rank < node.maxRank ? 'Requires 1 Mastery Point (Level Up or Boss Vault).' : ''),
  };
}

export function allocateSkillNode(hero, classId, nodeId) {
  if (!CLASSES.includes(classId)) return false;
  const st = ensureHeroSkillTree(hero);
  const status = getNodeStatus(hero, classId, nodeId);
  if (!status || !status.prereqMet) return false;
  const { node } = status;

  if (status.canSwitchMorph) {
    st[node.field] = node.branchVal;
    return 'switched';
  }
  if (!status.canUpgrade) return false;

  st.points -= 1;
  if (node.kind === 'morph' || node.kind === 'ultAsc') {
    st[node.field] = node.branchVal;
  } else {
    st[node.field] = Math.min(node.maxRank, (st[node.field] || 0) + 1);
  }
  return 'upgraded';
}

export function respecSkillTree(hero) {
  const st = ensureHeroSkillTree(hero);
  const refund = totalSkillPointsSpent(st);
  if (refund <= 0) return 0;
  const nextPts = Math.min(MAX_ATTR, st.points + refund);
  Object.assign(st, emptySkillTree(nextPts));
  return refund;
}

export function effectiveSkillSpec(hero, classId, slotIndex) {
  const tree = SKILL_TREES[classId] || SKILL_TREES.technomancer;
  const doc = tree.doctrines[slotIndex];
  const st = ensureHeroSkillTree(hero);
  const coreRank = st[`s${slotIndex}Core`] || 0;
  const morph = st[`s${slotIndex}Branch`] || 0;
  const keyRank = st[`s${slotIndex}Key`] || 0;
  const morphNode = morph === 1 ? doc.morphA : morph === 2 ? doc.morphB : null;

  const cdMult = 1 - coreRank * 0.06;
  return {
    slot: slotIndex,
    name: morphNode ? morphNode.name : doc.base.name,
    shortHud: morphNode ? morphNode.shortHud : doc.base.shortHud,
    cost: doc.base.cost,
    cd: Number((doc.base.cd * cdMult).toFixed(2)),
    powerMult: 1 + coreRank * 0.16,
    coreRank,
    morph,
    keyRank,
    color: morphNode ? morphNode.color : doc.core.color,
    icon: morphNode ? morphNode.icon : doc.base.icon,
    vfxBadge: morphNode ? morphNode.vfxBadge : doc.core.vfxBadge,
    desc: morphNode ? morphNode.desc : doc.core.desc,
  };
}

export function effectiveUltimateSpec(hero, classId) {
  const tree = SKILL_TREES[classId] || SKILL_TREES.technomancer;
  const ult = tree.ultimate;
  const st = ensureHeroSkillTree(hero);
  const coreRank = st.ultCore || 0;
  const morph = st.ultBranch || 0;
  const ascNode = morph === 1 ? ult.ascA : morph === 2 ? ult.ascB : null;
  return {
    unlocked: coreRank >= 1,
    name: ascNode ? ascNode.name : ult.core.name,
    shortHud: ascNode ? ascNode.shortHud : ult.core.shortHud,
    cost: ult.core.cost,
    cd: coreRank >= 2 ? ult.core.cd - 2.5 : ult.core.cd,
    powerMult: coreRank >= 2 ? 1.3 : 1.0,
    coreRank,
    morph,
    color: ascNode ? ascNode.color : ult.core.color,
    icon: ascNode ? ascNode.icon : ult.core.icon,
    vfxBadge: ascNode ? ascNode.vfxBadge : ult.core.vfxBadge,
    desc: ascNode ? ascNode.desc : ult.core.desc,
  };
}
