// The server and the game share the same fixed playfield, even in portrait.
export const width = 960,
  height = 600,
  radius = 18,
  levels = 12,
  maxScore = 999999;
export const modes = {
  ascent: { title: 'Ascent', levels, field: 'ascentPoints' },
  infinite: { title: 'Infinite', field: 'infinitePoints' },
  blitz: { title: 'Blitz', levels: 999, field: 'blitzPoints' },
  hunt: { title: 'Star Hunt', levels: 8, field: 'huntPoints' },
  precision: { title: 'Precision', levels: 6, field: 'precisionPoints' },
  daily: { title: 'Daily', levels: 1, field: 'daily' },
};
export const powers = ['Freeze', 'Lightning', 'Shield', 'Magnet', 'Double'];
export const dayNumber = (now = Date.now()) => Math.floor(now / 86400000);
export const dailyScale = maxScore + 1;
export const todayScore = (value, day = dayNumber()) =>
  Math.floor(value / dailyScale) === day ? value % dailyScale : 0;
export const challenges = ['One Life', 'Hyperdrive', 'Five Cuts', 'Golden Hour'];
export const challenge = (day) => challenges[day % 4];
export const ticksPerSecond = 120,
  blitzTicks = 60 * ticksPerSecond,
  cutsPerBoard = 8;
// Coordinates stay in world space across rotation. A set bit means a collected star.
export const patterns = [
  [
    [130, 130],
    [480, 130],
    [830, 130],
    [480, 465],
  ],
  [
    [150, 160],
    [150, 440],
    [480, 300],
    [810, 160],
    [810, 440],
  ],
  [
    [110, 300],
    [340, 95],
    [620, 95],
    [850, 300],
    [480, 500],
  ],
  [
    [180, 100],
    [180, 495],
    [480, 100],
    [480, 495],
    [780, 100],
    [780, 495],
  ],
  [
    [115, 390],
    [315, 185],
    [480, 390],
    [645, 185],
    [845, 390],
    [480, 85],
  ],
  [
    [140, 295],
    [310, 115],
    [650, 115],
    [820, 295],
    [650, 485],
    [310, 485],
  ],
  [
    [110, 150],
    [350, 150],
    [350, 460],
    [610, 460],
    [610, 150],
    [850, 150],
    [480, 300],
  ],
  [
    [480, 80],
    [690, 445],
    [120, 220],
    [840, 220],
    [270, 445],
    [480, 300],
    [480, 525],
  ],
];
export const target = (level, mode = 'ascent') => {
  if (mode === 'infinite') return 70;
  if (mode === 'blitz') return 60;
  if (mode === 'hunt') return patterns[level - 1].length;
  if (mode === 'precision') return 51 + 4 * level;
  return Math.min(84, 68 + 2 * level);
};
// Every stage has exactly level + 1 orbs. Divide large stages evenly so that
// collision work, save size and the space needed to win stay bounded.
export const waveCapacity = 64;
export const waves = (level) => Math.ceil((level + 1) / waveCapacity);
export const moreWaves = (r) => r.mode === 'infinite' && r.wave < waves(r.level);
export function count(level, mode = 'ascent', wave = 1) {
  if (mode === 'infinite') {
    const n = waves(level);
    return Math.floor((level + 1) / n) + Number(wave <= (level + 1) % n);
  }
  return mode === 'precision' ? 2 + Math.floor((level - 1) / 2) : 3 + Math.min(4, Math.floor(level / 3));
}
export const captured = (rooms) =>
  1 - rooms.reduce((area, r) => area + (r.right - r.left) * (r.bottom - r.top), 0) / (width * height);
export const cleared = (run) => run.level - (run.phase === 'clear' && !moreWaves(run) ? 0 : 1);
export const progress = (r) =>
  r.mode === 'hunt'
    ? patterns[r.level - 1].filter((_, i) => r.stars & (1 << i)).length
    : Math.floor(captured(r.rooms) * 100 + 1e-8);
