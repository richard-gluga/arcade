import { traffic } from './streets.js';
// Panoramic point-and-click scene viewport with touch/drag/arrow panning,
// destination-specific ambient canvas particles, and exact hotspot positioning.

import { DEST_BY_ID } from './data-world.js';
import { SPOTS_BY_LOC } from './data-spots.js';
import { TOOLS, availableTools, toolFor, marks } from './puzzles.js';
import { icon } from './icons.js';

export function createSceneView({
  panEl,
  sceneEl,
  imgEl,
  fxCanvas,
  spotsEl,
  edgesEl,
  onSpot,
  onCue,
  notify,
}) {
  const ctx = fxCanvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = {
    get matches() {
      return motion.matches || document.documentElement.classList.contains('steady');
    },
  };
  const motes = Array.from({ length: 44 }, (_, i) => ({
    x: (i * 0.6180339) % 1,
    y: (i * 0.381966 + 0.13) % 1,
    r: 0.5 + (i % 5) * 0.35,
    s: 0.4 + (i % 7) * 0.18,
  }));

  const kit = document.getElementById('fieldKit');
  const lens = document.getElementById('scanner');
  const glass = lens.getContext('2d');
  lens.width = lens.height = 260;
  let tool = 0,
    stateRef,
    lastPing = 0,
    nearby = null;
  const tools = ['lens', 'uv', 'camera', 'ear', 'wheel', 'hook'];
  function equip(index) {
    if (index === 1 && stateRef.intel?.stolen) return notify('UV stolen · Intercept the Fox or set a trap');
    if (index >= availableTools(stateRef)) return notify('Locked · Find more seals');
    tool = index;
    clearScan();
    kit.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === tool));
    kit.querySelector('strong').textContent = TOOLS[tool][0];
    sceneEl.dataset.tool = tools[tool];
  }

  function clearScan() {
    lens.hidden = true;
    nearby?.classList.remove('near');
    nearby = null;
  }

  function scan(e) {
    const box = sceneEl.getBoundingClientRect();
    const x = e.clientX - box.left,
      y = e.clientY - box.top;
    let distance = Infinity,
      target = null;
    for (const b of spotsEl.children) {
      const d = Math.hypot(b.offsetLeft - x, b.offsetTop - y);
      if (d < distance) {
        distance = d;
        target = b;
      }
    }
    nearby?.classList.remove('near');
    nearby = distance < 76 ? target : null;
    nearby?.classList.add('near');
    if (!imgEl.naturalWidth) return;
    const scale = Math.max(width / imgEl.naturalWidth, height / imgEl.naturalHeight);
    const z = tool === 0 ? 2 : 1;
    lens.hidden = false;
    const radius = lens.clientWidth / 2 || 64;
    lens.style.left = x + 'px';
    lens.style.top = y + 'px';
    const factor = (130 * z) / radius;
    glass.setTransform(factor, 0, 0, factor, 130 - x * factor, 130 - y * factor);
    glass.fillStyle = '#121d30';
    glass.fillRect(x - 140, y - 140, 280, 280);
    const w = imgEl.naturalWidth * scale,
      h = imgEl.naturalHeight * scale;
    glass.drawImage(imgEl, (width - w) / 2, (height - h) / 2, w, h);
    glass.resetTransform();
    if (tool === 1) {
      glass.fillStyle = '#662bab88';
      glass.fillRect(0, 0, 260, 260);
      if (nearby && nearby.dataset.tool === '1') {
        glass.fillStyle = '#cbffec';
        glass.font = 'bold 66px Georgia';
        glass.fillText(marks[Number(nearby.dataset.spot) % 6], 100, 176);
      }
    }
    if (tool === 3) {
      const signals = Array.from(spotsEl.children).filter((b) => Number(b.dataset.tool) === 3);
      const d = Math.min(...signals.map((b) => Math.hypot(b.offsetLeft - x, b.offsetTop - y)));
      const signal = Math.max(0, 1 - d / 350);
      if (signal && performance.now() - lastPing > 520 - 420 * signal) {
        onCue('puzzle_tick');
        lastPing = performance.now();
      }
      glass.fillStyle = '#7effcf';
      for (let i = 0; i < 14 * signal; i++) glass.fillRect(50 + i * 12, 193 - i * 4, 8, 8 + i * 4);
    }
  }

  kit.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    equip(idx);
    if (idx === tool) notify(TOOLS[idx][1]);
  });
  sceneEl.addEventListener('pointermove', scan);
  sceneEl.addEventListener('pointerdown', scan);
  sceneEl.addEventListener('pointerleave', clearScan);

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
    const guided = spotsEl.querySelector('.guided');
    const frac = guided
      ? parseFloat(guided.style.left) / 100
      : center || !width || width === viewWidth
        ? 0.5
        : (panEl.scrollLeft + viewWidth / 2) / width;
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
    // Protect low targets from the field kit in short, wide viewports.
    const pad = h < 320 ? 34 : 25;
    for (const b of spotsEl.children) {
      const spot = SPOTS_BY_LOC[currentLoc].find((sp) => sp.id === +b.dataset.spot);
      const target = (height * spot.y) / 100 + sceneEl.offsetTop;
      const max = h - (h < 320 && spot.x > 42 ? 24 : kit.offsetHeight + pad);
      b.style.top = Math.min(max, Math.max(26, target)) - sceneEl.offsetTop + 'px';
      b.classList.toggle('low-tip', target < 68);
    }
    updateEdges();
  }

  function paintFx(t) {
    requestAnimationFrame(paintFx);
    if (
      t - lastPaint < 36 ||
      document.hidden ||
      panEl.closest('[inert]') ||
      reduced.matches ||
      panEl.closest('[hidden]') ||
      !width ||
      !height
    ) {
      return;
    }
    lastPaint = t;
    ctx.clearRect(0, 0, width, height);
    traffic(ctx, stateRef, width, height, t / 1000);

    if (currentAtmo === 'fireworks') {
      // Soft sparkling fireworks blooms above Disneyland castle
      const bursts = [
        [0.26, 0.25, '#ffd76a', 0],
        [0.72, 0.24, '#7dd3fc', 0.33],
        [0.44, 0.18, '#f472b6', 0.66],
      ];
      for (const [bx, by, col, phase] of bursts) {
        const life = (t * 0.00032 + phase) % 1;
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
      clearScan();
      stateRef = state;
      const count = availableTools(state);
      const size = count + (state.intel?.stolen ? 'stolen' : '');
      if (kit.dataset.size !== String(size)) {
        kit.dataset.size = size;
        kit.innerHTML =
          '<strong></strong>' +
          tools
            .map((name, i) => {
              const locked = i >= count || (i === 1 && !!state.intel?.stolen);
              const label = TOOLS[i][0] + ' · ' + (!locked ? TOOLS[i][1] : 'Locked');
              return `<button data-index="${i}" title="${label}" aria-label="${label}" aria-disabled="${locked}">${icon(!locked ? name : 'lock')}</button>`;
            })
            .join('');
        equip(0);
      }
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
          const need = toolFor(spot);
          btn.dataset.tool = need;
          btn.addEventListener('click', () => {
            clearScan();
            if (!stateRef.spots.includes(spot.id) && need !== tool && !spot.puzzle) {
              if (need >= availableTools(stateRef))
                return notify(TOOLS[need][0] + ' needed · Return with more seals');
              if (need === 1 && stateRef.intel?.stolen) return equip(need);
              equip(need);
              btn.classList.add('guided');
              setTimeout(() => btn.classList.remove('guided'), 2500);
              notify(TOOLS[need][0] + ' ready · Tap again');
              return;
            }
            if (need === 2 && !reduced.matches) {
              sceneEl.animate([{ filter: 'brightness(2)' }, { filter: 'none' }], { duration: 440 });
            }
            onSpot(spot);
          });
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
        btn.firstElementChild.innerHTML = icon(found && !puzzleUnsolved ? 'done' : tools[toolFor(spot)]);
        btn.setAttribute(
          'aria-label',
          `${spot.title}${puzzleUnsolved ? ' (Interactive puzzle)' : found ? ' (Examined)' : ''}`,
        );
      }
    },
    equip,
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
