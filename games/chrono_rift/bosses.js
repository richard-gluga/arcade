// Chrono Rift — Signature boss mechanics. Each Megastructure Titan has a distinct rule the player must learn.
// Parts (mirrors, segments, echoes) live in world.enemies with `isPart` so normal combat code can hit them.

const TAU = Math.PI * 2;

function aliveParts(world, boss, kind) {
  return world.enemies.filter(e => e.isPart && e.owner === boss && e.partKind === kind && e.hp > 0);
}

export function initBossMechanics(world, boss, fx) {
  boss.mech = {
    timer: 0,
    phaseDone: {},
    cycle: 0,
    collapse: 0,
    collapseT: 0,
    reflectT: 0,
    holdT: 0,
    thresholds: [0.75, 0.4],
    regen: false,
    status: '',
  };
  const scale = boss.scale || 1;
  if (boss.sectorId === 1) {
    for (let i = 0; i < 3; i++) spawnMirror(world, boss, fx, i, scale);
  } else if (boss.sectorId === 2) {
    boss.mech.chain = [];
    for (let i = 0; i < 6; i++) spawnSegment(world, boss, fx, i, scale);
  } else if (boss.sectorId === 4) {
    boss.mech.collapse = 5.5;
  } else if (boss.sectorId === 5) {
    boss.mech.cycle = 4.0;
    boss.mech.mimic = 0;
  }
}

function spawnMirror(world, boss, fx, i, scale) {
  fx.spawnPart(boss, 'solar_mirror', 'mirror', {
    hp: Math.round(150 * scale),
    r: 22,
    color: '#ffd36b',
    orbitIndex: i,
    fireCd: 1.5 + i * 0.9,
  });
}

function spawnSegment(world, boss, fx, i, scale) {
  const part = fx.spawnPart(boss, 'hydra_segment', 'segment', {
    hp: Math.round(115 * scale),
    r: Math.max(16, 30 - i * 2.5),
    color: '#4df2d0',
    fireCd: 1.8 + i * 0.45,
  });
  part.x = boss.x;
  part.y = boss.y - (i + 1) * 36;
  boss.mech.chain.push(part);
}

function spawnEcho(world, boss, fx, side, scale) {
  fx.spawnPart(boss, 'echo_clone', 'echo', {
    hp: Math.round(210 * scale),
    r: 30,
    color: '#ff3d9a',
    orbitIndex: side,
    fireCd: 1.2 + side * 0.6,
  });
}

// Multiplier applied to damage dealt to the boss core.
export function bossDamageMultiplier(world, boss) {
  const m = boss.mech;
  if (!m) return 1;
  if (boss.sectorId === 1) return Math.max(0.35, 1 - 0.22 * aliveParts(world, boss, 'mirror').length);
  if (boss.sectorId === 2) return aliveParts(world, boss, 'segment').length > 0 ? 0.12 : 1.15;
  if (boss.sectorId === 4) return m.collapseT > 0 ? 2.0 : 1;
  if (boss.sectorId === 5) return m.reflectT > 0 ? 0 : 1;
  return 1;
}

// True when player bullets striking this target are reflected back at the player.
export function reflectsPlayerShots(world, target) {
  if (target.isPart && target.partKind === 'mirror') return true;
  if (target.isBoss && target.sectorId === 5 && target.mech?.reflectT > 0) return true;
  return false;
}

export function onBossPhaseChange(world, boss, fx) {
  const m = boss.mech;
  if (!m) return;
  const scale = boss.scale || 1;
  if (boss.sectorId === 1 && !m.phaseDone.reforge) {
    m.phaseDone.reforge = true;
    const occupied = aliveParts(world, boss, 'mirror').map(e => e.orbitIndex);
    for (let i = 0; i < 3; i++) {
      if (!occupied.includes(i)) spawnMirror(world, boss, fx, i, scale);
    }
    if (occupied.length < 3) fx.addCallout(boss.x, boss.y - 80, 'MIRRORS REFORGED!', '#ffd36b', 1.2);
  } else if (boss.sectorId === 2 && !m.phaseDone.regrow) {
    m.phaseDone.regrow = true;
    const alive = aliveParts(world, boss, 'segment').length;
    if (alive < 3) {
      m.chain = m.chain.filter(p => p.hp > 0);
      for (let i = 0; i < 3 - alive; i++) spawnSegment(world, boss, fx, m.chain.length, scale);
      fx.addCallout(boss.x, boss.y - 80, 'SEGMENTS REGROWING!', '#4df2d0', 1.2);
    }
  } else if (boss.sectorId === 5) {
    fx.addCallout(boss.x, boss.y - 80, 'ARCHITECT ASCENDANT', '#ffe67a', 1.25);
  }
}

