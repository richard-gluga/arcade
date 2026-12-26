// Classic Solitaire — High-DPI Classic Windows cards.dll Card Face & 12 Card Back Renderer

import { suitOf, rankOf, isRed, RANK_LABELS } from './engine.js';

export const CARD_ASPECT = 71 / 96; // Exact classic Windows cards.dll 71x96 card proportions

export const CARD_BACKS = Object.freeze([
  { id: 0, name: 'Blue Weave', desc: 'Classic blue diamond crosshatch' },
  { id: 1, name: 'Crimson Weave', desc: 'Classic red diamond crosshatch' },
  { id: 2, name: 'Teal Fishes', desc: 'Deep cyan sea with patterned fish' },
  { id: 3, name: 'Ocean Fishes', desc: 'Azure waters and coral reef fish' },
  { id: 4, name: 'Haunted Castle', desc: 'Moonlit stone castle & bats' },
  { id: 5, name: 'Palm Beach', desc: 'Tropical island & cool sun' },
  { id: 6, name: 'Retro Robot', desc: 'Classic Windows steel robot' },
  { id: 7, name: 'Red Roses', desc: 'Crimson roses on emerald lattice' },
  { id: 8, name: 'Seashells', desc: 'Coral scallop shells on navy' },
  { id: 9, name: 'Ace Sleeve', desc: 'Magician fanning aces from cuff' },
  { id: 10, name: 'Midnight Vines', desc: 'Moonlit thorns & glowing eyes' },
  { id: 11, name: 'Royal Emerald', desc: 'Antique gold casino filigree' },
]);

export const TABLE_THEMES = Object.freeze([
  { id: 0, name: 'Classic Windows Green', felt: '#008000', feltDeep: '#006800', slotStroke: '#005500', slotFill: 'rgba(0,48,0,0.28)' },
  { id: 1, name: 'Royal Navy Baize', felt: '#0a4878', feltDeep: '#07355a', slotStroke: '#052745', slotFill: 'rgba(4,24,48,0.28)' },
  { id: 2, name: 'Casino Burgundy', felt: '#6f1422', feltDeep: '#560d18', slotStroke: '#420810', slotFill: 'rgba(40,6,12,0.30)' },
  { id: 3, name: 'Win95 Teal Desktop', felt: '#006f6f', feltDeep: '#005858', slotStroke: '#004242', slotFill: 'rgba(0,36,36,0.28)' },
]);

const RED = '#d80000';
const BLACK = '#000000';

// Traditional playing card pip positions in normalized coordinates (0..1 x 0..1)
// [x, y, inverted]
const PIP_LAYOUTS = {
  2: [
    [0.5, 0.21, false],
    [0.5, 0.79, true],
  ],
  3: [
    [0.5, 0.2, false],
    [0.5, 0.5, false],
    [0.5, 0.8, true],
  ],
  4: [
    [0.31, 0.21, false],
    [0.69, 0.21, false],
    [0.31, 0.79, true],
    [0.69, 0.79, true],
  ],
  5: [
    [0.31, 0.21, false],
    [0.69, 0.21, false],
    [0.5, 0.5, false],
    [0.31, 0.79, true],
    [0.69, 0.79, true],
  ],
  6: [
    [0.31, 0.2, false],
    [0.69, 0.2, false],
    [0.31, 0.5, false],
    [0.69, 0.5, false],
    [0.31, 0.8, true],
    [0.69, 0.8, true],
  ],
  7: [
    [0.31, 0.2, false],
    [0.69, 0.2, false],
    [0.5, 0.35, false],
    [0.31, 0.5, false],
    [0.69, 0.5, false],
    [0.31, 0.8, true],
    [0.69, 0.8, true],
  ],
  8: [
    [0.31, 0.2, false],
    [0.69, 0.2, false],
    [0.5, 0.35, false],
    [0.31, 0.5, false],
    [0.69, 0.5, false],
    [0.5, 0.65, true],
    [0.31, 0.8, true],
    [0.69, 0.8, true],
  ],
  9: [
    [0.31, 0.19, false],
    [0.69, 0.19, false],
    [0.31, 0.4, false],
    [0.69, 0.4, false],
    [0.5, 0.5, false],
    [0.31, 0.6, true],
    [0.69, 0.6, true],
    [0.31, 0.81, true],
    [0.69, 0.81, true],
  ],
  10: [
    [0.31, 0.19, false],
    [0.69, 0.19, false],
    [0.5, 0.3, false],
    [0.31, 0.4, false],
    [0.69, 0.4, false],
    [0.31, 0.6, true],
    [0.69, 0.6, true],
    [0.5, 0.7, true],
    [0.31, 0.81, true],
    [0.69, 0.81, true],
  ],
};

