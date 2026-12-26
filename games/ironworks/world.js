// Ironworks — Seeded 160x160 Procedural Alien Frontier World, Biomes, Ores, Forests, Hives & Pollution Grid
import { WORLD_SIZE } from './progress.js';

export const BIOME = Object.freeze({
  WATER: 0,
  SAND: 1,
  STEPPE: 2,
  DESERT: 3,
  GRASS: 4,
  GRAVEL: 5,
  PAVED: 6,
});

export const ORE_NONE = 0;
export const ORE_IRON = 1;
export const ORE_COPPER = 2;
export const ORE_COAL = 3;
export const ORE_STONE = 4;
export const ORE_OIL = 5;

export const ORE_TO_ITEM = Object.freeze({
  [ORE_IRON]: 'iron_ore',
  [ORE_COPPER]: 'copper_ore',
  [ORE_COAL]: 'coal',
  [ORE_STONE]: 'stone',
  [ORE_OIL]: 'crude_oil',
});

export const PROP_NONE = 0;
export const PROP_TREE = 1;
export const PROP_ROCK = 2;

export const POLLUTION_CHUNK = 8;
export const POLLUTION_W = WORLD_SIZE / POLLUTION_CHUNK; // 20

export const DEATHWORLD_SEED_MIN = 1_800_000_000;
export const RIBBON_SEED_MIN = 1_900_000_000;
export const SPECIAL_SEED_MAX = 2_000_000_000;

export function isDeathworldSeed(seed) {
  return seed >= DEATHWORLD_SEED_MIN && seed < RIBBON_SEED_MIN;
}

