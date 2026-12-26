import { GRID_COLS, GRID_ROWS, GRID_BITS, HEX_LEN } from './contract.js';
import { BODY_DATA } from './data.js';

export const ROCK = Object.freeze({
  EMPTY: 0,
  REGOLITH: 1,
  BASALT: 2,
  TITANIUM: 3,
  OBSIDIAN: 4,
  VOIDSTONE: 5,
  VAULT_SEAL: 6,
  BEDROCK: 7,
  STARSTEEL: 8,
  QUANTUM: 9,
  DIAMONDITE: 10,
  PLASMA_CORE: 11,
});

export const ROCK_META = Object.freeze({
  [ROCK.EMPTY]:      { name: 'Open Tunnel',       hardness: 0,  hp: 0,    color: '#0e1323' },
  [ROCK.REGOLITH]:   { name: 'Regolith',          hardness: 1,  hp: 0.55, color: '#6b5e57' },
  [ROCK.BASALT]:     { name: 'Dense Basalt',      hardness: 2,  hp: 1.05, color: '#4d5163' },
  [ROCK.TITANIUM]:   { name: 'Titanium Crust',    hardness: 3,  hp: 1.65, color: '#5c6d85' },
  [ROCK.OBSIDIAN]:   { name: 'Meteoric Obsidian', hardness: 4,  hp: 2.35, color: '#392847' },
  [ROCK.VOIDSTONE]:  { name: 'Voidstone Core',    hardness: 5,  hp: 3.10, color: '#25213d' },
  [ROCK.VAULT_SEAL]: { name: 'Precursor Seal',    hardness: 99, hp: 99,   color: '#bfa158' },
  [ROCK.BEDROCK]:    { name: 'Core Bedrock',      hardness: 99, hp: 999,  color: '#1b1d29' },
  [ROCK.STARSTEEL]:  { name: 'Starsteel Alloy',   hardness: 6,  hp: 4.10, color: '#694a3c' },
  [ROCK.QUANTUM]:    { name: 'Quantum Crust',     hardness: 7,  hp: 5.20, color: '#3d2c66' },
  [ROCK.DIAMONDITE]: { name: 'Abyssal Diamondite',hardness: 8,  hp: 6.50, color: '#2b5e6e' },
  [ROCK.PLASMA_CORE]:{ name: 'Volatile Plasma Core', hardness: 1, hp: 0.42, color: '#ff3b5c' },
});

const TIER_TO_ROCK = [
  ROCK.EMPTY,
  ROCK.REGOLITH,
  ROCK.BASALT,
  ROCK.TITANIUM,
  ROCK.OBSIDIAN,
  ROCK.VOIDSTONE,
  ROCK.STARSTEEL,
  ROCK.QUANTUM,
  ROCK.DIAMONDITE,
];

export const SURFACE_ROW = 3;
export const PAD_CENTER_X = 14;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function encodeBits(arr) {
  let out = '';
  for (let i = 0; i < GRID_BITS; i += 4) {
    const nib =
      ((arr[i] ? 1 : 0) << 3) |
      ((arr[i + 1] ? 1 : 0) << 2) |
      ((arr[i + 2] ? 1 : 0) << 1) |
      (arr[i + 3] ? 1 : 0);
    out += nib.toString(16);
  }
  return out;
}

export function decodeBits(hex) {
  const arr = new Uint8Array(GRID_BITS);
  if (typeof hex !== 'string' || hex.length !== HEX_LEN) return arr;
  for (let i = 0; i < HEX_LEN; i++) {
    const nib = parseInt(hex[i], 16) || 0;
    const base = i * 4;
    arr[base] = (nib >> 3) & 1;
    arr[base + 1] = (nib >> 2) & 1;
    arr[base + 2] = (nib >> 1) & 1;
    arr[base + 3] = nib & 1;
  }
  return arr;
}

export function emptyHexMask() {
  return '0'.repeat(HEX_LEN);
}

export const tileIndex = (c, r) => r * GRID_COLS + c;
export const inBounds = (c, r) => c >= 0 && c < GRID_COLS && r >= 0 && r < GRID_ROWS;

