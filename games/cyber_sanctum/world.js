export function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const BIOMES = Object.freeze([
  {
    id: 'undercroft',
    name: 'Neon Undercroft',
    matIndex: 0,
    floorA: '#111827',
    floorB: '#162033',
    accent: '#1b2c47',
    wallTop: '#1f2b42',
    wallSide: '#0b101d',
    neon: '#22e6ff',
    secondary: '#ff3ec9',
    torchColor: '#ff9d47',
    ambientRgb: [22, 27, 42],
    ambient: 'rgba(34, 230, 255, 0.08)',
  },
  {
    id: 'biolabs',
    name: 'Bio-Thaumic Labs',
    matIndex: 2,
    floorA: '#0f1f1c',
    floorB: '#142925',
    accent: '#1b3b33',
    wallTop: '#1e3831',
    wallSide: '#091412',
    neon: '#3dff9e',
    secondary: '#b8ff3d',
    torchColor: '#5bffb0',
    ambientRgb: [18, 30, 26],
    ambient: 'rgba(61, 255, 158, 0.08)',
  },
  {
    id: 'reactor',
    name: 'Cinder Reactor Vaults',
    matIndex: 3,
    floorA: '#211315',
    floorB: '#2b181a',
    accent: '#3d201c',
    wallTop: '#3b2224',
    wallSide: '#13090a',
    neon: '#ff7b29',
    secondary: '#ff2e63',
    torchColor: '#ff7b29',
    ambientRgb: [34, 20, 18],
    ambient: 'rgba(255, 123, 41, 0.09)',
  },
  {
    id: 'astral',
    name: 'Astral Mainframe Abyss',
    matIndex: 4,
    floorA: '#151129',
    floorB: '#1c1636',
    accent: '#291f4d',
    wallTop: '#2c2252',
    wallSide: '#0c081a',
    neon: '#b86bff',
    secondary: '#29f2ff',
    torchColor: '#c480ff',
    ambientRgb: [24, 18, 40],
    ambient: 'rgba(184, 107, 255, 0.09)',
  },
]);

export const TOWN_THEME = Object.freeze({
  id: 'town',
  name: 'Sanctum Plaza',
  matIndex: 0,
  floorA: '#121829',
  floorB: '#172036',
  accent: '#212d4a',
  wallTop: '#263554',
  wallSide: '#0c111f',
  neon: '#3bf0ff',
  secondary: '#ff4fd8',
  torchColor: '#ff9b42',
  ambientRgb: [94, 104, 134],
  ambient: 'rgba(59, 240, 255, 0.1)',
});

export const MONSTER_TYPES = Object.freeze([
  { id: 'ghoul', name: 'Scrap-Ghoul', color: '#ff5577', radius: 0.42, hp: 38, dmg: 9, speed: 3.1, range: 1.15, cd: 0.95, ranged: false },
  { id: 'acolyte', name: 'Arc Acolyte', color: '#38e8ff', radius: 0.4, hp: 30, dmg: 11, speed: 2.35, range: 6.2, cd: 1.45, ranged: true },
  { id: 'juggernaut', name: 'Riot Juggernaut', color: '#ff9b38', radius: 0.56, hp: 68, dmg: 15, speed: 2.05, range: 1.35, cd: 1.35, ranged: false },
  { id: 'stalker', name: 'Phase Stalker', color: '#c76bff', radius: 0.4, hp: 34, dmg: 13, speed: 3.45, range: 1.15, cd: 0.85, ranged: false },
  { id: 'weaver', name: 'Necro-Weaver', color: '#3dff9e', radius: 0.45, hp: 44, dmg: 12, speed: 2.2, range: 6.6, cd: 1.65, ranged: true },
]);

export const ELITE_AFFIXES = Object.freeze([
  'Overclocked',
  'Arc-Shielded',
  'Vampiric',
  'Cryo-Hexed',
  'Molten',
  'Blink-Wired',
]);

