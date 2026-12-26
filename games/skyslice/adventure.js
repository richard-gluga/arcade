import {
  dayNumber,
  challenge,
  world,
  splitter,
  split,
  titan,
  titanArea,
  width,
  height,
  roomArea,
  powers,
  levels,
  waves,
} from './contract.js';

export const regions = [
  ['Frozen Peaks', 'The ice speeds up the orbs over time.', '#79f1ff'],
  ['Crystal Caverns', 'Cut each chamber separately.', '#cdb0ff'],
  ['Solar Storm', 'A gold pulse warns of a speed surge.', '#ffb866'],
  ['Nebula', 'Paired violet gates teleport orbs.', '#fa9bea'],
];
export const dailyRules = {
  'One Life': 'One heart. A single break ends the run.',
  Hyperdrive: 'The orbs travel at double speed.',
  'Five Cuts': 'Reach 75% in five attempts. Every wall counts.',
  'Golden Hour': 'A new crystal appears after every collection. Each is worth 500.',
};
export const powerInfo = {
  Freeze: ['❄', 'Stop the orbs for 3 seconds.', '#99f8ff', 360],
  Lightning: ['ϟ', 'Fire double-speed beams for 6 seconds.', '#ffe681', 720],
  Shield: ['◈', 'Protect your next broken beam from penalties.', '#77ffbd', 0],
  Magnet: ['⊛', 'Pull orbs toward each chamber’s centre for 4 seconds.', '#f4a3ff', 480],
  Double: ['×2', 'Double cut points for 10 seconds.', '#ff9c68', 1200],
};
export const dayCode = (day) =>
  'SKY-' + new Date(day * 86400000).toISOString().slice(0, 10).replaceAll('-', '');
