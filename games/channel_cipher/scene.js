// Panoramic point-and-click scene viewport with touch/drag/arrow panning,
// destination-specific ambient canvas particles, and exact hotspot positioning.

import { DEST_BY_ID } from './data-world.js';
import { SPOTS_BY_LOC } from './data-spots.js';
import { icon } from './icons.js';

export function createSceneView({ panEl, sceneEl, imgEl, fxCanvas, spotsEl, edgesEl, onSpot }) {
  const ctx = fxCanvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motes = Array.from({ length: 44 }, (_, i) => ({
    x: (i * 0.6180339) % 1,
    y: ((i * 0.381966) + 0.13) % 1,
    r: 0.5 + (i % 5) * 0.35,
    s: 0.4 + (i % 7) * 0.18,
  }));

  let width = 0;
  let height = 0;
  let viewWidth = 0;
  let currentLoc = null;
  let currentAtmo = 'gold';
  let lastPaint = 0;

  function updateEdges() {
    if (!edgesEl) return;
    const scrollable = width > panEl.clientWidth + 6;
    edgesEl.hidden = !scrollable;
    if (!scrollable) return;
    edgesEl.firstElementChild.hidden = panEl.scrollLeft < 4;
    edgesEl.lastElementChild.hidden = panEl.scrollLeft + panEl.clientWidth >= width - 4;
  }

  function fit(center = true) {
    const w = panEl.clientWidth;
    const h = panEl.clientHeight;
    if (!w || !h) return;
    const frac = center || !width || width === viewWidth ? 0.5 : (panEl.scrollLeft + viewWidth / 2) / width;
    viewWidth = w;
    // Keep 16:9 composition spacious and edge-to-edge; allow smooth horizontal pan on narrow portrait phones
    width = Math.max(w, Math.round(h * 1.62));
    height = Math.max(h, Math.min(h * 1.24, Math.round(width / 1.7778)));
    sceneEl.style.width = `${width}px`;
    sceneEl.style.height = `${height}px`;
    sceneEl.style.top = `${-Math.round((height - h) * 0.45)}px`;
    fxCanvas.width = width;
    fxCanvas.height = height;
    panEl.scrollLeft = Math.max(0, frac * width - w / 2);
    updateEdges();
  }

  function paintFx(t) {
    requestAnimationFrame(paintFx);
    if (
      t - lastPaint < 36 ||
      document.hidden ||
      reduced.matches ||
      panEl.closest('[hidden]') ||
      !width ||
      !height
    ) {
      return;
    }
    lastPaint = t;
    ctx.clearRect(0, 0, width, height);

    if (currentAtmo === 'fireworks') {
      // Soft sparkling fireworks blooms above Disneyland castle
      const bursts = [
        [0.26, 0.25, '#ffd76a', 0],
        [0.72, 0.24, '#7dd3fc', 0.33],
        [0.44, 0.18, '#f472b6', 0.66],
      ];
      for (const [bx, by, col, phase] of bursts) {
        const life = ((t * 0.00032 + phase) % 1);
        const rad = life * Math.min(width, height) * 0.13;
        ctx.fillStyle = col;
        ctx.globalAlpha = Math.sin(life * Math.PI) * 0.72;
        for (let k = 0; k < 14; k++) {
          const ang = (k / 14) * Math.PI * 2 + phase * 3;
          const px = bx * width + Math.cos(ang) * rad;
          const py = by * height + Math.sin(ang) * rad + life * life * 24;
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      return;
    }

    if (currentAtmo === 'speed') {
      // Subtle Eurostar horizontal speed shimmer across the window area
      ctx.strokeStyle = 'rgba(180, 224, 255, 0.26)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 16; i++) {
        const m = motes[i];
        const life = (m.x + t * 0.0007 * m.s) % 1;
        const px = width * (0.24 + life * 0.62);
        const py = height * (0.14 + m.y * 0.48);
        ctx.globalAlpha = Math.sin(life * Math.PI) * 0.55;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 32 * m.s, py);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      return;
    }

    if (currentAtmo === 'water') {
      // Shimmering gold ripples on the Seine / Thames
      for (const m of motes) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.003 * m.s + m.x * 30);
        ctx.fillStyle = pulse > 0.6 ? '#ffe299' : '#9edbff';
        ctx.globalAlpha = 0.22 + pulse * 0.35;
        const px = m.x * width;
        const py = height * (0.56 + m.y * 0.38);
        ctx.fillRect(px, py, 6 + m.r * 5, 1.8);
      }
      ctx.globalAlpha = 1;
      return;
    }

    // Sparkle, stained-glass sunbeams, dreaming spires, or museum gold dust motes
    const palette =
      currentAtmo === 'stained'
        ? ['#93c5fd', '#fda4af', '#fde047', '#6ee7b7']
        : currentAtmo === 'sparkle'
          ? ['#fff7cc', '#ffd166', '#e0f2fe']
          : ['#ffdf92', '#f7dca1', '#fff3cf'];

    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      const f = (m.y + t * 0.000026 * m.s) % 1;
      const py = currentAtmo === 'sparkle' ? m.y * height * 0.72 : (1 - f) * height;
      const px = m.x * width + Math.sin(t * 0.0009 + i) * 10;
      const twinkle =
        currentAtmo === 'sparkle'
          ? Math.max(0, Math.sin(t * 0.005 * m.s + i * 2.1)) ** 3
          : Math.sin(f * Math.PI) * 0.45;
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = palette[i % palette.length];
      ctx.beginPath();
      ctx.arc(px, py, 1.1 + m.r * (currentAtmo === 'sparkle' ? 1.4 : 1), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Smooth mouse drag-to-pan on desktop/tablet when wider than viewport
  let dragging = false;
  let dragStartX = 0;
  let dragScrollLeft = 0;
  panEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || width <= panEl.clientWidth + 6) return;
    dragging = true;
    dragStartX = e.clientX;
    dragScrollLeft = panEl.scrollLeft;
  });
  panEl.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    panEl.scrollLeft = dragScrollLeft - (e.clientX - dragStartX);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) {
    panEl.addEventListener(ev, () => {
      dragging = false;
    });
  }
  panEl.addEventListener('scroll', updateEdges);
  new ResizeObserver(() => fit(false)).observe(panEl);
  requestAnimationFrame(paintFx);

  return {
    render(state) {
      const dest = DEST_BY_ID[state.loc];
      if (!dest) return;
      const changed = currentLoc !== dest.id;
      currentLoc = dest.id;
      currentAtmo = dest.atmosphere || 'gold';
      const spots = SPOTS_BY_LOC[dest.id] || [];

      if (changed) {
        imgEl.src = `./assets/${dest.id}.webp`;
        imgEl.alt = `${dest.name} — ${dest.district}`;
        spotsEl.replaceChildren();
        spots.forEach((spot, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'spot';
          btn.id = `spot-${spot.id}`;
          btn.dataset.spot = String(spot.id);
          btn.style.left = `${spot.x}%`;
          btn.style.top = `${spot.y}%`;
          btn.innerHTML = `<span class="spot-glint" style="animation-delay:-${(idx * 0.55).toFixed(2)}s"></span><span class="spot-tip">${spot.title}</span>`;
          btn.addEventListener('click', () => onSpot(spot));
          spotsEl.append(btn);
        });
        fit(true);
        if (!reduced.matches) sceneEl.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 320 });
      }

      for (const btn of spotsEl.children) {
        const sid = Number(btn.dataset.spot);
        const spot = spots.find((s) => s.id === sid);
        if (!spot) continue;
        const found = state.spots.includes(sid);
        const puzzleUnsolved = spot.puzzle && !state.puzzles.includes(spot.puzzle);
        btn.classList.toggle('found', found && !puzzleUnsolved);
        btn.classList.toggle('has-puzzle', !!puzzleUnsolved);
        btn.firstElementChild.innerHTML = icon(
          puzzleUnsolved ? 'puzzle' : found ? 'done' : 'spark',
        );
        btn.setAttribute(
          'aria-label',
          `${spot.title}${puzzleUnsolved ? ' (Interactive puzzle)' : found ? ' (Examined)' : ''}`,
        );
      }
    },
    pan(dir) {
      panEl.scrollBy({
        left: dir * panEl.clientWidth * 0.65,
        behavior: reduced.matches ? 'instant' : 'smooth',
      });
    },
    focusSpot(spotId) {
      const el = document.getElementById(`spot-${spotId}`);
      if (!el) return;
      panEl.scrollTo({
        left: Math.max(0, el.offsetLeft - panEl.clientWidth / 2),
        behavior: reduced.matches ? 'instant' : 'smooth',
      });
      el.classList.add('guided');
      el.focus({ preventScroll: true });
      setTimeout(() => el.classList.remove('guided'), 3000);
    },
    fit: () => fit(false),
  };
}
