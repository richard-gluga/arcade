// High-DPI illustrated cartographic transit map renderer for Paris, Channel Crossing, London, and Oxford.
// Draws authentic river geometry, color-coded transit lines, animated trains/boats, and live travel routes.

import { DESTINATIONS, DEST_BY_ID } from './data-world.js';

const MAP_LINES = {
  paris: [
    { color: '#38bdf8', width: 2.2, dash: [6, 5], pts: ['eiffel', 'orsay', 'louvre', 'seine', 'cite'] }, // Batobus
    { color: '#f2c300', width: 3.2, pts: ['arc', 'louvre', 'passages'] }, // M1
    { color: '#6ec49c', width: 2.8, pts: ['arc', 'eiffel'] }, // M6
    { color: '#bb4b9c', width: 2.8, pts: ['montmartre', 'passages', 'cite', 'latin'] }, // M4
    { color: '#007852', width: 2.6, pts: ['montmartre', 'opera', 'orsay', 'latin'] }, // M12
    { color: '#f39ebc', width: 2.6, pts: ['opera', 'louvre', 'seine'] }, // M7
    { color: '#e2231a', width: 3.4, pts: ['arc', 'opera', 'disneyland'] }, // RER A
    { color: '#f3c300', width: 3.2, pts: ['versailles', 'eiffel', 'orsay', 'cite'] }, // RER C
  ],
  channel: [
    {
      color: '#f2c300',
      width: 4,
      pts: [
        [0.14, 0.72],
        [0.34, 0.6],
        [0.5, 0.48],
        [0.68, 0.36],
        [0.86, 0.25],
      ],
    },
  ],
  london: [
    { color: '#38bdf8', width: 2.2, dash: [6, 5], pts: ['westminster', 'borough', 'tower'] }, // Uber Boat
    { color: '#003688', width: 3.0, pts: ['south-ken', 'mayfair', 'west-end', 'legal', 'british-museum'] }, // Piccadilly
    { color: '#868f98', width: 3.0, pts: ['mayfair', 'westminster', 'borough'] }, // Jubilee
    { color: '#e32017', width: 2.8, pts: ['mayfair', 'west-end', 'legal', 'city'] }, // Central
    { color: '#00782a', width: 2.8, pts: ['south-ken', 'westminster', 'tower'] }, // District
    { color: '#6950a1', width: 3.0, pts: ['mayfair', 'british-museum', 'city'] }, // Elizabeth
    { color: '#9ca3af', width: 2.4, pts: ['british-museum', 'west-end', 'borough'] }, // Northern
    { color: '#1b3c87', width: 3.0, dash: [8, 4], pts: ['hampton-court', 'westminster'] }, // SWR Rail
    { color: '#006853', width: 3.0, dash: [8, 4], pts: ['wb-studio', 'british-museum'] }, // LNR Rail
  ],
  oxford: [
    { color: '#63b38b', width: 3.2, pts: ['christ-church', 'bodleian', 'oxford-science', 'christ-church'] },
    {
      color: '#0a493e',
      width: 3.5,
      dash: [8, 5],
      pts: [
        [0.08, 0.56],
        [0.36, 0.72],
        [0.56, 0.44],
      ],
    }, // From Oxford Station
  ],
};

function pt(idOrPair, w, h) {
  if (Array.isArray(idOrPair)) return [idOrPair[0] * w, idOrPair[1] * h];
  const d = DEST_BY_ID[idOrPair];
  return d ? [d.mx * w, d.my * h] : [w * 0.5, h * 0.5];
}

function drawPolyline(ctx, pts) {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}

function drawSmoothCurve(ctx, raw, w, h) {
  const pts = raw.map(([x, y]) => [x * w, y * h]);
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
}

