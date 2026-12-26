// The saved plot stores starting conditions. Only the open world has an advancing
// clock, a forecast, surface moisture or snow. Never checkpoint simulation ticks.
export const weatherNames = [
  'Clear',
  'Rain',
  'Thunderstorm',
  'Mist',
  'Snow',
  'Strong winds',
  'Snowstorm',
  'Rainbow',
  'Automatic',
];
export const automatic = 8;
export const dayLengths = [0, 18, 8, 3];
export const speeds = ['Hold time', 'Slow · 18 min', 'Gentle · 8 min', 'Fast · 3 min'];
export const startMinute = (p) => p.clock ?? [405, 795, 1075, 1330][p.light];
// Preserve deliberately fixed legacy worlds. Unconfigured lots get a running sky.
export const clockMode = (p) => p.pace ?? (p.clock == null && p.light === 1 ? 2 : 0);
export const weatherMode = (p) => p.weather ?? automatic;
export const timeLabel = (v) =>
  String(Math.floor(v / 60)).padStart(2, '0') + ':' + String(Math.floor(v % 60)).padStart(2, '0');
export const hour = (n) => (n < 320 || n >= 1170 ? 3 : n < 555 ? 0 : n < 990 ? 1 : 2);
export const seekCover = (kind) => [1, 2, 4, 5, 6].includes(kind);
export function weatherWindow(p, kind) {
  // Leave the saved hinge setting and any mirroring intact.
  return p.i >= 8 && p.i < 16 && p.v & 1 && seekCover(kind) ? { ...p, v: p.v & ~1 } : p;
}
const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function sunlight(minute, season = 0) {
  const shift = [0, 52, 0, -51][season];
  const rise = 360 - shift,
    set = 1080 + shift;
  const solar =
    minute < rise
      ? (minute - rise) / (1440 - set + rise)
      : minute > set
        ? 1 + (minute - set) / (1440 - set + rise)
        : (minute - rise) / (set - rise);
  const angle = solar * Math.PI;
  const altitude = Math.sin(angle);
  const day = smooth(-0.24, 0.19, altitude);
  const gold = 1 - smooth(0.03, 0.42, Math.abs(altitude + 0.007));
  const night = 1 - day;
  const period =
    minute < rise - 55 || minute >= set + 55
      ? 'Night'
      : minute < rise + 42
        ? 'Sunrise'
        : minute < 720
          ? 'Morning'
          : minute < set - 55
            ? 'Afternoon'
            : 'Sunset';
  const lamps = 1 - smooth(-0.13, 0.16, altitude);
  return { rise, set, angle, altitude, day, night, gold, period, lamps };
}
// cloud cover, precipitation, blowing snow, wind, fog, rainbow
const profiles = [
  [0.05, 0, 0, 0.07, 0, 0],
  [0.69, 0.68, 0, 0.32, 0.14, 0],
  [0.97, 1, 0, 0.76, 0.38, 0],
  [0.53, 0, 0, 0.045, 0.95, 0],
  [0.49, 0, 0.57, 0.16, 0.24, 0],
  [0.4, 0, 0, 0.97, 0.08, 0],
  [0.93, 0, 1, 0.93, 0.81, 0],
  [0.17, 0, 0, 0.11, 0, 1],
];
export function forecast(kind, site, season, minute, random) {
  const roll = random(),
    cold = site === 2 || season === 3,
    dry = site === 8;
  if (kind === 2) return 1;
  if (kind === 6) return 4;
  if (kind === 7) return 0;
  if (kind === 1 && minute >= 375 && minute < 1065 && roll < 0.74) return 7;
  if (kind === 4) return roll < 0.72 ? 0 : 3;
  if (kind === 5) return roll < 0.37 ? (cold ? 6 : 2) : 0;
  if (kind === 3 || kind === 1) return roll < 0.82 ? 0 : 5;
  if (cold) return roll < 0.45 ? 4 : roll < 0.72 ? 6 : roll < 0.87 ? 5 : 3;
  if (dry && roll < 0.66) return 5;
  if (![4, 8].includes(site) && season !== 1 && roll > 0.94) return roll > 0.978 ? 6 : 4;
  return roll < 0.4 ? 1 : roll < 0.62 ? 2 : roll < 0.83 ? 5 : 3;
}
export function createClimate(random = Math.random) {
  let key,
    site,
    season,
    pace,
    mode,
    kind,
    minute,
    age,
    span,
    from,
    next,
    charge,
    delay,
    since,
    snow,
    wet,
    elapsed,
    air,
    drift,
    weather,
    progress;
  const schedule = () => {
    age = 0;
    span = (kind === 0 ? 55 : kind === 7 ? 27 : [2, 6].includes(kind) ? 23 : 34) + random() * 24;
    const ahead = pace ? (span * 24) / dayLengths[pace] : 0;
    next = forecast(kind, site, season, (minute + ahead) % 1440, random);
    charge = 2 + random() * 4;
    delay = Infinity;
    since = Infinity;
  };
  function enter(k) {
    from = air.slice();
    kind = k;
    schedule();
  }
  function install(p, reset = false) {
    const id = [p.site || 0, p.season || 0, weatherMode(p), clockMode(p), startMinute(p)].join('/');
    if (key === id && !reset) return;
    const clear = reset || !key || site !== (p.site || 0);
    const keepWeather = !clear && season === (p.season || 0) && mode === weatherMode(p);
    key = id;
    site = p.site || 0;
    season = p.season || 0;
    pace = clockMode(p);
    mode = weatherMode(p);
    minute = startMinute(p);
    if (keepWeather) {
      // Pausing or scrubbing the clock should not clear a passing storm.
      if (
        next === 7 &&
        sunlight((minute + (pace ? ((span - age) * 24) / dayLengths[pace] : 0)) % 1440, season).day < 0.75
      )
        next = 0;
      tick(0);
      return;
    }
    if (clear) {
      wet = snow = elapsed = drift = 0;
    }
    kind = mode === automatic ? 0 : mode;
    from = air = profiles[kind].slice();
    if (kind === 7) wet = Math.max(0.55, wet);
    schedule();
    tick(0);
  }
  function tick(dt) {
    elapsed += dt;
    if (pace) {
      minute = (minute + (dt * 24) / dayLengths[pace]) % 1440;
      if (Math.abs(minute - Math.round(minute)) < 1e-9) minute = Math.round(minute) % 1440;
    }
    const sun = sunlight(minute, season);
    age += dt;
    if (mode === automatic && age >= span) enter(next === 7 && sun.day < 0.75 ? 0 : next);
    progress = smooth(0, 6, age);
    air = from.map((v, j) => v + (profiles[kind][j] - v) * progress);
    const [cloud, rain, flakes, breeze, fog, bow] = air;
    const wind = breeze * (0.84 + 0.14 * Math.sin(elapsed * 1.68) + 0.17 * Math.sin(elapsed * 0.61));
    drift += dt * (0.12 + wind * 1.8);
    const thaw = flakes > 0.03 ? 0 : (0.005 + 0.016 * sun.day + 0.038 * rain) * dt;
    snow = clamp(snow + flakes * dt * 0.051 - thaw);
    wet = clamp(wet + dt * (rain * 0.13 - 0.004 - 0.014 * sun.day - 0.008 * wind) + Math.min(snow, thaw));
    let thunder = false;
    since += dt;
    if (kind === 2) {
      charge -= dt;
      delay -= dt;
      if (charge <= 0) {
        since = 0;
        charge = 8 + random() * 12;
        delay = 0.62 + random() * 1.85;
      }
      if (delay <= 0) {
        delay = Infinity;
        thunder = true;
      }
    }
    const flash = Math.exp(-since * 4.2);
    const lamps = Math.max(sun.lamps, smooth(0.61, 0.99, cloud) * 0.84);
    const rainbow = bow * (mode === automatic ? sun.day : 1);
    weather = {
      ...sun,
      minute,
      kind,
      pace,
      auto: mode === automatic,
      next: mode === automatic ? next : null,
      remaining: Math.max(0, span - age),
      rain,
      flakes,
      cloud,
      wind,
      fog,
      rainbow,
      flash,
      thunder,
      drift,
      snow,
      wet,
      lamps,
      elapsed,
      name: weatherNames[kind],
      clock: timeLabel(minute),
    };
    return weather;
  }
  return {
    install,
    tick,
    get state() {
      return weather;
    },
  };
}