export const BOSS_NAMES = Object.freeze([
  'Archon Vex-9 · Conduit Sovereign',
  'Malakor · Bio-Thaumic Seraph',
  'Vulcanis · Reactor Overlord',
  'Nyx-Prime · Astral Lich-Core',
]);

export function biomeForFloor(floor) {
  return BIOMES[Math.floor(Math.max(0, floor - 1) / 3) % BIOMES.length];
}

export function generateTown(hero, spawnAt = 'plaza') {
  const width = 32;
  const height = 22;
  const tiles = Array.from({ length: height }, () => Array(width).fill(0));
  const explored = Array.from({ length: height }, () => Array(width).fill(true));

  for (let y = 3; y <= 18; y++) {
    for (let x = 3; x <= 22; x++) {
      tiles[y][x] = (x >= 11 && x <= 17 && y >= 8 && y <= 13) ? 2 : 1;
    }
  }
  // Glowing East Causeway to the Abyssal Breach (Dungeon Entrance)
  for (let y = 9; y <= 13; y++) {
    for (let x = 22; x <= 29; x++) {
      tiles[y][x] = y >= 10 && y <= 12 ? 2 : 1;
    }
  }
  for (let y = 7; y <= 15; y++) {
    for (let x = 25; x <= 29; x++) {
      tiles[y][x] = (x >= 26 && x <= 28 && y >= 9 && y <= 13) ? 2 : 1;
    }
  }

  // Decorative cyber-pillars in plaza corners
  for (const [px, py] of [[5, 5], [5, 16], [20, 5], [20, 16], [24, 8], [24, 14]]) {
    tiles[py][px] = 3;
  }

  const stations = [
    { id: 'healer', kind: 'healer', x: 7.5, y: 7.5, radius: 1.8, label: 'BIO-SANCTUM · REST & POTIONS', sub: 'Sister Vesper', color: '#3dff9e' },
    { id: 'armory', kind: 'armory', x: 7.5, y: 14.5, radius: 1.8, label: 'CHROME ARMORY · BUY & FORGE', sub: 'Master Kael', color: '#ff8a3d' },
    { id: 'stash', kind: 'stash', x: 14.5, y: 16.2, radius: 1.7, label: 'OPERATIVE VAULT · GEAR & CLASS', sub: 'Loadout Matrix', color: '#c266ff' },
    { id: 'waypoint', kind: 'waypoint', x: 14.5, y: 5.8, radius: 1.7, label: 'ASTRAL WAYPOINT · FLOOR WARP', sub: `Unlocked F1–F${hero.maxWaypoint}`, color: '#3bf0ff' },
    { id: 'dungeon-gate', kind: 'dungeon-gate', x: 27.5, y: 11.5, radius: 1.75, label: 'ABYSSAL BREACH · ENTER DUNGEON', sub: 'Walk in · Click · R', color: '#ff2e7e' },
  ];

  if (hero.portalFloor > 0) {
    stations.push({
      id: 'town-portal',
      kind: 'town-portal',
      x: 19.2,
      y: 13.8,
      radius: 1.5,
      label: `RIFT PORTAL · RETURN FLOOR ${hero.portalFloor}`,
      sub: 'Active Breach Link',
      color: '#29f2ff',
    });
  }

  let spawn = { x: 14.5, y: 11.0 };
  if (spawnAt === 'gate') spawn = { x: 24.2, y: 11.5 };
  else if (spawnAt === 'portal' && hero.portalFloor > 0) spawn = { x: 17.6, y: 13.8 };
  else if (spawnAt === 'healer') spawn = { x: 9.5, y: 8.2 };

  const lights = [
    { x: 5.5, y: 5.5, radius: 5.2, color: '#ff943d', intensity: 0.9, brazier: false },
    { x: 5.5, y: 16.5, radius: 5.2, color: '#ff943d', intensity: 0.9, brazier: false },
    { x: 20.5, y: 5.5, radius: 5.2, color: '#ff943d', intensity: 0.9, brazier: false },
    { x: 20.5, y: 16.5, radius: 5.2, color: '#ff943d', intensity: 0.9, brazier: false },
    { x: 24.5, y: 8.5, radius: 5.0, color: '#ff6a33', intensity: 0.95, brazier: false },
    { x: 24.5, y: 14.5, radius: 5.0, color: '#ff6a33', intensity: 0.95, brazier: false },
    { x: 14.5, y: 10.8, radius: 5.6, color: '#ffb366', intensity: 0.65, brazier: true },
    { x: 22.0, y: 9.5, radius: 4.2, color: '#ff8533', intensity: 0.85, brazier: true },
    { x: 22.0, y: 13.5, radius: 4.2, color: '#ff8533', intensity: 0.85, brazier: true },
  ];

  return {
    zone: 'town',
    floor: 0,
    width,
    height,
    tiles,
    explored,
    theme: TOWN_THEME,
    spawn,
    stations,
    lights,
    monsters: [],
    props: [],
    groundLoot: [],
  };
}

