import { GRID_COLS, GRID_ROWS, cargoCapacity, packCapacity } from './contract.js';
import { MINERAL_DATA, ARTIFACT_DATA } from './data.js';
import { ROCK, ROCK_META, SURFACE_ROW, PAD_CENTER_X, tileIndex } from './asteroid.js';

export function digTileSize(width, height) {
  const minDim = Math.min(width, height);
  return Math.max(30, Math.min(48, Math.round(minDim / 12.8)));
}

export function digCamera(engine, width, height) {
  const tile = digTileSize(width, height);
  const landed = engine.state.landed;
  const px = landed ? landed.px : PAD_CENTER_X;
  const py = landed ? landed.py : SURFACE_ROW;
  const worldW = GRID_COLS * tile;
  const worldH = (GRID_ROWS + 3) * tile;
  let camX = px * tile - width / 2;
  let camY = py * tile - height * 0.48;
  if (worldW <= width) {
    camX = -(width - worldW) / 2;
  } else {
    camX = Math.max(0, Math.min(worldW - width, camX));
  }
  camY = Math.max(-tile * 3.8, Math.min(worldH - height, camY));
  return { camX, camY, tile };
}

export function screenToTile(sx, sy, engine, width, height) {
  const { camX, camY, tile } = digCamera(engine, width, height);
  return {
    c: Math.floor((sx + camX) / tile),
    r: Math.floor((sy + camY) / tile),
  };
}

