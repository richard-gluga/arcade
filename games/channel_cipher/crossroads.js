import {
  actor,
  box,
  stroke,
  path,
  oval,
  text,
  glow,
  ink,
  mint,
  gold,
  mix,
  clamp,
  smooth,
  burst,
  fragments,
} from './actors.js';
import { floor } from './duel.js';
import { options } from './serial.js';
import { sfx, impact } from './audio.js';

function press(g, x, y, t, open, head) {
  g.save();
  g.translate(x, y);
  for (const j of [-1, 1]) {
    box(g, ink, j * 130 - 15, -209, 30, 211, 5);
    box(g, '#ba7744', j * 130 - 12, -204, 8, 201);
  }
  box(g, ink, -150, -226, 300, 32, 9);
  box(g, '#c99550', -145, -221, 290, 17, 7);
  box(g, '#5c4148', -130, -32, 260, 30);
  box(g, gold, -130, -32, 260, 6);
  const cog = (y, size) => {
    g.save();
    g.translate(0, y);
    g.rotate(t);
    for (let i = 0; i < 8; i++) {
      g.rotate(Math.PI / 4);
      box(g, '#8f502e', -7, -size - 7, 14, 14, 2);
    }
    oval(g, ink, 0, 0, size);
    oval(g, '#d6a357', 0, 0, size - 4);
    oval(g, ink, 0, 0, size * 0.5);
    oval(g, gold, 0, 0, size * 0.2);
    g.restore();
  };
  const shift = open ? Math.sin(clamp(open) * Math.PI) * 99 : 0;
  box(g, ink, -17, -249, 34, 99 + shift);
  box(g, '#956041', -10, -249, 20, 100 + shift);
  box(g, ink, -105, -156 + shift, 210, 22, 4);
  box(g, gold, -102, -147 + shift, 204, 5);
  cog(-194, 39);
  if (open > 0.55) {
    g.translate(0, -38 - 180 * smooth((open - 0.55) / 0.9));
    box(g, '#fff1c4', -110, -80, 220, 144);
    text(g, 'NIGHT EDITION', 0, -56, 20, ink);
    stroke(g, ink, 2, -92, -38, 92, -38);
    text(g, head === 1 ? 'THE LOST NAMES' : 'THE SALES FRAUD', 0, -16, 18, '#973531');
    for (let j = 0; j < 5; j++)
      for (let k = -1; k <= 1; k++) stroke(g, '#83675a', 4, k * 61 - 25, 7 + j * 10, k * 61 + 25, 7 + j * 10);
  }
  g.restore();
}
function curtain(g, x, drop) {
  g.save();
  g.translate(x, drop);
  for (let i = -5; i <= 5; i++) {
    const left = i * 51;
    box(g, i % 2 ? '#761f39' : '#9e363b', left, -1090, 56, 1080, 19);
    stroke(g, '#daa34e', 6, left + 4, -34, left + 52, -34);
  }
  g.restore();
}
export function crossroads({
  level,
  field,
  g,
  canvas,
  point,
  on,
  button,
  frame,
  tally,
  say,
  sayLine,
  intel,
  done,
  reduced,
}) {
  let t = 0,
    age = 0,
    pick = 0,
    committed = false;
  const labels = options[level],
    sparks = [];
  const effects = [
    [
      'The crew will add a fourth heart to your airship.',
      'A tracing will fix some pipes in the right position.',
    ],
    [
      'The Fox joins the escape. Your cloak recharges faster.',
      'Nell stays at your side. She calls the next strike early.',
    ],
    [
      'Publish the families’ names in the morning paper.',
      'Send the names privately. Publish the forged sales.',
    ],
  ];
  const answers = [
    [
      'Nell|The crew is clear! They’ll mend the balloon. We lost the plates.',
      'You|Got the plates. Call the fire brigade. The crew are trapped on the balcony!',
    ],
    [
      'Fox|One key, two thieves. Try to keep up.',
      'Nell|Let the Fox scout ahead. I know how the Warden fights.',
    ],
    [
      'Nell|There’s Mum’s name. First line, above the fold.',
      'Nell|The first letter is for me. It’s in Mum’s handwriting.',
    ],
  ];
  const buttons = labels.map((l, i) => button(l, () => select(i + 1)));
  say('Choose a side. Repeat to commit.');
  tally('◆');
  function select(n) {
    if (committed || !n) return;
    if (pick !== n) {
      pick = n;
      sfx('click');
      say(effects[level][n - 1]);
      buttons.forEach((b, i) => {
        b.classList.toggle('lit', pick === i + 1);
        b.textContent = (pick === i + 1 ? '✓ ' : '') + labels[i];
      });
      return;
    }
    committed = true;
    sayLine(answers[level][pick - 1]);
    say(labels[pick - 1]);
    tally('✓');
    buttons.forEach((b) => (b.disabled = true));
    impact('rush');
    field.dataset.beat = 'commit';
  }
  on(canvas, 'pointerdown', (e) => select(point(e)[0] < 400 ? 1 : 2));
  return {
    hint: () => 'Select either side to preview the result. Press it again or use Enter to choose.',
    key(k, d) {
      if (d === 0 || d === 2) {
        const n = d === 0 ? 1 : 2;
        if (pick !== n) select(n);
      } else if (k === '1' || k === '2') select(+k);
      else if (k === 'enter' || k === ' ') select(pick || 1);
      else return false;
    },
    tick(dt) {
      t += dt;
      if (committed) {
        const last = age;
        age += dt;
        if (last < 0.55 && age >= 0.55) {
          impact('clatter');
          burst(
            sparks,
            level === 2 ? 400 : pick === 1 ? 180 : 620,
            237,
            [mint, gold, '#fff3c6'],
            reduced ? 3 : 26,
            0.95,
          );
        }
        if (age > 2.36) return done(pick);
      }
      frame(800, 464);
      floor(g, t, level, reduced);
      const shift = smooth(age / 0.7),
        x = pick === 2 ? 618 : 182;
      if (level === 0) {
        curtain(g, 380, 244 + (pick === 1 ? -276 : 106) * smooth((age - 0.32) / 0.72));
        for (let i = 0; i < 2; i++) {
          const u = i ? 620 : 180;
          const h = 212 + (pick === i + 1 ? shift * 71 : Math.sin(t * 3) * 4);
          stroke(g, ink, 12, u, -700, u, h);
          stroke(g, gold, 5, u, -700, u, h);
          oval(g, ink, u, h, 26);
          oval(g, gold, u, h, 21);
          oval(g, ink, u, h, 14);
          glow(g, u, h, 48);
        }
        for (let k = 0; k < 3; k++)
          actor(g, 78 + k * 39 - 350 * shift, 393, {
            size: 0.58,
            guard: true,
            run: shift,
            dir: -1,
            phase: t * 25 + k,
          });
        const lift = shift * (pick === 2 ? 420 : 0);
        stroke(g, ink, 4, 669, 312 - lift, 707, 256 - lift, 744, 312 - lift);
        box(g, ink, 664, 312 - shift * (pick === 2 ? 420 : 0), 87, 79, 7);
        box(g, '#c38341', 670, 319 - shift * (pick === 2 ? 420 : 0), 75, 64, 4);
        for (const x of [686, 728]) {
          box(g, '#653129', x, 318 - lift, 9, 65);
          box(g, gold, x - 2, 345 - lift, 13, 13, 2);
          box(g, ink, x + 2, 349 - lift, 5, 5);
        }
        stroke(g, '#47222b', 4, 670, 341 - lift, 745, 341 - lift);
      } else if (level === 1) {
        for (const x of [162, 638]) oval(g, '#0a0e2099', x, 392, 55, 9);
        actor(g, 162, 390, { fox: true, size: 1.47, reach: shift, phase: t * 2 });
        actor(g, 638, 390, { nell: true, size: 1.47, dir: -1, reach: shift, phase: t * 2 });
        const key = mix(392, x, shift),
          y = 235 - Math.sin(shift * Math.PI) * 122;
        glow(g, key, y, 56);
        stroke(g, gold, 8, key, y, key + 53, y, key + 53, y + 10);
        oval(g, gold, key, y, 17);
        oval(g, ink, key, y, 10);
      } else {
        press(g, 400, 397, t, age, pick);
        actor(g, 687, 388, { size: 1.3, nell: true, dir: -1, phase: t * 3, reach: shift });
      }
      actor(g, level === 2 ? 103 : mix(400, x, level === 0 ? shift : shift * 0.42), 387, {
        size: 1.35,
        dir: level === 2 || pick === 2 ? 1 : -1,
        run: shift * (1 - shift) * 4,
        reach: shift,
        phase: t * 22,
      });
      if (!committed) {
        for (let k = 0; k < 2; k++) {
          const u = k ? 614 : 186,
            chosen = k + 1 === pick;
          box(g, chosen ? mint : ink, u - 154, 32, 308, 68, 14);
          text(g, (k ? '→ ' : '← ') + labels[k], u, 66, 26, chosen ? ink : gold);
        }
      }
      fragments(g, sparks, dt, 420);
    },
  };
}
