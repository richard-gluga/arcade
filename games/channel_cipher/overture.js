import { balloon } from './flight.js';
import { actor, glow, stroke, clamp, mix, gold, box, ink, cut } from './actors.js';
import { birds, star } from './spectacle.js';

// Position lights in the coordinate system of the cover illustration. The cast
// stands at the lip of the title panel, independent of the painting's crop.
export function overture(home) {
  const panel = home.querySelector('.home-center');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'overture';
  home.prepend(canvas);
  const g = canvas.getContext('2d');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let request,
    last = 0,
    time = 0,
    target = 0,
    pan = 0;
  const reduced = () => media.matches || document.documentElement.classList.contains('steady');
  home.addEventListener('pointermove', (e) => {
    target = e.clientX / innerWidth - 0.5;
  });
  home.addEventListener('pointerleave', () => {
    target = 0;
  });
  function draw(ms) {
    if (home.hidden || document.hidden) return;
    const still = reduced();
    if (!still) request = requestAnimationFrame(draw);
    if (last && ms - last < 32) return;
    time += still ? 0 : clamp((ms - last) / 1000, 0, 0.055);
    last = ms;
    pan = still ? 0 : mix(pan, target, 0.09);
    const w = home.clientWidth,
      h = home.clientHeight,
      edge = panel.getBoundingClientRect();
    const px = Math.min(1.5, devicePixelRatio, 1920 / w);
    if (canvas.width !== Math.round(w * px) || canvas.height !== Math.round(h * px)) {
      canvas.width = Math.round(w * px);
      canvas.height = Math.round(h * px);
    }
    g.resetTransform();
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.scale(px, px);
    g.lineCap = g.lineJoin = 'round';
    g.save();
    const scale = Math.max(w / 1440, h / 810);
    g.translate(w * 0.5, h * 0.5);
    g.scale(scale, scale);
    g.translate(-720, -405);
    for (let i = 0; i < 46; i++) {
      const p = Math.sin(i * 7 + time * 1.8);
      star(g, 89 + ((i * 743) % 1280), 68 + ((i * 89) % 205), p * 4 + 1);
    }
    glow(g, 845, 113, 127);
    for (let i = 0; i < 3; i++) {
      const x = [264, 800, 1142][i];
      glow(g, x, [270, 407, 204][i], 54 + 7 * Math.sin(time * 3 + i));
    }
    for (let i = 0; i < 51; i++) {
      const x = 484 + ((i * 71) % 286),
        y = 346 + ((i * 89) % 78);
      const d = 3 + 2 * Math.cos(i + time * 3);
      stroke(g, i % 3 ? '#fcd38065' : '#bbe6ff77', 1.2, x - d, y, x + d, y);
    }
    birds(g, 1670 - ((time * 44) % 1800), 245, time, 7);
    g.restore();
    if (edge.top > 158) {
      g.save();
      g.translate(
        w * (0.52 + 0.19 * Math.sin(time * 0.34)) + pan * 64,
        edge.top * 0.39 + Math.sin(time * 0.84) * 11 + 21,
      );
      const a = Math.min(w / 940, edge.top / 391, 1.45);
      g.scale(a, a);
      balloon(g, 0, 0, time);
      g.restore();
    }
    if (edge.top > 218 && w > 425) {
      const size = Math.min(edge.width / 473, (edge.top - 110) / 180);
      actor(g, edge.left + size * 62 + pan * 23, edge.top, { size, phase: time * 2, reach: 0.24 });
      actor(g, edge.right - size * 60 + pan * 23, edge.top, {
        fox: true,
        dir: -1,
        size,
        phase: time * 2 + 1,
      });
    }
    for (let i = 0; i < 45; i++) {
      const p = (i * 0.3819 + time * ((i % 4) + 1) * 0.013) % 1;
      const x = ((i * 0.618) % 1) * w + Math.sin(p * 5) * 25 - 55 * pan;
      star(g, x, h * (1 - p), Math.sin(Math.PI * p) * (2 + (i % 4)), i % 3 ? gold : '#fff4ba');
    }
  }
  function sync() {
    cancelAnimationFrame(request);
    last = 0;
    if (!home.hidden && !document.hidden) request = requestAnimationFrame(draw);
  }
  const watch = new MutationObserver(sync);
  watch.observe(home, { attributes: true, attributeFilter: ['hidden'] });
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  new ResizeObserver(sync).observe(panel);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('resize', sync);
  media.addEventListener('change', sync);
  sync();
}

// Print an illustration of the partnership and delivery method chosen in this case.
export function frontPage(canvas, story) {
  const g = canvas.getContext('2d');
  g.lineCap = g.lineJoin = 'round';
  g.scale(2, 2);
  actor(g, 101, 293, { size: 1.88, phase: 1, reach: 0.68 });
  actor(g, 290, 294, {
    size: 1.86,
    fox: story.trust === 1,
    nell: story.trust !== 1,
    dir: -1,
    phase: 3,
    reach: 0.8,
  });
  g.save();
  g.translate(201, 177);
  g.rotate(-0.17);
  if (story.edition === 2) {
    box(g, '#ffeeab', -59, -40, 118, 78, 4);
    stroke(g, ink, 4, -57, -39, 0, 6, 56, -39);
    cut(g, '#912131', 'M-14 -10Q0 -25 12 -12Q24 1 8 11Q-18 18 -14 -10', ink, 2);
    star(g, 0, -2, 13);
  } else {
    box(g, '#fce7a7', -54, -46, 108, 114);
    stroke(g, ink, 4, -47, -38, 47, -38);
    stroke(g, ink, 2, -47, -34, 47, -34);
    box(g, ink, -43, -28, 86, 18);
    box(g, '#955734', -43, 0, 40, 37);
    star(g, -23, 18, 19, gold);
    for (let i = 0; i < 6; i++) box(g, ink, 3, i * 7, 42, 3);
  }
  g.restore();
}