export const world = (r) => (r.mode === 'ascent' && !r.legacy ? Math.floor((r.level - 1) / 3) : -1);
export const titan = (r) => world(r) >= 0 && r.level % 3 === 0;
export const splitter = (r) => world(r) === 1 && !titan(r);
export const split = (r) => splitter(r) && r.balls.length > count(r.level);
export const size = (r, i) =>
  r.mode === 'infinite' ? Math.max(12, radius - Math.floor(r.balls.length / 4)) :
  titan(r) && i === 0 ? 34 : split(r) && (i === 0 || i === r.balls.length - 1) ? 12 : radius;
export const roomArea = (a) => (a.right - a.left) * (a.bottom - a.top);
export const titanArea = (r) => roomArea(r.rooms[r.balls[0].room]) / (width * height);
export const goal = (r) => (r.mode === 'daily' ? [68, 65, 75, 70][r.day % 4] : target(r.level, r.mode));
export const complete = (r) => progress(r) >= goal(r) && (!titan(r) || titanArea(r) <= 0.12);
export const finished = (r) =>
  r.phase === 'lost' || r.phase === 'timeout' || (r.phase === 'clear' && r.level === modes[r.mode].levels);
const original = { score: maxScore, levels, blitz: maxScore, hunt: maxScore, precision: maxScore };
const v3Limits = {
  ...original,
  ascentPoints: maxScore,
  clears: levels,
  blitzPoints: maxScore,
  huntPoints: maxScore,
  precisionPoints: maxScore,
  daily: maxScore,
  today: 100000 * dailyScale - 1,
};
export const limits = {
  ...v3Limits,
  infinitePoints: Number.MAX_SAFE_INTEGER,
  stages: Number.MAX_SAFE_INTEGER - 1,
};
export const scoreLimit = (mode) => mode === 'infinite' ? limits.infinitePoints : maxScore;
export const legacyField = (mode) => (mode === 'ascent' ? 'score' : mode);
export const fieldOf = (r) => (r.legacy ? legacyField(r.mode) : modes[r.mode].field);
export const extraRun = () => ({
  legacy: false,
  clock: 0,
  tries: 0,
  breaks: 0,
  near: false,
  gear: null,
  effect: null,
  remaining: 0,
  gem: null,
  drops: 0,
});
export const emptyState = () => ({
  version: 4,
  mode: 'ascent',
  best: mergeAllTime(),
  run: null,
  parked: {},
  medals: '0'.repeat(26),
  badges: 0,
  skin: { orb: 0, beam: 0, trail: 0, sky: 0 },
  calendar: { day: 0, streak: 0, longest: 0 },
});
const keys = (v, fields) =>
  !!v &&
  typeof v === 'object' &&
  !Array.isArray(v) &&
  Object.keys(v).length === fields.length &&
  fields.every((k) => Object.hasOwn(v, k));
const range = (n, low, high) => Number.isFinite(n) && n >= low && n <= high;
const int = (n, max, min = 0) => Number.isInteger(n) && range(n, min, max);
const list = (v, max) => Array.isArray(v) && int(v.length, max, 1) && Object.keys(v).length === v.length;

function validRoom(r, i, rooms) {
  return (
    keys(r, ['left', 'right', 'top', 'bottom']) &&
    int(r.left, width) &&
    int(r.top, height) &&
    int(r.right, width, r.left + 24) &&
    int(r.bottom, height, r.top + 24) &&
    rooms
      .slice(0, i)
      .every((p) => p.right <= r.left || p.bottom <= r.top || p.left >= r.right || p.top >= r.bottom)
  );
}
function validBall(b, rooms, radius) {
  if (!keys(b, ['x', 'y', 'vx', 'vy', 'room']) || !int(b.room, rooms.length - 1)) return false;
  const r = rooms[b.room];
  return (
    range(b.x, r.left + radius, r.right - radius) &&
    range(b.y, r.top + radius, r.bottom - radius) &&
    range(b.vx, -500, 500) &&
    range(b.vy, -500, 500) &&
    range(Math.hypot(b.vx, b.vy), 90, 500)
  );
}
function validCut(c, rooms) {
  if (
    !keys(c, ['room', 'vertical', 'x', 'y', 'extent']) ||
    !int(c.room, rooms.length - 1) ||
    typeof c.vertical !== 'boolean' ||
    !range(c.extent, 0, width)
  )
    return false;
  const r = rooms[c.room],
    dx = c.vertical ? 10 : 0,
    dy = c.vertical ? 0 : 10;
  return int(c.x, r.right - dx, r.left + dx) && int(c.y, r.bottom - dy, r.top + dy);
}

