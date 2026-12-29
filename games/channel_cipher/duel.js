import { lamp, star, flare, ring } from './spectacle.js';
import { enamel, bolt, cut } from './actors.js';
import {
  actor,
  box,
  path,
  stroke,
  oval,
  text,
  glow,
  ink,
  gold,
  mint,
  clamp,
  mix,
  smooth,
  burst,
  fragments,
} from './actors.js';
import { sfx, impact } from './audio.js';

// Every exchange ends in an opening. Later opponents chain different strikes
// before the player can counter, and telegraph a thrust with the cane tip.
const bouts = [
  ['D', 'J', 'D', 'J'],
  ['J', 'D', 'JD', 'DJ'],
  ['B', 'D', 'BJ', 'JB', 'D'],
  ['DJ', 'B', 'JB', 'JD', 'BD'],
  ['BD', 'JD', 'BJ', 'DJB', 'DJ'],
  ['JB', 'BD', 'DB', 'JDJ', 'DBJ'],
  ['DJ', 'JD', 'DBJ', 'BJB', 'BD', 'JBD'],
  ['BD', 'JD', 'JDB', 'DJ', 'BDJ', 'DBJ'],
  ['BJ', 'DB', 'JD', 'DJB', 'JDB', 'BDJ', 'DJBD'],
];
export const exchanges = (level, seed) =>
  bouts[level].map((combo, i) =>
    (seed >> i) & 1 ? combo.replace(/[DJ]/g, (x) => (x === 'D' ? 'J' : 'D')) : combo,
  );
const labels = { J: '↑ Jump', D: '↓ Duck', B: '← Back', C: 'Strike!' };
export function floor(g, t, level, reduced) {
  const color = level % 2 ? '#752a39' : '#292a42';
  box(g, '#07132645', -1000, -1000, 3000, 2000);
  // Gilded proscenium. Leave the centre open for the attack and response.
  for (const side of [-1, 1]) {
    const x = 400 + side * 478;
    box(g, '#181624', x - 32, -800, 64, 1200);
    box(g, color, x - 27, -760, 54, 1160);
    for (const n of [-17, -8, 6, 15]) stroke(g, '#de965f55', 3, x + n, -750, x + n, 370);
    for (const y of [28, 57, 299, 333])
      box(g, enamel(g, y, 19, [gold, '#904e39', '#42212d']), x - 33, y, 66, 19, 4);
    stroke(g, ink, 9, x, 63, x - side * 68, 97);
    stroke(g, gold, 2, x, 60, x - side * 68, 94);
  }
  for (const x of [-10, 810]) {
    stroke(g, ink, 7, x, -800, x, 120);
    path(g, ink, x - 40, 133, x, 97, x + 40, 133, x + 25, 138, x + 15, 203, x - 15, 203, x - 25, 138);
    box(g, '#f3bb75', x - 13, 140, 26, 48, 6);
    glow(g, x, 166, 88);
  }
  // The stage wings drift independently of the fight plane.
  const clock = reduced ? 0 : t;
  for (const side of [-1, 1]) {
    g.save();
    g.translate(400 + side * 405, 0);
    g.scale(-side, 1);
    const velvet = level % 2 ? '#912c41' : '#1a3854';
    cut(
      g,
      enamel(g, 0, 157, [velvet, '#23152c']),
      'M-52 -102H323Q285 38 109 57Q78 120 9 175L-66 103Z',
      ink,
      3,
    );
    for (let i = 0; i < 5; i++) {
      g.save();
      g.translate(i * 27, -i * 13);
      cut(g, '#fff4a010', 'M0 -30Q8 66 -26 163Q49 55 33 -43');
      cut(g, '#120c2255', 'M33 -49Q29 40 1 122Q59 22 51 -31');
      g.restore();
    }
    cut(g, null, 'M-12 178Q78 117 105 54Q285 36 316 -70', gold, 3);
    cut(g, null, 'M-12 171Q70 115 97 49Q283 26 308 -70', '#dd824a', 1.8);
    for (const a of [0, 1, 2]) {
      const x = 104 + a * 47;
      stroke(g, gold, 1.7, x, 46 - a * 9, x, 69 - a * 9);
      bolt(g, x, 70 - a * 9, 5);
    }
    g.translate(62 + Math.sin(clock * 1.3) * 6, 139);
    g.scale(0.74, 0.74);
    lamp(g, 0, 0, 242, clock, 150);
    g.restore();
  }
  if (level === 3) {
    // Strobing tunnel lamps become stationary markers with reduced motion.
    const p = reduced ? 0 : (t * 610) % 375;
    for (let i = -3; i <= 6; i++) {
      const x = i * 375 - p;
      box(g, '#0c192a', x, 81, 24, 276);
      box(g, '#ffdd96', x - 50, 108, 130, 7, 4);
      glow(g, x + 12, 112, 59);
    }
  }
  if (level === 5 || level === 8) {
    for (let i = 0; i < 55; i++) {
      const x = ((i * 79 + 2000 - (reduced ? 0 : (t * 140) % 1500)) % 1500) - 360;
      const y = ((i * 71 + (reduced ? 0 : t * 490)) % 780) - 380;
      stroke(g, '#d8ecff66', 1.6, x, y, x - 5, y + 21);
    }
  }
  box(g, enamel(g, 414, 260, ['#402837', '#211729', '#101724']), -2200, 359, 4900, 1700);
  box(g, ink, -2200, 321, 4900, 39);
  for (let j = -16; j <= 24; j++) {
    const x = j * 60;
    box(g, color, x, 329, 57, 26, 3);
    bolt(g, x + 28, 341, 4);
  }
  stroke(g, gold, 2, -2200, 324, 2300, 324);
  stroke(g, '#e19954', 3, -2200, 356, 2300, 356);
  for (let i = -20; i <= 25; i++) {
    const x = i * 80;
    path(
      g,
      i % 2 ? color : '#483442',
      x,
      360,
      x + 80,
      360,
      400 + (x - 320) * 1.18,
      409,
      400 + (x - 400) * 1.18,
      409,
    );
    box(g, color, x, 419, 78, 68, 4);
    stroke(g, '#ecb67155', 1.2, x + 3, 454, x + 39, 422, x + 75, 454);
    stroke(g, '#ecb67155', 1.2, x + 3, 430, x + 39, 462, x + 75, 430);
    path(g, '#d69556', x + 32, 441, x + 39, 432, x + 46, 441, x + 39, 450);
  }
  box(g, enamel(g, 408, 10, [gold, '#834224', '#f8bf80']), -2200, 408, 4900, 10);
  box(g, enamel(g, 465, 17, ['#2b1828', '#a7673b', '#211424']), -2200, 465, 4900, 17);
  for (let i = -4; i <= 6; i++) {
    const x = i * 157;
    box(g, ink, x, 485, 146, 280, 8);
    box(g, '#211c2a', x + 5, 490, 136, 270, 7);
    stroke(g, '#94644966', 2, x + 12, 649, x + 12, 503, x + 137, 503, x + 137, 649);
  }
}