function carveRect(tiles, x0, y0, w, h, val = 1) {
  for (let y = y0; y < y0 + h; y++) {
    for (let x = x0; x < x0 + w; x++) {
      if (y > 1 && y < tiles.length - 2 && x > 1 && x < tiles[0].length - 2) {
        tiles[y][x] = val;
      }
    }
  }
}

function carveCorridor(tiles, ax, ay, bx, by, horizontalFirst) {
  const stepRange = (from, to, cb) => {
    const lo = Math.min(from, to);
    const hi = Math.max(from, to);
    for (let v = lo; v <= hi; v++) cb(v);
  };
  if (horizontalFirst) {
    stepRange(ax, bx, x => carveRect(tiles, x - 1, ay - 1, 3, 3, 1));
    stepRange(ay, by, y => carveRect(tiles, bx - 1, y - 1, 3, 3, 1));
  } else {
    stepRange(ay, by, y => carveRect(tiles, ax - 1, y - 1, 3, 3, 1));
    stepRange(ax, bx, x => carveRect(tiles, x - 1, by - 1, 3, 3, 1));
  }
}

export function monsterScaleForFloor(floor) {
  const f = Math.max(1, floor);
  return {
    hp: 1 + (f - 1) * 0.42 + Math.pow(f - 1, 1.26) * 0.1,
    dmg: 1 + (f - 1) * 0.27 + Math.pow(f - 1, 1.16) * 0.06,
    xp: 18 + f * 12 + Math.pow(f, 1.34) * 4.5,
    renown: 22 + f * 18 + Math.pow(f, 1.28) * 5.5,
    creds: 6 + f * 4.2,
  };
}

