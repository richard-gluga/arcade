// Legacy identifiers keep existing passports and the shared score contract intact.
export const PUZZLE_DEFS = {
  'eiffel-dial': {
    loc: 'eiffel',
    title: 'The red scarf',
    kind: 'scope',
    grantEur: 2500,
    lead: 'Aim the brass telescope',
  },
  'cite-rose': {
    loc: 'cite',
    title: 'The stained rose',
    kind: 'rose',
    stampIndex: 0,
    grantEur: 2000,
    lead: 'Turn the glass on the lectern',
  },
  'louvre-ledger': {
    loc: 'louvre',
    title: 'The forged canvas',
    kind: 'forgery',
    stampIndex: 1,
    grantEur: 2500,
    lead: 'Inspect the curator’s case',
  },
  'eurostar-signal': {
    loc: 'eurostar',
    title: 'The midnight express',
    kind: 'train',
    stampIndex: 2,
    grantGbp: 2500,
    lead: 'Recover the stolen case',
  },
  'westminster-poets': {
    loc: 'westminster',
    title: 'The abbey bells',
    kind: 'bells',
    stampIndex: 3,
    grantGbp: 2500,
    lead: 'Listen to the abbey bells',
  },
  'british-cipher': {
    loc: 'british-museum',
    title: 'The Rosetta wheel',
    kind: 'wheel',
    stampIndex: 4,
    grantGbp: 3000,
    lead: 'Turn the museum wheel',
  },
  'hampton-maze': {
    loc: 'hampton-court',
    title: 'The hedge pursuit',
    kind: 'maze',
    grantGbp: 3000,
    lead: 'Catch the Fox in the maze',
    grid: [
      '###########',
      '#...#.....#',
      '#.#.#.###.#',
      '#.#...#...#',
      '#.###G#.#.#',
      '#...#...#.#',
      '###.#.###.#',
      '#.........#',
      '###S#######',
    ],
  },
  'oxford-vault': {
    loc: 'bodleian',
    title: 'The chained shelf',
    kind: 'books',
    stampIndex: 5,
    grantGbp: 3500,
    lead: 'Slide the chained books',
  },
};

export const TOOLS = [
  ['Lens', 'Sweep for hidden details'],
  ['UV torch', 'Reveal invisible marks'],
  ['Camera', 'Photograph evidence'],
  ['Receiver', 'Follow the rising signal'],
  ['Wheel', 'Align hidden symbols'],
  ['Hook', 'Reach high caches'],
];

export const marks = ['✦', '☾', '♜', '✧', '☀', '⚓'];

export function toolFor(spot) {
  if (spot.puzzle || spot.id === 3) return 0;
  // One detail per stop can always be examined with the lens.
  if (spot.id % 4 === 0) return 0;
  if (spot.id === 1) return 5;
  return 1 + (spot.id % 5);
}

export function availableTools(s) {
  return Math.min(6, 1 + Number(s.puzzles.includes('eiffel-dial') || s.stamps.length > 0) + s.stamps.length);
}

export const wrap = (value, steps = 8) => ((value % steps) + steps) % steps;

export function rotateGears(angles, index, delta) {
  return angles.map((a, i) => wrap(a + (i === index ? delta : Math.abs(i - index) === 1 ? -delta : 0)));
}

export function nextGearHint(angles) {
  // Invert the three meshed wheels' one-step changes to point at a useful control.
  const [a, b, c] = angles;
  const turns = [b + c, a + b + c, a + b].map((n) => wrap(n));
  const i = turns.findIndex((n) => n !== 0);
  return i < 0 ? '' : 'Turn gear ' + (i + 1) + ' clockwise ' + turns[i] + ' clicks.';
}

export const CHASES = {
  bike: {
    title: 'Seine motor run',
    scene: 'seine',
    prompt: 'Steer through traffic. Jump or take a mint ramp for a shortcut.',
  },
  roof: { title: 'Midnight rooftops', scene: 'eurostar' },
  market: {
    title: 'Rue Cler pursuit',
    prompt: 'Cut through the stalls. Catch red.',
    scene: 'eiffel',
  },
  river: {
    title: 'Thames pursuit',
    prompt: 'Follow the speedboat. Grab 3 letters. Dodge buoys.',
    scene: 'westminster',
  },
  escape: {
    title: 'Oxford skyline',
    prompt: 'Leap the crumbling roofs.',
    scene: 'bodleian',
  },
};