export function duel({
  field,
  level,
  intel,
  frame,
  canvas,
  point,
  g,
  button,
  on,
  turn,
  tally,
  say,
  perfect,
  miss,
  done,
  reduced,
}) {
  const rounds = exchanges(level, intel.seed);
  let round = 0,
    beat = 0,
    state = 'ready',
    age = 0,
    t = 0,
    choice = '',
    attack = '',
    ease = 0,
    chain = 0,
    correct = false;
  let hero = 195,
    enemy = 611;
  const debris = [],
    buttons = {};
  const response = () =>
    Math.max(0.77, 1.4 - level * 0.065) +
    ease +
    (intel.story.trust === 2 ? 0.23 : 0) +
    (intel.relaxed ? 0.67 : 0);
  const wait = () => (attack === 'C' ? response() * 0.94 : response());
  function enter(s) {
    state = field.dataset.beat = s;
    age = 0;
    if (s === 'cue') {
      choice = '';
      attack = rounds[round][beat] || 'C';
      say(
        attack === 'C'
          ? 'His guard is down! Strike now.'
          : attack === 'B'
            ? 'Thrust! Step back.'
            : attack === 'D'
              ? 'High swing! Duck under it.'
              : 'Low sweep! Jump over it.',
      );
      sfx('puzzle_tick');
      for (const [k, b] of Object.entries(buttons)) b.classList.toggle('lit', k === attack);
    }
  }
  function input(k) {
    if (state === 'ready') {
      enter('cue');
      return;
    }
    if (state !== 'cue' || choice) return;
    choice = k;
    correct = choice === attack;
    for (const b of Object.values(buttons)) b.classList.remove('lit');
    enter('rush');
    impact('rush');
  }
  function clash() {
    enter('contact');
    if (correct) {
      chain++;
      if (attack === 'C') {
        perfect(chain >= 6 ? 'Untouched!' : 'Counter!');
        turnWhenReady();
        burst(debris, 488, 224, [gold, '#fff1ab', mint], reduced ? 2 : 25);
      } else {
        sfx('stamp');
        burst(debris, 314, 260, ['#ffcf83', mint], reduced ? 1 : 9, 0.36);
      }
    } else {
      miss();
      chain = 0;
      ease = Math.min(0.8, ease + 0.12);
      say('Watch the sign. ' + labels[attack] + ' on the next pass.');
      burst(debris, 242, 246, [gold, '#d65448'], reduced ? 1 : 12, 0.6);
    }
  }
  function turnWhenReady() {
    if (round + 1 === Math.ceil(rounds.length / 2)) turn();
  }
  function reset() {
    if (correct) {
      if (attack === 'C') {
        round++;
        beat = 0;
      } else beat++;
    }
    if (round === rounds.length) {
      enter('won');
      say('Disarmed!');
      impact('clatter');
      return;
    }
    enter('cue');
  }
  for (const k of ['B', 'J', 'D', 'C']) {
    if (k === 'B' && level < 2) continue;
    buttons[k] = button(k === 'C' ? 'Strike' : labels[k], () => input(k), k === 'C');
  }
  on(canvas, 'pointerdown', (e) => {
    if (state === 'ready' || attack === 'C') return input('C');
    const [x, y] = point(e);
    input(x < 185 && level >= 2 ? 'B' : y > 230 ? 'D' : 'J');
  });
  enter('ready');
  say('Tap to face the Warden. Match his move, then strike.');
  return {
    hint: () => 'Match the lit button. ↑ evades a sweep, ↓ ducks a swing, ← avoids a thrust. Enter counters.',
    key(k, d) {
      if (d !== undefined) input(['B', 'J', 'C', 'D'][d]);
      else if (k === 'enter' || k === ' ') input('C');
      else return false;
    },
    tick(dt) {
      age += dt;
      t += dt;
      frame(800, 464);
      floor(g, t, level, reduced);
      if (state === 'cue' && age >= wait() && !intel.relaxed) {
        correct = false;
        choice = '';
        enter('rush');
        impact('rush');
      }
      if (state === 'rush' && age > 0.31) clash();
      if (state === 'contact' && age > (correct ? 0.31 : 0.64)) reset();
      if (state === 'won' && age > 1.1) return done();
      const counter = attack === 'C',
        land = state === 'contact',
        finished = state === 'won';
      const f = state === 'rush' ? smooth(age / 0.31) : land ? 1 - smooth(age / (correct ? 0.31 : 0.64)) : 0;
      const recoil = land ? Math.sin(Math.PI * clamp(age / (correct ? 0.31 : 0.64))) : 0;
      const leap = choice === 'J' ? f : 0,
        duck = choice === 'D' ? f : 0,
        back = choice === 'B' ? f : 0;
      const step = state === 'cue' ? clamp(age / wait()) : 0;
      const clock = reduced ? 0 : t;
      const hop = Math.sin(clock * 4) * 2;
      hero = 198 + f * (counter ? 202 : 35) - back * 95 - (!correct ? recoil * 52 : 0);
      enemy =
        594 - f * (counter ? 57 : 210) + (counter && correct ? recoil * 54 : 0) + (finished ? age * 170 : 0);
      const base = 394;
      oval(g, '#0e1326bc', hero, base, 64, 10);
      oval(g, '#0e1326bc', enemy, base, 62, 10);
      if (!reduced && f > 0.01) {
        // Short brush strokes show the origin of a lunge.
        for (let j = 0; j < 14; j++) {
          const u = counter ? hero : enemy;
          const h = 209 + j * 13 + 6 * Math.sin(j * 7);
          const len = (counter ? -1 : 1) * f * (70 + 80 * Math.cos(j * 13));
          path(g, j % 3 ? '#ffcf843c' : '#fff0b5ac', u, h, u + len, h + 4, u, h + 6);
        }
      }
      if (counter && state === 'cue') {
        glow(g, hero + 54, 264, 70);
        star(g, hero + 54, 264, 16 + 6 * Math.sin(clock * 6), mint);
      }
      actor(g, hero, base + hop - 120 * leap, {
        size: 1.41,
        phase: clock * 3 + f * 3.5,
        leap,
        duck,
        reach: counter ? f : 0,
        run: counter ? f * 0.8 : 0,
        stumble: land && !correct ? recoil : back * 0.5,
      });
      actor(g, enemy, base - hop, {
        size: 1.48,
        warden: true,
        dir: -1,
        phase: clock * 3.2 + f * 3.6,
        run: counter ? 0 : f,
        reach: counter ? 0 : f,
        stumble: finished ? 1 : counter ? recoil : 0,
      });
      // Follow the attacking hand. Draw a fading arc in the plane of the cane.
      const handX = enemy - 39 - f * 45,
        handY = 292 - 49 * f;
      const angle = finished
        ? t * 11
        : counter
          ? 1.17
          : mix(mix(0.65, -0.25, step), { D: 0.29, J: -1.03, B: -0.27 }[attack] ?? 0, f);
      const ox = finished ? 470 + age * 140 : handX,
        oy = finished ? 260 - 520 * age + 780 * age * age : handY;
      g.save();
      g.translate(ox, oy);
      g.rotate(angle);
      if (state === 'rush' && !counter && !reduced) {
        g.save();
        if (attack === 'J') g.scale(1, -1);
        cut(g, '#f49b2866', 'M-12 0L-147 6Q-153 -57 -83 -117Q-98 -37 -12 0');
        cut(g, '#fff3ad', 'M-144 0Q-144 -78 -69 -129Q-135 -65 -133 0');
        ring(g, 0, 0, 151, 1.8, gold, 3.24, 0.84);
        g.restore();
      }
      stroke(g, ink, 12, 18, 0, -135, 0);
      stroke(g, '#cedee5', 6, 18, 0, -135, 0);
      oval(g, gold, -135, 0, 9);
      for (let j = 0; j < 4; j++) stroke(g, gold, 3, -24 - j * 5, -4, -24 - j * 5, 4);
      oval(g, '#8e2e40', -135, 0, 5);
      if (!counter) {
        glow(g, -135, 0, 22 + 24 * step);
        star(g, -135, 0, 5 + step * 12);
      }
      g.restore();
      if (counter && f > 0) {
        stroke(g, ink, 11, hero + 38, 260, hero + 88 + f * 62, 244);
        stroke(g, mint, 5, hero + 38, 260, hero + 88 + f * 62, 244);
      }
      if (land && !reduced)
        flare(
          g,
          counter ? 488 : 260,
          attack === 'D' ? 207 : attack === 'J' ? 354 : 251,
          age / (correct ? 0.32 : 0.5),
          counter ? 148 : 87,
          correct ? mint : '#ff654b',
        );
      fragments(g, debris, dt, 406);
      if (level === 5) {
        for (let i = 0; i < 7; i++) {
          const water = 412 - (28 * round) / rounds.length + i * 8 + (reduced ? 0 : 4 * Math.sin(t * 5 + i));
          box(g, '#308fa74d', -900, water, 2800, 1000);
          for (let j = -6; j <= 10; j++) {
            const x = j * 165 + (reduced ? 0 : (t * 110 + i * 41) % 165);
            stroke(g, '#84deeb8c', 3, x, water, x + 33, water);
          }
        }
      }
      if (level === 6) {
        for (let j = 0; j < 16; j++) {
          const x = ((j * 273) % 964) - 56,
            y = 406 - ((j * 61 + (reduced ? 0 : t * 120)) % 326);
          glow(g, x, y, 10);
          oval(g, '#ff8552', x, y, 1.8, 4);
        }
      }
      tally(round + '/' + rounds.length);
      for (let i = 0; i < rounds.length; i++) {
        const x = 400 + (i - (rounds.length - 1) / 2) * 34;
        oval(g, ink, x, 440, 13);
        oval(g, i < round ? mint : i === round ? gold : '#776558', x, 440, 9);
      }
      if (state === 'cue' || state === 'ready') {
        const c = counter ? mint : gold;
        box(g, enamel(g, 28, 79, [gold, '#854331', gold]), 289, 26, 222, 83, 27);
        box(g, ink, 292, 29, 216, 77, 26);
        bolt(g, 302, 65);
        bolt(g, 498, 65);
        text(g, state === 'cue' ? labels[attack] : 'En garde', 400, 60, 34, c);
        box(g, '#4d3d45', 309, 88, 182, 6, 3);
        box(g, c, 309, 88, 182 * (intel.relaxed ? 1 : 1 - step), 6, 3);
        if (state === 'cue' && !counter) {
          const targetY = attack === 'J' ? 363 : attack === 'D' ? 203 : 281;
          stroke(g, '#fe68594d', 20, hero - 33, targetY, enemy - 60, targetY);
          g.setLineDash([12, 10]);
          stroke(g, '#ff9b7e', 3, hero - 33, targetY, enemy - 60, targetY);
          g.setLineDash([]);
          for (let j = 0; j < 3; j++) {
            const x = enemy - 97 - j * 29 - (reduced ? 0 : (clock * 86) % 29);
            stroke(g, '#ffdbac', 3, x + 7, targetY - 7, x, targetY, x + 7, targetY + 7);
          }
        }
      }
    },
  };
}