function drawParisBackdrop(ctx, w, h) {
  // Subtle green parks (Bois de Boulogne, Luxembourg, Tuileries, Bois de Vincennes)
  ctx.fillStyle = 'rgba(42, 92, 74, 0.34)';
  for (const [cx, cy, rx, ry] of [
    [0.1, 0.42, 0.08, 0.14],
    [0.54, 0.75, 0.045, 0.04],
    [0.42, 0.48, 0.04, 0.025],
    [0.82, 0.69, 0.07, 0.09],
  ]) {
    ctx.beginPath();
    ctx.ellipse(cx * w, cy * h, rx * w, ry * h, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Historic Périphérique subtle loop
  ctx.strokeStyle = 'rgba(228, 184, 94, 0.13)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(w * 0.48, h * 0.48, w * 0.34, h * 0.39, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Winding River Seine with glowing banks + Île de la Cité!
  const seinePts = [
    [0.02, 0.72],
    [0.16, 0.66],
    [0.27, 0.56],
    [0.39, 0.52],
    [0.51, 0.56],
    [0.6, 0.62],
    [0.74, 0.76],
    [0.96, 0.88],
  ];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  drawSmoothCurve(ctx, seinePts, w, h);
  ctx.strokeStyle = 'rgba(46, 134, 193, 0.25)';
  ctx.lineWidth = Math.max(18, w * 0.032);
  ctx.stroke();
  drawSmoothCurve(ctx, seinePts, w, h);
  ctx.strokeStyle = '#1b4965';
  ctx.lineWidth = Math.max(11, w * 0.02);
  ctx.stroke();
  drawSmoothCurve(ctx, seinePts, w, h);
  ctx.strokeStyle = 'rgba(134, 210, 245, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Île de la Cité island silhouette
  ctx.fillStyle = '#1b2c42';
  ctx.strokeStyle = 'rgba(228, 184, 94, 0.55)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(w * 0.57, h * 0.59, w * 0.034, h * 0.017, 0.26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Subtle cartographic labels
  ctx.fillStyle = 'rgba(154, 206, 235, 0.42)';
  ctx.font = `italic ${Math.max(11, Math.round(w * 0.012))}px Georgia, serif`;
  ctx.fillText('La Seine', w * 0.31, h * 0.6);
  ctx.fillStyle = 'rgba(228, 184, 94, 0.32)';
  ctx.font = `600 ${Math.max(10, Math.round(w * 0.01))}px system-ui, sans-serif`;
  ctx.fillText('RIVE DROITE', w * 0.34, h * 0.22);
  ctx.fillText('RIVE GAUCHE', w * 0.32, h * 0.82);
}

function drawChannelBackdrop(ctx, w, h, t) {
  // Deep Channel water background
  const water = ctx.createLinearGradient(0, 0, w, h);
  water.addColorStop(0, '#0f233b');
  water.addColorStop(0.5, '#133152');
  water.addColorStop(1, '#0c1d33');
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, w, h);

  // Subtle animated sea waves
  ctx.strokeStyle = 'rgba(130, 200, 245, 0.14)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 14; i++) {
    const wy = h * (0.14 + (i % 7) * 0.12);
    const wx = ((i * 197 + t * 0.018) % (w + 140)) - 70;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx + 24, wy - 5, wx + 48, wy);
    ctx.stroke();
  }

  // France landmass (bottom-left)
  ctx.fillStyle = '#1b2c40';
  ctx.strokeStyle = 'rgba(228, 184, 94, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.56);
  ctx.quadraticCurveTo(w * 0.24, h * 0.48, w * 0.44, h * 0.66);
  ctx.quadraticCurveTo(w * 0.52, h * 0.82, w * 0.56, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // England landmass (top-right)
  ctx.beginPath();
  ctx.moveTo(w * 0.44, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, h * 0.54);
  ctx.quadraticCurveTo(w * 0.72, h * 0.48, w * 0.58, h * 0.34);
  ctx.quadraticCurveTo(w * 0.48, h * 0.22, w * 0.44, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Undersea tunnel glowing casing
  ctx.save();
  ctx.strokeStyle = 'rgba(78, 168, 222, 0.32)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(w * 0.34, h * 0.6);
  ctx.lineTo(w * 0.68, h * 0.36);
  ctx.stroke();
  ctx.restore();

  // Station terminal dots & labels
  const labels = [
    [0.14, 0.72, 'PARIS GARE DU NORD'],
    [0.34, 0.6, 'CALAIS PORTAL'],
    [0.68, 0.36, 'FOLKESTONE'],
    [0.86, 0.25, 'LONDON ST PANCRAS INT’L'],
  ];
  ctx.font = `600 ${Math.max(10, Math.round(w * 0.011))}px system-ui, sans-serif`;
  for (const [lx, ly, txt] of labels) {
    ctx.fillStyle = '#f2c300';
    ctx.beginPath();
    ctx.arc(lx * w, ly * h, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(248, 240, 220, 0.78)';
    ctx.fillText(txt, Math.min(w - 175, Math.max(14, lx * w - 48)), ly * h + 20);
  }
  ctx.fillStyle = 'rgba(154, 214, 250, 0.5)';
  ctx.font = `italic ${Math.max(12, Math.round(w * 0.014))}px Georgia, serif`;
  ctx.fillText('English Channel · La Manche (37.9 km subsea)', w * 0.14, h * 0.24);
}

function drawLondonBackdrop(ctx, w, h) {
  // Royal Parks (Hyde Park, Regent's Park, St James's Park, Greenwich)
  ctx.fillStyle = 'rgba(42, 98, 76, 0.36)';
  for (const [cx, cy, rx, ry] of [
    [0.24, 0.45, 0.075, 0.06],
    [0.36, 0.23, 0.06, 0.05],
    [0.39, 0.56, 0.045, 0.025],
    [0.86, 0.74, 0.07, 0.06],
  ]) {
    ctx.beginPath();
    ctx.ellipse(cx * w, cy * h, rx * w, ry * h, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Iconic curving River Thames!
  const thamesPts = [
    [0.02, 0.88],
    [0.16, 0.8],
    [0.3, 0.74],
    [0.43, 0.65],
    [0.52, 0.54],
    [0.65, 0.58],
    [0.79, 0.59],
    [0.92, 0.68],
    [0.99, 0.6],
  ];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  drawSmoothCurve(ctx, thamesPts, w, h);
  ctx.strokeStyle = 'rgba(56, 152, 214, 0.26)';
  ctx.lineWidth = Math.max(20, w * 0.036);
  ctx.stroke();
  drawSmoothCurve(ctx, thamesPts, w, h);
  ctx.strokeStyle = '#184463';
  ctx.lineWidth = Math.max(12, w * 0.022);
  ctx.stroke();
  drawSmoothCurve(ctx, thamesPts, w, h);
  ctx.strokeStyle = 'rgba(134, 210, 245, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(154, 206, 235, 0.44)';
  ctx.font = `italic ${Math.max(11, Math.round(w * 0.012))}px Georgia, serif`;
  ctx.fillText('River Thames', w * 0.5, h * 0.62);
  ctx.fillStyle = 'rgba(228, 184, 94, 0.30)';
  ctx.font = `600 ${Math.max(10, Math.round(w * 0.01))}px system-ui, sans-serif`;
  ctx.fillText('WEST END & BLOOMSBURY', w * 0.34, h * 0.14);
  ctx.fillText('CITY OF LONDON', w * 0.68, h * 0.34);
  ctx.fillText('SOUTH BANK', w * 0.54, h * 0.78);
}

function drawOxfordBackdrop(ctx, w, h) {
  // Christ Church Meadow & University Parks
  ctx.fillStyle = 'rgba(52, 114, 84, 0.36)';
  ctx.beginPath();
  ctx.ellipse(w * 0.48, h * 0.84, w * 0.22, h * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(w * 0.64, h * 0.16, w * 0.16, h * 0.09, 0, 0, Math.PI * 2);
  ctx.fill();

  // River Thames (Isis) west + River Cherwell east
  ctx.save();
  ctx.lineCap = 'round';
  for (const river of [
    [
      [0.12, 0.06],
      [0.16, 0.44],
      [0.22, 0.78],
      [0.44, 0.94],
    ],
    [
      [0.84, 0.06],
      [0.8, 0.42],
      [0.76, 0.76],
      [0.58, 0.95],
    ],
  ]) {
    drawSmoothCurve(ctx, river, w, h);
    ctx.strokeStyle = '#1b4965';
    ctx.lineWidth = Math.max(10, w * 0.018);
    ctx.stroke();
    drawSmoothCurve(ctx, river, w, h);
    ctx.strokeStyle = 'rgba(144, 218, 250, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Historic Oxford street spine: High Street, Broad Street, St Aldate's
  ctx.strokeStyle = 'rgba(228, 184, 94, 0.24)';
  ctx.lineWidth = 4;
  drawPolyline(ctx, [
    [w * 0.24, h * 0.52],
    [w * 0.82, h * 0.56],
  ]); // High St
  drawPolyline(ctx, [
    [w * 0.38, h * 0.26],
    [w * 0.36, h * 0.88],
  ]); // Cornmarket / St Aldate's
  drawPolyline(ctx, [
    [w * 0.42, h * 0.36],
    [w * 0.74, h * 0.36],
  ]); // Broad St

  // Radcliffe Square rotunda outline
  ctx.strokeStyle = 'rgba(247, 220, 161, 0.38)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(w * 0.56, h * 0.44, Math.min(w, h) * 0.06, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(228, 184, 94, 0.38)';
  ctx.font = `600 ${Math.max(10, Math.round(w * 0.011))}px system-ui, sans-serif`;
  ctx.fillText('OXFORD STATION (GWR · 54m FROM PADDINGTON)', w * 0.04, h * 0.5);
  ctx.fillStyle = 'rgba(154, 206, 235, 0.45)';
  ctx.font = `italic ${Math.max(11, Math.round(w * 0.012))}px Georgia, serif`;
  ctx.fillText('River Thames (Isis)', w * 0.05, h * 0.74);
  ctx.fillText('River Cherwell', w * 0.78, h * 0.74);
  ctx.fillText('Christ Church Meadow', w * 0.4, h * 0.86);
}

function drawCompassRose(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(228, 184, 94, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(228, 184, 94, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.85);
  ctx.lineTo(r * 0.22, 0);
  ctx.lineTo(0, r * 0.85);
  ctx.lineTo(-r * 0.22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-r * 0.85, 0);
  ctx.lineTo(0, -r * 0.22);
  ctx.lineTo(r * 0.85, 0);
  ctx.lineTo(0, r * 0.22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(247, 220, 161, 0.7)';
  ctx.font = 'bold 10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('N', 0, -r - 4);
  ctx.restore();
}

import { nextFox } from './case.js';
export function createMapView({ wrap, scroller, canvas, pinsEl, onSelect }) {
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let viewRegion = 'paris';
  let stateRef = null;
  let selectedId = null;
  let targetId = null;
  let tripAnim = null;
  let width = 0;
  let height = 0;
  let lastFrame = 0;
  let raf = 0;

  function resize() {
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(300, Math.round(rect.width));
    height = Math.max(200, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }

  function centerOn(locId) {
    if (!scroller) return;
    const d = DEST_BY_ID[locId];
    if (!d) return;
    scroller.scrollTop = Math.max(0, d.my * height - scroller.clientHeight / 2);
    scroller.scrollLeft = Math.max(0, d.mx * width - scroller.clientWidth / 2);
  }

  function renderPins() {
    const list = DESTINATIONS.filter((d) => d.region === viewRegion);
    pinsEl.replaceChildren();
    for (const d of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-pin';
      btn.dataset.loc = d.id;
      btn.style.left = `${d.mx * 100}%`;
      btn.style.top = `${d.my * 100}%`;
      const here = stateRef?.loc === d.id;
      const visited = stateRef?.visited?.includes(d.id);
      const isSelected = selectedId === d.id;
      const isTarget = targetId === d.id;
      btn.classList.toggle('here', !!here);
      btn.classList.toggle('visited', !!visited);
      btn.classList.toggle('selected', !!isSelected);
      btn.classList.toggle('target', !!isTarget);
      btn.setAttribute(
        'aria-label',
        `${d.name}${here ? ' (Current location)' : ''}${visited ? ', visited' : ''}`,
      );
      btn.innerHTML = `<span class="pin-dot" aria-hidden="true">${here ? '★' : visited ? '✓' : '◆'}</span><span class="pin-label">${d.short}</span>`;
      btn.addEventListener('click', () => onSelect(d.id));
      if (stateRef?.intel && stateRef.phase === 'active') {
        const c = stateRef.intel;
        const text =
          d.id === c.fox ? 'Fox' : (c.kit & 4 || c.tagged) && nextFox(c, stateRef) === d.id ? 'Next' : '';
        if (text) {
          btn.classList.add('tracked');
          btn.lastElementChild.textContent = text + ' · ' + d.short;
        }
      }
      pinsEl.append(btn);
    }
  }

  function draw(t) {
    if (!width || !height) return;
    // Deep cartographer slate backdrop
    const bg = ctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      40,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.72,
    );
    bg.addColorStop(0, '#18263a');
    bg.addColorStop(1, '#0c1522');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle longitude/latitude graticule lines
    ctx.strokeStyle = 'rgba(228, 184, 94, 0.065)';
    ctx.lineWidth = 1;
    const step = Math.max(48, Math.round(width / 14));
    for (let x = step; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = step; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    if (viewRegion === 'paris') drawParisBackdrop(ctx, width, height);
    else if (viewRegion === 'channel') drawChannelBackdrop(ctx, width, height, t);
    else if (viewRegion === 'london') drawLondonBackdrop(ctx, width, height);
    else drawOxfordBackdrop(ctx, width, height);

    // Draw authentic color-coded transit lines + animated tiny vehicles!
    const lines = MAP_LINES[viewRegion] || [];
    lines.forEach((line, idx) => {
      const coords = line.pts.map((p) => pt(p, width, height));
      ctx.save();
      ctx.strokeStyle = line.color;
      ctx.lineWidth = line.width;
      ctx.globalAlpha = 0.72;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (line.dash) ctx.setLineDash(line.dash);
      drawPolyline(ctx, coords);

      // Subtle animated vehicle dot traveling back and forth along the transit line
      if (!reduced.matches && coords.length >= 2) {
        const segs = coords.length - 1;
        const raw = (t * 0.00011 + idx * 0.27) % 2;
        const u = raw <= 1 ? raw : 2 - raw;
        const scaled = u * segs;
        const si = Math.min(segs - 1, Math.floor(scaled));
        const f = scaled - si;
        const vx = coords[si][0] + (coords[si + 1][0] - coords[si][0]) * f;
        const vy = coords[si][1] + (coords[si + 1][1] - coords[si][1]) * f;
        ctx.setLineDash([]);
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#fff9e6';
        ctx.beginPath();
        ctx.arc(vx, vy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    // Preview route arc between current location and selected destination
    if (stateRef && selectedId && stateRef.loc !== selectedId) {
      const fromD = DEST_BY_ID[stateRef.loc];
      const toD = DEST_BY_ID[selectedId];
      if (fromD && toD && fromD.region === viewRegion && toD.region === viewRegion) {
        const a = [fromD.mx * width, fromD.my * height];
        const b = [toD.mx * width, toD.my * height];
        ctx.save();
        ctx.strokeStyle = '#f7dca1';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = reduced.matches ? 0 : -(t * 0.03);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 26, b[0], b[1]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Active traveling animation trail!
    if (tripAnim) {
      const p = Math.min(1, (t - tripAnim.start) / tripAnim.dur);
      const a = pt(tripAnim.from, width, height);
      const b = pt(tripAnim.to, width, height);
      const cx = (a[0] + b[0]) / 2;
      const cy = (a[1] + b[1]) / 2 - 30;
      const inv = 1 - p;
      const x = inv * inv * a[0] + 2 * inv * p * cx + p * p * b[0];
      const y = inv * inv * a[1] + 2 * inv * p * cy + p * p * b[1];

      ctx.save();
      ctx.strokeStyle = tripAnim.color || '#f7dca1';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(cx, cy, x, y);
      ctx.stroke();

      ctx.fillStyle = '#fff9e6';
      ctx.shadowColor = '#f7dca1';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (p >= 1) {
        const done = tripAnim.done;
        tripAnim = null;
        done?.();
      }
    }

    drawCompassRose(ctx, width - 36, height - 38, 18);
  }

  function loop(t) {
    raf = requestAnimationFrame(loop);
    if ((!tripAnim && wrap.closest('[hidden]')) || document.hidden || t - lastFrame < 33) return;
    lastFrame = t;
    draw(t);
  }

  new ResizeObserver(resize).observe(wrap);
  raf = requestAnimationFrame(loop);

  return {
    update(state, { region, selected, target } = {}) {
      stateRef = state;
      if (region) viewRegion = region;
      if (selected !== undefined) selectedId = selected;
      if (target !== undefined) targetId = target;
      renderPins();
      resize();
      if (selectedId) centerOn(selectedId);
    },
    getRegion: () => viewRegion,
    animateTrip(fromId, toId, color) {
      const fromD = DEST_BY_ID[fromId];
      const toD = DEST_BY_ID[toId];
      if (!fromD || !toD || toD.region !== viewRegion || reduced.matches) {
        return Promise.resolve();
      }
      return new Promise((resolve) => {
        tripAnim?.done();
        tripAnim = {
          from: fromD.region === viewRegion ? fromId : [Math.max(0, toD.mx - 0.26), 0.04],
          to: toId,
          color,
          start: performance.now(),
          dur: 650,
          done: resolve,
        };
      });
    },
    destroy() {
      cancelAnimationFrame(raf);
    },
  };
}
