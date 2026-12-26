import * as THREE from './vendor/three/0.180.0/three.module.min.js';
import { mulberry32 } from './asteroid.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, { repeat = false, srgb = true, anisotropy = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Fast Sobel height-canvas -> tangent-space RGB NormalMap DataTexture!
 * Produces crisp, chiseled 3D lighting far superior to legacy bump maps.
 */
function heightCanvasToNormalTexture(heightCanvas, strength = 2.6, repeat = true) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h * 4);
  const sample = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const nx = -dx;
      const ny = dy;
      const nz = 1.0;
      const inv = 1 / Math.hypot(nx, ny, nz);

      const idx = (y * w + x) * 4;
      out[idx] = Math.round((nx * inv * 0.5 + 0.5) * 255);
      out[idx + 1] = Math.round((ny * inv * 0.5 + 0.5) * 255);
      out[idx + 2] = Math.round((nz * inv * 0.5 + 0.5) * 255);
      out[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(out, w, h, THREE.RGBAFormat);
  tex.colorSpace = THREE.NoColorSpace;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates high-resolution (384x384) seamless PBR rock albedo, height/bump & tangent-space normal maps.
 */
function buildRockPair({ base, hi, lo, vein = null, seed = 101, strata = true, metallic = false, crystalline = false }) {
  const size = 384;
  const rand = mulberry32(seed);
  const cMap = makeCanvas(size, size);
  const bMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  const bctx = bMap.getContext('2d');

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // 1. Deep organic geological strata & undulating sediment waves
  if (strata) {
    for (let i = 0; i < 24; i++) {
      const y0 = rand() * size;
      const h = 5 + rand() * 18;
      const amp = 4 + rand() * 10;
      const phase = rand() * Math.PI * 2;
      ctx.fillStyle = i % 2 ? hi : lo;
      ctx.globalAlpha = 0.14 + rand() * 0.16;
      bctx.fillStyle = i % 2 ? '#a4a4a4' : '#5c5c5c';
      bctx.globalAlpha = 0.28;
      ctx.beginPath();
      bctx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const yy = y0 + Math.sin((x / size) * Math.PI * 2 + phase) * amp;
        if (x === 0) {
          ctx.moveTo(x, yy);
          bctx.moveTo(x, yy);
        } else {
          ctx.lineTo(x, yy);
          bctx.lineTo(x, yy);
        }
      }
      for (let x = size; x >= 0; x -= 16) {
        const yy = y0 + h + Math.sin((x / size) * Math.PI * 2 + phase) * amp;
        ctx.lineTo(x, yy);
        bctx.lineTo(x, yy);
      }
      ctx.closePath();
      bctx.closePath();
      ctx.fill();
      bctx.fill();
    }
  }

  // 2. Chiseled angular Voronoi-like rock plates & crags (seamless edge wrap)
  const chipCount = crystalline ? 210 : 185;
  for (let i = 0; i < chipCount; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 30;
    const isLight = rand() > 0.44;
    const sides = crystalline ? 4 + Math.floor(rand() * 3) : 5 + Math.floor(rand() * 4);
    const pts = [];
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2 + rand() * 0.35;
      const rad = r * (0.58 + rand() * 0.52);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const hVal = isLight ? Math.round(145 + rand() * 85) : Math.round(35 + rand() * 65);
    const hHex = `rgb(${hVal},${hVal},${hVal})`;

    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox + r < 0 || x + ox - r > size || y + oy + r < 0 || y + oy - r > size) continue;
        ctx.beginPath();
        bctx.beginPath();
        pts.forEach(([px, py], idx) => {
          if (idx === 0) {
            ctx.moveTo(x + ox + px, y + oy + py);
            bctx.moveTo(x + ox + px, y + oy + py);
          } else {
            ctx.lineTo(x + ox + px, y + oy + py);
            bctx.lineTo(x + ox + px, y + oy + py);
          }
        });
        ctx.closePath();
        bctx.closePath();
        ctx.globalAlpha = 0.16 + rand() * 0.24;
        ctx.fillStyle = isLight ? hi : lo;
        ctx.fill();
        ctx.globalAlpha = 0.22;
        ctx.strokeStyle = lo;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        bctx.globalAlpha = 0.42;
        bctx.fillStyle = hHex;
        bctx.fill();
      }
    }
  }

  // 3. Deep chiseled fracture crevices & glowing mineral micro-veins
  for (let i = 0; i < 32; i++) {
    let x = rand() * size;
    let y = rand() * size;
    const isVein = !!(vein && i < 12);
    ctx.globalAlpha = isVein ? 0.82 : 0.58;
    ctx.strokeStyle = isVein ? vein : lo;
    ctx.lineWidth = isVein ? 2.6 : 1.6;
    bctx.globalAlpha = 0.85;
    bctx.strokeStyle = isVein ? '#dedede' : '#181818';
    bctx.lineWidth = isVein ? 2.4 : 2.8;
    ctx.beginPath();
    bctx.beginPath();
    ctx.moveTo(x, y);
    bctx.moveTo(x, y);
    for (let step = 0; step < 6; step++) {
      x += (rand() - 0.5) * 56;
      y += (rand() - 0.5) * 56;
      ctx.lineTo(x, y);
      bctx.lineTo(x, y);
    }
    ctx.stroke();
    bctx.stroke();
  }

  // 4. Fine crystalline mica glints & brushed metallic grain
  for (let i = 0; i < 800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = metallic ? 5 + rand() * 18 : 1.5 + rand() * 3.0;
    const h = 1.5 + rand() * 2.5;
    const bright = rand() > 0.48;
    ctx.globalAlpha = metallic ? 0.14 : 0.22;
    ctx.fillStyle = bright ? hi : lo;
    ctx.fillRect(x, y, w, h);
    bctx.globalAlpha = 0.26;
    bctx.fillStyle = bright ? '#e8e8e8' : '#262626';
    bctx.fillRect(x, y, w, h);
  }
  ctx.globalAlpha = 1;
  bctx.globalAlpha = 1;

  return {
    map: finalizeTexture(cMap, { repeat: true, srgb: true }),
    bumpMap: finalizeTexture(bMap, { repeat: true, srgb: false }),
    normalMap: heightCanvasToNormalTexture(bMap, metallic ? 2.3 : 3.1, true),
  };
}

