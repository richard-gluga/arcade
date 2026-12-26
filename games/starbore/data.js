import {
  MINERALS,
  STATIONS,
  BODIES,
  ARTIFACTS,
  SECRETS,
  WORMHOLES,
  cargoCapacity,
  packCapacity,
  fuelCapacity,
  hullCapacity,
  maxCharges,
} from './contract.js';

export const MINERAL_DATA = Object.freeze({
  iron:       { id: 'iron',       name: 'Ironite',             short: 'Fe', zone: 1, minDrill: 1, price: 24,    color: '#c29278', glow: '#f0b898', cat: 'metal' },
  copper:     { id: 'copper',     name: 'Cuprium',             short: 'Cu', zone: 1, minDrill: 1, price: 38,    color: '#eb8342', glow: '#ffba7a', cat: 'metal' },
  quartz:     { id: 'quartz',     name: 'Star Quartz',         short: 'Qz', zone: 1, minDrill: 1, price: 65,    color: '#7fe2ff', glow: '#d2f6ff', cat: 'gem' },
  cobalt:     { id: 'cobalt',     name: 'Cobaltum',            short: 'Co', zone: 2, minDrill: 2, price: 120,   color: '#4f8bff', glow: '#99c4ff', cat: 'metal' },
  gold:       { id: 'gold',       name: 'Solar Gold',          short: 'Au', zone: 2, minDrill: 2, price: 205,   color: '#ffd24c', glow: '#fff0a6', cat: 'metal' },
  platinum:   { id: 'platinum',   name: 'Astral Platinum',     short: 'Pt', zone: 3, minDrill: 3, price: 350,   color: '#d8e6ff', glow: '#ffffff', cat: 'metal' },
  opal:       { id: 'opal',       name: 'Nebula Opal',         short: 'Op', zone: 3, minDrill: 3, price: 560,   color: '#dd73ff', glow: '#f6baff', cat: 'gem' },
  ruby:       { id: 'ruby',       name: 'Magma Ruby',          short: 'Rb', zone: 4, minDrill: 4, price: 920,   color: '#ff4268', glow: '#ff9cb0', cat: 'gem' },
  aether:     { id: 'aether',     name: 'Aether Crystal',      short: 'Ae', zone: 4, minDrill: 4, price: 1480,  color: '#39ffcf', glow: '#b8ffef', cat: 'gem' },
  neutronium: { id: 'neutronium', name: 'Meteoric Neutronium', short: 'Nt', zone: 5, minDrill: 5, price: 2550,  color: '#ffe885', glow: '#fffbe0', cat: 'exotic' },
  solarite:   { id: 'solarite',   name: 'Solarite Ingot',      short: 'So', zone: 5, minDrill: 6, price: 4100,  color: '#ff8e3c', glow: '#ffd79a', cat: 'exotic' },
  voidium:    { id: 'voidium',    name: 'Voidium Shard',       short: 'Vd', zone: 6, minDrill: 7, price: 6800,  color: '#9b6bff', glow: '#d8c2ff', cat: 'exotic' },
  diamond:    { id: 'diamond',    name: 'Astral Diamond',      short: 'Dm', zone: 6, minDrill: 8, price: 11500, color: '#9effff', glow: '#ffffff', cat: 'exotic' },
});

export const STATION_DATA = Object.freeze({
  solis: {
    id: 'solis',
    name: 'Outpost Solis',
    tag: 'Inner Belt Market & Hangar',
    ring: 1,
    x: 0,
    y: 0,
    radius: 76,
    dockRadius: 158,
    color: '#e8a958',
    accent: '#6be5ff',
    bonusCat: null,
    bonusRate: 0,
    fuelPrice: 0.42,
    repairPrice: 0.55,
    warpReq: 1,
    featuredPool: ['iron', 'copper', 'quartz', 'cobalt', 'gold'],
    desc: 'Home orbital dock in the Inner Belt. Affordable fuel, dependable market, and full shipyard.',
  },
  vesta: {
    id: 'vesta',
    name: 'Foundry Vesta',
    tag: 'Mid Belt Smelter Exchange',
    ring: 2,
    x: 1620,
    y: -920,
    radius: 82,
    dockRadius: 168,
    color: '#ff7d47',
    accent: '#ffd26b',
    bonusCat: 'metal',
    bonusRate: 0.18,
    fuelPrice: 0.52,
    repairPrice: 0.62,
    warpReq: 2,
    featuredPool: ['cobalt', 'gold', 'platinum', 'copper', 'iron'],
    desc: 'Heavy industrial smelter paying +18% on all metals. Convenient refueling hub for Mid & Deep Belt runs.',
  },
  helios: {
    id: 'helios',
    name: 'Aether Exchange',
    tag: 'Deep Frontier Crystal Market',
    ring: 3,
    x: -2320,
    y: -1780,
    radius: 86,
    dockRadius: 172,
    color: '#5be6d4',
    accent: '#d682ff',
    bonusCat: 'gem',
    bonusRate: 0.22,
    fuelPrice: 0.66,
    repairPrice: 0.72,
    warpReq: 2,
    featuredPool: ['opal', 'ruby', 'aether', 'neutronium', 'quartz'],
    desc: 'High-orbit crystalline exchange paying +22% on gems & crystals beside the Meteorite Drift.',
  },
  kronos: {
    id: 'kronos',
    name: 'Bastion Kronos',
    tag: 'Outer Rim Heavy Shipyard',
    ring: 5,
    x: 4480,
    y: 2050,
    radius: 92,
    dockRadius: 185,
    color: '#f29e4c',
    accent: '#ff5c7a',
    bonusCat: 'metal',
    bonusRate: 0.28,
    fuelPrice: 0.80,
    repairPrice: 0.82,
    warpReq: 3,
    featuredPool: ['platinum', 'neutronium', 'solarite', 'ruby', 'gold'],
    desc: 'Fortified outer-rim smelting citadel paying +28% on metals & heavy ores near Ring 5 meteorites.',
  },
  voidwatch: {
    id: 'voidwatch',
    name: 'Voidwatch Spire',
    tag: 'Abyssal Edge Research Citadel',
    ring: 6,
    x: -5650,
    y: 3650,
    radius: 96,
    dockRadius: 192,
    color: '#9c7dff',
    accent: '#63ffea',
    bonusCat: 'exotic',
    bonusRate: 0.35,
    fuelPrice: 0.95,
    repairPrice: 0.90,
    warpReq: 3,
    featuredPool: ['neutronium', 'solarite', 'voidium', 'diamond', 'aether'],
    desc: 'Far-rim observatory citadel paying +35% on exotic deep-rim ores at the threshold of the Abyssal Rim.',
  },
});

export const ARTIFACT_DATA = Object.freeze({
  'chrono-compass':    { id: 'chrono-compass',    name: 'Chrono Compass',         bodyId: 'dusty-hollow',     value: 650,   color: '#6ce8ff', desc: 'A brass gyroscope that always points toward dense veins of ore.' },
  'sun-forge-core':    { id: 'sun-forge-core',    name: 'Sun-Forge Core',         bodyId: 'shattered-arch',   value: 1450,  color: '#ffbd4a', desc: 'Still warm after a million orbits; hums with ancient smelting energy.' },
  'sunken-manifest':   { id: 'sunken-manifest',   name: 'Sunken Manifest',        bodyId: 'sunken-barge',     value: 2200,  color: '#88d4ff', desc: 'Encrypted trade ledger from the first deep-belt prospector guild.' },
  'void-prism':        { id: 'void-prism',        name: 'Void Prism',             bodyId: 'prism-geode',      value: 2800,  color: '#dd73ff', desc: 'Splits starlight into seven impossible spectrums.' },
  'astral-fossil':     { id: 'astral-fossil',     name: 'Astral Fossil',          bodyId: 'cryo-comet',       value: 3600,  color: '#63ffdf', desc: 'Crystalline imprint suspended inside glacial comet ice.' },
  'precursor-key':     { id: 'precursor-key',     name: 'Precursor Key',          bodyId: 'monolith-nine',    value: 4600,  color: '#ffe57a', desc: 'A resonant tuning spike carved by the vault builders.' },
  'magma-astrolabe':   { id: 'magma-astrolabe',   name: 'Magma Astrolabe',        bodyId: 'pyroclast-seven',  value: 5800,  color: '#ff7040', desc: 'Obsidian star-wheel forged inside a collapsing iron meteorite.' },
  'pulsar-pearl':      { id: 'pulsar-pearl',      name: 'Pulsar Pearl',           bodyId: 'obsidian-fang',    value: 6800,  color: '#ff5c8a', desc: 'Pulses with a rhythmic radio heartbeat inside volcanic glass.' },
  'nebula-heart':      { id: 'nebula-heart',      name: 'Nebula Heart',           bodyId: 'irradiated-hulk',  value: 9200,  color: '#7dff75', desc: 'Recovered from a lost prospector flagship sealed in deep rock.' },
  'stargrave-beacon':  { id: 'stargrave-beacon',  name: 'Stargrave Beacon',       bodyId: 'stargrave-ark',    value: 13500, color: '#ffa84c', desc: 'Ancient warp transponder broadcasting coordinates to the Abyssal Rim.' },
  'eclipse-crown':     { id: 'eclipse-crown',     name: 'Eclipse Crown',          bodyId: 'eclipse-monolith', value: 18000, color: '#fff3a8', desc: 'Crowning diadem of the outer rogue meteorite sanctuary.' },
  'singularity-heart': { id: 'singularity-heart', name: 'Heart of Singularity',   bodyId: 'singularity-core', value: 32000, color: '#9effff', desc: 'The ultimate crystalline engine slumbering at the edge of known space.' },
});

