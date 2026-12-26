// Main Character — Studio-Grade 3-Tone Cel-Shaded Anime Chibi, 6-Hairstyle, 25-Garment,
// Boutique Garment Thumbnail, NPC Portrait & Harajuku Gachapon Machine Illustrator

import { AVATAR_STYLES, WARDROBE } from './data.js';

export const INK = '#43254b';
const INK_SOFT = '#6e4378';
const INK_SKIN = '#91525c';

// ============================================================================
// ANIME CEL-SHADING COLOR UTILITIES (WARM ROSE-PLUM SHADOWS, LUMINOUS HIGHLIGHTS)
// ============================================================================

function parseHex(hex) {
  const clean = String(hex || '#ff80b5').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16) || 0;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function rgbaHex(hex, alpha = 1) {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Shifts shadows slightly toward warm plum-berry so cel-shadows look rich & vibrant, never muddy grey!
export function celShadow(hex, amt = 0.22) {
  const [r, g, b] = parseHex(hex);
  const nr = Math.max(0, Math.round(r * (1 - amt * 0.86) + 46 * amt * 0.28));
  const ng = Math.max(0, Math.round(g * (1 - amt * 1.04) + 18 * amt * 0.18));
  const nb = Math.max(0, Math.round(b * (1 - amt * 0.78) + 68 * amt * 0.34));
  return `rgb(${nr}, ${ng}, ${nb})`;
}

export function celHighlight(hex, amt = 0.32) {
  const [r, g, b] = parseHex(hex);
  const nr = Math.min(255, Math.round(r + (255 - r) * amt));
  const ng = Math.min(255, Math.round(g + (250 - g) * amt));
  const nb = Math.min(255, Math.round(b + (255 - b) * amt));
  return `rgb(${nr}, ${ng}, ${nb})`;
}

// ============================================================================
// CORE KAWAII SPARKLE & GLOSSY HEART PRIMITIVES
// ============================================================================

export function drawFourPointStar(ctx, x, y, r, color = '#fff7cc', alpha = 1) {
  if (r <= 0 || alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + r * 0.17, y - r * 0.17, x + r, y);
  ctx.quadraticCurveTo(x + r * 0.17, y + r * 0.17, x, y + r);
  ctx.quadraticCurveTo(x - r * 0.17, y + r * 0.17, x - r, y);
  ctx.quadraticCurveTo(x - r * 0.17, y - r * 0.17, x, y - r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawKawaiiHeart(ctx, x, y, s, fill = '#ff6ea8', stroke = INK) {
  if (s <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  const grad = ctx.createLinearGradient(0, -s, 0, s * 0.85);
  grad.addColorStop(0, celHighlight(fill, 0.25));
  grad.addColorStop(0.65, fill);
  grad.addColorStop(1, celShadow(fill, 0.22));
  ctx.fillStyle = grad;
  ctx.strokeStyle = stroke || INK;
  ctx.lineWidth = Math.max(1.3, s * 0.14);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, s * 0.78);
  ctx.bezierCurveTo(-s * 1.28, -s * 0.14, -s * 0.66, -s * 1.16, 0, -s * 0.36);
  ctx.bezierCurveTo(s * 0.66, -s * 1.16, s * 1.28, -s * 0.14, 0, s * 0.78);
  ctx.closePath();
  ctx.fill();
  if (stroke) ctx.stroke();

  // Dual glossy specular highlight beans
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath();
  ctx.ellipse(-s * 0.38, -s * 0.36, s * 0.17, s * 0.09, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-s * 0.18, -s * 0.5, s * 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ============================================================================
// STUDIO-GRADE 3-TONE CEL-SHADED ANIME CHIBI ILLUSTRATOR
// ============================================================================

export function drawChibiCharacter(
  ctx,
  cx,
  groundY,
  scale = 1,
  {
    age = 16,
    avatarStyle = 1,
    hairStyle = 0,
    outfit = { head: 0, top: 1, bottom: 2, shoes: 2 },
    happiness = 80,
    burnout = 0,
    streak = 0,
    pose = 'idle', // 'idle' | 'peace' | 'phone' | 'runway' | 'judge_love' | 'judge_ick'
    emote = '',
    time = 0,
    customHairHex = null,
    customHairHi = null,
  } = {}
) {
  const pal = AVATAR_STYLES[avatarStyle] || AVATAR_STYLES[1];
  const headItem = WARDROBE.head[outfit?.head || 0] || WARDROBE.head[0];
  const topItem = WARDROBE.top[outfit?.top || 0] || WARDROBE.top[0];
  const bottomItem = WARDROBE.bottom[outfit?.bottom || 0] || WARDROBE.bottom[0];
  const shoeItem = WARDROBE.shoes[outfit?.shoes || 0] || WARDROBE.shoes[0];

  const isBaby = age <= 2;
  const isKid = age > 2 && age <= 10;
  const isSenior = age >= 65;

  const ageScale = isBaby ? 0.68 : isKid ? 0.86 : 1.0;
  const s = scale * ageScale;
  const bodyRatio = isBaby ? 0.7 : isKid ? 0.86 : 1.0;

  const hairFill = isSenior ? '#e2e8f0' : customHairHex || pal.hair;
  const hairShade = isSenior ? '#cbd5e1' : celShadow(hairFill, 0.28);
  const hairHi = isSenior ? '#ffffff' : customHairHi || pal.hairHi || celHighlight(hairFill, 0.45);

  const breathe = Math.sin(time * 2.7) * 2.0 * s;
  const sway = Math.sin(time * 1.8) * 0.025;
  const hairBounce = Math.sin(time * 3.1 - 0.5) * 2.4 * s;

  ctx.save();
  ctx.translate(cx, groundY);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. STARLIGHT AURA MANDALA HALO (when streak >= 3)
  if (streak >= 3) {
    const pulse = 1 + Math.sin(time * 3.2) * 0.05;
    const auraR = 96 * s * pulse;
    const auraCY = -98 * s;
    const auraGrad = ctx.createRadialGradient(0, auraCY, 16 * s, 0, auraCY, auraR);
    auraGrad.addColorStop(0, 'rgba(255, 224, 247, 0.52)');
    auraGrad.addColorStop(0.55, 'rgba(192, 132, 252, 0.22)');
    auraGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, auraCY, auraR, 0, Math.PI * 2);
    ctx.fill();

    // Delicate magic-girl starlight ring
    ctx.save();
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.42)';
    ctx.lineWidth = 1.5 * s;
    ctx.setLineDash([6 * s, 6 * s]);
    ctx.beginPath();
    ctx.arc(0, auraCY, 74 * s * pulse, time * 0.4, time * 0.4 + Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    for (let i = 0; i < 4; i++) {
      const a = time * 1.15 + (i * Math.PI) / 2;
      drawFourPointStar(
        ctx,
        Math.cos(a) * 72 * s,
        auraCY + Math.sin(a * 1.25) * 48 * s,
        (7 + (i % 2) * 3.5) * s,
        i % 2 === 0 ? '#fef08a' : '#f9a8d4',
        0.92
      );
    }
  }

  // Dual-ring warm contact floor shadow
  ctx.fillStyle = 'rgba(54, 28, 82, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 4 * s, 50 * s, 12.5 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(54, 28, 82, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 3 * s, 35 * s, 8 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, breathe);
  ctx.rotate(sway);

  const inkW = Math.max(1.7, 2.35 * s);
  const legH = 45 * bodyRatio * s;
  const torsoH = 54 * bodyRatio * s;
  const hipY = -legH - 13 * s;
  const shoulderY = hipY - torsoH;
  const headR = (isBaby ? 48 : 45) * s;
  const headCY = shoulderY - headR * 0.8;

  // 2. LAYERED BACK HAIR WITH INNER NECK DEPTH SHADOW
  drawBackHair(ctx, 0, headCY, headR, s, hairStyle, hairFill, hairShade, hairHi, inkW, hairBounce);

  // 3. IDOL STARLIGHT COUTURE CAPE BACK LAYER (top === 6)
  if (topItem.index === 6) {
    const capeGrad = ctx.createLinearGradient(0, shoulderY, 0, -10 * s);
    capeGrad.addColorStop(0, '#7e22ce');
    capeGrad.addColorStop(1, '#3b0764');
    ctx.fillStyle = capeGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.moveTo(-24 * s, shoulderY + 6 * s);
    ctx.bezierCurveTo(-48 * s, hipY + 4 * s, -52 * s, -16 * s, -36 * s, -10 * s);
    ctx.quadraticCurveTo(0, -4 * s, 36 * s, -10 * s);
    ctx.bezierCurveTo(52 * s, -16 * s, 48 * s, hipY + 4 * s, 24 * s, shoulderY + 6 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner starry lining sparkles
    drawFourPointStar(ctx, -30 * s, hipY + 12 * s, 4.5 * s, '#fef08a', 0.85);
    drawFourPointStar(ctx, 30 * s, hipY + 16 * s, 4 * s, '#f9a8d4', 0.85);
  }

  // 4. POSED A-STANCE CHIBI LEGS, BOTTOMS & 3/4 DETAILED FOOTWEAR
  drawChibiLegsAndShoes(ctx, hipY, legH, s, pal, bottomItem, shoeItem, inkW, isBaby);

  // 5. 3-TONE TAILORED ANIME TORSO, COLLARS, SLEEVES & FINGERED CHIBI HANDS
  drawChibiTorsoAndArms(ctx, shoulderY, hipY, torsoH, s, pal, topItem, inkW, pose, time, age);

  // 6. SCULPTED ANIME HEAD, JEWEL EYES, SMOOTH BLINK, BANGS & ACCESSORIES
  ctx.save();
  ctx.translate(0, headCY);
  const headTilt =
    pose === 'peace' ? 0.055 : pose === 'runway' ? -0.045 : Math.sin(time * 2.1) * 0.025;
  ctx.rotate(headTilt);

  // Cute rounded anime ears with warm blush & inner fold line
  for (const dir of [-1, 1]) {
    ctx.fillStyle = pal.skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.ellipse(dir * headR * 0.95, headR * 0.14, headR * 0.17, headR * 0.22, dir * -0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = pal.blush;
    ctx.globalAlpha = 0.38;
    ctx.beginPath();
    ctx.arc(dir * headR * 0.95, headR * 0.14, headR * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = INK_SKIN;
    ctx.lineWidth = Math.max(1.1, 1.4 * s);
    ctx.beginPath();
    ctx.arc(dir * headR * 0.94, headR * 0.14, headR * 0.07, dir === -1 ? -0.8 : 2.3, dir === -1 ? 1.2 : 4.2);
    ctx.stroke();
  }

  // Sculpted Anime Chibi Face Contour (soft plump cheeks + gentle chin, warm vertical skin gradient!)
  const faceGrad = ctx.createLinearGradient(0, -headR, 0, headR);
  faceGrad.addColorStop(0, celHighlight(pal.skin, 0.12));
  faceGrad.addColorStop(0.65, pal.skin);
  faceGrad.addColorStop(1, celShadow(pal.skin, 0.08));

  const traceFacePath = () => {
    ctx.beginPath();
    ctx.moveTo(0, -headR * 0.95);
    ctx.bezierCurveTo(headR * 0.88, -headR * 0.95, headR * 1.03, -headR * 0.18, headR * 0.99, headR * 0.25);
    ctx.bezierCurveTo(headR * 0.95, headR * 0.74, headR * 0.44, headR * 0.97, 0, headR * 0.99);
    ctx.bezierCurveTo(-headR * 0.44, headR * 0.97, -headR * 0.95, headR * 0.74, -headR * 0.99, headR * 0.25);
    ctx.bezierCurveTo(-headR * 1.03, -headR * 0.18, -headR * 0.88, -headR * 0.95, 0, -headR * 0.95);
    ctx.closePath();
  };

  traceFacePath();
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Clip soft under-bang forehead cel-shadow & airbrushed cheek blush inside face contour
  ctx.save();
  traceFacePath();
  ctx.clip();

  // Soft cast shadow from bangs across upper forehead
  ctx.fillStyle = pal.skinShadow;
  ctx.globalAlpha = 0.28;
  ctx.beginPath();
  ctx.ellipse(0, -headR * 0.56, headR * 0.95, headR * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Airbrushed radial rosy cheek blush + cute kawaii white gloss dots + /// strokes!
  for (const dir of [-1, 1]) {
    const bx = dir * headR * 0.55;
    const by = headR * 0.36;
    const blushA = happiness >= 65 || pose === 'peace' || pose === 'judge_love' ? 0.56 : 0.36;
    const bGrad = ctx.createRadialGradient(bx, by, 1, bx, by, headR * 0.24);
    bGrad.addColorStop(0, rgbaHex(pal.blush, blushA));
    bGrad.addColorStop(1, rgbaHex(pal.blush, 0));
    ctx.globalAlpha = 1;
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(bx, by, headR * 0.24, 0, Math.PI * 2);
    ctx.fill();

    // Diagonal anime blush marks
    ctx.strokeStyle = '#ff4d88';
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = Math.max(1.0, 1.35 * s);
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath();
      ctx.moveTo(bx + k * 4.4 * s - 1.8 * s, by + 2.8 * s);
      ctx.lineTo(bx + k * 4.4 * s + 1.8 * s, by - 2.8 * s);
      ctx.stroke();
    }

    // Tiny white anime cheek-shine dot!
    ctx.globalAlpha = 0.82;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(bx - dir * 3 * s, by - 3.5 * s, 2.4 * s, 1.4 * s, dir * -0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Crisp outer face ink line
  traceFacePath();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.stroke();

  // Smooth periodic natural blink (short 150ms blink every 3.8s!)
  const blinkCycle = (time + avatarStyle * 0.7) % 3.8;
  const blinking = blinkCycle > 3.64;
  drawAnimeFaceFeatures(ctx, headR, s, pal, { happiness, burnout, blinking, pose, isBaby });

  // 7. SCULPTED FRONT BANGS, CHEEK LOCKS, DUAL ANGEL-RING SHINE & AHOGE!
  drawFrontHair(ctx, headR, s, hairStyle, hairFill, hairShade, hairHi, inkW, hairBounce);

  // 8. DETAILED 3-TONE KAWAII HEADWEAR & EYEWEAR (`outfit.head`: 1..5)
  drawHeadAccessory(ctx, headR, s, headItem, inkW);

  // 9. GLOSSY FLOATING MANGA EMOTE SPEECH PILL
  const activeEmote =
    emote ||
    (burnout === 1 ? '💦' : pose === 'judge_ick' ? '💀' : pose === 'judge_love' ? '😍' : happiness >= 82 ? '✨' : '');
  if (activeEmote) {
    drawMangaEmoteBubble(ctx, headR * 1.04, -headR * 0.76, s, activeEmote, time);
  }

  ctx.restore(); // end head
  ctx.restore(); // end character
}

// ============================================================================
// 6 MULTI-STRAND CEL-SHADED ANIME HAIRSTYLES
// ============================================================================

function drawBackHair(ctx, x, headCY, r, s, hairStyle, hairFill, hairShade, hairHi, inkW, bounce) {
  ctx.save();
  ctx.translate(x, headCY);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  if (hairStyle === 1) {
    // Ribbon Twin-Tails with flowing S-curves, strand tips & 3D pleated satin bows!
    for (const dir of [-1, 1]) {
      const tailGrad = ctx.createLinearGradient(0, -r * 0.35, 0, r * 1.65);
      tailGrad.addColorStop(0, hairFill);
      tailGrad.addColorStop(0.7, hairShade);
      tailGrad.addColorStop(1, celHighlight(hairFill, 0.22));
      ctx.fillStyle = tailGrad;

      ctx.beginPath();
      ctx.moveTo(dir * r * 0.74, -r * 0.34);
      ctx.bezierCurveTo(dir * r * 1.72, -r * 0.4, dir * r * 1.85, r * 0.85 + bounce * 0.35, dir * r * 1.38, r * 1.62 + bounce);
      ctx.lineTo(dir * r * 1.18, r * 1.42 + bounce * 0.9);
      ctx.lineTo(dir * r * 1.08, r * 1.58 + bounce);
      ctx.bezierCurveTo(dir * r * 0.88, r * 1.18, dir * r * 0.88, r * 0.52, dir * r * 0.72, r * 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner hair strand crease
      ctx.strokeStyle = INK_SOFT;
      ctx.lineWidth = inkW * 0.65;
      ctx.beginPath();
      ctx.moveTo(dir * r * 1.15, -r * 0.05);
      ctx.quadraticCurveTo(dir * r * 1.45, r * 0.65, dir * r * 1.24, r * 1.22 + bounce * 0.6);
      ctx.stroke();

      // 3D Pleated Satin Twin-Tail Bow + Fluttering Ribbon Tails!
      ctx.strokeStyle = INK;
      ctx.lineWidth = inkW * 0.85;
      ctx.fillStyle = '#ff6ea8';
      const rx = dir * r * 0.96;
      const ry = -r * 0.26;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + dir * r * 0.26, ry - r * 0.16);
      ctx.lineTo(rx + dir * r * 0.22, ry + r * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - dir * r * 0.18, ry - r * 0.14);
      ctx.lineTo(rx - dir * r * 0.16, ry + r * 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(rx, ry, r * 0.07, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (hairStyle === 4) {
    // Wavy Starlight Long Flowing Locks with inner neck depth shadow
    const longGrad = ctx.createLinearGradient(0, -r * 0.3, 0, r * 2.05);
    longGrad.addColorStop(0, hairFill);
    longGrad.addColorStop(0.65, hairShade);
    longGrad.addColorStop(1, celHighlight(hairFill, 0.28));
    ctx.fillStyle = longGrad;
    ctx.beginPath();
    ctx.moveTo(-r * 0.98, -r * 0.22);
    ctx.bezierCurveTo(-r * 1.42, r * 0.55, -r * 1.32, r * 1.65 + bounce, -r * 0.92, r * 1.92 + bounce);
    ctx.quadraticCurveTo(-r * 0.45, r * 2.12 + bounce, 0, r * 1.96 + bounce);
    ctx.quadraticCurveTo(r * 0.45, r * 2.12 + bounce, r * 0.92, r * 1.92 + bounce);
    ctx.bezierCurveTo(r * 1.32, r * 1.65 + bounce, r * 1.42, r * 0.55, r * 0.98, -r * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner dark neck-cavity depth layer
    ctx.fillStyle = celShadow(hairFill, 0.38);
    ctx.beginPath();
    ctx.ellipse(0, r * 0.95, r * 0.72, r * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (hairStyle === 5) {
    // Soft Cloud Curls Halo with pastel star sprinkles
    ctx.fillStyle = hairFill;
    ctx.beginPath();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.82 + (i / 8) * Math.PI * 1.36;
      const px = Math.cos(a) * r * 1.06;
      const py = Math.sin(a) * r * 1.02 + r * 0.12;
      ctx.moveTo(px + r * 0.36, py);
      ctx.arc(px, py, r * 0.36, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();
  } else if (hairStyle === 2) {
    // Tousled Shonen Hero Multi-Spikes!
    ctx.fillStyle = hairShade;
    ctx.beginPath();
    ctx.moveTo(-r * 0.94, -r * 0.15);
    ctx.lineTo(-r * 1.34, r * 0.18 + bounce * 0.3);
    ctx.lineTo(-r * 1.04, r * 0.38);
    ctx.lineTo(-r * 1.26, r * 0.76 + bounce * 0.4);
    ctx.lineTo(-r * 0.74, r * 0.82);
    ctx.lineTo(r * 0.74, r * 0.82);
    ctx.lineTo(r * 1.26, r * 0.76 + bounce * 0.4);
    ctx.lineTo(r * 1.04, r * 0.38);
    ctx.lineTo(r * 1.34, r * 0.18 + bounce * 0.3);
    ctx.lineTo(r * 0.94, -r * 0.15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Fluffy Wolf-Cut (0) & Sleek Hime Bob (3) layered neck silhouette
    ctx.fillStyle = hairShade;
    ctx.beginPath();
    if (hairStyle === 3) {
      // Rounded Sleek Bob back
      ctx.moveTo(-r * 1.02, -r * 0.1);
      ctx.quadraticCurveTo(-r * 1.18, r * 0.76, -r * 0.84, r * 0.92);
      ctx.lineTo(r * 0.84, r * 0.92);
      ctx.quadraticCurveTo(r * 1.18, r * 0.76, r * 1.02, -r * 0.1);
    } else {
      // Feathered Wolf-Cut flicked wisps!
      ctx.moveTo(-r * 0.98, -r * 0.05);
      ctx.quadraticCurveTo(-r * 1.14, r * 0.4, -r * 1.28, r * 0.58 + bounce * 0.3);
      ctx.lineTo(-r * 0.98, r * 0.66);
      ctx.lineTo(-r * 1.14, r * 0.96 + bounce * 0.4);
      ctx.lineTo(-r * 0.7, r * 0.88);
      ctx.lineTo(r * 0.7, r * 0.88);
      ctx.lineTo(r * 1.14, r * 0.96 + bounce * 0.4);
      ctx.lineTo(r * 0.98, r * 0.66);
      ctx.lineTo(r * 1.28, r * 0.58 + bounce * 0.3);
      ctx.quadraticCurveTo(r * 1.14, r * 0.4, r * 0.98, -r * 0.05);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawFrontHair(ctx, r, s, hairStyle, hairFill, hairShade, hairHi, inkW, bounce) {
  ctx.save();
  const crownGrad = ctx.createLinearGradient(0, -r * 1.18, 0, r * 0.68);
  crownGrad.addColorStop(0, celHighlight(hairFill, 0.18));
  crownGrad.addColorStop(0.55, hairFill);
  crownGrad.addColorStop(1, hairShade);

  ctx.fillStyle = crownGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  ctx.beginPath();
  ctx.moveTo(-r * 1.05, r * 0.06);
  ctx.bezierCurveTo(-r * 1.16, -r * 0.82, -r * 0.58, -r * 1.18, 0, -r * 1.16);
  ctx.bezierCurveTo(r * 0.58, -r * 1.18, r * 1.16, -r * 0.82, r * 1.05, r * 0.06);

  if (hairStyle === 3) {
    // Sleek Hime Cut: Blunt princess bangs + straight cheek-framing hime locks!
    ctx.lineTo(r * 0.98, r * 0.76);
    ctx.lineTo(r * 0.73, r * 0.7);
    ctx.lineTo(r * 0.72, -r * 0.2);
    ctx.quadraticCurveTo(r * 0.35, -r * 0.14, 0, -r * 0.15);
    ctx.quadraticCurveTo(-r * 0.35, -r * 0.14, -r * 0.72, -r * 0.2);
    ctx.lineTo(-r * 0.73, r * 0.7);
    ctx.lineTo(-r * 0.98, r * 0.76);
  } else {
    // Feathered Multi-Strand Anime Bangs + Cheek-Framing Side Locks!
    ctx.quadraticCurveTo(r * 1.02, r * 0.56, r * 0.84, r * 0.64);
    ctx.quadraticCurveTo(r * 0.74, r * 0.22, r * 0.76, -r * 0.12);
    ctx.quadraticCurveTo(r * 0.62, -r * 0.02, r * 0.44, -r * 0.06);
    ctx.quadraticCurveTo(r * 0.28, -r * 0.34, r * 0.08, -r * 0.01);
    ctx.quadraticCurveTo(-r * 0.1, -r * 0.36, -r * 0.32, -r * 0.04);
    ctx.quadraticCurveTo(-r * 0.56, -r * 0.3, -r * 0.76, -r * 0.12);
    ctx.quadraticCurveTo(-r * 0.74, r * 0.22, -r * 0.84, r * 0.64);
    ctx.quadraticCurveTo(-r * 1.02, r * 0.56, -r * 1.05, r * 0.06);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Delicate inner hair-part strand lines
  ctx.strokeStyle = INK_SOFT;
  ctx.lineWidth = inkW * 0.55;
  ctx.beginPath();
  ctx.moveTo(-r * 0.22, -r * 0.82);
  ctx.quadraticCurveTo(-r * 0.28, -r * 0.45, -r * 0.24, -r * 0.16);
  ctx.moveTo(r * 0.26, -r * 0.78);
  ctx.quadraticCurveTo(r * 0.32, -r * 0.44, r * 0.26, -r * 0.16);
  ctx.stroke();

  // Dual-Layer Glossy Anime "Angel-Ring" Specular Hair Highlight!
  ctx.save();
  ctx.globalAlpha = 0.52;
  ctx.strokeStyle = hairHi;
  ctx.lineWidth = Math.max(3.2, 6 * s);
  ctx.beginPath();
  ctx.arc(0, -r * 0.16, r * 0.68, Math.PI * 1.2, Math.PI * 1.54);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -r * 0.16, r * 0.68, Math.PI * 1.62, Math.PI * 1.8);
  ctx.stroke();

  ctx.globalAlpha = 0.78;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-r * 0.34, -r * 0.68, r * 0.11, r * 0.045, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Cute Pastel Hairpins on Hime Bob (3) & Wavy Starlight (4)!
  if (hairStyle === 3) {
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(r * 0.68, -r * 0.14);
    ctx.lineTo(r * 0.9, -r * 0.2);
    ctx.moveTo(r * 0.7, -r * 0.05);
    ctx.lineTo(r * 0.92, -r * 0.11);
    ctx.stroke();
  } else if (hairStyle === 4 || hairStyle === 5) {
    drawFourPointStar(ctx, -r * 0.72, -r * 0.24, r * 0.16, '#fef08a', 0.95);
  }

  // Springy Bouncy Anime "Ahoge" Top-Strand!
  ctx.fillStyle = celHighlight(hairFill, 0.14);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW * 0.88;
  ctx.beginPath();
  ctx.moveTo(-r * 0.04, -r * 1.1);
  ctx.quadraticCurveTo(r * 0.18, -r * 1.56 + bounce * 0.55, r * 0.45, -r * 1.3 + bounce);
  ctx.quadraticCurveTo(r * 0.16, -r * 1.28 + bounce * 0.4, r * 0.08, -r * 1.08);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ============================================================================
// 6-LAYER LUMINOUS JEWEL ANIME EYES & KAWAII EXPRESSIONS
// ============================================================================

function drawAnimeFaceFeatures(ctx, r, s, pal, { happiness, burnout, blinking, pose, isBaby }) {
  const eyeY = r * 0.13;
  const eyeX = r * 0.38;
  const eyeW = (isBaby ? 0.255 : 0.24) * r;
  const eyeH = (isBaby ? 0.285 : 0.27) * r;

  for (const dir of [-1, 1]) {
    const ex = dir * eyeX;

    if (burnout === 1 || pose === 'judge_ick') {
      // Expressive Anime >_< Squeezed Eyes + Tiny Teardrop!
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(2.2, 3 * s);
      ctx.beginPath();
      if (dir === -1) {
        ctx.moveTo(ex - eyeW * 0.82, eyeY - eyeH * 0.46);
        ctx.lineTo(ex + eyeW * 0.65, eyeY);
        ctx.lineTo(ex - eyeW * 0.82, eyeY + eyeH * 0.46);
      } else {
        ctx.moveTo(ex + eyeW * 0.82, eyeY - eyeH * 0.46);
        ctx.lineTo(ex - eyeW * 0.65, eyeY);
        ctx.lineTo(ex + eyeW * 0.82, eyeY + eyeH * 0.46);
      }
      ctx.stroke();
      continue;
    }

    // Idol Wink on right eye during Peace Pose, or both eyes during natural blink!
    const isWink = dir === 1 && pose === 'peace';
    if (blinking || isWink) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(2.3, 3.2 * s);
      ctx.beginPath();
      ctx.arc(ex, eyeY + eyeH * 0.22, eyeW * 0.88, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
      // Cute outer eyelash flick on wink
      ctx.beginPath();
      ctx.moveTo(ex + dir * eyeW * 0.82, eyeY + eyeH * 0.02);
      ctx.lineTo(ex + dir * eyeW * 1.05, eyeY - eyeH * 0.14);
      ctx.stroke();
      continue;
    }

    // 1. Crisp white sclera + soft upper lash shadow
    ctx.save();
    ctx.fillStyle = '#fffcfd';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, eyeW, eyeH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.clip();

    ctx.fillStyle = 'rgba(139, 92, 246, 0.18)';
    ctx.fillRect(ex - eyeW, eyeY - eyeH, eyeW * 2, eyeH * 0.52);

    // 2. 4-Stop Jewel Iris Gradient (deep shadow top -> saturated iris -> luminous pastel bounce crescent!)
    const irisGrad = ctx.createLinearGradient(ex, eyeY - eyeH * 0.85, ex, eyeY + eyeH * 0.95);
    irisGrad.addColorStop(0, '#1a0f2e');
    irisGrad.addColorStop(0.35, celShadow(pal.eyes, 0.25));
    irisGrad.addColorStop(0.68, pal.eyes);
    irisGrad.addColorStop(1, '#fbcfe8');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.ellipse(ex, eyeY + eyeH * 0.04, eyeW * 0.82, eyeH * 0.89, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Glowing lower-iris jewel crescent arc
    ctx.fillStyle = celHighlight(pal.eyes, 0.55);
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.ellipse(ex, eyeY + eyeH * 0.46, eyeW * 0.52, eyeH * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // 4. Deep velvet pupil center
    ctx.fillStyle = '#180d29';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY + eyeH * 0.04, eyeW * 0.39, eyeH * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();

    // 5. Dual glossy white catchlights + shimmering starlight!
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex - eyeW * 0.32, eyeY - eyeH * 0.34, eyeW * 0.3, eyeH * 0.24, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + eyeW * 0.3, eyeY + eyeH * 0.34, eyeW * 0.14, 0, Math.PI * 2);
    ctx.fill();

    if (happiness >= 75 || pose === 'judge_love' || pose === 'peace' || pose === 'runway') {
      drawFourPointStar(ctx, ex + eyeW * 0.18, eyeY - eyeH * 0.12, eyeW * 0.34, '#fffef0', 0.96);
    }
    ctx.restore(); // end sclera clip

    // 6. Expressive Arched Upper Eyelash with Winged Outer Flick + Delicate Eyelid Crease!
    ctx.strokeStyle = '#32183a';
    ctx.lineWidth = Math.max(2.5, 3.8 * s);
    ctx.beginPath();
    ctx.arc(ex, eyeY + eyeH * 0.14, eyeW * 1.02, Math.PI * 1.07, Math.PI * 1.93);
    ctx.stroke();

    // Cute outer eyelash wing tip
    ctx.lineWidth = Math.max(1.8, 2.6 * s);
    ctx.beginPath();
    ctx.moveTo(ex + dir * eyeW * 0.94, eyeY - eyeH * 0.24);
    ctx.lineTo(ex + dir * eyeW * 1.15, eyeY - eyeH * 0.38);
    ctx.stroke();

    // Subtle lower lash accent
    ctx.strokeStyle = INK_SKIN;
    ctx.lineWidth = Math.max(1.1, 1.5 * s);
    ctx.beginPath();
    ctx.arc(ex, eyeY - eyeH * 0.05, eyeW * 0.92, Math.PI * 0.32, Math.PI * 0.68);
    ctx.stroke();

    // Delicate double-eyelid crease & expressive eyebrow
    ctx.beginPath();
    ctx.arc(ex, eyeY + eyeH * 0.02, eyeW * 0.95, Math.PI * 1.22, Math.PI * 1.78);
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.4, 1.9 * s);
    ctx.beginPath();
    ctx.arc(ex, eyeY - eyeH * 0.72, eyeW * 0.68, Math.PI * 1.2, Math.PI * 1.8);
    ctx.stroke();
  }

  // Delicate shaded anime button nose
  ctx.fillStyle = INK_SKIN;
  ctx.beginPath();
  ctx.arc(0, r * 0.31, Math.max(1.3, 1.8 * s), 0, Math.PI * 2);
  ctx.fill();

  // Expressive Detailed Kawaii Mouth (with tooth gleam & coral tongue!)
  const my = r * 0.53;
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.7, 2.2 * s);
  if (burnout === 1 || happiness < 36 || pose === 'judge_ick') {
    ctx.beginPath();
    ctx.arc(0, my + r * 0.14, r * 0.14, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  } else if (happiness >= 66 || pose === 'peace' || pose === 'judge_love' || pose === 'runway') {
    ctx.save();
    ctx.fillStyle = '#9f1239';
    ctx.beginPath();
    ctx.moveTo(-r * 0.18, my - r * 0.03);
    ctx.quadraticCurveTo(0, my - r * 0.01, r * 0.18, my - r * 0.03);
    ctx.bezierCurveTo(r * 0.17, my + r * 0.24, -r * 0.17, my + r * 0.24, -r * 0.18, my - r * 0.03);
    ctx.closePath();
    ctx.fill();

    ctx.clip();
    // Crisp white anime upper tooth gleam
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-r * 0.16, my - r * 0.04, r * 0.32, r * 0.065);
    // Warm coral-pink tongue
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.ellipse(0, my + r * 0.14, r * 0.13, r * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(-r * 0.18, my - r * 0.03);
    ctx.quadraticCurveTo(0, my - r * 0.01, r * 0.18, my - r * 0.03);
    ctx.bezierCurveTo(r * 0.17, my + r * 0.24, -r * 0.17, my + r * 0.24, -r * 0.18, my - r * 0.03);
    ctx.closePath();
    ctx.stroke();
  } else {
    // Adorable ':3' kitty smile
    ctx.beginPath();
    ctx.moveTo(-r * 0.15, my);
    ctx.quadraticCurveTo(-r * 0.075, my + r * 0.1, 0, my + r * 0.02);
    ctx.quadraticCurveTo(r * 0.075, my + r * 0.1, r * 0.15, my);
    ctx.stroke();
  }
}

// ============================================================================
// 25 CUSTOM-TAILORED KAWAII / HARAJUKU GARMENTS & HEADWEAR
// ============================================================================

function drawHeadAccessory(ctx, r, s, headItem, inkW) {
  if (!headItem || headItem.index === 0) return;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  if (headItem.index === 1) {
    // Pastel Bear Knit Beanie with ribbed cuff & inner pink bear ears!
    for (const dir of [-1, 1]) {
      ctx.fillStyle = headItem.color;
      ctx.beginPath();
      ctx.arc(dir * r * 0.68, -r * 0.98, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.arc(dir * r * 0.68, -r * 0.98, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
    const hatGrad = ctx.createLinearGradient(0, -r * 1.25, 0, -r * 0.2);
    hatGrad.addColorStop(0, celHighlight(headItem.color, 0.22));
    hatGrad.addColorStop(1, headItem.color);
    ctx.fillStyle = hatGrad;
    ctx.beginPath();
    ctx.arc(0, -r * 0.24, r * 1.06, Math.PI * 1.04, Math.PI * 1.96);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = headItem.accent;
    ctx.beginPath();
    ctx.roundRect(-r * 1.08, -r * 0.43, r * 2.16, r * 0.27, 8 * s);
    ctx.fill();
    ctx.stroke();

    // Ribbed knit stitch marks on cuff
    ctx.strokeStyle = celShadow(headItem.color, 0.35);
    ctx.lineWidth = inkW * 0.6;
    for (let kx = -0.8; kx <= 0.8; kx += 0.32) {
      ctx.beginPath();
      ctx.moveTo(r * kx, -r * 0.41);
      ctx.lineTo(r * kx, -r * 0.18);
      ctx.stroke();
    }
  } else if (headItem.index === 2) {
    // Cat-Ear Cyber Headphones with glowing neon LED ears & plush earcups!
    ctx.strokeStyle = celHighlight(headItem.color, 0.2);
    ctx.lineWidth = 6.5 * s;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.1, Math.PI * 1.06, Math.PI * 1.94);
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    for (const dir of [-1, 1]) {
      ctx.fillStyle = headItem.color;
      ctx.beginPath();
      ctx.moveTo(dir * r * 0.44, -r * 0.98);
      ctx.lineTo(dir * r * 0.75, -r * 1.46);
      ctx.lineTo(dir * r * 0.92, -r * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = headItem.accent;
      ctx.beginPath();
      ctx.moveTo(dir * r * 0.53, -r * 0.98);
      ctx.lineTo(dir * r * 0.73, -r * 1.28);
      ctx.lineTo(dir * r * 0.83, -r * 0.86);
      ctx.closePath();
      ctx.fill();

      // Puffy studio earcups with glowing LED ring
      ctx.fillStyle = '#fff1f8';
      ctx.beginPath();
      ctx.ellipse(dir * r * 1.02, r * 0.11, r * 0.14, r * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = headItem.color;
      ctx.beginPath();
      ctx.ellipse(dir * r * 1.1, r * 0.11, r * 0.15, r * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = headItem.accent;
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.ellipse(dir * r * 1.12, r * 0.11, r * 0.07, r * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = inkW;
    }
  } else if (headItem.index === 3) {
    // Heart-Tint Clout Shades with glossy rose gradient & gold bridge!
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(-r * 0.14, r * 0.08);
    ctx.quadraticCurveTo(0, r * 0.02, r * 0.14, r * 0.08);
    ctx.stroke();

    for (const dir of [-1, 1]) {
      drawKawaiiHeart(ctx, dir * r * 0.4, r * 0.13, r * 0.35, 'rgba(255, 77, 148, 0.86)', '#fffef0');
    }
  } else if (headItem.index === 4) {
    // Star-Clip Street Cap with 3D curved visor & Y2K star pins
    const capGrad = ctx.createLinearGradient(0, -r * 1.2, 0, -r * 0.2);
    capGrad.addColorStop(0, celHighlight(headItem.color, 0.22));
    capGrad.addColorStop(1, headItem.color);
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.arc(0, -r * 0.24, r * 1.06, Math.PI * 1.04, Math.PI * 1.96);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = celShadow(headItem.color, 0.18);
    ctx.beginPath();
    ctx.ellipse(r * 0.18, -r * 0.28, r * 1.16, r * 0.19, 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawFourPointStar(ctx, -r * 0.42, -r * 0.58, r * 0.21, headItem.accent, 1);
    drawFourPointStar(ctx, -r * 0.14, -r * 0.66, r * 0.13, '#ffffff', 0.95);
  } else if (headItem.index === 5) {
    // Harajuku Ribbon Beret (★★★ Legendary) with French volume, satin bow & gold star charm!
    const beretGrad = ctx.createLinearGradient(-r, -r * 1.2, r, -r * 0.4);
    beretGrad.addColorStop(0, celHighlight(headItem.color, 0.26));
    beretGrad.addColorStop(0.6, headItem.color);
    beretGrad.addColorStop(1, celShadow(headItem.color, 0.24));
    ctx.fillStyle = beretGrad;
    ctx.beginPath();
    ctx.ellipse(r * 0.08, -r * 0.8, r * 1.08, r * 0.44, -0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Beret stem & dangling star
    ctx.beginPath();
    ctx.moveTo(r * 0.04, -r * 1.22);
    ctx.lineTo(r * 0.1, -r * 1.32);
    ctx.stroke();
    drawFourPointStar(ctx, -r * 0.5, -r * 0.72, r * 0.23, headItem.accent, 1);
  }
  ctx.restore();
}

function drawChibiTorsoAndArms(ctx, shoulderY, hipY, torsoH, s, pal, topItem, inkW, pose, time, age) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  // Neck with soft chin cast-shadow
  ctx.fillStyle = pal.skinShadow;
  ctx.beginPath();
  ctx.roundRect(-7.5 * s, shoulderY - 9 * s, 15 * s, 14 * s, 5 * s);
  ctx.fill();
  ctx.stroke();

  const isPuffy = topItem.index === 1 || topItem.index === 4;
  const topW = (isPuffy ? 68 : 56) * s;
  const hemH = topItem.index === 4 ? torsoH * 0.84 : torsoH + 4 * s;

  // Puffy 3D Hoodie Hood Collar behind neck (index 1) or Fur Couture Collar (index 6)
  if (topItem.index === 1 || topItem.index === 6) {
    ctx.fillStyle = topItem.index === 6 ? '#fff9fc' : celShadow(topItem.color, 0.12);
    ctx.beginPath();
    ctx.ellipse(0, shoulderY + 3 * s, 28 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 3-Tone Cel-Shaded Garment Body Gradient!
  const topGrad = ctx.createLinearGradient(-topW * 0.5, shoulderY, topW * 0.5, shoulderY + hemH);
  topGrad.addColorStop(0, celHighlight(topItem.color, 0.2));
  topGrad.addColorStop(0.55, topItem.color);
  topGrad.addColorStop(1, celShadow(topItem.color, 0.2));

  ctx.fillStyle = topGrad;
  ctx.beginPath();
  ctx.moveTo(-21 * s, shoulderY);
  ctx.quadraticCurveTo(-topW * 0.55, shoulderY + hemH * 0.45, -topW * 0.5, shoulderY + hemH);
  ctx.quadraticCurveTo(0, shoulderY + hemH + 5.5 * s, topW * 0.5, shoulderY + hemH);
  ctx.quadraticCurveTo(topW * 0.55, shoulderY + hemH * 0.45, 21 * s, shoulderY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Garment-Specific Tailoring Details!
  if (topItem.index === 0) {
    // Cloud Ringer Tee: ribbed contrast collar + shooting-star emblem
    ctx.strokeStyle = topItem.accent;
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath();
    ctx.arc(0, shoulderY + 2 * s, 11 * s, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    drawFourPointStar(ctx, 0, shoulderY + hemH * 0.52, 9.5 * s, '#fef08a', 0.96);
  } else if (topItem.index === 1) {
    // Oversized Lavender Hoodie: ribbed hem band, kangaroo pocket, folds & aglet drawstrings!
    ctx.fillStyle = topItem.accent;
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 0.78;
    ctx.beginPath();
    ctx.moveTo(-16 * s, shoulderY + hemH * 0.55);
    ctx.lineTo(16 * s, shoulderY + hemH * 0.55);
    ctx.lineTo(20 * s, shoulderY + hemH * 0.88);
    ctx.lineTo(-20 * s, shoulderY + hemH * 0.88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4 * s;
    for (const dx of [-6, 6]) {
      ctx.beginPath();
      ctx.moveTo(dx * s, shoulderY + 6 * s);
      ctx.lineTo(dx * 1.15 * s, shoulderY + 23 * s);
      ctx.stroke();
    }
    drawFourPointStar(ctx, 11 * s, shoulderY + 18 * s, 4.5 * s, '#fef08a', 0.9);
  } else if (topItem.index === 2) {
    // Thrifted Patchwork Cardigan: warm color-blocked panels, graphic inner tee & wood buttons
    ctx.fillStyle = topItem.accent;
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 0.78;
    ctx.beginPath();
    ctx.moveTo(-9 * s, shoulderY);
    ctx.lineTo(-6 * s, shoulderY + hemH);
    ctx.lineTo(6 * s, shoulderY + hemH);
    ctx.lineTo(9 * s, shoulderY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    for (const by of [0.35, 0.58, 0.8]) {
      ctx.beginPath();
      ctx.arc(-8.5 * s, shoulderY + hemH * by, 2 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (topItem.index === 3) {
    // Tokyo Varsity Bomber: striped rib-knit hem, snap placket & golden star emblem
    ctx.strokeStyle = topItem.accent;
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath();
    ctx.moveTo(0, shoulderY + 2 * s);
    ctx.lineTo(0, shoulderY + hemH);
    ctx.stroke();
    drawFourPointStar(ctx, 12 * s, shoulderY + 18 * s, 6.5 * s, '#fef08a', 1);
  } else if (topItem.index === 4) {
    // Y2K Cyber-Pop Cropped Puffer: horizontal quilted puffer baffles + glossy highlights!
    ctx.strokeStyle = INK_SOFT;
    ctx.lineWidth = inkW * 0.65;
    for (const qy of [0.34, 0.67]) {
      ctx.beginPath();
      ctx.moveTo(-topW * 0.46, shoulderY + hemH * qy);
      ctx.quadraticCurveTo(0, shoulderY + hemH * qy + 3 * s, topW * 0.46, shoulderY + hemH * qy);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.moveTo(-14 * s, shoulderY + 8 * s);
    ctx.lineTo(-18 * s, shoulderY + hemH * 0.72);
    ctx.stroke();
  } else if (topItem.index === 5 || topItem.index === 6) {
    // Academy Ribbon Blazer / Idol Starlight Coat: crisp white dress-shirt V-panel, lapels & ribbon/gold clasps!
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 0.8;
    ctx.beginPath();
    ctx.moveTo(-12 * s, shoulderY);
    ctx.lineTo(0, shoulderY + hemH * 0.62);
    ctx.lineTo(12 * s, shoulderY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (topItem.index === 5) {
      drawKawaiiHeart(ctx, 0, shoulderY + 12 * s, 7 * s, topItem.accent, INK);
      drawFourPointStar(ctx, 13 * s, shoulderY + 22 * s, 5 * s, '#fde047', 1);
    } else {
      drawFourPointStar(ctx, 0, shoulderY + 14 * s, 7 * s, '#fde047', 1);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.2 * s;
      ctx.beginPath();
      ctx.moveTo(-10 * s, shoulderY + 26 * s);
      ctx.quadraticCurveTo(0, shoulderY + 31 * s, 10 * s, shoulderY + 26 * s);
      ctx.stroke();
    }
  }

  // Expressive Curved Sleeves & Fingered Chibi Hands!
  const sleeveBase = topItem.index === 3 ? topItem.accent : topItem.index === 0 ? pal.skin : topItem.color;
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * 22 * s, shoulderY + 6 * s);
    const raisePeace = dir === 1 && pose === 'peace';
    const holdPhone = dir === 1 && pose === 'phone' && age >= 11;
    const onHip = dir === -1 && (pose === 'runway' || pose === 'peace');
    const wave = Math.sin(time * 2.2 + dir) * 0.06;

    const armRot = raisePeace
      ? -2.42 + wave
      : holdPhone
        ? -0.78
        : onHip
          ? -dir * 0.44
          : -dir * 0.28 + wave;
    ctx.rotate(armRot);

    // Tapered curved anime sleeve (wider at cuff for oversized hoodie!)
    const cuffW = (topItem.index === 1 ? 9.2 : 7.4) * s;
    const armLen = torsoH * 0.76;
    const slGrad = ctx.createLinearGradient(-8 * s, 0, 8 * s, armLen);
    slGrad.addColorStop(0, celHighlight(sleeveBase, 0.16));
    slGrad.addColorStop(1, celShadow(sleeveBase, 0.14));
    ctx.fillStyle = slGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;

    ctx.beginPath();
    ctx.moveTo(-6.5 * s, 0);
    ctx.quadraticCurveTo(-cuffW * 1.08, armLen * 0.55, -cuffW, armLen);
    ctx.quadraticCurveTo(0, armLen + 3 * s, cuffW, armLen);
    ctx.quadraticCurveTo(cuffW * 1.08, armLen * 0.55, 6.5 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cute Chibi Hand with Thumb Bump!
    ctx.fillStyle = pal.skin;
    ctx.beginPath();
    ctx.arc(0, armLen + 4 * s, 6.4 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Little thumb
    ctx.beginPath();
    ctx.arc(-dir * 5.2 * s, armLen + 2.5 * s, 2.8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (raisePeace) {
      // Adorable 2-finger V-Peace Sign!
      ctx.fillStyle = pal.skin;
      ctx.lineWidth = inkW * 0.82;
      for (const ang of [-0.28, 0.28]) {
        ctx.save();
        ctx.translate(0, armLen + 7 * s);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.roundRect(-2.3 * s, 0, 4.6 * s, 11 * s, 2.3 * s);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (holdPhone) {
      // Sleek Glowing Smartphone with Screen Glow!
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.roundRect(-6.5 * s, armLen - 3 * s, 14 * s, 22 * s, 3.5 * s);
      ctx.fill();
      ctx.stroke();
      drawKawaiiHeart(ctx, 0.5 * s, armLen + 8 * s, 4 * s, '#ff6ea8', null);
    }
    ctx.restore();
  }

  ctx.restore();
}

function drawChibiLegsAndShoes(ctx, hipY, legH, s, pal, bottomItem, shoeItem, inkW, isBaby) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  const footX = 14.5;

  // 1. Pleated Anime Academy Plaid Skirt (bottom === 4)
  if (bottomItem.index === 4 && !isBaby) {
    for (const dir of [-1, 1]) {
      const lx = dir * footX * s;
      // Tapered chibi leg + cute white school crew sock!
      ctx.fillStyle = pal.skin;
      ctx.beginPath();
      ctx.moveTo(lx - 6 * s, hipY);
      ctx.lineTo(lx - 5 * s, hipY + legH);
      ctx.lineTo(lx + 5 * s, hipY + legH);
      ctx.lineTo(lx + 6 * s, hipY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Knee blush
      ctx.fillStyle = pal.blush;
      ctx.globalAlpha = 0.32;
      ctx.beginPath();
      ctx.ellipse(lx, hipY + legH * 0.62, 3.8 * s, 2.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // White crew sock cuff above shoe
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(lx - 5.5 * s, hipY + legH * 0.74, 11 * s, legH * 0.26, 3 * s);
      ctx.fill();
      ctx.stroke();
    }

    // Multi-pleat flared skirt with cel-shaded alternating pleats & pink tartan stripe!
    const skGrad = ctx.createLinearGradient(-30 * s, hipY, 30 * s, hipY + legH * 0.58);
    skGrad.addColorStop(0, celHighlight(bottomItem.color, 0.18));
    skGrad.addColorStop(1, celShadow(bottomItem.color, 0.18));
    ctx.fillStyle = skGrad;
    ctx.beginPath();
    ctx.moveTo(-24 * s, hipY - 2 * s);
    ctx.lineTo(-34 * s, hipY + legH * 0.58);
    ctx.quadraticCurveTo(0, hipY + legH * 0.64, 34 * s, hipY + legH * 0.58);
    ctx.lineTo(24 * s, hipY - 2 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tartan accent stripe near hem
    ctx.strokeStyle = bottomItem.accent;
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(-31 * s, hipY + legH * 0.48);
    ctx.quadraticCurveTo(0, hipY + legH * 0.54, 31 * s, hipY + legH * 0.48);
    ctx.stroke();

    // Crisp box-pleat lines
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 0.65;
    for (const px of [-17, -6, 6, 17]) {
      ctx.beginPath();
      ctx.moveTo(px * 0.75 * s, hipY + 3 * s);
      ctx.lineTo(px * s, hipY + legH * 0.57);
      ctx.stroke();
    }
  } else {
    // 2. Tailored Shorts / Cloud Sweats / Techwear Cargos / Harajuku Denim / Velvet Trousers
    const pantW = (bottomItem.index === 2 || bottomItem.index === 5 ? 19.5 : 16) * s;
    const pantLen = bottomItem.index === 0 ? legH * 0.54 : legH;

    for (const dir of [-1, 1]) {
      const lx = dir * footX * s;
      if (bottomItem.index === 0) {
        ctx.fillStyle = pal.skin;
        ctx.beginPath();
        ctx.roundRect(lx - 5.5 * s, hipY, 11 * s, legH, 5.5 * s);
        ctx.fill();
        ctx.stroke();
      }

      const pGrad = ctx.createLinearGradient(lx - pantW * 0.5, hipY, lx + pantW * 0.5, hipY + pantLen);
      pGrad.addColorStop(0, celHighlight(bottomItem.color, 0.16));
      pGrad.addColorStop(1, celShadow(bottomItem.color, 0.18));
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.roundRect(lx - pantW * 0.5, hipY - 2 * s, pantW, pantLen, 7 * s);
      ctx.fill();
      ctx.stroke();

      if (bottomItem.index === 2) {
        // Techwear neon cargo strap & side pocket!
        ctx.strokeStyle = bottomItem.accent;
        ctx.lineWidth = 2.4 * s;
        ctx.beginPath();
        ctx.moveTo(lx + dir * 2 * s, hipY + pantLen * 0.34);
        ctx.quadraticCurveTo(lx + dir * 12 * s, hipY + pantLen * 0.55, lx + dir * 4 * s, hipY + pantLen * 0.76);
        ctx.stroke();
        ctx.strokeStyle = INK;
        ctx.lineWidth = inkW;
      } else if (bottomItem.index === 3) {
        // Rolled light-blue Harajuku denim cuff + star stitch
        ctx.fillStyle = bottomItem.accent;
        ctx.beginPath();
        ctx.roundRect(lx - pantW * 0.52, hipY + pantLen - 9.5 * s, pantW * 1.04, 8 * s, 3 * s);
        ctx.fill();
        ctx.stroke();
      } else if (bottomItem.index === 5) {
        // Runway Velvet gold satin side stripe
        ctx.strokeStyle = bottomItem.accent;
        ctx.lineWidth = 2.2 * s;
        ctx.beginPath();
        ctx.moveTo(lx + dir * pantW * 0.34, hipY);
        ctx.lineTo(lx + dir * pantW * 0.34, hipY + pantLen - 2 * s);
        ctx.stroke();
        ctx.strokeStyle = INK;
        ctx.lineWidth = inkW;
      }
    }
  }

  // 3. Detailed 3/4-Perspective Kawaii Footwear (Socks, Frog Clogs, Canvas Kicks, Hype Platforms, Mary-Janes, Idol Heels)!
  const shoeW = (shoeItem.index === 1 || shoeItem.index === 3 ? 24 : 20.5) * s;
  const shoeH = (shoeItem.index === 3 || shoeItem.index === 4 ? 17.5 : 14) * s;
  for (const dir of [-1, 1]) {
    const sx = dir * footX * s - shoeW * 0.5 + dir * 1.5 * s;
    const sy = -shoeH - 1 * s;

    const shGrad = ctx.createLinearGradient(sx, sy, sx, 0);
    shGrad.addColorStop(0, celHighlight(shoeItem.color, 0.22));
    shGrad.addColorStop(1, shoeItem.color);
    ctx.fillStyle = shGrad;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.roundRect(sx, sy, shoeW, shoeH, [8 * s, 8 * s, 5 * s, 5 * s]);
    ctx.fill();
    ctx.stroke();

    // Chunky sculpted platform sole
    ctx.fillStyle = shoeItem.accent;
    ctx.beginPath();
    ctx.roundRect(sx - 1.5 * s, -6 * s, shoeW + 3 * s, 6 * s, 3 * s);
    ctx.fill();
    ctx.stroke();

    if (shoeItem.index === 1) {
      // Adorable Kawaii Frog Eyes bumped onto Frog Clogs!
      for (const ex of [sx + shoeW * 0.32, sx + shoeW * 0.68]) {
        ctx.fillStyle = shoeItem.color;
        ctx.beginPath();
        ctx.arc(ex, sy, 3.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(ex, sy, 1.3 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (shoeItem.index === 2 || shoeItem.index === 3) {
      // Crisp white sneaker laces / neon hype stripe!
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8 * s;
      ctx.beginPath();
      ctx.moveTo(sx + shoeW * 0.3, sy + 4 * s);
      ctx.lineTo(sx + shoeW * 0.7, sy + 4 * s);
      ctx.moveTo(sx + shoeW * 0.28, sy + 7.5 * s);
      ctx.lineTo(sx + shoeW * 0.72, sy + 7.5 * s);
      ctx.stroke();
      ctx.strokeStyle = INK;
    } else if (shoeItem.index === 4 || shoeItem.index === 5) {
      // Gold/pink buckle strap & specular shine!
      drawFourPointStar(ctx, sx + shoeW * 0.5, sy + 5 * s, 3.8 * s, shoeItem.accent, 1);
    }
  }

  ctx.restore();
}

function drawMangaEmoteBubble(ctx, bx, by, s, emoji, time) {
  const floatY = Math.sin(time * 4.0) * 3.5 * s;
  ctx.save();
  ctx.translate(bx, by + floatY);

  // Soft drop shadow
  ctx.fillStyle = 'rgba(42, 18, 68, 0.22)';
  ctx.beginPath();
  ctx.roundRect(-19 * s, -16 * s, 38 * s, 33 * s, 15 * s);
  ctx.fill();

  ctx.fillStyle = '#fffcfd';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.6, 2.0 * s);
  ctx.beginPath();
  ctx.roundRect(-19 * s, -19 * s, 38 * s, 33 * s, 15 * s);
  ctx.fill();
  ctx.stroke();

  // Cute speech pointer tail
  ctx.beginPath();
  ctx.moveTo(-12 * s, 11 * s);
  ctx.lineTo(-17 * s, 18 * s);
  ctx.lineTo(-5 * s, 13 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.font = `${Math.round(17.5 * s)}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 0, -2 * s);
  ctx.restore();
}

// ============================================================================
// NPC CHIBI COMPANIONS & BUST PORTRAIT BADGE RENDERER
// ============================================================================

export const NPC_CHIBI_LOOKS = Object.freeze({
  family: { style: 1, hair: 3, hairHex: '#7c564c', outfit: { head: 0, top: 2, bottom: 3, shoes: 2 } },
  maya: { style: 1, hair: 3, hairHex: '#6b4c3a', outfit: { head: 5, top: 2, bottom: 4, shoes: 2 } },
  chloe: { style: 4, hair: 4, hairHex: '#d4a373', outfit: { head: 3, top: 4, bottom: 4, shoes: 3 } },
  dev: { style: 0, hair: 2, hairHex: '#1e1b2e', outfit: { head: 2, top: 1, bottom: 2, shoes: 2 } },
  partner: { style: 5, hair: 0, hairHex: '#6d5dfc', outfit: { head: 0, top: 3, bottom: 3, shoes: 3 } },
  sloane: { style: 2, hair: 3, hairHex: '#2e1f27', outfit: { head: 0, top: 5, bottom: 5, shoes: 5 } },
});

export function drawNpcChibi(ctx, npcKey, cx, groundY, scale = 0.72, { mood = 'happy', emoji = '', time = 0 } = {}) {
  const cfg = NPC_CHIBI_LOOKS[npcKey] || NPC_CHIBI_LOOKS.maya;
  const pose = mood === 'love' ? 'judge_love' : mood === 'ick' ? 'judge_ick' : 'idle';
  drawChibiCharacter(ctx, cx, groundY, scale, {
    age: 17,
    avatarStyle: cfg.style,
    hairStyle: cfg.hair,
    customHairHex: cfg.hairHex,
    outfit: cfg.outfit,
    happiness: mood === 'ick' ? 22 : mood === 'love' ? 94 : 76,
    pose,
    emote: emoji,
    time: time + (npcKey.charCodeAt(0) % 5),
  });
}

export function renderNpcPortrait(canvas, npcKey, optsOrMet = true) {
  if (!canvas) return;
  const opts = typeof optsOrMet === 'boolean' ? { met: optsOrMet } : optsOrMet || {};
  const { met = true, bond = 60, accent = '#ff6ea8', time = 0 } = opts;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = Number(canvas.getAttribute('width')) || 56;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const half = size * 0.5;
  const r = half - 2;
  const grad = ctx.createRadialGradient(half, half * 0.78, 3, half, half, half);
  grad.addColorStop(0, met ? rgbaHex(accent, 0.45) : 'rgba(71, 85, 105, 0.35)');
  grad.addColorStop(1, 'rgba(24, 13, 46, 0.95)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(half, half, r - 1, 0, Math.PI * 2);
  ctx.clip();
  if (!met) ctx.filter = 'grayscale(1) brightness(0.55)';
  drawNpcChibi(ctx, npcKey, half, size * 1.54, (size / 56) * 0.48, {
    mood: bond >= 75 ? 'love' : bond < 35 ? 'ick' : 'happy',
    time,
  });
  ctx.restore();

  ctx.strokeStyle = met ? accent : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(half, half, r, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// BESPOKE BOUTIQUE GARMENT THUMBNAIL & GACHAPON MACHINE ILLUSTRATORS
// ============================================================================

export function renderGarmentThumbnail(canvas, item, sizeOpt) {
  if (!canvas || !item) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = Number(sizeOpt || canvas.dataset.thumbSize) || 50;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const rarityCol = item.rarity === 3 ? '#fde047' : item.rarity === 2 ? '#f472b6' : '#a78bfa';
  const bg = ctx.createRadialGradient(size * 0.5, size * 0.42, 3, size * 0.5, size * 0.5, size * 0.55);
  bg.addColorStop(0, rgbaHex(rarityCol, 0.36));
  bg.addColorStop(1, 'rgba(28, 16, 52, 0.96)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(1, 1, size - 2, size - 2, 12);
  ctx.fill();

  const pal = AVATAR_STYLES[2];
  const s = size / 50;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(2, 2, size - 4, size - 4, 11);
  ctx.clip();

  if (item.slot === 'head') {
    ctx.save();
    ctx.translate(size * 0.5, size * 0.64);
    if (item.index === 0) {
      drawFrontHair(ctx, 16 * s, 0.42 * s, 0, '#d96b98', '#a8446e', '#ffc2dd', 1.6 * s, 0);
    } else {
      drawHeadAccessory(ctx, 16 * s, 0.44 * s, item, 1.7 * s);
    }
    ctx.restore();
  } else if (item.slot === 'top') {
    ctx.save();
    ctx.translate(size * 0.5, 2 * s);
    drawChibiTorsoAndArms(ctx, 10 * s, 38 * s, 26 * s, 0.52 * s, pal, item, 1.6 * s, 'idle', 0, 18);
    ctx.restore();
  } else if (item.slot === 'bottom') {
    ctx.save();
    ctx.translate(size * 0.5, 2 * s);
    drawChibiLegsAndShoes(ctx, 9 * s, 29 * s, 0.62 * s, pal, item, WARDROBE.shoes[0], 1.6 * s, false);
    ctx.restore();
  } else if (item.slot === 'shoes') {
    ctx.save();
    ctx.translate(size * 0.5, size * 0.78);
    const sw = 18 * s;
    const sh = 13.5 * s;
    for (const [dx, dy] of [[-8.5 * s, -2 * s], [7.5 * s, 2 * s]]) {
      const sx = dx - sw * 0.5;
      const sy = dy - sh;
      const shG = ctx.createLinearGradient(sx, sy, sx, dy);
      shG.addColorStop(0, celHighlight(item.color, 0.24));
      shG.addColorStop(1, item.color);
      ctx.fillStyle = shG;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6 * s;
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sh, [6 * s, 6 * s, 4 * s, 4 * s]);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = item.accent;
      ctx.beginPath();
      ctx.roundRect(sx - 1 * s, dy - 4.5 * s, sw + 2 * s, 4.5 * s, 2.5 * s);
      ctx.fill();
      ctx.stroke();

      if (item.index === 1) {
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(sx + sw * 0.35, sy, 2.4 * s, 0, Math.PI * 2);
        ctx.arc(sx + sw * 0.68, sy, 2.4 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (item.index >= 2) {
        drawFourPointStar(ctx, sx + sw * 0.52, sy + 4.5 * s, 3 * s, '#fffef0', 0.95);
      }
    }
    ctx.restore();
  }

  if (item.rarity >= 3) {
    drawFourPointStar(ctx, size - 10 * s, 10 * s, 4.5 * s, '#fef08a', 0.95);
  }
  ctx.restore();

  ctx.strokeStyle = rgbaHex(rarityCol, 0.72);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(1, 1, size - 2, size - 2, 12);
  ctx.stroke();
}

export function renderGachaMachine(canvas, pullArg = null, time = 0) {
  if (!canvas) return;
  const pullItem = pullArg?.slot ? pullArg : pullArg?.item || null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = 280;
  const h = 156;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = '100%';
  canvas.style.maxWidth = `${w}px`;
  canvas.style.height = 'auto';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Starry boutique backdrop
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, 155);
  bg.addColorStop(0, pullItem ? 'rgba(253, 224, 71, 0.32)' : 'rgba(244, 114, 182, 0.28)');
  bg.addColorStop(1, 'rgba(22, 12, 44, 0.95)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 16);
  ctx.fill();

  for (let i = 0; i < 6; i++) {
    drawFourPointStar(ctx, 24 + i * 46, 22 + ((i * 37) % 105), 5 + (i % 2) * 3, i % 2 === 0 ? '#fef08a' : '#f9a8d4', 0.75);
  }

  if (pullItem) {
    // Cracked-Open Glowing Two-Tone Capsule Shell halves!
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#ff6ea8';
    ctx.beginPath();
    ctx.arc(62, 92, 26, Math.PI * 0.9, Math.PI * 1.9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff9fc';
    ctx.beginPath();
    ctx.arc(218, 96, 26, Math.PI * 0.05, Math.PI * 1.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Central Radiant Spotlight Halo
    const halo = ctx.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, 64);
    halo.addColorStop(0, 'rgba(255, 251, 235, 0.9)');
    halo.addColorStop(1, 'rgba(255, 110, 168, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, 64, 0, Math.PI * 2);
    ctx.fill();

    // Render crisp mini-canvas of the pulled garment right in the spotlight!
    const tmp = document.createElement('canvas');
    renderGarmentThumbnail(tmp, pullItem, 84);
    ctx.drawImage(tmp, w * 0.5 - 42, h * 0.5 - 42, 84, 84);
  } else {
    // Adorable Harajuku Pastel Gachapon Capsule Machine!
    const cx = w * 0.5;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;

    // Pink machine base
    const baseGrad = ctx.createLinearGradient(cx - 46, 86, cx + 46, 144);
    baseGrad.addColorStop(0, '#ff80b5');
    baseGrad.addColorStop(1, '#db2777');
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.roundRect(cx - 44, 86, 88, 56, [8, 8, 14, 14]);
    ctx.fill();
    ctx.stroke();

    // Clear glass globe dome filled with colorful two-tone capsules!
    ctx.fillStyle = 'rgba(224, 242, 254, 0.32)';
    ctx.beginPath();
    ctx.arc(cx, 56, 44, 0, Math.PI * 2);
    ctx.fill();

    const balls = [
      [-18, 66, '#f472b6'], [4, 70, '#38bdf8'], [20, 64, '#fde047'],
      [-10, 48, '#a78bfa'], [12, 46, '#34d399'], [-2, 32, '#fb7185'],
    ];
    for (const [bx, by, bcol] of balls) {
      ctx.fillStyle = bcol;
      ctx.beginPath();
      ctx.arc(cx + bx, by + Math.sin(time * 3 + bx) * 1.5, 11, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx + bx, by + Math.sin(time * 3 + bx) * 1.5, 11, 0, Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + bx, by + Math.sin(time * 3 + bx) * 1.5, 11, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(cx, 56, 44, 0, Math.PI * 2);
    ctx.stroke();

    // Top pink cap & golden turn dial + dispenser chute
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.roundRect(cx - 26, 8, 52, 10, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx, 108, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 8, 106, 16, 4);

    ctx.fillStyle = '#2e1065';
    ctx.beginPath();
    ctx.roundRect(cx - 14, 125, 28, 13, 4);
    ctx.fill();
    ctx.stroke();
  }
}