/**
 * Generates ornate ancient brass & glowing cyan-rune Precursor Vault Seal textures with normal map!
 */
function buildVaultSealTextures() {
  const size = 384;
  const cMap = makeCanvas(size, size);
  const bMap = makeCanvas(size, size);
  const eMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  const bctx = bMap.getContext('2d');
  const ectx = eMap.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#6a5538');
  g.addColorStop(0.5, '#3d3023');
  g.addColorStop(1, '#58462f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, size, size);

  // Heavy stepped bronze relief frames
  ctx.strokeStyle = '#e5b968';
  ctx.lineWidth = 18;
  ctx.strokeRect(18, 18, size - 36, size - 36);
  ctx.strokeStyle = '#9c783c';
  ctx.lineWidth = 8;
  ctx.strokeRect(42, 42, size - 84, size - 84);

  bctx.strokeStyle = '#f0f0f0';
  bctx.lineWidth = 18;
  bctx.strokeRect(18, 18, size - 36, size - 36);
  bctx.strokeStyle = '#303030';
  bctx.lineWidth = 10;
  bctx.strokeRect(36, 36, size - 72, size - 72);

  // Corner rivets
  for (const [rx, ry] of [[36, 36], [size - 36, 36], [36, size - 36], [size - 36, size - 36]]) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(rx, ry, 10, 0, Math.PI * 2);
    ctx.fill();
    bctx.fillStyle = '#ffffff';
    bctx.beginPath();
    bctx.arc(rx, ry, 10, 0, Math.PI * 2);
    bctx.fill();
  }

  // Radiant Precursor Glyph Seal
  const cx = size / 2;
  const cy = size / 2;
  for (const target of [ctx, ectx, bctx]) {
    target.save();
    target.translate(cx, cy);
    target.strokeStyle = target === bctx ? '#141414' : '#58fff0';
    target.lineWidth = target === ectx ? 10 : 8;
    if (target === ectx) {
      target.shadowColor = '#39ffe8';
      target.shadowBlur = 18;
    }
    target.beginPath();
    target.moveTo(0, -112);
    target.lineTo(112, 0);
    target.lineTo(0, 112);
    target.lineTo(-112, 0);
    target.closePath();
    target.stroke();

    target.beginPath();
    target.arc(0, 0, 62, 0, Math.PI * 2);
    target.stroke();

    target.beginPath();
    target.arc(0, 0, 26, 0, Math.PI * 2);
    target.stroke();

    target.beginPath();
    target.moveTo(-88, 0);
    target.lineTo(88, 0);
    target.moveTo(0, -88);
    target.lineTo(0, 88);
    target.stroke();
    target.restore();
  }

  return {
    map: finalizeTexture(cMap, { srgb: true }),
    bumpMap: finalizeTexture(bMap, { srgb: false }),
    normalMap: heightCanvasToNormalTexture(bMap, 3.2, false),
    emissiveMap: finalizeTexture(eMap, { srgb: true }),
  };
}

