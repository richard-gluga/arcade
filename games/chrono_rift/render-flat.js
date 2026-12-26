import { drawHull } from './hulls.js';
// Chrono Rift — High-DPI Futuristic Holographic Vector, Deformable Warp-Grid, Dyson Ring & HDR VFX Renderer

import { EXO_FRAMES, FRAME_BY_ID, SECTORS, frameColors } from './data.js';
import { ARENA_RADIUS, countAugment } from './engine.js';
import { drawCosmicSignals, drawFlatCosmos, drawFlatColossus } from './cosmic-display.js';
import { drawReticle } from './reticle.js';

const STARS = Array.from({ length: 130 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898) * 43758.5453;
  const s2 = Math.sin(i * 78.233 + 1.7) * 29432.1234;
  const fx = s1 - Math.floor(s1);
  const fy = s2 - Math.floor(s2);
  return {
    x: (fx - 0.5) * 2800,
    y: (fy - 0.5) * 2800,
    depth: 0.18 + (i % 5) * 0.14,
    size: 0.9 + (i % 3) * 0.75,
    hue: i % 4 === 0 ? '#9cfbff' : i % 5 === 0 ? '#ffd89c' : '#d8e6ff',
  };
});

export function drawExoFrame(ctx, frameId, x, y, angle, scale = 1, { alpha = 1, thrust = 1, time = 0, ghostColor = null, paint = 0 } = {}) {
  const f = paint > 0 ? frameColors(frameId, paint) : FRAME_BY_ID[frameId] || EXO_FRAMES[0];
  const mainColor = ghostColor || f.color;
  const accent = ghostColor || f.accent;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  // Ion thruster plume
  if (!ghostColor && thrust > 0.05) {
    const flicker = 0.85 + Math.sin(time * 38) * 0.18;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = f.trail;
    ctx.beginPath();
    ctx.moveTo(-13, -5.5);
    ctx.lineTo(-28 - 10 * thrust * flicker, 0);
    ctx.lineTo(-13, 5.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-12, -2.5);
    ctx.lineTo(-20 - 5 * thrust * flicker, 0);
    ctx.lineTo(-12, 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.9;
  ctx.strokeStyle = accent;
  ctx.fillStyle = ghostColor ? `${ghostColor}33` : '#091428';

  if (frameId === 'valkyrie') {
    // Sleek swept-wing Tachyon Interceptor
    ctx.beginPath();
    ctx.moveTo(23, 0);
    ctx.lineTo(4, -8);
    ctx.lineTo(-10, -19);
    ctx.lineTo(-16, -15);
    ctx.lineTo(-9, -5);
    ctx.lineTo(-15, 0);
    ctx.lineTo(-9, 5);
    ctx.lineTo(-16, 15);
    ctx.lineTo(-10, 19);
    ctx.lineTo(4, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Twin rail-lance barrels
    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(4, -10);
    ctx.lineTo(19, -10);
    ctx.moveTo(4, 10);
    ctx.lineTo(19, 10);
    ctx.stroke();
  } else if (frameId === 'aegis') {
    // Angular Graviton Warden with floating shield shoulders
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(6, -13);
    ctx.lineTo(-12, -16);
    ctx.lineTo(-16, 0);
    ctx.lineTo(-12, 16);
    ctx.lineTo(6, 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(8, -20);
    ctx.lineTo(-8, -22);
    ctx.moveTo(8, 20);
    ctx.lineTo(-8, 22);
    ctx.stroke();
  } else if (frameId === 'spectre') {
    // Crescent Singularity Weaver delta wing
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(2, -17);
    ctx.lineTo(-17, -20);
    ctx.lineTo(-9, -6);
    ctx.lineTo(-13, 0);
    ctx.lineTo(-9, 6);
    ctx.lineTo(-17, 20);
    ctx.lineTo(2, 17);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = mainColor;
    ctx.beginPath();
    ctx.arc(-2, 0, 6.5, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Helios-Prime Orbital Sovereign
    ctx.beginPath();
    ctx.moveTo(23, 0);
    ctx.lineTo(7, -11);
    ctx.lineTo(-4, -21);
    ctx.lineTo(-16, -11);
    ctx.lineTo(-12, 0);
    ctx.lineTo(-16, 11);
    ctx.lineTo(-4, 21);
    ctx.lineTo(7, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Glowing cockpit core
  if (!ghostColor) {
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.ellipse(4, 0, 6.2, 3.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(5, 0, 3, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export class ChronoRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 960;
    this.height = 640;
    this.dpr = 1;
    this.camX = 0;
    this.camY = 0;
    this.zoom = 1;
  }

  resize(w, h) {
    this.width = Math.max(280, Math.floor(w));
    this.height = Math.max(200, Math.floor(h));
    this.dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    const minDim = Math.min(this.width, this.height);
    this.zoom = Math.max(0.46, Math.min(1.08, minDim / 780));
  }

  render(world, { gridFx = 2, screenShake = true, touchState = null, bgTime = 0, damageNumbers = true } = {}) {
    this.showDamageNumbers = damageNumbers;
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const sector = SECTORS[(world ? world.sector : 1) - 1] || SECTORS[0];
    const t = world ? world.time : bgTime;

    // 1. Deep-Space Megastructure Nebula Gradient
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.8);
    bgGrad.addColorStop(0, sector.bgInner);
    bgGrad.addColorStop(1, sector.bgOuter);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Camera follow with subtle aim look-ahead & impact shake
    if (world) {
      const p = world.player;
      const targetCamX = p.x * 0.88 + Math.cos(p.aimAngle) * 32;
      const targetCamY = p.y * 0.88 + Math.sin(p.aimAngle) * 32;
      const follow = Math.hypot(p.x - this.camX, p.y - this.camY) > 220 ? 0.85 : 0.22;
      this.camX += (targetCamX - this.camX) * follow;
      this.camY += (targetCamY - this.camY) * follow;
    } else {
      this.camX = Math.cos(t * 0.25) * 120;
      this.camY = Math.sin(t * 0.2) * 80;
    }

    let shakeX = 0;
    let shakeY = 0;
    if (world && screenShake && world.shake > 0.2) {
      shakeX = (Math.sin(t * 97) * world.shake) * 0.7;
      shakeY = (Math.cos(t * 113) * world.shake) * 0.7;
    }

    // 2. Parallax Starfield
    for (const st of STARS) {
      const sx = ((st.x - this.camX * st.depth + 4200) % 2800) - 1400 + w * 0.5;
      const sy = ((st.y - this.camY * st.depth + 4200) % 2800) - 1400 + h * 0.5;
      if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;
      ctx.fillStyle = st.hue;
      ctx.globalAlpha = 0.35 + st.depth * 0.7;
      ctx.fillRect(sx, sy, st.size, st.size);
    }
    ctx.globalAlpha = 1;

    // Enter World Coordinate Space
    ctx.save();
    ctx.translate(w * 0.5 + shakeX, h * 0.5 + shakeY);
    ctx.scale(this.zoom, this.zoom);
    ctx.translate(-this.camX, -this.camY);

    // 3. Rotating Dyson Megastructure Rings & Central Accretion Horizon beneath the arena
    if (!world?.cosmos) this.drawMegastructureBackdrop(ctx, sector, t);

    // 4. Deformable Spacetime Warp-Grid
    if (world && gridFx > 0) {
      this.drawWarpGrid(ctx, world.grid, sector, gridFx, world.dilation);
    }

    // 5. Hard-Light Arena Containment Ring & Paired Warp Gates
    this.drawArenaPerimeter(ctx, world, sector, t);

    if (world) {
      // 6. Singularities, Wells, Telegraphs & Decoys
      drawFlatCosmos(ctx, world.cosmos);
      this.drawHazards(ctx, world, t);
      this.drawSingularitiesAndDecoys(ctx, world, t);

      // 7. Prismatic Pylons & Unstable Tachyon Cores
      this.drawPrismsAndCores(ctx, world, t);

      // 8. Quantum Shard Pickups
      this.drawShards(ctx, world, t);

      // 9. Enemies & Colossal Sector Boss
      this.drawEnemies(ctx, world, t);

      // 10. Player Afterimages, Exo-Frame, Drones, Orbitals & Tether Beam
      this.drawPlayerAndPassives(ctx, world, t);

      // 11. Additive HDR Projectiles, Dyson Orbital Beams, Lightning & Shockwaves
      this.drawProjectilesAndVfx(ctx, world, t);

      // 12. Floating Tactical Callouts
      this.drawCallouts(ctx, world);
    }

    ctx.restore();

    // 13. Full-Screen Chrono-Dilation Holographic Vignette & Impact Flash
    if (world && world.dilation > 0.04) {
      const dAlpha = world.dilation * 0.28;
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      vig.addColorStop(0, 'rgba(56, 248, 255, 0)');
      vig.addColorStop(0.7, `rgba(124, 92, 255, ${(dAlpha * 0.45).toFixed(3)})`);
      vig.addColorStop(1, `rgba(56, 248, 255, ${dAlpha.toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    }

    if (world && world.flash > 0.01) {
      ctx.fillStyle = `rgba(255, 255, 255, ${(world.flash * 0.45).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }

    // 14. Announcer Banner, Corner Holographic Sector Radar + Touch Dual-Stick Feedback
    if (world && world.announce && world.phase === 'combat' && h > 480) {
      const an = world.announce;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cy = (w <= 740 ? 135 : 92) + (world.boss || world.cosmos ? 68 : 0);
      ctx.font = '900 16px "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = an.color || '#38f8ff';
      ctx.fillText(an.text, w * 0.5, cy, w - 24);
      if (an.sub) {
        ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = '#c8def8';
        ctx.fillText(an.sub, w * 0.5, cy + 16, w - 24);
      }
      ctx.restore();
    }
    if (world && world.phase === 'combat') {
      drawCosmicSignals(ctx, world, (x,y) => ({
        x: w / 2 + shakeX + (x - this.camX) * this.zoom,
        y: h / 2 + shakeY + (y - this.camY) * this.zoom,
      }), w, h);
      const target = world.target;
      if (target?.hp > 0) {
        const x = w / 2 + shakeX + (target.x - this.camX) * this.zoom;
        const y = h / 2 + shakeY + (target.y - this.camY) * this.zoom;
        drawReticle(ctx, x, y, target.r * this.zoom, w, h, !!(world.boss || world.cosmos));
      }
      this.drawRadar(ctx, world, sector, w, h);
    }
    if (touchState?.moveActive) {
      this.drawTouchJoystick(ctx, touchState.moveOriginX, touchState.moveOriginY, touchState.moveCurX, touchState.moveCurY, '#38f8ff');
    }
    if (touchState?.aimActive) {
      this.drawTouchJoystick(ctx, touchState.aimOriginX, touchState.aimOriginY, touchState.aimCurX, touchState.aimCurY, '#ff4d8d');
    }

    ctx.restore();
  }

  drawMegastructureBackdrop(ctx, sector, t) {
    ctx.save();
    // Central distant black-hole / reactor core halo
    const coreGrad = ctx.createRadialGradient(0, 0, 35, 0, 0, 420);
    coreGrad.addColorStop(0, '#020308');
    coreGrad.addColorStop(0.22, `${sector.accentColor}44`);
    coreGrad.addColorStop(0.55, `${sector.glowColor}18`);
    coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 420, 0, Math.PI * 2);
    ctx.fill();

    // Rotating Dyson megastructure rings
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rad = 260 + rIdx * 235;
      ctx.save();
      ctx.rotate(t * (rIdx % 2 === 0 ? 0.08 : -0.06) + rIdx);
      ctx.strokeStyle = rIdx === 1 ? `${sector.accentColor}30` : `${sector.glowColor}26`;
      ctx.lineWidth = rIdx === 1 ? 10 : 3;
      ctx.setLineDash(rIdx === 1 ? [48, 28] : [90, 40]);
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  drawWarpGrid(ctx, grid, sector, quality, dilation) {
    const cols = grid.cols;
    const rows = grid.rows;
    const step = quality === 1 ? 2 : 1;

    ctx.save();
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = dilation > 0.25 ? 'rgba(130, 220, 255, 0.34)' : sector.gridColor;

    // Base grid mesh
    ctx.beginPath();
    for (let r = 0; r < rows; r += step) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x = grid.baseX[idx] + grid.offX[idx];
        const y = grid.baseY[idx] + grid.offY[idx];
        if (c === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
    for (let c = 0; c < cols; c += step) {
      for (let r = 0; r < rows; r++) {
        const idx = r * cols + c;
        const x = grid.baseX[idx] + grid.offX[idx];
        const y = grid.baseY[idx] + grid.offY[idx];
        if (r === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    // Energized warp highlights where explosions/gravity bend spacetime!
    if (quality >= 2) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = 1.9;
      ctx.strokeStyle = sector.glowColor;
      ctx.beginPath();
      let hasHot = false;
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const idx = r * cols + c;
          if (grid.energy[idx] < 0.16) continue;
          hasHot = true;
          const x = grid.baseX[idx] + grid.offX[idx];
          const y = grid.baseY[idx] + grid.offY[idx];
          const rx = grid.baseX[idx + 1] + grid.offX[idx + 1];
          const ry = grid.baseY[idx + 1] + grid.offY[idx + 1];
          const bx = grid.baseX[idx + cols] + grid.offX[idx + cols];
          const by = grid.baseY[idx + cols] + grid.offY[idx + cols];
          ctx.moveTo(x, y);
          ctx.lineTo(rx, ry);
          ctx.moveTo(x, y);
          ctx.lineTo(bx, by);
        }
      }
      if (hasHot) {
        ctx.globalAlpha = 0.58;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawArenaPerimeter(ctx, world, sector, t) {
    ctx.save();
    ctx.strokeStyle = sector.glowColor;
    ctx.lineWidth = 3.5;
    ctx.shadowColor = sector.glowColor;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(0, 0, ARENA_RADIUS, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = `${sector.accentColor}66`;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([18, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, ARENA_RADIUS + 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Paired Warp Relay Portals
    if (world) {
      for (const g of world.gates) {
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.globalCompositeOperation = 'lighter';
        const pulse = 1 + Math.sin(t * 5 + g.id) * 0.08;
        ctx.strokeStyle = g.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, g.r * pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.rotate(t * (g.id === 0 ? 2.2 : -2.2));
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, g.r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = `${g.color}33`;
        ctx.beginPath();
        ctx.arc(0, 0, g.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  drawSingularitiesAndDecoys(ctx, world, t) {
    for (const s of world.singularities) {
      ctx.save();
      ctx.translate(s.x, s.y);
      const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, s.r);
      grad.addColorStop(0, '#000000');
      grad.addColorStop(0.18, '#2b0948');
      grad.addColorStop(0.42, 'rgba(200, 107, 255, 0.45)');
      grad.addColorStop(1, 'rgba(200, 107, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, s.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(t * 5);
      ctx.strokeStyle = '#e0aaff';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([16, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const d of world.decoys) {
      const a = Math.max(0.2, d.life / d.maxLife);
      drawExoFrame(ctx, world.frame, d.x, d.y, t * 5, 1.05, {
        alpha: a * 0.85,
        ghostColor: '#38f8ff',
      });
      ctx.save();
      ctx.strokeStyle = '#38f8ff';
      ctx.globalAlpha = a * 0.6;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 28 + (1 - a) * 20, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawPrismsAndCores(ctx, world, t) {
    // Prismatic Refraction Pylons
    for (const pr of world.prisms) {
      ctx.save();
      ctx.translate(pr.x, pr.y);
      ctx.rotate(pr.spin);
      ctx.globalCompositeOperation = 'lighter';

      const glowR = pr.r * (1.25 + pr.charge * 0.6);
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, glowR);
      g.addColorStop(0, 'rgba(255,255,255,0.9)');
      g.addColorStop(0.45, 'rgba(255, 130, 255, 0.38)');
      g.addColorStop(1, 'rgba(56, 248, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Diamond / Crystal Octahedron
      ctx.strokeStyle = pr.charge > 0.1 ? '#ffffff' : '#9cfbff';
      ctx.fillStyle = 'rgba(140, 235, 255, 0.18)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        const px = Math.cos(ang) * pr.r;
        const py = Math.sin(ang) * pr.r;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Unstable Tachyon Cores
    for (const c of world.cores) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.globalCompositeOperation = 'lighter';
      const pulse = 1 + Math.sin(c.pulse) * 0.14;
      ctx.strokeStyle = '#38f8ff';
      ctx.fillStyle = 'rgba(56, 248, 255, 0.25)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, c.r * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawShards(ctx, world, t) {
    if (world.shards.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const s of world.shards) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(t * 4 + s.x * 0.02);
      ctx.fillStyle = '#38f8ff';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(6, 0);
      ctx.lineTo(0, 7);
      ctx.lineTo(-6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  drawEnemies(ctx, world, t) {
    if (world.war?.ally) drawFlatColossus(ctx,world.war.ally);
    for (const e of world.enemies) {
      if (e.type === 'colossus') {
        drawFlatColossus(ctx, e);
        continue;
      }
      if (e.isBoss) {
        this.drawBoss(ctx, e, t);
        continue;
      }

      ctx.save();
      ctx.translate(e.x, e.y);

      // Lancer holographic sightline telegraph!
      if (e.telegraph > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 61, 154, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(e.chargeAngle) * 480, Math.sin(e.chargeAngle) * 480);
        ctx.stroke();
        ctx.restore();
      }

      ctx.rotate(e.facing);
      ctx.fillStyle = '#12081c';
      ctx.strokeStyle = e.stun > 0 ? '#9cfbff' : e.color;
      ctx.lineWidth = 2.2;

      if (e.type === 'vector' || e.type === 'mini_shard') {
        const r = e.r;
        ctx.beginPath();
        ctx.moveTo(r, 0);
        ctx.lineTo(-r * 0.8, -r * 0.75);
        ctx.lineTo(-r * 0.4, 0);
        ctx.lineTo(-r * 0.8, r * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (e.type === 'turret') {
        ctx.rotate(t * 1.4);
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2;
          const px = Math.cos(a) * e.r;
          const py = Math.sin(a) * e.r;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (e.type === 'sentinel') {
        ctx.beginPath();
        ctx.arc(0, 0, e.r * 0.78, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Glowing frontal hard-light shield arc
        ctx.strokeStyle = '#9cfbff';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(0, 0, e.r + 5, -0.95, 0.95);
        ctx.stroke();
      } else {
        // lancer, splitter, weaver, stalker geometric diamond/star hulls
        const r = e.r;
        ctx.beginPath();
        ctx.moveTo(r * 1.15, 0);
        ctx.lineTo(0, -r * 0.9);
        ctx.lineTo(-r, 0);
        ctx.lineTo(0, r * 0.9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Glowing core eye
      ctx.fillStyle = e.color;
      ctx.beginPath();
      ctx.arc(2, 0, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Health bar if damaged
      if (e.hp < e.maxHp) {
        const bw = e.r * 1.8;
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(e.x - bw * 0.5, e.y - e.r - 11, bw, 4);
        ctx.fillStyle = e.color;
        ctx.fillRect(e.x - bw * 0.5, e.y - e.r - 11, bw * Math.max(0, e.hp / e.maxHp), 4);
      }
    }
  }

  drawBoss(ctx, b, t) {
    // Draw Cryo-Hydra tail segments first if present
    for (let i = b.segments.length - 1; i >= 0; i--) {
      const seg = b.segments[i];
      ctx.save();
      ctx.translate(seg.x, seg.y);
      ctx.fillStyle = '#091b26';
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, seg.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(b.x, b.y);

    // Outer rotating cyber-armor plates
    ctx.save();
    ctx.rotate(b.angle);
    ctx.strokeStyle = b.color;
    ctx.fillStyle = '#120a24';
    ctx.lineWidth = 3.2;
    const sides = 5 + b.sectorId;
    ctx.beginPath();
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      const rad = k % 2 === 0 ? b.r : b.r * 0.78;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Inner counter-rotating energy ring
    ctx.save();
    ctx.rotate(-b.angle * 1.6);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, b.r * 0.55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Radiant core
    const pulse = 16 + Math.sin(t * 8) * 3;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(0, 0, pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, pulse * 0.45, 0, Math.PI * 2);
    ctx.fill();

    if (b.mech?.reflectT > 0) {
      ctx.strokeStyle = '#ffc845';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, b.r + 24, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawHazards(ctx, world, t) {
    if (world.wells?.length) {
      for (const w of world.wells) {
        ctx.save();
        ctx.strokeStyle = 'rgba(155, 89, 255, 0.5)';
        ctx.fillStyle = 'rgba(155, 89, 255, 0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    if (world.telegraphs?.length) {
      for (const tg of world.telegraphs) {
        const prog = Math.max(0.05, Math.min(1, tg.t / Math.max(0.01, tg.dur)));
        ctx.save();
        ctx.strokeStyle = tg.color || '#ff4d6d';
        ctx.lineWidth = 2.4;
        ctx.globalAlpha = 0.6 + Math.sin(t * 24) * 0.3;
        ctx.beginPath();
        ctx.arc(tg.x, tg.y, tg.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = tg.color || '#ff4d6d';
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.arc(tg.x, tg.y, tg.r * prog, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  drawPlayerAndPassives(ctx, world, t) {
    const p = world.player;
    if (world.phase === 'defeat') return;

    // Sandevistan afterimages
    for (const ghost of p.afterimages) {
      drawExoFrame(ctx, world.frame, ghost.x, ghost.y, ghost.angle, 1, {
        alpha: (ghost.life / ghost.maxLife) * 0.55,
        ghostColor: ghost.color,
      });
    }

    // Spectre Harmonic Tether Laser
    if (p.tetherTarget) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = '#c86bff';
      ctx.lineWidth = 3.2 + Math.sin(t * 28) * 1.1;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.tetherTarget.x, p.tetherTarget.y);
      ctx.stroke();
      ctx.restore();
    }

    const thrust = Math.min(1.2, Math.hypot(p.vx, p.vy) / 260 + 0.25);
    const blinkAlpha = p.invuln > 0 ? 0.68 + Math.sin(t * 40) * 0.25 : 1;
    if (world.history.activeVessel) drawHull(ctx,world.history.activeVessel,p.x,p.y,p.aimAngle);
    else drawExoFrame(ctx, world.frame, p.x, p.y, p.aimAngle, 1.05, {
      alpha: blinkAlpha,
      thrust,
      time: t,
      paint: world.paint || 0,
    });

    // Subtle hexagonal Aegis shield ring when shielded
    if (p.shield > 0) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(t * 0.8);
      ctx.strokeStyle = 'rgba(56, 248, 255, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const rx = Math.cos(a) * 28;
        const ry = Math.sin(a) * 28;
        if (k === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // Helios Autonomous Wing-Drones
    if (world.frame === 'helios') {
      for (const side of [-1, 1]) {
        const da = t * 2.4 + (side > 0 ? 0 : Math.PI);
        const dx = p.x + Math.cos(da) * 44;
        const dy = p.y + Math.sin(da) * 44;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(p.aimAngle);
        ctx.fillStyle = '#ff4d8d';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(9, 0);
        ctx.lineTo(-6, -6);
        ctx.lineTo(-6, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Hard-Light Orbitals augment spinning glaives
    const orbLv = countAugment(world.augments, 2);
    if (orbLv > 0) {
      const bladeCount = Math.min(4, 1 + orbLv);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let b = 0; b < bladeCount; b++) {
        const ang = t * 4.2 + (b / bladeCount) * Math.PI * 2;
        const bx = p.x + Math.cos(ang) * 66;
        const by = p.y + Math.sin(ang) * 66;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(ang + Math.PI * 0.5);
        ctx.fillStyle = '#ffc845';
        ctx.beginPath();
        ctx.moveTo(13, 0);
        ctx.lineTo(0, -5);
        ctx.lineTo(-13, 0);
        ctx.lineTo(0, 5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  }

  drawProjectilesAndVfx(ctx, world, t) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Player plasma bolts & chakrams
    for (const b of world.playerBullets) {
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.r * 1.15;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(b.prevX, b.prevY);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    // Enemy plasma bolts (stretch into glowing ribbons during Chrono-Dilation!)
    for (const eb of world.enemyBullets) {
      if (world.dilation > 0.2) {
        ctx.strokeStyle = eb.color;
        ctx.lineWidth = eb.r * 1.3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(eb.x - eb.vx * 0.045, eb.y - eb.vy * 0.045);
        ctx.lineTo(eb.x, eb.y);
        ctx.stroke();
      }
      ctx.fillStyle = eb.color;
      ctx.beginPath();
      ctx.arc(eb.x, eb.y, eb.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(eb.x, eb.y, eb.r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dyson Orbital Lance sky beams
    for (const ob of world.orbitalBeams) {
      const a = Math.min(1, ob.life / 0.35);
      const grad = ctx.createRadialGradient(ob.x, ob.y, 6, ob.x, ob.y, ob.r);
      grad.addColorStop(0, `rgba(255,255,255,${0.95 * a})`);
      grad.addColorStop(0.45, `rgba(255, 77, 141, ${0.6 * a})`);
      grad.addColorStop(1, 'rgba(255, 77, 141, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ob.x, ob.y, ob.r, 0, Math.PI * 2);
      ctx.fill();

      // Vertical orbital sky-column beam!
      ctx.strokeStyle = `rgba(255, 230, 170, ${0.75 * a})`;
      ctx.lineWidth = ob.r * 0.48;
      ctx.beginPath();
      ctx.moveTo(ob.x, ob.y - 900);
      ctx.lineTo(ob.x, ob.y);
      ctx.stroke();
    }

    // Chain-Arc Lightning
    for (const l of world.lightnings) {
      const alpha = l.life / l.maxLife;
      ctx.strokeStyle = l.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 2.4;
      const midX = (l.x1 + l.x2) * 0.5 + Math.sin(t * 90 + l.x1) * 14;
      const midY = (l.y1 + l.y2) * 0.5 + Math.cos(t * 90 + l.y1) * 14;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(midX, midY);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Shockwave Rings
    for (const sw of world.shockwaves) {
      const alpha = 1 - sw.t / sw.dur;
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = alpha * 0.85;
      ctx.lineWidth = sw.width;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Shattering Vector Shards & Sparks
    for (const pt of world.particles) {
      const alpha = Math.max(0, pt.life / pt.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = pt.color;
      if (pt.shard) {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.fillRect(-pt.size * 1.4, -pt.size * 0.5, pt.size * 2.8, pt.size);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  drawCallouts(ctx, world) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (this.showDamageNumbers !== false && world.dmgNumbers?.length) {
      for (const n of world.dmgNumbers) {
        const prog = 1 - n.life / n.maxLife;
        ctx.globalAlpha = Math.min(1, (n.life / n.maxLife) * 1.6);
        ctx.font = n.crit
          ? '900 15px "Segoe UI", system-ui, sans-serif'
          : '800 11.5px "Segoe UI", system-ui, sans-serif';
        const txt = n.crit ? `${n.value}!` : String(n.value);
        const x = n.x + n.drift * prog;
        const y = n.y - 18 - prog * 28;
        ctx.fillStyle = '#040814';
        ctx.fillText(txt, x + 1.2, y + 1.2);
        ctx.fillStyle = n.crit ? '#ffe67a' : '#dff5ff';
        ctx.fillText(txt, x, y);
      }
    }
    for (const c of world.callouts) {
      const a = Math.min(1, (c.life / c.maxLife) * 1.5);
      ctx.globalAlpha = a;
      ctx.font = `800 ${Math.round(14 * (c.scale || 1))}px "Segoe UI", system-ui, sans-serif`;
      ctx.fillStyle = '#040814';
      ctx.fillText(c.text, c.x + 1.5, c.y + 1.5);
      ctx.fillStyle = c.color;
      ctx.fillText(c.text, c.x, c.y);
    }
    ctx.restore();
  }

  drawRadar(ctx, world, sector, w, h) {
    if (w < 540 || h < 440) return; // Keep compact phone screens uncluttered
    const r = 40;
    const cx = w - r - 18;
    const cy = h - r - 78;
    const scale = r / ARENA_RADIUS;

    ctx.save();
    ctx.fillStyle = 'rgba(5, 12, 28, 0.72)';
    ctx.strokeStyle = `${sector.glowColor}88`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    for (const pr of world.prisms) {
      ctx.fillStyle = '#9cfbff';
      ctx.fillRect(cx + pr.x * scale - 1.5, cy + pr.y * scale - 1.5, 3, 3);
    }
    for (const e of world.enemies) {
      ctx.fillStyle = e.isBoss ? '#ffe67a' : '#ff4d6d';
      const sz = e.isBoss ? 5 : 2.6;
      ctx.beginPath();
      ctx.arc(cx + e.x * scale, cy + e.y * scale, sz * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#38f8ff';
    ctx.beginPath();
    ctx.arc(cx + world.player.x * scale, cy + world.player.y * scale, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawTouchJoystick(ctx, ox, oy, cx, cy, color) {
    ctx.save();
    ctx.strokeStyle = `${color}66`;
    ctx.fillStyle = `${color}18`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, oy, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = `${color}bb`;
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
