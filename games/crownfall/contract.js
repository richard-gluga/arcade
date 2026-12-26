// Only a planning checkpoint crosses the save boundary. Live combat state is disposable.
export const lands = ['pass', 'river', 'plains', 'forest', 'coast', 'tundra', 'volcano'];
export const campaign = ['pass', 'river', 'coast', 'forest', 'plains', 'tundra', 'volcano'];
export const chapters = [4, 6, 7, 8, 9, 10, 12];
export const width = 15,
  height = 11,
  waves = 12,
  maxScore = 1_000_000,
  maxWave = 99999;
export const col = (i) => i % width,
  row = (i) => Math.floor(i / width);
export const cell = (x, y) => y * width + x;
export const kinds = [
  'keep',
  'wall',
  'moat',
  'archer',
  'cannon',
  'frost',
  'market',
  'farm',
  'barracks',
  'forge',
  'ballista',
  'oil',
  'cauldron',
  'spike',
  'bridge',
  'gate',
];
export const maximum = (b) =>
  [220, 180, 1, 85, 110, 80, 70, 65, 125, 110, 95, 1, 130, 1, 1, 300][kinds.indexOf(b.kind)] * b.level;
export const technologies = [
  'bows',
  'fire',
  'powder',
  'bomb',
  'ice',
  'winter',
  'masonry',
  'spikes',
  'trade',
  'guild',
  'armor',
  'knights',
  'ballistics',
  'automata',
  'enchant',
  'summon',
  'barrier',
  'storm',
];
export const prerequisite = {
  fire: 'bows',
  bomb: 'powder',
  winter: 'ice',
  spikes: 'masonry',
  guild: 'trade',
  knights: 'armor',
  ballistics: 'bows',
  automata: 'powder',
  summon: 'enchant',
  barrier: 'enchant',
  storm: 'ice',
};
export const heroes = ['paladin', 'ranger', 'mage', 'necro'];
export const unlockAt = [0, 1, 2, 4];
export const relicIds = ['horn', 'sun', 'glacier', 'ember', 'hammer', 'chalice'];
export const incidents = ['refugees', 'merchant', 'plague', 'wizard', 'crown'];
export const limit = (r) =>
  r.mode === 'endless' ? maxWave : r.mode === 'campaign' ? chapters[campaign.indexOf(r.land)] : waves;
export const heroLevel = (r) => Math.min(10, 1 + Math.floor(r.xp / 16));
export function terrain(land, i) {
  const x = col(i),
    y = row(i);
  if (land === 'pass' && Math.abs(y - 5) > [1, 2, 2, 1, 0, 1, 2, 3, 4, 4, 4, 4, 3, 2, 1][x]) return 'rock';
  if (land === 'river' && (x === 3 || x === 11)) return y === (x === 3 ? 3 : 7) ? 'bridge' : 'water';
  if (land === 'coast') {
    if (x < 2 || x > 12) return 'water';
    if (y === 0 || y === 10 || ((x === 2 || x === 12) && y !== (x === 2 ? 4 : 6))) return 'rock';
  }
  if (land === 'volcano' && (x === 3 || x === 11 || ((y === 2 || y === 8) && x >= 5 && x <= 8)))
    return 'lava';
  if (land === 'forest' && (x === 3 || x === 11) && y !== 5) return 'wood';
  if (land === 'tundra' && (x === 4 || x === 10) && Math.abs(y - 5) > 2) return 'rock';
  return 'field';
}
export function buildable(land, i, keep = false) {
  const x = col(i),
    y = row(i);
  return (
    Number.isInteger(i) &&
    x > 0 &&
    x < width - 1 &&
    y > 0 &&
    y < height - 1 &&
    terrain(land, i) === 'field' &&
    (!keep || (Math.abs(x - (land === 'pass' ? 10 : 7)) <= 1 && Math.abs(y - 5) <= 1))
  );
}
const zero = () => Object.fromEntries(lands.map((k) => [k, 0]));
export const emptyState = () => ({
  version: 2,
  best: zero(),
  crowns: zero(),
  codex: [],
  survival: 0,
  run: null,
});
export const province = () => ({
  mode: 'siege',
  hero: 'paladin',
  xp: 0,
  skill: '',
  gear: '',
  rally: -1,
  food: 12,
  workers: 6,
  recruits: 0,
  relics: [],
  event: '',
  style: 0,
});
export const conquered = (s) => campaign.filter((k) => s.crowns[k]).length;
export const crownCount = (s) =>
  Object.values(s.crowns).reduce((n, v) => n + Number(!!(v & 1)) + Number(!!(v & 2)) + Number(!!(v & 4)), 0);
