import { WORLD_RADIUS, cargoCapacity } from './contract.js';
import {
  ALL_BODIES,
  ALL_STATIONS,
  STATION_DATA,
  MINERAL_DATA,
  nearestStation,
} from './data.js';
import { mulberry32 } from './asteroid.js';

// Precompute deterministic starfield & asteroid silhouettes once
const STARS = (() => {
  const rand = mulberry32(842911);
  const list = [];
  for (let i = 0; i < 240; i++) {
    list.push({
      x: rand(),
      y: rand(),
      r: 0.6 + rand() * 1.7,
      depth: 0.08 + rand() * 0.45,
      twinkle: rand() * Math.PI * 2,
      color: rand() < 0.18 ? '#ffd8a8' : rand() < 0.35 ? '#a8e6ff' : '#ffffff',
    });
  }
  return list;
})();

const BODY_SHAPES = new Map();
function getBodyShape(body) {
  if (BODY_SHAPES.has(body.id)) return BODY_SHAPES.get(body.id);
  let h = 1337;
  for (let i = 0; i < body.id.length; i++) h = Math.imul(h ^ body.id.charCodeAt(i), 2654435761);
  const rand = mulberry32(h >>> 0);
  const pts = [];
  const count = body.kind === 'derelict' ? 10 : 14;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const wobble = body.kind === 'derelict'
      ? (i % 2 === 0 ? 1.04 : 0.78 + rand() * 0.12)
      : 0.8 + rand() * 0.32;
    pts.push({ a, r: body.radius * wobble });
  }
  const craters = [];
  for (let i = 0; i < 4; i++) {
    const a = rand() * Math.PI * 2;
    const d = body.radius * (0.2 + rand() * 0.42);
    craters.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: body.radius * (0.1 + rand() * 0.14) });
  }
  const glints = [];
  for (let i = 0; i < 5; i++) {
    const a = rand() * Math.PI * 2;
    const d = body.radius * (0.3 + rand() * 0.48);
    const mId = body.minerals[i % body.minerals.length][0];
    glints.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, color: MINERAL_DATA[mId].glow, phase: rand() * 6 });
  }
  const shape = { pts, craters, glints, spin: (rand() - 0.5) * 0.12 };
  BODY_SHAPES.set(body.id, shape);
  return shape;
}

export function spaceScale(width, height) {
  const minDim = Math.min(width, height);
  return Math.max(0.58, Math.min(1.05, minDim / 720));
}

export function screenToWorld(sx, sy, engine, width, height) {
  const scale = spaceScale(width, height);
  return {
    x: engine.state.ship.x + (sx - width / 2) / scale,
    y: engine.state.ship.y + (sy - height / 2) / scale,
  };
}