export function generateDungeon(floor, seed) {
  const clampedFloor = Math.max(1, floor);
  const rng = mulberry32(((seed ^ Math.imul(clampedFloor, 0x9e3779b1)) >>> 0) || 1);
  const width = Math.min(58, 42 + Math.floor(clampedFloor * 0.6));
  const height = Math.min(46, 34 + Math.floor(clampedFloor * 0.45));
  const tiles = Array.from({ length: height }, () => Array(width).fill(0));
  const explored = Array.from({ length: height }, () => Array(width).fill(false));
  const targetRooms = Math.min(13, 8 + Math.floor(clampedFloor / 3));
  const rooms = [];

  for (let attempt = 0; attempt < 140 && rooms.length < targetRooms; attempt++) {
    const rw = 6 + Math.floor(rng() * 5);
    const rh = 6 + Math.floor(rng() * 4);
    const rx = 3 + Math.floor(rng() * (width - rw - 6));
    const ry = 3 + Math.floor(rng() * (height - rh - 6));
    const overlaps = rooms.some(
      r => rx - 2 < r.x + r.w && rx + rw + 2 > r.x && ry - 2 < r.y + r.h && ry + rh + 2 > r.y
    );
    if (overlaps) continue;
    const cx = Math.floor(rx + rw / 2);
    const cy = Math.floor(ry + rh / 2);
    rooms.push({ x: rx, y: ry, w: rw, h: rh, cx, cy });
    carveRect(tiles, rx, ry, rw, rh, 1);
    carveRect(tiles, rx + 1, ry + 1, Math.max(1, rw - 2), Math.max(1, rh - 2), 2);
  }

  // Fallback guaranteed rooms if needed
  if (rooms.length < 4) {
    const fallback = [
      { x: 4, y: 4, w: 8, h: 7, cx: 8, cy: 7 },
      { x: width - 13, y: 4, w: 8, h: 7, cx: width - 9, cy: 7 },
      { x: 4, y: height - 12, w: 8, h: 7, cx: 8, cy: height - 8 },
      { x: width - 14, y: height - 12, w: 9, h: 8, cx: width - 9, cy: height - 8 },
    ];
    for (const r of fallback) {
      rooms.push(r);
      carveRect(tiles, r.x, r.y, r.w, r.h, 1);
    }
  }

  // Connect rooms sequentially + extra loops
  for (let i = 1; i < rooms.length; i++) {
    const prev = rooms[i - 1];
    const curr = rooms[i];
    carveCorridor(tiles, prev.cx, prev.cy, curr.cx, curr.cy, rng() < 0.5);
  }
  if (rooms.length >= 4) {
    carveCorridor(tiles, rooms[0].cx, rooms[0].cy, rooms[2].cx, rooms[2].cy, true);
    carveCorridor(tiles, rooms[1].cx, rooms[1].cy, rooms[rooms.length - 1].cx, rooms[rooms.length - 1].cy, false);
  }

  // Pick start room and furthest exit room
  const startRoom = rooms[0];
  let exitIndex = rooms.length - 1;
  let bestDist = -1;
  for (let i = 1; i < rooms.length; i++) {
    const d = Math.hypot(rooms[i].cx - startRoom.cx, rooms[i].cy - startRoom.cy);
    if (d > bestDist) {
      bestDist = d;
      exitIndex = i;
    }
  }
  const exitRoom = rooms[exitIndex];
  const isBossFloor = clampedFloor % 5 === 0;
  if (isBossFloor) {
    carveRect(tiles, Math.max(3, exitRoom.x - 1), Math.max(3, exitRoom.y - 1), exitRoom.w + 2, exitRoom.h + 2, 2);
  }

  const scale = monsterScaleForFloor(clampedFloor);
  const monsters = [];
  const props = [];
  let entityId = 1;

  const stations = [
    {
      id: 'stairs-up',
      kind: 'stairs-up',
      x: startRoom.cx + 0.5,
      y: startRoom.cy + 0.5,
      radius: 1.4,
      label: clampedFloor === 1 ? 'ASCEND TO SANCTUM TOWN' : `ASCEND TO FLOOR ${clampedFloor - 1}`,
      sub: 'Safe Passage',
      color: '#3bf0ff',
    },
    {
      id: 'stairs-down',
      kind: 'stairs-down',
      x: exitRoom.cx + 0.5,
      y: exitRoom.cy + 0.5,
      radius: 1.5,
      label: `DESCEND TO FLOOR ${clampedFloor + 1}`,
      sub: isBossFloor ? 'Defeat Boss to Unseal' : 'Deeper Breach',
      color: '#ff3ec9',
    },
  ];

  // Populate chambers with monsters, elites, chests, shrines & barrels
  for (let i = 1; i < rooms.length; i++) {
    const room = rooms[i];
    const isExit = i === exitIndex;

    if (isExit && isBossFloor) {
      const bossIdx = Math.floor((clampedFloor / 5 - 1) % BOSS_NAMES.length);
      const baseType = MONSTER_TYPES[(clampedFloor + 2) % MONSTER_TYPES.length];
      const maxHp = Math.round(baseType.hp * scale.hp * 6.8);
      monsters.push({
        id: entityId++,
        kind: baseType.id,
        bossIdx,
        name: BOSS_NAMES[bossIdx],
        rank: 3,
        affixes: ['Overclocked', 'Arc-Shielded'],
        color: '#ff7b29',
        x: room.cx + 0.5,
        y: room.cy - 0.8,
        radius: 0.78,
        hp: maxHp,
        maxHp,
        shield: Math.round(maxHp * 0.25),
        maxShield: Math.round(maxHp * 0.25),
        dmg: Math.round(baseType.dmg * scale.dmg * 1.65),
        speed: baseType.speed * 1.05,
        range: 6.4,
        ranged: true,
        cd: 1.2,
        attackTimer: 0.8,
        novaTimer: 3.5,
        xp: Math.round(scale.xp * 6.5),
        renown: Math.round(scale.renown * 8.0),
        creds: Math.round(scale.creds * 7.0),
        slowUntil: 0,
        stunUntil: 0,
        burnUntil: 0,
        burnDps: 0,
        hexStacks: 0,
        aggro: false,
        hitUntil: 0,
        attackAnim: 0,
        walkDist: 0,
        facingX: -1,
        facingY: 1,
      });
      continue;
    }

    const packSize = 2 + Math.floor(rng() * 3) + Math.min(3, Math.floor(clampedFloor / 4));
    const spawnElite = rng() < Math.min(0.68, 0.22 + clampedFloor * 0.04) || isExit;

    for (let m = 0; m < packSize; m++) {
      const typePool = clampedFloor === 1 ? 3 : MONSTER_TYPES.length;
      const base = MONSTER_TYPES[Math.floor(rng() * typePool)];
      const isElite = m === 0 && spawnElite;
      const rank = isElite ? 2 : 0;
      const affixCount = isElite ? Math.min(3, 1 + Math.floor(clampedFloor / 5)) : 0;
      const affixes = [];
      while (affixes.length < affixCount) {
        const pick = ELITE_AFFIXES[Math.floor(rng() * ELITE_AFFIXES.length)];
        if (!affixes.includes(pick)) affixes.push(pick);
      }

      const hpMult = isElite ? 2.65 : 1.0;
      const dmgMult = isElite ? 1.38 : 1.0;
      const maxHp = Math.max(14, Math.round(base.hp * scale.hp * hpMult));
      const shielded = affixes.includes('Arc-Shielded');
      const mx = room.x + 1.2 + rng() * Math.max(1.5, room.w - 2.4);
      const my = room.y + 1.2 + rng() * Math.max(1.5, room.h - 2.4);

      monsters.push({
        id: entityId++,
        kind: base.id,
        name: isElite ? `Elite ${base.name}` : base.name,
        rank,
        affixes,
        color: isElite ? '#ffd147' : base.color,
        x: mx,
        y: my,
        radius: isElite ? base.radius * 1.2 : base.radius,
        hp: maxHp,
        maxHp,
        shield: shielded ? Math.round(maxHp * 0.35) : 0,
        maxShield: shielded ? Math.round(maxHp * 0.35) : 0,
        dmg: Math.max(4, Math.round(base.dmg * scale.dmg * dmgMult)),
        speed: base.speed * (affixes.includes('Overclocked') ? 1.28 : 1.0),
        range: base.range,
        ranged: base.ranged,
        cd: base.cd * (affixes.includes('Overclocked') ? 0.8 : 1.0),
        attackTimer: 0.4 + rng() * 0.8,
        novaTimer: 2.5 + rng() * 2.5,
        xp: Math.round(scale.xp * (isElite ? 2.8 : 1.0)),
        renown: Math.round(scale.renown * (isElite ? 3.0 : 1.0)),
        creds: Math.round(scale.creds * (isElite ? 2.6 : 1.0)),
        slowUntil: 0,
        stunUntil: 0,
        burnUntil: 0,
        burnDps: 0,
        hexStacks: 0,
        aggro: false,
        hitUntil: 0,
        attackAnim: 0,
        walkDist: 0,
        facingX: (m % 2 === 0 ? 1 : -1),
        facingY: 1,
      });
    }

    // Chests, Shrines & Destructible Data-Barrels
    if (!isExit && rng() < 0.48) {
      props.push({
        id: entityId++,
        kind: 'chest',
        rarity: rng() < 0.25 + clampedFloor * 0.015 ? 'gilded' : 'standard',
        x: room.x + 1.5 + rng() * Math.max(1, room.w - 3),
        y: room.y + 1.5 + rng() * Math.max(1, room.h - 3),
        opened: false,
      });
    } else if (!isExit && rng() < 0.32) {
      const shrineKinds = ['haste', 'heal', 'fortune', 'conduit'];
      const sk = shrineKinds[Math.floor(rng() * shrineKinds.length)];
      props.push({
        id: entityId++,
        kind: 'shrine',
        shrineKind: sk,
        x: room.cx + 0.5,
        y: room.cy + 0.5,
        opened: false,
      });
    }
    if (rng() < 0.55) {
      props.push({
        id: entityId++,
        kind: 'barrel',
        x: room.x + 1.2 + rng() * Math.max(1, room.w - 2.4),
        y: room.y + 1.2 + rng() * Math.max(1, room.h - 2.4),
        opened: false,
      });
    }
  }

  const theme = biomeForFloor(clampedFloor);
  const lights = [];
  for (let i = 0; i < rooms.length; i++) {
    const r = rooms[i];
    const isBossChamber = isBossFloor && i === exitIndex;
    lights.push({
      x: r.x + 1.05,
      y: r.y + 1.05,
      radius: isBossChamber ? 5.6 : 4.4,
      color: isBossChamber ? '#ff6a29' : theme.torchColor,
      intensity: isBossChamber ? 0.95 : 0.78,
      brazier: true,
    });
    if (r.w >= 7 || isBossChamber) {
      lights.push({
        x: r.x + r.w - 1.05,
        y: r.y + r.h - 1.05,
        radius: isBossChamber ? 5.6 : 4.2,
        color: isBossChamber ? '#ff6a29' : '#ff9442',
        intensity: isBossChamber ? 0.95 : 0.72,
        brazier: true,
      });
    }
    if (isBossChamber) {
      lights.push(
        { x: r.x + r.w - 1.05, y: r.y + 1.05, radius: 5.4, color: '#ff6a29', intensity: 0.92, brazier: true },
        { x: r.x + 1.05, y: r.y + r.h - 1.05, radius: 5.4, color: '#ff6a29', intensity: 0.92, brazier: true }
      );
    }
  }

  const spawn = { x: startRoom.cx + 1.2, y: startRoom.cy + 0.5 };
  revealAround(explored, tiles, spawn.x, spawn.y, 8.5);

  return {
    zone: 'dungeon',
    floor: clampedFloor,
    isBossFloor,
    width,
    height,
    tiles,
    explored,
    theme,
    rooms,
    spawn,
    stations,
    lights,
    monsters,
    props,
    groundLoot: [],
  };
}