export const canReplace = (previous, next) => !previous || next.version >= previous.version;
export function migrate(s) {
  if (!s) return emptyState();
  if (s.version === 2) return s;
  return { ...emptyState(), best: { ...zero(), ...s.best }, run: s.run ? { ...province(), ...s.run } : null };
}
const int = (n, max, min = 0) => Number.isSafeInteger(n) && n >= min && n <= max;
const keys = (v, names) =>
  !!v &&
  typeof v === 'object' &&
  !Array.isArray(v) &&
  Object.keys(v).length === names.length &&
  names.every((name) => Object.hasOwn(v, name));
const subset = (v, list) =>
  Array.isArray(v) &&
  v.length <= list.length &&
  new Set(v).size === v.length &&
  Array.from(v).every((k) => list.includes(k));
function validProvince(s, r) {
  const n = conquered(s);
  return (
    ['siege', 'campaign', 'endless'].includes(r.mode) &&
    heroes.includes(r.hero) &&
    (r.mode !== 'campaign' || (campaign.indexOf(r.land) <= n && unlockAt[heroes.indexOf(r.hero)] <= n)) &&
    (r.mode !== 'endless' || n === campaign.length) &&
    int(r.style, Math.min(2, Math.floor(n / 2))) &&
    int(r.xp, 99999) &&
    ['', 'power', 'haste'].includes(r.skill) &&
    (!r.skill || heroLevel(r) >= 2) &&
    ['', 'blade', 'charm'].includes(r.gear) &&
    (r.rally === -1 || buildable(r.land, r.rally)) &&
    int(r.food, 999) &&
    int(r.workers, 99) &&
    int(r.recruits, 12) &&
    subset(r.relics, relicIds) &&
    (!r.event ? r.event === '' : incidents.includes(r.event) && r.cleared > 0)
  );
}
export function validState(s) {
  const old = s?.version === 1,
    sites = old ? lands.slice(0, 3) : lands;
  if (
    !keys(s, old ? ['version', 'best', 'run'] : ['version', 'best', 'run', 'crowns', 'survival', 'codex']) ||
    (!old && s.version !== 2) ||
    !keys(s.best, sites) ||
    !sites.every((k) => int(s.best[k], maxScore))
  )
    return false;
  if (
    !old &&
    (!keys(s.crowns, lands) ||
      !campaign.every(
        (k, i) => [0, 1, 3, 5, 7].includes(s.crowns[k]) && (!s.crowns[k] || !i || s.crowns[campaign[i - 1]]),
      ) ||
      !subset(s.codex, relicIds) ||
      !int(s.survival, maxWave))
  )
    return false;
  const r = s.run;
  if (r === null) return true;
  if (
    !keys(r, [
      'land',
      'cleared',
      'gold',
      'lore',
      'score',
      'tech',
      'built',
      ...(old ? [] : Object.keys(province())),
    ]) ||
    !sites.includes(r.land) ||
    (!old && !validProvince(s, r)) ||
    !int(r.cleared, limit(r) - 1) ||
    !int(r.gold, 99999) ||
    !int(r.lore, 50) ||
    !int(r.score, maxScore) ||
    !subset(r.tech, old ? technologies.slice(0, 10) : technologies) ||
    !r.tech.every((t) => !prerequisite[t] || r.tech.includes(prerequisite[t])) ||
    !Array.isArray(r.built) ||
    !int(r.built.length, 117, 1)
  )
    return false;
  const used = new Set();
  return Array.from(r.built).every((b, j) => {
    if (
      !keys(b, ['kind', 'pos', 'level', 'hp']) ||
      !(old ? kinds.slice(0, 7) : kinds).includes(b.kind) ||
      (b.kind === 'keep') !== (j === 0) ||
      (b.kind === 'frost' && !r.tech.includes('ice')) ||
      (b.kind === 'ballista' && !r.tech.includes('ballistics')) ||
      !buildable(r.land, b.pos, j === 0) ||
      used.has(b.pos) ||
      !int(b.level, 3, 1) ||
      !int(b.hp, maximum(b), 1)
    )
      return false;
    used.add(b.pos);
    return true;
  });
}
export function mergeAllTime(a, b) {
  return Object.fromEntries(
    [...lands, 'crowns', 'survival'].map((k) => {
      const score = (n) => (int(n, k === 'crowns' ? 21 : k === 'survival' ? maxWave : maxScore) ? n : 0);
      return [k, Math.max(score(a?.[k]), score(b?.[k]))];
    }),
  );
}
export function recordsFromState(snapshot) {
  const s = migrate(snapshot),
    r = s.run;
  return mergeAllTime(
    { ...s.best, crowns: crownCount(s), survival: s.survival },
    r && (r.mode === 'endless' ? { survival: r.cleared } : { [r.land]: r.score }),
  );
}
export function mergeRecords(preferred, other) {
  const a = migrate(preferred),
    b = migrate(other);
  const { survival, crowns: ignored, ...best } = mergeAllTime(recordsFromState(a), recordsFromState(b));
  const crowns = Object.fromEntries(lands.map((k) => [k, a.crowns[k] | b.crowns[k]]));
  return { ...a, best, crowns, survival, codex: [...new Set([...a.codex, ...b.codex])] };
}