export function isRibbonSeed(seed) {
  return seed >= RIBBON_SEED_MIN && seed < SPECIAL_SEED_MAX;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2d(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function smoothNoise(x, y, scale, seed) {
  const sx = x / scale;
  const sy = y / scale;
  const x0 = Math.floor(sx);
  const y0 = Math.floor(sy);
  const fx = sx - x0;
  const fy = sy - y0;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = hash2d(x0, y0, seed);
  const b = hash2d(x0 + 1, y0, seed);
  const c = hash2d(x0, y0 + 1, seed);
  const d = hash2d(x0 + 1, y0 + 1, seed);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

function fbm(x, y, seed) {
  return (
    smoothNoise(x, y, 22, seed) * 0.52 +
    smoothNoise(x, y, 10, seed + 17) * 0.30 +
    smoothNoise(x, y, 4.5, seed + 53) * 0.18
  );
}

export function tileIdx(x, y) {
  return y * WORLD_SIZE + x;
}

export function inBounds(x, y) {
  return x >= 0 && y >= 0 && x < WORLD_SIZE && y < WORLD_SIZE;
}

export function generateWorld(seed = 42017, mode = 'standard') {
  const rng = mulberry32(seed);
  const ribbon = isRibbonSeed(seed);
  const deathworld = isDeathworldSeed(seed);
  const total = WORLD_SIZE * WORLD_SIZE;
  const biome = new Uint8Array(total);
  const variant = new Uint8Array(total);
  const oreType = new Uint8Array(total);
  const oreAmount = new Int32Array(total);
  const oreBaseAmount = new Int32Array(total);
  const propType = new Uint8Array(total);
  const propHp = new Uint16Array(total);
  const explored = new Uint8Array(total);
  const pollution = new Float32Array(POLLUTION_W * POLLUTION_W);

  const cx = 80;
  const cy = 80;

  // 1. Generate base terrain & lakes (keeping spawn core dry, with a guaranteed starter lake nearby)
  const lakeAngle = ribbon ? 0 : rng() * Math.PI * 2;
  const starterLakeX = ribbon ? cx - 16 : Math.round(cx + Math.cos(lakeAngle) * 18);
  const starterLakeY = ribbon ? cy - 9 : Math.round(cy + Math.sin(lakeAngle) * 18);

  for (let y = 0; y < WORLD_SIZE; y++) {
    for (let x = 0; x < WORLD_SIZE; x++) {
      const i = tileIdx(x, y);
      if (ribbon && (y < 65 || y > 95)) {
        biome[i] = BIOME.WATER;
        variant[i] = Math.floor(hash2d(x, y, seed + 999) * 8);
        continue;
      }
      const distSpawn = Math.hypot(x - cx, y - cy);
      const elev = fbm(x, y, seed + 101);
      const moist = fbm(x, y, seed + 307);
      const lakeDist = Math.hypot(x - starterLakeX, y - starterLakeY) + (smoothNoise(x, y, 4, seed + 77) - 0.5) * 3.5;

      let b = BIOME.STEPPE;
      if (ribbon && (y === 65 || y === 95)) {
        b = BIOME.SAND;
      } else if (lakeDist < 5.2 && distSpawn > 10) {
        b = BIOME.WATER;
      } else if (!ribbon && distSpawn > 16 && elev < 0.305) {
        b = BIOME.WATER;
      } else if (elev < 0.365 || (lakeDist < 6.4 && distSpawn > 10)) {
        b = BIOME.SAND;
      } else if (moist > 0.56) {
        b = BIOME.GRASS;
      } else if (elev > 0.65) {
        b = BIOME.GRAVEL;
      } else if (moist < 0.42) {
        b = BIOME.DESERT;
      } else {
        b = BIOME.STEPPE;
      }

      biome[i] = b;
      variant[i] = Math.floor(hash2d(x, y, seed + 999) * 8);
    }
  }

  // Smooth coastlines: turn isolated 1-tile puddles into sand
  for (let y = 1; y < WORLD_SIZE - 1; y++) {
    for (let x = 1; x < WORLD_SIZE - 1; x++) {
      const i = tileIdx(x, y);
      if (biome[i] === BIOME.WATER) {
        let wn = 0;
        if (biome[tileIdx(x - 1, y)] === BIOME.WATER) wn++;
        if (biome[tileIdx(x + 1, y)] === BIOME.WATER) wn++;
        if (biome[tileIdx(x, y - 1)] === BIOME.WATER) wn++;
        if (biome[tileIdx(x, y + 1)] === BIOME.WATER) wn++;
        if (wn <= 1) biome[i] = BIOME.SAND;
      }
    }
  }

  // Helper to stamp a rich natural mineral patch
  function stampOrePatch(px, py, type, radius, richness) {
    const rCeil = Math.ceil(radius + 2);
    for (let dy = -rCeil; dy <= rCeil; dy++) {
      for (let dx = -rCeil; dx <= rCeil; dx++) {
        const tx = Math.round(px + dx);
        const ty = Math.round(py + dy);
        if (!inBounds(tx, ty)) continue;
        const i = tileIdx(tx, ty);
        if (biome[i] === BIOME.WATER) continue;
        const n = (smoothNoise(tx, ty, 3.2, seed + type * 131) - 0.5) * 2.2;
        const dist = Math.hypot(dx, dy) + n;
        if (dist <= radius) {
          const core = Math.max(0.18, 1 - dist / (radius + 0.4));
          const amt = Math.round(richness * (0.45 + core * 1.15) * (0.85 + hash2d(tx, ty, seed + 55) * 0.3));
          if (oreType[i] === ORE_NONE || amt > oreAmount[i]) {
            oreType[i] = type;
            oreAmount[i] = amt;
            oreBaseAmount[i] = amt;
          }
        }
      }
    }
  }

  // 2. Guaranteed rich Starter Patches around spawn (avoiding the starter lake direction)
  const richnessMul = mode === 'railworld' ? 1.85 : 1.0;
  const starterDefs = [
    { type: ORE_IRON, offsetA: 1.15, dist: 10.5, rad: 4.5, rich: Math.round(2800 * richnessMul) },
    { type: ORE_COPPER, offsetA: 2.6, dist: 11.5, rad: 4.2, rich: Math.round(2600 * richnessMul) },
    { type: ORE_COAL, offsetA: 4.0, dist: 11.5, rad: 4.0, rich: Math.round(2400 * richnessMul) },
    { type: ORE_STONE, offsetA: 5.2, dist: 12.5, rad: 3.5, rich: Math.round(2000 * richnessMul) },
  ];
  for (const sd of starterDefs) {
    const ang = lakeAngle + sd.offsetA;
    const px = cx + Math.cos(ang) * sd.dist;
    const py = ribbon ? Math.max(69, Math.min(91, cy + Math.sin(ang) * 8.5)) : cy + Math.sin(ang) * sd.dist;
    // Ensure dry land under starter patch center
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const tx = Math.round(px + dx);
        const ty = Math.round(py + dy);
        if (inBounds(tx, ty) && (!ribbon || (ty >= 66 && ty <= 94)) && Math.hypot(dx, dy) <= 4.2 && biome[tileIdx(tx, ty)] === BIOME.WATER) {
          biome[tileIdx(tx, ty)] = BIOME.STEPPE;
        }
      }
    }
    stampOrePatch(px, py, sd.type, sd.rad, sd.rich);
  }

  // 3. Outer mineral fields (richer further from spawn!)
  const patchCount = mode === 'railworld' ? 28 : 42;
  const oreCycle = [ORE_IRON, ORE_COPPER, ORE_COAL, ORE_STONE, ORE_IRON, ORE_COPPER];
  for (let k = 0; k < patchCount; k++) {
    const ang = rng() * Math.PI * 2;
    const minD = mode === 'railworld' ? 28 : 22;
    const d = minD + rng() * (WORLD_SIZE * 0.44 - minD);
    const px = ribbon
      ? Math.round(cx + (k % 2 === 0 ? 1 : -1) * (20 + rng() * 52))
      : Math.round(cx + Math.cos(ang) * d);
    const py = ribbon
      ? Math.round(69 + rng() * 22)
      : Math.round(cy + Math.sin(ang) * d);
    if (!inBounds(px, py) || biome[tileIdx(px, py)] === BIOME.WATER) continue;
    const type = oreCycle[k % oreCycle.length];
    const distScale = 1 + (d / 45) * 1.4;
    const rad = (mode === 'railworld' ? 5.2 : 3.8) + rng() * 2.5;
    stampOrePatch(px, py, type, rad, Math.round(2200 * distScale * richnessMul));
  }

  // 4. Crude Oil Fields (1 guaranteed accessible mid-ring field + 6 outer fields)
  const oilSites = [];
  function stampOilField(fx, fy, wells) {
    let placed = 0;
    for (let attempt = 0; attempt < 40 && placed < wells; attempt++) {
      const tx = Math.round(fx + (rng() - 0.5) * 10);
      const ty = ribbon
        ? Math.max(68, Math.min(92, Math.round(fy + (rng() - 0.5) * 8)))
        : Math.round(fy + (rng() - 0.5) * 10);
      if (!inBounds(tx, ty) || tx < 6 || ty < 6 || tx > WORLD_SIZE - 7 || ty > WORLD_SIZE - 7) continue;
      // Ensure 3x3 dry clearance for Oil Derrick
      let clear = true;
      for (let dy = -1; dy <= 1 && clear; dy++) {
        for (let dx = -1; dx <= 1 && clear; dx++) {
          const idx = tileIdx(tx + dx, ty + dy);
          if (biome[idx] === BIOME.WATER || oreType[idx] === ORE_OIL) clear = false;
        }
      }
      if (!clear) continue;
      // Ensure oil wells aren't right next to each other
      if (oilSites.some(o => Math.hypot(o.x - tx, o.y - ty) < 4.2)) continue;
      const idx = tileIdx(tx, ty);
      oreType[idx] = ORE_OIL;
      const yieldPct = Math.round((140 + rng() * 220) * richnessMul);
      oreAmount[idx] = yieldPct * 1000;
      oreBaseAmount[idx] = yieldPct * 1000;
      oilSites.push({ x: tx, y: ty });
      placed++;
    }
  }

  // Guaranteed mid-ring oil field ~26 tiles away
  const oilAng = lakeAngle + Math.PI;
  const guarOilX = ribbon ? cx + 26 : Math.round(cx + Math.cos(oilAng) * 26);
  const guarOilY = ribbon ? cy : Math.round(cy + Math.sin(oilAng) * 26);
  for (let dy = -5; dy <= 5; dy++) {
    for (let dx = -5; dx <= 5; dx++) {
      const tx = guarOilX + dx;
      const ty = guarOilY + dy;
      if (inBounds(tx, ty) && (!ribbon || (ty >= 66 && ty <= 94)) && biome[tileIdx(tx, ty)] === BIOME.WATER) biome[tileIdx(tx, ty)] = BIOME.DESERT;
    }
  }
  stampOilField(guarOilX, guarOilY, 4);

  for (let f = 0; f < 6; f++) {
    const a = rng() * Math.PI * 2;
    const d = 34 + rng() * 34;
    const fx = ribbon ? cx + (f % 2 === 0 ? 1 : -1) * (36 + rng() * 34) : cx + Math.cos(a) * d;
    const fy = ribbon ? 72 + rng() * 16 : cy + Math.sin(a) * d;
    stampOilField(fx, fy, 3 + Math.floor(rng() * 3));
  }

  // 5. Forests (absorb pollution!) & Weathered Boulders (quick Stone/Coal)
  for (let y = 2; y < WORLD_SIZE - 2; y++) {
    for (let x = 2; x < WORLD_SIZE - 2; x++) {
      const i = tileIdx(x, y);
      if (biome[i] === BIOME.WATER || oreType[i] !== ORE_NONE) continue;
      const distSpawn = Math.hypot(x - cx, y - cy);
      if (distSpawn < 5.5) continue;
      const forest = smoothNoise(x, y, 7.5, seed + 613);
      const r = hash2d(x, y, seed + 719);
      if (biome[i] === BIOME.GRASS && forest > 0.56 && r < 0.42) {
        propType[i] = PROP_TREE;
        propHp[i] = 50;
      } else if (biome[i] === BIOME.STEPPE && forest > 0.64 && r < 0.24) {
        propType[i] = PROP_TREE;
        propHp[i] = 45;
      } else if ((biome[i] === BIOME.GRAVEL || biome[i] === BIOME.DESERT) && r < 0.025) {
        propType[i] = PROP_ROCK;
        propHp[i] = 120;
      }
    }
  }

  // Guarantee a small grove of trees near spawn for starter Timber
  for (let k = 0; k < 14; k++) {
    const a = lakeAngle - 0.75 + (rng() - 0.5) * 0.9;
    const d = 6.5 + rng() * 5.5;
    const tx = Math.round(cx + Math.cos(a) * d);
    const ty = Math.round(cy + Math.sin(a) * d);
    if (inBounds(tx, ty)) {
      const i = tileIdx(tx, ty);
      if (biome[i] !== BIOME.WATER && oreType[i] === ORE_NONE) {
        propType[i] = PROP_TREE;
        propHp[i] = 50;
      }
    }
  }

  // 6. Alien Spore Hives (outside safe starting perimeter; denser in Deathworld, East/West in Ribbon!)
  const hives = [];
  const hiveClusters = mode === 'peaceful' ? 8 : deathworld ? 26 : 14;
  for (let c = 0; c < hiveClusters; c++) {
    const a = (c / hiveClusters) * Math.PI * 2 + (rng() - 0.5) * 0.35;
    const minHiveD = deathworld ? 28 : 36;
    const d = minHiveD + rng() * 34;
    const hx = ribbon
      ? Math.round(cx + (c % 2 === 0 ? 1 : -1) * (34 + rng() * 36))
      : Math.round(cx + Math.cos(a) * d);
    const hy = ribbon
      ? Math.round(69 + rng() * 22)
      : Math.round(cy + Math.sin(a) * d);
    if (!inBounds(hx, hy) || hx < 8 || hy < 8 || hx > WORLD_SIZE - 9 || hy > WORLD_SIZE - 9) continue;
    if (biome[tileIdx(hx, hy)] === BIOME.WATER) continue;
    const nestCount = (deathworld ? 2 : 1) + (d > 50 ? 2 : 1);
    for (let n = 0; n < nestCount; n++) {
      const nx = Math.max(6, Math.min(WORLD_SIZE - 7, hx + Math.round((rng() - 0.5) * 7)));
      const ny = ribbon
        ? Math.max(67, Math.min(93, hy + Math.round((rng() - 0.5) * 5)))
        : Math.max(6, Math.min(WORLD_SIZE - 7, hy + Math.round((rng() - 0.5) * 7)));
      const idx = tileIdx(nx, ny);
      if (biome[idx] === BIOME.WATER || hives.some(h => Math.hypot(h.x - nx, h.y - ny) < 3.6)) continue;
      propType[idx] = PROP_NONE;
      const baseHp = (deathworld ? 520 : 380) + Math.round(d * 4);
      hives.push({
        id: hives.length + 1,
        x: nx,
        y: ny,
        hp: baseHp,
        maxHp: baseHp,
        spawnCd: (deathworld ? 2.5 : 4) + rng() * 5,
        absorbed: 0,
      });
    }
  }

  // Reveal initial area around spawn
  for (let dy = -22; dy <= 22; dy++) {
    for (let dx = -22; dx <= 22; dx++) {
      const tx = cx + dx;
      const ty = cy + dy;
      if (inBounds(tx, ty) && dx * dx + dy * dy <= 22 * 22) {
        explored[tileIdx(tx, ty)] = 1;
      }
    }
  }

  return {
    seed,
    mode,
    width: WORLD_SIZE,
    height: WORLD_SIZE,
    biome,
    variant,
    oreType,
    oreAmount,
    oreBaseAmount,
    propType,
    propHp,
    explored,
    pollution,
    hives,
    starterLake: { x: starterLakeX, y: starterLakeY },
  };
}

export function revealRadius(world, cx, cy, radius) {
  const r2 = radius * radius;
  const r = Math.ceil(radius);
  for (let dy = -r; dy <= r; dy++) {
    const ty = Math.floor(cy + dy);
    if (ty < 0 || ty >= world.height) continue;
    for (let dx = -r; dx <= r; dx++) {
      const tx = Math.floor(cx + dx);
      if (tx < 0 || tx >= world.width) continue;
      if (dx * dx + dy * dy <= r2) {
        world.explored[tileIdx(tx, ty)] = 1;
      }
    }
  }
}

export function addPollution(world, tileX, tileY, amount) {
  const px = Math.max(0, Math.min(POLLUTION_W - 1, Math.floor(tileX / POLLUTION_CHUNK)));
  const py = Math.max(0, Math.min(POLLUTION_W - 1, Math.floor(tileY / POLLUTION_CHUNK)));
  const idx = py * POLLUTION_W + px;
  world.pollution[idx] = Math.min(5000, world.pollution[idx] + amount);
}

export function stepPollution(world, dt) {
  // Called once per second: natural soil + forest absorption & cellular diffusion
  const p = world.pollution;
  const next = new Float32Array(p.length);
  for (let cy = 0; cy < POLLUTION_W; cy++) {
    for (let cx = 0; cx < POLLUTION_W; cx++) {
      const idx = cy * POLLUTION_W + cx;
      let val = p[idx];
      if (val < 0.05) continue;
      // Count trees in chunk (quick sampled stride-2 scan for speed)
      let trees = 0;
      const x0 = cx * POLLUTION_CHUNK;
      const y0 = cy * POLLUTION_CHUNK;
      for (let ty = y0; ty < y0 + POLLUTION_CHUNK; ty += 2) {
        for (let tx = x0; tx < x0 + POLLUTION_CHUNK; tx += 2) {
          if (world.propType[tileIdx(tx, ty)] === PROP_TREE) trees++;
        }
      }
      const absorb = (0.35 + trees * 0.45) * dt;
      val = Math.max(0, val - absorb);
      // Diffuse 14% to orthogonal neighbors
      const spread = val * 0.14 * Math.min(1, dt);
      const keep = val - spread;
      next[idx] += keep;
      const share = spread / 4;
      if (cx > 0) next[idx - 1] += share;
      if (cx < POLLUTION_W - 1) next[idx + 1] += share;
      if (cy > 0) next[idx - POLLUTION_W] += share;
      if (cy < POLLUTION_W - 1) next[idx + POLLUTION_W] += share;
    }
  }
  p.set(next);
}

export function pollutionAt(world, tileX, tileY) {
  const px = Math.max(0, Math.min(POLLUTION_W - 1, Math.floor(tileX / POLLUTION_CHUNK)));
  const py = Math.max(0, Math.min(POLLUTION_W - 1, Math.floor(tileY / POLLUTION_CHUNK)));
  return world.pollution[py * POLLUTION_W + px];
}