export function isWalkable(world, x, y, radius = 0.34) {
  const checks = [
    [x - radius, y - radius],
    [x + radius, y - radius],
    [x - radius, y + radius],
    [x + radius, y + radius],
  ];
  for (const [cx, cy] of checks) {
    const tx = Math.floor(cx);
    const ty = Math.floor(cy);
    if (ty < 0 || ty >= world.height || tx < 0 || tx >= world.width) return false;
    const t = world.tiles[ty][tx];
    if (t === 0 || t === 3) return false;
  }
  return true;
}

export function revealAround(explored, tiles, cx, cy, radius = 8.0) {
  const h = tiles.length;
  const w = tiles[0].length;
  const x0 = Math.max(0, Math.floor(cx - radius));
  const x1 = Math.min(w - 1, Math.ceil(cx + radius));
  const y0 = Math.max(0, Math.floor(cy - radius));
  const y1 = Math.min(h - 1, Math.ceil(cy + radius));
  const r2 = radius * radius;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - cy;
      if (dx * dx + dy * dy <= r2) {
        explored[y][x] = true;
      }
    }
  }
}

export function hasClearWalkLine(world, ax, ay, bx, by, radius = 0.32) {
  const dist = Math.hypot(bx - ax, by - ay);
  if (dist < 0.05) return true;
  const steps = Math.max(2, Math.ceil(dist / 0.28));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    if (!isWalkable(world, ax + (bx - ax) * t, ay + (by - ay) * t, radius)) return false;
  }
  return true;
}