/**
 * Generates volatile glowing crimson-orange cracked Plasma Core textures with normal map!
 */
function buildPlasmaCoreTextures() {
  const size = 384;
  const cMap = makeCanvas(size, size);
  const bMap = makeCanvas(size, size);
  const eMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  const bctx = bMap.getContext('2d');
  const ectx = eMap.getContext('2d');

  ctx.fillStyle = '#2e131d';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, size, size);

  const mid = size / 2;
  const cg = ectx.createRadialGradient(mid, mid, 14, mid, mid, 165);
  cg.addColorStop(0, '#fff7c4');
  cg.addColorStop(0.28, '#ff4866');
  cg.addColorStop(0.72, '#9c112d');
  cg.addColorStop(1, '#000000');
  ectx.fillStyle = cg;
  ectx.fillRect(0, 0, size, size);

  ctx.fillStyle = '#ff4d68';
  ctx.beginPath();
  ctx.arc(mid, mid, 58, 0, Math.PI * 2);
  ctx.fill();

  const rays = 10;
  const rand = mulberry32(9912);
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + (rand() - 0.5) * 0.25;
    const x2 = mid + Math.cos(a) * 170;
    const y2 = mid + Math.sin(a) * 170;
    const mx = (mid + x2) / 2 + (rand() - 0.5) * 34;
    const my = (mid + y2) / 2 + (rand() - 0.5) * 34;

    for (const [t, col, w] of [[ctx, '#ff9858', 10], [ectx, '#ffe08a', 8], [bctx, '#181818', 12]]) {
      t.strokeStyle = col;
      t.lineWidth = w;
      t.beginPath();
      t.moveTo(mid, mid);
      t.lineTo(mx, my);
      t.lineTo(x2, y2);
      t.stroke();
    }
  }

  return {
    map: finalizeTexture(cMap, { srgb: true }),
    bumpMap: finalizeTexture(bMap, { srgb: false }),
    normalMap: heightCanvasToNormalTexture(bMap, 3.4, false),
    emissiveMap: finalizeTexture(eMap, { srgb: true }),
  };
}

/**
 * Riveted spacecraft ceramic/metal hull paneling albedo + normal map!
 */
