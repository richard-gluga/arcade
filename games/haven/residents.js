// Saved choices are indexes into these append-only palettes.
export const kinds = [
  'Adult',
  'Teen',
  'Child',
  'Senior',
  'Retriever',
  'Border collie',
  'Corgi',
  'Poodle',
  'Tabby',
  'Tuxedo cat',
  'Longhair cat',
  'Rabbit',
];
export const interests = [
  'Easygoing',
  'Movie buff',
  'Athlete',
  'Home chef',
  'Bookworm',
  'Gardener',
  'Social butterfly',
  'Music lover',
  'Animal lover',
  'Artist',
];
export const temperaments = ['Curious', 'Playful', 'Affectionate', 'Sleepy', 'Independent'];
export const styles = ['Crop', 'Bob', 'Curls', 'Long hair', 'Top knot', 'Side sweep', 'Buzz cut', 'Ponytail'];
export const coats = [
  'Solid',
  'White socks',
  'Patches',
  'Cream bib',
  'Dark ears',
  'Blaze',
  'Spotted',
  'Masked',
];
export const skin = [0xfbd6ac, 0xecbb90, 0xd99568, 0xb97854, 0x915636, 0x764632, 0x57301f, 0x38241f];
export const hair = [0x30232b, 0x664437, 0xad5737, 0xe3b458, 0xe6e2d7, 0x817475, 0x663f7f, 0xb25a7d];
export const fur = [0xd49952, 0x513930, 0xeff0dc, 0x34313a, 0xbc6942, 0x94969a, 0x806042, 0xead7ad];
export const colours = [
  0x277768, 0xda5e49, 0x395c97, 0xeda73e, 0xc06686, 0x805aa0, 0x7e994b, 0x4baabf, 0xf3e2c3, 0x424459,
  0x903340, 0xa1c9b2,
];
export const isPet = (m) => m.kind >= 4;
export const scale = (m) => [1, 0.91, 0.69, 0.97, 1.19, 1, 0.76, 0.94, 0.74, 0.78, 0.87, 0.67][m.kind];
export function resident(n, kind = 0) {
  const name = (
    kind >= 4
      ? [
          'Maple',
          'Pepper',
          'Waffles',
          'Coco',
          'Pickle',
          'Oreo',
          'Mochi',
          'Basil',
          'Fennel',
          'Bean',
          'Fig',
          'Pip',
        ]
      : ['Ada', 'Leo', 'Ivy', 'Sam', 'Rowan', 'Kai', 'Emery', 'Cleo', 'Riley', 'August', 'Sasha', 'Jess']
  )[n % 12];
  return {
    name,
    kind,
    tone: kind >= 4 ? [0, 3, 0, 2, 4, 3, 5, 7][kind - 4] : (1 + 3 * n) % 8,
    hair: kind === 3 ? 4 : n % 8,
    style: kind >= 4 ? [3, 5, 1, 0, 4, 3, 2, 0][kind - 4] : [4, 0, 3, 2, 5, 1, 7, 6][n % 8],
    colour: n % 12,
    trait: kind >= 4 ? 1 : [6, 2, 1, 5, 4, 3, 8, 9, 0, 7][n % 10],
  };
}
export function members(plot) {
  const list = plot.household || [];
  if (!plot.pet) return list;
  return [...list, resident(plot.pet - 1, plot.pet === 1 ? 4 : 8)];
}
export const presets = [
  ['Family & dog', [0, 0, 2, 6]],
  ['Creative housemates', [0, 0, 0, 8, 11]],
  ['Quiet retreat', [3, 3, 10]],
];
export function preset(n) {
  return presets[n][1].map((kind, j) => ({
    ...resident(j, kind),
    trait: [
      [8, 3, 2, 1],
      [9, 7, 1, 0, 2],
      [5, 4, 3],
    ][n][j],
  }));
}
