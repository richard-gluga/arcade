import { lamp, star } from './spectacle.js';
import {
  actor,
  enamel,
  bolt,
  box,
  stroke,
  oval,
  text,
  glow,
  painter,
  smooth,
  clamp,
  ink,
  gold,
} from './actors.js';

// This cutaway replaces the route animation for quick travel. It never owns journey state.
export function passage(dest, from) {
  if (
    document.documentElement.classList.contains('steady') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return Promise.resolve();
  const train = dest.id === 'eurostar' || dest.region !== from;
  const view = document.createElement('button');
  view.id = 'passage';
  view.setAttribute('aria-label', 'Skip arrival at ' + dest.short);
  view.style.backgroundImage = 'linear-gradient(#12152b45,#0c122c99),url(./assets/' + dest.id + '.webp)';
  document.body.append(view);
  const { frame, g } = painter(view);
  return new Promise((resolve) => {
    let request, start;
    function end() {
      cancelAnimationFrame(request);
      view.remove();
      resolve();
    }
    view.onclick = end;
    view.focus({ preventScroll: true });
    function draw(now) {
      start ??= now;
      const t = clamp((now - start) / (train ? 1220 : 880));
      if (t === 1) return end();
      frame(780, 490);
      const board = smooth(t / 0.73),
        vanish = smooth((t - 0.53) / 0.23);
      const dx = train ? -smooth((t - 0.8) / 0.28) * 625 : 0;
      g.save();
      g.translate(dx, 0);
      const mid = 450;
      if (train) {
        box(g, ink, -600, 108, 2320, 267, 15);
        box(
          g,
          enamel(g, 112, 253, ['#344362', '#f3f1cd', '#8ba7c3', '#fff0c4', '#425973']),
          -600,
          112,
          2320,
          253,
        );
        box(g, '#284760', -600, 146, 2320, 129);
        box(g, '#dc9343', -600, 290, 2320, 14);
        for (let i = -7; i < 9; i++)
          if (i) {
            const x = mid + i * 154;
            box(g, ink, x - 65, 163, 130, 94, 10);
            box(g, enamel(g, 168, 84, ['#fff9b2', '#ed8d4f', '#8c4d49']), x - 60, 168, 120, 84, 9);
            for (let j = 0; j < 2; j++) {
              oval(g, '#414456', x - 27 + 55 * j, 210, 17);
              box(g, '#414456', x - 50 + 55 * j, 224, 46, 28, 9);
            }
            stroke(g, '#fffae76b', 10, x - 7, 173, x - 44, 242);
            bolt(g, x + 52, 283, 4);
            bolt(g, x - 52, 283, 4);
          }
      } else {
        for (let i = -5; i <= 5; i++) {
          const x = mid + i * 211;
          box(g, '#35202e', x - 103, 98, 207, 265);
          box(g, enamel(g, 110, 245, ['#542535', '#ba6139', '#642338']), x - 96, 110, 193, 245);
          if (i) {
            box(g, enamel(g, 143, 176, ['#8e4f41', '#f7c46b', '#ffeb98']), x - 75, 143, 150, 176);
            stroke(g, '#fff9dd59', 15, x + 55, 157, x - 31, 300);
            box(g, ink, x - 4, 143, 8, 176);
            box(g, ink, x - 75, 190, 150, 8);
          }
          stroke(g, gold, 4, x - 99, 107, x + 98, 107);
        }
      }
      for (const x of [73, 732]) lamp(g, x, 56, 319, t, 114);
      box(g, ink, mid - 79, 130, 158, 235, 7);
      box(g, '#df9752', mid - 72, 136, 144, 224);
      glow(g, mid, 214, 132);
      for (let j = 0; j < 4; j++) box(g, '#47343d', mid - 73, 314 + j * 13, 146, 7);
      actor(g, 116 + board * 337, 382 - 45 * vanish, { run: 1, phase: t * 19, size: 1.12 - vanish * 0.36 });
      const close = smooth((t - 0.68) / 0.15);
      for (const side of [-1, 1]) {
        const x = mid + (side === 1 ? 1 - close : -1) * 78;
        if (close > 0) {
          g.save();
          g.translate(x, 130);
          g.scale(close, 1);
          box(g, train ? '#22526b' : '#763b34', 0, 0, 78, 231);
          box(g, ink, 8, 14, 62, 91, 6);
          box(g, enamel(g, 17, 85, ['#52263c', '#f6b96c']), 11, 17, 56, 85, 5);
          stroke(g, gold, 2, 6, 119, 71, 119, 71, 219, 6, 219, 6, 119);
          bolt(g, 39, 143, 6);
          g.restore();
        }
      }
      stroke(g, ink, 4, mid - 78, 131, mid - 78, 360, mid + 78, 360, mid + 78, 131);
      star(g, mid, 251, Math.sin(Math.PI * close) * 43);
      g.restore();
      box(g, '#081526', -860, 391, 2600, 780);
      box(g, '#c39056', -860, 391, 2600, 4);
      text(g, dest.short, 390, 432, 36);
      text(g, 'Tap to skip', 390, 471, 17, '#c7deec');
      request = requestAnimationFrame(draw);
    }
    request = requestAnimationFrame(draw);
  });
}
