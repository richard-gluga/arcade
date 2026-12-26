// Ironworks — 60 FPS High-DPI 2.5D Oblique Industrial Canvas Renderer + Day/Night Lighting + Minimap/World Map

import { WORLD_SIZE } from './progress.js';
import { DIR_DX, DIR_DY, ENTITIES, FLUIDS, ITEMS, entitySize } from './catalog.js';
import {
  BIOME, ORE_NONE, ORE_OIL, PROP_TREE, PROP_ROCK, POLLUTION_CHUNK, POLLUTION_W,
  tileIdx, inBounds,
} from './world.js';
import { canPlace, daylightFactor, entityAt, ROCKET_PARTS_REQUIRED } from './sim.js';
import { createSpriteAtlas } from './sprites.js';

const TILE_PX = 48;

export class IronworksRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.atlas = createSpriteAtlas();
    this.camX = 80;
    this.camY = 80;
    this.zoom = 1.0;
    this.targetZoom = 1.0;
    this.camYaw = 0;
    this.targetCamYaw = 0;
    this.altMode = true;
    this.showGrid = false;
    this.showPollution = false;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.width = 1280;
    this.height = 720;
    this.time = 0;
    this.smokePuffs = [];
    this.mapCanvas = document.createElement('canvas');
    this.mapCanvas.width = WORLD_SIZE;
    this.mapCanvas.height = WORLD_SIZE;
    this.mapCtx = this.mapCanvas.getContext('2d');
    this.mapImg = this.mapCtx.createImageData(WORLD_SIZE, WORLD_SIZE);
    this.mapDirtyTick = -999;
    this.resize();
  }

  resize() {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = this.canvas.getBoundingClientRect();
    this.width = Math.max(320, Math.round(rect.width || window.innerWidth));
    this.height = Math.max(240, Math.round(rect.height || window.innerHeight));
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  screenToWorld(sx, sy) {
    const scale = TILE_PX * this.zoom;
    return {
      wx: this.camX + (sx - this.width / 2) / scale,
      wy: this.camY + (sy - this.height / 2) / scale,
    };
  }

  worldToScreen(wx, wy) {
    const scale = TILE_PX * this.zoom;
    return {
      sx: this.width / 2 + (wx - this.camX) * scale,
      sy: this.height / 2 + (wy - this.camY) * scale,
    };
  }

  orbitBy() {}
  snapOrbitStep() {}
  tiltBy() {}
  panByScreen() {}
  zoomAtScreen(factor) {
    this.targetZoom = Math.max(0.45, Math.min(2.4, this.targetZoom * factor));
  }
  resetCamera() {
    this.targetZoom = 1.0;
  }

  render(session, uiState, dt = 1 / 60) {
    this.time += dt;
    this.zoom += (this.targetZoom - this.zoom) * Math.min(1, dt * 12);

    // Smooth camera follow player
    this.camX += (session.player.x - this.camX) * Math.min(1, dt * 10);
    this.camY += (session.player.y - this.camY) * Math.min(1, dt * 10);

    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.fillStyle = '#181614';
    ctx.fillRect(0, 0, this.width, this.height);

    const scale = TILE_PX * this.zoom;
    const halfW = this.width / 2 / scale + 2;
    const halfH = this.height / 2 / scale + 2;
    const minX = Math.max(0, Math.floor(this.camX - halfW));
    const maxX = Math.min(WORLD_SIZE - 1, Math.ceil(this.camX + halfW));
    const minY = Math.max(0, Math.floor(this.camY - halfH));
    const maxY = Math.min(WORLD_SIZE - 1, Math.ceil(this.camY + halfH));

    ctx.save();
    ctx.translate(this.width / 2 - this.camX * scale, this.height / 2 - this.camY * scale);
    ctx.scale(this.zoom, this.zoom);

    const world = session.world;

    // 1. TERRAIN, BIOME BLENDING & SHORELINES
    const biomeEdgeCol = {
      [BIOME.SAND]: 'rgba(158,136,99,0.52)',
      [BIOME.STEPPE]: 'rgba(132,109,79,0.48)',
      [BIOME.DESERT]: 'rgba(150,107,76,0.50)',
      [BIOME.GRASS]: 'rgba(98,107,64,0.48)',
      [BIOME.GRAVEL]: 'rgba(108,105,97,0.48)',
    };
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const idx = tileIdx(x, y);
        const b = world.biome[idx];
        const v = world.variant[idx];
        const tile = this.atlas.terrain[b][v];
        const txPx = x * TILE_PX;
        const tyPx = y * TILE_PX;
        ctx.drawImage(tile, txPx, tyPx);

        // Soft organic biome transition feathering (eliminates harsh square biome seams!)
        if (b !== BIOME.WATER && b !== BIOME.PAVED) {
          if (x > 0) {
            const lb = world.biome[tileIdx(x - 1, y)];
            if (lb !== b && biomeEdgeCol[lb]) {
              const g = ctx.createLinearGradient(txPx, 0, txPx + 14, 0);
              g.addColorStop(0, biomeEdgeCol[lb]); g.addColorStop(1, 'rgba(0,0,0,0)');
              ctx.fillStyle = g; ctx.fillRect(txPx, tyPx, 14, TILE_PX);
            }
          }
          if (y > 0) {
            const ub = world.biome[tileIdx(x, y - 1)];
            if (ub !== b && biomeEdgeCol[ub]) {
              const g = ctx.createLinearGradient(0, tyPx, 0, tyPx + 14);
              g.addColorStop(0, biomeEdgeCol[ub]); g.addColorStop(1, 'rgba(0,0,0,0)');
              ctx.fillStyle = g; ctx.fillRect(txPx, tyPx, TILE_PX, 14);
            }
          }
        }

        // Animated water glint & organic sandy shoreline lip
        if (b === BIOME.WATER) {
          const wave = Math.sin(this.time * 2.1 + x * 0.7 + y * 0.5);
          if (wave > 0.58) {
            ctx.fillStyle = 'rgba(170,225,245,0.16)';
            ctx.fillRect(txPx + 8, tyPx + 18 + wave * 4, 20, 2);
          }
          const landU = y > 0 && world.biome[tileIdx(x, y - 1)] !== BIOME.WATER;
          const landD = y < WORLD_SIZE - 1 && world.biome[tileIdx(x, y + 1)] !== BIOME.WATER;
          const landL = x > 0 && world.biome[tileIdx(x - 1, y)] !== BIOME.WATER;
          const landR = x < WORLD_SIZE - 1 && world.biome[tileIdx(x + 1, y)] !== BIOME.WATER;
          ctx.fillStyle = '#7b6b50';
          if (landU) ctx.fillRect(txPx, tyPx, TILE_PX, 5);
          if (landD) ctx.fillRect(txPx, tyPx + TILE_PX - 5, TILE_PX, 5);
          if (landL) ctx.fillRect(txPx, tyPx, 5, TILE_PX);
          if (landR) ctx.fillRect(txPx + TILE_PX - 5, tyPx, 5, TILE_PX);
          ctx.fillStyle = 'rgba(175,215,228,0.28)';
          if (landU) ctx.fillRect(txPx + 2, tyPx + 5, TILE_PX - 4, 3);
          if (landD) ctx.fillRect(txPx + 2, tyPx + TILE_PX - 8, TILE_PX - 4, 3);
          if (landL) ctx.fillRect(txPx + 5, tyPx + 2, 3, TILE_PX - 4);
          if (landR) ctx.fillRect(txPx + TILE_PX - 8, tyPx + 2, 3, TILE_PX - 4);
        }

        // 2. MINERAL DEPOSITS (never render over water)
        const ot = world.oreType[idx];
        if (b !== BIOME.WATER && ot !== ORE_NONE && world.oreAmount[idx] > 0) {
          const ratio = Math.min(1, world.oreAmount[idx] / Math.max(1, world.oreBaseAmount[idx]));
          const stage = ot === ORE_OIL ? 0 : Math.min(3, Math.floor(ratio * 3.99));
          const sprite = this.atlas.ores[ot][stage][v & 3];
          ctx.drawImage(sprite, txPx, tyPx);
          if (ot === ORE_OIL) {
            const bub = Math.sin(this.time * 2.8 + x + y) * 0.5 + 0.5;
            ctx.strokeStyle = `rgba(140,120,175,${0.25 + bub * 0.35})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(txPx + 24, tyPx + 24, 4 + bub * 5, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
    }

    // Subtle tile grid when holding a buildable or toggled
    if (this.showGrid || uiState.selectedItem) {
      ctx.strokeStyle = 'rgba(255,240,210,0.065)';
      ctx.lineWidth = 1 / this.zoom;
      ctx.beginPath();
      for (let x = minX; x <= maxX + 1; x++) {
        ctx.moveTo(x * TILE_PX, minY * TILE_PX);
        ctx.lineTo(x * TILE_PX, (maxY + 1) * TILE_PX);
      }
      for (let y = minY; y <= maxY + 1; y++) {
        ctx.moveTo(minX * TILE_PX, y * TILE_PX);
        ctx.lineTo((maxX + 1) * TILE_PX, y * TILE_PX);
      }
      ctx.stroke();
    }

    // 3. ALIEN HIVE CREEP STAINS
    for (const h of world.hives) {
      if (h.x < minX - 4 || h.x > maxX + 4 || h.y < minY - 4 || h.y > maxY + 4) continue;
      const gx = (h.x + 0.5) * TILE_PX;
      const gy = (h.y + 0.5) * TILE_PX;
      const g = ctx.createRadialGradient(gx, gy, 8, gx, gy, 88);
      g.addColorStop(0, 'rgba(65,24,48,0.68)');
      g.addColorStop(0.6, 'rgba(48,20,38,0.34)');
      g.addColorStop(1, 'rgba(48,20,38,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(gx, gy, 88, 0, Math.PI * 2); ctx.fill();
    }

    // Gather visible entities partitioned by layer
    const belts = [];
    const pipes = [];
    const buildings = [];
    const inserters = [];
    for (const e of session.entities) {
      const { w, h } = entitySize(e.t, e.d);
      if (e.x + w < minX - 2 || e.x > maxX + 2 || e.y + h < minY - 2 || e.y > maxY + 2) continue;
      const kd = ENTITIES[e.t].kind;
      if (kd === 'belt' || kd === 'ug_belt' || kd === 'splitter') belts.push(e);
      else if (kd === 'pipe' || kd === 'ug_pipe') pipes.push(e);
      else if (kd === 'inserter') inserters.push(e);
      else buildings.push(e);
    }

    // 4. CONVEYOR BELTS + DUAL-LANE ITEMS
    for (const b of belts) this.drawBelt(ctx, session, b);
    for (const b of belts) this.drawBeltItems(ctx, session, b);

    // 5. PIPES
    for (const p of pipes) this.drawPipe(ctx, session, p);

    // 6. BUILDINGS (sorted by Y for clean 2.5D oblique depth!)
    buildings.sort((a, b) => a.y - b.y);
    for (const e of buildings) this.drawBuilding(ctx, session, e, uiState.inspectedId === e.id);

    // 7. INSERTERS (drawn over belts/machine edges so robotic arms visibly reach in!)
    for (const ins of inserters) this.drawInserter(ctx, ins, uiState.inspectedId === ins.id);

    // 8. TREES, BOULDERS & ALIEN HIVES
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const idx = tileIdx(x, y);
        const pt = world.propType[idx];
        if (pt === PROP_TREE) {
          const sway = Math.sin(this.time * 1.4 + x * 0.8 + y * 0.6) * 1.5;
          ctx.drawImage(this.atlas.trees[world.variant[idx] & 3], x * TILE_PX - 12 + sway, y * TILE_PX - 18);
        } else if (pt === PROP_ROCK) {
          ctx.drawImage(this.atlas.rocks[world.variant[idx] & 1], x * TILE_PX - 2, y * TILE_PX - 4);
        }
      }
    }
    for (const h of world.hives) {
      if (h.x < minX - 3 || h.x > maxX + 3 || h.y < minY - 3 || h.y > maxY + 3) continue;
      this.drawHive(ctx, h);
    }

    // 9. ALIEN ENEMIES & ENGINEER
    for (const foe of session.enemies) {
      if (foe.x < minX - 2 || foe.x > maxX + 2 || foe.y < minY - 2 || foe.y > maxY + 2) continue;
      this.drawEnemy(ctx, foe);
    }
    this.drawEngineer(ctx, session);

    // 10. PROJECTILES, SMOKE & PARTICLES
    this.stepAndDrawSmoke(ctx, session, buildings, dt);
    this.drawProjectilesAndParticles(ctx, session);

    // 11. OVERHEAD COPPER CATENARY POWER WIRES
    this.drawPowerWires(ctx, session, minX, maxX, minY, maxY);

    // 12. ALT-MODE RECIPE/STATUS OVERLAYS
    if (this.altMode) {
      this.drawAltOverlays(ctx, buildings, inserters);
    }

    // 13. PLACEMENT GHOST / INSPECTOR HOVER / MINING PROGRESS
    this.drawPlacementAndHover(ctx, session, uiState);

    // 14. POLLUTION CLOUD IN-WORLD TINT (when toggled)
    if (this.showPollution) {
      for (let cy = 0; cy < POLLUTION_W; cy++) {
        for (let cx = 0; cx < POLLUTION_W; cx++) {
          const val = world.pollution[cy * POLLUTION_W + cx];
          if (val < 1) continue;
          const alpha = Math.min(0.42, val / 160);
          ctx.fillStyle = `rgba(215,45,35,${alpha})`;
          ctx.fillRect(cx * POLLUTION_CHUNK * TILE_PX, cy * POLLUTION_CHUNK * TILE_PX, POLLUTION_CHUNK * TILE_PX, POLLUTION_CHUNK * TILE_PX);
        }
      }
    }

    // 15. FLOATING FEEDBACK TEXTS
    ctx.font = 'bold 13px "Chakra Petch", system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (const ft of session.floatingTexts) {
      ctx.globalAlpha = Math.min(1, ft.life * 1.6);
      ctx.fillStyle = '#0d0b09';
      ctx.fillText(ft.text, ft.x * TILE_PX + 1, ft.y * TILE_PX + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x * TILE_PX, ft.y * TILE_PX);
    }
    ctx.globalAlpha = 1;

    // 16. DAY/DUSK/NIGHT ATMOSPHERE + WARM INCANDESCENT LAMPS, FURNACES & HEADLAMP
    this.drawLighting(ctx, session, buildings, minX, maxX, minY, maxY);

    ctx.restore(); // exit world transform

    // 17. HURT VIGNETTE FLASH
    if (session.player.hurtFlash > 0) {
      ctx.fillStyle = `rgba(215,35,30,${session.player.hurtFlash * 0.55})`;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    ctx.restore();
  }

  // ============================================================
  // BELT, CORNER, UNDERGROUND & SPLITTER RENDERING
  // ============================================================

  drawBelt(ctx, session, b) {
    const def = ENTITIES[b.t];
    const px = b.x * TILE_PX;
    const py = b.y * TILE_PX;
    const tierCol = def.tier === 3 ? '#3b94d4' : def.tier === 2 ? '#d4493b' : '#e3b23c';

    if (def.kind === 'splitter') {
      const { w, h } = entitySize(b.t, b.d);
      const pw = w * TILE_PX;
      const ph = h * TILE_PX;
      // Drop shadow
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.fillRect(px + 4, py + 5, pw, ph);
      // Base tracks
      ctx.fillStyle = '#303336';
      ctx.fillRect(px + 2, py + 2, pw - 4, ph - 4);
      // Splitter metallic bridge housing across both lanes
      ctx.fillStyle = '#5c6169';
      if (b.d === 0 || b.d === 2) {
        ctx.fillRect(px + 2, py + 11, pw - 4, ph - 22);
        ctx.strokeStyle = '#1f2124'; ctx.lineWidth = 2; ctx.strokeRect(px + 2, py + 11, pw - 4, ph - 22);
        ctx.fillStyle = tierCol;
        ctx.fillRect(px + 6, py + 16, pw - 12, 6);
        ctx.fillStyle = '#25272a';
        ctx.fillRect(px + pw / 2 - 4, py + 13, 8, 22);
      } else {
        ctx.fillRect(px + 11, py + 2, pw - 22, ph - 4);
        ctx.strokeStyle = '#1f2124'; ctx.lineWidth = 2; ctx.strokeRect(px + 11, py + 2, pw - 22, ph - 4);
        ctx.fillStyle = tierCol;
        ctx.fillRect(px + 16, py + 6, 6, ph - 12);
        ctx.fillStyle = '#25272a';
        ctx.fillRect(px + 13, py + ph / 2 - 4, 22, 8);
      }
      // Direction arrows
      ctx.save();
      ctx.translate(px + pw / 2, py + ph / 2);
      ctx.rotate(b.d * Math.PI / 2);
      ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-6, 3); ctx.lineTo(0, -4); ctx.lineTo(6, 3); ctx.stroke();
      ctx.restore();
      return;
    }

    // Detect automatic curved corner belt!
    let curveSide = 0; // -1 = feeding from left (turn right), +1 = feeding from right (turn left)
    if (def.kind === 'belt') {
      const back = entityAt(session, b.x - DIR_DX[b.d], b.y - DIR_DY[b.d]);
      const hasBack = back && (ENTITIES[back.t].kind === 'belt' || ENTITIES[back.t].kind === 'ug_belt' || ENTITIES[back.t].kind === 'splitter') && back.d === b.d;
      if (!hasBack) {
        const leftDir = (b.d + 3) & 3;
        const rightDir = (b.d + 1) & 3;
        const fromLeft = entityAt(session, b.x + DIR_DX[leftDir], b.y + DIR_DY[leftDir]);
        const fromRight = entityAt(session, b.x + DIR_DX[rightDir], b.y + DIR_DY[rightDir]);
        const leftFeeds = fromLeft && (ENTITIES[fromLeft.t].kind === 'belt' || ENTITIES[fromLeft.t].kind === 'ug_belt') && fromLeft.d === rightDir;
        const rightFeeds = fromRight && (ENTITIES[fromRight.t].kind === 'belt' || ENTITIES[fromRight.t].kind === 'ug_belt') && fromRight.d === leftDir;
        if (leftFeeds && !rightFeeds) curveSide = -1;
        else if (rightFeeds && !leftFeeds) curveSide = 1;
      }
    }

    ctx.save();
    ctx.translate(px + TILE_PX / 2, py + TILE_PX / 2);
    ctx.rotate(b.d * (Math.PI / 2));

    if (curveSide !== 0) {
      // Smooth 90-degree curved conveyor belt track!
      const pivotX = curveSide * 24;
      const pivotY = -24;
      const sA = curveSide === -1 ? 0 : Math.PI / 2;
      const eA = curveSide === -1 ? Math.PI / 2 : Math.PI;
      ctx.lineCap = 'butt';
      ctx.strokeStyle = '#25272a'; ctx.lineWidth = 40;
      ctx.beginPath(); ctx.arc(pivotX, pivotY, 24, sA, eA); ctx.stroke();
      ctx.strokeStyle = '#6c727c'; ctx.lineWidth = 37;
      ctx.beginPath(); ctx.arc(pivotX, pivotY, 24, sA, eA); ctx.stroke();
      ctx.strokeStyle = '#44484f'; ctx.lineWidth = 31;
      ctx.beginPath(); ctx.arc(pivotX, pivotY, 24, sA, eA); ctx.stroke();
      // Animated curved chevron arrow
      const phase = (b.animPhase * 2) % 1;
      const ang = curveSide === -1 ? (Math.PI / 2) * (1 - phase) : Math.PI - (Math.PI / 2) * (1 - phase);
      const ax = pivotX + Math.cos(ang) * 24;
      const ay = pivotY + Math.sin(ang) * 24;
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(ang + (curveSide === -1 ? 0 : Math.PI));
      ctx.strokeStyle = tierCol; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(-7, 4); ctx.lineTo(0, -3); ctx.lineTo(7, 4); ctx.stroke();
      ctx.restore();
      ctx.restore();
      return;
    }

    // Metallic conveyor side rails with bolted rivets
    ctx.fillStyle = '#232528';
    ctx.fillRect(-21, -24, 42, 48);
    ctx.fillStyle = '#42464d';
    ctx.fillRect(-16, -24, 32, 48);
    // Steel side rails + bevel highlight
    ctx.fillStyle = '#737984';
    ctx.fillRect(-20, -24, 3.5, 48);
    ctx.fillRect(16.5, -24, 3.5, 48);
    ctx.fillStyle = '#9aa2ad';
    ctx.fillRect(-19.5, -24, 1.2, 48);
    ctx.fillRect(17, -24, 1.2, 48);

    // Animated scrolling rubberized tread slats & painted directional chevrons
    const scroll = (b.animPhase * TILE_PX) % 12;
    ctx.strokeStyle = '#272a2e';
    ctx.lineWidth = 2;
    for (let y = 24 - scroll; y >= -24; y -= 12) {
      ctx.beginPath(); ctx.moveTo(-15.5, y); ctx.lineTo(15.5, y); ctx.stroke();
    }
    const chevScroll = (b.animPhase * TILE_PX) % 16;
    ctx.strokeStyle = tierCol;
    ctx.lineWidth = 2.5;
    for (let y = 24 - chevScroll; y >= -24; y -= 16) {
      ctx.beginPath();
      ctx.moveTo(-9, y + 4); ctx.lineTo(0, y - 3); ctx.lineTo(9, y + 4);
      ctx.stroke();
    }

    // Underground tunnel corrugated hood
    if (def.kind === 'ug_belt') {
      const isIn = b.r !== 'out';
      ctx.fillStyle = '#5c6169';
      ctx.fillRect(-21, isIn ? -24 : 0, 42, 24);
      ctx.strokeStyle = '#1c1d1f'; ctx.lineWidth = 2;
      ctx.strokeRect(-21, isIn ? -24 : 0, 42, 24);
      // Hazard stripe lip
      ctx.fillStyle = tierCol;
      ctx.fillRect(-19, isIn ? -5 : 0, 38, 5);
      // Tunnel aperture dark mouth
      ctx.fillStyle = '#141517';
      ctx.fillRect(-14, isIn ? -19 : 7, 28, 12);
    }

    ctx.restore();
  }

  drawBeltItems(ctx, session, b) {
    const cx = (b.x + 0.5) * TILE_PX;
    const cy = (b.y + 0.5) * TILE_PX;
    const fx = DIR_DX[b.d];
    const fy = DIR_DY[b.d];
    // Right perpendicular vector to belt travel direction
    const rx = -fy;
    const ry = fx;

    for (let lane = 0; lane < 2; lane++) {
      const side = lane === 0 ? -9.5 : 9.5;
      for (const bi of b.lanes[lane]) {
        const along = (bi.pos - 0.5) * TILE_PX;
        const ix = cx + fx * along + rx * side;
        const iy = cy + fy * along + ry * side;
        const icon = this.atlas.icons[bi.item];
        if (icon) {
          ctx.drawImage(icon, ix - 9.5, iy - 9.5, 19, 19);
        }
      }
    }
  }

  // ============================================================
  // FLUID PIPES WITH GLASS SIGHT WINDOW
  // ============================================================

  drawPipe(ctx, session, p) {
    const px = p.x * TILE_PX;
    const py = p.y * TILE_PX;
    const cx = px + 24;
    const cy = py + 24;

    const connects = (nx, ny) => {
      const nb = entityAt(session, nx, ny);
      return !!(nb && ENTITIES[nb.t]?.fluidCap > 0);
    };

    const up = connects(p.x, p.y - 1);
    const dn = connects(p.x, p.y + 1);
    const lt = connects(p.x - 1, p.y);
    const rt = connects(p.x + 1, p.y);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.fillRect(cx - 8, cy - 6, 18, 18);

    const drawArm = (x0, y0, w, h) => {
      ctx.fillStyle = '#5c6670';
      ctx.fillRect(x0, y0, w, h);
      ctx.fillStyle = '#8d9ba8';
      ctx.fillRect(x0 + 2, y0 + 2, Math.max(2, w - 4), Math.max(2, h - 8));
      ctx.strokeStyle = '#24292e';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x0, y0, w, h);
    };

    if (up) drawArm(cx - 8, py, 16, 24);
    if (dn) drawArm(cx - 8, cy, 16, 24);
    if (lt) drawArm(px, cy - 8, 24, 16);
    if (rt) drawArm(cx, cy - 8, 24, 16);

    // Center manifold hub
    ctx.fillStyle = '#6c7782';
    ctx.fillRect(cx - 10, cy - 10, 20, 20);
    ctx.strokeStyle = '#22262b'; ctx.lineWidth = 1.6;
    ctx.strokeRect(cx - 10, cy - 10, 20, 20);

    // Underground pipe flange hood
    if (p.t === 'ug_pipe') {
      ctx.fillStyle = '#3a4047';
      ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e3a832'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 7.5, 0, Math.PI * 2); ctx.stroke();
    }

    // Glass fluid sight window showing actual flowing fluid color!
    if (p.fluid && p.fluidAmt > 0.5 && FLUIDS[p.fluid]) {
      ctx.fillStyle = FLUIDS[p.fluid].color;
      ctx.fillRect(cx - 5, cy - 5, 10, 10);
      ctx.fillStyle = FLUIDS[p.fluid].glow;
      ctx.fillRect(cx - 3.5, cy - 3.5, 4, 3);
    } else {
      ctx.fillStyle = '#292e33';
      ctx.fillRect(cx - 4, cy - 4, 8, 8);
    }
  }

  // ============================================================
  // 2.5D OBLIQUE INDUSTRIAL BUILDINGS WITH LIVE MECHANICS
  // ============================================================

  drawBuilding(ctx, session, e, selected) {
    const def = ENTITIES[e.t];
    const { w, h } = entitySize(e.t, e.d);
    const px = e.x * TILE_PX;
    const py = e.y * TILE_PX;
    const pw = w * TILE_PX;
    const ph = h * TILE_PX;
    const cx = px + pw / 2;
    const cy = py + ph / 2;
    const kd = def.kind;

    // Grounded SE oblique drop shadow (sculpted shape for organic/round entities)
    if (e.t === 'wreck_pod') {
      ctx.fillStyle = 'rgba(0,0,0,0.44)';
      ctx.beginPath(); ctx.ellipse(cx + 8, cy + 10, pw * 0.48, ph * 0.42, -0.14, 0, Math.PI * 2); ctx.fill();
    } else if (kd === 'tank') {
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath(); ctx.arc(cx + 7, cy + 8, pw * 0.45, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.fillRect(px + 6, py + 8, pw - 2, ph - 2);
    }

    // Helper: draw 2.5D beveled steel chassis with visible dark front skirt & corner bolts!
    const drawChassis = (topCol, sideCol, hiCol, inset = 4, skirt = 8) => {
      const bx = px + inset, by = py + inset, bw = pw - inset * 2, bh = ph - inset * 2;
      // 2.5D dark front-face vertical wall skirt
      ctx.fillStyle = sideCol;
      ctx.fillRect(bx, by + bh - skirt, bw, skirt);
      // Top deck metallic gradient
      const g = ctx.createLinearGradient(bx, by, bx, by + bh - skirt);
      g.addColorStop(0, hiCol);
      g.addColorStop(0.28, topCol);
      g.addColorStop(1, sideCol);
      ctx.fillStyle = g;
      ctx.fillRect(bx, by, bw, bh - skirt);
      // Top-left bevel highlight & dark industrial frame
      ctx.fillStyle = 'rgba(255,248,230,0.16)';
      ctx.fillRect(bx + 1, by + 1, bw - 2, 2.5);
      ctx.strokeStyle = '#181715'; ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);
      // Corner steel rivets
      ctx.fillStyle = '#242220';
      for (const [rx, ry] of [[bx + 5, by + 5], [bx + bw - 8, by + 5], [bx + 5, by + bh - skirt - 7], [bx + bw - 8, by + bh - skirt - 7]]) {
        ctx.fillRect(rx, ry, 3, 3);
      }
    };

    // Selection highlight ring
    if (selected) {
      ctx.strokeStyle = '#f2b844';
      ctx.lineWidth = 3;
      ctx.strokeRect(px - 2, py - 2, pw + 4, ph + 4);
    }

    if (kd === 'chest') {
      if (e.t === 'wreck_pod') {
        // Scorched impact crater & debris ring
        const cr = ctx.createRadialGradient(cx, cy, 12, cx, cy, pw * 0.56);
        cr.addColorStop(0, 'rgba(25,20,16,0.75)');
        cr.addColorStop(0.65, 'rgba(42,33,24,0.38)');
        cr.addColorStop(1, 'rgba(42,33,24,0)');
        ctx.fillStyle = cr;
        ctx.beginPath(); ctx.ellipse(cx, cy + 4, pw * 0.56, ph * 0.52, -0.1, 0, Math.PI * 2); ctx.fill();
        // Broken ribbed capsule hull
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.18);
        const hg = ctx.createLinearGradient(0, -34, 0, 34);
        hg.addColorStop(0, '#78726a'); hg.addColorStop(0.45, '#4c4843'); hg.addColorStop(1, '#262320');
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.ellipse(0, 0, 56, 30, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#171513'; ctx.lineWidth = 2.5; ctx.stroke();
        // Burnt orange mission hull stripe & ribbed hull plates
        ctx.fillStyle = '#c45e25'; ctx.fillRect(-34, -14, 58, 12);
        ctx.fillStyle = '#e3a232'; ctx.fillRect(-26, -1, 44, 6);
        // Shattered cockpit viewport
        ctx.fillStyle = '#1c2b36'; ctx.fillRect(10, -13, 24, 15);
        ctx.strokeStyle = '#7cb3cf'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(14, -10); ctx.lineTo(22, -2); ctx.moveTo(26, -11); ctx.lineTo(19, 0); ctx.stroke();
        // Scorched rear thruster bell
        ctx.fillStyle = '#2d2b29'; ctx.fillRect(-62, -13, 14, 26);
        ctx.strokeStyle = '#171513'; ctx.strokeRect(-62, -13, 14, 26);
        ctx.restore();
      } else {
        const col = e.t === 'chest_wood' ? '#8f6338' : e.t === 'chest_iron' ? '#85929e' : '#526170';
        const hi = e.t === 'chest_wood' ? '#b37f4a' : e.t === 'chest_iron' ? '#adb9c4' : '#748696';
        const lo = e.t === 'chest_wood' ? '#593b1d' : e.t === 'chest_iron' ? '#4d565e' : '#313a42';
        drawChassis(col, lo, hi, 5, 7);
        ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(px + 6, py + 17, pw - 12, 3);
        ctx.fillStyle = '#e3b23c'; ctx.fillRect(cx - 4, py + 15, 8, 6);
      }
    } else if (kd === 'drill') {
      const isElec = e.t === 'drill_elec';
      drawChassis(isElec ? '#434b54' : '#4a453e', '#26292d', '#626b75', 4, 8);
      // Heavy overhead steel gantry trusses
      ctx.fillStyle = isElec ? '#4277a8' : '#73685c';
      ctx.fillRect(px + 7, py + 7, pw - 14, 18);
      ctx.fillRect(px + 7, py + ph - 26, pw - 14, 14);
      ctx.strokeStyle = '#1b1d20'; ctx.lineWidth = 1.6;
      ctx.strokeRect(px + 7, py + 7, pw - 14, 18);
      ctx.strokeRect(px + 7, py + ph - 26, pw - 14, 14);
      // Diagonal hazard stripe caution bars on flanks
      for (const sx of [px + 8, px + pw - 16]) {
        ctx.fillStyle = '#e3aa34'; ctx.fillRect(sx, py + 25, 8, ph - 51);
        ctx.fillStyle = '#24221e';
        for (let hy = py + 28; hy < py + ph - 28; hy += 10) ctx.fillRect(sx, hy, 8, 4);
      }
      // Reciprocating chrome dual pistons + spinning drill auger
      const bob = e.active ? Math.sin(e.animPhase * 4) * 5 : 0;
      ctx.fillStyle = '#1e2024';
      ctx.beginPath(); ctx.arc(cx, cy - 2, isElec ? 26 : 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5c6670'; ctx.lineWidth = 2; ctx.stroke();
      ctx.save();
      ctx.translate(cx, cy - 2 + bob * 0.5);
      ctx.rotate(e.animPhase * 2.6);
      ctx.fillStyle = '#b4c2cf';
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.fillRect(-3.5, isElec ? -20 : -12, 7, isElec ? 20 : 12);
      }
      ctx.fillStyle = '#d98a2b';
      ctx.beginPath(); ctx.arc(0, 0, isElec ? 8 : 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // Overhead steel bridge beam across the drill
      if (isElec) {
        ctx.fillStyle = '#7d8a96'; ctx.fillRect(px + 18, cy - 7 + bob * 0.4, pw - 36, 10);
        ctx.strokeStyle = '#1f2326'; ctx.strokeRect(px + 18, cy - 7 + bob * 0.4, pw - 36, 10);
      }
      // Output chute spout showing exact drop side
      const chx = cx + DIR_DX[e.d] * (pw / 2 - 4);
      const chy = cy + DIR_DY[e.d] * (ph / 2 - 4);
      ctx.fillStyle = '#383b40'; ctx.fillRect(chx - 10, chy - 8, 20, 16);
      ctx.fillStyle = '#e3b23c';
      ctx.beginPath(); ctx.arc(chx, chy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1c1a18'; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (kd === 'furnace') {
      const isElec = e.t === 'furnace_elec';
      const isSteel = e.t === 'furnace_steel';
      drawChassis(
        isElec ? '#476f94' : isSteel ? '#626d78' : '#948875',
        isElec ? '#2a4359' : isSteel ? '#3a4147' : '#5e5548',
        isElec ? '#6b97bf' : isSteel ? '#86929e' : '#b5a995',
        5, 10
      );
      // Masonry brick seams (Stone) or steel ribs/fins (Steel/Electric)
      if (!isElec && !isSteel) {
        ctx.strokeStyle = 'rgba(42,36,28,0.45)'; ctx.lineWidth = 1.2;
        for (let row = 16; row < ph - 22; row += 12) {
          ctx.beginPath(); ctx.moveTo(px + 7, py + row); ctx.lineTo(px + pw - 7, py + row); ctx.stroke();
        }
      } else if (isElec) {
        ctx.fillStyle = '#252f38';
        for (let f = 0; f < 5; f++) ctx.fillRect(px + 14 + f * 24, py + 11, 11, 16);
        ctx.fillStyle = '#e3a832'; ctx.fillRect(px + 12, py + 32, pw - 24, 4);
      } else {
        ctx.fillStyle = '#474f57'; ctx.fillRect(px + 10, py + 12, pw - 20, 14);
      }
      // Cylindrical smokestack with iron lip
      ctx.fillStyle = '#3d4045';
      ctx.beginPath(); ctx.arc(cx, py + 25, isElec ? 18 : 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#181a1c'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#141517';
      ctx.beginPath(); ctx.arc(cx, py + 25, isElec ? 11 : 8, 0, Math.PI * 2); ctx.fill();
      // Glowing arched hearth firebox with vertical iron grate bars!
      const hy = py + ph - 14;
      const hr = isElec ? 23 : 16;
      ctx.fillStyle = '#1a1410';
      ctx.beginPath(); ctx.arc(cx, hy, hr, Math.PI, 0); ctx.fill();
      if (e.active) {
        const flick = 0.8 + Math.sin(this.time * 18 + e.id) * 0.2;
        ctx.fillStyle = `rgba(255,112,26,${flick})`;
        ctx.beginPath(); ctx.arc(cx, hy, hr - 2, Math.PI, 0); ctx.fill();
        ctx.fillStyle = `rgba(255,230,115,${flick})`;
        ctx.beginPath(); ctx.arc(cx, hy, hr * 0.55, Math.PI, 0); ctx.fill();
      }
      // Grate bars
      ctx.strokeStyle = '#26221e'; ctx.lineWidth = 2;
      for (let gx = cx - hr + 5; gx <= cx + hr - 5; gx += 6) {
        ctx.beginPath(); ctx.moveTo(gx, hy - hr + 3); ctx.lineTo(gx, hy); ctx.stroke();
      }
    } else if (kd === 'assembler') {
      const top = e.t === 'asm_3' ? '#c9932c' : e.t === 'asm_2' ? '#3d74ab' : '#767f87';
      const hi = e.t === 'asm_3' ? '#ebb952' : e.t === 'asm_2' ? '#6da3d9' : '#9ea8b3';
      const lo = e.t === 'asm_3' ? '#7d5614' : e.t === 'asm_2' ? '#234569' : '#43494f';
      drawChassis(top, lo, hi, 4, 10);
      // Industrial ventilation louvers & steel cross-plates
      ctx.fillStyle = '#2b2e33';
      ctx.fillRect(px + 12, py + 12, 24, 12);
      ctx.fillRect(px + pw - 36, py + 12, 24, 12);
      ctx.fillRect(px + 12, py + ph - 30, 24, 12);
      ctx.fillRect(px + pw - 36, py + ph - 30, 24, 12);
      // Recessed central machinery pit with THREE meshing animated gears!
      ctx.fillStyle = '#1e2124';
      ctx.beginPath(); ctx.arc(cx, cy - 2, 39, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#474d54'; ctx.lineWidth = 3; ctx.stroke();
      this.drawRotatingGear(ctx, cx - 14, cy - 10, 18, 6, 8, '#cfab57', e.animPhase);
      this.drawRotatingGear(ctx, cx + 15, cy + 7, 15, 5, 7, '#aebbc7', -e.animPhase * 1.2);
      this.drawRotatingGear(ctx, cx - 11, cy + 17, 10, 3.5, 6, '#d97f42', e.animPhase * 1.6);
    } else if (kd === 'offshore') {
      drawChassis('#3471a6', '#1e4363', '#5ca0db', 4, 6);
      ctx.fillStyle = '#1c2b38'; ctx.beginPath(); ctx.arc(cx, cy - 2, 13, 0, Math.PI * 2); ctx.fill();
      this.drawRotatingGear(ctx, cx, cy - 2, 10, 3, 6, '#8cd2ff', e.animPhase);
    } else if (kd === 'boiler') {
      drawChassis('#695b50', '#3d352e', '#8c7a6c', 4, 9);
      // Horizontal riveted pressurized steam drum
      const bg = ctx.createLinearGradient(0, py + 10, 0, py + 44);
      bg.addColorStop(0, '#9e8d7c'); bg.addColorStop(0.5, '#6e5f52'); bg.addColorStop(1, '#3b332c');
      ctx.fillStyle = bg; ctx.fillRect(px + 10, py + 12, pw - 20, 32);
      ctx.strokeStyle = '#1c1815'; ctx.lineWidth = 1.8; ctx.strokeRect(px + 10, py + 12, pw - 20, 32);
      // Brass pressure dial
      ctx.fillStyle = '#e8dfc8'; ctx.beginPath(); ctx.arc(cx, py + 28, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b8862d'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = '#d43d32'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx, py + 28); ctx.lineTo(cx + (e.active ? 5 : -4), py + 24); ctx.stroke();
      // Coal firebox window
      ctx.fillStyle = e.active ? '#ff7c24' : '#241b16';
      ctx.fillRect(px + 22, py + ph - 28, pw - 44, 14);
      if (e.active) { ctx.fillStyle = '#ffe066'; ctx.fillRect(px + 28, py + ph - 25, pw - 56, 7); }
      // Water & Steam fluid gauges
      ctx.fillStyle = '#191d20'; ctx.fillRect(px + 9, py + 48, 10, 26); ctx.fillRect(px + pw - 19, py + 48, 10, 26);
      if (e.fluidAmt > 1) { ctx.fillStyle = '#3ea0e0'; ctx.fillRect(px + 10, py + 50, 8, 22); }
      if (e.fluidAmt2 > 1) { ctx.fillStyle = '#e6f2f7'; ctx.fillRect(px + pw - 18, py + 50, 8, 22); }
    } else if (kd === 'generator') {
      // Iconic detailed Factorio Steam Turbine with copper coils & pumping pistons!
      drawChassis('#556573', '#2d363e', '#798e9e', 4, 9);
      const horiz = w > h;
      const pOff = Math.sin(e.animPhase * 3.4) * 9;
      if (horiz) {
        // Copper dynamo windings left side
        ctx.fillStyle = '#b85f2c'; ctx.fillRect(px + 14, py + 14, 38, ph - 34);
        ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.5;
        for (let wy = py + 18; wy < py + ph - 22; wy += 7) { ctx.beginPath(); ctx.moveTo(px + 14, wy); ctx.lineTo(px + 52, wy); ctx.stroke(); }
        ctx.strokeRect(px + 14, py + 14, 38, ph - 34);
        // Twin dark turbine pressure chambers + chrome reciprocating pistons!
        ctx.fillStyle = '#2b3238'; ctx.fillRect(px + 58, py + 14, pw - 72, ph - 34);
        ctx.fillStyle = '#c4d2de';
        ctx.fillRect(px + 66 + pOff, py + 21, 52, 11);
        ctx.fillRect(px + 66 - pOff, py + ph - 38, 52, 11);
        ctx.fillStyle = '#e3a832';
        ctx.fillRect(px + 84 + pOff, py + 19, 10, 15);
        ctx.fillRect(px + 84 - pOff, py + ph - 40, 10, 15);
      } else {
        ctx.fillStyle = '#b85f2c'; ctx.fillRect(px + 14, py + 14, pw - 28, 38);
        ctx.fillStyle = '#2b3238'; ctx.fillRect(px + 14, py + 58, pw - 28, ph - 74);
        ctx.fillStyle = '#c4d2de';
        ctx.fillRect(px + 21, py + 66 + pOff, 11, 50);
        ctx.fillRect(px + pw - 32, py + 66 - pOff, 11, 50);
      }
    } else if (kd === 'tank') {
      ctx.fillStyle = '#5e6b75';
      ctx.beginPath(); ctx.arc(cx, cy, pw * 0.44, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#202429'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#8596a3';
      ctx.beginPath(); ctx.arc(cx - 5, cy - 6, pw * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b2024'; ctx.fillRect(cx - 10, cy - 28, 20, 56);
      if (e.fluid && e.fluidAmt > 1 && FLUIDS[e.fluid]) {
        const pct = Math.min(1, e.fluidAmt / def.fluidCap);
        ctx.fillStyle = FLUIDS[e.fluid].color;
        ctx.fillRect(cx - 8, cy + 26 - pct * 52, 16, pct * 52);
      }
    } else if (kd === 'pole') {
      const col = e.t === 'pole_wood' ? '#855830' : e.t === 'pole_steel' ? '#8291a1' : '#4a6b8a';
      ctx.fillStyle = '#33363b'; ctx.fillRect(cx - (w > 1 ? 26 : 10), cy - (h > 1 ? 24 : 8), w > 1 ? 52 : 20, h > 1 ? 48 : 18);
      ctx.strokeStyle = '#1c1d1f'; ctx.lineWidth = 1.5; ctx.strokeRect(cx - (w > 1 ? 26 : 10), cy - (h > 1 ? 24 : 8), w > 1 ? 52 : 20, h > 1 ? 48 : 18);
      ctx.fillStyle = col;
      ctx.fillRect(cx - 4, cy - 30, 8, 36);
      ctx.fillRect(cx - 17, cy - 23, 34, 5);
      ctx.fillStyle = '#5ad4eb';
      ctx.fillRect(cx - 16, cy - 26, 4, 4);
      ctx.fillRect(cx + 12, cy - 26, 4, 4);
    } else if (kd === 'solar') {
      drawChassis('#4a545e', '#2a3036', '#6b7785', 4, 7);
      ctx.fillStyle = '#1a3c6b'; ctx.fillRect(px + 9, py + 9, pw - 18, ph - 22);
      ctx.strokeStyle = '#6da1d9'; ctx.lineWidth = 1.4;
      for (let i = 1; i <= 3; i++) {
        const sx = px + 9 + ((pw - 18) * i) / 4;
        const sy = py + 9 + ((ph - 22) * i) / 4;
        ctx.beginPath(); ctx.moveTo(sx, py + 9); ctx.lineTo(sx, py + ph - 13); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px + 9, sy); ctx.lineTo(px + pw - 9, sy); ctx.stroke();
      }
      ctx.fillStyle = `rgba(180,225,255,${0.08 + daylightFactor(session.dayTime) * 0.16})`;
      ctx.fillRect(px + 10, py + 10, pw - 20, 18);
    } else if (kd === 'accumulator') {
      drawChassis('#4c5761', '#282e33', '#707e8c', 6, 8);
      const pct = Math.min(1, e.fuelKj / def.capKj);
      ctx.fillStyle = '#142026'; ctx.fillRect(px + 18, py + 16, pw - 36, ph - 36);
      ctx.fillStyle = '#32d9f2';
      const fillH = (ph - 40) * pct;
      ctx.fillRect(px + 20, py + ph - 22 - fillH, pw - 40, fillH);
      ctx.strokeStyle = '#9eeeff'; ctx.lineWidth = 2;
      ctx.strokeRect(px + 18, py + 16, pw - 36, ph - 36);
    } else if (kd === 'lamp') {
      ctx.fillStyle = '#3c4045'; ctx.fillRect(cx - 8, cy - 3, 16, 14);
      ctx.fillStyle = '#636870'; ctx.fillRect(cx - 3, cy - 20, 6, 22);
      ctx.fillStyle = e.active && e.powerSat > 0.2 ? '#ffea80' : '#736d5a';
      ctx.beginPath(); ctx.arc(cx, cy - 20, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#292620'; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (kd === 'pumpjack') {
      drawChassis('#434d4a', '#262b29', '#61706c', 6, 8);
      const nod = Math.sin(e.animPhase * 2) * 0.26;
      ctx.save();
      ctx.translate(cx, cy - 4);
      ctx.rotate(nod);
      ctx.fillStyle = '#d99a32';
      ctx.fillRect(-44, -7, 88, 14);
      ctx.strokeStyle = '#1f1a12'; ctx.lineWidth = 1.6; ctx.strokeRect(-44, -7, 88, 14);
      ctx.fillStyle = '#24272a';
      ctx.fillRect(32, -16, 16, 32);
      ctx.restore();
      ctx.fillStyle = '#9aa8b3'; ctx.beginPath(); ctx.arc(cx, cy - 4, 8, 0, Math.PI * 2); ctx.fill();
    } else if (kd === 'refinery') {
      drawChassis('#4f4740', '#2b2622', '#70655b', 5, 10);
      for (const ox of [-38, 12]) {
        const tg = ctx.createLinearGradient(cx + ox, 0, cx + ox + 36, 0);
        tg.addColorStop(0, '#a38d7c'); tg.addColorStop(0.5, '#736255'); tg.addColorStop(1, '#473c33');
        ctx.fillStyle = tg; ctx.fillRect(cx + ox, py + 16, 36, ph - 40);
        ctx.strokeStyle = '#24201c'; ctx.lineWidth = 1.6; ctx.strokeRect(cx + ox, py + 16, 36, ph - 40);
      }
      ctx.strokeStyle = '#9aa7b3'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(px + 22, cy); ctx.lineTo(px + pw - 22, cy); ctx.stroke();
      ctx.fillStyle = '#33363b'; ctx.fillRect(px + pw - 34, py + 14, 14, 48);
      if (e.active) {
        const fl = 6 + Math.sin(this.time * 22 + e.id) * 3;
        ctx.fillStyle = '#ff7b24'; ctx.beginPath(); ctx.arc(px + pw - 27, py + 10, fl, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffe56e'; ctx.beginPath(); ctx.arc(px + pw - 27, py + 10, fl * 0.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (kd === 'chem') {
      drawChassis('#475c54', '#26332e', '#68857a', 5, 9);
      const c1 = e.fluid && FLUIDS[e.fluid] ? FLUIDS[e.fluid].color : '#a654a1';
      const c2 = e.fluid3 && FLUIDS[e.fluid3] ? FLUIDS[e.fluid3].color : '#c4d432';
      ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(cx - 24, cy - 3, 21, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(cx + 24, cy - 3, 21, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c5d7e0'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx - 24, cy - 3, 21, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 24, cy - 3, 21, 0, Math.PI * 2); ctx.stroke();
    } else if (kd === 'lab') {
      drawChassis('#444c54', '#24292e', '#636e7a', 5, 9);
      const rad = pw * 0.42;
      const g = ctx.createRadialGradient(cx - 12, cy - 14, 6, cx, cy - 4, rad);
      if (e.active) {
        const pulse = 0.8 + Math.sin(this.time * 10 + e.id) * 0.2;
        g.addColorStop(0, `rgba(185,250,255,${pulse})`);
        g.addColorStop(0.52, '#2d8fc4');
        g.addColorStop(1, '#173752');
      } else {
        g.addColorStop(0, '#628399');
        g.addColorStop(1, '#23313b');
      }
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy - 4, rad, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(210,238,252,0.52)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy - 4, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - rad, cy - 4); ctx.lineTo(cx + rad, cy - 4);
      ctx.moveTo(cx, cy - 4 - rad); ctx.lineTo(cx, cy - 4 + rad);
      ctx.stroke();
      if (e.active) {
        ctx.strokeStyle = '#d4fcff'; ctx.lineWidth = 2.2;
        const a = this.time * 7 + e.id;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * rad * 0.72, cy - 4 + Math.sin(a) * rad * 0.72);
        ctx.lineTo(cx + Math.cos(a + 1.8) * 14, cy - 4 + Math.sin(a + 1.8) * 14);
        ctx.lineTo(cx + Math.cos(a + 3.2) * rad * 0.72, cy - 4 + Math.sin(a + 3.2) * rad * 0.72);
        ctx.stroke();
      }
    } else if (kd === 'radar') {
      drawChassis('#535c4f', '#2d332a', '#758270', 6, 8);
      ctx.save();
      ctx.translate(cx, cy - 4);
      ctx.rotate(e.animPhase);
      ctx.fillStyle = '#9aa894';
      ctx.beginPath(); ctx.arc(0, 0, 34, -0.9, 0.9); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#d4e0cf'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 34, -0.9, 0.9); ctx.stroke();
      ctx.restore();
    } else if (kd === 'wall' || kd === 'gate') {
      if (kd === 'gate') {
        const openPx = e.gateOpen * 16;
        ctx.fillStyle = '#555b61';
        ctx.fillRect(px + 2, py + 6, 14, ph - 12);
        ctx.fillRect(px + pw - 16, py + 6, 14, ph - 12);
        ctx.fillStyle = '#8b949e';
        ctx.fillRect(px + 12, py + 12 - openPx * 0.5, pw - 24, Math.max(4, 24 - openPx));
        ctx.fillStyle = '#e3b23c';
        ctx.fillRect(px + 16, py + 21, pw - 32, 5);
      } else {
        drawChassis('#948b7c', '#575147', '#b8afa0', 3, 9);
        ctx.fillStyle = '#575147';
        ctx.fillRect(px + 8, py + 6, 6, 4); ctx.fillRect(px + pw - 14, py + 6, 6, 4);
        ctx.fillStyle = '#948b7c';
        if (entityAt(session, e.x + 1, e.y)?.t === 'wall') ctx.fillRect(px + pw - 5, py + 8, 8, ph - 18);
        if (entityAt(session, e.x, e.y + 1)?.t === 'wall') ctx.fillRect(px + 8, py + ph - 5, pw - 16, 8);
      }
    } else if (kd === 'turret_gun' || kd === 'turret_laser') {
      const isLaser = kd === 'turret_laser';
      drawChassis('#4a4e54', '#292b2e', '#6d737d', 6, 8);
      ctx.save();
      ctx.translate(cx, cy - 3);
      ctx.rotate(e.angle);
      ctx.fillStyle = isLaser ? '#b83c34' : '#948260';
      ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1f1d1a'; ctx.lineWidth = 2; ctx.stroke();
      // Ammo magazine box or energy core
      ctx.fillStyle = isLaser ? '#42e0ff' : '#4a453b';
      ctx.fillRect(-16, -12, 12, 24);
      if (isLaser) {
        ctx.fillStyle = '#ff4d4d'; ctx.fillRect(10, -5, 26, 10);
        ctx.fillStyle = '#ffd1d1'; ctx.fillRect(16, -2, 18, 4);
      } else {
        ctx.fillStyle = '#2d3036'; ctx.fillRect(10, -8, 30, 5.5); ctx.fillRect(10, 2.5, 30, 5.5);
        ctx.fillStyle = '#c4cfd9'; ctx.fillRect(12, -7, 24, 2); ctx.fillRect(12, 3.5, 24, 2);
      }
      ctx.restore();
    } else if (kd === 'silo') {
      drawChassis('#4d5157', '#26282b', '#70757d', 4, 12);
      ctx.fillStyle = '#e3a632';
      ctx.fillRect(px + 10, py + 10, pw - 20, 12);
      ctx.fillRect(px + 10, py + ph - 26, pw - 20, 12);
      ctx.fillStyle = '#141618'; ctx.fillRect(px + 34, py + 32, pw - 68, ph - 70);
      const pct = Math.min(1, e.rocketParts / ROCKET_PARTS_REQUIRED);
      const launchLift = e.rocketLaunching > 0 ? Math.pow(e.rocketLaunching, 2.3) * 34 : 0;
      if (pct > 0 || e.rocketLaunching > 0) {
        const ry = cy + (1 - pct) * 44 - launchLift;
        if (e.rocketLaunching > 0) {
          const g = ctx.createRadialGradient(cx, ry + 54, 6, cx, ry + 64, 66);
          g.addColorStop(0, '#ffffff');
          g.addColorStop(0.35, '#ffbe3d');
          g.addColorStop(0.7, 'rgba(255,90,25,0.65)');
          g.addColorStop(1, 'rgba(255,60,15,0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(cx, ry + 58, 66, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#e6ecf2';
        ctx.beginPath();
        ctx.moveTo(cx, ry - 58);
        ctx.lineTo(cx + 22, ry - 20);
        ctx.lineTo(cx + 22, ry + 42);
        ctx.lineTo(cx - 22, ry + 42);
        ctx.lineTo(cx - 22, ry - 20);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#24292e'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#d95e26'; ctx.fillRect(cx - 21, ry - 12, 42, 18);
        ctx.fillStyle = '#3d454d';
        ctx.fillRect(cx - 32, ry + 16, 10, 26); ctx.fillRect(cx + 22, ry + 16, 10, 26);
      }
      ctx.fillStyle = '#181a1c'; ctx.fillRect(px + 26, py + ph - 20, pw - 52, 8);
      ctx.fillStyle = pct >= 1 ? '#58d968' : '#e3a832';
      ctx.fillRect(px + 26, py + ph - 20, (pw - 52) * pct, 8);
    }

    // Status indicator LED on active industrial buildings
    if (['drill', 'furnace', 'assembler', 'boiler', 'generator', 'lab', 'pumpjack', 'refinery', 'chem', 'silo'].includes(kd)) {
      const led = e.status === 'working' ? '#58e05a'
        : (e.status === 'no_power' || e.status === 'no_fuel') ? '#f04238'
        : '#ebb034';
      ctx.fillStyle = led;
      ctx.beginPath(); ctx.arc(px + pw - 10, py + 10, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#141517'; ctx.lineWidth = 1; ctx.stroke();
    }

    // Health bar if damaged
    if (e.hp < e.maxHp) {
      ctx.fillStyle = '#1a1512'; ctx.fillRect(px + 4, py - 6, pw - 8, 5);
      ctx.fillStyle = e.hp / e.maxHp > 0.4 ? '#58c94e' : '#e04538';
      ctx.fillRect(px + 4, py - 6, (pw - 8) * (e.hp / e.maxHp), 5);
    }
  }

  drawRotatingGear(ctx, cx, cy, rOuter, rInner, teeth, color, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? rOuter : rOuter * 0.76;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = '#1d1c1a'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#2b2d30';
    ctx.beginPath(); ctx.arc(0, 0, rInner, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ============================================================
  // ARTICULATED ROBOTIC INSERTERS CARRYING LIVE ITEM SPRITES
  // ============================================================

  drawInserter(ctx, ins, selected) {
    const def = ENTITIES[ins.t];
    const cx = (ins.x + 0.5) * TILE_PX;
    const cy = (ins.y + 0.5) * TILE_PX;
    const col = {
      ins_burner: '#666b73',
      ins_basic: '#e3b53c',
      ins_long: '#d4483a',
      ins_fast: '#3c8cd4',
      ins_filter: '#9c5ad4',
    }[ins.t] || '#e3b53c';

    if (selected) {
      ctx.strokeStyle = '#f2b844'; ctx.lineWidth = 2.5;
      ctx.strokeRect(ins.x * TILE_PX - 1, ins.y * TILE_PX - 1, TILE_PX + 2, TILE_PX + 2);
    }

    // Anchored metallic pedestal
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath(); ctx.arc(cx + 3, cy + 4, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#393d42';
    ctx.fillRect(cx - 11, cy - 11, 22, 22);
    ctx.strokeStyle = '#1c1d1f'; ctx.lineWidth = 1.5; ctx.strokeRect(cx - 11, cy - 11, 22, 22);

    // Compute hand position smoothly arcing from pickup (-reach) to drop (+reach)
    const reachPx = def.reach * TILE_PX * 0.82;
    const pickX = cx - DIR_DX[ins.d] * reachPx;
    const pickY = cy - DIR_DY[ins.d] * reachPx;
    const dropX = cx + DIR_DX[ins.d] * reachPx;
    const dropY = cy + DIR_DY[ins.d] * reachPx;
    const t = ins.armT;
    const smooth = t * t * (3 - 2 * t);
    // Slight arc perpendicular so the arm visibly swings around!
    const arc = Math.sin(smooth * Math.PI) * 14;
    const perpX = -DIR_DY[ins.d];
    const perpY = DIR_DX[ins.d];
    const handX = pickX + (dropX - pickX) * smooth + perpX * arc;
    const handY = pickY + (dropY - pickY) * smooth + perpY * arc;
    const elbowX = (cx + handX) * 0.5 + perpX * 8;
    const elbowY = (cy + handY) * 0.5 + perpY * 8;

    // 2-segment articulated robotic boom
    ctx.strokeStyle = '#1c1d1f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(elbowX, elbowY); ctx.lineTo(handX, handY); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(elbowX, elbowY); ctx.lineTo(handX, handY); ctx.stroke();

    // Pivot joints
    ctx.fillStyle = '#c4cfd9';
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(elbowX, elbowY, 3.2, 0, Math.PI * 2); ctx.fill();

    // Carried item gripped in pincer claw!
    if (ins.held && this.atlas.icons[ins.held]) {
      ctx.drawImage(this.atlas.icons[ins.held], handX - 9, handY - 9, 18, 18);
    }

    // Metallic pincer fingers
    ctx.fillStyle = '#dce6f0';
    ctx.beginPath(); ctx.arc(handX, handY, 3.5, 0, Math.PI * 2); ctx.fill();
  }

  // ============================================================
  // ENGINEER, ALIENS, HIVES, SMOKE & WIRES
  // ============================================================

  drawEngineer(ctx, session) {
    const p = session.player;
    const px = p.x * TILE_PX;
    const py = p.y * TILE_PX;
    const stride = Math.sin(p.walkPhase) * 3.5;

    // Ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath(); ctx.ellipse(px + 3, py + 11, 13, 8, 0, 0, Math.PI * 2); ctx.fill();

    // Boots
    ctx.fillStyle = '#292724';
    ctx.fillRect(px - 7, py + 4 + stride, 5, 8);
    ctx.fillRect(px + 2, py + 4 - stride, 5, 8);

    // Armored exo-suit torso (Factorio burnt-orange & charcoal)
    ctx.fillStyle = '#33363b';
    ctx.fillRect(px - 10, py - 10, 20, 16);
    ctx.fillStyle = '#d46e2a';
    ctx.fillRect(px - 8, py - 9, 16, 13);
    ctx.strokeStyle = '#1b1917'; ctx.lineWidth = 1.6; ctx.strokeRect(px - 9, py - 10, 18, 15);
    // Steel backpack tank
    ctx.fillStyle = '#68737d';
    ctx.fillRect(px - 12, py - 8, 4, 11);

    // Helmet & glowing cyan visor
    ctx.fillStyle = '#474c52';
    ctx.beginPath(); ctx.arc(px, py - 14, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1b1d1f'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#5ee6ff';
    ctx.fillRect(px - 4.5, py - 16.5, 9, 4);

    // Mining pickaxe swing animation
    if (p.mining) {
      const swing = Math.sin(this.time * 14) * 0.7;
      ctx.save();
      ctx.translate(px + 10, py - 4);
      ctx.rotate(swing);
      ctx.strokeStyle = '#8f6239'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(14, -12); ctx.stroke();
      ctx.strokeStyle = '#c4cfd9'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(9, -17); ctx.lineTo(19, -7); ctx.stroke();
      ctx.restore();
    }
  }

  drawHive(ctx, h) {
    const cx = (h.x + 0.5) * TILE_PX;
    const cy = (h.y + 0.5) * TILE_PX;
    const pulse = Math.sin(this.time * 3 + h.id) * 2.5;

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(cx + 5, cy + 8, 36, 26, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#592539';
    ctx.beginPath(); ctx.ellipse(cx, cy, 33 + pulse, 25 + pulse * 0.7, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#29101a'; ctx.lineWidth = 2.5; ctx.stroke();

    // Glowing organic spore vents
    ctx.fillStyle = '#a83c58';
    ctx.beginPath(); ctx.arc(cx - 10, cy - 4, 11, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 12, cy + 4, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff7b4a';
    ctx.beginPath(); ctx.arc(cx - 10, cy - 4, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 12, cy + 4, 3.8, 0, Math.PI * 2); ctx.fill();

    if (h.hp < h.maxHp) {
      ctx.fillStyle = '#1a1014'; ctx.fillRect(cx - 28, cy - 36, 56, 6);
      ctx.fillStyle = '#e04238'; ctx.fillRect(cx - 28, cy - 36, 56 * (h.hp / h.maxHp), 6);
    }
  }

  drawEnemy(ctx, foe) {
    const px = foe.x * TILE_PX;
    const py = foe.y * TILE_PX;
    const sc = foe.tier >= 2 ? 1.25 : 0.95;
    const leg = Math.sin(foe.phase) * 4;

    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath(); ctx.ellipse(px + 2, py + 5, 12 * sc, 8 * sc, 0, 0, Math.PI * 2); ctx.fill();

    // Scurrying insectoid legs
    ctx.strokeStyle = '#2e1a18'; ctx.lineWidth = 2;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(px, py); ctx.lineTo(px + s * 13 * sc, py - 6 + leg * s);
      ctx.moveTo(px, py); ctx.lineTo(px + s * 14 * sc, py + 4 - leg * s);
      ctx.stroke();
    }

    // Chitin carapace
    ctx.fillStyle = foe.kind === 'spitter' ? '#7a9e38' : '#8f392c';
    ctx.beginPath(); ctx.ellipse(px, py, 11 * sc, 8 * sc, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#241210'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = foe.kind === 'spitter' ? '#c8ff54' : '#f29549';
    ctx.beginPath(); ctx.arc(px + 3, py - 2, 3.2 * sc, 0, Math.PI * 2); ctx.fill();

    if (foe.hp < foe.maxHp) {
      ctx.fillStyle = '#181010'; ctx.fillRect(px - 14, py - 16, 28, 4);
      ctx.fillStyle = '#e8453a'; ctx.fillRect(px - 14, py - 16, 28 * (foe.hp / foe.maxHp), 4);
    }
  }

  stepAndDrawSmoke(ctx, session, buildings, dt) {
    if (this.smokePuffs.length < 75 && Math.random() < 0.45) {
      for (const e of buildings) {
        if (!e.active) continue;
        const kd = ENTITIES[e.t].kind;
        if (kd === 'furnace' && e.t !== 'furnace_elec' && Math.random() < 0.08) {
          this.smokePuffs.push({ x: (e.x + 1) * TILE_PX, y: e.y * TILE_PX + 14, vx: 8, vy: -18, r: 5, life: 1.5, max: 1.5, col: '55,52,50' });
        } else if ((kd === 'boiler' || kd === 'generator') && Math.random() < 0.1) {
          this.smokePuffs.push({ x: (e.x + 1.2) * TILE_PX, y: e.y * TILE_PX + 12, vx: 11, vy: -22, r: 6, life: 1.6, max: 1.6, col: kd === 'generator' ? '230,240,245' : '70,66,62' });
        } else if (e.t === 'wreck_pod' && Math.random() < 0.06) {
          this.smokePuffs.push({ x: (e.x + 1.5) * TILE_PX, y: (e.y + 0.6) * TILE_PX, vx: 7, vy: -15, r: 6, life: 1.8, max: 1.8, col: '60,56,54' });
        }
      }
    }
    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const s = this.smokePuffs[i];
      s.life -= dt;
      if (s.life <= 0) { this.smokePuffs.splice(i, 1); continue; }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.r += dt * 11;
      const a = (s.life / s.max) * 0.34;
      ctx.fillStyle = `rgba(${s.col},${a})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  drawProjectilesAndParticles(ctx, session) {
    for (const pr of session.projectiles) {
      if (pr.kind === 'laser') {
        ctx.strokeStyle = 'rgba(255,60,50,0.45)'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(pr.x * TILE_PX, pr.y * TILE_PX); ctx.lineTo(pr.tx * TILE_PX, pr.ty * TILE_PX); ctx.stroke();
        ctx.strokeStyle = '#ffd9d6'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(pr.x * TILE_PX, pr.y * TILE_PX); ctx.lineTo(pr.tx * TILE_PX, pr.ty * TILE_PX); ctx.stroke();
      } else if (pr.kind === 'acid') {
        ctx.fillStyle = '#a8f035';
        ctx.beginPath(); ctx.arc(pr.x * TILE_PX, pr.y * TILE_PX, 5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.strokeStyle = '#ffdf73'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(pr.x * TILE_PX, pr.y * TILE_PX);
        ctx.lineTo((pr.x - pr.vx * 0.025) * TILE_PX, (pr.y - pr.vy * 0.025) * TILE_PX);
        ctx.stroke();
      }
    }
    for (const pt of session.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath(); ctx.arc(pt.x * TILE_PX, pt.y * TILE_PX, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  drawPowerWires(ctx, session, minX, maxX, minY, maxY) {
    ctx.strokeStyle = 'rgba(218,136,72,0.78)';
    ctx.lineWidth = 1.6;
    for (const [a, b] of session.wires) {
      if ((a.x < minX - 16 && b.x < minX - 16) || (a.x > maxX + 16 && b.x > maxX + 16)) continue;
      if ((a.y < minY - 16 && b.y < minY - 16) || (a.y > maxY + 16 && b.y > maxY + 16)) continue;
      const ad = ENTITIES[a.t];
      const bd = ENTITIES[b.t];
      const ax = (a.x + ad.w / 2) * TILE_PX;
      const ay = (a.y + ad.h / 2) * TILE_PX - 22;
      const bx = (b.x + bd.w / 2) * TILE_PX;
      const by = (b.y + bd.h / 2) * TILE_PX - 22;
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2 + 12; // authentic catenary wire sag!
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(mx, my, bx, by);
      ctx.stroke();
    }
  }

  drawAltOverlays(ctx, buildings, inserters) {
    const drawBadge = (cx, cy, iconId, size = 24) => {
      const icon = this.atlas.icons[iconId];
      if (!icon) return;
      ctx.fillStyle = 'rgba(20,18,16,0.78)';
      ctx.beginPath(); ctx.arc(cx, cy, size * 0.62, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(230,170,70,0.65)'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.drawImage(icon, cx - size / 2, cy - size / 2, size, size);
    };

    const blink = Math.sin(this.time * 7) > 0;
    for (const e of buildings) {
      const def = ENTITIES[e.t];
      const { w, h } = entitySize(e.t, e.d);
      const cx = (e.x + w / 2) * TILE_PX;
      const cy = (e.y + h / 2) * TILE_PX;

      if (def.kind === 'assembler' || def.kind === 'chem' || def.kind === 'furnace') {
        if (e.r && this.atlas.icons[e.r]) drawBadge(cx, cy, e.r, 28);
      } else if (def.kind === 'chest' && e.t !== 'wreck_pod') {
        const firstKey = Object.keys(e.inv)[0];
        if (firstKey) drawBadge(cx, cy, firstKey, 20);
      } else if (def.kind === 'tank' && e.fluid) {
        drawBadge(cx, cy, e.fluid, 28);
      } else if (def.kind === 'boiler') {
        drawBadge(cx, cy, 'steam', 22);
      } else if (def.kind === 'refinery') {
        drawBadge(cx, cy, 'petrol_gas', 28);
      } else if (def.kind === 'silo') {
        drawBadge(cx, cy - 18, 'satellite', 28);
      }

      // Flashing warning emblem for unpowered or out-of-fuel machines
      if (blink && (e.status === 'no_power' || e.status === 'no_fuel')) {
        ctx.fillStyle = 'rgba(210,38,32,0.88)';
        ctx.beginPath(); ctx.arc(cx, cy - h * 16, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff2c2';
        ctx.font = 'bold 14px system-ui';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(e.status === 'no_power' ? '⚡' : '⛽', cx, cy - h * 16);
      }
    }

    for (const ins of inserters) {
      if (ins.t === 'ins_filter' && ins.r) {
        drawBadge((ins.x + 0.5) * TILE_PX, (ins.y + 0.5) * TILE_PX, ins.r, 18);
      }
    }
  }

  drawPlacementAndHover(ctx, session, uiState) {
    const tx = uiState.cursorTx;
    const ty = uiState.cursorTy;
    if (!inBounds(tx, ty)) return;

    // Manual mining circular progress arc
    const m = session.player.mining;
    if (m) {
      const mx = (m.tx + 0.5) * TILE_PX;
      const my = (m.ty + 0.5) * TILE_PX;
      ctx.strokeStyle = 'rgba(20,18,16,0.75)'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(mx, my, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#f2b23d'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(mx, my, 18, -Math.PI / 2, -Math.PI / 2 + m.progress * Math.PI * 2); ctx.stroke();
    }

    if (uiState.selectedItem) {
      const item = ITEMS[uiState.selectedItem];
      if (!item) return;
      const dir = uiState.buildDir & 3;
      const check = canPlace(session, uiState.selectedItem, tx, ty, dir);
      const col = check.ok ? 'rgba(92,224,112,0.34)' : 'rgba(235,68,56,0.38)';
      const border = check.ok ? '#68f07e' : '#ff594d';

      if (item.placeTile === 'paved') {
        ctx.fillStyle = col; ctx.fillRect(tx * TILE_PX, ty * TILE_PX, TILE_PX, TILE_PX);
        ctx.strokeStyle = border; ctx.lineWidth = 2; ctx.strokeRect(tx * TILE_PX, ty * TILE_PX, TILE_PX, TILE_PX);
        return;
      }

      if (item.placeEntity && ENTITIES[item.placeEntity]) {
        const def = ENTITIES[item.placeEntity];
        const { w, h } = entitySize(item.placeEntity, dir);
        const px = tx * TILE_PX;
        const py = ty * TILE_PX;
        const pw = w * TILE_PX;
        const ph = h * TILE_PX;
        const cx = px + pw / 2;
        const cy = py + ph / 2;

        // Show coverage areas BEFORE footprint!
        if (def.kind === 'pole') {
          const sr = def.supplyR * TILE_PX;
          ctx.fillStyle = 'rgba(72,175,240,0.16)';
          ctx.fillRect(cx - sr, cy - sr, sr * 2, sr * 2);
          ctx.strokeStyle = 'rgba(110,210,255,0.65)'; ctx.lineWidth = 1.6;
          ctx.strokeRect(cx - sr, cy - sr, sr * 2, sr * 2);
        } else if (def.kind === 'drill' && def.mineRadius > 0) {
          const r = def.mineRadius * TILE_PX;
          ctx.fillStyle = 'rgba(240,185,72,0.12)';
          ctx.fillRect(px - r, py - r, pw + r * 2, ph + r * 2);
          ctx.strokeStyle = 'rgba(240,195,90,0.6)'; ctx.lineWidth = 1.5;
          ctx.strokeRect(px - r, py - r, pw + r * 2, ph + r * 2);
        } else if (def.kind === 'turret_gun' || def.kind === 'turret_laser') {
          ctx.fillStyle = 'rgba(235,90,75,0.10)';
          ctx.beginPath(); ctx.arc(cx, cy, def.range * TILE_PX, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(245,110,95,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
        }

        // Blueprint footprint ghost
        ctx.fillStyle = col;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = border; ctx.lineWidth = 2.4;
        ctx.strokeRect(px + 1, py + 1, pw - 2, ph - 2);

        // Draw icon preview inside ghost
        const icon = this.atlas.icons[uiState.selectedItem];
        if (icon) {
          ctx.globalAlpha = 0.72;
          ctx.drawImage(icon, cx - Math.min(pw, ph) * 0.36, cy - Math.min(pw, ph) * 0.36, Math.min(pw, ph) * 0.72, Math.min(pw, ph) * 0.72);
          ctx.globalAlpha = 1;
        }

        // Direction arrow / Inserter pickup+drop indicators!
        if (def.kind === 'inserter') {
          const rPx = def.reach * TILE_PX;
          ctx.strokeStyle = '#ffdf6b'; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx - DIR_DX[dir] * rPx, cy - DIR_DY[dir] * rPx);
          ctx.lineTo(cx + DIR_DX[dir] * rPx, cy + DIR_DY[dir] * rPx);
          ctx.stroke();
          ctx.fillStyle = '#5ee6ff';
          ctx.fillRect(cx - DIR_DX[dir] * rPx - 6, cy - DIR_DY[dir] * rPx - 6, 12, 12);
          ctx.fillStyle = '#70ff82';
          ctx.beginPath(); ctx.arc(cx + DIR_DX[dir] * rPx, cy + DIR_DY[dir] * rPx, 6, 0, Math.PI * 2); ctx.fill();
        } else if (def.rotatable) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(dir * Math.PI / 2);
          ctx.fillStyle = '#fff3b8';
          ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(10, 4); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      }
      return;
    }

    // Hover bracket on entity under empty hand
    const hovered = entityAt(session, tx, ty);
    if (hovered) {
      const { w, h } = entitySize(hovered.t, hovered.d);
      ctx.strokeStyle = 'rgba(245,200,90,0.82)';
      ctx.lineWidth = 2;
      ctx.strokeRect(hovered.x * TILE_PX - 1, hovered.y * TILE_PX - 1, w * TILE_PX + 2, h * TILE_PX + 2);
      // Show power supply range when hovering a placed pole!
      const hd = ENTITIES[hovered.t];
      if (hd.kind === 'pole') {
        const sr = hd.supplyR * TILE_PX;
        const hcx = (hovered.x + w / 2) * TILE_PX;
        const hcy = (hovered.y + h / 2) * TILE_PX;
        ctx.fillStyle = 'rgba(72,175,240,0.11)';
        ctx.fillRect(hcx - sr, hcy - sr, sr * 2, sr * 2);
      }
    }
  }

  drawLighting(ctx, session, buildings, minX, maxX, minY, maxY) {
    const sun = daylightFactor(session.dayTime);
    const darkness = Math.max(0, (0.92 - sun) * 0.62);
    if (darkness < 0.02) return;

    // Dusk warm amber -> Night cool deep slate
    const isDusk = sun > 0.35 && sun < 0.85;
    ctx.fillStyle = isDusk
      ? `rgba(48,26,14,${darkness * 0.55})`
      : `rgba(10,16,28,${darkness})`;
    ctx.fillRect(minX * TILE_PX - 64, minY * TILE_PX - 64, (maxX - minX + 4) * TILE_PX, (maxY - minY + 4) * TILE_PX);

    // Additive warm light pools from Lamps, Furnaces, Labs, Refineries, and Engineer headlamp!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Engineer headlamp cone
    const px = session.player.x * TILE_PX;
    const py = session.player.y * TILE_PX;
    const gHead = ctx.createRadialGradient(px, py, 10, px, py, 190);
    gHead.addColorStop(0, `rgba(255,225,155,${darkness * 0.62})`);
    gHead.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = gHead;
    ctx.beginPath(); ctx.arc(px, py, 190, 0, Math.PI * 2); ctx.fill();

    for (const e of buildings) {
      if (!e.active) continue;
      const def = ENTITIES[e.t];
      const { w, h } = entitySize(e.t, e.d);
      const cx = (e.x + w / 2) * TILE_PX;
      const cy = (e.y + h / 2) * TILE_PX;
      if (def.kind === 'lamp' && e.powerSat > 0.2) {
        const r = def.lightR * TILE_PX;
        const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, r);
        g.addColorStop(0, `rgba(255,222,135,${darkness * 0.85})`);
        g.addColorStop(0.55, `rgba(255,180,85,${darkness * 0.32})`);
        g.addColorStop(1, 'rgba(255,160,60,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      } else if (def.kind === 'furnace' || def.kind === 'boiler' || def.kind === 'refinery') {
        const r = 115;
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
        g.addColorStop(0, `rgba(255,130,45,${darkness * 0.55})`);
        g.addColorStop(1, 'rgba(255,95,25,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      } else if (def.kind === 'lab') {
        const r = 125;
        const g = ctx.createRadialGradient(cx, cy, 6, cx, cy, r);
        g.addColorStop(0, `rgba(75,215,255,${darkness * 0.55})`);
        g.addColorStop(1, 'rgba(40,150,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  // ============================================================
  // MINIMAP & FULL WORLD TACTICAL MAP RENDERER
  // ============================================================

  refreshMapBuffer(session) {
    if (session.tick - this.mapDirtyTick < 15) return;
    this.mapDirtyTick = session.tick;
    const world = session.world;
    const data = this.mapImg.data;
    const biomeRGB = {
      [BIOME.WATER]:  [34, 68, 86],
      [BIOME.SAND]:   [158, 136, 99],
      [BIOME.STEPPE]: [128, 106, 76],
      [BIOME.DESERT]: [148, 105, 74],
      [BIOME.GRASS]:  [96, 106, 63],
      [BIOME.GRAVEL]: [106, 102, 94],
      [BIOME.PAVED]:  [132, 128, 120],
    };
    const oreRGB = {
      1: [115, 165, 205], // iron
      2: [224, 118, 52],  // copper
      3: [32, 34, 38],    // coal
      4: [204, 192, 160], // stone
      5: [185, 68, 195],  // crude oil (bright magenta for instant map spotting!)
    };

    for (let i = 0; i < WORLD_SIZE * WORLD_SIZE; i++) {
      const o = i * 4;
      if (!world.explored[i]) {
        data[o] = 16; data[o + 1] = 15; data[o + 2] = 14; data[o + 3] = 255;
        continue;
      }
      const ent = session.grid[i];
      let rgb = biomeRGB[world.biome[i]] || biomeRGB[BIOME.STEPPE];
      if (world.oreType[i] && world.oreAmount[i] > 0) rgb = oreRGB[world.oreType[i]] || rgb;
      if (world.propType[i] === PROP_TREE) rgb = [64, 78, 44];
      if (ent) {
        const kd = ENTITIES[ent.t].kind;
        rgb = kd === 'belt' || kd === 'ug_belt' || kd === 'splitter' ? [232, 184, 62]
          : kd === 'pole' ? [102, 204, 245]
          : kd === 'turret_gun' || kd === 'turret_laser' || kd === 'wall' ? [210, 145, 70]
          : [90, 185, 230];
      }
      data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
    }
    this.mapCtx.putImageData(this.mapImg, 0, 0);
  }

  renderMapInto(canvas, session, { showPollution = true, zoomCenterPlayer = true } = {}) {
    this.refreshMapBuffer(session);
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#12100e';
    ctx.fillRect(0, 0, W, H);

    if (zoomCenterPlayer) {
      // Minimap zoomed to 72×72 tiles around player
      const span = 72;
      const sx = Math.max(0, Math.min(WORLD_SIZE - span, session.player.x - span / 2));
      const sy = Math.max(0, Math.min(WORLD_SIZE - span, session.player.y - span / 2));
      ctx.drawImage(this.mapCanvas, sx, sy, span, span, 0, 0, W, H);

      if (showPollution) {
        for (let cy = 0; cy < POLLUTION_W; cy++) {
          for (let cx = 0; cx < POLLUTION_W; cx++) {
            const val = session.world.pollution[cy * POLLUTION_W + cx];
            if (val < 1) continue;
            const rx = ((cx * POLLUTION_CHUNK - sx) / span) * W;
            const ry = ((cy * POLLUTION_CHUNK - sy) / span) * H;
            const rw = (POLLUTION_CHUNK / span) * W;
            ctx.fillStyle = `rgba(225,42,36,${Math.min(0.48, val / 120)})`;
            ctx.fillRect(rx, ry, rw, rw);
          }
        }
      }
      // Alien hives & raiders
      ctx.fillStyle = '#ff3838';
      for (const h of session.world.hives) {
        if (!session.world.explored[tileIdx(h.x, h.y)]) continue;
        const hx = ((h.x - sx) / span) * W;
        const hy = ((h.y - sy) / span) * H;
        ctx.fillRect(hx - 2.5, hy - 2.5, 5, 5);
      }
      ctx.fillStyle = '#ff8a36';
      for (const foe of session.enemies) {
        const fx = ((foe.x - sx) / span) * W;
        const fy = ((foe.y - sy) / span) * H;
        ctx.fillRect(fx - 2, fy - 2, 4, 4);
      }
      // Engineer marker
      const px = ((session.player.x - sx) / span) * W;
      const py = ((session.player.y - sy) / span) * H;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#181410'; ctx.lineWidth = 1.5; ctx.stroke();
    } else {
      // Full 160x160 world tactical map
      ctx.drawImage(this.mapCanvas, 0, 0, W, H);
      if (showPollution) {
        const cw = W / POLLUTION_W;
        const ch = H / POLLUTION_W;
        for (let cy = 0; cy < POLLUTION_W; cy++) {
          for (let cx = 0; cx < POLLUTION_W; cx++) {
            const val = session.world.pollution[cy * POLLUTION_W + cx];
            if (val < 1) continue;
            ctx.fillStyle = `rgba(225,42,36,${Math.min(0.55, val / 110)})`;
            ctx.fillRect(cx * cw, cy * ch, cw, ch);
          }
        }
      }
      ctx.fillStyle = '#ff3d3d';
      for (const h of session.world.hives) {
        if (!session.world.explored[tileIdx(h.x, h.y)]) continue;
        ctx.fillRect((h.x / WORLD_SIZE) * W - 3, (h.y / WORLD_SIZE) * H - 3, 6, 6);
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc((session.player.x / WORLD_SIZE) * W, (session.player.y / WORLD_SIZE) * H, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
