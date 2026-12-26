// Main Character — Studio-Illustrated 7-Era Anime Diorama Rooms, Harajuku Boutique Vanity Runway,
// 6 Illustrated FeedCraft Smartphone Photo Scenes & 60fps Cyber-Kawaii Rhythm Highway

import { FEED_FILTERS } from './data.js';
import {
  INK,
  celShadow,
  celHighlight,
  rgbaHex,
  drawFourPointStar,
  drawKawaiiHeart,
  drawChibiCharacter,
  drawNpcChibi,
} from './art-chibi.js';

const ROOM_THEMES = Object.freeze([
  // 0: Nursery Years
  {
    wallTop: '#fde8f3', wallBot: '#e2f2fe', leftWall: '#f5d8ec', trim: '#fff7fb',
    floorTop: '#f5d8b8', floorBot: '#dda982', skyTop: '#7dd3fc', skyMid: '#bae6fd', skyBot: '#fef3c7',
    rug: '#fffbeb', rugTrim: '#fbcfe8', led: '#f472b6', curtain: '#fbcfe8', daytime: true,
  },
  // 1: Sticker Childhood
  {
    wallTop: '#e0f2fe', wallBot: '#fef3c7', leftWall: '#d1e6fb', trim: '#fffdf7',
    floorTop: '#efd0ba', floorBot: '#d3a389', skyTop: '#60a5fa', skyMid: '#93c5fd', skyBot: '#fde68a',
    rug: '#ecfdf5', rugTrim: '#6ee7b7', led: '#38bdf8', curtain: '#bae6fd', daytime: true,
  },
  // 2: RGB Teen Kawaii Bedroom (signature pastel-lavender & twilight skyline!)
  {
    wallTop: '#e4d4ff', wallBot: '#fce2f1', leftWall: '#d5c1f7', trim: '#fff5fb',
    floorTop: '#ebc7b2', floorBot: '#c99982', skyTop: '#2a1f5d', skyMid: '#83499c', skyBot: '#f9a8d4',
    rug: '#fff7fb', rugTrim: '#f9a8d4', led: '#ff6ea8', curtain: '#e9d5ff', daytime: false,
  },
  // 3: Young Adult Shared Studio
  {
    wallTop: '#ffedd5', wallBot: '#f3e8ff', leftWall: '#f3d8c7', trim: '#fffaf5',
    floorTop: '#dfa989', floorBot: '#bc8162', skyTop: '#1e1b4b', skyMid: '#6d28d9', skyBot: '#fb923c',
    rug: '#fef9c3', rugTrim: '#fdba74', led: '#f59e0b', curtain: '#fed7aa', daytime: false,
  },
  // 4: Prime Urban Loft / Penthouse
  {
    wallTop: '#e0e7ff', wallBot: '#fae8ff', leftWall: '#cfd8fa', trim: '#f8fafc',
    floorTop: '#d6b29b', floorBot: '#b0876f', skyTop: '#0f172a', skyMid: '#4c1d95', skyBot: '#ec4899',
    rug: '#f5f3ff', rugTrim: '#c4b5fd', led: '#38bdf8', curtain: '#ddd6fe', daytime: false,
  },
  // 5: Midlife Walnut Residence
  {
    wallTop: '#fef3c7', wallBot: '#ffedd5', leftWall: '#f5e1b5', trim: '#fffbeb',
    floorTop: '#c99b78', floorBot: '#9e6f4d', skyTop: '#312e81', skyMid: '#9a3412', skyBot: '#fbbf24',
    rug: '#fffbeb', rugTrim: '#fcd34d', led: '#fbbf24', curtain: '#fde68a', daytime: false,
  },
  // 6: Golden Botanical Sunroom
  {
    wallTop: '#dcfce7', wallBot: '#fef9c3', leftWall: '#c7f2d8', trim: '#f7fee7',
    floorTop: '#e2c2a2', floorBot: '#be9776', skyTop: '#38bdf8', skyMid: '#bae6fd', skyBot: '#fef08a',
    rug: '#f0fdf4', rugTrim: '#86efac', led: '#10b981', curtain: '#bbf7d0', daytime: true,
  },
]);

// ============================================================================
// LUSH 7-ERA STUDIO-ILLUSTRATED ANIME DIORAMA ROOMS & BOUTIQUE RUNWAY
// ============================================================================