function pickWeighted(list, rand) {
  const total = list.reduce((s, [, w]) => s + w, 0);
  let roll = rand() * total;
  for (const [id, w] of list) {
    roll -= w;
    if (roll <= 0) return id;
  }
  return list[list.length - 1][0];
}

export function isDiggableRock(rk) {
  return rk !== ROCK.EMPTY && rk !== ROCK.BEDROCK && rk !== ROCK.VAULT_SEAL;
}

/**
 * Deterministically builds an asteroid/meteorite subterranean tile map from (bodyId, seed).
 */
export function generateAsteroidMap(bodyId, seed, { dugHex = null, scannedHex = null, claimedArtifacts = [] } = {}) {
  const body = BODY_DATA[bodyId] || BODY_DATA['pebble-reach'];
  const rand = mulberry32((seed ^ (body.zone * 9973)) >>> 0);
  const rock = new Uint8Array(GRID_BITS);
  const mineral = new Array(GRID_BITS).fill(null);
  const hazard = new Array(GRID_BITS).fill(null);
  const secret = new Uint8Array(GRID_BITS);
  const vaultRoom = new Uint8Array(GRID_BITS);
  const geodeRoom = new Uint8Array(GRID_BITS);
  let artifactPos = null;
  let vaultCenter = null;
  let shrinePos = null;
  let cachePos = null;
  const geodes = [];

  const maxTier = Math.max(1, Math.min(8, body.maxHardness || 2));

  // 1. Base stratified rock silhouette (rounded asteroid/meteorite bowl)
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      const idx = tileIndex(c, r);
      if (r < SURFACE_ROW) {
        rock[idx] = ROCK.EMPTY;
        continue;
      }
      const dx = (c - (GRID_COLS - 1) / 2) / (GRID_COLS / 2);
      const dy = (r - SURFACE_ROW) / (GRID_ROWS - SURFACE_ROW);
      const bowl = dx * dx * 0.72 + Math.max(0, dy - 0.15) * Math.max(0, dy - 0.15) * 0.92;
      if (c === 0 || c === GRID_COLS - 1 || r === GRID_ROWS - 1 || bowl > 1.03) {
        rock[idx] = ROCK.BEDROCK;
        continue;
      }
      if (r === SURFACE_ROW) {
        rock[idx] = TIER_TO_ROCK[body.zone >= 6 ? 4 : body.zone >= 5 ? 3 : 1];
        continue;
      }
      const depthFrac = (r - SURFACE_ROW) / (GRID_ROWS - SURFACE_ROW - 1);
      const jitter = (rand() - 0.5) * 0.18;
      const d = Math.max(0, Math.min(1, depthFrac + jitter));

      // Forgiving entry pocket right underneath the rocket landing pad
      if (r <= 6 && Math.abs(c - PAD_CENTER_X) <= 5) {
        const entryTier = body.zone >= 6 ? 5 : body.zone >= 5 ? 4 : body.zone >= 4 ? 3 : 1;
        rock[idx] = TIER_TO_ROCK[Math.min(maxTier, entryTier)];
        continue;
      }

      const minDepthTier = body.zone >= 6 ? 4 : body.zone >= 5 ? 3 : 1;
      const tier = Math.max(minDepthTier, Math.min(maxTier, minDepthTier + Math.floor(d * (maxTier - minDepthTier + 1.35))));
      rock[idx] = TIER_TO_ROCK[tier];
    }
  }

  // 2. Carve organic natural caverns underground
  const cavernCount = 3 + (body.zone >= 3 ? 1 : 0) + (body.zone >= 5 ? 1 : 0);
  for (let i = 0; i < cavernCount; i++) {
    const cx = 5 + Math.floor(rand() * (GRID_COLS - 10));
    const cy = 9 + Math.floor((i / cavernCount) * 19 + rand() * 3.5);
    const rx = 2.2 + rand() * 1.9;
    const ry = 1.6 + rand() * 1.4;
    for (let r = Math.max(5, Math.floor(cy - ry)); r <= Math.min(GRID_ROWS - 4, Math.ceil(cy + ry)); r++) {
      for (let c = Math.max(2, Math.floor(cx - rx)); c <= Math.min(GRID_COLS - 3, Math.ceil(cx + rx)); c++) {
        const idx = tileIndex(c, r);
        if (rock[idx] === ROCK.BEDROCK) continue;
        const dist = ((c - cx) / rx) ** 2 + ((r - cy) / ry) ** 2;
        if (dist <= 0.92 + (rand() - 0.5) * 0.25) {
          rock[idx] = ROCK.EMPTY;
        }
      }
    }
  }

  // 3. Place clustered mineral veins (richer deeper!)
  const veinCount = 28 + body.zone * 4;
  for (let v = 0; v < veinCount; v++) {
    const r0 = 4 + Math.floor(rand() * (GRID_ROWS - 7));
    const c0 = 2 + Math.floor(rand() * (GRID_COLS - 4));
    const idx0 = tileIndex(c0, r0);
    if (!isDiggableRock(rock[idx0])) continue;

    const depthBias = (r0 - 4) / (GRID_ROWS - 7);
    const weighted = body.minerals.map(([mId, w], i) => [mId, w * (1 + depthBias * i * 0.9)]);
    const chosen = pickWeighted(weighted, rand);
    const clusterSize = 2 + Math.floor(rand() * 3);
    let cc = c0;
    let rr = r0;
    for (let k = 0; k < clusterSize; k++) {
      if (inBounds(cc, rr)) {
        const idx = tileIndex(cc, rr);
        if (isDiggableRock(rock[idx]) && !mineral[idx]) {
          mineral[idx] = chosen;
          if (r0 > 17 && rand() < 0.36) secret[idx] = 1;
        }
      }
      const dir = Math.floor(rand() * 4);
      cc += [1, -1, 0, 0][dir];
      rr += [0, 0, 1, -1][dir];
    }
  }

  // 4. Add a buried Secret Motherlode pocket (shimmers when Sonar pinged!)
  const lodeC = 6 + Math.floor(rand() * (GRID_COLS - 12));
  const lodeR = 12 + Math.floor(rand() * 9);
  const topOre = body.vaultMinerals[body.vaultMinerals.length - 1] || body.minerals[0][0];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const c = lodeC + dc;
      const r = lodeR + dr;
      if (!inBounds(c, r)) continue;
      const idx = tileIndex(c, r);
      if (isDiggableRock(rock[idx])) {
        mineral[idx] = topOre;
        secret[idx] = 1;
      }
    }
  }

  // 5. Place Hazard Pockets on hazardous bodies guarding bonus gems!
  if (body.hazard && body.hazard !== 'none') {
    const pocketCount = 2 + (body.zone >= 4 ? 1 : 0);
    for (let p = 0; p < pocketCount; p++) {
      const hx = 6 + Math.floor(rand() * (GRID_COLS - 12));
      const hy = 13 + p * 6 + Math.floor(rand() * 3);
      for (let dr = -1; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const c = hx + dc;
          const r = hy + dr;
          if (!inBounds(c, r)) continue;
          const idx = tileIndex(c, r);
          if (rock[idx] === ROCK.BEDROCK) continue;
          const d = Math.hypot(dc * 0.85, dr);
          if (d <= 2.1) {
            hazard[idx] = body.hazard;
            if (d <= 1.2 && isDiggableRock(rock[idx])) {
              mineral[idx] = topOre;
              secret[idx] = 1;
            }
          }
        }
      }
    }
  }

  // 6. Carve a hand-crafted Secret Precursor Vault sealed behind Precursor Bulkhead tiles!
  if (body.hasVault) {
    const vc = body.zone === 1 ? 14 : (rand() < 0.5 ? 9 : 18);
    const vr = body.zone === 1 ? 15 : 22 + Math.floor(rand() * 5);
    vaultCenter = { c: vc, r: vr };
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -3; dc <= 3; dc++) {
        const c = vc + dc;
        const r = vr + dr;
        if (!inBounds(c, r)) continue;
        const idx = tileIndex(c, r);
        const isBorder = Math.abs(dr) === 2 || Math.abs(dc) === 3;
        if (isBorder) {
          rock[idx] = ROCK.VAULT_SEAL;
          mineral[idx] = null;
          hazard[idx] = null;
          secret[idx] = 1;
        } else {
          vaultRoom[idx] = 1;
          secret[idx] = 1;
          hazard[idx] = null;
          if (dr === 1 && (dc === -2 || dc === 2)) {
            rock[idx] = ROCK.REGOLITH;
            mineral[idx] = body.vaultMinerals[0] || topOre;
          } else if (dr === 1 && (dc === -1 || dc === 1)) {
            rock[idx] = ROCK.REGOLITH;
            mineral[idx] = body.vaultMinerals[body.vaultMinerals.length - 1] || topOre;
          } else {
            rock[idx] = ROCK.EMPTY;
            mineral[idx] = null;
          }
        }
      }
    }
    if (body.artifactId && !claimedArtifacts.includes(body.artifactId)) {
      artifactPos = { c: vc, r: vr + 1, id: body.artifactId };
    }
  }

  // 6b. Carve Living Crystal Geode Motherlode Caverns (hollow shimmering pockets bursting with crystals!)
  const geodeCount = (body.extraGeodes || 0) + 1;
  for (let g = 0; g < geodeCount; g++) {
    let gc = 5 + Math.floor(rand() * (GRID_COLS - 10));
    let gr = 10 + g * 5 + Math.floor(rand() * 5);
    if (gr >= GRID_ROWS - 5) gr = 11 + (g * 4) % 10;
    // Shift cleanly away from Precursor Vault so every asteroid guarantees its Living Geode!
    if (vaultCenter && Math.abs(gc - vaultCenter.c) <= 5 && Math.abs(gr - vaultCenter.r) <= 4) {
      gc = vaultCenter.c >= 14 ? 6 : GRID_COLS - 7;
    }
    const geodeOre = body.vaultMinerals[body.vaultMinerals.length - 1] || topOre;
    geodes.push({ c: gc, r: gr, ore: geodeOre, triggered: false });
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const c = gc + dc;
        const r = gr + dr;
        if (!inBounds(c, r)) continue;
        const idx = tileIndex(c, r);
        if (rock[idx] === ROCK.BEDROCK || rock[idx] === ROCK.VAULT_SEAL || vaultRoom[idx]) continue;
        const inner = Math.abs(dc) <= 1 && dr === 0;
        if (inner) {
          rock[idx] = ROCK.EMPTY;
          mineral[idx] = null;
          geodeRoom[idx] = 1;
          secret[idx] = 1;
        } else {
          if (isDiggableRock(rock[idx])) {
            mineral[idx] = geodeOre;
            secret[idx] = 1;
            geodeRoom[idx] = 1;
          }
        }
      }
    }
  }

  // 6c. Embed Volatile Plasma Cores (explosive chain-reaction blocks hidden in rock strata!)
  const plasmaCount = Math.min(5, 1 + Math.ceil(body.zone * 0.75));
  for (let p = 0; p < plasmaCount; p++) {
    const pc = 4 + Math.floor(rand() * (GRID_COLS - 8));
    const pr = 7 + Math.floor(rand() * (GRID_ROWS - 12));
    if (vaultCenter && Math.abs(pc - vaultCenter.c) <= 4 && Math.abs(pr - vaultCenter.r) <= 3) continue;
    const idx = tileIndex(pc, pr);
    if (isDiggableRock(rock[idx]) && !vaultRoom[idx]) {
      rock[idx] = ROCK.PLASMA_CORE;
      mineral[idx] = null;
      secret[idx] = 1;
      // 45% chance to place a second chained plasma core 2 tiles away for thrilling double blasts!
      if (rand() < 0.45 && inBounds(pc + 2, pr) && isDiggableRock(rock[tileIndex(pc + 2, pr)])) {
        rock[tileIndex(pc + 2, pr)] = ROCK.PLASMA_CORE;
        mineral[tileIndex(pc + 2, pr)] = null;
        secret[tileIndex(pc + 2, pr)] = 1;
      }
    }
  }

  // 6d. Place a Lost Prospector Black-Box cache in a small hidden pocket!
  {
    let bc = 4 + Math.floor(rand() * (GRID_COLS - 8));
    const br = 9 + Math.floor(rand() * 11);
    if (vaultCenter && Math.abs(bc - vaultCenter.c) <= 4 && Math.abs(br - vaultCenter.r) <= 3) {
      bc = vaultCenter.c >= 14 ? 5 : GRID_COLS - 6;
    }
    if (inBounds(bc, br) && rock[tileIndex(bc, br)] !== ROCK.BEDROCK && rock[tileIndex(bc, br)] !== ROCK.VAULT_SEAL) {
      const idx = tileIndex(bc, br);
      rock[idx] = ROCK.EMPTY;
      mineral[idx] = null;
      secret[idx] = 1;
      cachePos = { c: bc, r: br, logIndex: Math.floor(rand() * 8) };
    }
  }

  // 6e. Place a deep Ancient Overdrive Shrine below 55m (row 17+) on Ring 2+ or Vault worlds!
  if (body.zone >= 2 || body.id === 'dusty-hollow' || body.id === 'chrono-vault') {
    const sc = vaultCenter ? (vaultCenter.c > 14 ? 7 : 20) : 14;
    const sr = 19 + Math.floor(rand() * 7);
    if (inBounds(sc, sr) && rock[tileIndex(sc, sr)] !== ROCK.BEDROCK) {
      for (let dc = -1; dc <= 1; dc++) {
        for (let dr = -1; dr <= 0; dr++) {
          const idx = tileIndex(sc + dc, sr + dr);
          if (rock[idx] !== ROCK.BEDROCK && rock[idx] !== ROCK.VAULT_SEAL) {
            rock[idx] = ROCK.EMPTY;
            mineral[idx] = null;
            secret[idx] = 1;
          }
        }
      }
      shrinePos = { c: sc, r: sr };
    }
  }

  // 7. Apply saved excavation & sonar bitmasks
  const dug = dugHex ? decodeBits(dugHex) : new Uint8Array(GRID_BITS);
  const scanned = scannedHex ? decodeBits(scannedHex) : new Uint8Array(GRID_BITS);
  for (let i = 0; i < GRID_BITS; i++) {
    if (dug[i]) {
      rock[i] = ROCK.EMPTY;
      mineral[i] = null;
    }
  }
  if (cachePos && dug[tileIndex(cachePos.c, cachePos.r)]) cachePos = null;
  if (shrinePos && dug[tileIndex(shrinePos.c, shrinePos.r)]) shrinePos = null;
  for (const g of geodes) {
    if (dug[tileIndex(g.c, g.r)]) g.triggered = true;
  }
  for (let r = 0; r <= SURFACE_ROW + 1; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      scanned[tileIndex(c, r)] = 1;
    }
  }

  let totalOre = 0;
  for (let i = 0; i < GRID_BITS; i++) {
    if (mineral[i]) totalOre++;
  }

  return {
    bodyId: body.id,
    body,
    seed,
    cols: GRID_COLS,
    rows: GRID_ROWS,
    rock,
    mineral,
    hazard,
    secret,
    vaultRoom,
    geodeRoom,
    geodes,
    dug,
    scanned,
    artifactPos,
    vaultCenter,
    shrinePos,
    cachePos,
    totalOre,
    initialOre: Math.max(1, totalOre),
  };
}

export function revealAround(map, cx, cy, radius, { sonar = false } = {}) {
  const r2 = radius * radius;
  let newlyRevealedSecrets = 0;
  const minR = Math.max(0, Math.floor(cy - radius));
  const maxR = Math.min(map.rows - 1, Math.ceil(cy + radius));
  const minC = Math.max(0, Math.floor(cx - radius));
  const maxC = Math.min(map.cols - 1, Math.ceil(cx + radius));
  for (let r = minR; r <= maxR; r++) {
    for (let c = minC; c <= maxC; c++) {
      const dx = c + 0.5 - cx;
      const dy = r + 0.5 - cy;
      if (dx * dx + dy * dy <= r2) {
        const idx = tileIndex(c, r);
        if (!map.scanned[idx]) {
          map.scanned[idx] = 1;
          if (sonar && (map.secret[idx] || map.rock[idx] === ROCK.VAULT_SEAL)) {
            newlyRevealedSecrets++;
          }
        }
      }
    }
  }
  return newlyRevealedSecrets;
}