export function renderSpace(ctx, width, height, engine) {
  const t = engine.time;
  const st = engine.state;
  const sp = engine.space;
  const scale = spaceScale(width, height);

  // Camera with subtle shake
  const shakeX = sp.shake > 0 ? (Math.random() - 0.5) * 14 * sp.shake : 0;
  const shakeY = sp.shake > 0 ? (Math.random() - 0.5) * 14 * sp.shake : 0;
  const camX = st.ship.x + shakeX;
  const camY = st.ship.y + shakeY;

  // 1. Deep cosmic gradient backdrop
  const bg = ctx.createRadialGradient(width * 0.35, height * 0.25, 40, width * 0.5, height * 0.5, Math.max(width, height));
  bg.addColorStop(0, '#161b36');
  bg.addColorStop(0.55, '#0b1024');
  bg.addColorStop(1, '#050814');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft parallax nebulae clouds
  const nebulae = [
    { x: 0.22, y: 0.28, r: 0.45, color: 'rgba(130, 74, 186, 0.14)', p: 0.03 },
    { x: 0.78, y: 0.65, r: 0.5, color: 'rgba(38, 152, 178, 0.13)', p: 0.04 },
    { x: 0.6, y: 0.2, r: 0.38, color: 'rgba(222, 128, 66, 0.09)', p: 0.025 },
  ];
  for (const n of nebulae) {
    const nx = ((n.x * width - camX * n.p) % (width * 1.4) + width * 1.4) % (width * 1.4) - width * 0.2;
    const ny = ((n.y * height - camY * n.p) % (height * 1.4) + height * 1.4) % (height * 1.4) - height * 0.2;
    const rad = Math.max(width, height) * n.r;
    const g = ctx.createRadialGradient(nx, ny, 10, nx, ny, rad);
    g.addColorStop(0, n.color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  }

  // Distant decorative ringed gas giant in deep parallax
  {
    const px = width * 0.18 - camX * 0.015;
    const py = height * 0.24 - camY * 0.015;
    const pr = Math.min(width, height) * 0.11;
    ctx.save();
    ctx.translate(px, py);
    const pg = ctx.createLinearGradient(-pr, -pr, pr, pr);
    pg.addColorStop(0, '#598996');
    pg.addColorStop(0.5, '#c29268');
    pg.addColorStop(1, '#262d4d');
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(0, 0, pr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 206, 155, 0.42)';
    ctx.lineWidth = Math.max(2, pr * 0.13);
    ctx.beginPath();
    ctx.ellipse(0, 0, pr * 1.75, pr * 0.36, -0.35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Multi-depth twinkling starfield
  for (const star of STARS) {
    const sx = ((star.x * width - camX * star.depth * 0.35) % width + width) % width;
    const sy = ((star.y * height - camY * star.depth * 0.35) % height + height) % height;
    const alpha = 0.38 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.1 + star.twinkle));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(sx, sy, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // World-space transform
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.translate(-camX, -camY);

  // 2. Orbital sector reference rings (centered on Outpost Solis)
  const rings = [
    { r: 950, label: 'INNER BELT' },
    { r: 2100, label: 'MID BELT' },
    { r: 3450, label: 'DEEP BELT' },
    { r: 4950, label: 'METEORITE DRIFT' },
    { r: 6650, label: 'TITAN EXPANSE' },
    { r: 8450, label: 'ABYSSAL RIM' },
  ];
  ctx.save();
  ctx.setLineDash([12, 18]);
  ctx.lineWidth = 1.4;
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (const ring of rings) {
    ctx.strokeStyle = 'rgba(130, 178, 224, 0.13)';
    ctx.beginPath();
    ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(164, 206, 240, 0.24)';
    ctx.fillText(ring.label, 0, -ring.r + 18);
  }
  ctx.restore();

  // Outer world boundary ring
  ctx.strokeStyle = 'rgba(255, 130, 90, 0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, WORLD_RADIUS, 0, Math.PI * 2);
  ctx.stroke();

  // 3. Sonar Pulses
  for (const p of sp.pulses) {
    ctx.save();
    ctx.strokeStyle = `rgba(90, 245, 225, ${Math.max(0, p.life * 0.85)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255, 214, 108, ${Math.max(0, p.life * 0.45)})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, Math.max(2, p.r - 12), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 4. Autopilot trajectory arc
  if (sp.autopilot && !st.docked) {
    ctx.save();
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(255, 212, 120, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(st.ship.x, st.ship.y);
    ctx.lineTo(sp.autopilot.x, sp.autopilot.y);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 212, 120, 0.75)';
    ctx.beginPath();
    ctx.arc(sp.autopilot.x, sp.autopilot.y, 6 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 5. Render Orbital Market Stations
  for (const station of ALL_STATIONS) {
    drawStation(ctx, station, t, sp.nearbyStation?.id === station.id);
  }

  // 6. Render Asteroids, Comets, Meteorites & Derelicts
  for (const body of ALL_BODIES) {
    const discovered = st.discovered.includes(body.id);
    const dist = Math.hypot(body.x - st.ship.x, body.y - st.ship.y);
    if (body.hiddenScanner > st.upgrades.scanner && !discovered && dist > 620) {
      // Faint mysterious shimmer if fairly close
      if (dist < 1050) {
        ctx.save();
        ctx.globalAlpha = 0.22 * (1 - (dist - 620) / 430);
        ctx.strokeStyle = '#ffe57a';
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(body.x, body.y, body.radius * 0.85, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      continue;
    }
    drawBody(ctx, body, t, {
      nearby: sp.nearbyBody?.id === body.id,
      discovered,
      vaultOpen: st.openedVaults.includes(body.id),
      hasRelic: !!(body.artifactId && !st.artifacts.includes(body.artifactId)),
    });
  }

  // 7. Particles (exhaust, liftoff bursts)
  for (const p of sp.particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * a), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 8. Player Rocket Ship
  if (!st.docked) {
    drawRocketShip(ctx, st.ship.x, st.ship.y, sp.angle, {
      upgrades: st.upgrades,
      cargoFrac: engine.cargoUsed() / Math.max(1, cargoCapacity(st.upgrades.cargo)),
      thrusting: sp.thrusting,
      boosting: sp.boosting,
      time: t,
    });
  }

  ctx.restore();

  // 9. Screen-space Wayfinder Edge Compass (points to nearest station + nearby bodies)
  if (!st.docked) {
    drawWayfinders(ctx, width, height, engine, scale);
  }
}

function drawStation(ctx, st, t, isNear) {
  ctx.save();
  ctx.translate(st.x, st.y);

  // Soft station ambient glow
  const glow = ctx.createRadialGradient(0, 0, st.radius * 0.4, 0, 0, st.dockRadius * 1.15);
  glow.addColorStop(0, isNear ? 'rgba(110, 245, 220, 0.24)' : 'rgba(232, 169, 88, 0.14)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, st.dockRadius * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Docking ring
  ctx.save();
  ctx.strokeStyle = isNear ? '#5effcf' : 'rgba(238, 185, 102, 0.35)';
  ctx.lineWidth = isNear ? 3 : 1.6;
  ctx.setLineDash(isNear ? [14, 8] : [8, 12]);
  ctx.rotate(t * 0.18);
  ctx.beginPath();
  ctx.arc(0, 0, st.dockRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Solar wings
  ctx.save();
  ctx.rotate(Math.sin(t * 0.2) * 0.04);
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#25426b';
    ctx.strokeStyle = '#78b8e6';
    ctx.lineWidth = 1.4;
    ctx.fillRect(side * (st.radius * 0.72) - (side < 0 ? 44 : 0), -14, 44, 28);
    ctx.strokeRect(side * (st.radius * 0.72) - (side < 0 ? 44 : 0), -14, 44, 28);
  }
  ctx.restore();

  // Rotating brass outer wheel
  ctx.save();
  ctx.rotate(t * 0.24);
  ctx.strokeStyle = st.color;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(0, 0, st.radius * 0.68, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fff0cc';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, st.radius * 0.68, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.strokeStyle = '#a67b46';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * st.radius * 0.66, Math.sin(a) * st.radius * 0.66);
    ctx.stroke();
  }
  // Blinking navigation lights on ring
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    ctx.fillStyle = Math.sin(t * 4 + i) > 0 ? st.accent : '#ffffff';
    ctx.beginPath();
    ctx.arc(Math.cos(a) * st.radius * 0.68, Math.sin(a) * st.radius * 0.68, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Central hub core
  ctx.fillStyle = '#232c45';
  ctx.strokeStyle = st.color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, st.radius * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = st.accent;
  ctx.beginPath();
  ctx.arc(0, 0, st.radius * 0.14, 0, Math.PI * 2);
  ctx.fill();

  // Station Name & Specialty Banner
  ctx.font = '700 14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff5df';
  ctx.fillText(st.name, 0, st.radius + 26);
  ctx.font = '600 11px system-ui, sans-serif';
  ctx.fillStyle = st.accent;
  const pct = Math.round((st.bonusRate || 0) * 100);
  const sub =
    st.bonusCat === 'metal' ? `MARKET · +${pct}% METALS`
      : st.bonusCat === 'gem' ? `MARKET · +${pct}% GEMS`
      : st.bonusCat === 'exotic' ? `MARKET · +${pct}% EXOTICS`
      : 'BASE & MARKET';
  ctx.fillText(sub, 0, st.radius + 42);
  ctx.restore();
}

function drawBody(ctx, body, t, { nearby, discovered, vaultOpen, hasRelic }) {
  const shape = getBodyShape(body);
  ctx.save();
  ctx.translate(body.x, body.y);

  // Comet icy tail or Meteorite fiery trail!
  if (body.kind === 'comet' || body.kind === 'meteorite') {
    const tailLen = body.radius * 3.1;
    const grad = ctx.createLinearGradient(0, 0, tailLen * 0.85, -tailLen * 0.6);
    if (body.kind === 'comet') {
      grad.addColorStop(0, 'rgba(110, 245, 255, 0.38)');
      grad.addColorStop(1, 'rgba(60, 175, 255, 0)');
    } else {
      grad.addColorStop(0, 'rgba(255, 118, 52, 0.45)');
      grad.addColorStop(0.45, 'rgba(255, 198, 72, 0.2)');
      grad.addColorStop(1, 'rgba(255, 70, 30, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-body.radius * 0.35, -body.radius * 0.5);
    ctx.lineTo(tailLen * 0.85, -tailLen * 0.6);
    ctx.lineTo(body.radius * 0.5, body.radius * 0.35);
    ctx.closePath();
    ctx.fill();
  }

  // Approach landing circle
  if (nearby) {
    ctx.save();
    ctx.strokeStyle = '#6dffda';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([10, 8]);
    ctx.rotate(-t * 0.4);
    ctx.beginPath();
    ctx.arc(0, 0, body.radius + 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Rotating asteroid silhouette
  ctx.save();
  ctx.rotate(t * shape.spin);

  const rockGrad = ctx.createRadialGradient(-body.radius * 0.32, -body.radius * 0.32, body.radius * 0.1, 0, 0, body.radius * 1.15);
  rockGrad.addColorStop(0, body.rimColor);
  rockGrad.addColorStop(0.55, body.color);
  rockGrad.addColorStop(1, '#181826');

  ctx.beginPath();
  shape.pts.forEach((p, i) => {
    const x = Math.cos(p.a) * p.r;
    const y = Math.sin(p.a) * p.r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = rockGrad;
  ctx.fill();
  ctx.lineWidth = nearby ? 2.6 : 1.6;
  ctx.strokeStyle = nearby ? '#9cffee' : 'rgba(255, 240, 215, 0.25)';
  ctx.stroke();

  // Surface craters
  for (const cr of shape.craters) {
    ctx.fillStyle = 'rgba(8, 10, 22, 0.32)';
    ctx.beginPath();
    ctx.arc(cr.x, cr.y, cr.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sparkling embedded surface mineral glints
  for (const g of shape.glints) {
    const pulse = 0.55 + 0.45 * Math.sin(t * 3.2 + g.phase);
    ctx.fillStyle = g.color;
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.arc(g.x, g.y, 2.8 + pulse * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // Labels & subtle tactical badges
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = nearby ? '#9effea' : discovered ? '#f0e7d8' : 'rgba(220, 228, 248, 0.72)';
  ctx.fillText(discovered ? body.name : `Uncharted ${body.kind}`, 0, body.radius + 22);

  if (discovered) {
    const tags = [`Ring ${body.zone}`];
    if (body.hasVault && !vaultOpen) tags.push('Vault');
    if (hasRelic) tags.push('Relic');
    if (body.hazard !== 'none') tags.push(body.hazard.toUpperCase());
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.fillStyle = body.accent;
    ctx.fillText(tags.join(' · '), 0, body.radius + 37);
  }
  ctx.restore();
}

export function drawRocketShip(ctx, x, y, angle, { upgrades, cargoFrac, thrusting, boosting, time }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Shield halo if upgraded
  if (upgrades.shield >= 2) {
    ctx.save();
    ctx.strokeStyle = upgrades.shield >= 4 ? 'rgba(110, 255, 228, 0.42)' : 'rgba(122, 206, 255, 0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 19, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Thruster exhaust flame cone
  if (thrusting) {
    const flick = 0.8 + 0.35 * Math.sin(time * 42);
    const len = (boosting ? 34 : 22) * flick + (upgrades.thrusters - 1) * 2.5;
    const fg = ctx.createLinearGradient(-15, 0, -15 - len, 0);
    fg.addColorStop(0, '#ffffff');
    fg.addColorStop(0.35, boosting ? '#66f3ff' : '#ffd257');
    fg.addColorStop(1, boosting ? 'rgba(60, 140, 255, 0)' : 'rgba(255, 92, 36, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(-15, -6);
    ctx.lineTo(-15 - len, 0);
    ctx.lineTo(-15, 6);
    ctx.closePath();
    ctx.fill();
  }

  // Upgraded fuel canisters (Lv 2+)
  if (upgrades.fuel >= 2) {
    ctx.fillStyle = '#53738f';
    ctx.strokeStyle = '#c4dff5';
    ctx.lineWidth = 1.2;
    const len = 10 + Math.min(8, upgrades.fuel * 1.5);
    ctx.fillRect(-14, -13, len, 5);
    ctx.strokeRect(-14, -13, len, 5);
    ctx.fillRect(-14, 8, len, 5);
    ctx.strokeRect(-14, 8, len, 5);
  }

  // Upgraded cargo saddle pods (Lv 2+)
  if (upgrades.cargo >= 2) {
    const podLen = 12 + Math.min(8, upgrades.cargo * 1.4);
    ctx.fillStyle = '#8b683b';
    ctx.strokeStyle = '#f2c87d';
    ctx.lineWidth = 1.3;
    ctx.fillRect(-6, -15, podLen, 6);
    ctx.strokeRect(-6, -15, podLen, 6);
    ctx.fillRect(-6, 9, podLen, 6);
    ctx.strokeRect(-6, 9, podLen, 6);
  }

  // Coral stabilizer tail fins
  ctx.fillStyle = '#e05a3a';
  ctx.beginPath();
  ctx.moveTo(-8, -7);
  ctx.lineTo(-19, -15);
  ctx.lineTo(-15, -5);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-8, 7);
  ctx.lineTo(-19, 15);
  ctx.lineTo(-15, 5);
  ctx.closePath();
  ctx.fill();

  // Engine nozzle bell (upgrades add wider twin bell)
  ctx.fillStyle = '#474f63';
  ctx.fillRect(-18, -6, 6, 12);
  if (upgrades.thrusters >= 3) {
    ctx.fillStyle = '#7de6ff';
    ctx.fillRect(-19, -4.5, 2, 9);
  }

  // Main retro-futuristic cream-and-brass hull
  const hullGrad = ctx.createLinearGradient(0, -10, 0, 10);
  hullGrad.addColorStop(0, '#fff4df');
  hullGrad.addColorStop(0.55, '#e8d2b0');
  hullGrad.addColorStop(1, '#9c8365');
  ctx.fillStyle = hullGrad;
  ctx.strokeStyle = '#332824';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(22, 0);
  ctx.quadraticCurveTo(10, -11, -13, -8);
  ctx.lineTo(-13, 8);
  ctx.quadraticCurveTo(10, 11, 22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Coral nose cap
  ctx.fillStyle = '#e35d3b';
  ctx.beginPath();
  ctx.moveTo(22, 0);
  ctx.quadraticCurveTo(15, -6.5, 11, -6.2);
  ctx.lineTo(11, 6.2);
  ctx.quadraticCurveTo(15, 6.5, 22, 0);
  ctx.closePath();
  ctx.fill();

  // Brass hull band & cargo gauge light
  ctx.fillStyle = '#d49a45';
  ctx.fillRect(-5, -8.2, 4, 16.4);
  ctx.fillStyle = cargoFrac >= 0.99 ? '#5effb0' : cargoFrac > 0 ? '#ffd857' : '#354059';
  ctx.fillRect(-4, -5, 2, 10);

  // Glass cockpit porthole
  ctx.fillStyle = '#6fe8ff';
  ctx.strokeStyle = '#c98e3a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(5, 0, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Scanner radar fin if owned
  if (upgrades.scanner >= 1) {
    ctx.strokeStyle = '#6ef5de';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(27, 0);
    ctx.stroke();
  }

  ctx.restore();
}

function drawWayfinders(ctx, width, height, engine, scale) {
  const sx = engine.state.ship.x;
  const sy = engine.state.ship.y;
  const rx = width * 0.42;
  const ry = height * 0.37;
  const halfW = (width / 2) / scale;
  const halfH = (height / 2) / scale;

  const points = [];
  // Always show nearest station + contract station
  const near = nearestStation(sx, sy).station;
  points.push({ x: near.x, y: near.y, label: near.name, color: '#ffd26b', kind: 'station' });
  if (engine.state.contract && engine.state.contract.station !== near.id) {
    const cs = STATION_DATA[engine.state.contract.station];
    if (cs) points.push({ x: cs.x, y: cs.y, label: `${cs.name} ★`, color: '#78ffdf', kind: 'station' });
  }
  // Show up to 2 nearest visible asteroids/meteorites not currently on screen
  const visibleBodies = ALL_BODIES
    .filter((b) => b.hiddenScanner <= engine.state.upgrades.scanner || engine.state.discovered.includes(b.id))
    .map((b) => ({ b, d: Math.hypot(b.x - sx, b.y - sy) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);
  for (const item of visibleBodies) {
    points.push({ x: item.b.x, y: item.b.y, label: item.b.name, color: item.b.accent, kind: 'body' });
  }

  for (const pt of points) {
    const dx = pt.x - sx;
    const dy = pt.y - sy;
    if (Math.abs(dx) < halfW * 0.9 && Math.abs(dy) < halfH * 0.9) continue;
    const a = Math.atan2(dy, dx);
    const px = width / 2 + Math.cos(a) * rx;
    const py = height / 2 + Math.sin(a) * ry;
    const distM = Math.round(Math.hypot(dx, dy));

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(-6, -5.5);
    ctx.lineTo(-3, 0);
    ctx.lineTo(-6, 5.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = pt.color;
    ctx.fillText(`${pt.label} · ${distM}m`, px, py + 17);
  }
}