export function drawKawaiiRoom(ctx, w, h, { stageId = 2, housingTier = 1, time = 0, cameraMode = 'room' } = {}) {
  if (cameraMode === 'dress') {
    drawBoutiqueRunway(ctx, w, h, time);
    return;
  }

  const th = ROOM_THEMES[stageId] || ROOM_THEMES[2];
  const horizonY = h * 0.56;
  const cornerX = Math.max(44, w * 0.16);
  const leftFloorY = horizonY + (h - horizonY) * 0.48;

  // Base floor fill so zero gaps can ever appear
  ctx.fillStyle = th.floorBot;
  ctx.fillRect(0, 0, w, h);

  // 1. BACK FEATURE WALL + DELICATE WALLPAPER TEXTURE STRIPES
  const wallGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  wallGrad.addColorStop(0, th.wallTop);
  wallGrad.addColorStop(1, th.wallBot);
  ctx.fillStyle = wallGrad;
  ctx.fillRect(cornerX, 0, w - cornerX, horizonY);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  const stripeStep = 52;
  for (let sx = cornerX + 20; sx < w; sx += stripeStep) {
    ctx.fillRect(sx, 0, 14, horizonY);
  }

  // 2. LEFT 3D PERSPECTIVE WALL + WAINSCOTING TRIM
  const leftGrad = ctx.createLinearGradient(0, 0, cornerX, horizonY);
  leftGrad.addColorStop(0, celShadow(th.leftWall, 0.08));
  leftGrad.addColorStop(1, th.leftWall);
  ctx.fillStyle = leftGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(cornerX, 0);
  ctx.lineTo(cornerX, horizonY);
  ctx.lineTo(0, leftFloorY);
  ctx.closePath();
  ctx.fill();

  // 3. WARM HARDWOOD FLOOR WITH PERSPECTIVE PLANK SEAMS
  const floorGrad = ctx.createLinearGradient(0, horizonY, 0, h);
  floorGrad.addColorStop(0, th.floorTop);
  floorGrad.addColorStop(1, th.floorBot);
  ctx.fillStyle = floorGrad;
  ctx.beginPath();
  ctx.moveTo(0, leftFloorY);
  ctx.lineTo(cornerX, horizonY);
  ctx.lineTo(w, horizonY);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Perspective hardwood planks radiating from vanishing point
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, leftFloorY);
  ctx.lineTo(cornerX, horizonY);
  ctx.lineTo(w, horizonY);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.clip();

  ctx.strokeStyle = 'rgba(92, 54, 44, 0.16)';
  ctx.lineWidth = 1.4;
  const vpX = w * 0.44;
  const vpY = horizonY - 120;
  for (let i = -5; i <= 11; i++) {
    const bx = (i / 9) * w;
    ctx.beginPath();
    ctx.moveTo(vpX + (bx - vpX) * 0.35, horizonY);
    ctx.lineTo(bx + (bx - vpX) * 0.55, h);
    ctx.stroke();
  }
  for (const fy of [0.16, 0.36, 0.62, 0.86]) {
    const py = horizonY + (h - horizonY) * fy;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(w, py);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp Baseboard Trim & Wall Corner Line
  ctx.fillStyle = th.trim;
  ctx.strokeStyle = 'rgba(67, 37, 75, 0.34)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cornerX, horizonY - 11);
  ctx.lineTo(w, horizonY - 11);
  ctx.lineTo(w, horizonY);
  ctx.lineTo(cornerX, horizonY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, leftFloorY - 12);
  ctx.lineTo(cornerX, horizonY - 11);
  ctx.lineTo(cornerX, horizonY);
  ctx.lineTo(0, leftFloorY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cornerX, 0);
  ctx.lineTo(cornerX, horizonY);
  ctx.stroke();

  // 4. CEILING LED COVE LIGHT BLOOM & DRAPED GOLDEN FAIRY LIGHTS!
  const coveY = 66;
  const ledGlow = ctx.createLinearGradient(0, coveY - 6, 0, coveY + 46);
  ledGlow.addColorStop(0, rgbaHex(th.led, 0.36));
  ledGlow.addColorStop(1, rgbaHex(th.led, 0));
  ctx.fillStyle = ledGlow;
  ctx.fillRect(0, coveY - 6, w, 52);

  ctx.strokeStyle = rgbaHex(th.led, 0.82);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, coveY + 14);
  ctx.lineTo(cornerX, coveY);
  ctx.lineTo(w, coveY);
  ctx.stroke();

  // Draped Fairy String Lights with Warm Additive Bokeh Halos!
  ctx.save();
  ctx.strokeStyle = 'rgba(67, 37, 75, 0.38)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cornerX, 72);
  ctx.quadraticCurveTo(w * 0.37, 106, w * 0.61, 72);
  ctx.quadraticCurveTo(w * 0.81, 102, w, 70);
  ctx.stroke();

  const bulbCount = Math.min(15, Math.max(7, Math.floor(w / 86)));
  for (let i = 1; i < bulbCount; i++) {
    const t = i / bulbCount;
    const bx = cornerX + (w - cornerX) * t;
    const arcT = t < 0.52 ? t / 0.52 : (t - 0.52) / 0.48;
    const sag = Math.sin(arcT * Math.PI) * (t < 0.52 ? 17 : 15);
    const by = 72 + sag;
    const pulse = 0.72 + 0.28 * Math.sin(time * 3.1 + i * 1.1);

    const bHalo = ctx.createRadialGradient(bx, by, 1, bx, by, 15);
    bHalo.addColorStop(0, i % 2 === 0 ? `rgba(254, 240, 138, ${0.55 * pulse})` : `rgba(249, 168, 212, ${0.5 * pulse})`);
    bHalo.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bHalo;
    ctx.beginPath();
    ctx.arc(bx, by, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = i % 2 === 0 ? '#fef9c3' : '#fbcfe8';
    ctx.beginPath();
    ctx.arc(bx, by, 4.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 5. PANORAMIC SLIDING BALCONY WINDOW + CURTAINS + VOLUMETRIC FLOOR LIGHT BEAMS!
  const winW = Math.min(255, Math.max(115, w * 0.25));
  const winH = Math.min(198, Math.max(85, (horizonY - 82) * 0.8));
  const winX = w - winW - Math.max(20, w * 0.055);
  const winY = Math.max(76, horizonY - winH - 22);
  if (winH >= 56) {
    drawPanoramicWindow(ctx, winX, winY, winW, winH, th, stageId, housingTier, time);

    // Translucent diagonal sunbeam / moonbeam slanting across the hardwood floor!
    const beamGrad = ctx.createLinearGradient(winX + winW * 0.5, winY + winH, winX - 140, h * 0.85);
    beamGrad.addColorStop(0, th.daytime ? 'rgba(255, 251, 220, 0.24)' : 'rgba(244, 180, 255, 0.16)');
    beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(winX, horizonY);
    ctx.lineTo(winX + winW, horizonY);
    ctx.lineTo(winX + winW - 95, h * 0.88);
    ctx.lineTo(winX - 155, h * 0.88);
    ctx.closePath();
    ctx.fill();
  }

  // 6. LEFT WALL ART / POLAROID STRING & HARAJUKU CLOTHING RACK
  if (w >= 640) {
    drawWallArtAndPolaroids(ctx, cornerX, horizonY, stageId, time);
  }
  if (w >= 920 && stageId >= 2 && stageId <= 5) {
    drawHarajukuClothesRack(ctx, winX - 134, horizonY + 8);
  }

  // 7. PLUSH SCALLOPED SHAG RUG + SLEEPING BREATHING CHIBI CALICO CAT!
  const stageCX = w * 0.5;
  const stageCY = horizonY + (h - horizonY) * 0.25;
  drawFluffyShagRug(ctx, stageCX, stageCY + 8, Math.min(205, w * 0.34), 38, th);

  if (w >= 560) {
    drawSleepingChibiCat(ctx, stageCX + Math.min(138, w * 0.23), stageCY + 14, time);
  }

  // 8. FOREGROUND/MIDGROUND 3D BED/SOFA, PLUSHIES, STUDY DESK, BOBA & RING-LIGHT!
  if (w >= 620) {
    drawDetailedRoomFurniture(ctx, cornerX, horizonY, w, stageId, time);
  }

  // 9. FLOATING LUMINOUS BOKEH DUST MOTES
  for (let i = 0; i < 10; i++) {
    const mx = ((i * 137 + time * (8 + (i % 3) * 4)) % w);
    const my = 80 + ((i * 79 - time * 11) % Math.max(120, horizonY + 40));
    const ma = 0.22 + 0.18 * Math.sin(time * 2 + i);
    ctx.fillStyle = i % 2 === 0 ? `rgba(255, 250, 210, ${ma})` : `rgba(255, 196, 235, ${ma})`;
    ctx.beginPath();
    ctx.arc(mx, Math.abs(my), 2.2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPanoramicWindow(ctx, winX, winY, winW, winH, th, stageId, housingTier, time) {
  ctx.save();

  // Sky gradient inside window
  const sky = ctx.createLinearGradient(winX, winY, winX, winY + winH);
  sky.addColorStop(0, th.skyTop);
  sky.addColorStop(0.55, th.skyMid);
  sky.addColorStop(1, th.skyBot);

  ctx.beginPath();
  ctx.roundRect(winX, winY, winW, winH, 10);
  ctx.fillStyle = sky;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(winX, winY, winW, winH, 10);
  ctx.clip();

  if (th.daytime) {
    // Warm sun halo & drifting fluffy cel-shaded anime clouds!
    const sunG = ctx.createRadialGradient(winX + winW * 0.76, winY + 30, 3, winX + winW * 0.76, winY + 30, 36);
    sunG.addColorStop(0, 'rgba(255, 253, 224, 0.95)');
    sunG.addColorStop(1, 'rgba(255, 253, 224, 0)');
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(winX + winW * 0.76, winY + 30, 36, 0, Math.PI * 2);
    ctx.fill();

    drawAnimeCloud(ctx, winX + ((26 + time * 5) % (winW + 40)) - 20, winY + winH * 0.48, 0.85, '#ffffff');
    drawAnimeCloud(ctx, winX + ((115 + time * 3.5) % (winW + 40)) - 20, winY + winH * 0.65, 0.7, '#fff1f8');

    // Soft pastel garden hills at bottom of daytime window
    ctx.fillStyle = '#86efac';
    ctx.beginPath();
    ctx.ellipse(winX + winW * 0.35, winY + winH + 6, winW * 0.55, 26, 0, 0, Math.PI * 2);
    ctx.ellipse(winX + winW * 0.8, winY + winH + 4, winW * 0.48, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Crescent Moon + Twinkling 4-Point Stars + Soft Twilight Cloud + Lit City Skyline!
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(winX + winW * 0.78, winY + 28, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = th.skyTop;
    ctx.beginPath();
    ctx.arc(winX + winW * 0.78 + 5, winY + 25, 10.5, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 6; i++) {
      const tw = 0.45 + 0.55 * Math.sin(time * 2.4 + i * 1.6);
      drawFourPointStar(
        ctx,
        winX + 18 + ((i * 43) % Math.max(24, winW - 36)),
        winY + 16 + ((i * 21) % Math.max(18, winH * 0.42)),
        4.5 + (i % 2) * 2,
        '#fffbeb',
        tw
      );
    }

    drawAnimeCloud(ctx, winX + winW * 0.34, winY + winH * 0.48, 0.75, 'rgba(244, 180, 232, 0.45)');

    // 2-Layer City Skyline with Glowing Tiny Apartment Windows!
    const towers = 6 + Math.min(3, housingTier);
    const tw = winW / towers;
    for (let i = 0; i < towers; i++) {
      const bh = 30 + ((i * 31) % 52) + housingTier * 9;
      const bx = winX + i * tw + 1.5;
      const by = winY + winH - bh;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(34, 22, 66, 0.78)' : 'rgba(52, 31, 88, 0.72)';
      ctx.fillRect(bx, by, tw - 3, bh);

      // Tiny lit golden & sakura windows inside skyscrapers!
      for (let wy = by + 6; wy < winY + winH - 12; wy += 9) {
        for (let wx = bx + 4; wx < bx + tw - 7; wx += 7) {
          if ((Math.floor(wx + wy) + i) % 3 === 0) continue;
          ctx.fillStyle = (wx + wy) % 2 === 0 ? 'rgba(254, 240, 138, 0.78)' : 'rgba(249, 168, 212, 0.72)';
          ctx.fillRect(wx, wy, 3.2, 4.2);
        }
      }
    }
  }

  // Balcony Railing Silhouette across lower window
  ctx.strokeStyle = 'rgba(46, 26, 71, 0.48)';
  ctx.lineWidth = 2;
  const railY = winY + winH - 18;
  ctx.beginPath();
  ctx.moveTo(winX, railY);
  ctx.lineTo(winX + winW, railY);
  for (let rx = winX + 10; rx < winX + winW; rx += 14) {
    ctx.moveTo(rx, railY);
    ctx.lineTo(rx, winY + winH);
  }
  ctx.stroke();
  ctx.restore(); // end window clip

  // Crisp Window Mullion Frame & Sill
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(winX, winY, winW, winH, 10);
  ctx.stroke();

  ctx.strokeStyle = '#fff5fb';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(winX + winW * 0.5, winY + 2);
  ctx.lineTo(winX + winW * 0.5, winY + winH - 2);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Curtain Rod & Sheer Draped Pastel Curtains on Both Sides!
  const sway = Math.sin(time * 1.4) * 2.5;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(winX - 18, winY - 6);
  ctx.lineTo(winX + winW + 18, winY - 6);
  ctx.stroke();

  for (const dir of [-1, 1]) {
    const cx = dir === -1 ? winX - 10 : winX + winW + 10;
    ctx.fillStyle = rgbaHex(th.curtain, 0.88);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - dir * 12, winY - 5);
    ctx.lineTo(cx + dir * 16, winY - 5);
    ctx.quadraticCurveTo(cx + dir * 6 + sway, winY + winH * 0.52, cx + dir * 14 + sway, winY + winH + 14);
    ctx.lineTo(cx - dir * 12, winY + winH + 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cute curtain ribbon tie
    ctx.fillStyle = '#ff6ea8';
    ctx.beginPath();
    ctx.ellipse(cx + sway * 0.6, winY + winH * 0.62, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawAnimeCloud(ctx, x, y, s, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 14 * s, 0, Math.PI * 2);
  ctx.arc(x + 13 * s, y - 4 * s, 17 * s, 0, Math.PI * 2);
  ctx.arc(x + 28 * s, y, 13 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWallArtAndPolaroids(ctx, cornerX, horizonY, stageId, time) {
  ctx.save();
  const px = cornerX + 32;
  const py = Math.max(108, horizonY - 155);

  if (stageId >= 2 && stageId <= 3) {
    // Draped Polaroid Photo String + Kawaii Poster!
    ctx.strokeStyle = 'rgba(67, 37, 75, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + 56, py + 16, px + 112, py - 2);
    ctx.stroke();

    const cols = ['#f9a8d4', '#93c5fd', '#fde047'];
    for (let i = 0; i < 3; i++) {
      const fx = px + 16 + i * 34;
      const fy = py + 7 + (i === 1 ? 5 : 0);
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate((i - 1) * 0.08 + Math.sin(time * 1.8 + i) * 0.02);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.fillRect(-10, 0, 20, 24);
      ctx.strokeRect(-10, 0, 20, 24);
      ctx.fillStyle = cols[i];
      ctx.fillRect(-7, 3, 14, 14);
      ctx.restore();
    }
  } else {
    // Framed Pastel Gallery Art Print!
    ctx.fillStyle = '#fff9fc';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(px + 18, py - 6, 54, 44, 6);
    ctx.fill();
    ctx.stroke();
    drawKawaiiHeart(ctx, px + 45, py + 16, 10, '#f9a8d4', null);
  }
  ctx.restore();
}

function drawHarajukuClothesRack(ctx, rx, baseY) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;

  // Chrome rack frame
  ctx.beginPath();
  ctx.moveTo(rx, baseY);
  ctx.lineTo(rx, baseY - 106);
  ctx.lineTo(rx + 94, baseY - 106);
  ctx.lineTo(rx + 94, baseY);
  ctx.moveTo(rx - 6, baseY);
  ctx.lineTo(rx + 100, baseY);
  ctx.stroke();

  // Top wooden boutique shelf + pastel gift box
  ctx.fillStyle = '#deb896';
  ctx.beginPath();
  ctx.roundRect(rx - 4, baseY - 118, 102, 8, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fbcfe8';
  ctx.beginPath();
  ctx.roundRect(rx + 14, baseY - 134, 24, 16, 3);
  ctx.fill();
  ctx.stroke();

  // Hanging pastel Harajuku jackets & hoodies on wooden hangers + shoe pair below!
  const garments = [
    [18, '#c084fc', 46],
    [39, '#fde68a', 42],
    [60, '#6ee7b7', 46],
    [79, '#f9a8d4', 40],
  ];
  for (const [gx, gcol, gh] of garments) {
    // Little hanger hook
    ctx.beginPath();
    ctx.moveTo(rx + gx, baseY - 106);
    ctx.lineTo(rx + gx, baseY - 98);
    ctx.stroke();

    // Miniature jacket/hoodie silhouette with cute sleeves!
    ctx.fillStyle = gcol;
    ctx.beginPath();
    ctx.moveTo(rx + gx - 6, baseY - 98);
    ctx.lineTo(rx + gx - 12, baseY - 82);
    ctx.lineTo(rx + gx - 8, baseY - 80);
    ctx.lineTo(rx + gx - 8, baseY - 98 + gh);
    ctx.lineTo(rx + gx + 8, baseY - 98 + gh);
    ctx.lineTo(rx + gx + 8, baseY - 80);
    ctx.lineTo(rx + gx + 12, baseY - 82);
    ctx.lineTo(rx + gx + 6, baseY - 98);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  // Cute sneaker pair on bottom rack rail
  for (const sx of [rx + 22, rx + 40]) {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.roundRect(sx, baseY - 10, 14, 9, 4);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawFluffyShagRug(ctx, cx, cy, rx, ry, th) {
  ctx.save();
  // Soft rug floor shadow
  ctx.fillStyle = 'rgba(58, 32, 82, 0.14)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 5, rx + 5, ry + 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = th.rug;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner pastel woven border stitch
  ctx.strokeStyle = th.rugTrim;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.85, ry * 0.76, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawSleepingChibiCat(ctx, x, y, time) {
  const purr = Math.sin(time * 2.2) * 1.1;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;

  // Curled cream cat body + calico patches
  ctx.fillStyle = '#fff7ed';
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 12 + purr * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.arc(7, -5, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b4c3a';
  ctx.beginPath();
  ctx.arc(-4, -7, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 12 + purr * 0.4, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Cute cat head & pointy ears
  ctx.fillStyle = '#fff7ed';
  ctx.beginPath();
  ctx.moveTo(-19, -4);
  ctx.lineTo(-22, -14);
  ctx.lineTo(-13, -10);
  ctx.moveTo(-8, -10);
  ctx.lineTo(-4, -15);
  ctx.lineTo(-3, -5);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(-12, -2, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Closed peaceful sleeping eye
  ctx.beginPath();
  ctx.arc(-13, -1, 3.5, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();

  // Curled tail
  ctx.beginPath();
  ctx.moveTo(18, 2);
  ctx.quadraticCurveTo(26, 6, 18, 9);
  ctx.stroke();
  ctx.restore();
}

function drawDetailedRoomFurniture(ctx, cornerX, horizonY, w, stageId, time) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;

  // LEFT SIDE: 3D-Perspective Cozy Wooden Bed / Tufted Sofa with Pillows, Throw & Plushie Trio!
  const bedX = Math.max(16, cornerX - 24);
  const bedY = horizonY - 58;

  // Wooden headboard
  ctx.fillStyle = '#d6a988';
  ctx.beginPath();
  ctx.roundRect(bedX, bedY - 28, 152, 42, 9);
  ctx.fill();
  ctx.stroke();

  // Fluffy Pastel Pillows + Frog, Bunny & Kitty Plushies!
  ctx.fillStyle = '#fff1f8';
  ctx.beginPath();
  ctx.roundRect(bedX + 12, bedY - 14, 56, 24, 8);
  ctx.roundRect(bedX + 76, bedY - 14, 56, 24, 8);
  ctx.fill();
  ctx.stroke();

  drawPlushie(ctx, bedX + 36, bedY - 12, '#86efac', 'frog');
  drawPlushie(ctx, bedX + 76, bedY - 14, '#fff1f2', 'bunny');
  drawPlushie(ctx, bedX + 114, bedY - 11, '#fde68a', 'cat');

  // Quilted 3D Perspective Duvet Mattress + Plaid Throw Blanket
  const quiltCol = stageId >= 4 ? '#c4b5fd' : stageId === 6 ? '#a7f3d0' : '#fbcfe8';
  const quiltGrad = ctx.createLinearGradient(bedX, bedY, bedX, bedY + 64);
  quiltGrad.addColorStop(0, celHighlight(quiltCol, 0.22));
  quiltGrad.addColorStop(1, quiltCol);
  ctx.fillStyle = quiltGrad;
  ctx.beginPath();
  ctx.roundRect(bedX - 4, bedY + 2, 166, 62, 14);
  ctx.fill();
  ctx.stroke();

  // Cozy folded throw blanket band across lower bed
  ctx.fillStyle = stageId >= 4 ? '#e9d5ff' : '#fde68a';
  ctx.beginPath();
  ctx.roundRect(bedX + 8, bedY + 34, 150, 22, 7);
  ctx.fill();
  ctx.stroke();

  // Cute Floor Cushion beside Bed!
  ctx.fillStyle = '#ddd6fe';
  ctx.beginPath();
  ctx.ellipse(bedX + 36, bedY + 84, 28, 12, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // RIGHT SIDE: Study/Creator Desk, textbooks, Boba Cup & Glowing Ring-Light Tripod!
  const deskX = w - 196;
  const deskY = horizonY - 44;

  if (stageId <= 1) {
    // Nursery / Childhood Pastel Wooden Toy Chest & Stacked A-B-C Blocks
    const cols = ['#fda4af', '#93c5fd', '#fde047'];
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = cols[i];
      ctx.beginPath();
      ctx.roundRect(deskX + 24 + i * 30, horizonY - 10, 26, 26, 6);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#fcd34d';
    ctx.beginPath();
    ctx.roundRect(deskX + 42, horizonY - 36, 26, 26, 6);
    ctx.fill();
    ctx.stroke();
  } else if (stageId === 6) {
    // Golden Sunroom Lush Terracotta Monstera Planter & Tea Table
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.moveTo(deskX + 54, horizonY + 8);
    ctx.lineTo(deskX + 62, horizonY + 42);
    ctx.lineTo(deskX + 94, horizonY + 42);
    ctx.lineTo(deskX + 102, horizonY + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#10b981';
    for (const [lx, ly, lr] of [[60, -14, -0.5], [78, -24, 0], [96, -12, 0.5]]) {
      ctx.beginPath();
      ctx.ellipse(deskX + lx, horizonY + ly, 16, 24, lr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // Cozy Creator / Study Desk Table + Stacked Textbooks + Boba + Glowing Ring-Light!
    ctx.fillStyle = '#cfa07e';
    ctx.beginPath();
    ctx.moveTo(deskX, deskY + 26);
    ctx.lineTo(deskX + 22, deskY + 8);
    ctx.lineTo(deskX + 162, deskY + 8);
    ctx.lineTo(deskX + 148, deskY + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Desk legs
    ctx.fillStyle = '#b0805e';
    ctx.fillRect(deskX + 8, deskY + 26, 7, 36);
    ctx.strokeRect(deskX + 8, deskY + 26, 7, 36);
    ctx.fillRect(deskX + 136, deskY + 26, 7, 36);
    ctx.strokeRect(deskX + 136, deskY + 26, 7, 36);

    // Stacked Pastel Textbooks
    const bookCols = ['#a78bfa', '#f472b6', '#67e8f9'];
    for (let b = 0; b < 3; b++) {
      ctx.fillStyle = bookCols[b];
      ctx.beginPath();
      ctx.roundRect(deskX + 78, deskY + 4 - b * 8, 42, 8, 2);
      ctx.fill();
      ctx.stroke();
    }

    // Boba Tea Cup on desk
    drawBobaCup(ctx, deskX + 36, deskY + 14);

    // Glowing Kawaii Ring-Light Tripod streaming floating hearts!
    const ringX = deskX + 132;
    const ringY = deskY - 46;

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(ringX, ringY + 22);
    ctx.lineTo(ringX, deskY + 16);
    ctx.moveTo(ringX, deskY + 4);
    ctx.lineTo(ringX - 15, deskY + 18);
    ctx.moveTo(ringX, deskY + 4);
    ctx.lineTo(ringX + 15, deskY + 18);
    ctx.stroke();

    // Soft additive ring-light halo
    const rHalo = ctx.createRadialGradient(ringX, ringY, 10, ringX, ringY, 38);
    rHalo.addColorStop(0, 'rgba(255, 240, 250, 0.55)');
    rHalo.addColorStop(1, 'rgba(255, 110, 168, 0)');
    ctx.fillStyle = rHalo;
    ctx.beginPath();
    ctx.arc(ringX, ringY, 38, 0, Math.PI * 2);
    ctx.fill();

    // Smartphone mounted inside ring light
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(ringX - 7, ringY - 12, 14, 24, 3);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#fffef0';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(ringX, ringY, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ff6ea8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Rising translucent hearts streaming from ring-light phone!
    for (let i = 0; i < 3; i++) {
      const prog = (time * 0.52 + i * 0.33) % 1;
      drawKawaiiHeart(
        ctx,
        ringX + Math.sin(time * 2.2 + i * 1.4) * 14,
        ringY - 18 - prog * 56,
        7.5 * (1 - prog * 0.32),
        i % 2 === 0 ? '#ff6ea8' : '#c084fc',
        null
      );
    }
  }

  ctx.restore();
}

function drawPlushie(ctx, x, y, color, kind) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  if (kind === 'bunny') {
    for (const dx of [-6.5, 6.5]) {
      ctx.beginPath();
      ctx.ellipse(x + dx, y - 15, 4.2, 10.5, dx * 0.03, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (kind === 'frog') {
    for (const dx of [-7.5, 7.5]) {
      ctx.beginPath();
      ctx.arc(x + dx, y - 10.5, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (kind === 'cat') {
    for (const dx of [-8, 8]) {
      ctx.beginPath();
      ctx.moveTo(x + dx - 4, y - 6);
      ctx.lineTo(x + dx, y - 16);
      ctx.lineTo(x + dx + 4, y - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.beginPath();
  ctx.ellipse(x, y, 15, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ff80b5';
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.arc(x - 8, y + 2, 2.6, 0, Math.PI * 2);
  ctx.arc(x + 8, y + 2, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x - 5.2, y - 1, 1.9, 0, Math.PI * 2);
  ctx.arc(x + 5.2, y - 1, 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBobaCup(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  // Pink wide boba straw
  ctx.fillStyle = '#f472b6';
  ctx.fillRect(-2.2, -35, 4.8, 16);
  ctx.strokeRect(-2.2, -35, 4.8, 16);
  // Milk tea cup body
  const teaG = ctx.createLinearGradient(0, -20, 0, 7);
  teaG.addColorStop(0, '#fef3c7');
  teaG.addColorStop(1, '#d97706');
  ctx.fillStyle = teaG;
  ctx.beginPath();
  ctx.moveTo(-11, -20);
  ctx.lineTo(-8, 7);
  ctx.lineTo(8, 7);
  ctx.lineTo(11, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Clear dome lid
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.beginPath();
  ctx.arc(0, -20, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Glossy tapioca pearls!
  ctx.fillStyle = '#3b1c47';
  for (const [px, py] of [[-4.5, 2.5], [0, 3.2], [4.5, 2.5], [-2.2, -1.2], [2.4, -1.2]]) {
    ctx.beginPath();
    ctx.arc(px, py, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// ============================================================================
// MIRROR CHECK — HARAJUKU BOUTIQUE ARCHED LED VANITY & STARLIGHT RUNWAY
// ============================================================================

function drawBoutiqueRunway(ctx, w, h, time) {
  const isWide = w >= 820;
  const stageCX = isWide ? w * 0.23 : w * 0.5;
  const stageCY = isWide ? h * 0.63 : h * 0.34;
  const horizonY = isWide ? h * 0.56 : h * 0.31;

  // Velvet Plum-Sakura Boutique Wall Gradient
  const wallG = ctx.createLinearGradient(0, 0, 0, horizonY);
  wallG.addColorStop(0, '#361c5c');
  wallG.addColorStop(0.55, '#6b2f7a');
  wallG.addColorStop(1, '#f5c2e7');
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, w, horizonY);

  // Glossy Champagne-Rose Boutique Runway Floor
  const floorG = ctx.createLinearGradient(0, horizonY, 0, h);
  floorG.addColorStop(0, '#eac4d5');
  floorG.addColorStop(0.5, '#cfa0be');
  floorG.addColorStop(1, '#8d5b8c');
  ctx.fillStyle = floorG;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // Soft Bokeh Boutique Lights in Background
  for (let i = 0; i < 9; i++) {
    const bx = ((i * 119) % Math.max(300, isWide ? w * 0.5 : w));
    const by = 40 + ((i * 53) % Math.max(80, horizonY - 60));
    ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.14)' : 'rgba(255, 182, 230, 0.16)';
    ctx.beginPath();
    ctx.arc(bx, by, 18 + (i % 3) * 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Grand Full-Length Arched Illuminated LED Vanity Mirror behind Runway!
  const mirW = isWide ? Math.min(186, w * 0.22) : Math.min(132, w * 0.34);
  const mirH = isWide ? Math.min(285, h * 0.44) : Math.min(156, h * 0.22);
  const mirX = stageCX - mirW * 0.5;
  const mirY = stageCY - mirH - (isWide ? 10 : 2);

  if (mirH > 70) {
    ctx.save();
    // Mirror glass gradient
    const glassG = ctx.createLinearGradient(mirX, mirY, mirX + mirW, mirY + mirH);
    glassG.addColorStop(0, '#fdf2f8');
    glassG.addColorStop(0.5, '#e9d5ff');
    glassG.addColorStop(1, '#fbcfe8');
    ctx.fillStyle = glassG;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(mirX, mirY, mirW, mirH, [mirW * 0.5, mirW * 0.5, 10, 10]);
    ctx.fill();
    ctx.stroke();

    // Diagonal mirror reflection streak
    ctx.save();
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.beginPath();
    ctx.moveTo(mirX - 20, mirY + mirH * 0.55);
    ctx.lineTo(mirX + mirW + 20, mirY + mirH * 0.18);
    ctx.lineTo(mirX + mirW + 20, mirY + mirH * 0.34);
    ctx.lineTo(mirX - 20, mirY + mirH * 0.71);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Glowing Hollywood LED Vanity Bulbs around Mirror Frame!
    const bulbs = 9;
    for (let i = 0; i <= bulbs; i++) {
      const a = Math.PI + (i / bulbs) * Math.PI;
      const lx = stageCX + Math.cos(a) * (mirW * 0.5);
      const ly = mirY + mirW * 0.5 + Math.sin(a) * (mirW * 0.5);
      const glow = 0.75 + 0.25 * Math.sin(time * 4 + i);
      ctx.fillStyle = `rgba(255, 252, 220, ${glow})`;
      ctx.beginPath();
      ctx.arc(lx, ly, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Crossed Overhead Spotlight Cones
  const beam = ctx.createLinearGradient(stageCX, 0, stageCX, stageCY + 20);
  beam.addColorStop(0, 'rgba(255, 236, 252, 0.28)');
  beam.addColorStop(1, 'rgba(255, 110, 168, 0.02)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(stageCX - 56, 0);
  ctx.lineTo(stageCX + 56, 0);
  ctx.lineTo(stageCX + 165, stageCY + 14);
  ctx.lineTo(stageCX - 165, stageCY + 14);
  ctx.closePath();
  ctx.fill();

  // Multi-Ring Glowing Starlight Runway Podium!
  const podRX = isWide ? Math.min(155, w * 0.19) : Math.min(126, w * 0.34);
  const podRY = isWide ? 31 : 22;

  ctx.save();
  ctx.fillStyle = 'rgba(42, 18, 68, 0.36)';
  ctx.beginPath();
  ctx.ellipse(stageCX, stageCY + 14, podRX + 10, podRY + 5, 0, 0, Math.PI * 2);
  ctx.fill();

  const podG = ctx.createRadialGradient(stageCX, stageCY + 6, 10, stageCX, stageCY + 8, podRX);
  podG.addColorStop(0, '#4c1d95');
  podG.addColorStop(0.7, '#28124d');
  podG.addColorStop(1, '#1a0a36');
  ctx.fillStyle = podG;
  ctx.strokeStyle = '#ff6ea8';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(stageCX, stageCY + 8, podRX, podRY, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(stageCX, stageCY + 8, podRX * 0.76, podRY * 0.72, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// FEEDCRAFT — 6 ILLUSTRATED ANIME SMARTPHONE PHOTO SCENES + FILTER GRADING
// ============================================================================

export function renderFeedPostPreview(canvas, run, { subjectId = 'fitcheck', filterId = 'golden', time = 0 } = {}) {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = 320;
  const h = 224;
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const filter = FEED_FILTERS.find(f => f.id === filterId) || FEED_FILTERS[0];

  // 1. Subject-Specific Illustrated Anime Scene Backdrop!
  if (subjectId === 'friends') {
    // Golden-Hour Sakura Park Candid Scene!
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#f472b6');
    sky.addColorStop(0.55, '#fed7aa');
    sky.addColorStop(1, '#bbf7d0');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    drawAnimeCloud(ctx, 48, 44, 0.9, 'rgba(255,255,255,0.75)');
    drawAnimeCloud(ctx, 224, 36, 0.75, 'rgba(255,255,255,0.7)');
    ctx.fillStyle = '#86efac';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h + 12, w * 0.7, 56, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (subjectId === 'realtalk') {
    // Moody 2AM Starry Crescent-Moon Window Scene!
    const night = ctx.createLinearGradient(0, 0, 0, h);
    night.addColorStop(0, '#0f172a');
    night.addColorStop(0.65, '#312e81');
    night.addColorStop(1, '#4c1d95');
    ctx.fillStyle = night;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(258, 42, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#141b36';
    ctx.beginPath();
    ctx.arc(264, 38, 14, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      drawFourPointStar(ctx, 26 + i * 36, 24 + ((i * 29) % 66), 4 + (i % 2) * 2, '#fffbeb', 0.8);
    }
  } else {
    // Rich Aesthetic Filter Studio / Cafe / Bedroom Backdrop
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, filter.palette[0]);
    grad.addColorStop(0.6, filter.palette[1]);
    grad.addColorStop(1, '#26173d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (subjectId === 'fitcheck') {
      // Arched LED Bedroom Mirror Frame behind Chibi!
      ctx.fillStyle = 'rgba(255, 245, 252, 0.24)';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(w * 0.5 - 64, 16, 128, h - 22, [64, 64, 8, 8]);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Twinkling Kawaii Bokeh Sparkles
  for (let i = 0; i < 6; i++) {
    drawFourPointStar(
      ctx,
      28 + ((i * 53) % (w - 56)),
      24 + ((i * 37) % (h - 76)),
      6 + (i % 3) * 2.5,
      '#fffbeb',
      0.7
    );
  }

  // 2. Render Live Customized Kawaii Chibi (+ Squad Companions if 'friends'!)
  const charY = subjectId === 'aesthetic' || subjectId === 'study' ? h * 1.02 : h * 0.93;
  const charScale = subjectId === 'aesthetic' || subjectId === 'study' ? 0.92 : 0.86;

  if (subjectId === 'friends') {
    drawNpcChibi(ctx, 'maya', w * 0.22, h * 0.94, 0.64, { mood: 'love', time });
    drawNpcChibi(ctx, 'chloe', w * 0.78, h * 0.94, 0.64, { mood: 'happy', time });
  }

  drawChibiCharacter(ctx, w * 0.5, charY, charScale, {
    age: run?.age ?? 16,
    avatarStyle: run?.avatarStyle ?? 2,
    hairStyle: run?.hairStyle ?? 0,
    outfit: run?.outfit,
    happiness: subjectId === 'drama' ? 56 : subjectId === 'realtalk' ? 62 : 92,
    streak: run?.streak ?? 3,
    pose: subjectId === 'fitcheck' || subjectId === 'friends' ? 'peace' : 'idle',
    time,
  });

  // 3. Foreground Storytelling Props!
  if (subjectId === 'aesthetic') {
    // Aesthetic Cafe Marble Table + Iced Matcha Boba + Croissant!
    ctx.fillStyle = '#fff5fb';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.fillRect(0, h - 38, w, 40);
    ctx.beginPath();
    ctx.moveTo(0, h - 38);
    ctx.lineTo(w, h - 38);
    ctx.stroke();
    drawBobaCup(ctx, 74, h - 18, 1.05);
    // Cute golden croissant on plate
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(242, h - 18, 28, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(242, h - 22, 17, 8, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (subjectId === 'study') {
    // Late-Night RGB Study Desk + Glowing Laptop + Textbook Stack!
    ctx.fillStyle = '#cfa07e';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.fillRect(0, h - 36, w, 38);
    ctx.beginPath();
    ctx.moveTo(0, h - 36);
    ctx.lineTo(w, h - 36);
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(54, h - 68, 66, 40, 5);
    ctx.fill();
    ctx.stroke();
    drawFourPointStar(ctx, 87, h - 48, 6, '#38bdf8', 0.9);
  } else if (subjectId === 'drama') {
    // Podcast Mic Boom + LIVE HOT TAKE Badge!
    ctx.fillStyle = '#1e1b4b';
    ctx.strokeStyle = '#ff6ea8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.5 + 34, h - 68, 20, 34, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(225, 29, 72, 0.92)';
    ctx.beginPath();
    ctx.roundRect(14, 14, 92, 20, 999);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 10px Inter, system-ui, sans-serif';
    ctx.fillText('● HOT TAKE', 24, 27);
  }

  // 4. Authentic Filter Color-Grading Overlays!
  if (filterId === 'golden') {
    const sunLeak = ctx.createRadialGradient(0, 0, 10, 0, 0, 190);
    sunLeak.addColorStop(0, 'rgba(254, 240, 138, 0.36)');
    sunLeak.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = sunLeak;
    ctx.fillRect(0, 0, w, h);
  } else if (filterId === 'neon') {
    const neonG = ctx.createLinearGradient(0, 0, w, 0);
    neonG.addColorStop(0, 'rgba(236, 72, 153, 0.22)');
    neonG.addColorStop(0.5, 'rgba(0,0,0,0)');
    neonG.addColorStop(1, 'rgba(56, 189, 248, 0.24)');
    ctx.fillStyle = neonG;
    ctx.fillRect(0, 0, w, h);
  } else if (filterId === 'raw') {
    // 35mm Film Date Stamp
    ctx.fillStyle = '#fb923c';
    ctx.font = '700 11px monospace';
    ctx.fillText("'26 12 18", w - 74, h - 14);
  }

  // Streaming Live IG/TikTok Floating Hearts on Right Edge!
  for (let i = 0; i < 3; i++) {
    const p = (time * 0.48 + i * 0.33) % 1;
    drawKawaiiHeart(ctx, w - 24 + Math.sin(time * 3 + i) * 5, h - 22 - p * 84, 7 * (1 - p * 0.3), '#ff6ea8', null);
  }

  // Crisp Viewfinder Corner Brackets
  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = 2;
  const m = 10;
  const c = 15;
  ctx.beginPath();
  ctx.moveTo(m, m + c); ctx.lineTo(m, m); ctx.lineTo(m + c, m);
  ctx.moveTo(w - m - c, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + c);
  ctx.moveTo(m, h - m - c); ctx.lineTo(m, h - m); ctx.lineTo(m + c, h - m);
  ctx.moveTo(w - m - c, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - c);
  ctx.stroke();
}

// ============================================================================
// NOTIFICATION STORM — 60FPS CYBER-KAWAII RHYTHM HIGHWAY CANVAS
// ============================================================================

export function renderFocusHighway(canvas, session, time = 0) {
  if (!canvas) return;
  const rect = canvas.parentElement?.getBoundingClientRect();
  const w = Math.max(240, Math.floor(rect?.width || 640));
  const h = Math.max(160, Math.floor(rect?.height || 260));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const fever = Boolean(session?.fever);

  // Starry Synth-Pastel Sky Backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, fever ? '#3b0764' : '#150b2e');
  bg.addColorStop(0.6, fever ? '#831843' : '#26144c');
  bg.addColorStop(1, fever ? '#be185d' : '#3b1d6e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Scrolling Horizontal Synth Beat Bars
  ctx.strokeStyle = fever ? 'rgba(254, 240, 138, 0.28)' : 'rgba(244, 114, 182, 0.16)';
  ctx.lineWidth = 1.5;
  const scroll = (time * 95) % 38;
  for (let y = scroll; y < h; y += 38) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Glowing Catch-Zone Receptor Pads at Bottom of Lanes 1, 2, 3!
  const laneW = w / 3;
  const padY = h - 34;
  const laneCols = ['#38bdf8', '#ff6ea8', '#fde047'];
  for (let lane = 0; lane < 3; lane++) {
    const lx = (lane + 0.5) * laneW;
    const pulse = 1 + Math.sin(time * 5 + lane) * 0.06;

    const glow = ctx.createRadialGradient(lx, padY, 4, lx, padY, 44 * pulse);
    glow.addColorStop(0, rgbaHex(laneCols[lane], fever ? 0.45 : 0.28));
    glow.addColorStop(1, rgbaHex(laneCols[lane], 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(lx, padY, 48 * pulse, 18 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = rgbaHex(laneCols[lane], 0.72);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(lx, padY, 38, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Twinkling Starlight Motes
  for (let i = 0; i < 7; i++) {
    drawFourPointStar(
      ctx,
      24 + ((i * 97) % (w - 48)),
      20 + ((i * 41) % (h - 60)),
      4.5 + (i % 2) * 2.5,
      i % 2 === 0 ? '#fef08a' : '#67e8f9',
      0.55 + 0.35 * Math.sin(time * 3 + i)
    );
  }
}