export function renderDig(ctx, width, height, engine) {
  const t = engine.time;
  const st = engine.state;
  const dg = engine.dig;
  const map = dg.map;
  const landed = st.landed;
  if (!map || !landed) return;

  const { camX, camY, tile } = digCamera(engine, width, height);
  const shakeX = dg.shake > 0 ? (Math.random() - 0.5) * 12 * dg.shake : 0;
  const shakeY = dg.shake > 0 ? (Math.random() - 0.5) * 12 * dg.shake : 0;

  // 1. Starry space sky above the asteroid horizon + deep subterranean darkness below
  const horizonY = SURFACE_ROW * tile - camY;
  const sky = ctx.createLinearGradient(0, 0, 0, Math.max(200, horizonY + tile * 3));
  sky.addColorStop(0, '#070b1a');
  sky.addColorStop(0.65, '#141a35');
  sky.addColorStop(1, '#1c182a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Subtle background stars above surface
  if (horizonY > -40) {
    ctx.fillStyle = '#e8f1ff';
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 197.3) % width);
      const sy = ((i * 89.7) % Math.max(120, Math.min(height, horizonY + 20)));
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.9 + i));
      ctx.globalAlpha = a;
      ctx.fillRect(sx, sy, (i % 3) === 0 ? 2 : 1.4, (i % 3) === 0 ? 2 : 1.4);
    }
    ctx.globalAlpha = 1;
  }

  ctx.save();
  ctx.translate(Math.round(-camX + shakeX), Math.round(-camY + shakeY));

  // Asteroid subterranean solid silhouette backdrop behind dug tunnels
  ctx.fillStyle = '#0d101f';
  ctx.fillRect(0, SURFACE_ROW * tile, GRID_COLS * tile, (GRID_ROWS - SURFACE_ROW) * tile);

  // Visible tile window
  const c0 = Math.max(0, Math.floor(camX / tile) - 1);
  const c1 = Math.min(GRID_COLS - 1, Math.ceil((camX + width) / tile) + 1);
  const r0 = Math.max(0, Math.floor(camY / tile) - 1);
  const r1 = Math.min(GRID_ROWS - 1, Math.ceil((camY + height) / tile) + 1);

  // 2. Render excavated tunnel walls, vault interiors & solid rock tiles
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      const idx = tileIndex(c, r);
      const x = c * tile;
      const y = r * tile;
      const rk = map.rock[idx];
      const scanned = !!map.scanned[idx];
      const haz = map.hazard[idx];

      // Background for excavated spaces below surface
      if (r >= SURFACE_ROW && rk === ROCK.EMPTY) {
        if (map.vaultRoom[idx] && scanned) {
          // Ornate Precursor Sanctum masonry backdrop (revealed by Sonar or headlamp!)
          ctx.fillStyle = '#1f1c2b';
          ctx.fillRect(x, y, tile, tile);
          ctx.strokeStyle = 'rgba(235, 198, 112, 0.24)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 2, y + 2, tile - 4, tile - 4);
        } else if (scanned) {
          ctx.fillStyle = ((c + r) & 1) ? '#121628' : '#15192e';
          ctx.fillRect(x, y, tile, tile);
        } else {
          ctx.fillStyle = '#101320';
          ctx.fillRect(x, y, tile, tile);
        }
      }

      // Draw Hazard Aura on open or scanned tiles
      if (haz && (rk === ROCK.EMPTY || scanned)) {
        const pulse = 0.24 + 0.12 * Math.sin(t * 4 + c + r);
        ctx.fillStyle =
          haz === 'heat' ? `rgba(255, 86, 40, ${pulse})` :
          haz === 'cryo' ? `rgba(80, 224, 255, ${pulse})` :
          `rgba(105, 255, 115, ${pulse})`;
        ctx.fillRect(x, y, tile, tile);
      }

      if (rk === ROCK.EMPTY) continue;

      // Solid Rock Tile
      const meta = ROCK_META[rk] || ROCK_META[ROCK.REGOLITH];
      const distPlayer = Math.hypot(c + 0.5 - landed.px, r + 0.5 - landed.py);
      const lampRadius = 4.2 + ((st.upgrades.lamp || 1) - 1) * 1.35;
      const lit = r <= SURFACE_ROW || scanned || distPlayer < lampRadius;

      if (!lit) {
        // Shrouded unexplored deep rock
        ctx.fillStyle = '#131624';
        ctx.fillRect(x, y, tile, tile);
        ctx.fillStyle = 'rgba(255,255,255,0.025)';
        ctx.fillRect(x + 1, y + 1, tile - 2, 2);
        continue;
      }

      // Base rock body with subtle shade variation
      const shade = ((c * 17 + r * 31) % 7) - 3;
      ctx.fillStyle = rk === ROCK.REGOLITH ? map.body.color : meta.color;
      ctx.fillRect(x, y, tile, tile);

      // Top/left bevel highlight & bottom/right shadow
      ctx.fillStyle = 'rgba(255, 245, 228, 0.14)';
      ctx.fillRect(x, y, tile, 2.5);
      ctx.fillRect(x, y, 2, tile);
      ctx.fillStyle = 'rgba(5, 7, 16, 0.34)';
      ctx.fillRect(x, y + tile - 3, tile, 3);
      ctx.fillRect(x + tile - 2.5, y, 2.5, tile);

      // Surface grassless crust highlight on row 3
      if (r === SURFACE_ROW) {
        ctx.fillStyle = map.body.rimColor;
        ctx.fillRect(x, y, tile, 5);
        // Landing pad metal stripes right under the rocket!
        if (c >= PAD_CENTER_X - 2 && c <= PAD_CENTER_X + 1) {
          ctx.fillStyle = '#d9a44c';
          ctx.fillRect(x + 2, y, tile - 4, 6);
          ctx.fillStyle = '#252b3d';
          ctx.fillRect(x + 6, y + 1, tile - 12, 3);
        }
      }

      // Decorative strata / crystalline cracks by rock type
      if (rk === ROCK.VAULT_SEAL) {
        // Unmistakable ancient golden-brass Precursor Seal Door!
        ctx.fillStyle = '#4f4030';
        ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        ctx.strokeStyle = '#ffd56e';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 4, tile - 8, tile - 8);
        const runeGlow = 0.55 + 0.45 * Math.sin(t * 3.5 + c + r);
        ctx.strokeStyle = `rgba(92, 255, 232, ${runeGlow})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x + tile * 0.5, y + 7);
        ctx.lineTo(x + tile - 7, y + tile * 0.5);
        ctx.lineTo(x + tile * 0.5, y + tile - 7);
        ctx.lineTo(x + 7, y + tile * 0.5);
        ctx.closePath();
        ctx.stroke();
      } else if (rk === ROCK.BEDROCK) {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(x + 4, y + 4, tile - 8, tile - 8);
      } else {
        ctx.fillStyle = shade > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
        ctx.fillRect(x + 5, y + 6, tile * 0.35, tile * 0.25);
        if (rk >= ROCK.TITANIUM) {
          ctx.strokeStyle = 'rgba(180, 212, 255, 0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + 5, y + tile - 6);
          ctx.lineTo(x + tile - 6, y + 5);
          ctx.stroke();
        }
      }

      // Embedded Mineral Vein Crystals!
      const mId = map.mineral[idx];
      if (mId) {
        const m = MINERAL_DATA[mId];
        const shimmer = 0.72 + 0.28 * Math.sin(t * 4.2 + c * 1.7 + r * 2.3);
        ctx.save();
        ctx.translate(x + tile * 0.5, y + tile * 0.5);
        // Crystal shards
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.moveTo(0, -tile * 0.34);
        ctx.lineTo(tile * 0.24, -tile * 0.04);
        ctx.lineTo(tile * 0.12, tile * 0.3);
        ctx.lineTo(-tile * 0.22, tile * 0.2);
        ctx.lineTo(-tile * 0.26, -tile * 0.14);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = m.glow;
        ctx.globalAlpha = shimmer;
        ctx.beginPath();
        ctx.moveTo(-2, -tile * 0.24);
        ctx.lineTo(tile * 0.12, -tile * 0.02);
        ctx.lineTo(-2, tile * 0.14);
        ctx.lineTo(-tile * 0.13, -tile * 0.06);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Sonar highlight ring on secret veins & vault seals scanned through rock
      if (scanned && (map.secret[idx] || rk === ROCK.VAULT_SEAL) && distPlayer > 2.2) {
        const pulse = 0.35 + 0.3 * Math.sin(t * 5 + c + r);
        ctx.strokeStyle = rk === ROCK.VAULT_SEAL
          ? `rgba(255, 224, 118, ${pulse + 0.2})`
          : `rgba(92, 255, 232, ${pulse})`;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x + 2, y + 2, tile - 4, tile - 4);
      }

      // Active Drilling Crack Overlay & Progress Ring
      if (dg.drillTarget && dg.drillTarget.c === c && dg.drillTarget.r === r) {
        const frac = Math.min(1, dg.drillTarget.progress / Math.max(0.05, dg.drillTarget.hp));
        ctx.strokeStyle = '#fff3cf';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + tile * 0.5, y + tile * 0.5);
        ctx.lineTo(x + tile * (0.5 - 0.38 * frac), y + tile * (0.5 - 0.32 * frac));
        ctx.moveTo(x + tile * 0.5, y + tile * 0.5);
        ctx.lineTo(x + tile * (0.5 + 0.36 * frac), y + tile * (0.5 + 0.34 * frac));
        ctx.moveTo(x + tile * 0.5, y + tile * 0.5);
        ctx.lineTo(x + tile * (0.5 + 0.3 * frac), y + tile * (0.5 - 0.35 * frac));
        ctx.stroke();

        // Compact drill progress bar at top of tile
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(x + 4, y + tile - 8, tile - 8, 5);
        ctx.fillStyle = '#6cf7ff';
        ctx.fillRect(x + 5, y + tile - 7, (tile - 10) * frac, 3);
      }
    }
  }

  // 3. Parked Rocket Ship on the Surface Landing Pad!
  drawLandedRocket(ctx, PAD_CENTER_X * tile, SURFACE_ROW * tile, tile, {
    upgrades: st.upgrades,
    cargoFrac: engine.cargoUsed() / Math.max(1, cargoCapacity(st.upgrades.cargo)),
    near: dg.nearRocket,
    time: t,
  });

  // 4. Legendary Artifact on Pedestal (inside Secret Vault!)
  if (map.artifactPos && map.scanned[tileIndex(map.artifactPos.c, map.artifactPos.r)]) {
    const def = ARTIFACT_DATA[map.artifactPos.id];
    const ax = (map.artifactPos.c + 0.5) * tile;
    const ay = (map.artifactPos.r + 0.45) * tile + Math.sin(t * 3.5) * 4;
    ctx.save();
    // Pedestal base
    ctx.fillStyle = '#806a45';
    ctx.fillRect((map.artifactPos.c + 0.2) * tile, (map.artifactPos.r + 0.72) * tile, tile * 0.6, tile * 0.28);
    // Radiant aura
    const ag = ctx.createRadialGradient(ax, ay, 2, ax, ay, tile * 0.9);
    ag.addColorStop(0, def.color);
    ag.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.arc(ax, ay, tile * 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // Rotating star relic icon
    ctx.translate(ax, ay);
    ctx.rotate(t * 1.1);
    ctx.fillStyle = def.color;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? tile * 0.32 : tile * 0.14;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 5. Seismic Breacher Charges
  for (const ch of dg.charges) {
    const cx = ch.x * tile;
    const cy = ch.y * tile;
    const frac = Math.max(0, ch.fuse / ch.maxFuse);
    const blink = Math.sin(t * 24) > 0;
    ctx.save();
    // Blast radius preview ring
    ctx.strokeStyle = `rgba(255, 118, 66, ${0.35 + (1 - frac) * 0.45})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, ch.radius * tile, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Charge canister
    ctx.fillStyle = blink ? '#ff5938' : '#ffd260';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, tile * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 6. Loose Bouncing Mineral Drops
  for (const drop of dg.drops) {
    const m = MINERAL_DATA[drop.mineral];
    const dx = drop.x * tile;
    const dy = drop.y * tile + Math.sin(t * 6 + drop.age * 4) * 2.5;
    ctx.save();
    ctx.fillStyle = m.glow;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(dx, dy, tile * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = m.color;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(dx, dy - tile * 0.17);
    ctx.lineTo(dx + tile * 0.15, dy);
    ctx.lineTo(dx, dy + tile * 0.17);
    ctx.lineTo(dx - tile * 0.15, dy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 7. Flying Cargo Orbs arcing from Prospector Backpack into the Rocket Hatch!
  for (const orb of dg.orbs) {
    if (orb.t < 0) continue;
    const u = Math.min(1, orb.t);
    const ox = (orb.sx + (orb.tx - orb.sx) * u) * tile;
    const oy = (orb.sy + (orb.ty - orb.sy) * u - Math.sin(u * Math.PI) * 1.4) * tile;
    ctx.fillStyle = orb.color;
    ctx.beginPath();
    ctx.arc(ox, oy, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 8. Prospector Astronaut & Drill Beam!
  drawProspector(ctx, landed.px * tile, landed.py * tile, tile, {
    facing: dg.facing,
    jetting: dg.jetting,
    drillTarget: dg.drillTarget,
    drillLv: st.upgrades.drill,
    packFrac: engine.packUsed() / Math.max(1, packCapacity(st.upgrades.cargo)),
    time: t,
  });

  // 9. Sonar & Blast Pulses
  for (const p of dg.pulses) {
    ctx.save();
    ctx.strokeStyle = p.blast
      ? `rgba(255, 160, 74, ${Math.max(0, p.life)})`
      : `rgba(88, 255, 232, ${Math.max(0, p.life * 0.9)})`;
    ctx.lineWidth = p.blast ? 6 : 3.5;
    ctx.beginPath();
    ctx.arc(p.x * tile, p.y * tile, p.r * tile, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 10. Particles
  for (const p of dg.particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x * tile, p.y * tile, p.size * tile, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 11. Floating World Popups
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (const pop of dg.popups) {
    ctx.globalAlpha = Math.min(1, pop.life);
    ctx.fillStyle = 'rgba(6, 10, 22, 0.72)';
    ctx.fillText(pop.text, pop.x * tile + 1, pop.y * tile + 1);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x * tile, pop.y * tile);
  }
  ctx.globalAlpha = 1;

  ctx.restore();

  // 12. Off-screen Rocket Return Beacon Arrow when deep underground!
  if (landed.py > SURFACE_ROW + 2.5) {
    const rx = PAD_CENTER_X * tile - camX;
    const clampedX = Math.max(80, Math.min(width - 80, rx));
    const depthM = Math.max(0, Math.round((landed.py - SURFACE_ROW) * 4));
    ctx.save();
    ctx.translate(clampedX, 74);
    ctx.fillStyle = 'rgba(13, 18, 34, 0.82)';
    ctx.strokeStyle = '#ffd26b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-62, -14, 124, 28, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffd26b';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`▲ ROCKET · ${depthM}m`, 0, 4);
    ctx.restore();
  }
}

function drawLandedRocket(ctx, cx, groundY, tile, { upgrades, cargoFrac, near, time }) {
  ctx.save();
  ctx.translate(cx, groundY);
  const s = tile / 38;
  ctx.scale(s, s);

  // Warm spotlight spilling from open airlock hatch onto surface
  const spot = ctx.createRadialGradient(0, -18, 6, 0, 4, 88);
  spot.addColorStop(0, near ? 'rgba(255, 225, 130, 0.34)' : 'rgba(255, 206, 118, 0.2)');
  spot.addColorStop(1, 'rgba(255, 206, 118, 0)');
  ctx.fillStyle = spot;
  ctx.beginPath();
  ctx.arc(0, -10, 88, 0, Math.PI * 2);
  ctx.fill();

  // Deployed hydraulic landing struts
  ctx.strokeStyle = '#c89b52';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-24, -30);
  ctx.lineTo(-42, 0);
  ctx.moveTo(24, -30);
  ctx.lineTo(42, 0);
  ctx.stroke();
  ctx.fillStyle = '#535d73';
  ctx.fillRect(-50, -4, 16, 5);
  ctx.fillRect(34, -4, 16, 5);

  // Engine bell resting above pad
  ctx.fillStyle = '#40485c';
  ctx.fillRect(-14, -22, 28, 10);

  // Side cargo pods if upgraded
  if (upgrades.cargo >= 2) {
    ctx.fillStyle = '#8b683b';
    ctx.strokeStyle = '#f2c87d';
    ctx.lineWidth = 2;
    ctx.fillRect(-35, -66, 12, 34);
    ctx.strokeRect(-35, -66, 12, 34);
    ctx.fillRect(23, -66, 12, 34);
    ctx.strokeRect(23, -66, 12, 34);
  }

  // Coral fins
  ctx.fillStyle = '#e05a3a';
  ctx.beginPath();
  ctx.moveTo(-22, -46);
  ctx.lineTo(-39, -18);
  ctx.lineTo(-20, -24);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(22, -46);
  ctx.lineTo(39, -18);
  ctx.lineTo(20, -24);
  ctx.closePath();
  ctx.fill();

  // Cream-and-brass vertical rocket body
  const grad = ctx.createLinearGradient(-26, 0, 26, 0);
  grad.addColorStop(0, '#fff3dc');
  grad.addColorStop(0.6, '#e6cfa9');
  grad.addColorStop(1, '#9d8364');
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#2d231f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -106);
  ctx.quadraticCurveTo(28, -76, 24, -22);
  ctx.lineTo(-24, -22);
  ctx.quadraticCurveTo(-28, -76, 0, -106);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Coral nose cone
  ctx.fillStyle = '#e35d3b';
  ctx.beginPath();
  ctx.moveTo(0, -106);
  ctx.quadraticCurveTo(14, -90, 16, -80);
  ctx.lineTo(-16, -80);
  ctx.quadraticCurveTo(-14, -90, 0, -106);
  ctx.closePath();
  ctx.fill();

  // Glass porthole window
  ctx.fillStyle = '#6fe8ff';
  ctx.strokeStyle = '#c98e3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -64, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Glowing Open Cargo Airlock Hatch!
  const hatchPulse = 0.78 + 0.22 * Math.sin(time * 4);
  ctx.fillStyle = `rgba(255, 214, 102, ${hatchPulse})`;
  ctx.strokeStyle = '#6b4d24';
  ctx.lineWidth = 2;
  ctx.fillRect(-10, -45, 20, 22);
  ctx.strokeRect(-10, -45, 20, 22);

  // Cargo hold fill gauge strip along the side
  ctx.fillStyle = '#1b2235';
  ctx.fillRect(14, -56, 5, 28);
  const fillH = Math.round(26 * Math.min(1, cargoFrac));
  ctx.fillStyle = cargoFrac >= 0.99 ? '#5effb0' : '#ffd857';
  ctx.fillRect(15, -29 - fillH, 3, fillH);

  // Label above rocket
  ctx.font = '700 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = near ? '#88ffe8' : '#ffe3a8';
  ctx.fillText(near ? 'CARGO HATCH OPEN · [E] LAUNCH' : 'ROCKET CARGO HATCH', 0, -114);

  ctx.restore();
}

function drawProspector(ctx, x, y, tile, { facing, jetting, drillTarget, drillLv, packFrac, time }) {
  ctx.save();
  ctx.translate(x, y);

  // Soft suit headlamp glow around astronaut
  const lamp = ctx.createRadialGradient(0, 0, tile * 0.2, 0, 0, tile * 3.1);
  lamp.addColorStop(0, 'rgba(255, 236, 185, 0.2)');
  lamp.addColorStop(1, 'rgba(255, 236, 185, 0)');
  ctx.fillStyle = lamp;
  ctx.beginPath();
  ctx.arc(0, 0, tile * 3.1, 0, Math.PI * 2);
  ctx.fill();

  // Active drill beam toward target tile!
  if (drillTarget) {
    const tx = (drillTarget.c + 0.5) * tile - x;
    const ty = (drillTarget.r + 0.5) * tile - y;
    const beamColor = drillLv >= 8 ? '#6efff0' : drillLv >= 6 ? '#f08cff' : drillLv >= 4 ? '#ff627d' : '#6cf5ff';
    ctx.strokeStyle = beamColor;
    ctx.lineWidth = 4 + Math.sin(time * 45) * 1.5;
    ctx.beginPath();
    ctx.moveTo(facing * tile * 0.22, 0);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(facing * tile * 0.22, 0);
    ctx.lineTo(tx, ty);
    ctx.stroke();
  }

  ctx.scale(facing, 1);
  const r = tile * 0.34;

  // Jetpack flame if thrusting
  if (jetting) {
    ctx.fillStyle = '#6cf5ff';
    ctx.beginPath();
    ctx.moveTo(-r * 0.78, r * 0.35);
    ctx.lineTo(-r * 0.52, r * (1.35 + Math.sin(time * 40) * 0.25));
    ctx.lineTo(-r * 0.22, r * 0.35);
    ctx.closePath();
    ctx.fill();
  }

  // Suit Backpack (fills visually with golden ore!)
  ctx.fillStyle = '#735739';
  ctx.strokeStyle = '#e8c488';
  ctx.lineWidth = 1.4;
  ctx.fillRect(-r * 0.95, -r * 0.48, r * 0.58, r * 0.98);
  ctx.strokeRect(-r * 0.95, -r * 0.48, r * 0.58, r * 0.98);
  if (packFrac > 0) {
    const fh = r * 0.86 * Math.min(1, packFrac);
    ctx.fillStyle = packFrac >= 0.99 ? '#5effb0' : '#ffd559';
    ctx.fillRect(-r * 0.86, r * 0.44 - fh, r * 0.4, fh);
  }

  // Suit Torso & Legs
  ctx.fillStyle = '#f2e4cc';
  ctx.strokeStyle = '#332820';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(-r * 0.42, -r * 0.25, r * 0.86, r * 1.1, 5);
  ctx.fill();
  ctx.stroke();

  // Coral suit chest strap
  ctx.fillStyle = '#e0643b';
  ctx.fillRect(-r * 0.38, -r * 0.1, r * 0.76, r * 0.28);

  // Helmet & glowing amber visor
  ctx.fillStyle = '#fff5e4';
  ctx.beginPath();
  ctx.arc(0, -r * 0.56, r * 0.52, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffbe42';
  ctx.beginPath();
  ctx.arc(r * 0.18, -r * 0.56, r * 0.34, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.fill();

  // Handheld Mining Drill
  ctx.fillStyle = '#47556e';
  ctx.fillRect(r * 0.15, -r * 0.05, r * 0.75, r * 0.32);
  ctx.fillStyle = drillLv >= 4 ? '#ff627d' : '#66f3ff';
  ctx.beginPath();
  ctx.moveTo(r * 0.9, -r * 0.05);
  ctx.lineTo(r * 1.32, r * 0.11);
  ctx.lineTo(r * 0.9, r * 0.27);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
