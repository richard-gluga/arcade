// Pixel regions of the preserved image-generation masters. No runtime cropping or
// per-frame texture uploads: WebGL and the foundry share the same three atlases.
export const ATLASES = {
  rigMaterials: {url: './assets/turret-materials-v4.webp', width: 1254, height: 1254},
  towers: {url: './assets/towers-v2.webp', width: 1619, height: 971},
  towersElite: {url: './assets/towers-elite-v2.webp', width: 1620, height: 971},
  invaders: {url: './assets/invaders-v2.webp', width: 1024, height: 1536},
  scenery: {url: './assets/scenery-v2.webp', width: 1448, height: 1086},
};
export const TOWER_ART = {
  sentry: [0, 20, 352, 454], ember: [353, 0, 311, 476],
  frost: [674, 0, 288, 476], mortar: [966, 6, 337, 470],
  storm: [1304, 0, 315, 476], rail: [0, 480, 353, 478],
  venom: [354, 478, 314, 480], void: [674, 478, 288, 480],
  flame: [966, 508, 338, 450], relay: [1304, 478, 315, 480],
};
export const ENEMY_ART = {
  crawler: {row: [18, 230], height: .72}, runner: {row: [238, 452], height: .79},
  shell: {row: [454, 668], height: .92}, wisp: {row: [670, 907], height: .94},
  brute: {row: [907, 1142], height: 1.38}, boss: {row: [1144, 1510], height: 2.4},
};
export const ELITE_ART = {
  sentry:[50,104,281,325], ember:[380,67,235,367], frost:[699,70,224,362],
  mortar:[992,82,250,350], storm:[1316,74,253,356], rail:[50,529,283,363],
  venom:[369,530,268,364], void:[695,508,231,382], flame:[980,547,304,346], relay:[1317,505,250,389],
};
export const SCENERY_ART = Object.fromEntries([
  'oak', 'cedar', 'spruce', 'palm', 'cactus', 'mushroom',
  'coral', 'clock', 'astral', 'ruin', 'portal', 'citadel',
].map((name, i) => {
  const xs = [0, 378, 735, 1090, 1448], ys = [0, 370, 702, 1086];
  const col = i % 4, row = Math.floor(i / 4);
  return [name, [xs[col], ys[row], xs[col + 1] - xs[col], ys[row + 1] - ys[row]]];
}));
export const BIOME_ART = {
  verdant: ['oak', 'cedar'], ember: ['astral', 'ruin'], glacier: ['spruce'],
  tempest: ['palm'], dunes: ['cactus'], hollow: ['mushroom'],
  coral: ['coral'], clockwork: ['clock'], astral: ['astral'],
};
export function artIcon(type, className = 'tower-portrait', level = 1) {
  const [x, y, w, h] = (level === 3 ? ELITE_ART : TOWER_ART)[type], a = level === 3 ? ATLASES.towersElite : ATLASES.towers;
  // The inline SVG only establishes an atlas viewport; all visible art is raster.
  return `<svg class="${className}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><svg width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden"><image href="${a.url}" width="${a.width}" height="${a.height}"/></svg></svg>`;
}
export function enemyIcon(type) {
  const [top, bottom] = ENEMY_ART[type].row, a = ATLASES.invaders;
  return `<svg class="enemy-portrait" viewBox="0 0 256 ${bottom - top}" aria-hidden="true"><svg width="256" height="${bottom - top}" viewBox="0 ${top} 256 ${bottom - top}" overflow="hidden"><image href="${a.url}" width="${a.width}" height="${a.height}"/></svg></svg>`;
}
