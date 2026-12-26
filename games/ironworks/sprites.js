// Ironworks — Procedural 2.5D Industrial Sprite & Icon Atlas Baker
// Generates richly textured terrain tiles, multi-stage mineral deposits, organic trees/boulders,
// and high-detail metallic/shaded iconography for every item, fluid, and machine.

import { ITEMS, FLUIDS } from './catalog.js';
import { BIOME, ORE_IRON, ORE_COPPER, ORE_COAL, ORE_STONE, ORE_OIL, mulberry32 } from './world.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

const BIOME_PALETTES = {
  [BIOME.WATER]:  { base: '#254352', mid: '#2f5466', hi: '#3f6c80', lo: '#1b3340' },
  [BIOME.SAND]:   { base: '#9e8863', mid: '#ad9670', hi: '#bfaa82', lo: '#826e4e' },
  [BIOME.STEPPE]: { base: '#846d4f', mid: '#917857', hi: '#a38965', lo: '#6b563c' },
  [BIOME.DESERT]: { base: '#966b4c', mid: '#a67958', hi: '#b88b69', lo: '#7a5439' },
  [BIOME.GRASS]:  { base: '#626b40', mid: '#6e7848', hi: '#7e8854', lo: '#4e5732' },
  [BIOME.GRAVEL]: { base: '#6c6961', mid: '#7a766d', hi: '#8c887e', lo: '#57544d' },
  [BIOME.PAVED]:  { base: '#6b6760', mid: '#78746c', hi: '#8c877d', lo: '#4d4a45' },
};

function bakeTerrainTile(biomeId, variant) {
  const S = 48;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const pal = BIOME_PALETTES[biomeId] || BIOME_PALETTES[BIOME.STEPPE];
  const rng = mulberry32((biomeId + 1) * 7919 + variant * 104729);

  ctx.fillStyle = pal.base;
  ctx.fillRect(0, 0, S, S);

  if (biomeId === BIOME.PAVED) {
    // Factorio-authentic worn industrial stone brick / concrete slabs
    const rows = 3;
    const cols = 2;
    const rw = S / cols;
    const rh = S / rows;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (rw / 2);
      for (let col = -1; col <= cols; col++) {
        const bx = col * rw + off;
        const by = r * rh;
        ctx.fillStyle = rng() > 0.5 ? pal.mid : pal.base;
        ctx.fillRect(bx + 1, by + 1, rw - 2, rh - 2);
        // Subtle bevel highlight top-left & shadow bottom-right
        ctx.fillStyle = 'rgba(255,245,225,0.09)';
        ctx.fillRect(bx + 1, by + 1, rw - 2, 2);
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(bx + 1, by + rh - 2, rw - 2, 1.5);
        ctx.strokeStyle = pal.lo;
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 0.5, by + 0.5, rw - 1, rh - 1);
      }
    }
    // Fine weathered grit speckles
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = rng() > 0.5 ? 'rgba(255,250,240,0.08)' : 'rgba(20,18,15,0.14)';
      ctx.fillRect(rng() * S, rng() * S, 2, 2);
    }
    return c;
  }

  if (biomeId === BIOME.WATER) {
    for (let i = 0; i < 16; i++) {
      const x = rng() * S;
      const y = rng() * S;
      ctx.fillStyle = rng() > 0.5 ? 'rgba(130,200,225,0.11)' : 'rgba(12,26,35,0.16)';
      ctx.fillRect(x, y, 7 + rng() * 11, 2);
    }
    return c;
  }

  // Organic soil grain & mottled earthy patches (kept soft inside tile to prevent visible seams)
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = rng() > 0.5 ? pal.mid : pal.lo;
    ctx.globalAlpha = 0.14 + rng() * 0.16;
    ctx.beginPath();
    ctx.ellipse(6 + rng() * (S - 12), 6 + rng() * (S - 12), 4 + rng() * 8, 2.5 + rng() * 5, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Fine pebbles, dust specks, dry grass tufts or subtle desert undulations
  for (let i = 0; i < 42; i++) {
    const x = 2 + rng() * (S - 4);
    const y = 2 + rng() * (S - 4);
    const sz = 1 + rng() * 2;
    ctx.fillStyle = rng() > 0.48 ? pal.lo : pal.hi;
    ctx.globalAlpha = 0.28 + rng() * 0.25;
    ctx.fillRect(x, y, sz, sz * 0.85);
  }
  ctx.globalAlpha = 1;

  if (biomeId === BIOME.GRASS && variant % 2 === 0) {
    ctx.strokeStyle = 'rgba(65,78,38,0.65)';
    ctx.lineWidth = 1.2;
    for (let t = 0; t < 4; t++) {
      const gx = 9 + rng() * (S - 18);
      const gy = 11 + rng() * (S - 18);
      ctx.beginPath();
      ctx.moveTo(gx, gy); ctx.lineTo(gx - 2.5, gy - 5);
      ctx.moveTo(gx, gy); ctx.lineTo(gx + 0.5, gy - 6);
      ctx.moveTo(gx, gy); ctx.lineTo(gx + 3, gy - 4.5);
      ctx.stroke();
    }
  } else if (biomeId === BIOME.DESERT) {
    // Soft seamless wind-carved sand patches (no hard edge seams)
    ctx.strokeStyle = 'rgba(225,182,130,0.12)';
    ctx.lineWidth = 1.2;
    for (let r = 0; r < 2; r++) {
      const ry = 12 + r * 20 + rng() * 6;
      const sx = 6 + rng() * 8;
      ctx.beginPath();
      ctx.moveTo(sx, ry);
      ctx.quadraticCurveTo(S * 0.5, ry + (rng() - 0.5) * 5, S - sx, ry);
      ctx.stroke();
    }
  } else if (biomeId === BIOME.STEPPE && variant === 3) {
    ctx.strokeStyle = 'rgba(60,44,28,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(12, 14); ctx.lineTo(23, 24); ctx.lineTo(35, 21);
    ctx.moveTo(23, 24); ctx.lineTo(21, 36);
    ctx.stroke();
  }
  return c;
}