export function parseCode(code, today = dayNumber()) {
  const m = /^SKY-(\d{4})(\d\d)(\d\d)$/.exec(code.trim().toUpperCase());
  if (!m) return null;
  const d = dayNumber(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d > 0 && d <= today && dayCode(d) === m[0] ? d : null;
}
export function randomSeed(seed) {
  let value = seed >>> 0;
  return () => (value = (Math.imul(value, 1664525) + 1013904223) >>> 0) / 4294967296;
}

export function enemy(r, i) {
  if (world(r) < 0) return '';
  if (i === 0 && titan(r)) return 'Titan';
  if (i === 0 && splitter(r) && !split(r)) return 'Splitter';
  if (i === 1 && [2, 5, 8, 10, 11, 12].includes(r.level)) return 'Charger';
  if (i === 2 && [7, 8, 9, 11, 12].includes(r.level)) return 'Phantom';
  return '';
}
export const enemyInfo = {
  Charger: 'Arrowheads warn before a straight dash.',
  Splitter: 'Isolate the green orb and it splits into twins.',
  Phantom: 'The ghost slips through a shared wall on a violet pulse.',
  Titan: 'Shrink the giant’s chamber to 12% or less and hit the capture goal.',
};
export const cycle = (r) => r.clock % 600;
export function signals(r) {
  const t = cycle(r);
  if (world(r) === 2 && t >= 420) return t < 510 ? 'Surge incoming' : 'Solar surge';
  if (t >= 220 && t < 342 && enemy(r, 1)) return t < 300 ? 'Charger winding up' : 'Dash';
  if (t >= 45 && t < 132 && enemy(r, 2)) return t < 108 ? 'Phantom phasing' : 'Phase';
  return '';
}
export function portals(room) {
  const w = room.right - room.left,
    h = room.bottom - room.top;
  if (w < 190 || h < 154) return null;
  return [
    [room.left + w * 0.23, room.top + h * 0.32],
    [room.right - w * 0.23, room.bottom - h * 0.32],
  ];
}
export function mission(r) {
  if (r.legacy) return 'Classic rules · Finish this run or restart to try crystals';
  if (r.mode === 'infinite') {
    const n = waves(r.level);
    return r.balls.length + ' balls · ' + (n > 1 ? 'Wave ' + r.wave + ' of ' + n : 'One more each stage');
  }
  if (r.mode === 'daily') return challenge(r.day) + ' · ' + dayCode(r.day);
  if (world(r) < 0)
    return {
      blitz: '60 seconds · Chain captures across boards',
      hunt: 'Line up stars for direct hits',
      precision: 'Bigger slices earn more points',
    }[r.mode];
  const region = regions[world(r)][0];
  if (titan(r)) return region + ' · Titan ' + Math.ceil(titanArea(r) * 100 - 1e-7) + '% → 12%';
  return (
    region +
    ' · ' +
    (signals(r) ||
      r.balls
        .map((_, i) => enemy(r, i))
        .filter(Boolean)
        .join(' + ') ||
      regions[world(r)][1])
  );
}

// A crystal sits in the largest remaining chamber. Its position is independent of rendering and frame rate.
export function drop(r) {
  if (r.legacy) return null;
  const a = r.rooms.reduce((a, b) => (roomArea(a) > roomArea(b) ? a : b));
  const golden = r.mode === 'daily' && challenge(r.day) === 'Golden Hour';
  const offset = { ascent: 0, infinite: r.wave - 1, blitz: 1, hunt: 2, precision: 3, daily: r.day }[r.mode];
  const i = ((r.level - 1) % 5) + offset + r.drops;
  const [u, v] = [
    [0.14, 0.55],
    [0.79, 0.76],
    [0.42, 0.18],
    [0.88, 0.42],
    [0.32, 0.84],
  ][i % 5];
  const type = powers[i % 5];
  return {
    x: Math.round(a.left + (a.right - a.left) * u),
    y: Math.round(a.top + (a.bottom - a.top) * v),
    type: golden ? powers[(i + 2) % 5] : type,
  };
}
export const par = (r) =>
  r.mode === 'hunt'
    ? [2, 3, 3, 3, 4, 4, 4, 4][r.level - 1]
    : r.mode === 'precision'
      ? 4
      : 7 + Math.floor(r.level / 3);
export const medalNames = ['', 'Bronze', 'Silver', 'Gold'];
export const medalIndex = (r) =>
  (({ ascent: 0, hunt: levels, precision: levels + 8 })[r.mode] ?? -100) + r.level - 1;
export const medal = (r) =>
  r.phase !== 'clear' || r.legacy
    ? 0
    : r.breaks === 0 && r.tries <= par(r)
      ? 3
      : r.breaks === 0 || r.tries <= par(r)
        ? 2
        : 1;
export const achievements = [
  ['First light', 'Capture your first slice.'],
  ['On the edge', 'Seal a scoring cut within 8 px of an orb.'],
  ['Sky breaker', 'Capture at least 30% in one cut.'],
  ['Crystal caster', 'Activate a crystal.'],
  ['Unscathed', 'Clear a board without breaking a beam.'],
  ['Giant slayer', 'Defeat a Titan.'],
  ['Stargazer', 'Collect three stars in one beam.'],
  ['Daybreak', 'Win today’s daily challenge.'],
];
export const styles = {
  orb: [
    ['Glass', -1, '#67e6ff'],
    ['Halo', 0, '#fdf6a3'],
    ['Prism', 5, '#da9bff'],
  ],
  beam: [
    ['Ice', -1, '#52edff'],
    ['Sunbeam', 2, '#ffc145'],
    ['Rose', 1, '#ff629c'],
  ],
  trail: [
    ['Comet', -1, '#a5b9ff'],
    ['Sparks', 3, '#ffd47d'],
    ['Stardust', 6, '#d785ff'],
  ],
  sky: [
    ['Alpine', -1, '#95cbff'],
    ['Aurora', 4, '#6effce'],
    ['Eclipse', 7, '#fb9476'],
  ],
};
export function award(state, r, type, data, today = dayNumber()) {
  if (r.legacy) return [];
  const names = [];
  const unlock = (i) => {
    if (state.badges & (1 << i)) return;
    state.badges |= 1 << i;
    names.push(achievements[i][0]);
  };
  if (type === 'use') unlock(3);
  if (type === 'capture') {
    if (data.empty) unlock(0);
    if (data.close) unlock(1);
    if (data.area >= 0.3) unlock(2);
    if (data.stars.length >= 3) unlock(6);
  }
  if (type === 'clear') {
    if (!r.breaks) unlock(4);
    if (titan(r)) unlock(5);
    const index = medalIndex(r);
    if (['ascent', 'hunt', 'precision'].includes(r.mode) && medal(r) > Number(state.medals[index])) {
      state.medals = state.medals.slice(0, index) + medal(r) + state.medals.slice(index + 1);
    }
    if (r.mode === 'daily' && r.day === today) {
      unlock(7);
      const c = state.calendar;
      if (c.day < r.day) {
        c.streak = c.day === r.day - 1 ? c.streak + 1 : 1;
        c.day = r.day;
        c.longest = Math.max(c.longest, c.streak);
      }
    }
  }
  return names;
}
