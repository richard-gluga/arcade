// Project a memory from a glass negative. The lens samples the live drawing,
// so a detail stays under the crosshair as the camera or the stage is resized.
import { enamel, bolt } from './actors.js';
import { actor, box, oval, path, stroke, glow, text, ink, mint, gold, clamp, mix } from './actors.js';
import { sfx } from './audio.js';

export const negatives = [
  [
    [
      132,
      125,
      'The clock has stopped.',
      'Nell|Ten past four. Mum always stopped work when my school let out.',
    ],
    [527, 304, 'Find the book with two crowns.', 'You|A gold thread leads out from the book. Follow it.'],
    [
      275,
      306,
      'Where does the gold thread end?',
      'Nell|Her thimble. She stitched a pocket into every book she made for me.',
    ],
    [
      506,
      124,
      'Find the photograph of the little girl.',
      'Nell|That’s me. The pocket was for a note on my birthday. Why keep the picture here?',
    ],
  ],
  [
    [
      500,
      129,
      'Find the station clock.',
      'You|This was taken before the café robbery. The Fox was here first.',
    ],
    [
      188,
      207,
      'Look for the red scarf.',
      'Fox|The professor paid for my ticket. She said she needed a thief.',
    ],
    [
      350,
      315,
      'Photograph the ticket on the seat.',
      'Nell|A return ticket for two. She meant to come back with someone.',
    ],
    [
      92,
      341,
      'Find the small suitcase by the door.',
      'You|Nell, that’s your name on the label. She was coming back for you.',
    ],
  ],
  [
    [
      434,
      176,
      'Find the hand that controls the sale.',
      'You|A thread between the Warden’s glove and the pen.',
    ],
    [345, 282, 'Photograph the end of the pen.', 'Nell|He’s guiding the nib. Look at the witness’s eyes.'],
    [152, 202, 'Inspect the witness’s face.', 'You|Painted eyes. It’s a tailor’s dummy!'],
    [
      483,
      343,
      'Find the spool on the floor.',
      'Nell|Mum’s gold thread. He stole her tools as well as her name.',
    ],
  ],
];
function clock(g, x, y) {
  oval(g, ink, x, y, 51);
  oval(g, gold, x, y, 46);
  oval(g, '#ecd6ae', x, y, 40);
  for (let i = 0; i < 12; i++)
    oval(g, ink, x + 33 * Math.sin((i * Math.PI) / 6), y + 33 * Math.cos((i * Math.PI) / 6), 2);
  stroke(g, ink, 4, x + 23, y - 14, x, y, x + 16, y + 11);
  oval(g, '#c45f36', x, y, 4);
}
function spool(g, x, y) {
  box(g, '#602c24', x - 17, y - 20, 34, 40, 4);
  for (let i = -2; i <= 2; i++) stroke(g, gold, 6, x - 11, y + i * 5, x + 11, y + i * 5 - 2);
}
function table(g, x, y, w) {
  for (const a of [x + 12, x + w - 36]) {
    box(g, '#2a2128', a, y, 22, 100);
    box(g, '#784231', a + 4, y, 6, 96);
    for (const dy of [26, 79]) box(g, '#cf9351', a - 2, y + dy, 25, 5, 1);
  }
  box(g, ink, x - 4, y, w + 8, 19, 4);
  box(g, enamel(g, y, 15, ['#f4d486', '#a25635', '#54322f']), x, y + 1, w, 14, 3);
  for (const p of [x + 12, x + w - 12]) bolt(g, p, y + 7, 3);
}
function memory(g, l, t) {
  box(g, '#351f1aa6', 14, 21, 632, 387);
  for (let i = 0; i < 9; i++) {
    const x = 31 + i * 69;
    box(g, '#1c131d96', x - 4, 45, 61, 280, 5);
    box(g, enamel(g, 49, 271, ['#75462f', '#542f28', '#402025']), x, 49, 52, 271, 4);
    stroke(g, '#dfa26366', 1.5, x + 6, 59, x + 45, 59, x + 45, 309, x + 6, 309);
    stroke(g, '#e298553b', 4, x + 6, 60, x + 6, 310);
  }
  for (const p of [36, 331]) box(g, '#885036', 14, p, 632, 6);
  box(g, '#3f2a2e', 14, 354, 632, 52);
  for (let j = 0; j < 8; j++) stroke(g, '#c6894e55', 2, 21 + j * 80, 357, 17 + j * 84, 404);
  if (l === 0) {
    clock(g, 132, 125);
    box(g, ink, 458, 65, 95, 119, 5);
    box(g, '#d6a05b', 464, 71, 83, 107);
    box(g, '#79503d', 468, 75, 75, 99);
    actor(g, 507, 167, { size: 0.58, nell: true, dir: -1 });
    actor(g, 322, 361, { size: 1.85, guard: true, phase: t, reach: 0.42 + 0.15 * Math.sin(t) });
    table(g, 100, 328, 496);
    box(g, '#cea270', 495, 289, 89, 38, 3);
    box(g, '#8a2631', 488, 286, 94, 37, 3);
    text(g, '♛ ♛', 535, 304, 23, gold);
    stroke(g, gold, 2, 491, 300, 419, 322, 356, 296, 284, 313);
    path(g, '#f8d794', 257, 326, 262, 291, 288, 291, 294, 326);
    for (const x of [268, 280]) for (const y of [300, 309, 318]) oval(g, '#9d653b', x, y, 2.5);
  } else if (l === 1) {
    for (const x of [46, 322]) {
      box(g, ink, x, 54, 261, 160, 23);
      box(g, '#a6806c', x + 6, 60, 249, 148, 17);
      for (let i = 0; i < 7; i++) {
        const a = x + 15 + i * 32;
        path(g, '#4a3840', a, 201, a + 13, 129 + Math.sin(i) * 31, a + 27, 201);
      }
    }
    clock(g, 500, 129);
    box(g, '#662335', 99, 299, 473, 68, 15);
    actor(g, 244, 378, { fox: true, phase: t * 2, size: 1.61, reach: 0.73 });
    actor(g, 445, 377, { guard: true, phase: t, size: 1.53, dir: -1, reach: 0.75 });
    stroke(g, ink, 5, 76, 322, 76, 309, 108, 309, 108, 322);
    box(g, '#a95f3a', 50, 320, 87, 47, 6);
    box(g, '#ffedb8', 67, 330, 52, 22, 2);
    text(g, 'NELL', 93, 341, 14, ink);
    box(g, '#ffe0a5', 313, 298, 74, 30);
    text(g, '↔  2', 350, 313, 20, ink);
  } else {
    path(g, '#ffd77725', 63, 32, 159, 32, 342, 360, 25, 360);
    actor(g, 524, 362, { warden: true, dir: -1, size: 1.95, phase: t, reach: 0.9 });
    oval(g, '#dfd1b9', 434, 176, 15);
    actor(g, 152, 362, { guard: true, size: 1.36, reach: 1 });
    oval(g, '#cc9e73', 152, 202, 21, 24);
    for (const x of [145, 161]) oval(g, ink, x, 201, 4);
    stroke(g, '#7e5032', 3, 145, 214, 160, 214);
    table(g, 56, 295, 337);
    box(g, '#fce7bc', 247, 273, 128, 21);
    for (let j = 0; j < 3; j++) stroke(g, '#774035', 1, 256, 279 + j * 4, 296, 279 + j * 4);
    oval(g, '#ba3636', 362, 284, 7);
    stroke(g, ink, 9, 291, 213, 345, 282);
    stroke(g, '#d39a49', 5, 291, 213, 341, 275);
    stroke(g, gold, 2, 434, 176, 312, 237, 483, 343);
    spool(g, 483, 343);
  }
  glow(g, 350, 108, 116);
}
export function exposure({
  level,
  canvas,
  g,
  frame,
  point,
  sayLine,
  perfect,
  on,
  tally,
  button,
  say,
  reduced,
  done,
}) {
  const shots = negatives[level];
  let i = 0,
    x = level === 2 ? 235 : 330,
    y = level === 2 ? 133 : 212,
    t = 0,
    flash = 0,
    lock = 0,
    assist = false,
    end = 0;
  const prompt = () => {
    say(shots[i][2]);
    tally(i + 1 + '/' + shots.length);
  };
  function shutter() {
    if (end || lock > 0) return;
    const [a, b, , line] = shots[i];
    if (Math.hypot(x - a, y - b) > 48) {
      sfx('click');
      say('Look again. ' + shots[i][2]);
      assist = true;
      return;
    }
    x = a;
    y = b;
    assist = false;
    flash = 1;
    sayLine(line);
    if (++i === shots.length) {
      perfect('Exposed');
      say('Proof secured');
      end = 0.01;
    } else {
      perfect('Print ' + i, false);
      lock = 0.5;
      prompt();
    }
  }
  function aim(e) {
    if (end || lock > 0) return;
    const [u, v] = point(e);
    x = clamp(u, 37, 623);
    y = clamp(v, 42, 388);
  }
  on(canvas, 'pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    aim(e);
  });
  on(canvas, 'pointermove', aim);
  on(canvas, 'pointerup', (e) => {
    aim(e);
    shutter();
  });
  button('Capture', shutter, true);
  prompt();
  return {
    hint() {
      assist = true;
      return 'Aim at the pulsing ring. Tap or press Enter.';
    },
    key(k, d) {
      if (d !== undefined) {
        x = clamp(x + [-28, 0, 28, 0][d], 37, 623);
        y = clamp(y + [0, -28, 0, 28][d], 42, 388);
      } else if (k === 'enter' || k === ' ') shutter();
      else return false;
    },
    tick(dt) {
      t += dt;
      flash = Math.max(0, flash - dt * 3.5);
      lock -= dt;
      if (end) {
        end += dt;
        if (end > 2.55) return done();
      }
      frame(660, 430);
      box(g, '#1217298f', -1500, -1500, 3800, 3600);
      box(g, '#130f18', 0, 0, 660, 430, 10);
      for (let n = 0; n < 29; n++) for (const y of [6, 412]) box(g, '#b59a77', 16 + n * 22, y, 13, 10, 2);
      memory(g, level, reduced ? 0 : t);
      box(g, '#b675413d', 14, 21, 632, 387);
      if (!reduced)
        for (let j = 0; j < 20; j++)
          oval(g, '#ffdec273', 18 + ((j * 41 + t * 4) % 610), 40 + ((j * 77 + t * 15) % 330), 1.3);
      if (!end) {
        const [a, b] = shots[i];
        if (assist) {
          g.strokeStyle = mint;
          g.lineWidth = 3;
          g.beginPath();
          g.arc(a, b, 39 + (reduced ? 0 : 4 * Math.sin(t * 5)), 0, Math.PI * 2);
          g.stroke();
        }
        const ring = Math.hypot(x - a, y - b) < 48 ? mint : gold;
        const m = g.getTransform(),
          r = 32 * m.a;
        g.save();
        g.beginPath();
        g.arc(x, y, 68, 0, Math.PI * 2);
        g.clip();
        g.drawImage(canvas, x * m.a + m.e - r, y * m.d + m.f - r, 2 * r, 2 * r, x - 68, y - 68, 136, 136);
        g.restore();
        for (const [w, c] of [
          [10, ink],
          [4, ring],
        ]) {
          g.lineWidth = w;
          g.strokeStyle = c;
          g.beginPath();
          g.arc(x, y, 69, 0, Math.PI * 2);
          g.stroke();
        }
        stroke(g, '#fff1c9', 2, x - 11, y, x + 11, y);
        stroke(g, '#fff1c9', 2, x, y - 11, x, y + 11);
      }
      if (flash && !reduced) {
        g.globalAlpha = flash * 0.34;
        box(g, '#ffe0ac', 14, 21, 632, 387);
        g.globalAlpha = 1;
      }
    },
  };
}