function bakeOreSprite(oreId, stage, variant) {
  const S = 48;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(oreId * 1301 + stage * 313 + variant * 97);

  if (oreId === ORE_OIL) {
    // Iridescent dark crude oil pool fissure
    const g = ctx.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, 22);
    g.addColorStop(0, '#0a080d');
    g.addColorStop(0.55, '#191421');
    g.addColorStop(0.85, 'rgba(38,28,45,0.75)');
    g.addColorStop(1, 'rgba(20,16,24,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(S / 2, S / 2, 21, 16, 0.2, 0, Math.PI * 2);
    ctx.fill();
    // Oily rainbow sheen highlights
    ctx.strokeStyle = 'rgba(130,90,185,0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(S / 2 - 4, S / 2 - 2, 8, 0.2, 2.3);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(60,180,165,0.38)';
    ctx.beginPath();
    ctx.arc(S / 2 + 5, S / 2 + 2, 6, 3.3, 5.4);
    ctx.stroke();
    return c;
  }

  const styles = {
    [ORE_IRON]:   { dark: '#394854', mid: '#687f91', hi: '#a3bfd4', rim: '#232c34' },
    [ORE_COPPER]: { dark: '#753318', mid: '#c7642e', hi: '#f09c59', rim: '#451d0d' },
    [ORE_COAL]:   { dark: '#141517', mid: '#2c2f33', hi: '#4e535c', rim: '#090a0b' },
    [ORE_STONE]:  { dark: '#6e6451', mid: '#a89a7e', hi: '#d6cab0', rim: '#474033' },
  };
  const pal = styles[oreId] || styles[ORE_IRON];
  const clusters = 3 + stage * 2; // stage 0..3 -> 3..9 rock chunks

  for (let i = 0; i < clusters; i++) {
    const cx = 10 + rng() * (S - 20);
    const cy = 10 + rng() * (S - 20);
    const rx = 4 + rng() * 5.5;
    const ry = 3 + rng() * 4.5;
    // Cast oblique shadow
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(cx + 2, cy + 2.5, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    // Angular faceted mineral chunk
    ctx.fillStyle = pal.dark;
    ctx.beginPath();
    const sides = 5 + Math.floor(rng() * 3);
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2;
      const r = 0.75 + rng() * 0.45;
      const px = cx + Math.cos(a) * rx * r;
      const py = cy + Math.sin(a) * ry * r;
      if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal.rim;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Lit top-left facet
    ctx.fillStyle = pal.mid;
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.15, cy - ry * 0.2, rx * 0.65, ry * 0.55, -0.3, 0, Math.PI * 2);
    ctx.fill();
    // Specular glint
    ctx.fillStyle = pal.hi;
    ctx.fillRect(cx - rx * 0.35, cy - ry * 0.35, Math.max(1.5, rx * 0.38), Math.max(1.5, ry * 0.28));
  }
  return c;
}