export function stepBossMechanics(world, boss, dt, fx) {
  const m = boss.mech;
  if (!m) return;
  const p = world.player;
  m.timer += dt;
  m.status = '';
  const scale = boss.scale || 1;

  if (boss.sectorId === 1) {
    const mirrors = aliveParts(world, boss, 'mirror');
    mirrors.forEach(mirror => {
      const a = m.timer * 0.9 + (mirror.orbitIndex / 3) * TAU;
      mirror.x = boss.x + Math.cos(a) * 125;
      mirror.y = boss.y + Math.sin(a) * 125;
      mirror.facing = a;
      mirror.fireCd -= dt;
      if (mirror.fireCd <= 0) {
        mirror.fireCd = 2.8;
        fx.spawnEnemyBullet(mirror.x, mirror.y, Math.atan2(p.y - mirror.y, p.x - mirror.x), 330, '#ffd36b', 6, 15);
      }
    });
    if (mirrors.length > 0) m.status = `SOLAR AEGIS · BREAK ${mirrors.length} REFLECTING MIRROR${mirrors.length > 1 ? 'S' : ''}`;
  } else if (boss.sectorId === 2) {
    const chain = (m.chain || []).filter(s => s.hp > 0);
    let lx = boss.x;
    let ly = boss.y;
    for (const seg of chain) {
      const ang = Math.atan2(seg.y - ly, seg.x - lx);
      const gap = 30 + seg.r * 0.5;
      seg.x = lx + Math.cos(ang) * gap;
      seg.y = ly + Math.sin(ang) * gap;
      seg.facing = ang + Math.PI;
      seg.fireCd -= dt;
      if (seg.fireCd <= 0) {
        seg.fireCd = 2.7;
        fx.spawnEnemyBullet(seg.x, seg.y, Math.atan2(p.y - seg.y, p.x - seg.x), 300, '#9cf6ff', 6.5, 12, { frost: true });
      }
      lx = seg.x;
      ly = seg.y;
    }
    m.status = chain.length > 0 ? `CORE SHIELDED · BREAK ${chain.length} TAIL SEGMENTS` : 'CORE EXPOSED';
  } else if (boss.sectorId === 3) {
    const ratio = boss.hp / boss.maxHp;
    while (m.thresholds.length > 0 && ratio <= m.thresholds[0]) {
      m.thresholds.shift();
      spawnEcho(world, boss, fx, 0, scale);
      spawnEcho(world, boss, fx, 1, scale);
      fx.addCallout(boss.x, boss.y - 84, 'ECHO CLONES MANIFEST!', '#ff3d9a', 1.25);
      fx.emit('sfx', { kind: 'telegraph' });
    }
    const echoes = aliveParts(world, boss, 'echo');
    echoes.forEach(echo => {
      const a = -m.timer * 0.7 + echo.orbitIndex * Math.PI;
      echo.x = boss.x + Math.cos(a) * 200;
      echo.y = boss.y + Math.sin(a) * 140;
      echo.facing = a;
      echo.fireCd -= dt;
      if (echo.fireCd <= 0) {
        echo.fireCd = 1.9;
        for (let k = 0; k < 6; k++) {
          fx.spawnEnemyBullet(echo.x, echo.y, m.timer * 2 + (k / 6) * TAU, 250, '#ff7ac0', 6, 14);
        }
      }
    });
    if (echoes.length > 0) {
      boss.hp = Math.min(boss.maxHp, boss.hp + boss.maxHp * 0.022 * dt);
      m.status = 'TEMPORAL REWIND · DESTROY THE ECHOES';
    }
  } else if (boss.sectorId === 4) {
    // Constant gentle pull plus a telegraphed Gravity Collapse cycle.
    const dx = boss.x - p.x;
    const dy = boss.y - p.y;
    const d = Math.hypot(dx, dy) || 1;
    const chronoFactor = world.chronoActive ? 0.5 : 1;
    if (d < 560) {
      const pull = (m.collapseT > 0 ? 270 : 55) * chronoFactor;
      p.x += (dx / d) * pull * dt;
      p.y += (dy / d) * pull * dt;
    }
    if (m.collapseT > 0) {
      m.collapseT -= dt;
      m.status = 'GRAVITY COLLAPSE · CORE EXPOSED ×2';
      fx.impulse(boss.x, boss.y, 420, -260 * dt * 6);
      if (m.collapseT <= 0) {
        for (let k = 0; k < 18; k++) fx.spawnEnemyBullet(boss.x, boss.y, (k / 18) * TAU, 270, '#ff9a5c', 7, 16);
        fx.addShockwave(boss.x, boss.y, 380, '#ff7840', 0.6, 6);
        m.collapse = 6.5;
      }
    } else {
      m.collapse -= dt;
      if (m.collapse <= 0 && !m.collapsePending) {
        m.collapsePending = true;
        fx.addCallout(boss.x, boss.y - 84, 'GRAVITY COLLAPSE INCOMING!', '#ff7840', 1.3);
        fx.addTelegraph(boss.x, boss.y, 540, 1.4, '#ff7840', 'collapse', () => {
          m.collapsePending = false;
          m.collapseT = 1.4;
        }, boss);
        fx.emit('sfx', { kind: 'telegraph' });
      }
    }
  } else if (boss.sectorId === 5) {
    if (m.reflectT > 0) {
      m.reflectT -= dt;
      m.status = 'REFLECTOR SHELL · HOLD FIRE';
    }
    if (m.holdT > 0) m.holdT -= dt;
    m.cycle -= dt;
    if (m.cycle <= 0) {
      m.cycle = boss.phase >= 3 ? 4.4 : 6.0;
      const mimic = ['blink', 'reflect', 'singularity', 'orbital'][m.mimic % 4];
      m.mimic++;
      fx.emit('sfx', { kind: 'telegraph' });
      if (mimic === 'blink') {
        let tx = 0;
        let ty = 0;
        for (let tries = 0; tries < 8; tries++) {
          const a = fx.rng() * TAU;
          const r = 160 + fx.rng() * 280;
          tx = Math.cos(a) * r;
          ty = Math.sin(a) * r - 60;
          if (Math.hypot(tx - p.x, ty - p.y) > 240) break;
        }
        fx.addCallout(boss.x, boss.y - 84, 'MIMIC: PHASE BLINK', '#ffe67a', 1.15);
        fx.addTelegraph(tx, ty, 70, 0.85, '#ffe67a', 'blink', () => {
          boss.x = tx;
          boss.y = ty;
          m.holdT = 2.2;
          m.anchorX = tx;
          m.anchorY = ty;
          fx.addShockwave(tx, ty, 200, '#ffe67a', 0.4, 4);
          for (let k = 0; k < 14; k++) fx.spawnEnemyBullet(tx, ty, (k / 14) * TAU, 290, '#ffe67a', 6.5, 15);
        });
      } else if (mimic === 'reflect') {
        fx.addCallout(boss.x, boss.y - 84, 'MIMIC: REFLECTOR PULSE — HOLD FIRE!', '#ffc845', 1.2);
        fx.addTelegraph(boss.x, boss.y, boss.r + 26, 0.6, '#ffc845', 'shell', () => {
          m.reflectT = 2.4;
        }, boss);
      } else if (mimic === 'singularity') {
        fx.addCallout(boss.x, boss.y - 84, 'MIMIC: SINGULARITY RIFT', '#c86bff', 1.15);
        for (const side of [-1, 1]) {
          const wx = p.x + side * 120;
          const wy = p.y - 40;
          fx.addTelegraph(wx, wy, 150, 0.75, '#c86bff', 'well', () => {
            world.wells.push({ x: wx, y: wy, r: 230, life: 2.6, maxLife: 2.6, strength: 175, hostile: true });
          });
        }
      } else {
        fx.addCallout(boss.x, boss.y - 84, 'MIMIC: ORBITAL LANCE — MOVE!', '#ff4d8d', 1.2);
        for (let k = 0; k < 3; k++) {
          const lead = k === 0 ? 0 : 0.45 * k;
          const sx = p.x + p.vx * lead + (fx.rng() - 0.5) * 60;
          const sy = p.y + p.vy * lead + (fx.rng() - 0.5) * 60;
          fx.addTelegraph(sx, sy, 72, 1.05 + k * 0.18, '#ff4d8d', 'strike', () => {
            fx.addShockwave(sx, sy, 110, '#ff4d8d', 0.35, 5);
            fx.impulse(sx, sy, 200, 600);
            if (Math.hypot(world.player.x - sx, world.player.y - sy) <= 72) fx.hurtPlayer(24, sx, sy);
          });
        }
      }
    }
  }
}

// Removes surviving parts when the core falls (no rewards for orphaned parts).
export function clearBossParts(world, boss) {
  for (const e of world.enemies) {
    if (e.isPart && e.owner === boss) e.hp = 0;
  }
}