function buildHullTextures() {
  const size = 512;
  const cMap = makeCanvas(size, size);
  const bMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  const bctx = bMap.getContext('2d');

  ctx.fillStyle = '#f5ead6';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);

  // Panel plate grid with subtle tonal variation & recessed seam grooves
  const cols = 4;
  const rows = 8;
  const cw = size / cols;
  const rh = size / rows;
  const rand = mulberry32(4412);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const shade = 236 + Math.floor((rand() - 0.5) * 18);
      ctx.fillStyle = `rgb(${shade}, ${shade - 8}, ${shade - 22})`;
      ctx.fillRect(c * cw + 2, r * rh + 2, cw - 4, rh - 4);

      bctx.strokeStyle = '#303030';
      bctx.lineWidth = 3;
      bctx.strokeRect(c * cw + 1.5, r * rh + 1.5, cw - 3, rh - 3);

      // Micro-rivets along plate corners
      for (const [ox, oy] of [[8, 8], [cw - 8, 8], [8, rh - 8], [cw - 8, rh - 8]]) {
        bctx.fillStyle = '#d4d4d4';
        bctx.beginPath();
        bctx.arc(c * cw + ox, r * rh + oy, 2.1, 0, Math.PI * 2);
        bctx.fill();
        ctx.fillStyle = 'rgba(70, 55, 42, 0.28)';
        ctx.beginPath();
        ctx.arc(c * cw + ox, r * rh + oy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  return {
    map: finalizeTexture(cMap, { repeat: true, srgb: true }),
    bump: finalizeTexture(bMap, { repeat: true, srgb: false }),
    normal: heightCanvasToNormalTexture(bMap, 2.2, true),
  };
}

/**
 * Illuminated Orbital Station Habitat Ring Windows & Photovoltaic Solar Grid textures!
 */
function buildStationTextures() {
  // 1. Habitat wheel windows (albedo + glowing cabin windows emissive + normal)
  const w = 512;
  const h = 128;
  const cMap = makeCanvas(w, h);
  const eMap = makeCanvas(w, h);
  const bMap = makeCanvas(w, h);
  const ctx = cMap.getContext('2d');
  const ectx = eMap.getContext('2d');
  const bctx = bMap.getContext('2d');

  ctx.fillStyle = '#b5894c';
  ctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, w, h);

  const rand = mulberry32(7751);
  for (let x = 0; x < w; x += 32) {
    ctx.strokeStyle = 'rgba(35, 24, 16, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 1, 2, 30, h - 4);
    bctx.strokeStyle = '#363636';
    bctx.lineWidth = 3;
    bctx.strokeRect(x + 1, 2, 30, h - 4);
  }
  // 3 rows of glowing orbital habitat windows!
  for (const wy of [26, 60, 94]) {
    for (let wx = 6; wx < w - 6; wx += 12) {
      if (rand() < 0.2) continue;
      const warm = rand() > 0.28;
      const col = warm ? '#ffe6a3' : '#78f2ff';
      ctx.fillStyle = col;
      ctx.fillRect(wx, wy, 7, 10);
      ectx.fillStyle = col;
      ectx.fillRect(wx, wy, 7, 10);
      bctx.fillStyle = '#303030';
      bctx.fillRect(wx, wy, 7, 10);
    }
  }

  // 2. Solar wing cell grid
  const sw = 256;
  const sh = 128;
  const sMap = makeCanvas(sw, sh);
  const sbMap = makeCanvas(sw, sh);
  const sctx = sMap.getContext('2d');
  const sbctx = sbMap.getContext('2d');
  const sg = sctx.createLinearGradient(0, 0, sw, sh);
  sg.addColorStop(0, '#102c54');
  sg.addColorStop(0.5, '#1b4f8c');
  sg.addColorStop(1, '#0d2547');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, sw, sh);
  sbctx.fillStyle = '#909090';
  sbctx.fillRect(0, 0, sw, sh);

  sctx.strokeStyle = '#6ec4ff';
  sctx.lineWidth = 1.4;
  sbctx.strokeStyle = '#383838';
  sbctx.lineWidth = 2;
  for (let x = 0; x <= sw; x += 16) {
    sctx.beginPath(); sctx.moveTo(x, 0); sctx.lineTo(x, sh); sctx.stroke();
    sbctx.beginPath(); sbctx.moveTo(x, 0); sbctx.lineTo(x, sh); sbctx.stroke();
  }
  for (let y = 0; y <= sh; y += 16) {
    sctx.beginPath(); sctx.moveTo(0, y); sctx.lineTo(sw, y); sctx.stroke();
    sbctx.beginPath(); sbctx.moveTo(0, y); sbctx.lineTo(sw, y); sbctx.stroke();
  }
  // Golden busbars
  sctx.fillStyle = '#e6b455';
  sctx.fillRect(0, sh / 2 - 2, sw, 4);

  return {
    windowMap: finalizeTexture(cMap, { repeat: true, srgb: true }),
    windowEmissive: finalizeTexture(eMap, { repeat: true, srgb: true }),
    windowNormal: heightCanvasToNormalTexture(bMap, 2.4, true),
    solarMap: finalizeTexture(sMap, { repeat: true, srgb: true }),
    solarNormal: heightCanvasToNormalTexture(sbMap, 2.0, true),
  };
}