function tileOpen(world, tx, ty) {
  if (ty < 0 || ty >= world.height || tx < 0 || tx >= world.width) return false;
  const v = world.tiles[ty][tx];
  return v !== 0 && v !== 3;
}

function snapWalkableGoal(world, tx, ty) {
  const gx0 = Math.max(0, Math.min(world.width - 1, Math.floor(tx)));
  const gy0 = Math.max(0, Math.min(world.height - 1, Math.floor(ty)));
  if (tileOpen(world, gx0, gy0) && isWalkable(world, tx, ty, 0.32)) {
    return { tx: gx0, ty: gy0, x: tx, y: ty };
  }
  if (tileOpen(world, gx0, gy0)) {
    return { tx: gx0, ty: gy0, x: gx0 + 0.5, y: gy0 + 0.5 };
  }
  let best = null;
  let bestD = Infinity;
  for (let r = 1; r <= 3 && !best; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const nx = gx0 + dx;
        const ny = gy0 + dy;
        if (!tileOpen(world, nx, ny)) continue;
        const cx = nx + 0.5;
        const cy = ny + 0.5;
        const d = Math.hypot(cx - tx, cy - ty);
        if (d < bestD) {
          bestD = d;
          best = { tx: nx, ty: ny, x: cx, y: cy };
        }
      }
    }
  }
  return best;
}

