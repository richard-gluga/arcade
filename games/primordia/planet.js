// Primordia — Seeded 3D FBM Planet Math, Spherical Navigation, Terraforming & 48-Star Cluster

export function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(ix, iy, iz, seed) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(iz, 2147483647) ^ Math.imul(seed, 1597334677);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

const smooth = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

export function noise3(x, y, z, seed = 1) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = smooth(x - ix);
  const fy = smooth(y - iy);
  const fz = smooth(z - iz);

  const n000 = hash3(ix, iy, iz, seed);
  const n100 = hash3(ix + 1, iy, iz, seed);
  const n010 = hash3(ix, iy + 1, iz, seed);
  const n110 = hash3(ix + 1, iy + 1, iz, seed);
  const n001 = hash3(ix, iy, iz + 1, seed);
  const n101 = hash3(ix + 1, iy, iz + 1, seed);
  const n011 = hash3(ix, iy + 1, iz + 1, seed);
  const n111 = hash3(ix + 1, iy + 1, iz + 1, seed);

  const nx00 = lerp(n000, n100, fx);
  const nx10 = lerp(n010, n110, fx);
  const nx01 = lerp(n001, n101, fx);
  const nx11 = lerp(n011, n111, fx);

  const nxy0 = lerp(nx00, nx10, fy);
  const nxy1 = lerp(nx01, nx11, fy);
  return lerp(nxy0, nxy1, fz) * 2 - 1;
}

export function fbm3(x, y, z, seed = 1, octaves = 4) {
  let sum = 0;
  let amp = 0.52;
  let freq = 1.65;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise3(x * freq, y * freq, z * freq, seed + i * 97);
    norm += amp;
    amp *= 0.5;
    freq *= 2.07;
  }
  return sum / (norm || 1);
}

// =========================================================================
// SPHERICAL TANGENT NAVIGATION (ZERO GIMBAL LOCK, ZERO EDGES)
// =========================================================================

