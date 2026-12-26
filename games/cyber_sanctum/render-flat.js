import { RARITIES, CLASS_DEFS, itemName, itemSpriteCell, CONSUMABLE_CELLS } from './catalog.js';
import { bossAliveOnFloor } from './core.js';

const HERO_CELLS = Object.freeze({
  technomancer: { ready: [0, 0], act: [1, 0] },
  ronin: { ready: [2, 0], act: [3, 0] },
  paladin: { ready: [0, 1], act: [1, 1] },
  hexslinger: { ready: [2, 1], act: [3, 1] },
  necrorigger: { ready: [0, 2], act: [1, 2] },
  drone: [2, 2],
  wisp: [3, 2],
});

const MONSTER_CELLS = Object.freeze({
  ghoul: [0, 0],
  acolyte: [1, 0],
  juggernaut: [2, 0],
  stalker: [3, 0],
  weaver: [0, 1],
  eliteGhoul: [1, 1],
  eliteCaster: [2, 1],
  eliteTank: [3, 1],
  boss0: [0, 2],
  boss1: [1, 2],
  boss2: [2, 2],
  boss3: [3, 2],
});

const PROP_CELLS = Object.freeze({
  healer: [0, 0],
  armory: [1, 0],
  stash: [2, 0],
  waypoint: [3, 0],
  'dungeon-gate': [0, 1],
  'town-portal': [1, 1],
  'stairs-up': [2, 1],
  'stairs-down': [3, 1],
  chest: [0, 2],
  chestGilded: [1, 2],
  shrine: [2, 2],
  barrel: [3, 2],
});

function makeOffscreen(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.floor(w));
  c.height = Math.max(1, Math.floor(h));
  return c;
}