export function roundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function drawSuitPip(ctx, suit, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  const s = size * 0.5;
  ctx.beginPath();

  if (suit === 0) {
    // Crisp classic Spade
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.95, -s * 0.2, s * 1.05, s * 0.48, s * 0.44, s * 0.54);
    ctx.bezierCurveTo(s * 0.16, s * 0.57, s * 0.06, s * 0.38, s * 0.05, s * 0.35);
    ctx.lineTo(s * 0.28, s);
    ctx.lineTo(-s * 0.28, s);
    ctx.lineTo(-s * 0.05, s * 0.35);
    ctx.bezierCurveTo(-s * 0.06, s * 0.38, -s * 0.16, s * 0.57, -s * 0.44, s * 0.54);
    ctx.bezierCurveTo(-s * 1.05, s * 0.48, -s * 0.95, -s * 0.2, 0, -s);
    ctx.fill();
  } else if (suit === 1) {
    // Crisp classic Heart
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 1.05, s * 0.3, -s * 1.05, -s * 0.55, -s * 0.48, -s * 0.85);
    ctx.bezierCurveTo(-s * 0.16, -s * 1.0, 0, -s * 0.65, 0, -s * 0.46);
    ctx.bezierCurveTo(0, -s * 0.65, s * 0.16, -s * 1.0, s * 0.48, -s * 0.85);
    ctx.bezierCurveTo(s * 1.05, -s * 0.55, s * 1.05, s * 0.3, 0, s);
    ctx.fill();
  } else if (suit === 2) {
    // Crisp classic Club (3 trefoil lobes + stem)
    const r = s * 0.43;
    ctx.arc(0, -s * 0.44, r, 0, Math.PI * 2);
    ctx.arc(-s * 0.46, s * 0.14, r, 0, Math.PI * 2);
    ctx.arc(s * 0.46, s * 0.14, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-s * 0.16, 0);
    ctx.lineTo(s * 0.16, 0);
    ctx.lineTo(s * 0.31, s);
    ctx.lineTo(-s * 0.31, s);
    ctx.closePath();
    ctx.fill();
  } else {
    // Crisp classic Diamond
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.76, 0);
    ctx.lineTo(0, s);
    ctx.lineTo(-s * 0.76, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawCornerIndex(ctx, rank, suit, w, h, color) {
  const label = RANK_LABELS[rank];
  const fontSize = Math.max(9, Math.round(w * 0.185));
  const ix = w * 0.115;
  const iy = h * 0.11;
  const pipSize = w * 0.135;

  const drawOne = () => {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (rank === 10) {
      // Classic condensed "10" like Windows cards.dll
      ctx.save();
      ctx.translate(ix, iy);
      ctx.scale(0.76, 1.0);
      ctx.font = `bold ${fontSize}px "Arial Narrow", "Liberation Sans", Arial, sans-serif`;
      ctx.fillText('10', 0, 0);
      ctx.restore();
    } else {
      ctx.font = `bold ${fontSize}px "Arial", "Liberation Sans", sans-serif`;
      ctx.fillText(label, ix, iy);
    }
    drawSuitPip(ctx, suit, ix, iy + h * 0.095, pipSize, color);
  };

  drawOne();
  ctx.save();
  ctx.translate(w, h);
  ctx.rotate(Math.PI);
  drawOne();
  ctx.restore();
}

function drawAceOfSpades(ctx, w, h) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const sz = w * 0.54;
  drawSuitPip(ctx, 0, cx, cy, sz, BLACK);

  // Ornate classic white inner spade flourish
  ctx.save();
  ctx.translate(cx, cy - sz * 0.03);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(1, w * 0.018);
  ctx.beginPath();
  ctx.moveTo(0, -sz * 0.34);
  ctx.bezierCurveTo(sz * 0.25, -sz * 0.08, sz * 0.22, sz * 0.18, 0, sz * 0.12);
  ctx.bezierCurveTo(-sz * 0.22, sz * 0.18, -sz * 0.25, -sz * 0.08, 0, -sz * 0.34);
  ctx.stroke();

  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.arc(0, -sz * 0.05, sz * 0.065, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCourtPortrait(ctx, rank, suit, w, h, color) {
  // Classic Windows cards.dll framed double-headed court artwork
  const fx = w * 0.205;
  const fy = h * 0.115;
  const fw = w - fx * 2;
  const fh = h - fy * 2;

  ctx.save();
  // Crisp inner court border
  ctx.fillStyle = '#fffdf7';
  ctx.fillRect(fx, fy, fw, fh);
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = Math.max(1, w * 0.015);
  ctx.strokeRect(fx, fy, fw, fh);

  const primary = isRed(suit * 13) ? '#dc2626' : '#1d4ed8';
  const accent = isRed(suit * 13) ? '#1d4ed8' : '#dc2626';
  const gold = '#facc15';
  const goldDark = '#b45309';
  const skin = '#fde0a6';

  const drawHalf = () => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(fx + 0.5, fy + 0.5, fw - 1, fh * 0.5);
    ctx.clip();

    const cx = fx + fw * 0.5;
    const midY = fy + fh * 0.5;

    // Classic diagonal sash / background quartering
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(fx + 1, fy + 1, fw - 2, fh * 0.5);
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.moveTo(fx + fw * 0.65, fy + 1);
    ctx.lineTo(fx + fw - 1, fy + 1);
    ctx.lineTo(fx + fw - 1, midY);
    ctx.lineTo(fx + fw * 0.35, midY);
    ctx.closePath();
    ctx.fill();

    // Royal robe / torso
    ctx.fillStyle = primary;
    ctx.beginPath();
    ctx.moveTo(cx - fw * 0.38, midY + 1);
    ctx.lineTo(cx - fw * 0.28, fy + fh * 0.31);
    ctx.lineTo(cx + fw * 0.28, fy + fh * 0.31);
    ctx.lineTo(cx + fw * 0.38, midY + 1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = BLACK;
    ctx.lineWidth = Math.max(1, w * 0.013);
    ctx.stroke();

    // Decorative gold chest pattern / tunic band
    ctx.fillStyle = accent;
    ctx.fillRect(cx - fw * 0.14, fy + fh * 0.33, fw * 0.28, fh * 0.17);
    ctx.strokeRect(cx - fw * 0.14, fy + fh * 0.33, fw * 0.28, fh * 0.17);

    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.moveTo(cx, fy + fh * 0.34);
    ctx.lineTo(cx + fw * 0.09, fy + fh * 0.42);
    ctx.lineTo(cx, fy + fh * 0.49);
    ctx.lineTo(cx - fw * 0.09, fy + fh * 0.42);
    ctx.closePath();
    ctx.fill();

    // White collar / ruff
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, fy + fh * 0.315, fw * 0.17, fh * 0.032, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Hair / curls behind face
    ctx.fillStyle = rank === 12 ? '#eab308' : rank === 13 ? '#92400e' : '#b45309';
    ctx.beginPath();
    ctx.arc(cx - fw * 0.14, fy + fh * 0.24, fw * 0.09, 0, Math.PI * 2);
    ctx.arc(cx + fw * 0.14, fy + fh * 0.24, fw * 0.09, 0, Math.PI * 2);
    ctx.fill();

    // Royal Face
    const faceR = fw * 0.145;
    const faceY = fy + fh * 0.225;
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(cx, faceY, faceR, faceR * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = BLACK;
    ctx.stroke();

    // Eyes & crisp expression
    ctx.fillStyle = BLACK;
    const eyeR = Math.max(0.8, fw * 0.022);
    ctx.beginPath();
    ctx.arc(cx - faceR * 0.38, faceY - faceR * 0.1, eyeR, 0, Math.PI * 2);
    ctx.arc(cx + faceR * 0.38, faceY - faceR * 0.1, eyeR, 0, Math.PI * 2);
    ctx.fill();

    // King beard / mustache, Queen rosy cheeks & lips, Jack neat chin
    if (rank === 13) {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(cx, faceY + faceR * 0.55, faceR * 0.65, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(cx - faceR * 0.45, faceY + faceR * 0.25, faceR * 0.9, faceR * 0.18);
    } else if (rank === 12) {
      ctx.fillStyle = '#f87171';
      ctx.beginPath();
      ctx.arc(cx - faceR * 0.5, faceY + faceR * 0.2, eyeR * 1.1, 0, Math.PI * 2);
      ctx.arc(cx + faceR * 0.5, faceY + faceR * 0.2, eyeR * 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - faceR * 0.2, faceY + faceR * 0.45, faceR * 0.4, Math.max(1, faceR * 0.16));
    } else {
      ctx.beginPath();
      ctx.moveTo(cx - faceR * 0.22, faceY + faceR * 0.45);
      ctx.lineTo(cx + faceR * 0.22, faceY + faceR * 0.45);
      ctx.stroke();
    }

    // Headgear: Crown (K), Coronet/Tiara (Q), Royal Beret & Plume (J)
    const crownBaseY = faceY - faceR * 0.78;
    if (rank === 13) {
      // Grand King Crown
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.moveTo(cx - faceR * 1.15, crownBaseY);
      ctx.lineTo(cx - faceR * 1.25, crownBaseY - fh * 0.085);
      ctx.lineTo(cx - faceR * 0.55, crownBaseY - fh * 0.035);
      ctx.lineTo(cx, crownBaseY - fh * 0.105);
      ctx.lineTo(cx + faceR * 0.55, crownBaseY - fh * 0.035);
      ctx.lineTo(cx + faceR * 1.25, crownBaseY - fh * 0.085);
      ctx.lineTo(cx + faceR * 1.15, crownBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = BLACK;
      ctx.stroke();
      // Jewels
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - faceR * 0.14, crownBaseY - fh * 0.038, faceR * 0.28, fh * 0.025);
    } else if (rank === 12) {
      // Queen Coronet
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.moveTo(cx - faceR * 1.05, crownBaseY);
      ctx.lineTo(cx - faceR * 0.9, crownBaseY - fh * 0.07);
      ctx.lineTo(cx - faceR * 0.35, crownBaseY - fh * 0.028);
      ctx.lineTo(cx, crownBaseY - fh * 0.085);
      ctx.lineTo(cx + faceR * 0.35, crownBaseY - fh * 0.028);
      ctx.lineTo(cx + faceR * 0.9, crownBaseY - fh * 0.07);
      ctx.lineTo(cx + faceR * 1.05, crownBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = BLACK;
      ctx.stroke();
      // Pearls
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, crownBaseY - fh * 0.085, Math.max(1, fw * 0.03), 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Jack Royal Cap & Plume
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.ellipse(cx, crownBaseY - fh * 0.02, faceR * 1.18, fh * 0.042, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = BLACK;
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.fillRect(cx - faceR * 1.0, crownBaseY - fh * 0.012, faceR * 2.0, fh * 0.02);
      // Plume feather
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(1.2, fw * 0.045);
      ctx.beginPath();
      ctx.moveTo(cx + faceR * 0.85, crownBaseY - fh * 0.02);
      ctx.quadraticCurveTo(cx + faceR * 1.4, crownBaseY - fh * 0.08, cx + faceR * 1.15, crownBaseY - fh * 0.095);
      ctx.stroke();
    }

    // Held emblem on right side: Sword (K), Rose (Q), Halberd (J)
    const propX = fx + fw * 0.83;
    if (rank === 13) {
      // Classic King Sword
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = Math.max(1.5, fw * 0.06);
      ctx.beginPath();
      ctx.moveTo(propX, fy + fh * 0.47);
      ctx.lineTo(propX, fy + fh * 0.14);
      ctx.stroke();
      ctx.strokeStyle = goldDark;
      ctx.lineWidth = Math.max(1.5, fw * 0.055);
      ctx.beginPath();
      ctx.moveTo(propX - fw * 0.1, fy + fh * 0.37);
      ctx.lineTo(propX + fw * 0.1, fy + fh * 0.37);
      ctx.stroke();
    } else if (rank === 12) {
      // Classic Queen Rose
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = Math.max(1.2, fw * 0.04);
      ctx.beginPath();
      ctx.moveTo(propX, fy + fh * 0.47);
      ctx.lineTo(propX, fy + fh * 0.27);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(propX, fy + fh * 0.25, fw * 0.085, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(propX, fy + fh * 0.25, fw * 0.032, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Classic Jack Halberd
      ctx.strokeStyle = goldDark;
      ctx.lineWidth = Math.max(1.2, fw * 0.045);
      ctx.beginPath();
      ctx.moveTo(propX, fy + fh * 0.48);
      ctx.lineTo(propX, fy + fh * 0.12);
      ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(propX, fy + fh * 0.15);
      ctx.lineTo(propX - fw * 0.12, fy + fh * 0.23);
      ctx.lineTo(propX, fy + fh * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = BLACK;
      ctx.lineWidth = Math.max(0.8, fw * 0.02);
      ctx.stroke();
    }

    // Corner suit medallion inside court frame (top-left of each half)
    drawSuitPip(ctx, suit, fx + fw * 0.17, fy + fh * 0.13, fw * 0.24, color);

    ctx.restore();
  };

  drawHalf();
  ctx.save();
  ctx.translate(w, h);
  ctx.rotate(Math.PI);
  drawHalf();
  ctx.restore();

  // Subtle horizontal divider across center of double-headed court card
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = Math.max(1, w * 0.01);
  ctx.beginPath();
  ctx.moveTo(fx, fy + fh * 0.5);
  ctx.lineTo(fx + fw, fy + fh * 0.5);
  ctx.stroke();

  ctx.restore();
}

export function drawCardFace(ctx, card, x, y, w, h) {
  const suit = suitOf(card);
  const rank = rankOf(card);
  const color = isRed(card) ? RED : BLACK;
  const r = Math.max(3, Math.round(w * 0.065));

  ctx.save();
  ctx.translate(x, y);

  // Pure crisp white card face + 1px classic black border
  roundedRectPath(ctx, 0.5, 0.5, w - 1, h - 1, r);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = Math.max(1, Math.min(1.5, w * 0.015));
  ctx.stroke();

  drawCornerIndex(ctx, rank, suit, w, h, color);

  if (rank === 1) {
    if (suit === 0) {
      drawAceOfSpades(ctx, w, h);
    } else {
      drawSuitPip(ctx, suit, w * 0.5, h * 0.5, w * 0.4, color);
    }
  } else if (rank >= 2 && rank <= 10) {
    const pips = PIP_LAYOUTS[rank];
    const compact = w < 64;
    const pipSize = compact ? (rank >= 8 ? w * 0.15 : w * 0.175) : (rank >= 9 ? w * 0.185 : w * 0.205);
    for (const [px, py, inv] of pips) {
      const adjX = compact ? 0.5 + (px - 0.5) * 0.78 : px;
      const adjY = compact ? 0.5 + (py - 0.5) * 0.92 : py;
      ctx.save();
      ctx.translate(w * adjX, h * adjY);
      if (inv) ctx.rotate(Math.PI);
      drawSuitPip(ctx, suit, 0, 0, pipSize, color);
      ctx.restore();
    }
  } else {
    drawCourtPortrait(ctx, rank, suit, w, h, color);
  }

  ctx.restore();
}

export function drawCardBack(ctx, backId, x, y, w, h, animPhase = 0) {
  const r = Math.max(3, Math.round(w * 0.065));
  const m = Math.max(3, Math.round(w * 0.07));
  const ix = m;
  const iy = m;
  const iw = w - m * 2;
  const ih = h - m * 2;

  ctx.save();
  ctx.translate(x, y);

  // White card margin & crisp black border (authentic Windows card frame)
  roundedRectPath(ctx, 0.5, 0.5, w - 1, h - 1, r);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = Math.max(1, Math.min(1.5, w * 0.015));
  ctx.stroke();

  // Clip artwork inside inner rectangle
  ctx.save();
  roundedRectPath(ctx, ix, iy, iw, ih, Math.max(1.5, r * 0.5));
  ctx.clip();

  const id = ((backId | 0) % CARD_BACKS.length + CARD_BACKS.length) % CARD_BACKS.length;

  if (id === 0 || id === 1) {
    // Classic Blue or Crimson Diamond Crosshatch
    const bg = id === 0 ? '#003893' : '#990f1b';
    const fg = id === 0 ? '#60a5fa' : '#fca5a5';
    const hi = id === 0 ? '#1d4ed8' : '#dc2626';
    ctx.fillStyle = bg;
    ctx.fillRect(ix, iy, iw, ih);
    const step = Math.max(6, Math.round(iw * 0.16));
    ctx.strokeStyle = fg;
    ctx.lineWidth = Math.max(1, w * 0.014);
    for (let dx = -ih; dx < iw + ih; dx += step) {
      ctx.beginPath();
      ctx.moveTo(ix + dx, iy);
      ctx.lineTo(ix + dx + ih, iy + ih);
      ctx.moveTo(ix + dx + ih, iy);
      ctx.lineTo(ix + dx, iy + ih);
      ctx.stroke();
    }
    ctx.strokeStyle = hi;
    ctx.lineWidth = Math.max(2, w * 0.025);
    ctx.strokeRect(ix + 2, iy + 2, iw - 4, ih - 4);
  } else if (id === 2 || id === 3) {
    // Classic Teal Fishes / Ocean Fishes
    ctx.fillStyle = id === 2 ? '#0e7490' : '#0284c7';
    ctx.fillRect(ix, iy, iw, ih);
    // Wavy water lines
    ctx.strokeStyle = id === 2 ? 'rgba(165,243,252,0.35)' : 'rgba(224,242,254,0.45)';
    ctx.lineWidth = Math.max(1, w * 0.015);
    for (let row = 0; row < 6; row++) {
      const wy = iy + ih * (0.12 + row * 0.16);
      ctx.beginPath();
      ctx.moveTo(ix, wy);
      ctx.quadraticCurveTo(ix + iw * 0.25, wy - 4, ix + iw * 0.5, wy);
      ctx.quadraticCurveTo(ix + iw * 0.75, wy + 4, ix + iw, wy);
      ctx.stroke();
    }
    // Stylized swimming fish pairs
    const drawFish = (fx, fy, dir, col) => {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(dir, 1);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(0, 0, iw * 0.22, ih * 0.075, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-iw * 0.18, 0);
      ctx.lineTo(-iw * 0.34, -ih * 0.075);
      ctx.lineTo(-iw * 0.34, ih * 0.075);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(iw * 0.1, -ih * 0.015, Math.max(1, w * 0.018), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    const fishA = id === 2 ? '#fbbf24' : '#f97316';
    const fishB = id === 2 ? '#34d399' : '#fde047';
    drawFish(ix + iw * 0.56, iy + ih * 0.26, 1, fishA);
    drawFish(ix + iw * 0.44, iy + ih * 0.52, -1, fishB);
    drawFish(ix + iw * 0.56, iy + ih * 0.78, 1, fishA);
    // Micro-animated bubbles
    const bShift = (animPhase * ih * 0.18) % (ih * 0.35);
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = Math.max(1, w * 0.012);
    for (let b = 0; b < 4; b++) {
      ctx.beginPath();
      ctx.arc(ix + iw * (0.2 + b * 0.22), iy + ih * (0.85 - b * 0.14) - bShift * 0.4, Math.max(1.5, w * 0.025), 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (id === 4) {
    // Classic Haunted Castle with Crescent Moon & Flapping Bats!
    const grad = ctx.createLinearGradient(ix, iy, ix, iy + ih);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(0.65, '#1e3a8a');
    grad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = grad;
    ctx.fillRect(ix, iy, iw, ih);

    // Crescent moon
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(ix + iw * 0.74, iy + ih * 0.2, iw * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(ix + iw * 0.8, iy + ih * 0.18, iw * 0.13, 0, Math.PI * 2);
    ctx.fill();

    // Stone Castle silhouette
    ctx.fillStyle = '#334155';
    ctx.fillRect(ix + iw * 0.15, iy + ih * 0.52, iw * 0.7, ih * 0.48);
    ctx.fillRect(ix + iw * 0.2, iy + ih * 0.34, iw * 0.2, ih * 0.22);
    ctx.fillRect(ix + iw * 0.6, iy + ih * 0.38, iw * 0.2, ih * 0.18);
    // Pointed spires
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(ix + iw * 0.17, iy + ih * 0.34);
    ctx.lineTo(ix + iw * 0.3, iy + ih * 0.18);
    ctx.lineTo(ix + iw * 0.43, iy + ih * 0.34);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(ix + iw * 0.57, iy + ih * 0.38);
    ctx.lineTo(ix + iw * 0.7, iy + ih * 0.24);
    ctx.lineTo(ix + iw * 0.83, iy + ih * 0.38);
    ctx.fill();

    // Glowing castle windows & gate
    ctx.fillStyle = '#fde047';
    ctx.fillRect(ix + iw * 0.27, iy + ih * 0.4, iw * 0.06, ih * 0.08);
    ctx.fillRect(ix + iw * 0.67, iy + ih * 0.44, iw * 0.06, ih * 0.07);
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(ix + iw * 0.5, iy + ih * 0.85, iw * 0.12, Math.PI, 0);
    ctx.lineTo(ix + iw * 0.62, iy + ih);
    ctx.lineTo(ix + iw * 0.38, iy + ih);
    ctx.closePath();
    ctx.fill();

    // Flapping bats (micro-animation!)
    const flap = Math.sin(animPhase * Math.PI * 2) * ih * 0.025;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = Math.max(1.4, w * 0.022);
    for (const [bx, by] of [
      [0.32, 0.14],
      [0.52, 0.25],
    ]) {
      const px = ix + iw * bx;
      const py = iy + ih * by;
      ctx.beginPath();
      ctx.moveTo(px - iw * 0.1, py + flap);
      ctx.quadraticCurveTo(px - iw * 0.04, py - ih * 0.03, px, py);
      ctx.quadraticCurveTo(px + iw * 0.04, py - ih * 0.03, px + iw * 0.1, py + flap);
      ctx.stroke();
    }
  } else if (id === 5) {
    // ICONIC Classic Windows Palm Beach with Cool Sunglasses Sun!
    const sky = ctx.createLinearGradient(ix, iy, ix, iy + ih * 0.66);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(1, '#bae6fd');
    ctx.fillStyle = sky;
    ctx.fillRect(ix, iy, iw, ih * 0.66);

    // Turquoise ocean & warm beach sand
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(ix, iy + ih * 0.62, iw, ih * 0.14);
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.moveTo(ix, iy + ih * 0.78);
    ctx.quadraticCurveTo(ix + iw * 0.5, iy + ih * 0.68, ix + iw, iy + ih * 0.75);
    ctx.lineTo(ix + iw, iy + ih);
    ctx.lineTo(ix, iy + ih);
    ctx.closePath();
    ctx.fill();

    // Cool yellow sun with sunglasses!
    const sx = ix + iw * 0.68;
    const sy = iy + ih * 0.24;
    const sr = iw * 0.17;
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = Math.max(1, w * 0.015);
    ctx.stroke();

    // Iconic sunglasses (subtle wink/glint micro-animation!)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(sx - sr * 0.78, sy - sr * 0.25, sr * 0.68, sr * 0.42);
    ctx.fillRect(sx + sr * 0.1, sy - sr * 0.25, sr * 0.68, sr * 0.42);
    ctx.fillRect(sx - sr * 0.12, sy - sr * 0.14, sr * 0.24, sr * 0.14);
    if (animPhase > 0.7) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx - sr * 0.65, sy - sr * 0.18, sr * 0.2, sr * 0.12);
      ctx.fillRect(sx + sr * 0.22, sy - sr * 0.18, sr * 0.2, sr * 0.12);
    }
    // Smile
    ctx.strokeStyle = '#92400e';
    ctx.beginPath();
    ctx.arc(sx, sy + sr * 0.18, sr * 0.38, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Curving Palm Tree on left
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = Math.max(3, iw * 0.1);
    ctx.beginPath();
    ctx.moveTo(ix + iw * 0.2, iy + ih * 0.88);
    ctx.quadraticCurveTo(ix + iw * 0.14, iy + ih * 0.62, ix + iw * 0.34, iy + ih * 0.42);
    ctx.stroke();

    // Lush palm fronds
    const px = ix + iw * 0.34;
    const py = iy + ih * 0.41;
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = Math.max(2.2, iw * 0.075);
    ctx.lineCap = 'round';
    for (const [dx, dy] of [
      [-0.28, -0.05],
      [-0.24, 0.14],
      [0.05, -0.18],
      [0.3, -0.06],
      [0.28, 0.12],
    ]) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(px + iw * dx * 0.55, py + ih * (dy - 0.08), px + iw * dx, py + ih * dy);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
  } else if (id === 6) {
    // Classic Windows Retro Robot!
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(ix, iy, iw, ih);
    // Steel head & torso
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(ix + iw * 0.22, iy + ih * 0.18, iw * 0.56, ih * 0.25);
    ctx.fillRect(ix + iw * 0.14, iy + ih * 0.47, iw * 0.72, ih * 0.42);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = Math.max(1, w * 0.015);
    ctx.strokeRect(ix + iw * 0.22, iy + ih * 0.18, iw * 0.56, ih * 0.25);
    ctx.strokeRect(ix + iw * 0.14, iy + ih * 0.47, iw * 0.72, ih * 0.42);
    // Antenna
    ctx.strokeStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(ix + iw * 0.5, iy + ih * 0.18);
    ctx.lineTo(ix + iw * 0.5, iy + ih * 0.07);
    ctx.stroke();
    ctx.fillStyle = animPhase > 0.5 ? '#ef4444' : '#facc15';
    ctx.beginPath();
    ctx.arc(ix + iw * 0.5, iy + ih * 0.07, iw * 0.07, 0, Math.PI * 2);
    ctx.fill();
    // Glowing eyes
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(ix + iw * 0.3, iy + ih * 0.25, iw * 0.14, ih * 0.07);
    ctx.fillRect(ix + iw * 0.56, iy + ih * 0.25, iw * 0.14, ih * 0.07);
    // Chest meter lights (blinking micro-animation!)
    const cols = ['#22c55e', '#facc15', '#ef4444', '#38bdf8'];
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = ((Math.floor(animPhase * 4) + k) % 4 === 0) ? '#ffffff' : cols[k];
      ctx.fillRect(ix + iw * (0.22 + k * 0.15), iy + ih * 0.56, iw * 0.11, ih * 0.11);
    }
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(ix + iw * 0.24, iy + ih * 0.73, iw * 0.52, ih * 0.09);
  } else if (id === 7) {
    // Classic Red Roses on Emerald Lattice
    ctx.fillStyle = '#064e3b';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = Math.max(1, w * 0.015);
    ctx.strokeRect(ix + iw * 0.08, iy + ih * 0.06, iw * 0.84, ih * 0.88);
    const drawRose = (rx, ry, rad) => {
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(rx - rad * 0.85, ry + rad * 0.4, rad * 0.7, rad * 0.35, -0.5, 0, Math.PI * 2);
      ctx.ellipse(rx + rad * 0.85, ry + rad * 0.4, rad * 0.7, rad * 0.35, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(rx, ry, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f87171';
      ctx.beginPath();
      ctx.arc(rx - rad * 0.18, ry - rad * 0.18, rad * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.arc(rx, ry, rad * 0.28, 0, Math.PI * 2);
      ctx.fill();
    };
    drawRose(ix + iw * 0.5, iy + ih * 0.25, iw * 0.19);
    drawRose(ix + iw * 0.5, iy + ih * 0.5, iw * 0.22);
    drawRose(ix + iw * 0.5, iy + ih * 0.75, iw * 0.19);
  } else if (id === 8) {
    // Classic Seashells on Deep Navy
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(ix, iy, iw, ih);
    const drawShell = (sx, sy, rad) => {
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.arc(sx, sy, rad, Math.PI, 0);
      ctx.lineTo(sx + rad * 0.4, sy + rad * 0.45);
      ctx.lineTo(sx - rad * 0.4, sy + rad * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#9f1239';
      ctx.lineWidth = Math.max(0.8, w * 0.01);
      for (let a = -0.6; a <= 0.65; a += 0.3) {
        ctx.beginPath();
        ctx.moveTo(sx, sy + rad * 0.4);
        ctx.lineTo(sx + Math.sin(a) * rad, sy - Math.cos(a) * rad);
        ctx.stroke();
      }
    };
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      for (let cIdx = 0; cIdx < 2; cIdx++) {
        drawShell(ix + iw * (0.3 + cIdx * 0.4), iy + ih * (0.22 + rIdx * 0.28), iw * 0.18);
      }
    }
  } else if (id === 9) {
    // Classic Magician's Sleeve / Ace Hand!
    ctx.fillStyle = '#065f46';
    ctx.fillRect(ix, iy, iw, ih);
    // White cuff & dark jacket sleeve at bottom
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(ix + iw * 0.22, iy + ih * 0.72, iw * 0.56, ih * 0.28);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(ix + iw * 0.26, iy + ih * 0.62, iw * 0.48, ih * 0.12);
    // Fanned mini aces emerging!
    const slide = Math.sin(animPhase * Math.PI * 2) * ih * 0.03;
    const angles = [-0.42, -0.14, 0.14, 0.42];
    for (let k = 0; k < 4; k++) {
      ctx.save();
      ctx.translate(ix + iw * 0.5, iy + ih * 0.58);
      ctx.rotate(angles[k]);
      const cw = iw * 0.32;
      const ch = ih * 0.4;
      const cyOff = k === 2 ? -ch - slide : -ch;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-cw * 0.5, cyOff, cw, ch);
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = Math.max(1, w * 0.012);
      ctx.strokeRect(-cw * 0.5, cyOff, cw, ch);
      drawSuitPip(ctx, k, 0, cyOff + ch * 0.45, cw * 0.55, k === 1 || k === 3 ? RED : BLACK);
      ctx.restore();
    }
  } else if (id === 10) {
    // Midnight Vines & Glowing Eyes
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = Math.max(1.2, w * 0.018);
    for (let k = 0; k < 3; k++) {
      ctx.strokeRect(ix + iw * (0.08 + k * 0.07), iy + ih * (0.06 + k * 0.05), iw * (0.84 - k * 0.14), ih * (0.88 - k * 0.1));
    }
    // Mysterious glowing eyes in the center
    const blink = animPhase > 0.85 ? 0.25 : 1;
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(ix + iw * 0.37, iy + ih * 0.5, iw * 0.08, ih * 0.035 * blink, -0.15, 0, Math.PI * 2);
    ctx.ellipse(ix + iw * 0.63, iy + ih * 0.5, iw * 0.08, ih * 0.035 * blink, 0.15, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Royal Emerald Antique Gold Filigree
    ctx.fillStyle = '#065f46';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = Math.max(1.2, w * 0.018);
    ctx.strokeRect(ix + iw * 0.08, iy + ih * 0.06, iw * 0.84, ih * 0.88);
    ctx.beginPath();
    ctx.moveTo(ix + iw * 0.5, iy + ih * 0.14);
    ctx.lineTo(ix + iw * 0.84, iy + ih * 0.5);
    ctx.lineTo(ix + iw * 0.5, iy + ih * 0.86);
    ctx.lineTo(ix + iw * 0.16, iy + ih * 0.5);
    ctx.closePath();
    ctx.stroke();
    drawSuitPip(ctx, 0, ix + iw * 0.5, iy + ih * 0.5, iw * 0.36, '#fbbf24');
  }

  ctx.restore();

  // Crisp inner artwork border
  roundedRectPath(ctx, ix + 0.5, iy + 0.5, iw - 1, ih - 1, Math.max(1.5, r * 0.5));
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
}

// High-DPI Offscreen Sprite Cache for butter-smooth 60fps dragging & victory cascade stamping
export class CardSpriteAtlas {
  constructor() {
    this.w = 0;
    this.h = 0;
    this.dpr = 1;
    this.faces = new Array(52).fill(null);
    this.backs = new Map();
  }

  ensureSize(w, h, dpr = 1) {
    const rw = Math.max(24, Math.round(w));
    const rh = Math.max(32, Math.round(h));
    const rdpr = Math.max(1, Math.min(3, Math.round(dpr * 2) / 2));
    if (this.w === rw && this.h === rh && this.dpr === rdpr) return;
    this.w = rw;
    this.h = rh;
    this.dpr = rdpr;
    this.faces.fill(null);
    this.backs.clear();
  }

  getFace(card) {
    let canvas = this.faces[card];
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.width = Math.round(this.w * this.dpr);
      canvas.height = Math.round(this.h * this.dpr);
      const ctx = canvas.getContext('2d');
      ctx.scale(this.dpr, this.dpr);
      drawCardFace(ctx, card, 0, 0, this.w, this.h);
      this.faces[card] = canvas;
    }
    return canvas;
  }

  getBack(backId, animStep = 0) {
    const key = `${backId}:${animStep}`;
    let canvas = this.backs.get(key);
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.width = Math.round(this.w * this.dpr);
      canvas.height = Math.round(this.h * this.dpr);
      const ctx = canvas.getContext('2d');
      ctx.scale(this.dpr, this.dpr);
      drawCardBack(ctx, backId, 0, 0, this.w, this.h, animStep / 8);
      this.backs.set(key, canvas);
    }
    return canvas;
  }
}