export function normalize3(v) {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

export function dot3(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function cross3(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function tangentBasis(normal) {
  const up = normalize3(normal);
  const ref = Math.abs(up.y) > 0.92 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 };
  const east = normalize3(cross3(ref, up));
  const north = normalize3(cross3(up, east));
  return { east, north, up };
}

export function projectTangent(vec, unitNormal) {
  const up = normalize3(unitNormal);
  const v = vec || { x: 0, y: 0, z: 1 };
  const d = dot3(v, up);
  const tx = v.x - up.x * d;
  const ty = v.y - up.y * d;
  const tz = v.z - up.z * d;
  const len = Math.hypot(tx, ty, tz);
  if (len < 1e-6) {
    return tangentBasis(up).north;
  }
  return { x: tx / len, y: ty / len, z: tz / len };
}

export function stepAlongTangent(unitPos, tangentDir, stepAngle) {
  const up = normalize3(unitPos);
  const dir = projectTangent(tangentDir, up);
  if (Math.abs(stepAngle) < 1e-7) {
    return { pos: up, fwd: dir };
  }
  const c = Math.cos(stepAngle);
  const s = Math.sin(stepAngle);
  const pos = normalize3({
    x: up.x * c + dir.x * s,
    y: up.y * c + dir.y * s,
    z: up.z * c + dir.z * s,
  });
  const fwd = projectTangent(
    {
      x: -up.x * s + dir.x * c,
      y: -up.y * s + dir.y * c,
      z: -up.z * s + dir.z * c,
    },
    pos
  );
  return { pos, fwd };
}

export function rotateTangent(tangentVec, unitNormal, angleRad) {
  const up = normalize3(unitNormal);
  const fwd = projectTangent(tangentVec, up);
  const right = normalize3(cross3(fwd, up));
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  return projectTangent(
    {
      x: fwd.x * c + right.x * s,
      y: fwd.y * c + right.y * s,
      z: fwd.z * c + right.z * s,
    },
    up
  );
}

export function turnTangentToward(currentFwd, desiredFwd, unitNormal, maxStepRad) {
  const up = normalize3(unitNormal);
  const cur = projectTangent(currentFwd, up);
  const des = projectTangent(desiredFwd, up);
  const curRight = normalize3(cross3(cur, up));
  const sinA = dot3(des, curRight);
  const cosA = dot3(des, cur);
  let deltaAngle = Math.atan2(sinA, cosA);
  // Decisive 180-degree pivot tie-breaker so pressing S (reverse) turns smoothly right away
  if (cosA < -0.995 && Math.abs(sinA) < 0.05) {
    deltaAngle = sinA < 0 ? -Math.PI : Math.PI;
  }
  const clamped = Math.max(-maxStepRad, Math.min(maxStepRad, deltaAngle));
  const fwd = rotateTangent(cur, up, clamped);
  return { fwd, deltaAngle };
}

export function smoothAngleLerp(currentAngle, targetAngle, maxStepRad) {
  let diff = ((targetAngle - currentAngle + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  if (Math.abs(Math.abs(diff) - Math.PI) < 0.02) diff = Math.PI;
  const step = Math.max(-maxStepRad, Math.min(maxStepRad, diff));
  return { angle: currentAngle + step, diff };
}

export function moveOnSphere(unitPos, eastDelta, northDelta) {
  const { east, north, up } = tangentBasis(unitPos);
  const tx = east.x * eastDelta + north.x * northDelta;
  const ty = east.y * eastDelta + north.y * northDelta;
  const tz = east.z * eastDelta + north.z * northDelta;
  const stepAngle = Math.hypot(tx, ty, tz);
  if (stepAngle < 1e-7) return up;
  const dir = { x: tx / stepAngle, y: ty / stepAngle, z: tz / stepAngle };
  const c = Math.cos(stepAngle);
  const s = Math.sin(stepAngle);
  return normalize3({
    x: up.x * c + dir.x * s,
    y: up.y * c + dir.y * s,
    z: up.z * c + dir.z * s,
  });
}

export function greatCircleDistance(a, b) {
  const d = Math.max(-1, Math.min(1, dot3(normalize3(a), normalize3(b))));
  return Math.acos(d);
}

// =========================================================================
// PLANETARY TERRAIN & TERRAFORMING (T0 -> T3)
// =========================================================================

export function computeTScore(temp = 0, atmo = 50) {
  // Ideal habitable bullseye is temp = 0 (-100..100), atmo = 50 (0..100)
  const dist = Math.hypot(temp / 1.0, (atmo - 50) * 1.6);
  if (dist <= 22) return 3;
  if (dist <= 45) return 2;
  if (dist <= 72) return 1;
  return 0;
}

export function countBits(mask) {
  let c = 0;
  let m = mask | 0;
  while (m) {
    c += m & 1;
    m >>>= 1;
  }
  return c;
}

export function ecosystemTierCount(floraMask = 0, faunaMask = 0) {
  const plants = countBits(floraMask & 0b111);
  const herbs = countBits(faunaMask & 0b111);
  const carns = countBits((faunaMask >>> 3) & 0b111);
  return { plants, herbs, carns, completeTiers: Math.min(plants, herbs, carns) };
}

export function effectivePlanetTScore(temp, atmo, floraMask = 7, faunaMask = 63) {
  const climateT = computeTScore(temp, atmo);
  if (climateT === 0) return 0;
  const eco = ecosystemTierCount(floraMask, faunaMask);
  // Climate unlocks up to T1 automatically; T2 needs >=1 web tier, T3 needs >=2 web tiers (or lush homeworld)
  if (climateT >= 3 && eco.plants >= 2 && eco.herbs >= 1) return 3;
  if (climateT >= 2 && eco.plants >= 1) return 2;
  return 1;
}

export const PLANET_RADIUS = 52.0;

export function samplePlanetSurface(nx, ny, nz, spec = {}) {
  const seed = spec.seed || 104729;
  const tScore = spec.tScore ?? 3;
  const temp = spec.temp ?? 0;
  const atmo = spec.atmo ?? 50;

  const cont = fbm3(nx, ny, nz, seed, 4);
  const ridge = Math.abs(noise3(nx * 4.2, ny * 4.2, nz * 4.2, seed + 511));
  const detail = noise3(nx * 9.5, ny * 9.5, nz * 9.5, seed + 991) * 0.08;
  const micro = noise3(nx * 24.0, ny * 24.0, nz * 24.0, seed + 1777) * 0.035;
  const fineGrain = noise3(nx * 52.0, ny * 52.0, nz * 52.0, seed + 2903) * 0.025;

  // Elevation in [-1..+1]; ocean level rises with atmosphere & T-score
  const elevation = cont * 0.85 + (1 - ridge) * 0.24 - 0.08 + detail + micro * 0.45;
  const seaLevel = atmo < 12 || temp > 78 ? -0.95 : -0.08 + (tScore * 0.035);
  const aboveSea = elevation - seaLevel;
  const isOcean = aboveSea < 0;
  const isCoast = !isOcean && aboveSea < 0.085;

  const lat = Math.abs(ny);
  // True polar cooling curve (concentrated above ~62 deg latitude so temperate continents stay lush emerald!)
  const localHeat = temp - Math.pow(lat, 2.35) * 34 + detail * 14;
  const shadeJitter = 0.94 + micro * 1.35 + fineGrain * 1.05;

  let r = 0.55;
  let g = 0.44;
  let b = 0.34;
  let biome = 'barren';

  if (isOcean) {
    const depth = Math.min(1, Math.abs(aboveSea) * 2.9);
    if (temp > 65) {
      r = lerp(0.98, 0.52, depth);
      g = lerp(0.45, 0.11, depth);
      b = 0.06;
      biome = 'magma';
    } else if (temp < -55) {
      r = 0.76;
      g = 0.88;
      b = 0.98;
      biome = 'pack_ice';
    } else {
      // Luminous turquoise coral lagoon shelf -> rich deep cobalt seabed
      r = lerp(0.22, 0.02, depth);
      g = lerp(0.84, 0.19, depth);
      b = lerp(0.86, 0.46, depth);
      biome = 'ocean';
    }
  } else if (tScore === 0) {
    const nShade = (0.86 + detail * 2.1) * shadeJitter;
    if (temp > 45) {
      r = (0.5 + Math.max(0, aboveSea) * 0.42) * nShade;
      g = (0.21 + Math.max(0, aboveSea) * 0.16) * nShade;
      b = 0.15 * nShade;
      biome = 'volcanic';
    } else if (temp < -35) {
      r = 0.76 * nShade;
      g = 0.85 * nShade;
      b = 0.96 * nShade;
      biome = 'cryo';
    } else {
      r = (0.58 + aboveSea * 0.2) * nShade;
      g = (0.44 + aboveSea * 0.16) * nShade;
      b = (0.33 + aboveSea * 0.12) * nShade;
      biome = 'cratered';
    }
  } else if (aboveSea > 0.66) {
    const snowBlend = Math.min(1, (aboveSea - 0.66) / 0.16);
    r = lerp(0.48, 0.95, snowBlend) * shadeJitter;
    g = lerp(0.5, 0.97, snowBlend) * shadeJitter;
    b = lerp(0.55, 1.0, snowBlend);
    biome = 'alpine';
  } else if (aboveSea > 0.44) {
    // Craggy alpine slate & heather highlands before snowline
    const rockBlend = (aboveSea - 0.44) / 0.22;
    r = lerp(0.26, 0.48, rockBlend) * shadeJitter;
    g = lerp(0.5, 0.5, rockBlend) * shadeJitter;
    b = lerp(0.27, 0.55, rockBlend) * shadeJitter;
    biome = 'highland';
  } else if (isCoast) {
    const beachT = Math.min(1, aboveSea / 0.085);
    const grassEdge = Math.max(0, (beachT - 0.54) / 0.46);
    const sandR = lerp(0.62, 0.78, Math.min(1, beachT * 1.8));
    const sandG = lerp(0.54, 0.68, Math.min(1, beachT * 1.8));
    const sandB = lerp(0.34, 0.42, Math.min(1, beachT * 1.8));
    r = lerp(sandR, 0.18, grassEdge) * shadeJitter;
    g = lerp(sandG, 0.54, grassEdge) * shadeJitter;
    b = lerp(sandB, 0.19, grassEdge) * shadeJitter;
    biome = 'beach';
  } else if (tScore === 1) {
    r = (0.42 + detail * 0.55) * shadeJitter;
    g = (0.51 + detail * 0.55) * shadeJitter;
    b = 0.24 * shadeJitter;
    biome = 'steppe';
  } else if (localHeat < -23) {
    r = 0.72 * shadeJitter;
    g = 0.82 * shadeJitter;
    b = 0.89;
    biome = 'tundra';
  } else if (localHeat > 22) {
    r = (tScore === 3 ? 0.36 + detail * 0.5 : 0.64 + detail * 0.45) * shadeJitter;
    g = (tScore === 3 ? 0.58 + detail * 0.45 : 0.46 + detail * 0.38) * shadeJitter;
    b = 0.18 * shadeJitter;
    biome = tScore === 3 ? 'savanna' : 'mesa';
  } else {
    // Rich saturated emerald rainforests, mossy glades, winding streams & dirt game trails!
    const lush = Math.max(0, Math.min(1, (ridge + detail * 2.2 + micro * 3.0) * 0.85));
    const streamSignal = Math.abs(noise3(nx * 3.4 + 2.7, ny * 3.4 - 1.9, nz * 3.4 + 3.1, seed + 443));
    if (tScore >= 2 && aboveSea > 0.03 && aboveSea < 0.34 && streamSignal < 0.034) {
      r = 0.13 * shadeJitter;
      g = 0.58 * shadeJitter;
      b = 0.68 * shadeJitter;
      biome = 'stream';
    } else if (tScore >= 2 && aboveSea > 0.03 && aboveSea < 0.36 && streamSignal < 0.068) {
      r = 0.46 * shadeJitter;
      g = 0.39 * shadeJitter;
      b = 0.24 * shadeJitter;
      biome = 'trail';
    } else {
      r = (tScore === 3 ? lerp(0.08, 0.23, lush) : 0.24) * shadeJitter;
      g = (tScore === 3 ? lerp(0.36, 0.57, lush) : 0.48) * shadeJitter;
      b = (tScore === 3 ? lerp(0.13, 0.19, lush) : 0.2) * shadeJitter;
      biome = 'forest';
    }
  }

  const streamCarve =
    !isOcean && tScore >= 2 && aboveSea > 0.03 && aboveSea < 0.34
      ? Math.max(0, 0.045 - Math.abs(noise3(nx * 3.4 + 2.7, ny * 3.4 - 1.9, nz * 3.4 + 3.1, seed + 443))) * 4.2
      : 0;
  const radius =
    PLANET_RADIUS +
    (isOcean ? Math.max(-0.95, aboveSea * 1.25) : Math.max(0.02, aboveSea * 6.4 - streamCarve));

  return {
    elevation,
    seaLevel,
    aboveSea,
    radius,
    isOcean,
    isCoast,
    biome,
    color: [
      Math.max(0, Math.min(1, r)),
      Math.max(0, Math.min(1, g)),
      Math.max(0, Math.min(1, b)),
    ],
  };
}

export function findLandSpots(seed, count = 10, minSeparation = 0.42, preferCoast = false, rngSalt = 0) {
  const rng = mulberry32((seed + rngSalt) ^ 0x5f3759df);
  const spots = [];
  const spec = { seed, tScore: 3, temp: 0, atmo: 50 };
  let guard = 0;
  while (spots.length < count && guard < 3000) {
    guard++;
    const z = rng() * 1.5 - 0.75; // Avoid extreme polar ice caps
    const ang = rng() * Math.PI * 2;
    const rxy = Math.sqrt(Math.max(0, 1 - z * z));
    const p = { x: Math.cos(ang) * rxy, y: z, z: Math.sin(ang) * rxy };
    const surf = samplePlanetSurface(p.x, p.y, p.z, spec);
    if (surf.isOcean || surf.aboveSea < 0.025 || surf.aboveSea > 0.44) continue;
    if (preferCoast && !surf.isCoast && guard < 900) continue;
    if (spots.some(s => greatCircleDistance(s, p) < minSeparation)) continue;
    spots.push({ ...p, radius: surf.radius, biome: surf.biome });
  }
  // Relaxed-separation dry-land pass so we never fall back to ocean spots
  guard = 0;
  while (spots.length < count && guard < 2400) {
    guard++;
    const z = rng() * 1.56 - 0.78;
    const ang = rng() * Math.PI * 2;
    const rxy = Math.sqrt(Math.max(0, 1 - z * z));
    const p = { x: Math.cos(ang) * rxy, y: z, z: Math.sin(ang) * rxy };
    const surf = samplePlanetSurface(p.x, p.y, p.z, spec);
    if (surf.isOcean) continue;
    if (spots.some(s => greatCircleDistance(s, p) < minSeparation * 0.45)) continue;
    spots.push({ ...p, radius: surf.radius, biome: surf.biome });
  }
  while (spots.length < count) {
    const idx = spots.length;
    const ang = (idx / count) * Math.PI * 2;
    const p = normalize3({ x: Math.cos(ang), y: 0.15 * ((idx % 3) - 1), z: Math.sin(ang) });
    const surf = samplePlanetSurface(p.x, p.y, p.z, spec);
    spots.push({ ...p, radius: Math.max(PLANET_RADIUS + 0.15, surf.radius), biome: surf.biome });
  }
  return spots;
}

// =========================================================================
// 48-STAR PROCEDURAL GALACTIC CLUSTER & SPICE ECONOMY
// =========================================================================

export const SPICE_TYPES = Object.freeze([
  { code: 0, id: 'red', name: 'Ruby Spice', color: 0xef4444, basePrice: 280 },
  { code: 1, id: 'yellow', name: 'Amber Spice', color: 0xeab308, basePrice: 460 },
  { code: 2, id: 'blue', name: 'Cobalt Spice', color: 0x3b82f6, basePrice: 740 },
  { code: 3, id: 'green', name: 'Verdant Spice', color: 0x22c55e, basePrice: 1150 },
  { code: 4, id: 'pink', name: 'Rose Spice', color: 0xec4899, basePrice: 1750 },
  { code: 5, id: 'purple', name: 'Astral Spice', color: 0xa855f7, basePrice: 2600 },
]);

export const ALIEN_EMPIRES = Object.freeze([
  { id: 2, name: 'Sylvan Harmony', ethos: 'ecologist', color: 0x34d399, baseRel: 25 },
  { id: 3, name: 'Aureate Guild', ethos: 'trader', color: 0xfacc15, baseRel: 15 },
  { id: 4, name: 'Lyra Chorus', ethos: 'bard', color: 0x38bdf8, baseRel: 30 },
  { id: 5, name: 'Obsidian Bastion', ethos: 'knight', color: 0xf97316, baseRel: -15 },
  { id: 6, name: 'Solaris Covenant', ethos: 'zealot', color: 0xc084fc, baseRel: -20 },
  { id: 7, name: 'The Vortex Hegemony', ethos: 'warrior', color: 0xef4444, baseRel: -85, isCoreGuard: true },
]);

const STAR_PREFIXES = [
  'Sol', 'Vega', 'Lyra', 'Kora', 'Aether', 'Zeta', 'Nova', 'Cygnus',
  'Orion', 'Thala', 'Draco', 'Helios', 'Mira', 'Altair', 'Rigel', 'Deneb',
];
const STAR_SUFFIXES = ['Prime', 'Major', 'Minor', 'Reach', 'Haven', 'Cradle', 'Spire', 'Nexus'];

export function generateStarCluster(seed = 104729) {
  const rng = mulberry32(seed ^ 0x9e3779b9);
  const stars = [];
  const total = 48;

  for (let i = 0; i < total; i++) {
    const isHome = i === 0;
    const isCore = i === total - 1;
    // Spiral radius: Homeworld near outer rim (r ~ 78), Galactic Core at (0, 0, 0)
    const t = isHome ? 0.04 : isCore ? 1.0 : (i / (total - 2)) * 0.92 + 0.05;
    const distFromCenter = isCore ? 0 : (1 - t) * 84 + 9;
    const arm = i % 3;
    const theta = arm * ((Math.PI * 2) / 3) + (1 - t) * 3.8 + (rng() - 0.5) * 0.42;
    const gx = isCore ? 0 : Math.cos(theta) * distFromCenter;
    const gz = isCore ? 0 : Math.sin(theta) * distFromCenter;
    const gy = isCore ? 0 : (rng() - 0.5) * 5.5;

    let owner = 0;
    if (isHome) owner = 1;
    else if (isCore) owner = 0;
    else if (distFromCenter < 23) owner = 7; // Vortex Core blockade!
    else if (rng() > 0.42) owner = 2 + Math.floor(rng() * 5);

    const starColors = [0xfff3c4, 0x93c5fd, 0xfda4af, 0xfde047, 0xfdba74];
    const starColor = isCore ? 0xf5d0fe : isHome ? 0xfef08a : starColors[i % starColors.length];
    const name = isHome
      ? 'Cradle Solis'
      : isCore
        ? 'Galactic Core'
        : `${STAR_PREFIXES[i % STAR_PREFIXES.length]}-${STAR_SUFFIXES[Math.floor(i / 6) % STAR_SUFFIXES.length]} ${i}`;

    const planetCount = isCore ? 1 : isHome ? 4 : 2 + Math.floor(rng() * 3);
    const planets = [];
    for (let p = 0; p < planetCount; p++) {
      const pSeed = (seed + i * 1009 + p * 313) >>> 0;
      const isHomePlanet = isHome && p === 0;
      const isCoreSanctuary = isCore && p === 0;
      let temp = isHomePlanet || isCoreSanctuary ? 0 : Math.round((rng() - 0.5) * 170);
      let atmo = isHomePlanet || isCoreSanctuary ? 50 : Math.round(rng() * 95);
      if (!isHomePlanet && !isCoreSanctuary && p === 1 && i <= 3) {
        // Ensure approachable T0/T1 worlds near homeworld for early terraforming
        temp = 48;
        atmo = 22;
      }
      const flora = isHomePlanet || isCoreSanctuary ? 0b111 : computeTScore(temp, atmo) >= 2 ? 0b011 : 0;
      const fauna = isHomePlanet || isCoreSanctuary ? 0b111111 : flora ? 0b001001 : 0;
      const tScore = isHomePlanet || isCoreSanctuary ? 3 : effectivePlanetTScore(temp, atmo, flora, fauna);

      // Rarer spices appear more frequently closer to core or on harsh worlds
      const spiceRoll = rng() + (1 - distFromCenter / 90) * 0.45;
      const spiceCode = isHomePlanet
        ? 0
        : spiceRoll > 1.12
          ? 5
          : spiceRoll > 0.92
            ? 4
            : spiceRoll > 0.72
              ? 3
              : spiceRoll > 0.5
                ? 2
                : spiceRoll > 0.28
                  ? 1
                  : 0;

      planets.push({
        star: i,
        planet: p,
        seed: pSeed,
        name: isHomePlanet ? 'Primordia Prime' : isCoreSanctuary ? 'Heart of Genesis' : `${name} ${['I', 'II', 'III', 'IV', 'V'][p]}`,
        orbitRadius: 12 + p * 7.5,
        orbitSpeed: 0.22 / (p + 1),
        baseTemp: temp,
        baseAtmo: atmo,
        baseTScore: tScore,
        baseFlora: flora,
        baseFauna: fauna,
        spiceCode,
        baseOwner: isHomePlanet ? 1 : p === 0 ? owner : 0,
        baseColonies: isHomePlanet ? 3 : p === 0 && owner >= 2 ? 2 : 0,
      });
    }

    stars.push({
      index: i,
      name,
      x: Number(gx.toFixed(2)),
      y: Number(gy.toFixed(2)),
      z: Number(gz.toFixed(2)),
      distFromCenter: Number(distFromCenter.toFixed(2)),
      color: starColor,
      isHome,
      isCore,
      baseOwner: owner,
      planets,
    });
  }
  return stars;
}