function bakeTreeSprite(variant) {
  const S = 72;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(8801 + variant * 733);
  const cx = S / 2;
  const cy = S * 0.58;

  // Oblique cast canopy shadow
  ctx.fillStyle = 'rgba(15,12,8,0.34)';
  ctx.beginPath();
  ctx.ellipse(cx + 12, cy + 10, 18, 12, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Gnarled trunk
  ctx.fillStyle = '#4a3524';
  ctx.fillRect(cx - 3.5, cy - 8, 7, 16);
  ctx.fillStyle = '#634832';
  ctx.fillRect(cx - 2.5, cy - 8, 2.5, 14);

  // Layered muted Factorio-Nauvis olive/ochre foliage clusters
  const shades = variant % 2 === 0
    ? ['#344225', '#465731', '#5a6b3e', '#6f7e4d']
    : ['#4a4526', '#615931', '#786c3d', '#8c7d49'];
  const puffs = 11;
  for (let i = 0; i < puffs; i++) {
    const a = (i / puffs) * Math.PI * 2 + rng() * 0.4;
    const dist = i < 4 ? rng() * 6 : 6 + rng() * 10;
    const px = cx + Math.cos(a) * dist;
    const py = cy - 12 + Math.sin(a) * dist * 0.72;
    const rad = 7 + rng() * 6;
    ctx.fillStyle = shades[Math.min(3, Math.floor((1 - (py - (cy - 26)) / 28) * 3.2))];
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  return c;
}

function bakeRockSprite(variant) {
  const S = 52;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rng = mulberry32(3191 + variant * 521);
  const cx = S / 2;
  const cy = S * 0.56;

  ctx.fillStyle = 'rgba(0,0,0,0.36)';
  ctx.beginPath();
  ctx.ellipse(cx + 5, cy + 6, 17, 11, 0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#5c5850';
  ctx.beginPath();
  ctx.moveTo(cx - 15, cy + 5);
  ctx.lineTo(cx - 13, cy - 8);
  ctx.lineTo(cx - 3, cy - 15);
  ctx.lineTo(cx + 11, cy - 10);
  ctx.lineTo(cx + 16, cy + 3);
  ctx.lineTo(cx + 5, cy + 10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#33302b';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Lit upper rock planes
  ctx.fillStyle = '#857f73';
  ctx.beginPath();
  ctx.moveTo(cx - 12, cy - 7);
  ctx.lineTo(cx - 3, cy - 14);
  ctx.lineTo(cx + 8, cy - 8);
  ctx.lineTo(cx - 1, cy - 1);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#a39c8e';
  ctx.fillRect(cx - 6, cy - 11, 6, 3);
  return c;
}

// ============================================================
// HIGH-DETAIL 36×36 ITEM, FLUID & BUILDING ICON GENERATOR
// ============================================================

function drawGear(ctx, cx, cy, rOuter, rInner, teeth, fill, stroke = '#1c1a18') {
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? rOuter : rOuter * 0.76;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fillStyle = '#24211e';
  ctx.fill();
  ctx.stroke();
}

function drawVial(ctx, liquidColor, glowColor) {
  // Iconic glowing conical Erlenmeyer science flask!
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(18, 30, 11, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Glass body
  ctx.beginPath();
  ctx.moveTo(14, 6); ctx.lineTo(22, 6);
  ctx.lineTo(21, 13); ctx.lineTo(28, 27);
  ctx.quadraticCurveTo(29, 30, 25, 30);
  ctx.lineTo(11, 30);
  ctx.quadraticCurveTo(7, 30, 8, 27);
  ctx.lineTo(15, 13);
  ctx.closePath();
  ctx.fillStyle = 'rgba(200,225,240,0.22)';
  ctx.fill();
  ctx.strokeStyle = '#9bb0be';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // Glowing chemical liquid
  ctx.beginPath();
  ctx.moveTo(12.5, 19); ctx.lineTo(23.5, 19);
  ctx.lineTo(27, 27); ctx.quadraticCurveTo(27.5, 29, 24.5, 29);
  ctx.lineTo(11.5, 29); ctx.quadraticCurveTo(8.5, 29, 9, 27);
  ctx.closePath();
  ctx.fillStyle = liquidColor;
  ctx.fill();
  // Meniscus & specular sheen
  ctx.fillStyle = glowColor;
  ctx.fillRect(13, 19, 10, 2);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(11.5, 21, 2.2, 6);
  // Cork/rim
  ctx.fillStyle = '#c4a882';
  ctx.fillRect(13.5, 4.5, 9, 2.5);
  ctx.restore();
}

function drawPlate(ctx, main, hi, dark, layers = 1) {
  for (let l = layers - 1; l >= 0; l--) {
    const oy = l * 3;
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(7, 14 + oy); ctx.lineTo(24, 9 + oy); ctx.lineTo(30, 20 + oy); ctx.lineTo(13, 26 + oy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.moveTo(7, 12 + oy); ctx.lineTo(24, 7 + oy); ctx.lineTo(30, 18 + oy); ctx.lineTo(13, 24 + oy);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1d1b19';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.strokeStyle = hi;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(10, 13 + oy); ctx.lineTo(23, 9.5 + oy);
    ctx.stroke();
  }
}

function drawCircuit(ctx, pcbColor, traceColor, chipColor) {
  ctx.fillStyle = '#181614';
  ctx.fillRect(6, 7, 24, 22);
  ctx.fillStyle = pcbColor;
  ctx.fillRect(7, 8, 22, 20);
  // Gold/copper PCB traces
  ctx.strokeStyle = traceColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(9, 12); ctx.lineTo(15, 12); ctx.lineTo(15, 18);
  ctx.moveTo(27, 14); ctx.lineTo(21, 14); ctx.lineTo(21, 23);
  ctx.moveTo(10, 24); ctx.lineTo(17, 24);
  ctx.stroke();
  // Silicon IC chips
  ctx.fillStyle = chipColor;
  ctx.fillRect(12, 13, 10, 9);
  ctx.strokeStyle = '#d4b26a';
  ctx.lineWidth = 1;
  ctx.strokeRect(12, 13, 10, 9);
  // Edge pins
  ctx.fillStyle = '#e6bd5c';
  for (let i = 0; i < 4; i++) ctx.fillRect(9 + i * 5, 27, 3, 2);
}

function bakeItemIcon(id) {
  const S = 36;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const item = ITEMS[id];
  const fluid = FLUIDS[id];

  if (fluid) {
    // Fluid droplet icon
    ctx.beginPath();
    ctx.moveTo(18, 5);
    ctx.bezierCurveTo(28, 16, 29, 25, 18, 31);
    ctx.bezierCurveTo(7, 25, 8, 16, 18, 5);
    ctx.fillStyle = fluid.color;
    ctx.fill();
    ctx.strokeStyle = '#181614';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = fluid.glow;
    ctx.beginPath();
    ctx.ellipse(14.5, 20, 2.5, 4.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    return c;
  }

  // Specific iconic illustrations for every item & building
  if (id === 'iron_ore' || id === 'copper_ore' || id === 'coal' || id === 'stone') {
    const pal = {
      iron_ore: ['#4a5d6e', '#7892a6', '#b5cde0'],
      copper_ore: ['#7a3418', '#cf6e35', '#f2a463'],
      coal: ['#16171a', '#2e3138', '#525763'],
      stone: ['#6e6655', '#b0a285', '#dbd0b8'],
    }[id];
    const pts = [[12, 22, 8], [22, 20, 9], [16, 13, 8], [24, 25, 6]];
    for (const [x, y, r] of pts) {
      ctx.fillStyle = pal[0];
      ctx.beginPath(); ctx.arc(x + 1, y + 1.5, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal[1];
      ctx.beginPath(); ctx.arc(x, y, r * 0.88, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal[2];
      ctx.fillRect(x - r * 0.4, y - r * 0.4, r * 0.5, r * 0.35);
    }
    return c;
  }

  if (id === 'timber') {
    ctx.fillStyle = '#5c3c20'; ctx.fillRect(6, 15, 22, 7);
    ctx.fillStyle = '#8f6239'; ctx.fillRect(8, 10, 21, 7);
    ctx.fillStyle = '#b07c4a'; ctx.fillRect(8, 10, 21, 2.5);
    ctx.fillStyle = '#d9b584'; ctx.beginPath(); ctx.arc(28, 13.5, 3.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c49b66'; ctx.beginPath(); ctx.arc(27, 18.5, 3.3, 0, Math.PI * 2); ctx.fill();
    return c;
  }

  if (id === 'iron_plate') { drawPlate(ctx, '#a6b5c2', '#dce8f2', '#5b6773', 1); return c; }
  if (id === 'copper_plate') { drawPlate(ctx, '#db8046', '#f7b279', '#8a441e', 1); return c; }
  if (id === 'steel_plate') { drawPlate(ctx, '#738291', '#b4c4d4', '#3d4752', 2); return c; }
  if (id === 'stone_brick') {
    ctx.fillStyle = '#59544b'; ctx.fillRect(6, 13, 24, 14);
    ctx.fillStyle = '#a39b8c'; ctx.fillRect(6, 10, 24, 12);
    ctx.fillStyle = '#c2baa8'; ctx.fillRect(7, 11, 22, 3);
    ctx.strokeStyle = '#292622'; ctx.lineWidth = 1.4; ctx.strokeRect(6, 10, 24, 15);
    return c;
  }
  if (id === 'iron_gear') { drawGear(ctx, 18, 18, 13, 5, 8, '#95a1ad'); return c; }
  if (id === 'copper_cable') {
    ctx.strokeStyle = '#d97838'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(18, 18, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#f2a968'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(18, 18, 7, 0.4, Math.PI * 1.9); ctx.stroke();
    return c;
  }
  if (id === 'iron_stick') {
    ctx.strokeStyle = '#b4c0cc'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(8, 28); ctx.lineTo(28, 8); ctx.stroke();
    ctx.strokeStyle = '#e6eff7'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(10, 26); ctx.lineTo(26, 10); ctx.stroke();
    return c;
  }
  if (id === 'pipe' || id === 'pipe_ent' || id === 'ug_pipe') {
    ctx.fillStyle = '#55606b'; ctx.fillRect(5, 13, 26, 10);
    ctx.fillStyle = '#8795a3'; ctx.fillRect(6, 14, 24, 4);
    ctx.fillStyle = '#404852'; ctx.fillRect(5, 11, 4, 14); ctx.fillRect(27, 11, 4, 14);
    if (id === 'ug_pipe') {
      ctx.fillStyle = '#e3a832'; ctx.fillRect(13, 21, 10, 6);
    }
    return c;
  }
  if (id === 'green_circuit') { drawCircuit(ctx, '#38993b', '#e0a048', '#222426'); return c; }
  if (id === 'red_circuit') { drawCircuit(ctx, '#b8372e', '#e8b954', '#1d1f21'); return c; }
  if (id === 'blue_circuit') { drawCircuit(ctx, '#2963ba', '#6cd9ff', '#141924'); return c; }

  if (id === 'plastic_bar') { drawPlate(ctx, '#e1e4e8', '#ffffff', '#9aa0a8', 2); return c; }
  if (id === 'sulfur') {
    ctx.fillStyle = '#d9c72b'; ctx.beginPath();
    ctx.moveTo(18, 6); ctx.lineTo(29, 17); ctx.lineTo(24, 29); ctx.lineTo(10, 28); ctx.lineTo(7, 16);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff582'; ctx.fillRect(14, 11, 6, 6);
    return c;
  }
  if (id === 'battery') {
    ctx.fillStyle = '#2d353d'; ctx.fillRect(9, 9, 18, 22);
    ctx.fillStyle = '#38b5cf'; ctx.fillRect(11, 14, 14, 14);
    ctx.fillStyle = '#c4cfd9'; ctx.fillRect(13, 6, 10, 3);
    ctx.fillStyle = '#f2d04e'; ctx.fillRect(15, 18, 6, 6);
    return c;
  }
  if (id === 'solid_fuel') {
    ctx.fillStyle = '#2b2e33'; ctx.fillRect(7, 11, 22, 16);
    ctx.fillStyle = '#474c54'; ctx.fillRect(9, 12, 18, 6);
    ctx.fillStyle = '#e08e32'; ctx.fillRect(11, 21, 14, 3);
    return c;
  }
  if (id === 'engine_unit' || id === 'electric_engine') {
    const col = id === 'electric_engine' ? '#c94938' : '#8f775c';
    ctx.fillStyle = col; ctx.fillRect(7, 11, 22, 16);
    ctx.fillStyle = '#b8c4cf'; ctx.fillRect(10, 7, 6, 5); ctx.fillRect(20, 7, 6, 5);
    drawGear(ctx, 18, 19, 6.5, 2.5, 6, '#ced7e0');
    return c;
  }
  if (id === 'low_density') {
    ctx.strokeStyle = '#d9be71'; ctx.lineWidth = 2.6;
    ctx.strokeRect(7, 9, 22, 18);
    ctx.beginPath(); ctx.moveTo(7, 9); ctx.lineTo(29, 27); ctx.moveTo(29, 9); ctx.lineTo(7, 27); ctx.stroke();
    return c;
  }
  if (id === 'rocket_fuel') {
    ctx.fillStyle = '#d9982e'; ctx.fillRect(10, 7, 16, 22);
    ctx.fillStyle = '#262320'; ctx.fillRect(10, 14, 16, 6);
    ctx.fillStyle = '#f55436'; ctx.beginPath(); ctx.arc(18, 17, 3.5, 0, Math.PI * 2); ctx.fill();
    return c;
  }
  if (id === 'rocket_control') { drawCircuit(ctx, '#2f825b', '#7affc2', '#17241e'); return c; }
  if (id === 'satellite') {
    ctx.fillStyle = '#295da3'; ctx.fillRect(3, 13, 10, 10); ctx.fillRect(23, 13, 10, 10);
    ctx.fillStyle = '#e3b846'; ctx.fillRect(13, 10, 10, 16);
    ctx.fillStyle = '#e8f0f7'; ctx.beginPath(); ctx.arc(18, 9, 4, 0, Math.PI * 2); ctx.fill();
    return c;
  }

  // Science Vials
  if (id === 'sci_red')   { drawVial(ctx, '#d93d36', '#ff8c85'); return c; }
  if (id === 'sci_green') { drawVial(ctx, '#3fb848', '#8eff96'); return c; }
  if (id === 'sci_gray')  { drawVial(ctx, '#7e8896', '#c5d0de'); return c; }
  if (id === 'sci_blue')  { drawVial(ctx, '#2f95db', '#8cd9ff'); return c; }
  if (id === 'sci_gold')  { drawVial(ctx, '#e6b62e', '#fff08c'); return c; }

  // Ammo & Consumables
  if (id === 'ammo_std' || id === 'ammo_ap') {
    const tip = id === 'ammo_ap' ? '#d94538' : '#e0b84c';
    ctx.fillStyle = '#4a453e'; ctx.fillRect(7, 16, 22, 13);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#c49d45'; ctx.fillRect(9 + i * 5, 11, 3.5, 8);
      ctx.fillStyle = tip; ctx.fillRect(9 + i * 5, 8, 3.5, 3.5);
    }
    return c;
  }
  if (id === 'repair_pack') {
    ctx.fillStyle = '#3d8f40'; ctx.fillRect(6, 9, 24, 19);
    ctx.fillStyle = '#e6eff0'; ctx.fillRect(15, 13, 6, 11); ctx.fillRect(12.5, 15.5, 11, 6);
    return c;
  }
  if (id === 'med_ration') {
    ctx.fillStyle = '#b8533b'; ctx.fillRect(7, 10, 22, 17);
    ctx.fillStyle = '#f2d9b8'; ctx.fillRect(15, 13, 6, 11); ctx.fillRect(12.5, 15.5, 11, 6);
    return c;
  }
  if (id === 'grenade') {
    ctx.fillStyle = '#4d6140'; ctx.beginPath(); ctx.arc(18, 20, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9aa3ad'; ctx.fillRect(15, 7, 6, 5);
    ctx.strokeStyle = '#d99e36'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(23, 10, 3.5, 0, Math.PI * 2); ctx.stroke();
    return c;
  }

  // Placeable Building Icons
  if (id.startsWith('belt_') || id.startsWith('ug_belt_') || id.startsWith('splitter_')) {
    const col = id.endsWith('_3') ? '#3b94d4' : id.endsWith('_2') ? '#d4493b' : '#e3b23c';
    ctx.fillStyle = '#343638'; ctx.fillRect(6, 5, 24, 26);
    ctx.fillStyle = '#52565c'; ctx.fillRect(9, 5, 18, 26);
    ctx.strokeStyle = col; ctx.lineWidth = 2.8;
    for (let y = 10; y <= 24; y += 7) {
      ctx.beginPath(); ctx.moveTo(12, y + 3); ctx.lineTo(18, y - 2); ctx.lineTo(24, y + 3); ctx.stroke();
    }
    if (id.startsWith('ug_belt_')) {
      ctx.fillStyle = '#686d73'; ctx.fillRect(6, 5, 24, 11);
      ctx.fillStyle = col; ctx.fillRect(6, 14, 24, 3);
    } else if (id.startsWith('splitter_')) {
      ctx.fillStyle = '#757a82'; ctx.fillRect(4, 12, 28, 12);
      ctx.fillStyle = col; ctx.fillRect(6, 15, 24, 5);
    }
    return c;
  }

  if (id.startsWith('ins_')) {
    const col = { ins_burner: '#63676e', ins_basic: '#e3b53c', ins_long: '#d4483a', ins_fast: '#3c8cd4', ins_filter: '#9c5ad4' }[id];
    ctx.fillStyle = '#3a3d42'; ctx.fillRect(11, 22, 14, 9);
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(18, 24); ctx.lineTo(12, 13); ctx.lineTo(24, 9); ctx.stroke();
    ctx.fillStyle = '#d4dde6'; ctx.beginPath(); ctx.arc(12, 13, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c4cfd9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(24, 9); ctx.lineTo(29, 6); ctx.moveTo(24, 9); ctx.lineTo(29, 12); ctx.stroke();
    return c;
  }

  if (id.startsWith('chest_')) {
    const col = id === 'chest_wood' ? '#8f6338' : id === 'chest_iron' ? '#8e9ba6' : '#586673';
    ctx.fillStyle = col; ctx.fillRect(6, 9, 24, 20);
    ctx.strokeStyle = '#201e1c'; ctx.lineWidth = 1.6; ctx.strokeRect(6, 9, 24, 20);
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(6, 16, 24, 3);
    ctx.fillStyle = '#e0b34c'; ctx.fillRect(15, 14, 6, 5);
    return c;
  }

  if (id.startsWith('drill_')) {
    const col = id === 'drill_elec' ? '#4c88bd' : '#6e6862';
    ctx.fillStyle = '#36383b'; ctx.fillRect(6, 6, 24, 24);
    ctx.fillStyle = col; ctx.fillRect(8, 8, 20, 12);
    ctx.fillStyle = '#d9a432'; ctx.fillRect(12, 20, 12, 6);
    drawGear(ctx, 18, 14, 6, 2, 6, '#c2ccd6');
    return c;
  }

  if (id.startsWith('furnace_')) {
    const col = id === 'furnace_stone' ? '#9c9282' : id === 'furnace_steel' ? '#6c7782' : '#4a7ba6';
    ctx.fillStyle = col; ctx.fillRect(6, 8, 24, 22);
    ctx.strokeStyle = '#1f1d1b'; ctx.lineWidth = 1.5; ctx.strokeRect(6, 8, 24, 22);
    ctx.fillStyle = '#ff7b24'; ctx.beginPath(); ctx.arc(18, 22, 6, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(18, 22, 3, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#3a3937'; ctx.fillRect(13, 4, 10, 5);
    return c;
  }

  if (id.startsWith('asm_')) {
    const col = id === 'asm_3' ? '#d9a432' : id === 'asm_2' ? '#4582bf' : '#858e96';
    ctx.fillStyle = col; ctx.fillRect(5, 6, 26, 24);
    ctx.strokeStyle = '#1d1f21'; ctx.lineWidth = 1.6; ctx.strokeRect(5, 6, 26, 24);
    drawGear(ctx, 14, 16, 6.5, 2.2, 6, '#d9b55c');
    drawGear(ctx, 23, 21, 5.2, 1.8, 6, '#b8c4cf');
    return c;
  }

  if (id === 'lab') {
    ctx.fillStyle = '#394047'; ctx.fillRect(6, 21, 24, 9);
    ctx.beginPath(); ctx.arc(18, 21, 12, Math.PI, 0); ctx.fillStyle = '#3282ab'; ctx.fill();
    ctx.strokeStyle = '#8ee4ff'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.strokeStyle = '#b5f3ff'; ctx.beginPath(); ctx.moveTo(11, 18); ctx.lineTo(17, 13); ctx.lineTo(23, 18); ctx.stroke();
    return c;
  }

  if (id === 'boiler' || id === 'steam_engine' || id === 'offshore_pump') {
    ctx.fillStyle = id === 'offshore_pump' ? '#3a7eb5' : id === 'boiler' ? '#7a6859' : '#637685';
    ctx.fillRect(5, 9, 26, 18);
    ctx.strokeStyle = '#1c1d1f'; ctx.lineWidth = 1.5; ctx.strokeRect(5, 9, 26, 18);
    if (id === 'boiler') {
      ctx.fillStyle = '#ff8426'; ctx.fillRect(12, 18, 12, 7);
    } else if (id === 'steam_engine') {
      ctx.fillStyle = '#cfd9e3'; ctx.fillRect(8, 12, 20, 4);
      ctx.fillStyle = '#d98c3a'; ctx.fillRect(10, 19, 16, 5);
    } else {
      ctx.fillStyle = '#6ec8ff'; ctx.fillRect(9, 13, 18, 8);
    }
    return c;
  }

  if (id === 'pole_wood' || id === 'pole_steel' || id === 'substation') {
    const col = id === 'pole_wood' ? '#8f6239' : id === 'pole_steel' ? '#8897a6' : '#527391';
    ctx.fillStyle = col;
    ctx.fillRect(15.5, 6, 5, 25);
    ctx.fillRect(7, 10, 22, 4);
    ctx.fillStyle = '#4ad1e8'; ctx.fillRect(8, 8, 3, 3); ctx.fillRect(25, 8, 3, 3);
    return c;
  }

  if (id === 'solar_panel') {
    ctx.fillStyle = '#1e4273'; ctx.fillRect(5, 7, 26, 22);
    ctx.strokeStyle = '#9bb2c7'; ctx.lineWidth = 1.5; ctx.strokeRect(5, 7, 26, 22);
    ctx.strokeStyle = '#4d82bd'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(13.5, 7); ctx.lineTo(13.5, 29); ctx.moveTo(22.5, 7); ctx.lineTo(22.5, 29);
    ctx.moveTo(5, 14); ctx.lineTo(31, 14); ctx.moveTo(5, 22); ctx.lineTo(31, 22); ctx.stroke();
    return c;
  }

  if (id === 'accumulator') {
    ctx.fillStyle = '#49545e'; ctx.fillRect(8, 8, 20, 22);
    ctx.fillStyle = '#38d9f0'; ctx.fillRect(12, 12, 12, 14);
    ctx.fillStyle = '#e0edf5'; ctx.fillRect(13, 5, 10, 4);
    return c;
  }

  if (id === 'lamp') {
    ctx.fillStyle = '#4a4e54'; ctx.fillRect(15, 17, 6, 14);
    ctx.fillStyle = '#ffe275'; ctx.beginPath(); ctx.arc(18, 12, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d49a2a'; ctx.lineWidth = 1.5; ctx.stroke();
    return c;
  }

  if (id === 'pumpjack' || id === 'refinery' || id === 'chem_plant' || id === 'storage_tank') {
    ctx.fillStyle = item?.color || '#6a757d';
    ctx.fillRect(6, 9, 24, 20);
    ctx.strokeStyle = '#1b1d1f'; ctx.lineWidth = 1.5; ctx.strokeRect(6, 9, 24, 20);
    if (id === 'pumpjack') {
      ctx.strokeStyle = '#e3a832'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(8, 22); ctx.lineTo(26, 10); ctx.stroke();
    } else if (id === 'refinery') {
      ctx.fillStyle = '#ff8a2b'; ctx.beginPath(); ctx.arc(25, 8, 4, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'chem_plant') {
      ctx.fillStyle = '#c458b8'; ctx.fillRect(10, 13, 7, 12);
      ctx.fillStyle = '#c9de3c'; ctx.fillRect(19, 13, 7, 12);
    } else {
      ctx.fillStyle = '#3a90c9'; ctx.fillRect(10, 14, 16, 10);
    }
    return c;
  }

  if (id === 'wall' || id === 'gate') {
    ctx.fillStyle = id === 'gate' ? '#6c737a' : '#a19888';
    ctx.fillRect(5, 10, 26, 16);
    ctx.strokeStyle = '#262420'; ctx.lineWidth = 1.5; ctx.strokeRect(5, 10, 26, 16);
    if (id === 'gate') {
      ctx.fillStyle = '#e3b23c'; ctx.fillRect(15, 10, 6, 16);
    } else {
      ctx.fillStyle = '#c4baa8'; ctx.fillRect(7, 11, 10, 5); ctx.fillRect(19, 18, 10, 5);
    }
    return c;
  }

  if (id === 'turret_gun' || id === 'turret_laser' || id === 'turret_flame' || id === 'turret_artillery' || id === 'radar') {
    ctx.fillStyle = '#4a4e54'; ctx.fillRect(7, 14, 22, 16);
    ctx.fillStyle = id === 'turret_laser' ? '#c94138' : id === 'turret_flame' ? '#e86a24' : id === 'turret_artillery' ? '#8c6f46' : id === 'radar' ? '#7a8a70' : '#9c8b68';
    ctx.beginPath(); ctx.arc(18, 18, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d4dde6'; ctx.lineWidth = id === 'turret_artillery' ? 4 : 3;
    ctx.beginPath(); ctx.moveTo(18, 17); ctx.lineTo(30, 6); ctx.stroke();
    return c;
  }

  if (id === 'drone_bot' || id === 'roboport' || id === 'beacon') {
    ctx.fillStyle = '#2d333b'; ctx.fillRect(6, 8, 24, 20);
    ctx.fillStyle = id === 'roboport' ? '#e39a32' : '#3ed4ff';
    ctx.beginPath(); ctx.arc(18, 18, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e8f4ff'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(8, 10); ctx.lineTo(28, 26); ctx.moveTo(28, 10); ctx.lineTo(8, 26); ctx.stroke();
    return c;
  }

  if (id === 'mod_speed' || id === 'mod_prod' || id === 'mod_eff') {
    ctx.fillStyle = '#232830'; ctx.fillRect(7, 5, 22, 26);
    ctx.fillStyle = id === 'mod_speed' ? '#3b9eff' : id === 'mod_prod' ? '#e05838' : '#4cd964';
    ctx.fillRect(10, 8, 16, 12);
    ctx.fillStyle = '#f2c94c'; ctx.fillRect(10, 23, 4, 5); ctx.fillRect(16, 23, 4, 5); ctx.fillRect(22, 23, 4, 5);
    return c;
  }

  if (id === 'rover' || id === 'spider_mech' || id === 'artillery_shell') {
    ctx.fillStyle = id === 'spider_mech' ? '#3b9fd4' : '#d48c32';
    ctx.beginPath(); ctx.roundRect(6, 10, 24, 16, 4); ctx.fill();
    ctx.fillStyle = '#1d2126'; ctx.fillRect(8, 24, 6, 5); ctx.fillRect(22, 24, 6, 5);
    return c;
  }

  if (id === 'silo') {
    ctx.fillStyle = '#52565c'; ctx.fillRect(4, 6, 28, 24);
    ctx.fillStyle = '#e39a32'; ctx.fillRect(4, 24, 28, 6);
    // Rocket nosecone inside bay
    ctx.fillStyle = '#ebf0f5';
    ctx.beginPath(); ctx.moveTo(18, 5); ctx.lineTo(24, 15); ctx.lineTo(24, 25); ctx.lineTo(12, 25); ctx.lineTo(12, 15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d95432'; ctx.fillRect(14, 16, 8, 5);
    return c;
  }

  // Fallback metallic badge
  ctx.fillStyle = item?.color || '#888';
  ctx.fillRect(6, 6, 24, 24);
  ctx.strokeStyle = '#1c1a18';
  ctx.strokeRect(6, 6, 24, 24);
  return c;
}

export function createSpriteAtlas() {
  const terrain = {};
  for (const b of Object.values(BIOME)) {
    terrain[b] = [];
    for (let v = 0; v < 8; v++) terrain[b].push(bakeTerrainTile(b, v));
  }

  const ores = {};
  for (const ot of [ORE_IRON, ORE_COPPER, ORE_COAL, ORE_STONE, ORE_OIL]) {
    ores[ot] = [];
    for (let st = 0; st < 4; st++) {
      const variants = [];
      for (let v = 0; v < 4; v++) variants.push(bakeOreSprite(ot, st, v));
      ores[ot].push(variants);
    }
  }

  const trees = [0, 1, 2, 3].map(v => bakeTreeSprite(v));
  const rocks = [0, 1].map(v => bakeRockSprite(v));

  const icons = {};
  const iconUrls = {};
  for (const id of Object.keys(ITEMS)) {
    icons[id] = bakeItemIcon(id);
  }
  for (const id of Object.keys(FLUIDS)) {
    icons[id] = bakeItemIcon(id);
  }

  function getIconUrl(id) {
    if (!iconUrls[id] && icons[id]) {
      iconUrls[id] = icons[id].toDataURL();
    }
    return iconUrls[id] || '';
  }

  return { terrain, ores, trees, rocks, icons, iconUrls, getIconUrl };
}
