// Keystone — 18-Commission Architectural Campaign, Sandbox Presets & Procedural Contracts

import { unlockedForClearedCount } from './progress.js';

export const CHAPTERS = Object.freeze([
  { id: 1, name: 'Timber Valley', subtitle: 'Creeks, Cottages & Stone Arches', biome: 'meadow', range: [1, 4] },
  { id: 2, name: 'Harbor & Canyon', subtitle: 'Suspension Bays, Lighthouses & Cliffs', biome: 'harbor', range: [5, 9] },
  { id: 3, name: 'Kinetic Works', subtitle: 'Rockslides, Drawbridges, Cranes & Quakes', biome: 'canyon', range: [10, 14] },
  { id: 4, name: 'Master Architect', subtitle: 'Twin Channels, Sky-Pavilions & Mega-Spans', biome: 'alpine', range: [15, 18] },
]);

// Helper to build clean blueprint hint structures ({ joints: [{x,y,split?}], members: [[i,j,mat,hydro?]] })
function hintSpec(points, edges) {
  return {
    joints: points.map(([x, y, split = false], idx) => ({ id: idx + 1, x, y, split })),
    members: edges.map(([a, b, mat, hydro = 0]) => ({ a, b, mat, hydro })),
  };
}

export const CAMPAIGN_LEVELS = Object.freeze([
  // =========================================================================
  // CHAPTER 1: TIMBER VALLEY (L1 - L4)
  // =========================================================================
  {
    id: 1,
    chapter: 1,
    biome: 'meadow',
    kind: 'bridge',
    title: 'Whispering Creek',
    subtitle: 'Triangulated Timber Footbridge',
    brief: 'Connect the two creek banks with Timber Plank Decks, then brace them with Pine Timber triangles so the Village Coupe crosses safely.',
    tip: 'Triangles never flop! Place 3 Deck planks across y=0, add top nodes at y=1.5, and connect Pine Timber diagonals.',
    budget: 2050,
    symmetryX: 0,
    waterY: -1.5,
    bounds: { minX: -6, maxX: 6, minY: -2.5, maxY: 5.5 },
    groundBlocks: [
      { x1: -11, x2: -3, yTop1: 0, yTop2: 0, yBot: -4, style: 'grass', roadTop: true },
      { x1: 3, x2: 11, yTop1: 0, yTop2: 0, yBot: -4, style: 'grass', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -3, y: 0, kind: 'abutment' },
      { id: 2, x: 3, y: 0, kind: 'abutment' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [
      { id: 'v1', type: 'coupe', startX: -5.2, startY: 0, targetX: 4.8, dir: 1, phase: 0 },
    ],
    phases: [{ kind: 'vehicle', label: 'Coupe Crossing' }],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 9.0,
    hint: hintSpec(
      [
        [-3, 0], [-1, 0], [1, 0], [3, 0],
        [-2, 1.5], [0, 1.5], [2, 1.5],
      ],
      [
        [1, 2, 'deck'], [2, 3, 'deck'], [3, 4, 'deck'],
        [1, 5, 'wood'], [5, 2, 'wood'],
        [2, 6, 'wood'], [6, 3, 'wood'],
        [3, 7, 'wood'], [7, 4, 'wood'],
        [5, 6, 'wood'], [6, 7, 'wood'],
      ]
    ),
  },

  {
    id: 2,
    chapter: 1,
    biome: 'meadow',
    kind: 'house',
    title: 'Meadow A-Frame Cottage',
    subtitle: 'Cozy Timber Homestead vs. Autumn Gale',
    brief: 'Frame a Ground Floor Deck over the Homestead Hearth and pitch a sturdy triangulated Pine Timber roof above it to weather an Autumn Gale!',
    tip: 'Lay Deck planks across the foundation pins (y=0), frame walls & cross-braces up to y=2, and pitch a peaked A-frame roof to y=3.5.',
    budget: 3150,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -6, maxX: 6, minY: -0.5, maxY: 6.5 },
    groundBlocks: [
      { x1: -11, x2: 11, yTop1: 0, yTop2: 0, yBot: -4, style: 'grass', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -3, y: 0, kind: 'pad' },
      { id: 2, x: -1, y: 0, kind: 'pad' },
      { id: 3, x: 1, y: 0, kind: 'pad' },
      { id: 4, x: 3, y: 0, kind: 'pad' },
    ],
    zones: [
      {
        id: 'hearth',
        label: 'Homestead Hearth',
        style: 'hearth',
        x: 0,
        y: 1.0,
        w: 3.6,
        h: 1.8,
        loadMass: 42,
        requireDeck: true,
        requireRoof: true,
      },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Autumn Gale Test' }],
    hazards: {
      wind: { vx: 16, gust: 8, label: 'Autumn Gale (24 m/s)' },
      snow: null,
      quake: null,
      boulders: [],
    },
    simDuration: 6.0,
    hint: hintSpec(
      [
        [-3, 0], [-1, 0], [1, 0], [3, 0],
        [-2.5, 2], [0, 2], [2.5, 2],
        [0, 3.5],
      ],
      [
        [1, 2, 'deck'], [2, 3, 'deck'], [3, 4, 'deck'],
        [1, 5, 'wood'], [2, 5, 'wood'], [2, 6, 'wood'], [3, 6, 'wood'], [3, 7, 'wood'], [4, 7, 'wood'],
        [5, 6, 'deck'], [6, 7, 'deck'],
        [5, 8, 'wood'], [6, 8, 'wood'], [7, 8, 'wood'],
      ]
    ),
  },

  {
    id: 3,
    chapter: 1,
    biome: 'meadow',
    kind: 'bridge',
    unlocksMaterial: 'stone',
    title: 'Quarry Gorge Arch',
    subtitle: 'New Material: Cut Stone Masonry',
    brief: 'Cut Stone has 3.6× compression strength! Spring a compression arch from the lower gorge ledges to carry the Artisan Camper Van across.',
    tip: 'Curve Cut Stone segments upward from the lower (-4, -2) and (4, -2) rock ledges under your Deck so vehicle weight presses the stones into compression!',
    budget: 3100,
    symmetryX: 0,
    waterY: -3.2,
    bounds: { minX: -7, maxX: 7, minY: -3.5, maxY: 5.5 },
    groundBlocks: [
      { x1: -12, x2: -4, yTop1: 0, yTop2: 0, yBot: -5, style: 'rock', roadTop: true },
      { x1: 4, x2: 12, yTop1: 0, yTop2: 0, yBot: -5, style: 'rock', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -4, y: 0, kind: 'abutment' },
      { id: 2, x: 4, y: 0, kind: 'abutment' },
      { id: 3, x: -4, y: -2, kind: 'pin' },
      { id: 4, x: 4, y: -2, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [
      { id: 'v1', type: 'van', startX: -6.2, startY: 0, targetX: 5.8, dir: 1, phase: 0 },
    ],
    phases: [{ kind: 'vehicle', label: 'Camper Van Crossing' }],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 10.0,
    hint: hintSpec(
      [
        [-4, 0], [-2, 0], [0, 0], [2, 0], [4, 0],
        [-4, -2], [4, -2],
        [-2, -0.75], [0, -0.35], [2, -0.75],
      ],
      [
        [1, 2, 'deck'], [2, 3, 'deck'], [3, 4, 'deck'], [4, 5, 'deck'],
        [6, 8, 'stone'], [8, 9, 'stone'], [9, 10, 'stone'], [10, 7, 'stone'],
        [8, 2, 'stone'], [9, 3, 'stone'], [10, 4, 'stone'],
        [8, 1, 'wood'], [8, 3, 'stone'], [10, 3, 'stone'], [10, 5, 'wood'],
      ]
    ),
  },

  {
    id: 4,
    chapter: 1,
    biome: 'meadow',
    kind: 'house',
    title: 'Two-Story Alpine Chalet',
    subtitle: 'Multi-Story Stone & Timber House vs. Blizzard',
    brief: 'Build a two-story chalet supporting both the Ground Parlour and the Upper Sunroom Loft—with a steep pitched roof that sheds heavy Blizzard Snow!',
    tip: 'Use Cut Stone walls for the ground floor, Deck planks at y=0 and y=2, and pitch a steep A-frame roof (>30° slope) so snow slides right off!',
    budget: 5100,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -6.5, maxX: 6.5, minY: -0.5, maxY: 7.5 },
    groundBlocks: [
      { x1: -11, x2: 11, yTop1: 0, yTop2: 0, yBot: -4, style: 'snow', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -3, y: 0, kind: 'pad' },
      { id: 2, x: -1, y: 0, kind: 'pad' },
      { id: 3, x: 1, y: 0, kind: 'pad' },
      { id: 4, x: 3, y: 0, kind: 'pad' },
    ],
    zones: [
      { id: 'parlour', label: 'Ground Parlour', style: 'hearth', x: 0, y: 0.95, w: 4.4, h: 1.7, loadMass: 45, requireDeck: true, requireRoof: true },
      { id: 'loft', label: 'Upper Loft', style: 'loft', x: 0, y: 2.95, w: 3.6, h: 1.6, loadMass: 36, requireDeck: true, requireRoof: true },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Winter Blizzard Load' }],
    hazards: {
      wind: { vx: 10, gust: 5, label: 'Alpine Drift' },
      snow: { rate: 18, label: 'Heavy Blizzard Snowload' },
      quake: null,
      boulders: [],
    },
    simDuration: 6.5,
    hint: hintSpec(
      [
        [-3, 0], [-1, 0], [1, 0], [3, 0],
        [-3, 2], [-1, 2], [1, 2], [3, 2],
        [-2.2, 3.8], [0, 3.8], [2.2, 3.8],
        [0, 5.4],
      ],
      [
        [1, 2, 'deck'], [2, 3, 'deck'], [3, 4, 'deck'],
        [1, 5, 'stone'], [2, 6, 'stone'], [3, 7, 'stone'], [4, 8, 'stone'],
        [1, 6, 'wood'], [4, 7, 'wood'], [2, 7, 'wood'],
        [5, 6, 'deck'], [6, 7, 'deck'], [7, 8, 'deck'],
        [5, 9, 'stone'], [6, 9, 'wood'], [6, 10, 'wood'], [7, 10, 'wood'], [7, 11, 'wood'], [8, 11, 'stone'],
        [9, 10, 'wood'], [10, 11, 'wood'],
        [9, 12, 'wood'], [10, 12, 'wood'], [11, 12, 'wood'],
      ]
    ),
  },

  // =========================================================================
  // CHAPTER 2: HARBOR & CANYON (L5 - L9)
  // =========================================================================
  {
    id: 5,
    chapter: 2,
    biome: 'harbor',
    kind: 'bridge',
    unlocksMaterial: 'cable',
    title: 'Seagull Cove Suspension',
    subtitle: 'New Material: Braided Steel Cable',
    brief: 'Braided Steel Cables span up to 7 meters in pure tension! String cables from the tall shore pylons to suspend a smooth Harbor Deck.',
    tip: 'Lay a continuous Deck across y=0, then run long Steel Cables directly from the elevated (-5, 3.5) and (5, 3.5) tower anchors to your deck joints!',
    budget: 4850,
    symmetryX: 0,
    waterY: -1.8,
    bounds: { minX: -7.5, maxX: 7.5, minY: -2.5, maxY: 6.0 },
    groundBlocks: [
      { x1: -12, x2: -5, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
      { x1: 5, x2: 12, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -5, y: 0, kind: 'abutment' },
      { id: 2, x: 5, y: 0, kind: 'abutment' },
      { id: 3, x: -5, y: 3.5, kind: 'pin' },
      { id: 4, x: 5, y: 3.5, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [
      { id: 'v1', type: 'van', startX: -7.2, startY: 0, targetX: 6.8, dir: 1, phase: 0 },
    ],
    phases: [{ kind: 'vehicle', label: 'Harbor Van Crossing' }],
    hazards: { wind: { vx: 6, gust: 4, label: 'Sea Breeze' }, snow: null, quake: null, boulders: [] },
    simDuration: 10.5,
    hint: hintSpec(
      [
        [-5, 0], [-3, 0], [-1, 0], [1, 0], [3, 0], [5, 0],
        [-5, 3.5], [5, 3.5],
        [-2, 1.4], [0, 1.4], [2, 1.4],
      ],
      [
        [1, 2, 'deck'], [2, 3, 'deck'], [3, 4, 'deck'], [4, 5, 'deck'], [5, 6, 'deck'],
        [7, 2, 'cable'], [7, 3, 'cable'], [7, 9, 'cable'],
        [8, 5, 'cable'], [8, 4, 'cable'], [8, 11, 'cable'],
        [2, 9, 'wood'], [9, 3, 'wood'], [3, 10, 'wood'], [10, 4, 'wood'], [4, 11, 'wood'], [11, 5, 'wood'],
        [9, 10, 'wood'], [10, 11, 'wood'],
      ]
    ),
  },

  {
    id: 6,
    chapter: 2,
    biome: 'harbor',
    kind: 'tower',
    title: 'Cape Gale Lighthouse',
    subtitle: 'Guy-Wired Coastal Watchtower',
    brief: 'Raise a tall Lighthouse Watchtower supporting the Lantern Room 6 meters above the headland—and anchor it with Steel Guy-Wires against a 34 m/s Coastal Gale!',
    tip: 'Build a Cut Stone & Timber tower up the center, place a Deck floor at y=6 with a peaked lantern roof, and run Steel Cables out to the (-4.5, 0) & (4.5, 0) headland anchors!',
    budget: 6200,
    symmetryX: 0,
    waterY: -2.2,
    bounds: { minX: -6.5, maxX: 6.5, minY: -0.5, maxY: 9.5 },
    groundBlocks: [
      { x1: -6, x2: 6, yTop1: 0, yTop2: 0, yBot: -4, style: 'rock', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -4.5, y: 0, kind: 'pin' },
      { id: 2, x: -1.2, y: 0, kind: 'pad' },
      { id: 3, x: 1.2, y: 0, kind: 'pad' },
      { id: 4, x: 4.5, y: 0, kind: 'pin' },
    ],
    zones: [
      { id: 'lantern', label: 'Beacon Lantern Deck', style: 'lantern', x: 0, y: 6.2, w: 2.6, h: 1.5, loadMass: 34, requireDeck: true, requireRoof: true },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Coastal Gale Squall' }],
    hazards: {
      wind: { vx: 24, gust: 12, label: 'Coastal Squall (34 m/s)' },
      snow: null,
      quake: null,
      boulders: [],
    },
    simDuration: 6.5,
    hint: hintSpec(
      [
        [-4.5, 0], [-1.2, 0], [1.2, 0], [4.5, 0],
        [-1.15, 1.8], [1.15, 1.8],
        [-1.1, 3.6], [1.1, 3.6],
        [-1.1, 5.4], [1.1, 5.4],
        [-1.1, 6.9], [1.1, 6.9], [0, 7.8],
      ],
      [
        [2, 5, 'stone'], [3, 6, 'stone'], [5, 6, 'wood'], [2, 6, 'wood'], [3, 5, 'wood'],
        [5, 7, 'stone'], [6, 8, 'stone'], [7, 8, 'wood'], [5, 8, 'wood'], [6, 7, 'wood'],
        [7, 9, 'stone'], [8, 10, 'stone'], [9, 10, 'deck'], [7, 10, 'wood'], [8, 9, 'wood'],
        [9, 11, 'wood'], [10, 12, 'wood'], [11, 12, 'wood'], [9, 12, 'wood'],
        [11, 13, 'wood'], [12, 13, 'wood'],
        [1, 7, 'cable'], [1, 9, 'cable'], [4, 8, 'cable'], [4, 10, 'cable'],
      ]
    ),
  },

  {
    id: 7,
    chapter: 2,
    biome: 'canyon',
    kind: 'bridge',
    unlocksMaterial: 'steel',
    title: 'Ironwood Logging Trestle',
    subtitle: 'New Material: Riveted Steel Girder',
    brief: 'A heavy Timber Logging Truck needs to cross Redrock Canyon! Combine Riveted Steel Girders with a mid-canyon rock outcrop.',
    tip: 'Use Riveted Steel for your main Warren truss chords and diagonals, and brace down onto the canyon rock spire at (0, -2.5)!',
    budget: 8800,
    symmetryX: 0,
    waterY: -3.8,
    bounds: { minX: -8, maxX: 8, minY: -3.5, maxY: 5.5 },
    groundBlocks: [
      { x1: -13, x2: -6, yTop1: 0, yTop2: 0, yBot: -5, style: 'rock', roadTop: true },
      { x1: -1.1, x2: 1.1, yTop1: -2.5, yTop2: -2.5, yBot: -5, style: 'rock', roadTop: false },
      { x1: 6, x2: 13, yTop1: 0, yTop2: 0, yBot: -5, style: 'rock', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -6, y: 0, kind: 'abutment' },
      { id: 2, x: 0, y: -2.5, kind: 'pin' },
      { id: 3, x: 6, y: 0, kind: 'abutment' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [
      { id: 'v1', type: 'truck', startX: -8.2, startY: 0, targetX: 7.8, dir: 1, phase: 0 },
    ],
    phases: [{ kind: 'vehicle', label: 'Logging Truck Haul' }],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 12.0,
    hint: hintSpec(
      [
        [-6, 0], [-4, 0], [-2, 0], [0, 0], [2, 0], [4, 0], [6, 0],
        [0, -2.5],
        [-5, 1.8], [-3, 1.8], [-1, 1.8], [1, 1.8], [3, 1.8], [5, 1.8],
      ],
      [
        [1, 2, 'deck'], [2, 3, 'deck'], [3, 4, 'deck'], [4, 5, 'deck'], [5, 6, 'deck'], [6, 7, 'deck'],
        [8, 3, 'stone'], [8, 4, 'stone'], [8, 5, 'stone'],
        [1, 9, 'steel'], [9, 2, 'steel'], [2, 10, 'steel'], [10, 3, 'steel'], [3, 11, 'steel'], [11, 4, 'steel'],
        [4, 12, 'steel'], [12, 5, 'steel'], [5, 13, 'steel'], [13, 6, 'steel'], [6, 14, 'steel'], [14, 7, 'steel'],
        [9, 10, 'steel'], [10, 11, 'steel'], [11, 12, 'steel'], [12, 13, 'steel'], [13, 14, 'steel'],
      ]
    ),
  },

  {
    id: 8,
    chapter: 2,
    biome: 'canyon',
    kind: 'house',
    title: 'Fallingwater Cliff Villa',
    subtitle: 'Cantilevered Steel & Cable Luxury House',
    brief: 'Architect an iconic cliffside villa jutting 5 meters out over a canyon waterfall! Support both the Cliffside Study and the Suspended Overhang Lounge.',
    tip: 'Anchor into the cliff wall at (-5, 3.5) with Steel Cables pulling up and Cut Stone / Steel struts bracing out from (-2, -1.5)!',
    budget: 7300,
    symmetryX: null,
    waterY: -3.2,
    bounds: { minX: -6.5, maxX: 6.5, minY: -2.5, maxY: 7.0 },
    groundBlocks: [
      { x1: -12, x2: -2, yTop1: 0, yTop2: 0, yBot: -5, style: 'rock', roadTop: false },
      { x1: -12, x2: -5, yTop1: 3.5, yTop2: 3.5, yBot: 0, style: 'rock', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -5, y: 3.5, kind: 'pin' },
      { id: 2, x: -5, y: 0, kind: 'pad' },
      { id: 3, x: -2, y: 0, kind: 'pad' },
      { id: 4, x: -2, y: -1.8, kind: 'pin' },
    ],
    zones: [
      { id: 'study', label: 'Cliffside Study', style: 'hearth', x: -3.5, y: 1.0, w: 2.6, h: 1.7, loadMass: 38, requireDeck: true, requireRoof: true },
      { id: 'overhang', label: 'Waterfall Lounge', style: 'conservatory', x: 1.2, y: 1.0, w: 3.0, h: 1.7, loadMass: 46, requireDeck: true, requireRoof: true },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Cantilever & Canyon Gusts' }],
    hazards: {
      wind: { vx: -15, gust: 8, label: 'Updraft Canyon Gust' },
      snow: null,
      quake: null,
      boulders: [],
    },
    simDuration: 6.5,
    hint: hintSpec(
      [
        [-5, 3.5], [-5, 0], [-2, 0], [-2, -1.8],
        [-3.5, 0], [0.2, 0], [2.6, 0],
        [-3.5, 2.2], [-2, 2.2], [0.2, 2.2], [2.6, 2.2],
        [1.3, 3.3],
      ],
      [
        [2, 5, 'deck'], [5, 3, 'deck'], [3, 6, 'deck'], [6, 7, 'deck'],
        [4, 6, 'steel'], [3, 10, 'steel'], [6, 11, 'steel'],
        [2, 8, 'stone'], [5, 8, 'wood'], [3, 9, 'steel'], [6, 10, 'steel'], [7, 11, 'steel'],
        [1, 8, 'wood'], [1, 9, 'steel'], [8, 9, 'wood'], [9, 10, 'steel'], [10, 11, 'steel'],
        [1, 10, 'cable'], [1, 11, 'cable'], [1, 7, 'cable'],
        [10, 12, 'wood'], [11, 12, 'wood'],
      ]
    ),
  },

  {
    id: 9,
    chapter: 2,
    biome: 'harbor',
    kind: 'bridge',
    unlocksMaterial: 'concrete',
    title: 'Old Town Heavy Viaduct',
    subtitle: 'New Material: Reinforced Concrete',
    brief: 'A 24-Ton Quarry Hauler follows right behind the Village Coupe! Upgrade your roadbed to Reinforced Concrete slabs over sturdy piers.',
    tip: 'Reinforced Concrete slabs handle 3× the wheel load of timber decks! Combine Concrete road slabs with Stone compression arches or Steel trusses.',
    budget: 10800,
    symmetryX: 0,
    waterY: -2.4,
    bounds: { minX: -8.5, maxX: 8.5, minY: -3.0, maxY: 6.0 },
    groundBlocks: [
      { x1: -13, x2: -6, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
      { x1: 6, x2: 13, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -6, y: 0, kind: 'abutment' },
      { id: 2, x: -2, y: -2.2, kind: 'pin' },
      { id: 3, x: 2, y: -2.2, kind: 'pin' },
      { id: 4, x: 6, y: 0, kind: 'abutment' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [
      { id: 'v1', type: 'coupe', startX: -7.6, startY: 0, targetX: 7.5, dir: 1, phase: 0 },
      { id: 'v2', type: 'dumptruck', startX: -10.2, startY: 0, targetX: 8.2, dir: 1, delay: 1.2, phase: 0 },
    ],
    phases: [{ kind: 'vehicle', label: 'Convoy: Coupe + 24t Hauler' }],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 14.0,
    hint: hintSpec(
      [
        [-6, 0], [-2, -2.2], [2, -2.2], [6, 0],
        [-3.5, 0], [-1, 0], [1, 0], [3.5, 0],
        [-4.8, 2.0], [-2.2, 2.0], [0, 2.0], [2.2, 2.0], [4.8, 2.0],
      ],
      [
        [1, 5, 'concrete'], [5, 6, 'concrete'], [6, 7, 'concrete'], [7, 8, 'concrete'], [8, 4, 'concrete'],
        [2, 1, 'stone'], [2, 5, 'stone'], [2, 6, 'stone'],
        [3, 7, 'stone'], [3, 8, 'stone'], [3, 4, 'stone'],
        [2, 3, 'steel'],
        [1, 9, 'steel'], [9, 5, 'steel'], [5, 10, 'steel'], [10, 6, 'steel'],
        [6, 11, 'steel'], [11, 7, 'steel'], [7, 12, 'steel'], [12, 8, 'steel'], [8, 13, 'steel'], [13, 4, 'steel'],
        [9, 10, 'steel'], [10, 11, 'steel'], [11, 12, 'steel'], [12, 13, 'steel'],
      ]
    ),
  },

  // =========================================================================
  // CHAPTER 3: KINETIC WORKS (L10 - L14)
  // =========================================================================
  {
    id: 10,
    chapter: 3,
    biome: 'canyon',
    kind: 'house',
    title: 'Cragside Rockslide Shelter',
    subtitle: 'Armored Mountain Lodge vs. Falling Boulders',
    brief: 'Tumbling boulders are breaking loose from the upper cliff! Frame a cozy Mountain Lodge and angle a Reinforced Concrete deflector shield above it.',
    tip: 'Build a sloped Reinforced Concrete deflector roof slanting down from left-to-right above the lodge so boulders deflect and roll harmlessly past!',
    budget: 5400,
    symmetryX: null,
    waterY: null,
    bounds: { minX: -7, maxX: 7, minY: -0.5, maxY: 8.5 },
    groundBlocks: [
      { x1: -12, x2: -4, yTop1: 6.2, yTop2: 3.4, yBot: -4, style: 'rock', roadTop: false },
      { x1: -4, x2: 12, yTop1: 0, yTop2: 0, yBot: -4, style: 'rock', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -4, y: 3.4, kind: 'pin' },
      { id: 2, x: -3, y: 0, kind: 'pad' },
      { id: 3, x: 0, y: 0, kind: 'pad' },
      { id: 4, x: 3, y: 0, kind: 'pad' },
    ],
    zones: [
      { id: 'lodge', label: 'Alpine Refuge Hall', style: 'hearth', x: 0, y: 1.0, w: 4.2, h: 1.7, loadMass: 44, requireDeck: true, requireRoof: true },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Cliffside Rockslide!' }],
    hazards: {
      wind: null,
      snow: null,
      quake: null,
      boulders: [
        { spawnX: -7.5, spawnY: 6.8, vx: 3.6, vy: -0.5, radius: 0.58, mass: 95, delay: 0.6 },
        { spawnX: -8.2, spawnY: 7.2, vx: 4.1, vy: -0.4, radius: 0.66, mass: 115, delay: 2.3 },
      ],
    },
    simDuration: 6.5,
    hint: hintSpec(
      [
        [-4, 3.4], [-3, 0], [0, 0], [3, 0],
        [-1.6, 2.8], [0.8, 2.1], [3.2, 1.4],
        [-1.5, 0], [1.5, 0],
      ],
      [
        [2, 8, 'deck'], [8, 3, 'deck'], [3, 9, 'deck'], [9, 4, 'deck'],
        [1, 5, 'concrete'], [5, 6, 'concrete'], [6, 7, 'concrete'],
        [2, 1, 'stone'], [2, 5, 'steel'], [8, 5, 'steel'], [3, 5, 'steel'],
        [3, 6, 'steel'], [9, 6, 'steel'], [9, 7, 'stone'], [4, 7, 'stone'],
      ]
    ),
  },

  {
    id: 11,
    chapter: 3,
    biome: 'harbor',
    kind: 'drawbridge',
    unlocksMaterial: 'hydraulic',
    title: 'Mariner’s Canal Drawbridge',
    subtitle: 'New Unlock: Hydraulic Piston + Split Hinge [J]',
    brief: 'A tall Schooner needs canal clearance before the Camper Van crosses! Place a Split Hinge [J] at the center joint and pull both bridge leaves up with Hydraulic Pistons.',
    tip: 'Double-click (or press J on) the center joint (0, 0) so it becomes a yellow Split Hinge! Connect Hydraulic Pistons from the (-4, 3.2) & (4, 3.2) towers to lift both halves.',
    budget: 4950,
    symmetryX: 0,
    waterY: -1.8,
    bounds: { minX: -7.5, maxX: 7.5, minY: -2.5, maxY: 6.5 },
    groundBlocks: [
      { x1: -12, x2: -4, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
      { x1: 4, x2: 12, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -4, y: 0, kind: 'abutment' },
      { id: 2, x: 4, y: 0, kind: 'abutment' },
      { id: 3, x: -4, y: 3.2, kind: 'pin' },
      { id: 4, x: 4, y: 3.2, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [
      { id: 'b1', name: 'Canal Schooner', x: 0, width: 1.5, mastTopY: 1.65, phase: 1 },
    ],
    vehicles: [
      { id: 'v1', type: 'van', startX: -6.5, startY: 0, targetX: 6.0, dir: 1, phase: 3 },
    ],
    phases: [
      { kind: 'hydro_open', label: 'Lift Drawbridge', duration: 1.8 },
      { kind: 'boat', label: 'Schooner Passage', duration: 2.4 },
      { kind: 'hydro_close', label: 'Lower & Latch', duration: 1.8 },
      { kind: 'vehicle', label: 'Camper Van Crossing' },
    ],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 15.0,
    hint: hintSpec(
      [
        [-4, 0], [-2, 0], [0, 0, true], [2, 0], [4, 0],
        [-4, 3.2], [4, 3.2],
        [-2.2, 1.5], [2.2, 1.5],
      ],
      [
        [1, 2, 'deck'], [2, 3, 'deck'], [3, 4, 'deck'], [4, 5, 'deck'],
        [1, 8, 'steel'], [8, 2, 'steel'], [8, 3, 'steel'],
        [5, 9, 'steel'], [9, 4, 'steel'], [9, 3, 'steel'],
        [6, 8, 'hydraulic', -50], [7, 9, 'hydraulic', -50],
      ]
    ),
  },

  {
    id: 12,
    chapter: 3,
    biome: 'canyon',
    kind: 'crane',
    title: 'Foundry Hoist Derrick',
    subtitle: 'Kinetic Steel Crane & Cargo Lift',
    brief: 'Build a braced Steel derrick crane and use contracting Hydraulic Pistons to hoist the 9-ton Turbine Crate above y = 2.4m and hold it steady!',
    tip: 'Frame a sturdy Steel & Stone tower on the left pads reaching out over x=2, and attach a contracting Hydraulic Piston down to the yellow Cargo Lug at (2, 0.5)!',
    budget: 6500,
    symmetryX: null,
    waterY: null,
    bounds: { minX: -6, maxX: 6, minY: -0.5, maxY: 8.5 },
    groundBlocks: [
      { x1: -11, x2: 0.5, yTop1: 0, yTop2: 0, yBot: -4, style: 'quay', roadTop: false },
      { x1: 0.5, x2: 11, yTop1: -1.2, yTop2: -1.2, yBot: -4, style: 'rock', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -3.5, y: 0, kind: 'pad' },
      { id: 2, x: -0.5, y: 0, kind: 'pad' },
    ],
    zones: [],
    lugs: [
      { id: 'crate1', label: '9t Turbine Crate', x: 2.0, y: 0.8, mass: 70, targetMinY: 2.1 },
    ],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [
      { kind: 'hydro_open', label: 'Hoist Turbine Crate', duration: 2.6 },
      { kind: 'endure', label: 'Hold Load Steady', duration: 3.2 },
    ],
    hazards: { wind: { vx: 8, gust: 4, label: 'Foundry Crosswind' }, snow: null, quake: null, boulders: [] },
    simDuration: 5.8,
    hint: hintSpec(
      [
        [-3.5, 0], [-0.5, 0], [2.0, 0.8],
        [-3.0, 3.2], [-0.5, 3.2],
        [-1.4, 5.6], [2.0, 4.7],
      ],
      [
        [1, 4, 'steel'], [2, 5, 'steel'], [4, 5, 'steel'], [1, 5, 'steel'], [2, 4, 'steel'],
        [4, 6, 'steel'], [5, 6, 'steel'], [5, 7, 'steel'], [6, 7, 'steel'],
        [1, 6, 'cable'],
        [7, 3, 'hydraulic', -55],
      ]
    ),
  },

  {
    id: 13,
    chapter: 3,
    biome: 'canyon',
    kind: 'tower',
    unlocksMaterial: 'damper',
    title: 'Faultline Skyscraper',
    subtitle: 'New Material: Seismic Shock Damper',
    brief: 'A Richter 7.8 Earthquake shakes the city bedrock! Erect a 3-story tower (Lobby, Mezzanine, Sky-Suite) braced with diagonal Seismic Shock Dampers.',
    tip: 'Rigid-only frames snap when bedrock shakes violently! Place teal Seismic Shock Dampers on the diagonal cross-braces of each story to absorb kinetic energy.',
    budget: 11200,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -6.5, maxX: 6.5, minY: -0.5, maxY: 10.5 },
    groundBlocks: [
      { x1: -11, x2: 11, yTop1: 0, yTop2: 0, yBot: -4, style: 'city', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -2.5, y: 0, kind: 'pad' },
      { id: 2, x: 0, y: 0, kind: 'pad' },
      { id: 3, x: 2.5, y: 0, kind: 'pad' },
    ],
    zones: [
      { id: 'lobby', label: 'Atrium Lobby', style: 'office', x: 0, y: 1.0, w: 4.0, h: 1.6, loadMass: 40, requireDeck: true, requireRoof: true },
      { id: 'mezz', label: 'Mid-Rise Office', style: 'office', x: 0, y: 3.4, w: 3.8, h: 1.6, loadMass: 38, requireDeck: true, requireRoof: true },
      { id: 'pent', label: 'Penthouse Spire', style: 'conservatory', x: 0, y: 5.8, w: 3.4, h: 1.6, loadMass: 34, requireDeck: true, requireRoof: true },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Richter 7.8 Seismic Wave' }],
    hazards: {
      wind: { vx: 8, gust: 5, label: 'Aftershock Gust' },
      snow: null,
      quake: { ampX: 0.24, ampY: 0.08, freq: 3.1, label: 'Richter 7.8 Earthquake' },
      boulders: [],
    },
    simDuration: 7.5,
    hint: hintSpec(
      [
        [-2.5, 0], [0, 0], [2.5, 0],
        [-2.3, 2.4], [0, 2.4], [2.3, 2.4],
        [-2.1, 4.8], [0, 4.8], [2.1, 4.8],
        [-1.9, 7.2], [1.9, 7.2], [0, 8.2],
      ],
      [
        [1, 2, 'concrete'], [2, 3, 'concrete'],
        [1, 4, 'steel'], [2, 5, 'steel'], [3, 6, 'steel'],
        [4, 5, 'concrete'], [5, 6, 'concrete'],
        [1, 5, 'damper'], [3, 5, 'damper'],
        [4, 7, 'steel'], [5, 8, 'steel'], [6, 9, 'steel'],
        [7, 8, 'concrete'], [8, 9, 'concrete'],
        [4, 8, 'damper'], [6, 8, 'damper'],
        [7, 10, 'steel'], [9, 11, 'steel'], [8, 10, 'damper'], [8, 11, 'damper'],
        [10, 11, 'wood'], [10, 12, 'wood'], [11, 12, 'wood'],
      ]
    ),
  },

  {
    id: 14,
    chapter: 3,
    biome: 'canyon',
    kind: 'stunt',
    title: 'Daredevil Chasm Jump',
    subtitle: 'Launch Ramp + Shock-Cushioned Catch Deck',
    brief: 'Building inside the centrallava/air chasm is forbidden! Build an angled launch ramp on the left and a Damper-cushioned landing deck on the right for the Turbo Rally Jumper.',
    tip: 'Angle your left Concrete launch deck upward (~20°) to vault the forbidden zone, and support your right catch deck on Seismic Shock Dampers!',
    budget: 4700,
    symmetryX: null,
    waterY: -3.6,
    bounds: { minX: -8.5, maxX: 8.5, minY: -3.2, maxY: 6.0 },
    groundBlocks: [
      { x1: -13, x2: -4.5, yTop1: 0, yTop2: 0, yBot: -5, style: 'rock', roadTop: true },
      { x1: 4.5, x2: 13, yTop1: -0.6, yTop2: -0.6, yBot: -5, style: 'rock', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -4.5, y: 0, kind: 'abutment' },
      { id: 2, x: -4.5, y: -2.0, kind: 'pin' },
      { id: 3, x: 4.5, y: -0.6, kind: 'abutment' },
      { id: 4, x: 4.5, y: -2.6, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [
      { x1: -1.1, x2: 1.1, y1: -4.0, y2: 6.0, label: 'No-Build Chasm' },
    ],
    boatChannels: [],
    vehicles: [
      { id: 'v1', type: 'rally', startX: -8.2, startY: 0, targetX: 7.4, dir: 1, phase: 0 },
    ],
    phases: [{ kind: 'vehicle', label: 'Turbo Rally Canyon Jump!' }],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 9.5,
    hint: hintSpec(
      [
        [-4.5, 0], [-4.5, -2.0], [4.5, -0.6], [4.5, -2.6],
        [-2.8, 0.35], [-1.3, 0.85],
        [1.3, -0.35], [2.9, -0.5],
      ],
      [
        [1, 5, 'concrete'], [5, 6, 'concrete'],
        [2, 5, 'steel'], [2, 6, 'steel'], [1, 6, 'steel'],
        [7, 8, 'concrete'], [8, 3, 'concrete'],
        [4, 7, 'damper'], [4, 8, 'damper'], [3, 7, 'steel'],
      ]
    ),
  },

  // =========================================================================
  // CHAPTER 4: MASTER ARCHITECT (L15 - L18)
  // =========================================================================
  {
    id: 15,
    chapter: 4,
    biome: 'harbor',
    kind: 'drawbridge',
    title: 'Twin-Channel Port Crossing',
    subtitle: 'Asymmetric Bascule Span + Heavy Logging Freight',
    brief: 'Guide a Tall Clipper Ship through the East shipping lane using Hydraulics, then carry a heavy Timber Logging Truck across the entire port!',
    tip: 'Build a solid Steel & Concrete viaduct on the West span (-7 to 0), and a Hydraulic Split-Leaf drawbridge across the East shipping channel (0 to 6)!',
    budget: 10200,
    symmetryX: null,
    waterY: -2.2,
    bounds: { minX: -9, maxX: 8.5, minY: -3.0, maxY: 6.8 },
    groundBlocks: [
      { x1: -13, x2: -6.5, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
      { x1: -0.8, x2: 0.8, yTop1: -2.0, yTop2: -2.0, yBot: -5, style: 'quay', roadTop: false },
      { x1: 6.0, x2: 13, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -6.5, y: 0, kind: 'abutment' },
      { id: 2, x: 0, y: 0, kind: 'pin' },
      { id: 3, x: 0, y: -2.0, kind: 'pin' },
      { id: 4, x: 6.0, y: 0, kind: 'abutment' },
      { id: 5, x: 6.0, y: 3.6, kind: 'pin' },
      { id: 6, x: 0, y: 3.6, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [
      { id: 'b1', name: 'Port Clipper', x: 3.0, width: 1.4, mastTopY: 1.55, phase: 1 },
    ],
    vehicles: [
      { id: 'v1', type: 'truck', startX: -8.6, startY: 0, targetX: 7.8, dir: 1, phase: 3 },
    ],
    phases: [
      { kind: 'hydro_open', label: 'Raise East Bascule', duration: 1.8 },
      { kind: 'boat', label: 'Clipper Ship Transit', duration: 2.4 },
      { kind: 'hydro_close', label: 'Latch Roadway', duration: 1.8 },
      { kind: 'vehicle', label: 'Heavy Truck Crossing' },
    ],
    hazards: { wind: { vx: 8, gust: 4, label: 'Harbor Tradewind' }, snow: null, quake: null, boulders: [] },
    simDuration: 16.5,
    hint: hintSpec(
      [
        [-6.5, 0], [0, 0], [0, -2.0], [6.0, 0], [6.0, 3.6], [0, 3.6],
        [-4.3, 0], [-2.2, 0],
        [-5.4, 2.0], [-3.2, 2.0], [-1.1, 2.0],
        [1.5, 0], [3.0, 0, true], [4.5, 0],
        [1.4, 1.6], [4.6, 1.6],
      ],
      [
        [1, 7, 'concrete'], [7, 8, 'concrete'], [8, 2, 'concrete'],
        [3, 8, 'stone'], [3, 2, 'stone'],
        [1, 9, 'steel'], [9, 7, 'steel'], [7, 10, 'steel'], [10, 8, 'steel'], [8, 11, 'steel'], [11, 2, 'steel'],
        [9, 10, 'steel'], [10, 11, 'steel'],
        [2, 12, 'concrete'], [12, 13, 'concrete'], [13, 14, 'concrete'], [14, 4, 'concrete'],
        [2, 15, 'steel'], [15, 12, 'steel'], [15, 13, 'steel'],
        [4, 16, 'steel'], [16, 14, 'steel'], [16, 13, 'steel'],
        [6, 15, 'hydraulic', -52], [5, 16, 'hydraulic', -52],
      ]
    ),
  },

  {
    id: 16,
    chapter: 4,
    biome: 'alpine',
    kind: 'house',
    unlocksMaterial: 'carbon',
    title: 'Cloudpeak Sky-Conservatory',
    subtitle: 'New Material: Carbon-Titanium Aerospace Strut',
    brief: 'Suspend a glass-and-timber Sky-Conservatory Pavilion high over an abyss between twin granite spires using featherweight Carbon-Titanium space-frames!',
    tip: 'Carbon-Titanium weighs less than half of steel at 4× timber strength! Hang the pavilion from the upper spire anchors (-6, 4.5) & (6, 4.5) with Cables and Carbon-Ti trusses.',
    budget: 18500,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -8.5, maxX: 8.5, minY: -3.5, maxY: 7.5 },
    groundBlocks: [
      { x1: -13, x2: -6, yTop1: 4.5, yTop2: 4.5, yBot: -6, style: 'snow', roadTop: false },
      { x1: 6, x2: 13, yTop1: 4.5, yTop2: 4.5, yBot: -6, style: 'snow', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -6, y: 4.5, kind: 'pin' },
      { id: 2, x: -6, y: 1.0, kind: 'pin' },
      { id: 3, x: 6, y: 4.5, kind: 'pin' },
      { id: 4, x: 6, y: 1.0, kind: 'pin' },
    ],
    zones: [
      { id: 'skyhall', label: 'Cloud Conservatory', style: 'conservatory', x: 0, y: 2.0, w: 4.4, h: 1.8, loadMass: 54, requireDeck: true, requireRoof: true },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Summit Jetstream & Blizzard' }],
    hazards: {
      wind: { vx: 26, gust: 14, label: 'Summit Jetstream (38 m/s)' },
      snow: { rate: 14, label: 'High-Altitude Squall' },
      quake: null,
      boulders: [],
    },
    simDuration: 7.0,
    hint: hintSpec(
      [
        [-6, 4.5], [-6, 1.0], [6, 4.5], [6, 1.0],
        [-3.0, 1.0], [0, 1.0], [3.0, 1.0],
        [-2.8, 3.2], [0, 3.2], [2.8, 3.2],
        [0, 4.8],
      ],
      [
        [2, 5, 'carbon'], [5, 6, 'concrete'], [6, 7, 'concrete'], [7, 4, 'carbon'],
        [1, 8, 'carbon'], [8, 9, 'carbon'], [9, 10, 'carbon'], [10, 3, 'carbon'],
        [5, 8, 'carbon'], [6, 9, 'carbon'], [7, 10, 'carbon'],
        [2, 8, 'carbon'], [5, 9, 'carbon'], [7, 9, 'carbon'], [4, 10, 'carbon'],
        [1, 5, 'cable'], [1, 6, 'cable'], [3, 6, 'cable'], [3, 7, 'cable'],
        [8, 11, 'carbon'], [9, 11, 'carbon'], [10, 11, 'carbon'],
      ]
    ),
  },

  {
    id: 17,
    chapter: 4,
    biome: 'alpine',
    kind: 'tower',
    title: 'Grand Summit Citadel',
    subtitle: 'Four-Wing Terraced Fortress vs. Quake + Gale',
    brief: 'Engineer a monumental terraced Citadel housing four halls (East & West Terraces, Grand Hall, and Crown Observatory) through a simultaneous Quake & Summit Gale!',
    tip: 'Anchor a wide Cut Stone & Steel base, weave Seismic Shock Dampers into the middle stories, and crown the Observatory with lightweight Carbon-Titanium!',
    budget: 17800,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -8, maxX: 8, minY: -0.5, maxY: 11.0 },
    groundBlocks: [
      { x1: -12, x2: 12, yTop1: 0, yTop2: 0, yBot: -5, style: 'snow', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -4.5, y: 0, kind: 'pad' },
      { id: 2, x: -1.5, y: 0, kind: 'pad' },
      { id: 3, x: 1.5, y: 0, kind: 'pad' },
      { id: 4, x: 4.5, y: 0, kind: 'pad' },
    ],
    zones: [
      { id: 'west', label: 'West Wing Hall', style: 'hearth', x: -2.8, y: 1.0, w: 2.6, h: 1.6, loadMass: 38, requireDeck: true, requireRoof: true },
      { id: 'east', label: 'East Wing Hall', style: 'hearth', x: 2.8, y: 1.0, w: 2.6, h: 1.6, loadMass: 38, requireDeck: true, requireRoof: true },
      { id: 'grand', label: 'Central Council', style: 'office', x: 0, y: 3.4, w: 3.4, h: 1.6, loadMass: 40, requireDeck: true, requireRoof: true },
      { id: 'crown', label: 'Crown Observatory', style: 'lantern', x: 0, y: 5.9, w: 2.8, h: 1.6, loadMass: 32, requireDeck: true, requireRoof: true },
    ],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Combined Quake + Summit Gale!' }],
    hazards: {
      wind: { vx: 20, gust: 10, label: 'Summit Gale (30 m/s)' },
      snow: { rate: 8, label: 'Freezing Flurry' },
      quake: { ampX: 0.22, ampY: 0.08, freq: 3.0, label: 'Richter 7.6 Tremor' },
      boulders: [],
    },
    simDuration: 7.5,
    hint: hintSpec(
      [
        [-4.5, 0], [-1.5, 0], [1.5, 0], [4.5, 0],
        [-4.2, 2.4], [-1.5, 2.4], [1.5, 2.4], [4.2, 2.4],
        [-1.8, 4.9], [0, 4.9], [1.8, 4.9],
        [-1.6, 7.3], [1.6, 7.3], [0, 8.5],
      ],
      [
        [1, 2, 'concrete'], [2, 3, 'concrete'], [3, 4, 'concrete'],
        [1, 5, 'steel'], [2, 6, 'steel'], [3, 7, 'steel'], [4, 8, 'steel'],
        [5, 6, 'concrete'], [6, 7, 'concrete'], [7, 8, 'concrete'],
        [1, 6, 'damper'], [4, 7, 'damper'], [2, 7, 'damper'], [3, 6, 'damper'],
        [5, 9, 'carbon'], [6, 9, 'steel'], [6, 10, 'steel'], [7, 10, 'steel'], [7, 11, 'steel'], [8, 11, 'carbon'],
        [9, 10, 'concrete'], [10, 11, 'concrete'],
        [9, 12, 'carbon'], [11, 13, 'carbon'], [10, 12, 'damper'], [10, 13, 'damper'],
        [12, 13, 'carbon'], [12, 14, 'carbon'], [13, 14, 'carbon'],
      ]
    ),
  },

  {
    id: 18,
    chapter: 4,
    biome: 'alpine',
    kind: 'drawbridge',
    title: 'The Golden Strait Mega-Span',
    subtitle: 'Grand Finale: Suspension + Bascule + Heavy Convoy',
    brief: 'Your crowning commission! Span the 16-meter Golden Strait, lift the center bascule for an Ocean Clipper, weather strait crosswinds, and carry BOTH a Camper Van and 24-Ton Quarry Hauler!',
    tip: 'Anchor Carbon-Titanium suspension trusses from the twin strait towers, split the (0, 0) center hinge, and power both leaves with twin Hydraulic Pistons!',
    budget: 15200,
    symmetryX: 0,
    waterY: -2.5,
    bounds: { minX: -10, maxX: 10, minY: -3.2, maxY: 7.5 },
    groundBlocks: [
      { x1: -14, x2: -8, yTop1: 0, yTop2: 0, yBot: -6, style: 'quay', roadTop: true },
      { x1: -4.6, x2: -3.4, yTop1: -2.2, yTop2: -2.2, yBot: -6, style: 'rock', roadTop: false },
      { x1: 3.4, x2: 4.6, yTop1: -2.2, yTop2: -2.2, yBot: -6, style: 'rock', roadTop: false },
      { x1: 8, x2: 14, yTop1: 0, yTop2: 0, yBot: -6, style: 'quay', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -8, y: 0, kind: 'abutment' },
      { id: 2, x: -4, y: -2.2, kind: 'pin' },
      { id: 3, x: -4, y: 4.2, kind: 'pin' },
      { id: 4, x: 4, y: -2.2, kind: 'pin' },
      { id: 5, x: 4, y: 4.2, kind: 'pin' },
      { id: 6, x: 8, y: 0, kind: 'abutment' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [
      { id: 'b1', name: 'Golden Clipper', x: 0, width: 1.5, mastTopY: 1.65, phase: 1 },
    ],
    vehicles: [
      { id: 'v1', type: 'van', startX: -9.5, startY: 0, targetX: 9.2, dir: 1, phase: 3 },
      { id: 'v2', type: 'dumptruck', startX: -12.0, startY: 0, targetX: 9.8, dir: 1, delay: 1.1, phase: 3 },
    ],
    phases: [
      { kind: 'hydro_open', label: 'Open Strait Bascule', duration: 1.9 },
      { kind: 'boat', label: 'Ocean Clipper Passage', duration: 2.5 },
      { kind: 'hydro_close', label: 'Lower & Lock Span', duration: 1.9 },
      { kind: 'vehicle', label: 'Heavy Strait Convoy' },
    ],
    hazards: {
      wind: { vx: 14, gust: 7, label: 'Golden Strait Crosswind' },
      snow: null,
      quake: null,
      boulders: [],
    },
    simDuration: 18.0,
    hint: hintSpec(
      [
        [-8, 0], [-4, -2.2], [-4, 4.2], [4, -2.2], [4, 4.2], [8, 0],
        [-6, 0], [-4, 0], [-2, 0], [0, 0, true], [2, 0], [4, 0], [6, 0],
        [-6, 2.0], [-2.1, 1.8], [2.1, 1.8], [6, 2.0],
      ],
      [
        [1, 7, 'concrete'], [7, 8, 'concrete'], [8, 9, 'concrete'], [9, 10, 'concrete'],
        [10, 11, 'concrete'], [11, 12, 'concrete'], [12, 13, 'concrete'], [13, 6, 'concrete'],
        [2, 7, 'stone'], [2, 8, 'stone'], [4, 12, 'stone'], [4, 13, 'stone'],
        [1, 14, 'carbon'], [14, 7, 'carbon'], [14, 8, 'carbon'], [3, 14, 'cable'], [3, 8, 'steel'],
        [6, 17, 'carbon'], [17, 13, 'carbon'], [17, 12, 'carbon'], [5, 17, 'cable'], [5, 12, 'steel'],
        [8, 15, 'carbon'], [15, 9, 'carbon'], [15, 10, 'carbon'],
        [12, 16, 'carbon'], [16, 11, 'carbon'], [16, 10, 'carbon'],
        [3, 15, 'hydraulic', -52], [5, 16, 'hydraulic', -52],
      ]
    ),
  },
]);

export const LEVEL_MAP = Object.freeze(
  Object.fromEntries(CAMPAIGN_LEVELS.map(l => [l.id, l]))
);

// =========================================================================
// SANDBOX STUDIO PRESETS
// =========================================================================
export const SANDBOX_PRESETS = Object.freeze({
  meadow: {
    id: 'sandbox_meadow',
    terrainKey: 'meadow',
    biome: 'meadow',
    kind: 'house',
    title: 'Sandbox · Meadow Homestead Plot',
    subtitle: 'Free-Build Houses, Towers & Mansions',
    brief: 'Unlimited budget & all 9 materials! Build sprawling multi-story mansions, glass conservatories, or towers and trigger live Wind, Blizzard, or Quake tests.',
    budget: 999999,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -10, maxX: 10, minY: -0.5, maxY: 12 },
    groundBlocks: [{ x1: -14, x2: 14, yTop1: 0, yTop2: 0, yBot: -5, style: 'grass', roadTop: true }],
    anchors: [
      { id: 1, x: -5, y: 0, kind: 'pad' },
      { id: 2, x: -2.5, y: 0, kind: 'pad' },
      { id: 3, x: 0, y: 0, kind: 'pad' },
      { id: 4, x: 2.5, y: 0, kind: 'pad' },
      { id: 5, x: 5, y: 0, kind: 'pad' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Sandbox Live Physics' }],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 20.0,
  },
  gorge: {
    id: 'sandbox_gorge',
    terrainKey: 'gorge',
    biome: 'canyon',
    kind: 'bridge',
    title: 'Sandbox · Redrock River Gorge',
    subtitle: 'Free-Build Arch, Truss & Suspension Bridges',
    brief: 'Experiment with arches, trusses, and heavy convoys across a 12-meter canyon gorge with unlimited materials.',
    budget: 999999,
    symmetryX: 0,
    waterY: -3.0,
    bounds: { minX: -10, maxX: 10, minY: -3.5, maxY: 8.5 },
    groundBlocks: [
      { x1: -14, x2: -6, yTop1: 0, yTop2: 0, yBot: -6, style: 'rock', roadTop: true },
      { x1: 6, x2: 14, yTop1: 0, yTop2: 0, yBot: -6, style: 'rock', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -6, y: 0, kind: 'abutment' },
      { id: 2, x: -6, y: -2.2, kind: 'pin' },
      { id: 3, x: -6, y: 3.8, kind: 'pin' },
      { id: 4, x: 6, y: 0, kind: 'abutment' },
      { id: 5, x: 6, y: -2.2, kind: 'pin' },
      { id: 6, x: 6, y: 3.8, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [{ id: 'v1', type: 'truck', startX: -8.5, startY: 0, targetX: 8.2, dir: 1, phase: 0 }],
    phases: [{ kind: 'vehicle', label: 'Sandbox Convoy Run' }],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 16.0,
  },
  canal: {
    id: 'sandbox_canal',
    terrainKey: 'canal',
    biome: 'harbor',
    kind: 'drawbridge',
    title: 'Sandbox · Harbor Bascule Canal',
    subtitle: 'Free-Build Hydraulic Drawbridges & Cranes',
    brief: 'Design wild hydraulic drawbridges and folding mechanisms over a live schooner shipping canal.',
    budget: 999999,
    symmetryX: 0,
    waterY: -2.0,
    bounds: { minX: -9.5, maxX: 9.5, minY: -2.8, maxY: 8.0 },
    groundBlocks: [
      { x1: -14, x2: -5, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
      { x1: 5, x2: 14, yTop1: 0, yTop2: 0, yBot: -5, style: 'quay', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -5, y: 0, kind: 'abutment' },
      { id: 2, x: -5, y: 3.6, kind: 'pin' },
      { id: 3, x: 5, y: 0, kind: 'abutment' },
      { id: 4, x: 5, y: 3.6, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [{ id: 'b1', name: 'Harbor Schooner', x: 0, width: 2.2, mastTopY: 2.6, phase: 1 }],
    vehicles: [{ id: 'v1', type: 'van', startX: -7.5, startY: 0, targetX: 7.2, dir: 1, phase: 3 }],
    phases: [
      { kind: 'hydro_open', label: 'Hydraulics Extend/Contract', duration: 1.8 },
      { kind: 'boat', label: 'Schooner Passage', duration: 2.4 },
      { kind: 'hydro_close', label: 'Hydraulics Return', duration: 1.8 },
      { kind: 'vehicle', label: 'Vehicle Crossing' },
    ],
    hazards: { wind: null, snow: null, quake: null, boulders: [] },
    simDuration: 16.0,
  },
  faultline: {
    id: 'sandbox_faultline',
    terrainKey: 'faultline',
    biome: 'canyon',
    kind: 'tower',
    title: 'Sandbox · Seismic Shake Table',
    subtitle: 'High-Rise Earthquake & Hurricane Lab',
    brief: 'Push skyscrapers and tuned-mass dampers to the limit on an active seismic shake platform.',
    budget: 999999,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -9, maxX: 9, minY: -0.5, maxY: 13 },
    groundBlocks: [{ x1: -14, x2: 14, yTop1: 0, yTop2: 0, yBot: -5, style: 'city', roadTop: false }],
    anchors: [
      { id: 1, x: -4.5, y: 0, kind: 'pad' },
      { id: 2, x: -1.5, y: 0, kind: 'pad' },
      { id: 3, x: 1.5, y: 0, kind: 'pad' },
      { id: 4, x: 4.5, y: 0, kind: 'pad' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: 'Seismic Shake Table' }],
    hazards: {
      wind: { vx: 18, gust: 10, label: 'Hurricane Gust' },
      snow: null,
      quake: { ampX: 0.36, ampY: 0.12, freq: 3.5, label: 'Richter 8.0 Shake' },
      boulders: [],
    },
    simDuration: 12.0,
  },
  spires: {
    id: 'sandbox_spires',
    terrainKey: 'spires',
    biome: 'alpine',
    kind: 'house',
    title: 'Sandbox · Twin Alpine Spires',
    subtitle: 'High-Altitude Skybridges & Cliff Villas',
    brief: 'Span twin snow-capped granite cliffs with Carbon-Titanium skybridges, cliff villas, or stunt jumps.',
    budget: 999999,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -10, maxX: 10, minY: -4, maxY: 9 },
    groundBlocks: [
      { x1: -14, x2: -6, yTop1: 3.5, yTop2: 3.5, yBot: -6, style: 'snow', roadTop: true },
      { x1: 6, x2: 14, yTop1: 3.5, yTop2: 3.5, yBot: -6, style: 'snow', roadTop: true },
    ],
    anchors: [
      { id: 1, x: -6, y: 3.5, kind: 'abutment' },
      { id: 2, x: -6, y: 0.5, kind: 'pin' },
      { id: 3, x: 6, y: 3.5, kind: 'abutment' },
      { id: 4, x: 6, y: 0.5, kind: 'pin' },
    ],
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [{ id: 'v1', type: 'coupe', startX: -8.5, startY: 3.5, targetX: 8.2, dir: 1, phase: 0 }],
    phases: [{ kind: 'vehicle', label: 'Skybridge Crossing' }],
    hazards: { wind: { vx: 14, gust: 8, label: 'Summit Wind' }, snow: { rate: 10, label: 'Alpine Snow' }, quake: null, boulders: [] },
    simDuration: 14.0,
  },
});

// =========================================================================
// CONTROLLED DEMOLITION LAB COMMISSIONS (TIMED SEPARATION BOLTS & CABLE PULLS)
// =========================================================================
export const DEMOLITION_LEVELS = Object.freeze([
  {
    id: 101,
    demoIndex: 1,
    isDemolition: true,
    biome: 'meadow',
    kind: 'demolition',
    title: 'Demolition 01 · Old Mill Smokestack',
    subtitle: 'Directional Felling Away From Cottage',
    brief: 'Use the Mechanism Tool [J] to arm Explosive Separation Bolts on the right-side columns so the condemned 7.4m tower topples cleanly into the drop pit below 2.4m—without touching the Neighbor Cottage on the left!',
    tip: 'Select Mechanism [J] and click the right-side timber columns/braces to arm 1.0s Explosive Bolts, or attach a Steel Cable Winch on the right anchor to pull it safely away from the cottage!',
    budget: 2300,
    demolitionMaxY: 2.4,
    symmetryX: null,
    waterY: null,
    bounds: { minX: -8, maxX: 8, minY: -0.5, maxY: 9.0 },
    groundBlocks: [
      { x1: -12, x2: 12, yTop1: 0, yTop2: 0, yBot: -4, style: 'grass', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -1.5, y: 0, kind: 'pad' },
      { id: 2, x: 1.5, y: 0, kind: 'pad' },
      { id: 3, x: 5.5, y: 0, kind: 'pin' },
    ],
    protectedBoxes: [
      { id: 'cottage_l', label: 'Neighbor Cottage', x: -4.6, y: 1.0, w: 2.4, h: 2.0 },
    ],
    existingStructure: hintSpec(
      [
        [-1.5, 0], [1.5, 0], [5.5, 0],
        [-1.4, 2.5], [1.4, 2.5],
        [-1.2, 5.0], [1.2, 5.0],
        [-0.9, 7.4], [0.9, 7.4],
      ],
      [
        [1, 4, 'stone'], [2, 5, 'wood'], [4, 5, 'deck'], [1, 5, 'wood'], [2, 4, 'wood'],
        [4, 6, 'wood'], [5, 7, 'wood'], [6, 7, 'deck'], [4, 7, 'wood'], [5, 6, 'wood'],
        [6, 8, 'wood'], [7, 9, 'wood'], [8, 9, 'deck'], [6, 9, 'wood'],
      ]
    ),
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'demolition', label: 'Controlled Tower Drop (<= 2.4m)', duration: 5.4 }],
    hazards: { wind: null, snow: null, quake: null, flood: null, boulders: [] },
    simDuration: 5.4,
    hint: hintSpec(
      [
        [-1.5, 0], [1.5, 0], [5.5, 0],
        [-1.4, 2.5], [1.4, 2.5],
        [-1.2, 5.0], [1.2, 5.0],
        [-0.9, 7.4], [0.9, 7.4],
      ],
      [
        [1, 4, 'stone', 22], [2, 5, 'wood', 10], [4, 5, 'deck'], [1, 5, 'wood', 10], [2, 4, 'wood', 10],
        [4, 6, 'wood', 22], [5, 7, 'wood', 10], [6, 7, 'deck'], [4, 7, 'wood', 10], [5, 6, 'wood', 22],
        [6, 8, 'wood', 22], [7, 9, 'wood', 10], [8, 9, 'deck'], [6, 9, 'wood', 22],
        [3, 7, 'cable', -45],
      ]
    ),
  },
  {
    id: 102,
    demoIndex: 2,
    isDemolition: true,
    biome: 'harbor',
    kind: 'demolition',
    title: 'Demolition 02 · Harbor Silo Implosion',
    subtitle: 'Vertical Pancake Fold Between Boathouses',
    brief: 'Two historic harbor boathouses flank this 8.0m condemned steel silo! Arm staged Explosive Bolts [J] and inward winch cables so the silo folds straight down below 2.5m without striking either neighbor.',
    tip: 'Sever the columns and X-braces with staged 1.0s & 2.2s Explosive Bolts while inward Winch Cables pull the upper silo toward x=0.',
    budget: 3000,
    demolitionMaxY: 2.5,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -8, maxX: 8, minY: -0.5, maxY: 9.5 },
    groundBlocks: [
      { x1: -12, x2: 12, yTop1: 0, yTop2: 0, yBot: -4, style: 'quay', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -1.6, y: 0, kind: 'pad' },
      { id: 2, x: 0, y: 0, kind: 'pin' },
      { id: 3, x: 1.6, y: 0, kind: 'pad' },
    ],
    protectedBoxes: [
      { id: 'wh_left', label: 'West Boathouse', x: -5.3, y: 1.1, w: 2.4, h: 2.2 },
      { id: 'wh_right', label: 'East Boathouse', x: 5.3, y: 1.1, w: 2.4, h: 2.2 },
    ],
    existingStructure: hintSpec(
      [
        [-1.6, 0], [0, 0], [1.6, 0],
        [-1.5, 2.7], [1.5, 2.7],
        [-1.4, 5.4], [1.4, 5.4],
        [-1.1, 8.0], [1.1, 8.0],
      ],
      [
        [1, 4, 'steel'], [3, 5, 'steel'], [4, 5, 'concrete'], [1, 5, 'wood'], [3, 4, 'wood'],
        [4, 6, 'steel'], [5, 7, 'steel'], [6, 7, 'concrete'], [4, 7, 'wood'], [5, 6, 'wood'],
        [6, 8, 'wood'], [7, 9, 'wood'], [8, 9, 'deck'], [6, 9, 'wood'], [7, 8, 'wood'],
      ]
    ),
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'demolition', label: 'Precision Silo Implosion (<= 2.5m)', duration: 5.6 }],
    hazards: { wind: null, snow: null, quake: null, flood: null, boulders: [] },
    simDuration: 5.6,
    hint: hintSpec(
      [
        [-1.6, 0], [0, 0], [1.6, 0],
        [-1.5, 2.7], [1.5, 2.7],
        [-1.4, 5.4], [1.4, 5.4],
        [-1.1, 8.0], [1.1, 8.0],
      ],
      [
        [1, 4, 'steel', 10], [3, 5, 'steel', 10], [4, 5, 'concrete'], [1, 5, 'wood', 10], [3, 4, 'wood', 10],
        [4, 6, 'steel', 22], [5, 7, 'steel', 22], [6, 7, 'concrete'], [4, 7, 'wood', 10], [5, 6, 'wood', 10],
        [6, 8, 'wood', 22], [7, 9, 'wood', 22], [8, 9, 'deck'], [6, 9, 'wood', 22], [7, 8, 'wood', 22],
        [2, 6, 'cable', -45], [2, 7, 'cable', -45],
      ]
    ),
  },
  {
    id: 103,
    demoIndex: 3,
    isDemolition: true,
    biome: 'alpine',
    kind: 'demolition',
    title: 'Demolition 03 · Cliffside Overhang Drop',
    subtitle: 'Alpine Cantilever Severance Into Gorge',
    brief: 'Sever the condemned cliffside observation tower so every strut plunges into the gorge below y=1.2m while keeping the Summit Chalet on the left cliff completely untouched!',
    tip: 'Arm 1.0s Explosive Bolts on the cliff tie-backs so gravity swings the frame cleanly off the cliff edge into the gorge!',
    budget: 1350,
    demolitionMaxY: 1.2,
    symmetryX: null,
    waterY: -3.2,
    bounds: { minX: -9, maxX: 9, minY: -4.0, maxY: 8.5 },
    groundBlocks: [
      { x1: -13, x2: -2.0, yTop1: 3.0, yTop2: 3.0, yBot: -5, style: 'snow', roadTop: false },
      { x1: 5.5, x2: 13, yTop1: 0, yTop2: 0, yBot: -5, style: 'rock', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -2.2, y: 3.0, kind: 'abutment' },
      { id: 2, x: -2.2, y: 1.0, kind: 'pin' },
      { id: 3, x: 5.8, y: 0, kind: 'pin' },
    ],
    protectedBoxes: [
      { id: 'chalet_top', label: 'Summit Chalet', x: -5.4, y: 4.1, w: 2.6, h: 2.2 },
    ],
    existingStructure: hintSpec(
      [
        [-2.2, 3.0], [-2.2, 1.0], [5.8, 0],
        [0.4, 3.0], [2.8, 3.0],
        [0.4, 1.2], [0.4, 4.8],
      ],
      [
        [1, 4, 'steel'], [4, 5, 'steel'],
        [2, 6, 'steel'], [6, 4, 'steel'], [6, 5, 'steel'],
        [1, 7, 'steel'], [4, 7, 'steel'], [7, 5, 'steel'], [2, 4, 'steel'],
      ]
    ),
    zones: [],
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'demolition', label: 'Drop Cantilever Into Gorge (<= 1.2m)', duration: 5.4 }],
    hazards: { wind: null, snow: null, quake: null, flood: null, boulders: [] },
    simDuration: 5.4,
    hint: hintSpec(
      [
        [-2.2, 3.0], [-2.2, 1.0], [5.8, 0],
        [0.4, 3.0], [2.8, 3.0],
        [0.4, 1.2], [0.4, 4.8],
      ],
      [
        [1, 4, 'steel', 10], [4, 5, 'steel'],
        [2, 6, 'steel', 10], [6, 4, 'steel'], [6, 5, 'steel'],
        [1, 7, 'steel', 10], [4, 7, 'steel'], [7, 5, 'steel'], [2, 4, 'steel', 10],
        [3, 5, 'cable', -45],
      ]
    ),
  },
]);

export const SANDBOX_TEMPLATES = Object.freeze({
  meadow: {
    label: '2-Story Grand Chalet',
    spec: hintSpec(
      [
        [-5, 0], [-2.5, 0], [0, 0], [2.5, 0], [5, 0],
        [-2.5, 2.0], [0, 2.0], [2.5, 2.0],
        [-2.2, 3.9], [0, 3.9], [2.2, 3.9],
        [0, 5.4],
      ],
      [
        [2, 3, 'deck'], [3, 4, 'deck'],
        [2, 6, 'stone'], [3, 7, 'wood'], [4, 8, 'stone'],
        [2, 7, 'wood'], [4, 7, 'wood'],
        [6, 7, 'deck'], [7, 8, 'deck'],
        [6, 9, 'wood'], [7, 10, 'wood'], [8, 11, 'wood'],
        [6, 10, 'wood'], [8, 10, 'wood'],
        [9, 10, 'deck'], [10, 11, 'deck'],
        [9, 12, 'wood'], [10, 12, 'wood'], [11, 12, 'wood'],
      ]
    ),
  },
  gorge: {
    label: 'Stone & Steel Viaduct',
    spec: hintSpec(
      [
        [-6, 0], [-6, -2.2], [-6, 3.8], [6, 0], [6, -2.2], [6, 3.8],
        [-3, 0], [0, 0], [3, 0],
        [-3, -1.1], [0, -0.7], [3, -1.1],
      ],
      [
        [1, 7, 'concrete'], [7, 8, 'concrete'], [8, 9, 'concrete'], [9, 4, 'concrete'],
        [2, 10, 'stone'], [10, 11, 'stone'], [11, 12, 'stone'], [12, 5, 'stone'],
        [10, 7, 'steel'], [11, 8, 'steel'], [12, 9, 'steel'],
        [3, 7, 'cable'], [3, 8, 'cable'], [6, 8, 'cable'], [6, 9, 'cable'],
      ]
    ),
  },
  canal: {
    label: 'Hydraulic Bascule Span',
    spec: hintSpec(
      [
        [-5, 0], [-5, 3.6], [5, 0], [5, 3.6],
        [-2.5, 0], [0, 0, true], [2.5, 0],
        [-2.6, 1.7], [2.6, 1.7],
      ],
      [
        [1, 5, 'concrete'], [5, 6, 'concrete'], [6, 7, 'concrete'], [7, 3, 'concrete'],
        [1, 8, 'steel'], [8, 5, 'steel'], [8, 6, 'steel'],
        [3, 9, 'steel'], [9, 7, 'steel'], [9, 6, 'steel'],
        [2, 8, 'hydraulic', -50], [4, 9, 'hydraulic', -50],
      ]
    ),
  },
  faultline: {
    label: '3-Story Damped Tower',
    spec: hintSpec(
      [
        [-4.5, 0], [-1.5, 0], [1.5, 0], [4.5, 0],
        [-1.5, 2.4], [1.5, 2.4],
        [-1.5, 4.8], [1.5, 4.8],
        [-1.5, 7.2], [1.5, 7.2], [0, 8.4],
      ],
      [
        [2, 3, 'concrete'],
        [2, 5, 'steel'], [3, 6, 'steel'], [5, 6, 'concrete'], [2, 6, 'damper'], [3, 5, 'damper'],
        [5, 7, 'steel'], [6, 8, 'steel'], [7, 8, 'concrete'], [5, 8, 'damper'], [6, 7, 'damper'],
        [7, 9, 'carbon'], [8, 10, 'carbon'], [9, 10, 'concrete'], [7, 10, 'damper'], [8, 9, 'damper'],
        [9, 11, 'carbon'], [10, 11, 'carbon'],
      ]
    ),
  },
  spires: {
    label: 'Carbon-Ti Skybridge',
    spec: hintSpec(
      [
        [-6, 3.5], [-6, 0.5], [6, 3.5], [6, 0.5],
        [-3, 3.5], [0, 3.5], [3, 3.5],
        [-3, 1.6], [0, 1.4], [3, 1.6],
      ],
      [
        [1, 5, 'concrete'], [5, 6, 'concrete'], [6, 7, 'concrete'], [7, 3, 'concrete'],
        [2, 8, 'carbon'], [8, 9, 'carbon'], [9, 10, 'carbon'], [10, 4, 'carbon'],
        [8, 5, 'carbon'], [9, 6, 'carbon'], [10, 7, 'carbon'],
        [1, 8, 'carbon'], [8, 6, 'carbon'], [10, 6, 'carbon'], [3, 10, 'carbon'],
      ]
    ),
  },
});

// =========================================================================
// DETERMINISTIC PROCEDURAL ENGINEERING CONTRACTS (ENDLESS REPLAYABILITY!)
// =========================================================================
function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateContractLevel(seed = 104729, clearedCampaignCount = 18) {
  const rng = mulberry32(seed);
  const unlocked = unlockedForClearedCount(Math.max(4, clearedCampaignCount));
  const biomes = ['meadow', 'harbor', 'canyon', 'alpine'];
  const biome = biomes[Math.floor(rng() * biomes.length)];
  const archetypeRoll = rng();

  if (archetypeRoll < 0.48) {
    // Procedural Bridge Commission
    const halfSpan = 4 + Math.floor(rng() * 3); // 4, 5, or 6m half-span (8-12m total)
    const hasArchPins = unlocked.includes('stone');
    const hasTowers = unlocked.includes('cable') && (halfSpan >= 6 || rng() > 0.4);
    const vehPool = unlocked.includes('concrete')
      ? ['coupe', 'van', 'truck', 'dumptruck']
      : unlocked.includes('steel')
        ? ['coupe', 'van', 'truck']
        : ['coupe', 'van'];
    const vehType = vehPool[Math.floor(rng() * vehPool.length)];
    const anchors = [
      { id: 1, x: -halfSpan, y: 0, kind: 'abutment' },
      { id: 2, x: halfSpan, y: 0, kind: 'abutment' },
    ];
    if (hasArchPins) {
      anchors.push(
        { id: anchors.length + 1, x: -halfSpan, y: -2.0, kind: 'pin' },
        { id: anchors.length + 2, x: halfSpan, y: -2.0, kind: 'pin' }
      );
    }
    if (hasTowers) {
      anchors.push(
        { id: anchors.length + 1, x: -halfSpan, y: 3.5, kind: 'pin' },
        { id: anchors.length + 2, x: halfSpan, y: 3.5, kind: 'pin' }
      );
    }
    const windSpeed = rng() > 0.5 ? 10 + Math.floor(rng() * 12) : 0;
    const hasFlood = rng() > 0.62;
    const spanMeters = halfSpan * 2;
    const isHeavyVeh = vehType === 'dumptruck' || vehType === 'truck';
    const perMeterBudget = isHeavyVeh ? 860 : 750;
    const vehSurcharge =
      vehType === 'dumptruck'
        ? 3200
        : vehType === 'truck'
          ? 2100
          : vehType === 'van'
            ? 1100
            : 650;
    const budget = Math.round(
      spanMeters * perMeterBudget + vehSurcharge + (hasFlood ? 950 : 0) + (windSpeed >= 16 ? 500 : 0)
    );
    return {
      id: 0,
      isContract: true,
      contractSeed: seed,
      chapter: 0,
      biome,
      kind: 'bridge',
      title: `Contract #${String(seed % 10000).padStart(4, '0')} · ${spanMeters}m Span`,
      subtitle: hasFlood ? 'Flash-Flood Bridge Contract' : 'Procedural Bridge Engineering Contract',
      brief: `Span a ${spanMeters}-meter ${biome} crossing${hasFlood ? ' above a surging flash flood' : ''} and carry the ${vehType.toUpperCase()} safely across within budget!`,
      tip: 'Use all unlocked materials in your toolkit—stay within budget and under 85% peak stress for 3 Stars!',
      budget,
      symmetryX: 0,
      waterY: -2.2,
      bounds: { minX: -(halfSpan + 3), maxX: halfSpan + 3, minY: -3.0, maxY: 6.5 },
      groundBlocks: [
        { x1: -14, x2: -halfSpan, yTop1: 0, yTop2: 0, yBot: -5, style: biome === 'alpine' ? 'snow' : biome === 'harbor' ? 'quay' : 'rock', roadTop: true },
        { x1: halfSpan, x2: 14, yTop1: 0, yTop2: 0, yBot: -5, style: biome === 'alpine' ? 'snow' : biome === 'harbor' ? 'quay' : 'rock', roadTop: true },
      ],
      anchors,
      zones: [],
      lugs: [],
      noBuildZones: [],
      boatChannels: [],
      vehicles: [{ id: 'v1', type: vehType, startX: -(halfSpan + 2.2), startY: 0, targetX: halfSpan + 1.8, dir: 1, phase: 0 }],
      phases: [{ kind: 'vehicle', label: 'Contract Crossing' }],
      hazards: {
        wind: windSpeed ? { vx: windSpeed, gust: 6, label: `Crosswind (${windSpeed} m/s)` } : null,
        snow: null,
        quake: null,
        flood: hasFlood ? { rise: 1.55, velocity: 5.2, label: 'Flash Flood (+1.6m)' } : null,
        boulders: [],
      },
      simDuration: 13.0,
    };
  }

  // Procedural Multi-Story House / Tower Commission
  const stories = 1 + Math.floor(rng() * (unlocked.includes('steel') ? 3 : 2)); // 1..3 stories
  const zones = [];
  for (let s = 0; s < stories; s++) {
    zones.push({
      id: `floor_${s + 1}`,
      label: s === 0 ? 'Ground Hall' : s === 1 ? 'Upper Suite' : 'Sky Observatory',
      style: s === 0 ? 'hearth' : s === 1 ? 'loft' : 'lantern',
      x: 0,
      y: 1.0 + s * 2.4,
      w: Math.max(2.8, 4.2 - s * 0.5),
      h: 1.6,
      loadMass: 38 - s * 3,
      requireDeck: true,
      requireRoof: true,
    });
  }
  const hasQuake = unlocked.includes('damper') && rng() > 0.45;
  const hasSnow = !hasQuake && rng() > 0.5;
  const windVx = 14 + Math.floor(rng() * 14);
  const matTierFactor = hasQuake ? 3600 : unlocked.includes('steel') ? 2850 : 2250;
  const budget = Math.round(2200 + stories * matTierFactor + (hasSnow ? 700 : 0) + (windVx >= 22 ? 500 : 0));
  return {
    id: 0,
    isContract: true,
    contractSeed: seed,
    chapter: 0,
    biome,
    kind: stories >= 3 ? 'tower' : 'house',
    title: `Contract #${String(seed % 10000).padStart(4, '0')} · ${stories}-Story Build`,
    subtitle: 'Procedural Architectural Commission',
    brief: `Frame and roof a ${stories}-story ${stories >= 3 ? 'high-rise tower' : 'homestead'} to withstand ${hasQuake ? 'a seismic tremor and gale' : hasSnow ? 'blizzard snow and wind' : 'fierce storm gusts'}!`,
    tip: 'Support every floor zone with Deck/Concrete slabs, pitch a roof overhead, and cross-brace against lateral sway!',
    budget,
    symmetryX: 0,
    waterY: null,
    bounds: { minX: -7, maxX: 7, minY: -0.5, maxY: 4.5 + stories * 2.6 },
    groundBlocks: [
      { x1: -12, x2: 12, yTop1: 0, yTop2: 0, yBot: -4, style: biome === 'alpine' ? 'snow' : biome === 'canyon' ? 'city' : 'grass', roadTop: false },
    ],
    anchors: [
      { id: 1, x: -4.0, y: 0, kind: 'pad' },
      { id: 2, x: -2.0, y: 0, kind: 'pad' },
      { id: 3, x: 0, y: 0, kind: 'pad' },
      { id: 4, x: 2.0, y: 0, kind: 'pad' },
      { id: 5, x: 4.0, y: 0, kind: 'pad' },
    ],
    zones,
    lugs: [],
    noBuildZones: [],
    boatChannels: [],
    vehicles: [],
    phases: [{ kind: 'endure', label: hasQuake ? 'Seismic + Gale Test' : 'Storm Endurance Test' }],
    hazards: {
      wind: { vx: windVx, gust: 8, label: `Storm Gust (${windVx + 8} m/s)` },
      snow: hasSnow ? { rate: 15, label: 'Blizzard Snowfall' } : null,
      quake: hasQuake ? { ampX: 0.20, ampY: 0.06, freq: 2.9, label: 'Richter 7.4 Quake' } : null,
      boulders: [],
    },
    simDuration: 6.8,
  };
}