function hexToRgb(hex) {
  const clean = String(hex || '#ffffff').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean.slice(0, 6);
  const num = parseInt(full, 16);
  if (!Number.isFinite(num)) return [255, 255, 255];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export class SanctumRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.width = 1280;
    this.height = 720;
    this.dpr = 1;
    this.halfW = 48;
    this.halfH = 24;
    this.tileSize = 96;
    this.wallH = 76;
    this.cutH = 18;
    this.camX = 14.5;
    this.camY = 11.0;
    this.shakeX = 0;
    this.shakeY = 0;
    this.pose = { frames: 0, zone: 'title', tileSize: 96, halfW: 48, halfH: 24, projection: 'isometric-2:1', artReady: 0 };

    this.art = {};
    this.cachedHalfW = 0;
    this.matCache = null;
    this.lightCanvas = typeof document !== 'undefined' ? makeOffscreen(640, 360) : null;
    this.lightCtx = this.lightCanvas ? this.lightCanvas.getContext('2d', { alpha: false }) : null;
    this.tintCanvas = typeof document !== 'undefined' ? makeOffscreen(256, 256) : null;
    this.tintCtx = this.tintCanvas ? this.tintCanvas.getContext('2d') : null;
    this.drawQueue = [];
    this.bloomQueue = [];

    this.loadAssets();
    this.resize();
  }

  loadAssets() {
    if (typeof Image === 'undefined') return;
    const manifest = {
      cover: 'assets/cover.webp',
      materials: 'assets/art/materials.webp',
      heroes: 'assets/art/heroes.webp',
      monsters: 'assets/art/monsters.webp',
      props: 'assets/art/world_props.webp',
      items: 'assets/art/items_portraits.webp',
    };
    for (const [key, src] of Object.entries(manifest)) {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.art[key] = img;
        this.pose.artReady = Object.keys(this.art).length;
        if (key === 'materials') this.cachedHalfW = 0;
      };
      img.src = src;
    }
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width || window.innerWidth || 1280));
    const h = Math.max(240, Math.floor(rect.height || window.innerHeight || 720));
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.floor(w * this.dpr);
    this.canvas.height = Math.floor(h * this.dpr);

    const rawHalf = Math.max(34, Math.min(54, Math.round(Math.min(w, h) / 15.2)));
    this.halfW = rawHalf - (rawHalf % 2);
    this.halfH = this.halfW >> 1;
    this.tileSize = this.halfW * 2;
    this.wallH = Math.round(this.halfW * 1.56);
    this.cutH = Math.round(this.halfW * 0.36);
    this.pose.tileSize = this.tileSize;
    this.pose.halfW = this.halfW;
    this.pose.halfH = this.halfH;

    if (this.lightCanvas) {
      this.lightCanvas.width = Math.max(160, Math.floor(w * 0.5));
      this.lightCanvas.height = Math.max(120, Math.floor(h * 0.5));
    }
  }

  worldToScreenX(wx, wy) {
    return this.width * 0.5 + ((wx - this.camX) - (wy - this.camY)) * this.halfW + this.shakeX;
  }

  worldToScreenY(wx, wy) {
    return this.height * 0.5 + ((wx - this.camX) + (wy - this.camY)) * this.halfH + this.shakeY;
  }

  screenToWorld(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const px = (sx - this.width * 0.5) / this.halfW;
    const py = (sy - this.height * 0.5) / this.halfH;
    return {
      x: this.camX + (px + py) * 0.5,
      y: this.camY + (py - px) * 0.5,
    };
  }

  screenVecToWorld(kx, ky) {
    const mag = Math.hypot(kx, ky);
    if (mag < 1e-4) return { x: 0, y: 0 };
    const wx = ky + kx * 0.5;
    const wy = ky - kx * 0.5;
    const wLen = Math.hypot(wx, wy) || 1;
    const clamped = Math.min(1, mag);
    return {
      x: (wx / wLen) * clamped,
      y: (wy / wLen) * clamped,
    };
  }

  ensureMaterialCache() {
    const matImg = this.art.materials;
    if (!matImg || typeof document === 'undefined') return;
    if (this.matCache && this.cachedHalfW === this.halfW) return;

    const hw = this.halfW;
    const hh = this.halfH;
    const tw = hw * 2;
    const th = hh * 2;
    const wallH = this.wallH;
    const cutH = this.cutH;
    const cellW = Math.floor(matImg.width / 3);
    const cellH = Math.floor(matImg.height / 2);

    const floors = [];
    const matCoords = [
      [0, 0], // 0: Obsidian Cathedral Flagstone (Town & Undercroft)
      [1, 0], // 1: Ritual Bronze-Inlaid Marble (Sanctums, Causeways, Boss Floors)
      [2, 0], // 2: Bio-Thaumic Mossy Crypt (Biolabs)
      [0, 1], // 3: Scorched Reactor Basalt & Grates (Reactor)
      [1, 1], // 4: Astral Void Filigree Stone (Astral)
    ];

    const sampleOffsets = [
      [18, 22],
      [180, 48],
      [64, 196],
      [212, 184],
      [112, 96],
      [24, 240],
    ];

    for (let m = 0; m < matCoords.length; m++) {
      const [mc, mr] = matCoords[m];
      const baseX = mc * cellW;
      const baseY = mr * cellH;
      const variants = [];

      for (let v = 0; v < sampleOffsets.length; v++) {
        const tileC = makeOffscreen(tw + 2, th + 2);
        const g = tileC.getContext('2d');
        g.translate(1, 1);
        g.beginPath();
        g.moveTo(hw, 0);
        g.lineTo(tw, hh);
        g.lineTo(hw, th);
        g.lineTo(0, hh);
        g.closePath();
        g.save();
        g.clip();

        // Isometric foreshortened projection of overhead PBR stone texture onto 2:1 diamond
        g.save();
        g.translate(hw, hh);
        g.scale(1, 0.5);
        g.rotate(Math.PI * 0.25);
        const [ox, oy] = sampleOffsets[v];
        const span = Math.round(hw * 1.52);
        g.drawImage(matImg, baseX + ox, baseY + oy, 248, 248, -span, -span, span * 2, span * 2);
        g.restore();

        // Subtle chiseled stone shading across diamond
        const grad = g.createLinearGradient(0, 0, tw, th);
        grad.addColorStop(0, 'rgba(255, 240, 215, 0.05)');
        grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.0)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0.26)');
        g.fillStyle = grad;
        g.fillRect(0, 0, tw, th);
        g.restore();

        // Crisp dark mortar seam on South edges + faint highlight on North-West edge
        g.lineWidth = 1.1;
        g.strokeStyle = 'rgba(255, 236, 205, 0.08)';
        g.beginPath();
        g.moveTo(0, hh);
        g.lineTo(hw, 0);
        g.lineTo(tw, hh);
        g.stroke();

        g.strokeStyle = 'rgba(4, 6, 12, 0.58)';
        g.beginPath();
        g.moveTo(tw, hh);
        g.lineTo(hw, th);
        g.lineTo(0, hh);
        g.stroke();

        variants.push(tileC);
      }
      floors.push(variants);
    }

    // Bake 3D Extruded Gothic-Cyberpunk Ashlar Masonry Walls (Full & Cutaway) from cell (2, 1)
    const wallCellX = 2 * cellW;
    const wallCellY = 1 * cellH;
    const bakeWallVariant = (heightPx, vIdx, isCutaway) => {
      const wc = makeOffscreen(tw + 2, th + heightPx + 2);
      const g = wc.getContext('2d');
      g.translate(1, 1);

      const srcX = wallCellX + (vIdx % 2) * 140 + 16;
      const srcY = wallCellY + Math.floor(vIdx / 2) * 110 + 16;
      const srcW = 210;
      const srcH = isCutaway ? 90 : 250;

      // 1. Left vertical face (South-West facing, warm directional torch catchlight)
      g.save();
      g.beginPath();
      g.moveTo(0, hh);
      g.lineTo(hw, th);
      g.lineTo(hw, th + heightPx);
      g.lineTo(0, hh + heightPx);
      g.closePath();
      g.clip();
      g.save();
      g.transform(hw / srcW, hh / srcW, 0, heightPx / srcH, 0, hh);
      g.drawImage(matImg, srcX, srcY, srcW, srcH, 0, 0, srcW, srcH);
      g.restore();

      const leftShade = g.createLinearGradient(0, hh, 0, th + heightPx);
      leftShade.addColorStop(0, 'rgba(255, 220, 175, 0.06)');
      leftShade.addColorStop(0.7, 'rgba(8, 11, 20, 0.18)');
      leftShade.addColorStop(1, 'rgba(3, 5, 11, 0.56)');
      g.fillStyle = leftShade;
      g.fillRect(0, hh, hw, hh + heightPx);
      g.restore();

      // 2. Right vertical face (South-East facing, deeper cathedral shadow)
      g.save();
      g.beginPath();
      g.moveTo(hw, th);
      g.lineTo(tw, hh);
      g.lineTo(tw, hh + heightPx);
      g.lineTo(hw, th + heightPx);
      g.closePath();
      g.clip();
      g.save();
      g.transform(hw / srcW, -hh / srcW, 0, heightPx / srcH, hw, th);
      g.drawImage(matImg, srcX + 54, srcY, srcW, srcH, 0, 0, srcW, srcH);
      g.restore();

      const rightShade = g.createLinearGradient(hw, hh, hw, th + heightPx);
      rightShade.addColorStop(0, 'rgba(6, 9, 18, 0.34)');
      rightShade.addColorStop(0.75, 'rgba(4, 6, 14, 0.48)');
      rightShade.addColorStop(1, 'rgba(2, 3, 8, 0.72)');
      g.fillStyle = rightShade;
      g.fillRect(hw, hh, hw, hh + heightPx);
      g.restore();

      // 3. Top cornice / cutaway stone cross-section diamond
      g.save();
      g.beginPath();
      g.moveTo(hw, 0);
      g.lineTo(tw, hh);
      g.lineTo(hw, th);
      g.lineTo(0, hh);
      g.closePath();
      g.clip();
      g.drawImage(matImg, srcX + 20, srcY + 20, 180, 180, 0, 0, tw, th);
      g.fillStyle = isCutaway ? 'rgba(14, 17, 28, 0.52)' : 'rgba(8, 10, 18, 0.68)';
      g.fillRect(0, 0, tw, th);
      g.restore();

      // Chiseled architectural stone bevels & vertical corner quoin
      g.lineWidth = 1.2;
      g.strokeStyle = isCutaway ? 'rgba(225, 195, 145, 0.28)' : 'rgba(195, 212, 240, 0.22)';
      g.beginPath();
      g.moveTo(0, hh);
      g.lineTo(hw, 0);
      g.lineTo(tw, hh);
      g.lineTo(hw, th);
      g.closePath();
      g.stroke();

      g.strokeStyle = 'rgba(255, 232, 195, 0.14)';
      g.beginPath();
      g.moveTo(hw, th);
      g.lineTo(hw, th + heightPx);
      g.stroke();

      g.strokeStyle = 'rgba(0, 0, 0, 0.62)';
      g.beginPath();
      g.moveTo(0, hh);
      g.lineTo(0, hh + heightPx);
      g.lineTo(hw, th + heightPx);
      g.lineTo(tw, hh + heightPx);
      g.lineTo(tw, hh);
      g.stroke();

      return wc;
    };

    const wallsFull = [0, 1, 2, 3].map(i => bakeWallVariant(wallH, i, false));
    const wallsCut = [0, 1, 2, 3].map(i => bakeWallVariant(cutH, i, true));

    // Bake 3D Octagonal Cathedral Brazier Pillar
    const pw = Math.round(hw * 0.56);
    const ph = Math.round(hh * 0.56);
    const pilH = Math.round(wallH * 1.12);
    const pillar = makeOffscreen(pw * 2 + 8, ph * 2 + pilH + 12);
    {
      const g = pillar.getContext('2d');
      const cx = pillar.width * 0.5;
      const topY = 8;

      // Left column shaft
      g.save();
      g.beginPath();
      g.moveTo(cx - pw, topY + ph);
      g.lineTo(cx, topY + ph * 2);
      g.lineTo(cx, topY + ph * 2 + pilH);
      g.lineTo(cx - pw, topY + ph + pilH);
      g.closePath();
      g.clip();
      g.drawImage(matImg, wallCellX + 30, wallCellY + 20, 150, 260, cx - pw, topY + ph, pw, pilH + ph);
      g.fillStyle = 'rgba(255, 200, 130, 0.08)';
      g.fillRect(cx - pw, topY + ph, pw, pilH + ph);
      g.restore();

      // Right column shaft
      g.save();
      g.beginPath();
      g.moveTo(cx, topY + ph * 2);
      g.lineTo(cx + pw, topY + ph);
      g.lineTo(cx + pw, topY + ph + pilH);
      g.lineTo(cx, topY + ph * 2 + pilH);
      g.closePath();
      g.clip();
      g.drawImage(matImg, wallCellX + 160, wallCellY + 20, 150, 260, cx, topY + ph, pw, pilH + ph);
      g.fillStyle = 'rgba(4, 6, 14, 0.45)';
      g.fillRect(cx, topY + ph, pw, pilH + ph);
      g.restore();

      // Bronze collar rings + capital brazier bowl
      g.strokeStyle = '#b98946';
      g.lineWidth = 2;
      for (const frac of [0.16, 0.52, 0.88]) {
        const ry = topY + pilH * frac;
        g.beginPath();
        g.moveTo(cx - pw, ry + ph);
        g.lineTo(cx, ry + ph * 2);
        g.lineTo(cx + pw, ry + ph);
        g.stroke();
      }

      g.fillStyle = '#231a14';
      g.strokeStyle = '#d49e52';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(cx, topY);
      g.lineTo(cx + pw * 1.08, topY + ph);
      g.lineTo(cx, topY + ph * 2);
      g.lineTo(cx - pw * 1.08, topY + ph);
      g.closePath();
      g.fill();
      g.stroke();
    }

    this.matCache = { floors, wallsFull, wallsCut, pillar, pillarH: pilH };
    this.cachedHalfW = hw;
  }

  drawSpriteCell(ctx, img, cols, rows, col, row, sx, sy, drawH, { flipX = false, anchorRatio = 0.94, alpha = 1, tint = null } = {}) {
    if (!img) return;
    const cw = img.width / cols;
    const ch = img.height / rows;
    const drawW = drawH * (cw / ch);
    const ox = -drawW * 0.5;
    const oy = -drawH * anchorRatio;

    ctx.save();
    ctx.translate(sx, sy);
    if (flipX) ctx.scale(-1, 1);
    if (alpha < 1) ctx.globalAlpha *= alpha;

    if (tint && this.tintCanvas && this.tintCtx && drawW <= 250 && drawH <= 250) {
      const tw = Math.max(8, Math.ceil(drawW));
      const th = Math.max(8, Math.ceil(drawH));
      if (this.tintCanvas.width < tw || this.tintCanvas.height < th) {
        this.tintCanvas.width = Math.max(256, tw);
        this.tintCanvas.height = Math.max(256, th);
      }
      const tc = this.tintCtx;
      tc.clearRect(0, 0, tw + 2, th + 2);
      tc.globalCompositeOperation = 'source-over';
      tc.drawImage(img, col * cw, row * ch, cw, ch, 0, 0, tw, th);
      tc.globalCompositeOperation = 'source-atop';
      tc.fillStyle = tint;
      tc.fillRect(0, 0, tw, th);
      ctx.drawImage(this.tintCanvas, 0, 0, tw, th, ox, oy, drawW, drawH);
    } else {
      ctx.drawImage(img, col * cw, row * ch, cw, ch, ox, oy, drawW, drawH);
    }
    ctx.restore();
  }

  drawGroundShadow(ctx, sx, sy, rx, ry, alpha = 0.52) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(1, ry / Math.max(1, rx));
    const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
    g.addColorStop(0, `rgba(2, 3, 8, ${alpha})`);
    g.addColorStop(0.65, `rgba(2, 4, 10, ${alpha * 0.55})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawFlamePlume(ctx, sx, sy, scale, t, seed = 0, coreColor = '#fff2b2', midColor = '#ff8c2e') {
    const flick = 0.88 + 0.14 * Math.sin(t * 11.4 + seed * 4.1) + 0.07 * Math.cos(t * 19.7 + seed);
    const sway = Math.sin(t * 6.4 + seed * 2.3) * 2.2 * scale;
    const r = 16 * scale * flick;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const outer = ctx.createRadialGradient(sx + sway * 0.4, sy - 3 * scale, 1, sx + sway * 0.5, sy - 5 * scale, r * 1.55);
    outer.addColorStop(0, coreColor + 'cc');
    outer.addColorStop(0.28, midColor + '88');
    outer.addColorStop(0.65, midColor + '28');
    outer.addColorStop(1, 'rgba(255, 60, 10, 0)');
    ctx.fillStyle = outer;
    ctx.beginPath();
    ctx.arc(sx + sway * 0.4, sy - 4 * scale, r * 1.55, 0, Math.PI * 2);
    ctx.fill();

    // Rising tiny ember sparks
    for (let i = 0; i < 3; i++) {
      const phase = (t * (0.95 + i * 0.24) + seed * 0.71 + i * 0.33) % 1;
      const ex = sx + Math.sin(t * 4.5 + seed + i * 2.1) * 5.5 * scale;
      const ey = sy - 2 * scale - phase * 20 * scale;
      const ea = Math.sin(phase * Math.PI) * 0.78;
      ctx.fillStyle = i === 0 ? coreColor : midColor;
      ctx.globalAlpha = ea;
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(1, (1.8 - phase * 0.9) * scale), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawTitleBackdrop(time, selectedClass = 'technomancer', reducedMotion = false) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const def = CLASS_DEFS[selectedClass] || CLASS_DEFS.technomancer;
    const t = reducedMotion ? 0 : time;

    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // 1. Key Art Atmospheric Backdrop (cover-fit with subtle camera drift)
    if (this.art.cover) {
      const img = this.art.cover;
      const scale = Math.max(w / img.width, h / img.height) * 1.04;
      const dw = img.width * scale;
      const dh = img.height * scale;
      const driftX = Math.sin(t * 0.24) * (dw - w) * 0.28;
      const driftY = Math.cos(t * 0.18) * (dh - h) * 0.22;
      ctx.drawImage(img, (w - dw) * 0.5 + driftX, (h - dh) * 0.5 + driftY, dw, dh);

      // Moody Diablo dark vignette so character cards & gothic header read with high contrast
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.36, Math.min(w, h) * 0.12, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      vig.addColorStop(0, 'rgba(8, 10, 18, 0.32)');
      vig.addColorStop(0.62, 'rgba(6, 8, 15, 0.72)');
      vig.addColorStop(1, 'rgba(3, 4, 9, 0.94)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    } else {
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      grad.addColorStop(0, '#1c1829');
      grad.addColorStop(0.55, '#0c0d18');
      grad.addColorStop(1, '#04050a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Warm Flickering Sanctum Brazier Glow & Rising Embers
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const flick = 0.85 + 0.15 * Math.sin(t * 6.3);
    const [cr, cg, cb] = hexToRgb(def.color);
    const fireGlow = ctx.createRadialGradient(w * 0.5, h * 0.88, 10, w * 0.5, h * 0.88, Math.max(w, h) * 0.52);
    fireGlow.addColorStop(0, `rgba(255, 138, 56, ${0.22 * flick})`);
    fireGlow.addColorStop(0.45, `rgba(${cr}, ${cg}, ${cb}, ${0.1 * flick})`);
    fireGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = fireGlow;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 34; i++) {
      const phase = (i * 0.37 + t * (0.07 + (i % 5) * 0.018)) % 1;
      const ex = ((Math.sin(i * 19.7) * 0.5 + 0.5) * w + Math.sin(t * 1.4 + i) * 26 + w) % w;
      const ey = h * (1.04 - phase * 1.08);
      const alpha = Math.sin(phase * Math.PI) * 0.75;
      const sz = 1.3 + (i % 3) * 0.9;
      ctx.fillStyle = i % 3 === 0 ? `rgba(${cr}, ${cg}, ${cb}, ${alpha})` : `rgba(255, 176, 84, ${alpha})`;
      ctx.beginPath();
      ctx.arc(ex, ey, sz, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.restore();
    this.pose.frames += 1;
    this.pose.zone = 'title';
  }

  draw(session, { time = 0, showMinimap = true, mapExpanded = false, targetId = null, reducedMotion = false } = {}) {
    if (!session) {
      this.minimapRect = null;
      this.drawTitleBackdrop(time, 'technomancer', reducedMotion);
      return;
    }
    this.minimapRect = null;
    this.currentTargetId = targetId;

    this.ensureMaterialCache();
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const hw = this.halfW;
    const hh = this.halfH;
    const tw = hw * 2;
    const th = hh * 2;
    const world = session.world;
    const theme = world.theme;
    const p = session.player;
    const t = reducedMotion ? 0 : time;

    const shakeMag = reducedMotion ? 0 : session.shake * 9.5;
    this.shakeX = shakeMag > 0 ? Math.sin(t * 55) * shakeMag : 0;
    this.shakeY = shakeMag > 0 ? Math.cos(t * 47) * shakeMag : 0;
    this.camX = p.x;
    this.camY = p.y;

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.fillStyle = '#04050a';
    ctx.fillRect(0, 0, w, h);

    // Compute tight world bounding box covering isometric screen corners + wall extrusion margin
    const corners = [
      [-tw, -th],
      [w + tw, -th],
      [-tw, h + this.wallH + th],
      [w + tw, h + this.wallH + th],
    ];
    let minWX = Infinity;
    let maxWX = -Infinity;
    let minWY = Infinity;
    let maxWY = -Infinity;
    for (const [sx, sy] of corners) {
      const px = (sx - w * 0.5) / hw;
      const py = (sy - h * 0.5) / hh;
      const wx = this.camX + (px + py) * 0.5;
      const wy = this.camY + (py - px) * 0.5;
      if (wx < minWX) minWX = wx;
      if (wx > maxWX) maxWX = wx;
      if (wy < minWY) minWY = wy;
      if (wy > maxWY) maxWY = wy;
    }
    const x0 = Math.max(0, Math.floor(minWX) - 2);
    const x1 = Math.min(world.width - 1, Math.ceil(maxWX) + 2);
    const y0 = Math.max(0, Math.floor(minWY) - 2);
    const y1 = Math.min(world.height - 1, Math.ceil(maxWY) + 2);

    const drawQueue = this.drawQueue;
    const bloomQueue = this.bloomQueue;
    drawQueue.length = 0;
    bloomQueue.length = 0;

    const pDepth = p.x + p.y;
    const pIsoX = p.x - p.y;
    const matIdx = theme.matIndex ?? 0;
    const floors = this.matCache?.floors;

    // 1. Ground Isometric Floor Slabs + Queue 3D Walls & Cathedral Pillars
    for (let ty = y0; ty <= y1; ty++) {
      const expRow = world.explored[ty];
      const tileRow = world.tiles[ty];
      for (let tx = x0; tx <= x1; tx++) {
        if (!expRow[tx]) continue;
        const scx = Math.round(this.worldToScreenX(tx + 0.5, ty + 0.5));
        const scy = Math.round(this.worldToScreenY(tx + 0.5, ty + 0.5));
        if (scx < -tw * 1.4 || scx > w + tw * 1.4 || scy < -th * 1.6 || scy > h + this.wallH + th * 1.4) continue;

        const tile = tileRow[tx];
        const vHash = ((tx * 73856093) ^ (ty * 19349663)) >>> 0;

        if (tile === 0) {
          const hasFloorNeighbor =
            (ty + 1 < world.height && world.tiles[ty + 1][tx] > 0) ||
            (ty - 1 >= 0 && world.tiles[ty - 1][tx] > 0) ||
            (tx + 1 < world.width && world.tiles[ty][tx + 1] > 0) ||
            (tx - 1 >= 0 && world.tiles[ty][tx - 1] > 0);
          if (!hasFloorNeighbor) continue;

          // Diablo Front-Wall Cutaway: lower walls directly in front of the player that sit before a walkable floor tile
          const hasFloorBehind =
            (tx - 1 >= 0 && world.tiles[ty][tx - 1] > 0) ||
            (ty - 1 >= 0 && world.tiles[ty - 1][tx] > 0) ||
            (tx - 1 >= 0 && ty - 1 >= 0 && world.tiles[ty - 1][tx - 1] > 0);
          const wDepth = tx + 0.5 + ty + 0.5;
          const wIsoX = tx - ty;
          const cutaway =
            hasFloorBehind &&
            wDepth > pDepth - 0.15 &&
            wDepth < pDepth + 4.8 &&
            Math.abs(wIsoX - pIsoX) < 2.65;

          drawQueue.push({
            kind: 'wall',
            depth: wDepth,
            tx,
            ty,
            scx,
            scy,
            vIdx: vHash % 4,
            cutaway,
          });
          continue;
        }

        // Draw floor diamond (tile 1 = flagstone, tile 2 = inlaid sanctum marble, tile 3 = pillar base)
        const useMat = tile === 2 ? 1 : matIdx;
        if (floors?.[useMat]) {
          const tileCanvas = floors[useMat][vHash % floors[useMat].length];
          ctx.drawImage(tileCanvas, scx - hw - 1, scy - hh - 1);
        } else {
          ctx.fillStyle = tile === 2 ? theme.accent : theme.floorA;
          ctx.beginPath();
          ctx.moveTo(scx, scy - hh);
          ctx.lineTo(scx + hw, scy);
          ctx.lineTo(scx, scy + hh);
          ctx.lineTo(scx - hw, scy);
          ctx.closePath();
          ctx.fill();
        }

        // Cast soft architectural wall drop-shadow from North-West / North-East walls onto floor
        const wallNW = tx - 1 >= 0 && world.tiles[ty][tx - 1] === 0;
        const wallNE = ty - 1 >= 0 && world.tiles[ty - 1][tx] === 0;
        if (wallNW || wallNE) {
          ctx.fillStyle = 'rgba(2, 4, 10, 0.34)';
          ctx.beginPath();
          ctx.moveTo(scx, scy - hh);
          if (wallNE) ctx.lineTo(scx + hw, scy);
          else ctx.lineTo(scx + hw * 0.25, scy - hh * 0.75);
          ctx.lineTo(scx, scy + hh * 0.15);
          if (wallNW) ctx.lineTo(scx - hw, scy);
          else ctx.lineTo(scx - hw * 0.25, scy - hh * 0.75);
          ctx.closePath();
          ctx.fill();
        }

        if (tile === 3) {
          drawQueue.push({
            kind: 'pillar',
            depth: tx + 0.5 + ty + 0.5,
            tx,
            ty,
            scx,
            scy,
          });
        }
      }
    }

    // 2. Persistent Combat Floor Decals (Ichor, Blast Scorch, Cask Splinters)
    if (session.decals) {
      for (const d of session.decals) {
        const dtx = Math.floor(d.x);
        const dty = Math.floor(d.y);
        if (!world.explored[dty]?.[dtx]) continue;
        const sx = this.worldToScreenX(d.x, d.y);
        const sy = this.worldToScreenY(d.x, d.y);
        if (sx < -80 || sx > w + 80 || sy < -80 || sy > h + 80) continue;
        const rx = d.radius * hw * 0.85;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(1, 0.5);
        ctx.rotate(d.angle);
        ctx.globalAlpha = d.kind === 'scorch' ? 0.58 : 0.68;
        const g = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
        g.addColorStop(0, d.kind === 'scorch' ? 'rgba(8, 6, 6, 0.9)' : d.color);
        g.addColorStop(0.65, d.color);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Town East Causeway Subtle Brass & Crimson Guide Sigils toward the Abyssal Breach
    if (world.zone === 'town') {
      for (let gx = 19; gx <= 25; gx += 2) {
        const sx = this.worldToScreenX(gx + 0.5, 11.5);
        const sy = this.worldToScreenY(gx + 0.5, 11.5);
        const pulse = 0.25 + 0.2 * Math.sin(t * 3.0 - gx * 0.7);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(1, 0.5);
        ctx.rotate(Math.PI * 0.25);
        ctx.strokeStyle = `rgba(255, 88, 118, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(-10, -10, 20, 20);
        ctx.restore();
      }
    }

    // 3. Foreshortened Ground Ritual AoE Zones & Cryo-Mines
    for (const z of session.zones) {
      const zx = this.worldToScreenX(z.x, z.y);
      const zy = this.worldToScreenY(z.x, z.y);
      if (z.kind === 'railbeam') {
        bloomQueue.push({ kind: 'railbeam', z, zx, zy, ex: this.worldToScreenX(z.x2, z.y2), ey: this.worldToScreenY(z.x2, z.y2) });
        continue;
      }
      const rx = z.radius * hw;
      ctx.save();
      ctx.translate(zx, zy);
      ctx.scale(1, 0.5);
      if (z.telegraph) {
        const totalDur = Math.max(0.22, (z.until ?? session.time + 1) - (z.born ?? session.time) - 0.08);
        const fillPrg = Math.min(1, Math.max(0.12, (session.time - (z.born ?? session.time)) / totalDur));
        ctx.fillStyle = z.color + '30';
        ctx.beginPath();
        ctx.arc(0, 0, rx * fillPrg, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = fillPrg > 0.82 ? '#ffffff' : z.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        continue;
      }
      const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
      g.addColorStop(0, z.color + '48');
      g.addColorStop(0.75, z.color + '26');
      g.addColorStop(1, z.color + '00');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(t * (z.kind === 'singularity' ? -2.2 : 0.9));
      ctx.strokeStyle = z.color + 'bb';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, rx * 0.92, 0, Math.PI * 2);
      ctx.stroke();

      // Inner arcane hexagram ring
      ctx.strokeStyle = z.color + '66';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = Math.cos(a) * rx * 0.72;
        const py = Math.sin(a) * rx * 0.72;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    for (const mine of session.mines) {
      const mx = this.worldToScreenX(mine.x, mine.y);
      const my = this.worldToScreenY(mine.x, mine.y);
      ctx.save();
      ctx.translate(mx, my);
      ctx.scale(1, 0.5);
      ctx.fillStyle = 'rgba(45, 255, 181, 0.25)';
      ctx.strokeStyle = '#2dffb5';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 4. Queue World Braziers, Stations, Props, Loot, Monsters, Drones & Player Operative for Depth-Sort
    if (world.lights) {
      for (let i = 0; i < world.lights.length; i++) {
        const lt = world.lights[i];
        if (!lt.brazier) continue;
        const tx = Math.floor(lt.x);
        const ty = Math.floor(lt.y);
        if (world.zone === 'dungeon' && !world.explored[ty]?.[tx]) continue;
        const sx = this.worldToScreenX(lt.x, lt.y);
        const sy = this.worldToScreenY(lt.x, lt.y);
        if (sx < -120 || sx > w + 120 || sy < -120 || sy > h + 120) continue;
        drawQueue.push({ kind: 'brazier', depth: lt.x + lt.y, lt, sx, sy, seed: i });
      }
    }

    const bossLocked = bossAliveOnFloor(session);
    for (const st of world.stations) {
      const tx = Math.floor(st.x);
      const ty = Math.floor(st.y);
      if (world.zone === 'dungeon' && !world.explored[ty]?.[tx]) continue;
      const sx = this.worldToScreenX(st.x, st.y);
      const sy = this.worldToScreenY(st.x, st.y);
      if (sx < -220 || sx > w + 220 || sy < -220 || sy > h + 220) continue;
      drawQueue.push({ kind: 'station', depth: st.x + st.y, st, sx, sy, bossLocked });
    }

    for (const prop of world.props) {
      if (prop.opened) continue;
      const tx = Math.floor(prop.x);
      const ty = Math.floor(prop.y);
      if (!world.explored[ty]?.[tx]) continue;
      const sx = this.worldToScreenX(prop.x, prop.y);
      const sy = this.worldToScreenY(prop.x, prop.y);
      if (sx < -120 || sx > w + 120 || sy < -120 || sy > h + 120) continue;
      drawQueue.push({ kind: 'prop', depth: prop.x + prop.y, prop, sx, sy });
    }

    for (const l of world.groundLoot) {
      const tx = Math.floor(l.x);
      const ty = Math.floor(l.y);
      if (world.zone === 'dungeon' && !world.explored[ty]?.[tx]) continue;
      const sx = this.worldToScreenX(l.x, l.y);
      const sy = this.worldToScreenY(l.x, l.y);
      if (sx < -140 || sx > w + 140 || sy < -140 || sy > h + 140) continue;
      drawQueue.push({ kind: 'loot', depth: l.x + l.y - 0.08, l, sx, sy });
    }

    for (const m of world.monsters) {
      if (m.hp <= 0) continue;
      const dist = Math.hypot(m.x - p.x, m.y - p.y);
      if (dist > 12.2) continue;
      const sx = this.worldToScreenX(m.x, m.y);
      const sy = this.worldToScreenY(m.x, m.y);
      if (sx < -180 || sx > w + 180 || sy < -180 || sy > h + 180) continue;
      drawQueue.push({ kind: 'monster', depth: m.x + m.y, m, sx, sy, dist });
    }

    for (const d of session.drones) {
      const sx = this.worldToScreenX(d.x, d.y);
      const sy = this.worldToScreenY(d.x, d.y);
      drawQueue.push({ kind: 'drone', depth: d.x + d.y + 0.05, d, sx, sy });
    }

    drawQueue.push({
      kind: 'player',
      depth: p.x + p.y,
      sx: this.worldToScreenX(p.x, p.y),
      sy: this.worldToScreenY(p.x, p.y),
    });

    // Painter's Algorithm back-to-front sort (top-of-screen back -> bottom-of-screen front)
    drawQueue.sort((a, b) => a.depth - b.depth);

    // 5. Render All Depth-Sorted 2.5D Architecture, Landmarks, Props, Monsters & Heroes
    for (let i = 0; i < drawQueue.length; i++) {
      const entry = drawQueue[i];
      if (entry.kind === 'wall') {
        const cache = entry.cutaway ? this.matCache?.wallsCut : this.matCache?.wallsFull;
        const hgt = entry.cutaway ? this.cutH : this.wallH;
        if (cache) {
          ctx.drawImage(cache[entry.vIdx], entry.scx - hw - 1, entry.scy - hh - hgt - 1);
          if (entry.cutaway && this.matCache?.wallsFull) {
            ctx.save();
            ctx.globalAlpha = 0.16;
            ctx.drawImage(this.matCache.wallsFull[entry.vIdx], entry.scx - hw - 1, entry.scy - hh - this.wallH - 1);
            ctx.restore();
          }
        } else {
          ctx.fillStyle = theme.wallTop;
          ctx.fillRect(entry.scx - hw, entry.scy - hgt, tw, hgt + hh);
        }
      } else if (entry.kind === 'pillar') {
        this.drawGroundShadow(ctx, entry.scx, entry.scy + 2, hw * 0.72, hh * 0.72, 0.56);
        if (this.matCache?.pillar) {
          const pil = this.matCache.pillar;
          ctx.drawImage(pil, entry.scx - pil.width * 0.5, entry.scy + hh * 0.56 - pil.height + 4);
          bloomQueue.push({
            kind: 'flame',
            sx: entry.scx,
            sy: entry.scy - this.matCache.pillarH - hh * 0.25,
            scale: hw / 46,
            seed: entry.tx * 3 + entry.ty,
            core: '#fff4c2',
            mid: theme.torchColor || '#ff8c2e',
          });
        }
      } else if (entry.kind === 'brazier') {
        this.drawGroundShadow(ctx, entry.sx, entry.sy, hw * 0.52, hh * 0.52, 0.48);
        this.drawSpriteCell(ctx, this.art.props, 4, 3, 3, 2, entry.sx, entry.sy, hw * 1.48, { anchorRatio: 0.92 });
        bloomQueue.push({
          kind: 'flame',
          sx: entry.sx + hw * 0.24,
          sy: entry.sy - hw * 0.46,
          scale: (hw / 48) * 0.62,
          seed: entry.seed,
          core: '#fff4c2',
          mid: entry.lt.color || '#ff8c2e',
        });
      } else if (entry.kind === 'station') {
        this.drawStation(ctx, entry.st, entry.sx, entry.sy, entry.bossLocked, t, bloomQueue, session);
      } else if (entry.kind === 'prop') {
        this.drawProp(ctx, entry.prop, entry.sx, entry.sy, t, bloomQueue);
      } else if (entry.kind === 'loot') {
        this.drawLoot(ctx, entry.l, entry.sx, entry.sy, t, bloomQueue, session);
      } else if (entry.kind === 'monster') {
        this.drawMonster(ctx, entry.m, entry.sx, entry.sy, t, bloomQueue, session);
      } else if (entry.kind === 'drone') {
        this.drawDrone(ctx, entry.d, entry.sx, entry.sy, t, reducedMotion);
      } else if (entry.kind === 'player') {
        this.drawPlayer(ctx, session, entry.sx, entry.sy, t, reducedMotion, bloomQueue);
      }
    }

    // 6. Real-Time Diablo Light Radius & Dynamic Flickering Torchlight Pass (Multiply Composite)
    this.applyDiabloLightmap(ctx, session, t);

    // 7. Luminous Post-Light Pass: Flames, Slashes, Spell Bolts, Loot Beams, Nameplates & Health Bars
    this.drawPostLightEffects(ctx, session, t, bloomQueue);

    // 8. Gothic Obsidian & Brass Automap
    if (mapExpanded) {
      this.drawMinimap(ctx, session, w, h, true);
    } else if (showMinimap && w >= 520 && h >= 420) {
      this.drawMinimap(ctx, session, w, h, false);
    }

    ctx.restore();
    this.pose.frames += 1;
    this.pose.zone = world.zone;
  }

  drawStation(ctx, st, sx, sy, bossLocked, t, bloomQueue, session) {
    const hw = this.halfW;
    const hh = this.halfH;
    const cell = PROP_CELLS[st.kind] || [3, 0];
    const isGate = st.kind === 'dungeon-gate';
    const isPortal = st.kind === 'town-portal';
    const isStairs = st.kind.startsWith('stairs');
    const color = st.kind === 'stairs-down' && bossLocked ? '#ff4455' : st.color;

    // Foreshortened ritual dais / light pool beneath landmark
    const haloR = isGate ? hw * 1.95 : hw * 1.45;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(1, 0.5);
    const g = ctx.createRadialGradient(0, 0, haloR * 0.15, 0, 0, haloR);
    g.addColorStop(0, color + '55');
    g.addColorStop(0.65, color + '22');
    g.addColorStop(1, color + '00');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, haloR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    this.drawGroundShadow(ctx, sx, sy + 2, isGate ? hw * 1.65 : hw * 1.15, isGate ? hh * 1.5 : hh * 1.05, 0.62);

    const spriteH = isGate ? hw * 3.85 : isPortal ? hw * 2.85 : isStairs ? hw * 2.55 : hw * 3.15;
    const bob = isPortal ? Math.sin(t * 2.8) * 3 : 0;
    this.drawSpriteCell(ctx, this.art.props, 4, 3, cell[0], cell[1], sx, sy + bob, spriteH, { anchorRatio: 0.91 });

    const isNearby = session.nearbyStation?.id === st.id;
    const labelText = st.kind === 'stairs-down' && bossLocked ? 'SEALED · SLAY FLOOR BOSS' : st.label;
    bloomQueue.push({
      kind: 'label',
      sx,
      sy: sy - spriteH * (isGate ? 0.84 : 0.82),
      text: labelText,
      sub: isNearby ? '[R / TAP TO INTERACT]' : st.sub,
      color,
      highlight: isNearby,
    });
  }

  drawProp(ctx, prop, sx, sy, t, bloomQueue) {
    const hw = this.halfW;
    const hh = this.halfH;
    let cell = PROP_CELLS.barrel;
    let spriteH = hw * 1.42;
    if (prop.kind === 'chest') {
      cell = prop.rarity === 'gilded' ? PROP_CELLS.chestGilded : PROP_CELLS.chest;
      spriteH = hw * 1.56;
    } else if (prop.kind === 'shrine') {
      cell = PROP_CELLS.shrine;
      spriteH = hw * 2.55;
      const sCol = prop.shrineKind === 'heal'
        ? '#3dff9e'
        : prop.shrineKind === 'haste'
          ? '#3bf0ff'
          : prop.shrineKind === 'conduit'
            ? '#c266ff'
            : '#ffd147';
      bloomQueue.push({ kind: 'shrine-glow', sx, sy: sy - spriteH * 0.52, color: sCol, r: hw * 0.85, t });
    }
    this.drawGroundShadow(ctx, sx, sy + 2, hw * 0.58, hh * 0.58, 0.52);
    this.drawSpriteCell(ctx, this.art.props, 4, 3, cell[0], cell[1], sx, sy, spriteH, { anchorRatio: 0.93 });
  }

  drawLoot(ctx, l, sx, sy, t, bloomQueue, session) {
    const hw = this.halfW;
    const hh = this.halfH;
    const bob = Math.sin(t * 3.4 + l.id * 1.7) * 2.2;

    if (l.kind === 'creds') {
      this.drawGroundShadow(ctx, sx, sy + 2, hw * 0.3, hh * 0.3, 0.45);
      const cell = CONSUMABLE_CELLS.creds;
      this.drawSpriteCell(ctx, this.art.items, 6, 3, cell[0], cell[1], sx, sy + bob * 0.4, hw * 0.72, { anchorRatio: 0.72 });
      return;
    }

    if (l.kind === 'hp-pot' || l.kind === 'flux-pot') {
      this.drawGroundShadow(ctx, sx, sy + 2, hw * 0.32, hh * 0.32, 0.48);
      const cell = CONSUMABLE_CELLS[l.kind];
      this.drawSpriteCell(ctx, this.art.items, 6, 3, cell[0], cell[1], sx, sy + bob * 0.5, hw * 0.82, { anchorRatio: 0.78 });
      return;
    }

    if (l.kind === 'item') {
      const rInfo = RARITIES[l.item.rarity];
      const cell = itemSpriteCell(l.item);

      // Ground rarity aura ring
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(1, 0.5);
      ctx.fillStyle = rInfo.color + '38';
      ctx.strokeStyle = rInfo.color + 'cc';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, hw * 0.46, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      this.drawGroundShadow(ctx, sx, sy + 2, hw * 0.36, hh * 0.36, 0.52);
      this.drawSpriteCell(ctx, this.art.items, 6, 3, cell[0], cell[1], sx, sy - 3 + bob, hw * 0.94, { anchorRatio: 0.72 });

      if (rInfo.beam || session.nearbyLoot?.id === l.id || l.item.rarity >= 1) {
        bloomQueue.push({
          kind: 'loot-beam',
          sx,
          sy,
          item: l.item,
          rInfo,
          showTag: session.nearbyLoot?.id === l.id || l.item.rarity >= 2,
          id: l.id,
        });
      }
    }
  }

  drawMonster(ctx, m, sx, sy, t, bloomQueue, session) {
    const hw = this.halfW;
    const hh = this.halfH;
    const isBoss = m.rank >= 3;
    const isElite = m.rank === 2;

    let cell = MONSTER_CELLS[m.kind] || MONSTER_CELLS.ghoul;
    if (isBoss) {
      const bIdx = Math.max(0, Math.min(3, m.bossIdx ?? 0));
      cell = [MONSTER_CELLS.boss0, MONSTER_CELLS.boss1, MONSTER_CELLS.boss2, MONSTER_CELLS.boss3][bIdx];
    } else if (isElite) {
      if (m.kind === 'juggernaut') cell = MONSTER_CELLS.eliteTank;
      else if (m.kind === 'acolyte' || m.kind === 'weaver') cell = MONSTER_CELLS.eliteCaster;
      else cell = MONSTER_CELLS.eliteGhoul;
    }

    // Champion / Boss foreshortened Diablo under-aura
    if (m.rank >= 2) {
      const auraCol = isBoss ? '#ff6a29' : '#ffd147';
      const ar = (isBoss ? 1.48 : 0.96) * hw;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(1, 0.5);
      ctx.rotate(t * (isBoss ? -1.2 : 1.5));
      const g = ctx.createRadialGradient(0, 0, ar * 0.2, 0, 0, ar);
      g.addColorStop(0, auraCol + '4c');
      g.addColorStop(0.75, auraCol + '22');
      g.addColorStop(1, auraCol + '00');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, ar, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = auraCol + 'aa';
      ctx.lineWidth = isBoss ? 2.4 : 1.8;
      ctx.setLineDash([8, 5]);
      ctx.stroke();
      ctx.restore();
    }

    const shadowR = isBoss ? hw * 1.15 : isElite ? hw * 0.76 : hw * 0.58;
    this.drawGroundShadow(ctx, sx, sy + 2, shadowR, shadowR * 0.5, 0.6);

    const strideBob = Math.abs(Math.sin((m.walkDist || 0) * 3.8 + m.id)) * (isBoss ? 3.5 : 2.6);
    const lunge = m.attackAnim > 0 ? Math.sin((m.attackAnim / 0.28) * Math.PI) * 7 : 0;
    const screenDirX = (m.facingX || 0) - (m.facingY || 0);
    const flipX = screenDirX < -0.08;
    const lungeX = (flipX ? -1 : 1) * lunge;

    const baseScale = m.kind === 'juggernaut' ? 2.38 : 1.98;
    const spriteH = hw * (isBoss ? 3.45 : isElite ? baseScale * 1.18 : baseScale);
    const tint =
      session.time < m.hitUntil
        ? 'rgba(255, 242, 205, 0.68)'
        : session.time < m.slowUntil
          ? 'rgba(64, 226, 255, 0.42)'
          : session.time < m.burnUntil
            ? 'rgba(255, 110, 32, 0.34)'
            : null;

    this.drawSpriteCell(ctx, this.art.monsters, 4, 3, cell[0], cell[1], sx + lungeX, sy - strideBob, spriteH, {
      flipX,
      anchorRatio: 0.94,
      tint,
    });

    if (m.shield > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(59, 240, 255, 0.78)';
      ctx.fillStyle = 'rgba(41, 210, 255, 0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sx, sy - spriteH * 0.44, spriteH * 0.34, spriteH * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    bloomQueue.push({
      kind: 'monster-bar',
      m,
      sx,
      sy: sy - spriteH * 0.88,
    });
  }

  drawDrone(ctx, d, sx, sy, t, reducedMotion) {
    const hw = this.halfW;
    const hover = reducedMotion ? 16 : 16 + Math.sin(t * 4.8 + d.id) * 4.5;
    this.drawGroundShadow(ctx, sx, sy + 2, hw * 0.28, hw * 0.14, 0.42);
    const cell = d.wisp ? HERO_CELLS.wisp : HERO_CELLS.drone;
    this.drawSpriteCell(ctx, this.art.heroes, 4, 3, cell[0], cell[1], sx, sy - hover, hw * 1.12, { anchorRatio: 0.85 });
  }

  drawPlayer(ctx, session, sx, sy, t, reducedMotion, bloomQueue) {
    const p = session.player;
    const hw = this.halfW;
    const hh = this.halfH;
    const def = CLASS_DEFS[session.classId] || CLASS_DEFS.technomancer;
    const cells = HERO_CELLS[session.classId] || HERO_CELLS.technomancer;

    // Subtle warm sanctuary / class ring beneath feet
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(1, 0.5);
    const footGlow = ctx.createRadialGradient(0, 0, hw * 0.1, 0, 0, hw * 0.78);
    footGlow.addColorStop(0, def.color + '44');
    footGlow.addColorStop(1, def.color + '00');
    ctx.fillStyle = footGlow;
    ctx.beginPath();
    ctx.arc(0, 0, hw * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    this.drawGroundShadow(ctx, sx, sy + 2, hw * 0.64, hh * 0.64, 0.64);

    // Dragon Overdrive crimson phantom afterimage
    const inAction = p.attackAnim > 0 || p.skillAnim > 0 || session.time < p.whirlwindUntil;
    const poseCell = inAction ? cells.act : cells.ready;
    const screenDirX = p.facingX - p.facingY;
    const flipX = screenDirX < -0.08;
    const walkBob = p.moving && !reducedMotion ? Math.abs(Math.sin((p.walkDist || 0) * 4.4)) * 3.2 : Math.sin(t * 2.4) * 1.1;
    const spinFlip = session.time < p.whirlwindUntil && !reducedMotion ? Math.sin(t * 24) < 0 : flipX;
    const heroH = hw * 2.38;

    if (session.time < p.overdriveUntil) {
      this.drawSpriteCell(ctx, this.art.heroes, 4, 3, poseCell[0], poseCell[1], sx - (flipX ? -9 : 9), sy - walkBob, heroH, {
        flipX: spinFlip,
        anchorRatio: 0.94,
        alpha: 0.42,
        tint: 'rgba(255, 46, 126, 0.65)',
      });
    }

    this.drawSpriteCell(ctx, this.art.heroes, 4, 3, poseCell[0], poseCell[1], sx, sy - walkBob, heroH, {
      flipX: spinFlip,
      anchorRatio: 0.94,
    });

    // Paladin Sanctum Barrier / Active Ward Dome
    if (p.ward > 0 || session.time < p.radiantUntil) {
      bloomQueue.push({
        kind: 'player-aura',
        sx,
        sy: sy - heroH * 0.44,
        r: heroH * 0.42,
        radiant: session.time < p.radiantUntil,
        whirlwind: false,
      });
    }
    if (session.time < p.whirlwindUntil) {
      bloomQueue.push({
        kind: 'player-aura',
        sx,
        sy,
        r: hw * 2.55,
        radiant: false,
        whirlwind: true,
        t,
      });
    }
  }

  applyDiabloLightmap(ctx, session, t) {
    if (!this.lightCanvas || !this.lightCtx) return;
    const lc = this.lightCanvas;
    const g = this.lightCtx;
    const lw = lc.width;
    const lh = lc.height;
    const sxScale = lw / this.width;
    const syScale = lh / this.height;
    const world = session.world;
    const p = session.player;
    const amb = world.theme.ambientRgb || (world.zone === 'town' ? [94, 104, 134] : [22, 26, 40]);

    g.save();
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = `rgb(${amb[0]}, ${amb[1]}, ${amb[2]})`;
    g.fillRect(0, 0, lw, lh);

    g.globalCompositeOperation = 'lighter';
    const addLight = (wx, wy, radiusTiles, hexCol, intensity = 1.0, seed = 0, yOffsetPx = -18) => {
      const sx = this.worldToScreenX(wx, wy) * sxScale;
      const sy = (this.worldToScreenY(wx, wy) + yOffsetPx) * syScale;
      const r = radiusTiles * this.halfW * sxScale;
      if (sx + r < 0 || sx - r > lw || sy + r < 0 || sy - r > lh) return;
      const flick = seed >= 0 ? 0.92 + 0.08 * Math.sin(t * 9.5 + seed * 3.7) : 1.0;
      const [cr, cg, cb] = hexToRgb(hexCol);
      const a = Math.min(1, intensity * flick);
      const rad = g.createRadialGradient(sx, sy, r * 0.06, sx, sy, r);
      rad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${a})`);
      rad.addColorStop(0.45, `rgba(${cr}, ${cg}, ${cb}, ${a * 0.52})`);
      rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      g.fillStyle = rad;
      g.beginPath();
      g.arc(sx, sy, r, 0, Math.PI * 2);
      g.fill();
    };

    // 1. Hero Classic Diablo Warm Light Radius + Subtle Class Rim
    addLight(p.x, p.y, world.zone === 'town' ? 8.2 : 9.6, '#ffd7a3', world.zone === 'town' ? 0.72 : 0.96, 1, -24);
    addLight(p.x, p.y, 4.2, CLASS_DEFS[session.classId]?.color || '#3bf0ff', 0.24, -1, -26);

    // 2. Static Braziers & Pillars
    if (world.lights) {
      for (let i = 0; i < world.lights.length; i++) {
        const lt = world.lights[i];
        const tx = Math.floor(lt.x);
        const ty = Math.floor(lt.y);
        if (world.zone === 'dungeon' && !world.explored[ty]?.[tx]) continue;
        addLight(lt.x, lt.y, lt.radius, lt.color, lt.intensity, i + 2, -28);
      }
    }

    // 3. Stations, Portals & Shrines
    for (const st of world.stations) {
      const tx = Math.floor(st.x);
      const ty = Math.floor(st.y);
      if (world.zone === 'dungeon' && !world.explored[ty]?.[tx]) continue;
      const rad = st.kind === 'dungeon-gate' ? 7.4 : st.kind === 'town-portal' ? 5.6 : 5.0;
      addLight(st.x, st.y, rad, st.color, st.kind === 'dungeon-gate' ? 0.95 : 0.72, 5, -30);
    }

    // 4. Live Projectiles, AoE Spells & High-Rarity Loot Beams
    for (const pr of session.projectiles) {
      addLight(pr.x, pr.y, pr.kind === 'supernova' ? 4.4 : 2.3, pr.color, 0.58, -1, -18);
    }
    for (const z of session.zones) {
      addLight(z.x, z.y, z.radius * 1.25, z.color, 0.56, -1, -10);
    }
    for (const l of world.groundLoot) {
      if (l.kind === 'item' && l.item.rarity >= 2) {
        addLight(l.x, l.y, 2.2 + l.item.rarity * 0.45, RARITIES[l.item.rarity].color, 0.48, -1, -16);
      }
    }
    g.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(lc, 0, 0, this.width, this.height);
    ctx.restore();
  }

  drawPostLightEffects(ctx, session, t, bloomQueue) {
    const hw = this.halfW;

    // 1. Directional Weapon Slashes, Dash Trails & Orbital Sun-Smite Pillars
    if (session.slashes) {
      for (const sl of session.slashes) {
        const alpha = Math.max(0, sl.life / sl.maxLife);
        const sx = this.worldToScreenX(sl.x, sl.y);
        const sy = this.worldToScreenY(sl.x, sl.y) - hw * 0.52;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = alpha;

        if (sl.kind === 'cleave' || sl.kind === 'hammer') {
          const sdx = (sl.dx - sl.dy) * hw;
          const sdy = (sl.dx + sl.dy) * this.halfH;
          const ang = Math.atan2(sdy * 2, sdx);
          ctx.translate(sx, sy);
          ctx.scale(1, 0.58);
          ctx.rotate(ang);
          const r = sl.radius * hw;
          ctx.strokeStyle = sl.color;
          ctx.lineWidth = sl.kind === 'hammer' ? 11 : 8;
          ctx.beginPath();
          ctx.arc(0, 0, r, -1.05, 1.05);
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.96, -0.9, 0.9);
          ctx.stroke();
        } else if (sl.kind === 'dash' || sl.kind === 'blink') {
          const ex = this.worldToScreenX(sl.x2 ?? sl.x, sl.y2 ?? sl.y);
          const ey = this.worldToScreenY(sl.x2 ?? sl.x, sl.y2 ?? sl.y) - hw * 0.52;
          ctx.strokeStyle = sl.color;
          ctx.lineWidth = sl.kind === 'dash' ? 12 : 7;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.stroke();
        } else if (sl.kind === 'smite') {
          const gy = sy + hw * 0.52;
          const pilW = hw * 1.15 * (0.6 + alpha * 0.5);
          const g = ctx.createLinearGradient(sx - pilW, 0, sx + pilW, 0);
          g.addColorStop(0, 'rgba(255, 190, 59, 0)');
          g.addColorStop(0.5, 'rgba(255, 244, 185, 0.92)');
          g.addColorStop(1, 'rgba(255, 190, 59, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(sx - pilW, gy - hw * 8, pilW * 2, hw * 8);
        } else if (sl.kind === 'xslash' || sl.kind === 'judgementcut') {
          ctx.translate(sx, sy);
          const r = sl.radius * hw * 0.85;
          ctx.strokeStyle = sl.color;
          ctx.lineWidth = sl.kind === 'judgementcut' ? 5 : 7;
          const cuts = sl.kind === 'judgementcut' ? 5 : 2;
          for (let c = 0; c < cuts; c++) {
            const a = (c * Math.PI) / cuts + 0.6;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * -r, Math.sin(a) * -r * 0.65);
            ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.65);
            ctx.stroke();
          }
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 0.88, r * 0.52, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (sl.kind === 'slam') {
          ctx.translate(sx, sy + hw * 0.5);
          ctx.scale(1, 0.5);
          const r = sl.radius * hw * (1.15 - alpha * 0.45);
          ctx.strokeStyle = sl.color;
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
        } else if (sl.kind === 'muzzle') {
          const r = 13 * alpha;
          ctx.fillStyle = sl.color;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(sx - r, sy);
          ctx.lineTo(sx + r, sy);
          ctx.moveTo(sx, sy - r);
          ctx.lineTo(sx, sy + r);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // 2. Bloom Queue Items: Flames, Ghost-Rail Beams, Player Auras & Diablo Loot Beams
    for (const b of bloomQueue) {
      if (b.kind === 'flame') {
        this.drawFlamePlume(ctx, b.sx, b.sy, b.scale, t, b.seed, b.core, b.mid);
      } else if (b.kind === 'shrine-glow') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(b.sx, b.sy, 2, b.sx, b.sy, b.r);
        g.addColorStop(0, b.color + '88');
        g.addColorStop(1, b.color + '00');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.sx, b.sy, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (b.kind === 'railbeam') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = b.z.color;
        ctx.lineWidth = 14;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(b.zx, b.zy - hw * 0.5);
        ctx.lineTo(b.ex, b.ey - hw * 0.5);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.95;
        ctx.stroke();
        ctx.restore();
      } else if (b.kind === 'player-aura') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        if (b.whirlwind) {
          ctx.translate(b.sx, b.sy - hw * 0.45);
          ctx.scale(1, 0.5);
          for (let k = 0; k < 3; k++) {
            ctx.strokeStyle = k === 0 ? '#ffffff' : k === 1 ? '#3bf0ff' : '#ff2e7e';
            ctx.lineWidth = 5 - k;
            const a0 = b.t * 16 + k * 2.1;
            ctx.beginPath();
            ctx.arc(0, 0, b.r * (0.78 + k * 0.1), a0, a0 + Math.PI * 1.35);
            ctx.stroke();
          }
        } else {
          ctx.strokeStyle = b.radiant ? 'rgba(255, 200, 75, 0.82)' : 'rgba(78, 242, 255, 0.55)';
          ctx.fillStyle = b.radiant ? 'rgba(255, 190, 59, 0.14)' : 'rgba(78, 242, 255, 0.08)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(b.sx, b.sy, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      } else if (b.kind === 'loot-beam' && b.rInfo.beam) {
        const rarity = b.item.rarity;
        const beamH = 58 + rarity * 24;
        const beamW = 5 + rarity * 2.5;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createLinearGradient(b.sx, b.sy, b.sx, b.sy - beamH);
        grad.addColorStop(0, b.rInfo.color);
        grad.addColorStop(0.45, b.rInfo.beam + '88');
        grad.addColorStop(1, b.rInfo.color + '00');
        ctx.fillStyle = grad;
        ctx.fillRect(b.sx - beamW * 0.5, b.sy - beamH, beamW, beamH);

        // Bright thin inner core
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.fillRect(b.sx - 1, b.sy - beamH * 0.75, 2, beamH * 0.75);
        ctx.restore();
      }
    }

    // 3. Elevated Projectiles & Sparks
    const elev = hw * 0.52;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const pr of session.projectiles) {
      const sx = this.worldToScreenX(pr.x, pr.y);
      const sy = this.worldToScreenY(pr.x, pr.y) - elev;
      const tailX = this.worldToScreenX(pr.x - pr.vx * 0.035, pr.y - pr.vy * 0.035);
      const tailY = this.worldToScreenY(pr.x - pr.vx * 0.035, pr.y - pr.vy * 0.035) - elev;
      const rad = Math.max(5, pr.radius * hw * 0.75);

      ctx.strokeStyle = pr.color;
      ctx.lineWidth = rad * 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(sx, sy);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(sx, sy, rad * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const ep of session.enemyProjectiles) {
      const sx = this.worldToScreenX(ep.x, ep.y);
      const sy = this.worldToScreenY(ep.x, ep.y) - elev * 0.9;
      ctx.fillStyle = ep.color;
      ctx.beginPath();
      ctx.arc(sx, sy, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff5e0';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const pt of session.particles) {
      const sx = this.worldToScreenX(pt.x, pt.y);
      const sy = this.worldToScreenY(pt.x, pt.y) - (pt.z !== undefined ? pt.z * hw * 0.72 : elev * 0.65);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(sx, sy, pt.size * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }

    if (session.fx) {
      for (const fx of session.fx) {
        const alpha = Math.max(0, Math.min(1, fx.life / (fx.maxLife || 0.4)));
        if (fx.kind === 'lightning') {
          const x1 = this.worldToScreenX(fx.x1, fx.y1);
          const y1 = this.worldToScreenY(fx.x1, fx.y1) - elev;
          const x2 = this.worldToScreenX(fx.x2, fx.y2);
          const y2 = this.worldToScreenY(fx.x2, fx.y2) - elev;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          for (let s = 1; s < 5; s++) {
            const u = s / 5;
            const j = Math.sin(t * 60 + s * 2.7) * 6;
            ctx.lineTo(x1 + (x2 - x1) * u + j, y1 + (y2 - y1) * u - j * 0.5);
          }
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        } else if (fx.kind === 'shockwave') {
          const sx = this.worldToScreenX(fx.x, fx.y);
          const sy = this.worldToScreenY(fx.x, fx.y);
          const prg = 1 - alpha;
          const rx = fx.radius * hw * (0.25 + prg * 0.8);
          ctx.save();
          ctx.translate(sx, sy);
          ctx.scale(1, 0.5);
          ctx.globalAlpha = alpha * 0.85;
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(0, 0, rx, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (fx.kind === 'impact') {
          const sx = this.worldToScreenX(fx.x, fx.y);
          const sy = this.worldToScreenY(fx.x, fx.y) - elev;
          const r = (fx.crit ? 19 : 12) * (0.6 + (1 - alpha) * 0.6);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = fx.color || '#ffffff';
          ctx.lineWidth = fx.crit ? 3.2 : 2.0;
          for (let sp = 0; sp < 4; sp++) {
            const a = (sp * Math.PI) / 4;
            const len = sp % 2 === 0 ? r : r * 0.72;
            ctx.beginPath();
            ctx.moveTo(sx - Math.cos(a) * len, sy - Math.sin(a) * len);
            ctx.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);
            ctx.stroke();
          }
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(sx, sy, fx.crit ? 4.2 : 2.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }
    ctx.restore();

    // 4. Crisp Monster Health Bars, Loot Nameplates & Landmark Plates (above darkness)
    for (const b of bloomQueue) {
      if (b.kind === 'monster-bar') {
        const m = b.m;
        const bw = m.rank >= 3 ? 68 : m.rank === 2 ? 48 : 34;
        const bh = m.rank >= 3 ? 6 : 4.5;
        ctx.save();
        ctx.fillStyle = 'rgba(6, 7, 12, 0.88)';
        ctx.fillRect(b.sx - bw * 0.5 - 1, b.sy - 1, bw + 2, bh + 2);
        if (m.id === this.currentTargetId) {
          ctx.strokeStyle = '#ffd86b';
          ctx.lineWidth = 1.6;
          ctx.strokeRect(b.sx - bw * 0.5 - 1.5, b.sy - 1.5, bw + 3, bh + 3);
        }
        ctx.fillStyle = m.rank >= 3 ? '#ff6a29' : m.rank === 2 ? '#e3b341' : '#c92a42';
        ctx.fillRect(b.sx - bw * 0.5, b.sy, bw * Math.max(0, m.hp / m.maxHp), bh);
        if (m.hexStacks > 0) {
          ctx.fillStyle = '#c47aff';
          for (let hIdx = 0; hIdx < m.hexStacks; hIdx++) {
            ctx.fillRect(b.sx - 8 + hIdx * 6, b.sy - 6, 4, 4);
          }
        }
        ctx.restore();
      } else if (b.kind === 'loot-beam' && b.showTag) {
        const tag = itemName(b.item);
        ctx.save();
        ctx.font = '700 10.5px "DM Sans", system-ui, sans-serif';
        ctx.textAlign = 'center';
        const tw = ctx.measureText(tag).width + 14;
        const ty = b.sy + 10;
        ctx.fillStyle = 'rgba(8, 9, 15, 0.92)';
        ctx.fillRect(b.sx - tw * 0.5, ty, tw, 17);
        ctx.strokeStyle = b.rInfo.color;
        ctx.lineWidth = 1.1;
        ctx.strokeRect(b.sx - tw * 0.5, ty, tw, 17);
        ctx.fillStyle = b.rInfo.color;
        ctx.fillText(tag, b.sx, ty + 12);
        ctx.restore();
      } else if (b.kind === 'label') {
        if (b.sy < 18 || b.sy > this.height - 24 || b.sx < -80 || b.sx > this.width + 80) continue;
        ctx.save();
        ctx.font = '800 11px "Barlow", system-ui, sans-serif';
        ctx.textAlign = 'center';
        const mainW = ctx.measureText(b.text).width + 18;
        let subW = 0;
        if (b.sub) {
          ctx.font = '600 9.5px "DM Sans", system-ui, sans-serif';
          subW = ctx.measureText(b.sub).width + 16;
          ctx.font = '800 11px "Barlow", system-ui, sans-serif';
        }
        const tw = Math.max(mainW, subW);
        const boxH = b.sub ? 30 : 19;
        const bx = Math.max(8, Math.min(this.width - tw - 8, b.sx - tw * 0.5));
        const by = Math.max(52, Math.min(this.height - boxH - 96, b.sy - boxH));
        const cx = bx + tw * 0.5;
        ctx.fillStyle = b.highlight ? 'rgba(18, 16, 26, 0.94)' : 'rgba(8, 10, 18, 0.86)';
        ctx.fillRect(bx, by, tw, boxH);
        ctx.strokeStyle = b.highlight ? '#ffd147' : b.color + '99';
        ctx.lineWidth = b.highlight ? 1.6 : 1;
        ctx.strokeRect(bx, by, tw, boxH);
        ctx.fillStyle = '#f5efe2';
        ctx.fillText(b.text, cx, by + 13);
        if (b.sub) {
          ctx.font = '600 9.5px "DM Sans", system-ui, sans-serif';
          ctx.fillStyle = b.highlight ? '#ffd147' : '#b8c0d4';
          ctx.fillText(b.sub, cx, by + 25);
        }
        ctx.restore();
      }
    }

    // 5. Floating Combat Numbers & Sanctuary Notices
    for (const ft of session.texts) {
      const sx = this.worldToScreenX(ft.x, ft.y);
      const sy = this.worldToScreenY(ft.x, ft.y) - hw * 0.9;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, ft.life / (ft.maxLife * 0.48)));
      ctx.font = ft.big ? '800 13.5px "Barlow", system-ui, sans-serif' : '700 11.5px "Barlow", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#04050a';
      ctx.fillText(ft.text, sx + 1.5, sy + 1.5);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, sx, sy);
      ctx.restore();
    }
  }

  drawMinimap(ctx, session, viewW, viewH = 720, expanded = false) {
    const world = session.world;
    const scale = expanded
      ? Math.max(2.5, Math.min(8, Math.min(Math.max(200, Math.min(520, viewW - 36)) / world.width, Math.max(140, Math.min(340, viewH - 170)) / world.height)))
      : Math.max(2, Math.min(4, Math.floor(Math.min(152, Math.floor(viewW * 0.18)) / Math.max(world.width, world.height))));
    const mw = world.width * scale;
    const mh = world.height * scale;
    const ox = expanded ? Math.round((viewW - mw) * 0.5) : viewW - mw - 14;
    const oy = expanded ? Math.round(Math.max(54, (viewH - mh - 70) * 0.5)) : 56;
    this.minimapRect = expanded
      ? { x: ox - 12, y: oy - 26, w: mw + 24, h: mh + 44 }
      : { x: ox - 5, y: oy - 5, w: mw + 10, h: mh + 10 };

    ctx.save();
    ctx.fillStyle = expanded ? 'rgba(7, 8, 15, 0.88)' : 'rgba(9, 10, 16, 0.84)';
    ctx.strokeStyle = 'rgba(196, 152, 82, 0.72)';
    ctx.lineWidth = 1.5;
    if (expanded) {
      ctx.fillRect(ox - 12, oy - 26, mw + 24, mh + 44);
      ctx.strokeRect(ox - 12, oy - 26, mw + 24, mh + 44);
      ctx.font = '800 11px "Barlow", system-ui, sans-serif';
      ctx.fillStyle = '#f5dc9c';
      ctx.textAlign = 'left';
      ctx.fillText(world.zone === 'town' ? 'BASTION SANCTUM' : `FLOOR ${world.floor} · ${world.theme.name.toUpperCase()}`, ox - 4, oy - 10);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#a8b4cf';
      ctx.fillText('[TAB / TAP] CLOSE', ox + mw + 4, oy - 10);
    } else {
      ctx.fillRect(ox - 5, oy - 5, mw + 10, mh + 10);
      ctx.strokeRect(ox - 5, oy - 5, mw + 10, mh + 10);
    }

    for (let y = 0; y < world.height; y++) {
      for (let x = 0; x < world.width; x++) {
        if (!world.explored[y][x] || world.tiles[y][x] === 0) continue;
        ctx.fillStyle = world.tiles[y][x] === 3 ? '#c49852' : world.tiles[y][x] === 2 ? '#3b425c' : '#252b3d';
        ctx.fillRect(ox + x * scale, oy + y * scale, scale, scale);
      }
    }

    for (const m of world.monsters) {
      if (m.hp <= 0) continue;
      const mx = Math.floor(m.x);
      const my = Math.floor(m.y);
      if (!world.explored[my]?.[mx]) continue;
      ctx.fillStyle = m.rank >= 3 ? '#ff7b29' : m.rank === 2 ? '#ffd147' : '#e03c52';
      ctx.fillRect(ox + m.x * scale - 1.5, oy + m.y * scale - 1.5, 3, 3);
    }

    for (const st of world.stations) {
      const tx = Math.floor(st.x);
      const ty = Math.floor(st.y);
      if (world.zone === 'dungeon' && !world.explored[ty]?.[tx]) continue;
      ctx.fillStyle = st.color;
      ctx.fillRect(ox + st.x * scale - 2.5, oy + st.y * scale - 2.5, 5, 5);
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(ox + session.player.x * scale - 2.5, oy + session.player.y * scale - 2.5, 5, 5);
    ctx.restore();
  }
}
