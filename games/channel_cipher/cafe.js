import {
  actor,
  cut,
  bolt,
  enamel,
  box,
  oval,
  path,
  stroke,
  text,
  glow,
  burst,
  fragments,
  painter,
  smooth,
  mix,
  clamp,
  ink,
  mint,
  gold,
} from './actors.js';
import { orbit, flare, lamp, ring, star } from './spectacle.js';
import { sfx } from './audio.js';

function table(g, x, floor) {
  g.save();
  g.translate(x, floor);
  oval(g, '#0e112888', 0, 2, 98, 12);
  for (const side of [-1, 1]) stroke(g, '#291c24', 9, 0, -33, 8 * side, -10, 42 * side, -3);
  box(g, '#382027', -7, -83, 14, 74);
  box(g, '#b37542', -4, -80, 3, 70);
  box(g, '#522329', -79, -87, 158, 14, 5);
  cut(
    g,
    enamel(g, -91, 54, ['#fc6841', '#be2133', '#681732']),
    'M-74 -90H74L88 -45Q75 -52 54 -44Q42 -41 33 -48Q14 -29 -9 -43Q-26 -36 -42 -46Q-56 -39 -87 -50Z',
    '#552034',
    2,
  );
  for (let i = -3; i <= 3; i++) {
    g.save();
    g.translate(i * 21, -85);
    g.rotate(-i * 0.05);
    cut(g, '#ffb7516b', 'M0 0L6 36L-3 36Z');
    cut(g, '#5309226b', 'M0 0L-3 37L-9 39Z');
    star(g, 9, 24, 4);
    g.restore();
  }
  cut(
    g,
    null,
    'M-83 -53Q-55 -43 -42 -50Q-28 -41 -9 -47Q14 -34 33 -52Q43 -44 54 -48Q74 -55 86 -49',
    '#ffcb64',
    2,
  );
  oval(g, '#ffdeac', 0, -89, 79, 9);
  oval(g, '#70372e', 0, -88, 73, 5);
  g.restore();
}
function chair(g, x, y, tip) {
  g.save();
  g.translate(x, y);
  g.rotate(-tip * 1.46);
  for (const i of [-19, 19]) stroke(g, '#311922', 7, i, 0, -i, -53);
  stroke(g, '#a35930', 5, -17, -4, 17, -53);
  box(g, '#532932', -31, -63, 60, 12, 5);
  box(g, '#ed974c', -30, -63, 58, 4);
  stroke(g, '#4b2229', 9, -23, -55, -36, -101, -30, -117, -12, -119, 6, -103, 9, -59);
  stroke(g, '#c6793a', 3, -25, -55, -38, -100, -30, -118, -12, -120, 3, -105);
  for (let i = 0; i < 4; i++) stroke(g, '#8d4428', 5, -30 + i * 10, -101, -20 + i * 9, -69);
  g.restore();
}
function photograph(g, x, y, angle, t) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  glow(g, 0, 0, 92);
  orbit(g, 0, 0, 62, t);
  box(g, '#120f2288', -32, -39, 74, 92, 2);
  box(g, '#fff0cb', -37, -46, 74, 92, 2);
  box(g, enamel(g, -40, 65, ['#f6c27a', '#b04434']), -31, -40, 62, 65);
  g.save();
  g.beginPath();
  g.rect(-31, -40, 62, 65);
  g.clip();
  actor(g, 0, 76, { size: 0.8, fox: true, look: true });
  g.restore();
  text(g, 'PARIS', 0, 35, 11, '#733c2b');
  g.restore();
}
function windowFrame(g, shift, t) {
  g.save();
  g.translate(shift, 0);
  for (const x of [-120, 182, 660, 960]) {
    box(g, '#231422', x - 16, -740, 32, 1150);
    box(g, '#783730', x - 11, -330, 21, 740);
    box(g, '#d58b4a', x + 5, -330, 3, 740);
  }
  for (let i = -2; i <= 2; i++) {
    const x = 421 + i * 478;
    g.beginPath();
    g.arc(x, 230, 228, Math.PI, Math.PI * 2);
    for (const [c, w] of [
      ['#281925', 33],
      ['#813c30', 24],
      ['#efae61', 3],
    ]) {
      g.lineWidth = w;
      g.strokeStyle = c;
      g.stroke();
    }
    // Leaded fanlight and brass keystone.
    ring(g, x, 230, 207, 5, '#3c1e2b', Math.PI, Math.PI);
    ring(g, x, 230, 209, 2, '#f9bc70', Math.PI, Math.PI);
    for (let i = 0; i <= 22; i++) {
      g.save();
      g.translate(x, 230);
      g.rotate((i * Math.PI) / 22);
      if (i < 22) path(g, i % 2 ? '#c0413485' : '#0a667c8c', -211, 0, -211, -30, -218, -15);
      stroke(g, gold, 1, -210, 0, -216, 0);
      if (i % 2 === 0) bolt(g, -227, 0, 4);
      g.restore();
    }
  }
  for (const x of [182, 660]) {
    box(g, '#3d1524', x - 22, 220, 44, 48, 6);
    for (let j = 0; j < 3; j++)
      box(g, enamel(g, 226 + j * 12, 10, [gold, '#8e482e']), x - 20 + j * 3, 226 + j * 12, 40 - j * 6, 10, 3);
    for (let j = -1; j <= 1; j++) stroke(g, '#e4a150', 1.6, x + j * 6, 267, x + j * 6, 380);
    bolt(g, x, 231, 10);
  }
  box(g, '#291926', -1500, 381, 3900, 30);
  box(g, '#d79156', -1500, 381, 3900, 5);
  for (let i = -18; i < 38; i++) {
    const x = i * 41;
    box(g, '#78372f', x + 1, 387, 38, 19, 3);
    path(g, '#4a1f2b', x + 5, 396, x + 20, 389, x + 35, 396, x + 20, 405);
    bolt(g, x + 20, 396, 3);
  }
  for (const x of [112, 729]) lamp(g, x + Math.sin(t * 1.5) * 3, 110, 306, t + x);
  g.restore();
}
export function cafe({ field, controls, on, say, tally, done, perfect, impact, reduced }) {
  const { canvas, g, frame, point } = painter(field);
  const debris = [];
  const floor = 451;
  let time = 0,
    step = 0,
    travel = 0,
    caughtAt = 0,
    miss = 0,
    actorX = 145,
    fall = 0,
    px = 0,
    py = 0,
    offset = 0;
  const action = document.createElement('button');
  action.className = 'btn-primary';
  action.textContent = 'Catch';
  action.disabled = true;
  controls.append(action);
  function prompt() {
    field.dataset.beat = ['break', 'photo', 'vault', 'run'][step];
    say(
      [
        'Follow the red scarf!',
        'Catch the flying photograph.',
        'Vault the table! Swipe up or jump.',
        'On the back, in Valmont’s hand — “Find Nell.”',
      ][step],
    );
    tally(['Paris', '01 / 02', '02 / 02', '✓'][step]);
    action.hidden = step === 3;
    action.disabled = step === 0;
    action.textContent = step === 2 ? 'Jump ↑' : 'Catch';
  }
  function act() {
    if (step === 1) {
      start = null;
      step = 2;
      caughtAt = time;
      if (!miss && fall < 1.55) perfect('Quick catch');
      else sfx('spot');
      prompt();
    } else if (step === 2) {
      step = 3;
      travel = 0;
      prompt();
      if (time - caughtAt < 1.1) perfect('Clean vault');
      else sfx('walk');
    }
  }
  let start;
  on(canvas, 'pointerdown', (e) => {
    const [x, y] = point(e);
    start = [x, y];
    if (
      (step === 1 && Math.hypot(x - offset - px, y - py) < 89) ||
      (step === 2 && Math.abs(x - offset - 472) < 135)
    )
      act();
  });
  on(canvas, 'pointerup', (e) => {
    if (step === 2 && start && point(e)[1] < start[1] - 28) act();
    start = null;
  });
  on(action, 'click', act);
  prompt();
  return {
    key(k, d) {
      if (k === 'enter' || k === ' ' || d === 1) act();
      else return false;
    },
    hint: () =>
      step === 2 ? 'Tap the table or press ↑.' : 'Press Enter or tap the photo when it flies out.',
    tick(dt) {
      time += dt;
      if (step === 0 && time >= 0.65) {
        step = 1;
        prompt();
        impact('glass');
        if (!reduced) burst(debris, 225, 330, ['#e9faff', '#ffcf8d', '#87b9de'], 28);
      }
      if (step === 1) {
        fall += dt;
        if (fall > 2.25 && !reduced) {
          if (miss === 0) say('Tap the photo or press Enter.');
          fall = 0;
          miss++;
        }
      }
      if (step === 3) travel += dt;
      if (travel > 2.48) return done();
      const ar = field.clientWidth / Math.max(field.clientHeight, 1);
      const w = clamp(ar * 560, 540, 1160);
      frame(w, 550);
      const vault = smooth(travel / 0.93);
      const leap = Math.sin(vault * Math.PI);
      const end = smooth((travel - 0.85) / 1.48);
      offset =
        (w - 840) / 2 +
        (1 - smooth((time - caughtAt) / 0.55) * Number(step >= 2)) * Math.max(0, (840 - w) * 0.32);
      g.save();
      g.translate(offset, 0);
      if (!reduced) {
        g.translate(420, 223);
        g.scale(1 + end * 0.32, 1 + end * 0.32);
        g.translate(-420, -223);
      }
      const veil = g.createLinearGradient(0, -150, 0, 450);
      veil.addColorStop(0, '#15122e77');
      veil.addColorStop(0.58, '#ff9f480c');
      veil.addColorStop(1, '#170e25b0');
      box(g, veil, -1400, -800, 3800, 1350);
      g.save();
      g.globalAlpha = 1 - end;
      const slide = reduced ? 0 : travel * 115;
      const clock = reduced ? 0 : time;
      windowFrame(g, -slide * 0.4, clock);
      if (!reduced) flare(g, 224, 341, (time - 0.65) * 2, 133);
      const floorPaint = g.createLinearGradient(0, 411, 0, 574);
      floorPaint.addColorStop(0, '#a1583b');
      floorPaint.addColorStop(1, '#231528');
      box(g, floorPaint, -1400, 411, 3600, 1100);
      for (let j = 0; j < 12; j++) {
        for (let i = -9; i < 10; i++) {
          const x = 420 + i * 105 + (j % 2 ? 50 : 0) - (slide % 105),
            y = 420 + j * 32;
          path(g, '#29192888', x - 48, y, x, y - 14, x + 48, y, x, y + 14);
        }
      }
      for (const x of [112, 729]) {
        g.save();
        g.translate(x - slide * 0.4, 457);
        g.scale(1, 0.28);
        glow(g, 0, 0, 171);
        g.restore();
      }
      g.translate(-slide, 0);
      const tip = smooth((time - 0.61) / 0.44);
      chair(g, 170, 432 - 21 * tip, tip);
      chair(g, 670, 437 - 23 * smooth((time - 1.26) / 0.47), smooth((time - 1.26) / 0.47));
      const foxX =
        step < 2 ? Math.min(762, -55 + time * 432) : 762 + Math.max(0, time - caughtAt - 0.12) * 380;
      const foxLeap = Math.sin(Math.PI * clamp((foxX - 327) / 290));
      oval(g, '#15132688', foxX, 428, 57, 8);
      actor(g, foxX, 429 - foxLeap * 110, {
        fox: true,
        run: foxX < 756 || foxX > 763 ? 1 : 0,
        leap: foxLeap,
        phase: reduced && foxX === 762 ? 0 : time * 13,
        look: foxX > 597,
      });
      if (foxX >= 756 && foxX <= 763) text(g, '!', foxX + 25, 258 + Math.sin(time * 7) * 4, 42, '#ffda79');
      const f = clamp((time - 0.65) * 1.7);
      g.save();
      g.translate(
        step === 0 ? foxX + 19 : 222 + f * 80,
        step === 0 ? 364 : 349 - 74 * Math.sin(f * Math.PI) + 71 * f,
      );
      g.rotate(f * 0.57);
      box(g, '#421f25', -38, -15, 76, 38, 5);
      box(g, '#9c4c2b', -35, -11, 70, 29, 4);
      for (const side of [-1, 1]) {
        box(g, '#5c2330', side * 24 - 3, -11, 6, 29);
        bolt(g, side * 24, 8, 2.5);
        stroke(g, gold, 1.5, side * 33, -8, side * 33, 14);
      }
      box(g, gold, -6, -5, 12, 8);
      bolt(g, 0, -1, 3);
      g.translate(-36, -14);
      g.rotate(-1.65 * tip);
      box(g, '#54242a', 0, -11, 72, 11, 3);
      box(g, '#c88c47', 21, -18, 28, 8);
      g.restore();
      if (step !== 0)
        for (let i = 0; i < 7; i++) {
          const age = clamp((time - 0.64) / (1.19 + 0.13 * i));
          g.save();
          g.translate(
            219 + age * (i * 54 - 124),
            342 - (88 + 74 * (i % 3)) * Math.sin(age * Math.PI) + 90 * age,
          );
          g.rotate(age * (i + 1));
          box(g, '#28192977', -11, -15, 26, 34);
          box(g, '#ffdfa6', -13, -17, 26, 34);
          box(g, '#9b6043', -9, -9, 16, 2);
          box(g, '#9b6043', -9, -3, 12, 2);
          for (let j = 0; j < 3; j++) box(g, '#b7815a', -9, j * 3 + 2, 14 + j, 1);
          oval(g, '#ab1932', 6, 10, 4);
          star(g, 6, 10, 3);
          g.restore();
        }
      table(g, 472, floor - 4);
      if (travel < 0.3) {
        oval(g, '#f4dfb5', 486, 353, 22, 4);
        oval(g, '#ffe2ac', 498, 343, 8, 7);
        oval(g, '#71362c', 498, 343, 5, 4);
        box(g, '#e5b278', 474, 334, 24, 19, 6);
        oval(g, '#ffebc6', 486, 334, 13, 3.8);
        oval(g, '#54272a', 486, 334, 10, 2.4);
        if (!reduced)
          for (let j = 0; j < 3; j++) {
            const p = (time * 0.65 + j / 3) % 1;
            g.save();
            g.globalAlpha = 0.43 * (1 - p);
            stroke(
              g,
              '#fff3da',
              2,
              486,
              330 - 26 * p,
              489 + Math.sin(5 * p) * 4,
              325 - 26 * p,
              485,
              318 - 26 * p,
            );
            g.restore();
          }
      }
      if (travel >= 0.3 && travel - dt < 0.3) {
        sfx('clatter');
        if (!reduced) burst(debris, 485, 339, ['#fdefcb', '#c87747'], 15, 0.7);
      }
      if (!reduced) flare(g, 485, 339, (travel - 0.3) * 2.7, 94);
      fragments(g, debris, dt, floor);
      actorX =
        step < 2
          ? 145
          : step === 2
            ? mix(145, 322, smooth((time - caughtAt) / 0.51))
            : mix(322, 617, vault) + Math.max(0, travel - 0.93) * 440;
      oval(g, '#0a142583', actorX, floor, 55 - 22 * leap, 8);
      actor(g, actorX, floor - leap * 134, {
        phase: reduced && step <= 1 ? 0 : time * 14,
        run: step === 3 || (step === 2 && time - caughtAt < 0.51) ? 1 : 0,
        leap,
        reach: step === 1 ? 0.55 : leap,
      });
      if (step === 1) {
        const a = reduced ? 0.62 : fall / 2.25;
        px = 237 + 163 * a;
        py = 321 - 205 * Math.sin(a * Math.PI) + 95 * a;
        if (!reduced)
          for (let i = 1; i <= 16; i++) {
            const q = a - i * 0.009;
            if (q < 0) break;
            const x = 237 + 163 * q,
              y = 321 - 205 * Math.sin(q * Math.PI) + 95 * q;
            star(g, x + Math.sin(i + time * 9) * 14, y, (17 - i) * 0.51, i % 2 ? mint : gold);
          }
        photograph(g, px, py, reduced ? 0 : Math.sin(time * 4) * 0.18, clock);
      } else if (step === 2) {
        const y = 268 + (reduced ? 0 : 5 * Math.sin(time * 5));
        if (!reduced) {
          const f = smooth((time - caughtAt) / 0.38);
          if (f < 1) {
            g.save();
            g.translate(mix(px, actorX + 27, f), mix(py, 371, f) - 36 * Math.sin(f * Math.PI));
            g.scale(1 - f, 1 - f);
            photograph(g, 0, 0, f, clock);
            g.restore();
          }
          flare(g, actorX + 27, 364, (time - caughtAt - 0.25) * 2, 78, mint);
        }
        oval(g, ink, 474, y, 33);
        orbit(g, 474, y, 34, clock);
        stroke(g, mint, 6, 454, y + 6, 474, y - 13, 494, y + 6);
      }
      g.restore();
      if (end > 0) {
        g.globalAlpha = clamp(end * 2);
        box(g, '#091525d9', 151, 296, 538, 105, 12);
        stroke(g, gold, 2, 193, 308, 647, 308);
        text(g, 'THE CHANNEL CIPHER', 420, 347, 40);
        text(g, 'P A R I S     ✦     2 1  :  4 0', 420, 381, 14, '#fff1cc');
      }
      g.restore();
    },
  };
}