function validGear(r) {
  const g = r.gem;
  return (
    typeof r.legacy === 'boolean' &&
    int(r.clock, 1e9) &&
    int(r.tries, 100000) &&
    int(r.breaks, r.tries) &&
    typeof r.near === 'boolean' &&
    (r.gear === null || powers.includes(r.gear)) &&
    int(r.remaining, 1200) &&
    (r.effect === null
      ? r.remaining === 0
      : powers.includes(r.effect) && (r.effect === 'Shield' || r.remaining > 0)) &&
    int(r.drops, 100000) &&
    (g === null ||
      (keys(g, ['x', 'y', 'type']) &&
        int(g.x, width) &&
        int(g.y, height) &&
        powers.includes(g.type) &&
        r.rooms.some((a) => g.x >= a.left && g.x <= a.right && g.y >= a.top && g.y <= a.bottom)))
  );
}
function validRun(r, mode, version) {
  const fields = ['level', 'phase', 'score', 'lives', 'chain', 'focus', 'balls', 'rooms', 'cut'];
  if (version > 1) fields.push('mode');
  if (version >= 3) fields.push(...Object.keys(extraRun()));
  const infinite = mode === 'infinite';
  if (infinite) {
    if (version < 4 || r?.legacy !== false || !int(r.level, limits.stages, 1) || !int(r.wave, waves(r.level), 1))
      return false;
    fields.push('wave');
  }
  if (mode === 'daily') {
    if (version < 3 || r?.legacy !== false || !int(r.day, 99999, 1)) return false;
    fields.push('day');
    if (challenge(r.day) === 'Five Cuts') fields.push('cuts');
  }
  const extra = { blitz: 'ticks', hunt: 'stars', precision: 'cuts' }[mode];
  if (extra) fields.push(extra);
  if (
    !keys(r, fields) ||
    (version > 1 && r.mode !== mode) ||
    (!infinite && !int(r.level, modes[mode].levels, 1)) ||
    !['live', 'clear', 'lost', 'timeout'].includes(r.phase) ||
    !int(r.score, scoreLimit(mode)) ||
    !int(r.chain, mode === 'blitz' ? 9 : 5) ||
    !(r.focus === -1 || range(r.focus, 0, 4)) ||
    !list(r.balls, infinite ? waveCapacity : 8) ||
    r.balls.length !== count(r.level, mode, r.wave) + (version >= 3 && split(r) ? 1 : 0) ||
    !list(r.rooms, r.balls.length) ||
    !Array.from(r.rooms).every(validRoom) ||
    !Array.from(r.balls).every((b, i) => validBall(b, r.rooms, version >= 3 ? size(r, i) : radius)) ||
    !r.rooms.every((_, i) => r.balls.some((b) => b.room === i))
  )
    return false;
  if (version >= 3 && !validGear(r)) return false;
  if (mode === 'blitz') {
    if (
      r.lives !== null ||
      !int(r.ticks, blitzTicks) ||
      (r.ticks === 0) !== (r.phase === 'timeout') ||
      r.phase === 'lost'
    )
      return false;
  } else {
    if (r.phase === 'timeout') return false;
    if (mode === 'precision' || (mode === 'daily' && challenge(r.day) === 'Five Cuts')) {
      if (
        r.lives !== null ||
        !int(r.cuts, mode === 'daily' ? 5 : cutsPerBoard) ||
        (r.cuts === 0 && r.phase !== 'clear') !== (r.phase === 'lost')
      )
        return false;
    } else if (
      !int(r.lives, mode === 'daily' && challenge(r.day) === 'One Life' ? 1 : 3) ||
      (r.lives === 0) !== (r.phase === 'lost')
    )
      return false;
    if (mode === 'hunt' && !int(r.stars, (1 << target(r.level, mode)) - 1)) return false;
  }
  return (
    (r.phase === 'clear') === (version >= 3 ? complete(r) : progress(r) >= target(r.level, mode)) &&
    (r.cut === null || (r.phase === 'live' && validCut(r.cut, r.rooms)))
  );
}

