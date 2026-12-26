// Each group opens with a recognisable formation. A free slot draws an escort
// from the district. Only wave and mode set the curve, never the player's train.
const escort = -1,
  cinder = 0,
  skipper = 1,
  bomber = 2,
  brute = 3,
  siphon = 4;
// Standard crossings teach one urgent task at a time before the second guardian.
// Times are seconds of active play. Express keeps its packs.
const pass = {
  tempo: 0.94,
  first: 1.9,
  spread: 0.24,
  storm: 3,
  warning: 2.8,
  leakAt: 7.25,
  leakTime: 8,
  signAt: 16.5,
  signalTime: 4.2,
};
const opening = [
  {
    tempo: 0.52,
    burn: 5,
    arrivals: [3.25, 6.25, 8.45, 19.8, 22, 23.85, 25.4, 27, 27.85, 28.65],
    storm: 11.1,
    warning: 4.8,
    leakAt: Infinity,
    signAt: Infinity,
  },
  {
    tempo: 0.76,
    arrivals: [2.4, 5.8, 7.25, 10, 11.6, 14, 15.5, 18, 19.4, 22, 23, 28.9, 29.9],
    leakAt: 4,
    leakTime: 10,
    signAt: 16,
    signalTime: 5.5,
    storm: 24,
    warning: 3.6,
  },
  {
    tempo: 0.86,
    arrivals: [2, 3.2, 6.4, 7.65, 9.15, 11.9, 13.2, 18.5, 21.4, 22.2, 24, 25.6, 27.35, 28, 28.9],
    leakAt: 3.5,
    leakTime: 8.5,
    signAt: 13.5,
    signalTime: 4.5,
    // Shrike teaches marked dives in place of another lightning strike.
    storm: Infinity,
  },
  pass,
  { ...pass, tempo: 0.97, first: 1.5, spread: 0.1, warning: 2.55, leakAt: 6.5, signAt: 15.5, signalTime: 3.8 },
];
export const introduction = (r) => (r.difficulty ? undefined : opening[r.wave - 1]);

export const waves = [
  { pack: [escort, escort, escort], hull: 1, rest: 3.53 },
  {
    pack: [cinder, escort, skipper],
    hull: 1.15,
    rest: 3.35,
    name: 'Pressure leak',
    hint: 'Send the engineer to the timed car for 10 scrap.',
  },
  { pack: [escort, skipper, cinder], hull: 1.28, rest: 3.25, guardian: 300 },
  {
    pack: [skipper, skipper, escort, cinder, skipper],
    hull: 2.25,
    rest: 4.35,
    name: 'Skipper rush',
    hint: 'Save Burst for the diving pack.',
  },
  {
    pack: [brute, bomber, escort, skipper, escort],
    hull: 2.45,
    rest: 4.3,
    name: 'Armoured convoy',
    hint: 'Drag across the three missile racks or hold Q. Take them out in one shot for 25 scrap.',
  },
  { pack: [skipper, escort, brute, escort], hull: 2.45, rest: 3.2, guardian: 1130 },
  {
    pack: [siphon, brute, escort, siphon, skipper],
    hull: 4,
    rest: 3.65,
    name: 'Siphon raid',
    hint: 'Siphons drain shields and delay Burst.',
  },
  {
    pack: [bomber, brute, skipper, escort, cinder, escort],
    hull: 4.35,
    rest: 4.55,
    name: 'Fire convoy',
    hint: 'Disarm the rival train, then stop the bombers.',
  },
  { pack: [brute, skipper, escort, siphon, escort], hull: 3.95, rest: 3.35, guardian: 2010 },
  {
    pack: [brute, brute, skipper, escort, bomber, escort],
    hull: 5.65,
    rest: 3.7,
    name: 'Siege train',
    hint: 'Use Railgun or Lance against paired brutes.',
  },
  {
    pack: [skipper, bomber, brute, siphon, escort, skipper, brute],
    hull: 6.55,
    rest: 4.2,
    name: 'Crossfire convoy',
    hint: 'Swipe the racks on the upper line before the crossfire.',
  },
  { pack: [brute, escort, bomber, skipper, siphon, escort], hull: 4.85, rest: 3.3, guardian: 2600 },
];

export const guardianDue = (f, n) => Boolean(waves[f.r.wave - 1].guardian) && n === Math.floor(f.total * 0.52);
export function formation(f, n) {
  const { wave, difficulty } = f.r;
  const plan = waves[wave - 1];
  const slot = n % plan.pack.length;
  const boss = guardianDue(f, n);
  const patrol = { 1: bomber, 4: brute, 5: siphon }[f.branch];
  let type = plan.pack[slot];
  if (boss) type = 5;
  else if (patrol && n % 7 === 5) type = patrol;
  else if (wave <= 3 && n % 6 === 3) type = bomber;
  else if (type === escort) type = Math.floor(f.rand() * Math.min(5, 2 + Math.floor(wave / 2)));
  // Give late Standard packs time to group up for a swipe. Express already has higher hull.
  const armour = difficulty
    ? 1
    : boss && wave >= 6
      ? 1.15
      : [1, 1, 1, 1, 1, 1, 1.08, 1, 1.06, 1.13, 1.12, 1.07][wave - 1];
  const hp =
    armour *
    (boss ? plan.guardian : [21, 14, 29, 62, 40][type] * plan.hull) *
    (1 + (0.34 + 0.027 * wave) * difficulty);
  const delay = boss
    ? 2.25
    : slot === plan.pack.length - 1
      ? plan.rest
      : wave <= 3
        ? 0.31 + f.rand() * 0.48
        : 0.2 + f.rand() * 0.12;
  const side = wave === 11 ? (n % 2 ? 1 : -1) : f.rand() > 0.5 ? 1 : -1;
  const low = wave >= 4 && (slot < 2 || type === skipper);
  const ranged = wave >= 4 && (type === bomber || type === siphon);
  // Draw the usual gap first to keep seeded formations consistent across modes.
  const times = f.intro?.arrivals;
  const spread = slot === plan.pack.length - 1 ? 0 : (f.intro?.spread ?? 0);
  const gap = times && n + 1 < times.length ? times[n + 1] - times[n] : delay + spread;
  return { type, hp, delay: gap, side, ranged, y: (low ? 0.52 : 0.75) + f.rand() * 0.23 };
}