const NEIGHBORS_8 = [
  [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
  [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142],
];

/**
 * Fast 8-way corner-safe A* pathfinder with greedy line-of-sight string-pulling.
 * Returns an array of { x, y } world waypoints leading smoothly from (sx, sy) to (tx, ty).
 */
export function findTilePath(world, sx, sy, tx, ty, maxExpanded = 520) {
  const goal = snapWalkableGoal(world, tx, ty);
  if (!goal) return [];
  if (hasClearWalkLine(world, sx, sy, goal.x, goal.y, 0.32)) {
    return [{ x: goal.x, y: goal.y }];
  }

  const startX = Math.max(0, Math.min(world.width - 1, Math.floor(sx)));
  const startY = Math.max(0, Math.min(world.height - 1, Math.floor(sy)));
  const w = world.width;
  const total = w * world.height;
  const startIdx = startY * w + startX;
  const goalIdx = goal.ty * w + goal.tx;
  if (startIdx === goalIdx) return [{ x: goal.x, y: goal.y }];

  const gScore = new Float32Array(total);
  gScore.fill(1e9);
  const parent = new Int32Array(total);
  parent.fill(-1);
  const closed = new Uint8Array(total);

  gScore[startIdx] = 0;
  const open = [{ idx: startIdx, f: Math.hypot(goal.tx - startX, goal.ty - startY) }];
  let bestIdx = startIdx;
  let bestH = open[0].f;
  let expanded = 0;

  while (open.length > 0 && expanded < maxExpanded) {
    let bestPos = 0;
    for (let i = 1; i < open.length; i++) {
      if (open[i].f < open[bestPos].f) bestPos = i;
    }
    const cur = open[bestPos];
    open[bestPos] = open[open.length - 1];
    open.pop();

    if (closed[cur.idx]) continue;
    closed[cur.idx] = 1;
    expanded++;

    if (cur.idx === goalIdx) {
      bestIdx = goalIdx;
      break;
    }

    const cx = cur.idx % w;
    const cy = (cur.idx / w) | 0;
    const baseG = gScore[cur.idx];

    for (const [dx, dy, cost] of NEIGHBORS_8) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (!tileOpen(world, nx, ny)) continue;
      // Prevent diagonal corner-clipping past solid walls/pillars
      if (dx !== 0 && dy !== 0 && (!tileOpen(world, cx + dx, cy) || !tileOpen(world, cx, cy + dy))) {
        continue;
      }
      const nIdx = ny * w + nx;
      if (closed[nIdx]) continue;
      const ng = baseG + cost;
      if (ng < gScore[nIdx]) {
        gScore[nIdx] = ng;
        parent[nIdx] = cur.idx;
        const h = Math.hypot(goal.tx - nx, goal.ty - ny);
        if (h < bestH) {
          bestH = h;
          bestIdx = nIdx;
        }
        open.push({ idx: nIdx, f: ng + h * 1.05 });
      }
    }
  }

  const raw = [];
  let trace = bestIdx;
  while (trace !== -1 && trace !== startIdx) {
    const rx = trace % w;
    const ry = (trace / w) | 0;
    raw.push(trace === goalIdx ? { x: goal.x, y: goal.y } : { x: rx + 0.5, y: ry + 0.5 });
    trace = parent[trace];
  }
  raw.reverse();
  if (raw.length <= 1) return raw;

  // String-pull waypoints along clear lines of sight for natural diagonal movement
  const smooth = [];
  let anchorX = sx;
  let anchorY = sy;
  let i = 0;
  while (i < raw.length) {
    let furthest = i;
    for (let j = raw.length - 1; j > i; j--) {
      if (hasClearWalkLine(world, anchorX, anchorY, raw[j].x, raw[j].y, 0.30)) {
        furthest = j;
        break;
      }
    }
    smooth.push(raw[furthest]);
    anchorX = raw[furthest].x;
    anchorY = raw[furthest].y;
    i = furthest + 1;
  }
  return smooth;
}