export const BODY_DATA = Object.freeze({
  // ---- RING 1: INNER BELT (0 - 900m) ----
  'pebble-reach': {
    id: 'pebble-reach', name: 'Pebble Reach', kind: 'asteroid', zone: 1,
    x: 340, y: -230, radius: 54, color: '#756862', rimColor: '#b59d8d', accent: '#eb8342',
    minerals: [['iron', 44], ['copper', 36], ['quartz', 20]],
    maxHardness: 2, hazard: 'none', hazardShield: 1, hasVault: true, vaultMinerals: ['quartz', 'gold'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Close, soft regolith asteroid rich in Ironite and Cuprium. A sealed vault door waits deep below.',
  },
  'copper-cradle': {
    id: 'copper-cradle', name: 'Copper Cradle', kind: 'asteroid', zone: 1,
    x: -380, y: -280, radius: 58, color: '#7c5d50', rimColor: '#cf8c65', accent: '#ff9b57',
    minerals: [['copper', 48], ['iron', 30], ['quartz', 22]],
    maxHardness: 2, hazard: 'none', hazardShield: 1, hasVault: false, vaultMinerals: ['quartz'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Warm oxidized rock threaded with generous copper seams and shallow star quartz.',
  },
  'amber-drift': {
    id: 'amber-drift', name: 'Amber Drift', kind: 'asteroid', zone: 1,
    x: 170, y: 430, radius: 56, color: '#7e6c4f', rimColor: '#cfb67e', accent: '#7fe2ff',
    minerals: [['quartz', 42], ['copper', 34], ['iron', 24]],
    maxHardness: 2, hazard: 'none', hazardShield: 1, hasVault: false, vaultMinerals: ['gold'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Silicate drifter sparkling with Star Quartz and buried crystal pockets.',
  },
  'rust-crater': {
    id: 'rust-crater', name: 'Rust Crater', kind: 'asteroid', zone: 1,
    x: 610, y: 240, radius: 52, color: '#875748', rimColor: '#d48d72', accent: '#eb8342',
    minerals: [['iron', 50], ['copper', 32], ['quartz', 18]],
    maxHardness: 2, hazard: 'none', hazardShield: 1, hasVault: false, vaultMinerals: ['copper', 'quartz'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Broad red iron-oxide basin—ideal for quick early contract deliveries to Outpost Solis.',
  },
  'dusty-hollow': {
    id: 'dusty-hollow', name: 'Dusty Hollow', kind: 'asteroid', zone: 1,
    x: -640, y: 270, radius: 64, color: '#615f6c', rimColor: '#9e9ab0', accent: '#6ce8ff',
    minerals: [['iron', 28], ['copper', 32], ['quartz', 28], ['cobalt', 12]],
    maxHardness: 2, hazard: 'none', hazardShield: 1, hasVault: true, vaultMinerals: ['quartz', 'cobalt', 'gold'],
    artifactId: 'chrono-compass', hiddenScanner: 0,
    desc: 'Cavernous inner rock hiding a sealed Precursor chamber. Bring Seismic Charges [F] to breach it.',
  },

  // ---- RING 2: MID BELT (900 - 2050m) ----
  'cobalt-spire': {
    id: 'cobalt-spire', name: 'Cobalt Spire', kind: 'asteroid', zone: 2,
    x: 920, y: -560, radius: 66, color: '#475575', rimColor: '#7a96c7', accent: '#4f8bff',
    minerals: [['cobalt', 44], ['copper', 22], ['gold', 22], ['quartz', 12]],
    maxHardness: 3, hazard: 'none', hazardShield: 1, hasVault: true, vaultMinerals: ['gold', 'platinum'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Dense metallic spire with basalt strata. Carbide Bore (Drill Lv 2) recommended.',
  },
  'glint-spire': {
    id: 'glint-spire', name: 'Glint Spire', kind: 'asteroid', zone: 2,
    x: -980, y: 780, radius: 60, color: '#5c6678', rimColor: '#a8c6e8', accent: '#7fe2ff',
    minerals: [['quartz', 34], ['gold', 34], ['cobalt', 22], ['copper', 10]],
    maxHardness: 3, hazard: 'none', hazardShield: 1, hasVault: false, vaultMinerals: ['gold'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Twin-horned crystal formation glittering with high-value Star Quartz and Solar Gold.',
  },
  'slag-meteor': {
    id: 'slag-meteor', name: 'Slag Meteorite', kind: 'meteorite', zone: 2,
    x: 420, y: -1360, radius: 62, color: '#6b382e', rimColor: '#f0824a', accent: '#ff8a4c',
    minerals: [['gold', 40], ['cobalt', 32], ['copper', 18], ['platinum', 10]],
    maxHardness: 3, hazard: 'heat', hazardShield: 2, hasVault: true, vaultMinerals: ['gold', 'platinum'],
    artifactId: null, hiddenScanner: 0,
    desc: 'A freshly captured Mid Belt iron meteorite! Glowing slag pockets reward Thermal Shield Lv 2.',
  },
  'shiver-rock': {
    id: 'shiver-rock', name: 'Shiver Rock', kind: 'comet', zone: 2,
    x: -1380, y: -120, radius: 60, color: '#426a80', rimColor: '#a4e8ff', accent: '#7fe2ff',
    minerals: [['quartz', 36], ['cobalt', 36], ['gold', 18], ['opal', 10]],
    maxHardness: 3, hazard: 'cryo', hazardShield: 2, hasVault: false, vaultMinerals: ['opal'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Frost-rimmed mid-belt cometlet with early traces of Nebula Opal inside cryo veins.',
  },
  'gilded-shard': {
    id: 'gilded-shard', name: 'Gilded Shard', kind: 'asteroid', zone: 2,
    x: 1080, y: 510, radius: 62, color: '#6e6043', rimColor: '#d9bc73', accent: '#ffd24c',
    minerals: [['gold', 44], ['cobalt', 30], ['quartz', 16], ['copper', 10]],
    maxHardness: 3, hazard: 'none', hazardShield: 1, hasVault: false, vaultMinerals: ['gold', 'opal'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Fractured ore body gleaming with thick Solar Gold ribbons.',
  },
  'vesta-quarry': {
    id: 'vesta-quarry', name: 'Vesta Quarry', kind: 'asteroid', zone: 2,
    x: 1980, y: -560, radius: 70, color: '#6b4d4a', rimColor: '#c27e6c', accent: '#ff7d47',
    minerals: [['cobalt', 34], ['gold', 34], ['platinum', 20], ['copper', 12]],
    maxHardness: 3, hazard: 'heat', hazardShield: 2, hasVault: true, vaultMinerals: ['gold', 'platinum'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Rich industrial rock right beside Foundry Vesta. Lower vents radiate thermal heat (Shield Lv 2).',
  },
  'shattered-arch': {
    id: 'shattered-arch', name: 'Shattered Arch', kind: 'asteroid', zone: 2,
    x: -1240, y: -760, radius: 68, color: '#5b5369', rimColor: '#9e8eb8', accent: '#ffbd4a',
    minerals: [['cobalt', 35], ['gold', 35], ['quartz', 18], ['platinum', 12]],
    maxHardness: 3, hazard: 'none', hazardShield: 1, hasVault: true, vaultMinerals: ['gold', 'platinum', 'opal'],
    artifactId: 'sun-forge-core', hiddenScanner: 0,
    desc: 'Ancient carved ring-fragment shielding a sealed Sun-Forge vault.',
  },

  // ---- RING 3: DEEP BELT (2050 - 3350m) ----
  'platinum-anvil': {
    id: 'platinum-anvil', name: 'Platinum Anvil', kind: 'asteroid', zone: 3,
    x: 2280, y: -1540, radius: 74, color: '#535e70', rimColor: '#b7cae6', accent: '#d8e6ff',
    minerals: [['platinum', 44], ['gold', 28], ['cobalt', 16], ['opal', 12]],
    maxHardness: 4, hazard: 'none', hazardShield: 1, hasVault: false, vaultMinerals: ['platinum', 'opal'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Armored titanium-crust giant. Requires Diamond Core Drill (Lv 3) for deep Platinum seams.',
  },
  'tectonic-ridge': {
    id: 'tectonic-ridge', name: 'Tectonic Ridge', kind: 'asteroid', zone: 3,
    x: 2150, y: 1220, radius: 72, color: '#4d5264', rimColor: '#96a8c7', accent: '#d8e6ff',
    minerals: [['platinum', 38], ['opal', 32], ['gold', 20], ['ruby', 10]],
    maxHardness: 4, hazard: 'none', hazardShield: 1, hasVault: true, vaultMinerals: ['platinum', 'opal', 'ruby'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Seismically fractured deep-belt block rich in Astral Platinum and hidden crystal vaults.',
  },
  'emberwake': {
    id: 'emberwake', name: 'Emberwake Meteorite', kind: 'meteorite', zone: 3,
    x: -420, y: 2480, radius: 70, color: '#6b302a', rimColor: '#ff7b47', accent: '#ff4268',
    minerals: [['ruby', 34], ['platinum', 30], ['gold', 24], ['opal', 12]],
    maxHardness: 4, hazard: 'heat', hazardShield: 2, hasVault: true, vaultMinerals: ['ruby', 'opal'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Streaking Deep Belt meteorite leaving embers in its wake—earliest reliable source of Magma Ruby!',
  },
  'sunken-barge': {
    id: 'sunken-barge', name: 'Sunken Ore Barge', kind: 'derelict', zone: 3,
    x: 1380, y: 2240, radius: 72, color: '#4c525e', rimColor: '#99aec4', accent: '#88d4ff',
    minerals: [['platinum', 36], ['gold', 28], ['opal', 24], ['aether', 12]],
    maxHardness: 4, hazard: 'rad', hazardShield: 2, hasVault: true, vaultMinerals: ['platinum', 'opal', 'aether'],
    artifactId: 'sunken-manifest', hiddenScanner: 0,
    desc: 'A long-lost guild cargo hauler entombed in rock. Holds the Sunken Manifest relic.',
  },
  'prism-geode': {
    id: 'prism-geode', name: 'Prism Geode', kind: 'asteroid', zone: 3,
    x: -1820, y: -1360, radius: 72, color: '#4d3b69', rimColor: '#b97fe8', accent: '#dd73ff',
    minerals: [['opal', 44], ['platinum', 28], ['quartz', 18], ['aether', 10]],
    maxHardness: 4, hazard: 'none', hazardShield: 1, hasVault: true, vaultMinerals: ['opal', 'aether'],
    artifactId: 'void-prism', hiddenScanner: 0,
    desc: 'Hollow amethyst world glittering with Nebula Opals and a sealed prism sanctum.',
  },
  'cryo-comet': {
    id: 'cryo-comet', name: 'Frostveil Comet', kind: 'comet', zone: 3,
    x: -1460, y: 1420, radius: 68, color: '#396278', rimColor: '#99ecff', accent: '#39ffcf',
    minerals: [['opal', 32], ['platinum', 26], ['aether', 26], ['quartz', 16]],
    maxHardness: 4, hazard: 'cryo', hazardShield: 2, hasVault: true, vaultMinerals: ['aether', 'opal'],
    artifactId: 'astral-fossil', hiddenScanner: 0,
    desc: 'Glacial comet trailing ice vapor. Sub-zero cryo pockets guard Aether Crystal veins (Shield Lv 2).',
  },
  'monolith-nine': {
    id: 'monolith-nine', name: 'Monolith IX', kind: 'derelict', zone: 3,
    x: 780, y: -2220, radius: 70, color: '#363b4d', rimColor: '#8d9fc2', accent: '#ffe57a',
    minerals: [['platinum', 34], ['opal', 34], ['gold', 18], ['aether', 14]],
    maxHardness: 4, hazard: 'rad', hazardShield: 2, hasVault: true, vaultMinerals: ['aether', 'platinum', 'opal'],
    artifactId: 'precursor-key', hiddenScanner: 1,
    desc: 'Stealth Precursor monolith detected via Deep Sonar (Lv 1+). Houses an ancient tuning-key vault.',
  },

  // ---- RING 4: METEORITE DRIFT (3350 - 4850m) ----
  'cinder-meteor': {
    id: 'cinder-meteor', name: 'Cinder Meteorite', kind: 'meteorite', zone: 4,
    x: 3420, y: -1180, radius: 74, color: '#612d2d', rimColor: '#ff704d', accent: '#ff4268',
    minerals: [['ruby', 46], ['gold', 24], ['platinum', 18], ['aether', 12]],
    maxHardness: 5, hazard: 'heat', hazardShield: 3, hasVault: true, vaultMinerals: ['ruby', 'aether'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Blazing iron-magma meteorite packed with Magma Rubies. Plasma Lance & Shield Lv 3 advised.',
  },
  'pyroclast-seven': {
    id: 'pyroclast-seven', name: 'Pyroclast VII', kind: 'meteorite', zone: 4,
    x: 3560, y: 1240, radius: 76, color: '#542424', rimColor: '#ff8a47', accent: '#ff7040',
    minerals: [['ruby', 40], ['aether', 28], ['neutronium', 20], ['platinum', 12]],
    maxHardness: 5, hazard: 'heat', hazardShield: 3, hasVault: true, vaultMinerals: ['ruby', 'neutronium'],
    artifactId: 'magma-astrolabe', hiddenScanner: 0,
    desc: 'Superheated volcanic meteorite orbiting near Bastion Kronos. Guards the Magma Astrolabe.',
  },
  'comet-vesper': {
    id: 'comet-vesper', name: 'Vesper Comet', kind: 'comet', zone: 4,
    x: -3620, y: 1480, radius: 74, color: '#2b5170', rimColor: '#88dcff', accent: '#39ffcf',
    minerals: [['aether', 44], ['opal', 30], ['neutronium', 16], ['ruby', 10]],
    maxHardness: 5, hazard: 'cryo', hazardShield: 3, hasVault: true, vaultMinerals: ['aether', 'neutronium'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Sweeping sapphire comet glistening with dense Aether veins and frozen vaults.',
  },
  'obsidian-fang': {
    id: 'obsidian-fang', name: 'Obsidian Fang', kind: 'meteorite', zone: 4,
    x: -3380, y: -1280, radius: 76, color: '#2c2538', rimColor: '#9c5277', accent: '#ff5c8a',
    minerals: [['ruby', 38], ['aether', 32], ['opal', 18], ['neutronium', 12]],
    maxHardness: 5, hazard: 'heat', hazardShield: 3, hasVault: true, vaultMinerals: ['ruby', 'aether', 'neutronium'],
    artifactId: 'pulsar-pearl', hiddenScanner: 0,
    desc: 'Razor-black volcanic meteorite veined with glowing rubies and a sealed pulsar chamber.',
  },
  'irradiated-hulk': {
    id: 'irradiated-hulk', name: 'Derelict Husk', kind: 'derelict', zone: 4,
    x: -2960, y: -2940, radius: 78, color: '#344b3c', rimColor: '#7dff8b', accent: '#7dff75',
    minerals: [['aether', 38], ['platinum', 26], ['ruby', 22], ['neutronium', 14]],
    maxHardness: 5, hazard: 'rad', hazardShield: 3, hasVault: true, vaultMinerals: ['aether', 'neutronium'],
    artifactId: 'nebula-heart', hiddenScanner: 1,
    desc: 'A lost heavy mining freighter fused into deep rock. Reactor radiation guards its vault.',
  },
  'aurora-comet': {
    id: 'aurora-comet', name: 'Aurora Comet', kind: 'comet', zone: 4,
    x: 1940, y: 3160, radius: 74, color: '#2b5968', rimColor: '#78ffe4', accent: '#39ffcf',
    minerals: [['aether', 44], ['opal', 26], ['ruby', 16], ['neutronium', 14]],
    maxHardness: 5, hazard: 'cryo', hazardShield: 3, hasVault: true, vaultMinerals: ['aether', 'neutronium'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Luminous outer comet blazing with emerald Aether seams.',
  },

  // ---- RING 5: MYTHIC FRONTIER (4850 - 6700m) ----
  'kronos-anvil': {
    id: 'kronos-anvil', name: 'Kronos Anvil', kind: 'meteorite', zone: 5,
    x: 5250, y: 2480, radius: 82, color: '#4d352d', rimColor: '#ffb56b', accent: '#ff8e3c',
    minerals: [['solarite', 38], ['neutronium', 32], ['ruby', 20], ['aether', 10]],
    maxHardness: 6, hazard: 'heat', hazardShield: 4, hasVault: true, vaultMinerals: ['solarite', 'neutronium'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Massive forge-meteorite beside Bastion Kronos. Starsteel crust guards incandescent Solarite (Drill Lv 6+).',
  },
  'neutron-fall': {
    id: 'neutron-fall', name: 'Fallen Star-Core', kind: 'meteorite', zone: 5,
    x: -4680, y: -3120, radius: 82, color: '#382f4c', rimColor: '#ffe885', accent: '#ffe885',
    minerals: [['neutronium', 42], ['solarite', 28], ['aether', 20], ['ruby', 10]],
    maxHardness: 6, hazard: 'rad', hazardShield: 4, hasVault: true, vaultMinerals: ['neutronium', 'solarite'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Ultra-dense mythic meteorite beyond Aether Exchange. Needs Quantum/Starsteel Bore & Shield Lv 4.',
  },
  'eclipse-monolith': {
    id: 'eclipse-monolith', name: 'The Eclipse Crown', kind: 'meteorite', zone: 5,
    x: 4720, y: -3380, radius: 86, color: '#26213b', rimColor: '#ffd97a', accent: '#fff3a8',
    minerals: [['neutronium', 40], ['solarite', 32], ['aether', 18], ['voidium', 10]],
    maxHardness: 6, hazard: 'heat', hazardShield: 4, hasVault: true, vaultMinerals: ['solarite', 'neutronium', 'voidium'],
    artifactId: 'eclipse-crown', hiddenScanner: 2,
    desc: 'Hidden rogue meteorite revealed by Deep Sonar Lv 2+. Guards the Eclipse Crown.',
  },
  'stargrave-ark': {
    id: 'stargrave-ark', name: 'Stargrave Ark', kind: 'derelict', zone: 5,
    x: -1150, y: 5620, radius: 86, color: '#3a3242', rimColor: '#ffaa63', accent: '#ffa84c',
    minerals: [['solarite', 36], ['neutronium', 32], ['voidium', 20], ['aether', 12]],
    maxHardness: 7, hazard: 'rad', hazardShield: 4, hasVault: true, vaultMinerals: ['solarite', 'voidium'],
    artifactId: 'stargrave-beacon', hiddenScanner: 3,
    desc: 'Colossal Precursor ark hidden in Ring 5 (Deep Sonar Lv 3+). Contains the Stargrave Beacon.',
  },

  // ---- RING 6: THE ABYSSAL RIM (6700 - 9000m) ----
  'abyssal-shard': {
    id: 'abyssal-shard', name: 'Abyssal Meteorite', kind: 'meteorite', zone: 6,
    x: -6850, y: 4250, radius: 88, color: '#241b3d', rimColor: '#b98cff', accent: '#9b6bff',
    minerals: [['voidium', 42], ['diamond', 24], ['solarite', 22], ['neutronium', 12]],
    maxHardness: 7, hazard: 'rad', hazardShield: 5, hasVault: true, vaultMinerals: ['voidium', 'diamond'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Abyssal Rim monolith near Voidwatch Spire. Quantum Crust hides Voidium & Astral Diamonds (Drill Lv 7+, Shield Lv 5).',
  },
  'hypernova-comet': {
    id: 'hypernova-comet', name: 'Hypernova Comet', kind: 'comet', zone: 6,
    x: 6420, y: 4580, radius: 88, color: '#293e5e', rimColor: '#9effff', accent: '#9effff',
    minerals: [['diamond', 34], ['solarite', 32], ['voidium', 24], ['neutronium', 10]],
    maxHardness: 8, hazard: 'cryo', hazardShield: 5, hasVault: true, vaultMinerals: ['diamond', 'voidium'],
    artifactId: null, hiddenScanner: 0,
    desc: 'Blazing prismatic outer comet. Diamondite strata shelter Astral Diamonds (Drill Lv 8+, Shield Lv 5).',
  },
  'singularity-core': {
    id: 'singularity-core', name: 'Singularity Meteorite', kind: 'meteorite', zone: 6,
    x: -6920, y: -4820, radius: 94, color: '#1b1730', rimColor: '#9effff', accent: '#9effff',
    minerals: [['diamond', 44], ['voidium', 36], ['solarite', 20]],
    maxHardness: 8, hazard: 'heat', hazardShield: 6, hasVault: true, vaultMinerals: ['diamond', 'voidium', 'solarite'],
    artifactId: 'singularity-heart', hiddenScanner: 4,
    desc: 'The mythic rogue core at the edge of charted space (Deep Sonar Lv 4+). Requires Max Shield & Abyssal Drill to claim the Heart of Singularity.',
  },
  'phantom-geode': {
    id: 'phantom-geode', name: 'The Phantom Geode', kind: 'comet', zone: 3,
    x: 2450, y: 2050, radius: 82, color: '#39235c', rimColor: '#f4a8ff', accent: '#ff7ee6',
    minerals: [['opal', 40], ['ruby', 28], ['aether', 20], ['quartz', 12]],
    maxHardness: 4, hazard: 'none', hazardShield: 1, hasVault: true, vaultMinerals: ['opal', 'ruby', 'aether'],
    artifactId: null, hiddenScanner: 2, secretUnlockCount: 3, extraGeodes: 3,
    desc: 'Mythic hollow crystal comet revealed by Sonar Lv 2+ or unlocking 3 Secret Discoveries! Bursting with triple Living Geode caverns.',
  },
  'chrono-vault': {
    id: 'chrono-vault', name: 'The Chrono Sanctuary', kind: 'derelict', zone: 6,
    x: 6950, y: -4450, radius: 96, color: '#1c2b4a', rimColor: '#6effea', accent: '#ffd966',
    minerals: [['diamond', 48], ['voidium', 32], ['solarite', 20]],
    maxHardness: 8, hazard: 'rad', hazardShield: 5, hasVault: true, vaultMinerals: ['diamond', 'voidium', 'solarite'],
    artifactId: null, hiddenScanner: 4, requiresAllWormholes: true, extraGeodes: 2,
    desc: 'Mythic Precursor megavault unlocked by awakening all 3 Slipstream Wormhole Gates (or Sonar Lv 4+). Packed with Diamonds, Geodes & an Overdrive Shrine!',
  },
});

export const UPGRADE_DATA = Object.freeze({
  // ---- SHIP SYSTEMS (7 tracks) ----
  cargo: {
    id: 'cargo', name: 'Cargo Hold & Pack', category: 'ship',
    min: 1, max: 10,
    costs: [0, 0, 120, 360, 980, 2400, 5600, 12500, 26000, 54000, 110000],
    tierNames: ['', 'Starter Bay', 'Expanded Pod', 'Twin Saddle', 'Bulk Hauler', 'Heavy Freight', 'Titan Vault', 'Orbital Barge', 'Dreadnought Hold', 'Star Freighter', 'Singularity Vault'],
    desc: 'Expands both rocket cargo hold and exo-suit carry pack for massive market payouts.',
    stat: (lv) => `${cargoCapacity(lv)} ship · ${packCapacity(lv)} pack`,
  },
  fuel: {
    id: 'fuel', name: 'Fuel Tanks', category: 'ship',
    min: 1, max: 10,
    costs: [0, 0, 110, 330, 920, 2250, 5200, 11500, 24000, 49000, 98000],
    tierNames: ['', 'Inner Cell', 'Belt Tank', 'Dual Cryo', 'Deep Reserve', 'Frontier Core', 'Starfarer Cell', 'Rim Reservoir', 'Deuterium Pod', 'Antimatter Tank', 'Abyssal Core'],
    desc: 'Stores more propellant to reach Mid Belt, Deep Belt, Meteorite Drift, and the Abyssal Rim.',
    stat: (lv) => `${fuelCapacity(lv)} max fuel`,
  },
  thrusters: {
    id: 'thrusters', name: 'Rocket Thrusters', category: 'ship',
    min: 1, max: 10,
    costs: [0, 0, 140, 410, 1100, 2700, 6200, 13800, 29000, 60000, 120000],
    tierNames: ['', 'Chem Nozzle', 'Twin Vernier', 'Ion Vector', 'Plasma Drive', 'Fusion Bell', 'Nova Drive', 'Pulse Thruster', 'Photon Lance', 'Tachyon Bell', 'Hypernova Drive'],
    desc: 'Higher flight speed, crisp maneuvering, and dramatically lower fuel burn per kilometer.',
    stat: (lv) => lv <= 1 ? '235 m/s · Standard burn' : `${Math.round(235 + (lv - 1) * 52)} m/s · -${Math.min(64, (lv - 1) * 7)}% burn`,
  },
  shield: {
    id: 'shield', name: 'Hazard Shielding', category: 'ship',
    min: 1, max: 6,
    costs: [0, 0, 320, 1250, 3800, 11500, 34000],
    tierNames: ['', 'Basic Foil', 'Thermal/Cryo Coat', 'Rad-Hardened', 'Aegis Core', 'Void Barrier', 'Singularity Aegis'],
    desc: 'Protects ship & suit inside Thermal Magma, Cryo Ice, Radiation, and Abyssal chambers (unlocks hazardous secret cores!).',
    stat: (lv) => `${hullCapacity(lv)} shield · Tier ${lv} hazards`,
  },
  refinery: {
    id: 'refinery', name: 'Onboard Ore Refinery', category: 'ship',
    min: 0, max: 5,
    costs: [0, 480, 1850, 5600, 16500, 46000],
    tierNames: ['Raw Ore', 'Micro Smelter', 'Laser Purifier', 'Plasma Crucible', 'Quantum Assay', 'Zero-G Alchemist'],
    desc: 'Refines minerals automatically inside your rocket hold, multiplying ALL market sale payouts!',
    stat: (lv) => lv === 0 ? 'Standard prices' : `+${refineryBonusPct(lv)}% all sale prices`,
  },
  scoop: {
    id: 'scoop', name: 'Solar Fuel Scoop', category: 'ship',
    min: 0, max: 5,
    costs: [0, 420, 1600, 4800, 14000, 39000],
    tierNames: ['None', 'Solar Foil', 'Corona Collector', 'Ion Siphon', 'Starwind Sail', 'Fusion Harvester'],
    desc: 'Passively recharges rocket fuel while coasting in space or parked on asteroids!',
    stat: (lv) => lv === 0 ? 'No passive regen' : `+${scoopRate(lv).toFixed(1)} fuel/sec`,
  },
  warp: {
    id: 'warp', name: 'Subspace Warp Drive', category: 'ship',
    min: 0, max: 4,
    costs: [0, 1200, 4500, 16000, 48000],
    tierNames: ['Not installed', 'Home Beacon', 'Belt Jumper', 'Frontier Warp', 'Omni-Warp Drive'],
    desc: 'Open Star Map [M] to Warp Jump straight to charted Bases (Lv 1-3) or ANY charted Asteroid/Meteorite (Lv 4)!',
    stat: (lv) => ['Locked', 'Warp to Solis', 'Warp Solis/Vesta/Helios', 'Warp to all 5 Bases', 'Warp to ANY charted world!'][lv],
  },

  // ---- DIGGING & SECRET-ACCESS EQUIPMENT (7 tracks) ----
  drill: {
    id: 'drill', name: 'Mining Drill', category: 'equipment',
    min: 1, max: 10,
    costs: [0, 0, 160, 480, 1350, 3400, 8200, 18500, 41000, 86000, 175000],
    tierNames: ['', 'Rotary Auger', 'Carbide Bore', 'Diamond Core', 'Plasma Lance', 'Quantum Bore', 'Starsteel Cutter', 'Void Resonator', 'Diamondite Drill', 'Nova Excavator', 'Singularity Drill'],
    desc: 'Slices rock faster and breaks harder strata: Basalt (Lv 2), Titanium (Lv 3), Obsidian (Lv 4), Voidstone (Lv 5), Starsteel (Lv 6), Quantum Crust (Lv 7), Diamondite (Lv 8+).',
    stat: (lv) => ['', 'Regolith', 'Basalt', 'Titanium', 'Obsidian', 'Voidstone', 'Starsteel +15%', 'Quantum +25%', 'Diamondite +35%', 'All +48% yield', 'All +65% yield'][lv],
  },
  scanner: {
    id: 'scanner', name: 'Deep Sonar Scanner', category: 'equipment',
    min: 0, max: 5,
    costs: [0, 210, 880, 2900, 9500, 28000],
    tierNames: ['Not installed', 'Pulse Ping [Q]', 'Deep Array [Q]', 'Ark Seeker [Q]', 'Abyssal Seer [Q]', 'Omniscan [Q]'],
    desc: 'Press Q to scan through solid rock for buried vaults/veins and reveal hidden Rogue Meteorites & Arks in space!',
    stat: (lv) => lv === 0 ? 'Locked' : `${8 + lv * 4}m rock · ${['', 'Monoliths', 'Rogue Meteors', 'Stargrave Ark', 'Singularity Core', 'Full-World Scan'][lv]}`,
  },
  breacher: {
    id: 'breacher', name: 'Seismic Breacher', category: 'equipment',
    min: 0, max: 5,
    costs: [0, 260, 1050, 3400, 10500, 31000],
    tierNames: ['Not installed', 'Plasma Charges [F]', 'Heavy Breacher [F]', 'Core Cracker [F]', 'Auto-Loader [F]', 'Nova Breacher [F]'],
    desc: 'Press F underground to shatter Sealed Precursor Vaults and blast huge pockets! Lv 4+ reloads charges at your Rocket Hatch.',
    stat: (lv) => lv === 0 ? 'Locked' : `${maxCharges(lv)} charges${lv >= 4 ? ' · Hatch reload' : ''}`,
  },
  jetpack: {
    id: 'jetpack', name: 'Exo-Jetpack & Lift', category: 'equipment',
    min: 1, max: 6,
    costs: [0, 0, 190, 680, 2100, 6400, 18500],
    tierNames: ['', 'Hop Thruster', 'Boost Pack', 'Vector Lift', 'Zero-G Wing', 'Gravity Harness', 'Aether Wings'],
    desc: 'Stronger vertical flight, faster movement, and effortless climbs out of deep subterranean mines.',
    stat: (lv) => `${Math.round(100 + (lv - 1) * 42)}% thrust & battery`,
  },
  magnet: {
    id: 'magnet', name: 'Magnetic Ore Beam', category: 'equipment',
    min: 0, max: 5,
    costs: [0, 240, 880, 2750, 8400, 24000],
    tierNames: ['Close pickup', 'Tractor Coil', 'Graviton Pull', 'Resonance Beam', 'Vortex Tether', 'Singularity Siphon'],
    desc: 'Pulls loose gems across wider distances and boosts chance of double-ore refined drops!',
    stat: (lv) => lv === 0 ? 'Close pickup' : `${(1.8 + lv * 1.15).toFixed(1)}m pull · +${lv * 10}% bonus ore`,
  },
  reach: {
    id: 'reach', name: 'Bore-Beam Extender', category: 'equipment',
    min: 0, max: 4,
    costs: [0, 340, 1300, 4400, 14500],
    tierNames: ['Short range', 'Focused Lens', 'Telescopic Beam', 'Chain Cleaver', 'Prismatic Cleaver'],
    desc: 'Extends click/tap drilling range across caverns; Lv 3+ automatically cleaves adjacent ore veins on break!',
    stat: (lv) => lv === 0 ? '1.8m range' : `${(1.8 + lv * 0.72).toFixed(1)}m reach${lv >= 3 ? ' · Chain ore cleave!' : ''}`,
  },
  lamp: {
    id: 'lamp', name: 'Exo-Lamp & Optics', category: 'equipment',
    min: 0, max: 4,
    costs: [0, 250, 960, 3100, 9800],
    tierNames: ['Standard Lamp', 'Halogen Flood', 'Arc Spotlight', 'Crystal Beacon', 'Solar Visor'],
    desc: 'Dramatically expands 3D underground lighting radius, revealing deep tunnels and veins from further away!',
    stat: (lv) => `${(3.6 + lv * 1.15).toFixed(1)}m headlamp sight`,
  },
});

// ---- PROSPECTOR RANKS (10 Milestones for strong sense of progression!) ----
export const RANKS = Object.freeze([
  { level: 1,  title: 'Rookie Hopper',       earned: 0 },
  { level: 2,  title: 'Belt Prospector',     earned: 350 },
  { level: 3,  title: 'Crater Driller',      earned: 1200 },
  { level: 4,  title: 'Vein Hunter',         earned: 3500 },
  { level: 5,  title: 'Deep Core Miner',     earned: 9500 },
  { level: 6,  title: 'Vault Breacher',      earned: 22000 },
  { level: 7,  title: 'Meteor Chaser',       earned: 50000 },
  { level: 8,  title: 'Frontier Captain',    earned: 115000 },
  { level: 9,  title: 'Mythic Excavator',    earned: 250000 },
  { level: 10, title: 'Starbore Sovereign',  earned: 550000 },
]);

export function rankForEarnings(lifetimeEarned) {
  let cur = RANKS[0];
  let next = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (lifetimeEarned >= RANKS[i].earned) {
      cur = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const pct = next
    ? Math.max(0, Math.min(100, Math.round(((lifetimeEarned - cur.earned) / (next.earned - cur.earned)) * 100)))
    : 100;
  return { current: cur, next, pct };
}

// ---- 3-SLIDE INTERACTIVE TUTORIAL INTRODUCTION BRIEFING ----
export const TUTORIAL_INTRO_SLIDES = Object.freeze([
  {
    id: 'loop',
    stepLabel: '1 / 3 · THE CORE LOOP',
    title: 'Welcome to the Starbore Frontier',
    lead: 'You command an independent mining rocket in a six-ring asteroid belt. Every expedition follows one rewarding four-stage loop:',
    cards: [
      {
        badge: '01 · FLY & CHART',
        title: 'Pilot Your Rocket into the Belt',
        desc: 'Launch from an orbital base and steer toward asteroids, comets, and meteorites—watching your FUEL gauge for the round trip.',
      },
      {
        badge: '02 · LAND & BORE',
        title: 'Excavate Rare Subterranean Ores',
        desc: 'Touch down on the surface pad and drill deep into 3D rock strata to collect glowing mineral crystals into your Suit PACK.',
      },
      {
        badge: '03 · HAUL & SELL',
        title: 'Load the Hatch & Cash In',
        desc: 'Jetpack back up to your open Rocket Hatch to fill your Cargo HOLD, then dock at a Market Base to sell for credits & contract bonuses.',
      },
      {
        badge: '04 · UPGRADE & EXPAND',
        title: 'Build an Unstoppable Deep-Core Ship',
        desc: 'Invest credits into 14 ship & mining upgrades to cut harder rock, fly to distant rings, and crack secret Precursor Vaults!',
      },
    ],
  },
  {
    id: 'mechanics',
    stepLabel: '2 / 3 · CONTROLS & MECHANICS',
    title: 'Flight, Drilling & Special Gear',
    lead: 'Master both open-space piloting and low-gravity cave excavation—with full keyboard, mouse, or touch controls:',
    cards: [
      {
        badge: 'SPACE FLIGHT',
        title: 'WASD / Arrows · Click Autopilot · [Shift] Boost',
        desc: 'Steer & thrust manually or click/tap any world (or Star Map [M]) for automatic flight. Press [E] when the approach ring glows to Land or Dock.',
      },
      {
        badge: '3D CAVERN MINING',
        title: 'Hold [S / ▼] to Drill · [Space / W] Jetpack',
        desc: 'Push into rock (or tap adjacent blocks) to bore tunnels. Your Suit PACK holds your current dive; step onto the golden Rocket Hatch to unload & recharge!',
      },
      {
        badge: 'DEEP SONAR [Q]',
        title: 'Scan Solid Stone & Deep Space',
        desc: 'Ping [Q] underground to reveal buried motherlodes, geodes & vaults through dark rock (loaned FREE during this Tutorial Mode!).',
      },
      {
        badge: 'BREACHERS [F] & HAZARDS',
        title: 'Shatter Vault Seals & Survive Extreme Worlds',
        desc: 'Arm Seismic Charges [F] to blast Precursor Vault doors, and upgrade Hazard Shielding before diving into molten, cryo, or irradiated cores.',
      },
    ],
  },
  {
    id: 'goals',
    stepLabel: '3 / 3 · GOALS & SECRETS',
    title: 'Your Expedition Goals Across 6 Rings',
    lead: 'Start as a Rookie Hopper at Outpost Solis and push outward toward the mythic Ring 6 Abyssal Rim:',
    cards: [
      {
        badge: '6 RINGS · 34 WORLDS',
        title: '5 Specialty Orbital Markets',
        desc: 'Match Metals to Foundry Vesta (+18%) & Bastion Kronos (+28%), and Gems/Exotics to Aether Exchange (+22%) & Voidwatch Spire (+35%).',
      },
      {
        badge: '14 QUESTS · 10 RANKS',
        title: 'Guided Campaign & Delivery Contracts',
        desc: 'Complete 14 milestone Frontier Quests and station Delivery Contracts to climb all 10 Prospector Ranks up to Void Sovereign.',
      },
      {
        badge: '12 PRECURSOR RELICS',
        title: 'Breach Ancient Sealed Vaults',
        desc: 'Locate and blast open hidden underground Precursor Vaults to recover 12 legendary relics—each granting +4% permanent drill speed & market value!',
      },
      {
        badge: '10 SECRET DISCOVERIES',
        title: 'Comets, Living Geodes & Wormhole Gates',
        desc: 'Intercept Golden Comets, detonate Volatile Plasma Cores, wake Overdrive Shrines, and link 3 zero-fuel Slipstream Wormhole Gates!',
      },
    ],
  },
]);

// ---- 7-STEP GETTING STARTED TUTORIAL ----
export const TUTORIAL_STEPS = Object.freeze([
  {
    step: 0,
    title: 'Take the Helm',
    mechanicTag: 'SPACE FLIGHT & FUEL',
    detail: 'Fly with WASD / Arrows (or click in space) toward Pebble Reach to the upper-right.',
    tip: 'Click Pebble Reach directly or tap Autopilot below—watch your FUEL bar at the top!',
    goalNote: 'Goal: Reach your first Ring 1 mining asteroid while conserving fuel for the return flight.',
    targetKind: 'body',
    targetId: 'pebble-reach',
    reward: 35,
  },
  {
    step: 1,
    title: 'Land on Pebble Reach',
    mechanicTag: 'ORBITAL APPROACH',
    detail: 'Approach Pebble Reach until the green landing ring glows, then press E (or click Land).',
    tip: 'Your rocket sets down automatically with hydraulic legs and opens its Cargo Hatch.',
    goalNote: 'Goal: Every asteroid, comet & meteorite has its own rock hardness, rare ores, and buried secrets.',
    targetKind: 'body',
    targetId: 'pebble-reach',
    reward: 45,
  },
  {
    step: 2,
    title: 'Dig for Rare Minerals',
    mechanicTag: 'DRILLING, SUIT PACK & SONAR [Q]',
    detail: 'Hold S / Down (or click adjacent blocks) to drill down and collect 3 glowing minerals into your Suit Pack.',
    tip: 'Your Suit Pack fills up as you mine—and in Tutorial Mode, press [Q] to test Training Sonar through solid rock!',
    goalNote: 'Goal: Chain rapid ore pickups to ignite VEIN FEVER bonus multipliers and uncover buried chambers.',
    targetKind: 'dig',
    targetId: null,
    reward: 60,
  },
  {
    step: 3,
    title: 'Haul Ore Back to Your Rocket',
    mechanicTag: 'JETPACK & HATCH TRANSFER',
    detail: 'Hold Space / W (Jetpack) to fly back up to your parked Rocket Hatch and load your ore into the Rocket Hold.',
    tip: 'Stepping near the open golden hatch automatically transfers your PACK → HOLD & recharges your suit.',
    goalNote: 'Goal: Make multiple quick pack dives to fill your larger Rocket Cargo Hold before launching!',
    targetKind: 'rocket',
    targetId: null,
    reward: 60,
  },
  {
    step: 4,
    title: 'Launch & Dock at Outpost Solis',
    mechanicTag: 'RETURN NAVIGATION & DOCKING',
    detail: 'Press E near the rocket to Board & Launch, fly back to Outpost Solis, and press E to Dock.',
    tip: 'Follow the gold Outpost Solis beacon arrow (or click Autopilot → Outpost Solis)!',
    goalNote: 'Goal: Always keep enough fuel to reach one of the 5 orbital Market Bases (or use Distress Tow if stranded).',
    targetKind: 'station',
    targetId: 'solis',
    reward: 70,
  },
  {
    step: 5,
    title: 'Sell Your First Haul',
    mechanicTag: 'MINERAL MARKET & CONTRACTS',
    detail: 'In the Outpost Solis Mineral Market, click Sell All Cargo to earn credits!',
    tip: 'Watch for HOT +32% demand bonuses—and match ores to active Contracts for big bonus payouts.',
    goalNote: 'Goal: Outer bases pay up to +35% specialty bonuses on Metals, Gems, and Ring 6 Exotics!',
    targetKind: 'station',
    targetId: 'solis',
    reward: 80,
  },
  {
    step: 6,
    title: 'Install Your First Upgrade',
    mechanicTag: 'SHIPYARD & 14 UPGRADE TRACKS',
    detail: 'Open the Shipyard & Gear tab and purchase any upgrade (Fuel Tanks, Cargo Hold, or Drill)!',
    tip: 'Bigger Fuel Tanks reach Ring 2+; better Drills break harder strata; Sonar & Breachers crack secret vaults.',
    goalNote: 'Goal: Graduating unlocks 14 Frontier Campaign Quests leading all the way to Ring 6!',
    targetKind: 'station',
    targetId: 'solis',
    reward: 150,
  },
]);

// ---- 14-CHAPTER FRONTIER CAMPAIGN QUESTS (Post-Tutorial Progression!) ----
export const QUEST_CHAIN = Object.freeze([
  {
    id: 'q1-belt',
    title: 'Beyond the Inner Belt',
    detail: 'Upgrade Fuel Tanks to Lv 2+ and chart any Ring 2 (Mid Belt) world like Cobalt Spire or Slag Meteorite.',
    tip: 'Open Star Map [M] to see your green Fuel Reach ring expand after upgrading Fuel Tanks!',
    targetKind: 'body', targetId: 'cobalt-spire',
    reward: 260,
    check: (s) => s.upgrades.fuel >= 2 && s.discovered.some((id) => (BODY_DATA[id]?.zone || 1) >= 2),
  },
  {
    id: 'q2-vesta',
    title: 'Smelter Alliance',
    detail: 'Fly northeast to Foundry Vesta in Ring 2 and dock to open the Metals Market (+18% Metals).',
    tip: 'Docking at distant bases lets you sell & refuel locally without flying all the way back to Solis.',
    targetKind: 'station', targetId: 'vesta',
    reward: 360,
    check: (s) => s.discoveredStations.includes('vesta'),
  },
  {
    id: 'q3-carbide',
    title: 'Carbide Breakthrough',
    detail: 'Upgrade Mining Drill to Lv 2 (Carbide Bore) and mine at least 18 total minerals.',
    tip: 'Drill Lv 2 breaks Dense Basalt, unlocking Cobaltum and Solar Gold veins!',
    targetKind: 'body', targetId: 'gilded-shard',
    reward: 480,
    check: (s) => s.upgrades.drill >= 2 && s.mineralsMined >= 18,
  },
  {
    id: 'q4-sonar',
    title: 'Eyes Through Stone',
    detail: 'Install the Deep Sonar Scanner (Lv 1+) at any Shipyard and fire a Sonar ping [Q].',
    tip: 'Press Q underground to illuminate buried motherlodes & secret vaults right through solid rock!',
    targetKind: 'station', targetId: 'solis',
    reward: 620,
    check: (s) => s.upgrades.scanner >= 1,
  },
  {
    id: 'q5-vault',
    title: 'Crack the Precursor Seal',
    detail: 'Buy the Seismic Breacher (Lv 1+) and blast open your first Sealed Precursor Vault [F]!',
    tip: 'Pebble Reach and Dusty Hollow both hide sealed vaults—look for glowing brass-and-cyan doors!',
    targetKind: 'body', targetId: 'dusty-hollow',
    reward: 900,
    check: (s) => s.vaultsOpened >= 1,
  },
  {
    id: 'q6-relic',
    title: 'Relic Hunter',
    detail: 'Recover your first Legendary Precursor Relic from inside a breached vault (try Dusty Hollow or Shattered Arch).',
    tip: 'Check the Codex [C] to see which rings hide all 12 Precursor Relics!',
    targetKind: 'body', targetId: 'dusty-hollow',
    reward: 1200,
    check: (s) => s.artifacts.length >= 1,
  },
  {
    id: 'q7-helios',
    title: 'The Crystal Exchange',
    detail: 'Upgrade Fuel Tanks to Lv 3+ and dock at Aether Exchange northwest in Ring 3 (+22% Gems).',
    tip: 'Installing a Solar Fuel Scoop regenerates fuel while coasting on long flights!',
    targetKind: 'station', targetId: 'helios',
    reward: 1700,
    check: (s) => s.discoveredStations.includes('helios'),
  },
  {
    id: 'q8-hazards',
    title: 'Thermal & Cryo Suit',
    detail: 'Upgrade Hazard Shielding to Lv 2+ and chart a hazardous Comet or Meteorite (Frostveil Comet, Slag Meteorite, or Emberwake).',
    tip: 'Hazard pockets guard the richest deep crystal veins—match your Shield Lv to the body hazard tier.',
    targetKind: 'body', targetId: 'cryo-comet',
    reward: 2300,
    check: (s) => s.upgrades.shield >= 2 && s.discovered.some((id) => BODY_DATA[id]?.hazard !== 'none'),
  },
  {
    id: 'q9-deep',
    title: 'Deep Core Expedition',
    detail: 'Reach 72m depth underground and upgrade Mining Drill to Lv 4 (Plasma Lance) or higher.',
    tip: 'Upgrade Exo-Jetpack and Exo-Lamp so deep cavern dives feel effortless and bright!',
    targetKind: 'body', targetId: 'prism-geode',
    reward: 3200,
    check: (s) => s.deepestDepth >= 18 && s.upgrades.drill >= 4,
  },
  {
    id: 'q10-meteor',
    title: 'Meteorite Drift',
    detail: 'Venture into Ring 4 (Meteorite Drift) and chart a blazing outer meteorite (Cinder Meteorite, Obsidian Fang, or Pyroclast VII).',
    tip: 'Install the Onboard Ore Refinery to boost ALL mineral sale payouts up to +70%!',
    targetKind: 'body', targetId: 'cinder-meteor',
    reward: 4500,
    check: (s) => s.discovered.some((id) => (BODY_DATA[id]?.zone || 1) >= 4 && BODY_DATA[id]?.kind === 'meteorite'),
  },
  {
    id: 'q11-stealth',
    title: 'Ghost Signals in Space',
    detail: 'Upgrade Deep Sonar to Lv 2+ and chart a stealth Monolith or Rogue Meteorite (Monolith IX, Derelict Husk, or Eclipse Crown).',
    tip: 'Fire Deep Sonar [Q] while flying in space to reveal stealth targets on your Star Map!',
    targetKind: 'body', targetId: 'monolith-nine',
    reward: 6500,
    check: (s) => s.upgrades.scanner >= 2 && s.discovered.some((id) => (BODY_DATA[id]?.hiddenScanner || 0) >= 1),
  },
  {
    id: 'q12-kronos',
    title: 'Citadel of the Outer Rim',
    detail: 'Fly southeast into Ring 5 and dock at Bastion Kronos (+28% Metals & Heavy Ores).',
    tip: 'Subspace Warp Drive lets you jump straight back to any discovered base from the Star Map [M]!',
    targetKind: 'station', targetId: 'kronos',
    reward: 9500,
    check: (s) => s.discoveredStations.includes('kronos'),
  },
  {
    id: 'q13-abyssal',
    title: 'Threshold of the Abyss',
    detail: 'Dock at Voidwatch Spire in Ring 6 (+35% Exotics) and upgrade Mining Drill to Lv 6+ to cut Starsteel & Voidium.',
    tip: 'Ring 6 meteorites hold Voidium Shards and Astral Diamonds worth over 11,000 cr each!',
    targetKind: 'station', targetId: 'voidwatch',
    reward: 16000,
    check: (s) => s.discoveredStations.includes('voidwatch') && s.upgrades.drill >= 6,
  },
  {
    id: 'q14-sovereign',
    title: 'Legend of the Starbore',
    detail: 'Recover at least 6 Precursor Relics and amass 115,000+ lifetime credits earned.',
    tip: 'Upgrade Deep Sonar to Lv 4 to locate the final Singularity Meteorite in Ring 6!',
    targetKind: 'body', targetId: 'singularity-core',
    reward: 35000,
    check: (s) => s.artifacts.length >= 6 && s.lifetimeEarned >= 115000,
  },
]);

export const PROSPECTOR_TIPS = Object.freeze([
  'Sell Metals at Foundry Vesta (+18%) or Bastion Kronos (+28%), and Gems at Aether Exchange (+22%) or Voidwatch Spire (+35%)!',
  'Install the Onboard Ore Refinery to passively boost ALL mineral sale prices up to +70%!',
  'Press Q underground with Deep Sonar to expose hidden motherlodes, Living Geodes, and Sealed Vault doors right through dark rock.',
  'Press Q in open space with Deep Sonar Lv 1-4 to uncover hidden stealth Monoliths, Arks, Wormhole Gates, and Rogue Meteorites!',
  'Chain ore pickups quickly underground to ignite VEIN FEVER (up to ×5) for escalating bonus crystal drops!',
  'Drill pulsing crimson Volatile Plasma Cores carefully — they explode after 0.9s, shattering tough rock around them in huge chain blasts!',
  'Watch for streaking Golden Comets and blinking Salvage Pods in space for instant rare ore jackpots, credits, and fuel surges!',
  'Awaken all 3 ancient Slipstream Wormhole Gates in Rings 2, 4, and 6 for ZERO-FUEL instant fast-travel across the entire Belt!',
  'Every Secret Discovery & Precursor Relic grants PERMANENT ship & drill mastery bonuses (check the Secrets & Perks tab in Codex [C])!',
  'Seismic Breacher Lv 4+ reloads charges at your Rocket Hatch, and Bore-Beam Extender Lv 3+ chain-cleaves adjacent ore veins!',
]);

// ---- 3 ANCIENT SLIPSTREAM WORMHOLE GATES (Zero-fuel secret shortcuts!) ----
export const WORMHOLE_DATA = Object.freeze({
  'wormhole-alpha': {
    id: 'wormhole-alpha',
    name: 'Slipstream Gate Alpha',
    ring: 2,
    x: -1760,
    y: 1080,
    radius: 74,
    color: '#5ef2ff',
    accent: '#ffd86b',
    reward: 450,
    desc: 'Ancient Precursor ring gate drifting in Ring 2 southwest of Solis.',
  },
  'wormhole-beta': {
    id: 'wormhole-beta',
    name: 'Slipstream Gate Beta',
    ring: 4,
    x: 3780,
    y: -2520,
    radius: 80,
    color: '#c978ff',
    accent: '#63ffea',
    reward: 1600,
    desc: 'High-energy wormhole ring hidden in the Ring 4 Meteorite Drift.',
  },
  'wormhole-omega': {
    id: 'wormhole-omega',
    name: 'Slipstream Gate Omega',
    ring: 6,
    x: -5120,
    y: -5780,
    radius: 88,
    color: '#ff965a',
    accent: '#7dfff2',
    reward: 6500,
    desc: 'Colossal Precursor nexus gate at the Abyssal Rim. Awakening all 3 gates reveals The Chrono Sanctuary!',
  },
});

// ---- 10 SECRET COSMIC DISCOVERIES (Permanent Mastery Perks!) ----
export const SECRET_DATA = Object.freeze({
  'solis-hidden-cache': {
    id: 'solis-hidden-cache',
    name: 'Drifting Salvage Pod',
    ring: 1,
    reward: 220,
    color: '#ffd26b',
    hint: 'Spot a blinking amber Supply Pod drifting in space and fly close to crack it open!',
    desc: 'Cracked open a drifting derelict supply pod in space for emergency salvage.',
  },
  'first-geode': {
    id: 'first-geode',
    name: 'Living Crystal Geode',
    ring: 1,
    reward: 280,
    color: '#e58cff',
    hint: 'Dig deep underground until you break into a shimmering hollow Crystal Geode cavern!',
    desc: 'Broke into a radiant hollow Crystal Geode motherlode bursting with rare gems.',
  },
  'plasma-chain': {
    id: 'plasma-chain',
    name: 'Volatile Core Detonation',
    ring: 1,
    reward: 320,
    color: '#ff5268',
    hint: 'Drill a pulsing crimson Volatile Plasma Core embedded in underground rock and stand back!',
    desc: 'Triggered an underground Volatile Plasma Core explosion, blasting open surrounding strata.',
  },
  'golden-comet': {
    id: 'golden-comet',
    name: 'Golden Comet Chaser',
    ring: 1,
    reward: 420,
    color: '#ffe46b',
    hint: 'Watch for a streaking Blazing Golden Comet alert in space and intercept it before it escapes!',
    desc: 'Intercepted a fleeting Blazing Golden Comet mid-flight for a rare mineral windfall.',
  },
  'black-box': {
    id: 'black-box',
    name: 'Lost Prospector Black-Box',
    ring: 1,
    reward: 350,
    color: '#ffb454',
    hint: 'Excavate a buried brass Prospector Time-Capsule hidden inside an asteroid cavern.',
    desc: 'Recovered an encrypted frontier Black-Box containing ancient coordinates and credits.',
  },
  'fever-master': {
    id: 'fever-master',
    name: 'Vein Fever Legend',
    ring: 1,
    reward: 400,
    color: '#ff9638',
    hint: 'Mine glowing mineral veins rapidly back-to-back to reach a ×5 VEIN FEVER combo streak!',
    desc: 'Hit a blazing ×5 Vein Fever combo streak underground!',
  },
  'ancient-shrine': {
    id: 'ancient-shrine',
    name: 'Precursor Overdrive Shrine',
    ring: 2,
    reward: 750,
    color: '#63ffea',
    hint: 'Tunnel below 55m on a Ring 2+ world (or Dusty Hollow) to discover a glowing Ancient Overdrive Shrine.',
    desc: 'Activated a buried Precursor Overdrive Shrine for 2× turbo drilling & double ore drops!',
  },
  'wormhole-alpha': {
    id: 'wormhole-alpha',
    name: 'Slipstream Gate Alpha',
    ring: 2,
    reward: 450,
    color: '#5ef2ff',
    hint: 'Explore southwest in Ring 2 (around -1760, 1080) to awaken an ancient dormant Wormhole Gate!',
    desc: 'Awakened the Ring 2 Precursor Wormhole Gate for zero-fuel slipstream jumps.',
  },
  'wormhole-beta': {
    id: 'wormhole-beta',
    name: 'Slipstream Gate Beta',
    ring: 4,
    reward: 1600,
    color: '#c978ff',
    hint: 'Venture northeast into Ring 4 (around 3780, -2520) to awaken the second Wormhole Gate!',
    desc: 'Linked Ring 4 into the ancient zero-fuel Slipstream Wormhole Network.',
  },
  'wormhole-omega': {
    id: 'wormhole-omega',
    name: 'Slipstream Gate Omega',
    ring: 6,
    reward: 6500,
    color: '#ff965a',
    hint: 'Push deep into Ring 6 northwest (around -5120, -5780) to complete the Slipstream Network!',
    desc: 'Awakened the Abyssal Wormhole Nexus — unveiling the secret Chrono Sanctuary!',
  },
});

export const BLACK_BOX_LOGS = Object.freeze([
  'LOG #04: "A giant spinning brass ring hummed southwest in Ring 2 (-1760, 1080). My thrusters died before I could wake it..."',
  'LOG #11: "Never drill a glowing crimson Plasma Core from point-blank! Tap it, jet back, and watch it crack open Titanium for free!"',
  'LOG #19: "The Golden Comets run on wild orbits—intercept one and its tail practically fills your hold with Ring-tier gems!"',
  'LOG #27: "Found a shimmering hollow crystal cavern at 60m—an entire Living Geode! My sonar ping lit it up like a cathedral."',
  'LOG #33: "Rumor at Aether Exchange says unlocking 3 belt secrets reveals the Phantom Geode hiding southeast in Ring 3..."',
  'LOG #42: "Deep below 55m, a Precursor Obelisk supercharged my drill to twice its output. Felt like slicing butter!"',
  'LOG #51: "Saw a violet Wormhole Gate pulsing northeast in Ring 4 (3780, -2520). Linked straight back to Alpha with zero fuel!"',
  'LOG #68: "Awaken all three Slipstream Gates and the Precursor Chrono Sanctuary will unmask itself out in Ring 6..."',
]);

export function masteryBonuses(state) {
  const relicCount = state?.artifacts?.length || 0;
  const secretCount = state?.secrets?.length || 0;
  return {
    relicCount,
    secretCount,
    drillSpeedMult: 1 + relicCount * 0.04,
    relicSalePct: relicCount * 4,
    secretOreChance: secretCount * 0.05,
    thrustSpeedMult: 1 + secretCount * 0.05,
    resonanceMagnet: secretCount >= 3,
    hyperFever: secretCount >= 6,
    crownAura: secretCount >= 10,
  };
}

export function refineryBonusPct(level) {
  return [0, 10, 22, 36, 52, 70][level] || 0;
}

export function scoopRate(level) {
  return [0, 1.4, 2.8, 4.5, 6.5, 9.0][level] || 0;
}

export function nextUpgradeCost(id, currentLevel) {
  const def = UPGRADE_DATA[id];
  if (!def || currentLevel >= def.max) return null;
  return def.costs[currentLevel + 1];
}

export function thrusterStats(level) {
  const lv = Math.max(1, Math.min(10, level || 1));
  return {
    maxSpeed: 235 + (lv - 1) * 52,
    accel: 340 + (lv - 1) * 74,
    boostMult: 1.55 + (lv - 1) * 0.06,
    burnRate: 6.0 * (1 - Math.min(0.64, (lv - 1) * 0.07)),
    drag: 1.35,
  };
}

export function drillStats(level, reachLevel = 0) {
  const lv = Math.max(1, Math.min(10, level || 1));
  const rLv = Math.max(0, Math.min(4, reachLevel || 0));
  return {
    power: 1.2 + (lv - 1) * 0.68,
    maxHardness: Math.min(8, lv),
    reach: 1.8 + rLv * 0.72 + Math.min(0.6, (lv - 1) * 0.08),
    cleaveOre: rLv >= 3,
    cleaveCount: rLv >= 4 ? 2 : rLv >= 3 ? 1 : 0,
    bonusChance: [0, 0, 0, 0, 0, 0, 0.15, 0.25, 0.35, 0.48, 0.65][lv] || 0,
  };
}

export function jetpackStats(level) {
  const lv = Math.max(1, Math.min(6, level || 1));
  return {
    thrust: 25 + (lv - 1) * 6.0,
    maxFuel: 100 + (lv - 1) * 44,
    burn: Math.max(12, 34 - (lv - 1) * 4),
    regen: 50 + (lv - 1) * 18,
    walkSpeed: 5.7 + (lv - 1) * 0.58,
  };
}

export function lampRadius(level) {
  const lv = Math.max(0, Math.min(4, level || 0));
  return 3.6 + lv * 1.15;
}

export function stationPrices(stationId, marketSeed = 1, refineryLv = 0, extraBonusPct = 0, surgeMineral = null) {
  const station = STATION_DATA[stationId] || STATION_DATA.solis;
  const pool = station.featuredPool;
  const featuredId = pool[Math.abs(marketSeed * 7 + STATIONS.indexOf(station.id) * 3) % pool.length];
  const refMult = 1 + (refineryBonusPct(refineryLv) + extraBonusPct) / 100;
  const prices = {};
  for (const id of MINERALS) {
    const m = MINERAL_DATA[id];
    let mult = 1;
    const isSpecialty = !!(
      station.bonusCat &&
      (m.cat === station.bonusCat ||
        (station.bonusCat === 'gem' && m.cat === 'exotic') ||
        (station.bonusCat === 'metal' && m.id === 'solarite'))
    );
    if (isSpecialty) mult += station.bonusRate;
    const wave = (((marketSeed * 13 + MINERALS.indexOf(id) * 17 + STATIONS.indexOf(station.id) * 5) % 11) - 5) * 0.02;
    mult += wave;
    if (id === featuredId) mult += 0.32;
    const isSurge = !!(surgeMineral && id === surgeMineral);
    if (isSurge) mult += 0.80;
    prices[id] = {
      unit: Math.max(10, Math.round(m.price * mult * refMult)),
      featured: id === featuredId,
      specialty: isSpecialty,
      surge: isSurge,
      deltaPct: Math.round((mult * refMult - 1) * 100),
    };
  }
  return { featuredId, prices };
}

export function nearestStation(x, y, allowedIds = STATIONS) {
  let best = STATION_DATA.solis;
  let bestDist = Infinity;
  for (const id of allowedIds) {
    const s = STATION_DATA[id];
    if (!s) continue;
    const d = Math.hypot(x - s.x, y - s.y);
    if (d < bestDist) {
      bestDist = d;
      best = s;
    }
  }
  return { station: best, dist: bestDist };
}

export function generateContract(state) {
  const drillLv = state.upgrades.drill;
  const fuelLv = state.upgrades.fuel;
  const done = state.contractsDone || 0;
  const maxZone = Math.min(6, Math.max(1, Math.ceil(fuelLv * 0.72)));
  const pool = MINERALS.filter((id) => {
    const m = MINERAL_DATA[id];
    return m.minDrill <= drillLv && m.zone <= maxZone;
  });
  const usable = pool.length ? pool : ['iron', 'copper', 'quartz'];
  const mineral = usable[(done * 3 + state.marketSeed) % usable.length];
  const m = MINERAL_DATA[mineral];
  const cap = cargoCapacity(state.upgrades.cargo);
  const target = Math.max(4, Math.min(Math.floor(cap * 0.75), 5 + Math.floor(done * 1.6)));
  const knownStations = state.discoveredStations?.length ? state.discoveredStations : ['solis'];
  const station = knownStations[(done + 1) % knownStations.length];
  const reward = Math.min(2_000_000, Math.round(m.price * target * 0.68 + 110 + done * 45));
  return { mineral, target, progress: 0, reward, station };
}

export const ALL_BODIES = BODIES.map((id) => BODY_DATA[id]);
export const ALL_STATIONS = STATIONS.map((id) => STATION_DATA[id]);
export const ALL_ARTIFACTS = ARTIFACTS.map((id) => ARTIFACT_DATA[id]);
export const ALL_SECRETS = SECRETS.map((id) => SECRET_DATA[id]);
export const ALL_WORMHOLES = WORMHOLES.map((id) => WORMHOLE_DATA[id]);
export const ALL_UPGRADES = Object.values(UPGRADE_DATA);