function validCollection(s) {
  const c = s.calendar;
  return (
    typeof s.medals === 'string' &&
    /^[0-3]{26}$/.test(s.medals) &&
    int(s.badges, 255) &&
    keys(s.skin, ['orb', 'beam', 'trail', 'sky']) &&
    Object.values(s.skin).every((n) => int(n, 2)) &&
    keys(c, ['day', 'streak', 'longest']) &&
    int(c.day, 99999) &&
    int(c.longest, 99999) &&
    int(c.streak, c.longest)
  );
}
export function validState(s) {
  if (s?.version === 1)
    return (
      keys(s, ['version', 'best', 'run']) &&
      keys(s.best, ['score', 'levels']) &&
      int(s.best.score, maxScore) &&
      int(s.best.levels, levels) &&
      (s.run === null || validRun(s.run, 'ascent', 1))
    );
  const v = s?.version;
  if (v !== 2 && v !== 3 && v !== 4) return false;
  if (v < 4 && s.mode === 'infinite') return false;
  const fields = v === 2 ? original : v === 3 ? v3Limits : limits;
  return (
    keys(s, v === 2 ? ['version', 'best', 'mode', 'run', 'parked'] : Object.keys(emptyState())) &&
    (v === 2 ? s.mode !== 'daily' : validCollection(s)) &&
    typeof s.mode === 'string' &&
    Object.hasOwn(modes, s.mode) &&
    keys(s.best, Object.keys(fields)) &&
    Object.entries(fields).every(([key, max]) => int(s.best[key], max)) &&
    (s.run === null || validRun(s.run, s.mode, v)) &&
    !!s.parked &&
    typeof s.parked === 'object' &&
    !Array.isArray(s.parked) &&
    Object.entries(s.parked).every(
      ([mode, r]) => mode !== s.mode && Object.hasOwn(modes, mode) && validRun(r, mode, v) && !finished(r),
    )
  );
}

export const canReplace = (old, next) => !old || old.version <= next.version;
export function mergeAllTime(a, b) {
  const safe = (v, max) => (int(v, max) ? v : 0);
  return Object.fromEntries(
    Object.entries(limits).map(([key, max]) => [key, Math.max(safe(a?.[key], max), safe(b?.[key], max))]),
  );
}
export function recordsFromState(s) {
  let best = mergeAllTime(s?.best, null);
  for (const r of [s?.run, ...Object.values(s?.parked || {})]) {
    if (!r) continue;
    const mode = r.mode ?? 'ascent',
      legacy = r.legacy ?? true;
    const score = { [legacy ? legacyField(mode) : fieldOf(r)]: r.score };
    if (mode === 'ascent') score[legacy ? 'levels' : 'clears'] = cleared(r);
    if (mode === 'infinite') score.stages = cleared(r);
    if (mode === 'daily' && r.score > 0) score.today = r.day * dailyScale + r.score;
    best = mergeAllTime(best, score);
  }
  return best;
}
export function upgrade(s) {
  if (!s) return emptyState();
  if (s.version >= 3) return { ...s, version: 4, best: recordsFromState(s) };
  const migrate = (r) => r && { ...extraRun(), legacy: true, mode: 'ascent', ...r };
  return {
    ...emptyState(),
    mode: s.mode || 'ascent',
    best: recordsFromState(s),
    run: migrate(s.run),
    parked: Object.fromEntries(Object.entries(s.parked || {}).map(([mode, r]) => [mode, migrate(r)])),
  };
}
export function mergeRecords(chosen, other) {
  const a = upgrade(chosen),
    b = upgrade(other);
  return {
    ...a,
    best: mergeAllTime(a.best, b.best),
    badges: a.badges | b.badges,
    medals: Array.from(a.medals, (n, i) => Math.max(n, b.medals[i])).join(''),
    calendar: {
      ...(a.calendar.day >= b.calendar.day ? a.calendar : b.calendar),
      longest: Math.max(a.calendar.longest, b.calendar.longest),
    },
  };
}