/**
 * High-res 1024x512 Saturnian Gas Giant with turbulent atmospheric jet streams & Great Storm Eye!
 */
function buildPlanetTexture() {
  const w = 1024;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const bands = [
    [0.00, '#1e2742'], [0.10, '#3e5d7a'], [0.18, '#7ea8b8'], [0.26, '#d9b589'],
    [0.34, '#b87d52'], [0.42, '#f0d5ad'], [0.50, '#c99364'], [0.58, '#7d5a4f'],
    [0.67, '#d9ae82'], [0.76, '#588296'], [0.86, '#334869'], [1.00, '#192038'],
  ];
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [stop, col] of bands) g.addColorStop(stop, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const rand = mulberry32(55123);
  // Turbulent swirling atmospheric eddies & shear waves
  for (let i = 0; i < 220; i++) {
    const y = rand() * h;
    const bh = 2 + rand() * 10;
    const amp = 2 + rand() * 8;
    const freq = 2 + Math.floor(rand() * 5);
    const ph = rand() * Math.PI * 2;
    ctx.globalAlpha = 0.08 + rand() * 0.16;
    ctx.fillStyle = rand() > 0.5 ? '#fff2dc' : '#24324f';
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const yy = y + Math.sin((x / w) * Math.PI * 2 * freq + ph) * amp;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    for (let x = w; x >= 0; x -= 16) {
      const yy = y + bh + Math.sin((x / w) * Math.PI * 2 * freq + ph) * amp;
      ctx.lineTo(x, yy);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Iconic Great Amber Storm Vortex
  ctx.save();
  ctx.translate(w * 0.62, h * 0.54);
  for (let r = 46; r > 4; r -= 5) {
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = r % 10 === 0 ? '#ffdfb8' : '#c96f44';
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.65, r * 0.85, 0.08, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  return finalizeTexture(c, { repeat: true, srgb: true });
}

/**
 * High-res 1024x1024 concentric ice-and-gold Planetary Ring with Cassini gap!
 */
function buildPlanetRingTexture() {
  const size = 1024;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const rand = mulberry32(31981);

  for (let r = 210; r < 495; r += 1.5) {
    // Cassini division gap
    if (r > 368 && r < 392) continue;
    if (r > 302 && r < 309) continue;
    const u = (r - 210) / 285;
    const edgeFade = Math.sin(u * Math.PI);
    const fine = 0.5 + 0.5 * Math.sin(r * 0.42) * Math.cos(r * 0.17 + rand() * 0.2);
    const alpha = Math.max(0, edgeFade * (0.18 + 0.62 * fine));
    ctx.strokeStyle = r > 392
      ? `rgba(176, 222, 245, ${alpha * 0.82})`
      : `rgba(244, 214, 168, ${alpha})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  return finalizeTexture(c, { srgb: true });
}

/**
 *Glowing molten fissure emissive texture for blazing outer Meteorites!
 */
function buildLavaCracksTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);
  const rand = mulberry32(6619);
  for (let i = 0; i < 28; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.strokeStyle = i % 3 === 0 ? '#ffd26e' : '#ff4d1c';
    ctx.shadowColor = '#ff5518';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 1.5 + rand() * 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += (rand() - 0.5) * 65;
      y += (rand() - 0.5) * 65;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  return finalizeTexture(c, { repeat: true, srgb: true });
}

/**
 * Crisp 256x256 circular starlight sprite with 4-point optical diffraction spikes and TRUE zero-alpha border (eliminates blocky square stars!).
 */
function buildStarSprite({ spikes = true } = {}) {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const mid = size / 2;

  const g = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid * 0.88);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.12, 'rgba(255, 252, 245, 0.92)');
  g.addColorStop(0.32, 'rgba(200, 235, 255, 0.34)');
  g.addColorStop(0.68, 'rgba(140, 200, 255, 0.05)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(mid, mid, mid * 0.88, 0, Math.PI * 2);
  ctx.fill();

  if (spikes) {
    for (const rot of [0, Math.PI / 2]) {
      ctx.save();
      ctx.translate(mid, mid);
      ctx.rotate(rot);
      const sg = ctx.createLinearGradient(-mid * 0.92, 0, mid * 0.92, 0);
      sg.addColorStop(0.0, 'rgba(255,255,255,0)');
      sg.addColorStop(0.42, 'rgba(255,255,255,0.45)');
      sg.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      sg.addColorStop(0.58, 'rgba(255,255,255,0.45)');
      sg.addColorStop(1.0, 'rgba(255,255,255,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(0, 0, mid * 0.92, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  return finalizeTexture(c, { srgb: true });
}

function buildGlowSprite() {
  return buildStarSprite({ spikes: false });
}

/**
 * Rich 2048x1024 Deep-Field Cosmic Nebula Tapestry with Spiral Galaxy, Dust Lanes & Pinpoint Star Clusters!
 */
function buildNebulaBackdrop() {
  const w = 2048;
  const h = 1024;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#040714');
  bg.addColorStop(0.35, '#0a1026');
  bg.addColorStop(0.7, '#0d0e24');
  bg.addColorStop(1, '#040612');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Volumetric multi-layered nebula clouds
  const clouds = [
    [0.22, 0.32, 620, 'rgba(132, 64, 212, 0.24)'],
    [0.28, 0.38, 380, 'rgba(225, 92, 178, 0.16)'],
    [0.74, 0.52, 700, 'rgba(28, 152, 196, 0.24)'],
    [0.68, 0.46, 410, 'rgba(82, 238, 218, 0.14)'],
    [0.52, 0.22, 520, 'rgba(238, 124, 56, 0.17)'],
    [0.15, 0.78, 540, 'rgba(44, 98, 206, 0.20)'],
    [0.86, 0.22, 460, 'rgba(196, 78, 162, 0.16)'],
  ];
  for (const [fx, fy, rad, col] of clouds) {
    const g = ctx.createRadialGradient(fx * w, fy * h, 12, fx * w, fy * h, rad);
    g.addColorStop(0, col);
    g.addColorStop(0.55, col.replace(/[\d.]+\)$/, '0.07)'));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Distant luminous Spiral Galaxy in upper-right quadrant!
  ctx.save();
  ctx.translate(w * 0.78, h * 0.26);
  ctx.rotate(-0.38);
  ctx.scale(1.6, 0.68);
  const galCore = ctx.createRadialGradient(0, 0, 2, 0, 0, 130);
  galCore.addColorStop(0, 'rgba(255, 244, 214, 0.85)');
  galCore.addColorStop(0.25, 'rgba(255, 204, 148, 0.38)');
  galCore.addColorStop(0.65, 'rgba(130, 178, 255, 0.12)');
  galCore.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = galCore;
  ctx.beginPath();
  ctx.arc(0, 0, 130, 0, Math.PI * 2);
  ctx.fill();
  const rand = mulberry32(98173);
  for (let arm = 0; arm < 2; arm++) {
    for (let i = 0; i < 180; i++) {
      const t = (i / 180) * 3.8;
      const r = 10 + t * 30 + (rand() - 0.5) * 14;
      const a = t + arm * Math.PI + (rand() - 0.5) * 0.25;
      ctx.fillStyle = rand() < 0.3 ? 'rgba(255,220,175,0.45)' : 'rgba(165,215,255,0.38)';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 0.8 + rand() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // 2,600 crisp deep-field pinpoint stars baked into the 2K skybox!
  for (let i = 0; i < 2600; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const bright = rand() < 0.06;
    const r = bright ? 1.5 + rand() * 1.1 : 0.45 + rand() * 0.85;
    ctx.globalAlpha = bright ? 0.85 + rand() * 0.15 : 0.2 + rand() * 0.65;
    ctx.fillStyle = rand() < 0.22 ? '#ffd9a8' : rand() < 0.48 ? '#9ee8ff' : '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, { srgb: true });
}

/**
 * Generates a procedural HDR PBR reflection environment map via PMREMGenerator
 * so metallic brass, gold visors, chrome pistons, rocket hulls & crystal facets gleam realistically!
 */
export function createCosmicEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1228);

  // Warm solar key light panel
  const sunPanel = new THREE.Mesh(
    new THREE.SphereGeometry(14, 16, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(4.5, 3.6, 2.5) }),
  );
  sunPanel.position.set(35, 28, 30);
  envScene.add(sunPanel);

  // Cyan nebula rim bounce panel
  const cyanPanel = new THREE.Mesh(
    new THREE.SphereGeometry(18, 16, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 2.4, 3.2) }),
  );
  cyanPanel.position.set(-38, -14, 22);
  envScene.add(cyanPanel);

  // Violet cosmic fill panel
  const violetPanel = new THREE.Mesh(
    new THREE.SphereGeometry(20, 16, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.8, 2.4) }),
  );
  violetPanel.position.set(0, -34, -28);
  envScene.add(violetPanel);

  // Warm horizon band for rich specular reflections on curved hulls & visors
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(42, 3.5, 10, 36),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.2, 0.9) }),
  );
  ring.rotation.x = Math.PI * 0.42;
  envScene.add(ring);

  const rt = pmrem.fromScene(envScene, 0.045);
  pmrem.dispose();
  return rt.texture;
}

let cached = null;
export function getTextures3D() {
  if (cached) return cached;
  const hull = buildHullTextures();
  const station = buildStationTextures();
  cached = {
    rock: {
      1: buildRockPair({ base: '#7d6658', hi: '#bf9f88', lo: '#42342c', seed: 101 }),
      2: buildRockPair({ base: '#4d556e', hi: '#8591b5', lo: '#252a38', seed: 202 }),
      3: buildRockPair({ base: '#58718f', hi: '#a9c7e8', lo: '#2b394d', seed: 303, metallic: true }),
      4: buildRockPair({ base: '#38244a', hi: '#775096', lo: '#190f24', vein: '#ff4f73', seed: 404, crystalline: true }),
      5: buildRockPair({ base: '#252047', hi: '#5f54a1', lo: '#100d24', vein: '#ffe885', seed: 505, crystalline: true }),
      7: buildRockPair({ base: '#202436', hi: '#3c445e', lo: '#0e111c', seed: 707, strata: false }),
      8: buildRockPair({ base: '#704938', hi: '#cf8a5b', lo: '#362017', vein: '#ffc45c', seed: 818, metallic: true }),
      9: buildRockPair({ base: '#3c296b', hi: '#8866db', lo: '#1b1136', vein: '#d49eff', seed: 919, crystalline: true }),
      10: buildRockPair({ base: '#245e70', hi: '#85e8f7', lo: '#102b36', vein: '#ffffff', seed: 1020, metallic: true, crystalline: true }),
    },
    cavernBack: buildRockPair({ base: '#171d33', hi: '#2b365c', lo: '#0a0e1c', seed: 808 }),
    vaultBack: buildRockPair({ base: '#362c42', hi: '#735d48', lo: '#1a1524', vein: '#ebc267', seed: 909 }),
    geodeBack: buildRockPair({ base: '#2d1a47', hi: '#7c42ab', lo: '#140b24', vein: '#ff94f2', seed: 955, crystalline: true }),
    vaultSeal: buildVaultSealTextures(),
    plasmaCore: buildPlasmaCoreTextures(),
    hullMap: hull.map,
    hullBump: hull.bump,
    hullNormal: hull.normal,
    stationWindowMap: station.windowMap,
    stationWindowEmissive: station.windowEmissive,
    stationWindowNormal: station.windowNormal,
    solarMap: station.solarMap,
    solarNormal: station.solarNormal,
    lavaCracks: buildLavaCracksTexture(),
    planet: buildPlanetTexture(),
    planetRing: buildPlanetRingTexture(),
    starSprite: buildStarSprite({ spikes: true }),
    glow: buildGlowSprite(),
    nebula: buildNebulaBackdrop(),
  };
  return cached;
}