/**
 * Moves an entity from (x, y) by (dx, dy) with smooth perpendicular corner-chamfer sliding
 * so manual WASD / thumbstick movement glides past doorway frames and pillars without snagging.
 */
export function moveWithCornerSlide(world, x, y, dx, dy, radius = 0.34) {
  const nx = x + dx;
  const ny = y + dy;
  if (isWalkable(world, nx, ny, radius)) return { x: nx, y: ny };
  if (Math.abs(dx) > 1e-4 && isWalkable(world, nx, y, radius)) return { x: nx, y };
  if (Math.abs(dy) > 1e-4 && isWalkable(world, x, ny, radius)) return { x, y: ny };

  // Perpendicular doorway corner-assist when pushing primarily along X or Y
  const stepLen = Math.hypot(dx, dy);
  if (stepLen > 1e-4) {
    const px = -dy / stepLen;
    const py = dx / stepLen;
    for (const probe of [0.24, 0.44, 0.64]) {
      for (const sign of [1, -1]) {
        if (isWalkable(world, nx + px * sign * probe, ny + py * sign * probe, radius)) {
          const slideX = x + px * sign * stepLen * 0.88;
          const slideY = y + py * sign * stepLen * 0.88;
          if (isWalkable(world, slideX, slideY, radius)) {
            return { x: slideX, y: slideY };
          }
        }
      }
    }
  }
  return { x, y };
}
