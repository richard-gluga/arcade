import { star, birds, flare } from './spectacle.js';
import { bolt, enamel, cut } from './actors.js';
import {
  actor,
  painter,
  box,
  stroke,
  oval,
  path,
  glow,
  text,
  clamp,
  smooth,
  mix,
  ink,
  mint,
  gold,
  burst,
  fragments,
} from './actors.js';
import { sfx } from './audio.js';

const ground = 352,
  runner = 189;
export function swingPoint(time) {
  const angle = -0.65 * Math.cos(Math.PI * clamp(time / 1.28));
  return { x: 245 * Math.sin(angle), y: 245 * Math.cos(angle) };
}
function building(g, x, y, width, train) {
  g.save();
  g.translate(x, y);
  box(g, '#0b192b', 0, 0, width, 880, 10);
  const trim = train
    ? ['#fbf5de', '#819eab', '#dce9ed', '#8597ab', '#24364e']
    : ['#ad6345', '#824432', '#643429', '#3b2430', '#1b1829'];
  box(g, enamel(g, 4, 196, trim), 3, 4, width - 6, 800, 7);
  for (let j = 0; j < width - 108; j += 106) {
    if (train) {
      box(g, '#46546a', j + 10, 133, 99, 19, 4);
      for (let k = 0; k < 10; k++) box(g, ink, j + 15 + k * 9, 136, 4, 12);
      box(g, ink, j + 15, 177, 92, 54, 9);
      bolt(g, j + 20, 17, 3);
    } else {
      for (let k = 0; k < 5; k++) {
        const a = j + 10 + (k % 2) * 21;
        stroke(g, '#371e2b66', 2, a, 125 + k * 15, a, 139 + k * 15, a + 92, 139 + k * 15);
      }
    }
  }
  box(g, train ? '#294664' : '#432f32', 3, 37, width - 6, 85);
  box(g, train ? '#e1a73a' : '#59323b', 3, 27, width - 6, 7);
  box(g, train ? '#fefbea' : '#e19a61', 3, 2, width - 6, 5);
  for (let j = 0; j < width - 78; j += 94) {
    const left = 14 + j;
    if (x + left < -700 || x + left > 1400) continue;
    box(g, ink, left, 46, 62, 67, 8);
    box(g, train ? '#7bacbe' : '#f9c07c', left + 4, 51, 54, 56, 4);
    if (train) {
      box(g, enamel(g, 51, 56, ['#496178', '#84acbe', '#e1ba79']), left + 4, 51, 54, 56, 4);
      if (j % 3 !== 0) {
        oval(g, '#20334b', left + 29, 83, 8, 10);
        box(g, '#20334b', left + 14, 91, 31, 16, 6);
      }
      stroke(g, ink, 3, left + 4, 63, left + 58, 63);
      path(g, '#d0f7ff4a', left + 5, 52, left + 33, 52, left + 12, 106, left + 4, 106);
    } else {
      const lit = j % 4 !== 2;
      box(
        g,
        enamel(g, 51, 56, lit ? ['#ff9e44', '#ffdc83', '#a64e37'] : ['#1a2b4b', '#46546c', '#916359']),
        left + 4,
        51,
        54,
        56,
        4,
      );
      if (lit) {
        if (j % 3 === 1) {
          oval(g, '#442534', left + 19, 89, 6, 9);
          box(g, '#442534', left + 10, 97, 17, 10, 4);
        }
        glow(g, left + 29, 74, 51);
      }
      for (const side of [-1, 1]) {
        g.save();
        g.translate(left + 31 + 27 * side, 51);
        g.scale(-side, 1);
        cut(g, '#631935b0', 'M0 0H18Q14 21 3 31L9 55H0Z');
        stroke(g, gold, 2, 0, 33, 5, 32);
        g.restore();
      }
      box(g, '#453341', left + 28, 50, 5, 58);
      box(g, '#453341', left + 3, 70, 55, 5);
      box(g, '#cc7b4f', left - 4, 111, 70, 8);
      for (let i = 0; i < 5; i++) box(g, i % 2 ? '#47546b' : '#364153', left - 12 + i * 19, 9, 18, 18, 3);
    }
  }
  g.restore();
}
function express(g, x, y) {
  g.save();
  g.translate(x, y);
  for (let i = 0; i < 4; i++) {
    const p = i * 352;
    box(g, '#203044', p, 0, 351, 130, 18);
    box(g, '#c7d9e5', p + 3, 3, 345, 117, 16);
    box(g, '#17527b', p + 4, 30, 345, 54);
    box(g, '#e8ac49', p + 5, 90, 341, 10);
    for (let j = 0; j < 6; j++) box(g, j % 3 ? '#182f47' : '#eeb575', p + 11 + 56 * j, 37, 44, 37, 5);
  }
  path(g, '#d3e1ea', 9, 3, -36, 12, -124, 91, -113, 116, 7, 119);
  path(g, '#182b42', 2, 24, -43, 25, -94, 75, 3, 75);
  oval(g, gold, -96, 92, 12, 6);
  glow(g, -96, 92, 61);
  g.restore();
}
export function rooftops(
  { field, controls, on, say, tally, done, intel, perfect, miss, reduced },
  train,
  checkpoint,
) {
  const obstacles = train
    ? ['duck', 'leap', 'express', 'duck', 'leap', 'express']
    : ['leap', 'climb', 'crumble', 'hook', 'climb', 'crumble'];
  if (train) field.style.setProperty('--scene', 'url(./assets/city.webp)');
  const { canvas, g, frame } = painter(field),
    debris = [];
  let step = checkpoint.roof || 0,
    dist = 490,
    air = 0,
    duck = 0,
    elapsed = 0,
    road = 0,
    mode = 'start',
    age = 0,
    falls = 0,
    grabbed = false,
    tiles = false,
    hook = false,
    pointAt = 0,
    perfected = false;
  const obstacle = () => obstacles[step];
  const low = () => ['duck', 'express'].includes(obstacle());
  const cue = document.createElement('div');
  cue.id = 'cue';
  field.append(cue);
  controls.innerHTML = `<button class="btn-primary" data-move="up">↑ Jump</button>${train ? '<button class="btn-secondary" data-move="down">↓ Duck</button>' : ''}`;
  const up = controls.firstElementChild;
  function set(next) {
    mode = next;
    age = 0;
    const label =
      mode === 'start' ? 'Run' : mode === 'hang' ? 'Climb' : obstacle() === 'hook' ? 'Hook' : 'Jump';
    up.textContent = '↑ ' + label;
    field.dataset.pose = next;
  }
  function restart() {
    dist = falls ? 311 : 490;
    air = duck = pointAt = 0;
    grabbed = tiles = hook = perfected = false;
    debris.length = 0;
    set('run');
    tally(step + 1 + ' / 6');
    say(
      train
        ? 'Jump gaps. Duck under stripes.'
        : obstacle() === 'hook'
          ? 'Fire your hook at the brass ring.'
          : 'Jump gaps. Pull up on high ledges.',
    );
  }
  function pass() {
    if (perfected)
      perfect(
        obstacle() === 'hook'
          ? 'Street swing'
          : low()
            ? 'Close shave'
            : obstacle() === 'crumble'
              ? 'Last tile'
              : 'Perfect vault',
        obstacle() !== 'leap',
      );
    else sfx('spot');
    if (step + 1 === obstacles.length) {
      set('finish');
      say(train ? 'Clear of the tunnel!' : 'Across the skyline!');
      return;
    }
    checkpoint.roof = ++step;
    falls = 0;
    restart();
  }
  function trip() {
    if (mode !== 'run') return;
    set('fall');
    falls++;
    miss();
    say('Slip! Tap to retry.');
  }
  function act(down = false) {
    if (mode === 'start' || mode === 'fall') {
      restart();
      return;
    }
    if (mode === 'hang' && !down) {
      set('pull');
      sfx('walk');
      return;
    }
    if (mode !== 'run') return;
    if (obstacle() === 'hook' && !down) {
      if (dist <= 153) {
        hook = true;
        pointAt = dist;
        sfx('puzzle_tick');
      } else say('Wait for the mint ring.');
    } else if (down) {
      duck = 0.84;
      air = 0;
      pointAt = dist;
    } else if (!air) {
      air = 0.92;
      duck = 0;
      pointAt = dist;
      sfx('walk');
    }
  }
  on(controls, 'click', (e) => act(e.target.dataset.move === 'down'));
  let pointerY;
  on(canvas, 'pointerdown', (e) => {
    pointerY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  on(canvas, 'pointerup', (e) => {
    if (pointerY === undefined) return;
    const dy = e.clientY - pointerY;
    act(train && (dy > 22 || (Math.abs(dy) < 22 && low())));
    pointerY = undefined;
  });
  on(canvas, 'pointercancel', () => {
    pointerY = undefined;
  });
  restart();
  set('start');
  say('Tap or press Enter to run.');
  function update(dt) {
    age += dt;
    elapsed += dt;
    if (mode === 'finish') {
      if (age > 0.69) done();
      return;
    }
    if (mode === 'fall') {
      if (age > 0.58) restart();
      return;
    }
    if (mode === 'pull') {
      if (age > 0.52) pass();
      return;
    }
    if (mode === 'swing') {
      dist = -115 - swingPoint(age).x;
      if (age >= 1.28) pass();
      return;
    }
    if (mode !== 'run') return;
    const assist = intel?.relaxed || intel?.kit & 4 || falls >= 2;
    const type = obstacle();
    if (assist && dist < 72 && dist > 45 && !(low() ? duck : type === 'hook' ? hook : air)) return;
    const delta = dt * Math.max(201, (train ? 297 : 269) - falls * 23);
    dist -= delta;
    road += delta;
    duck = Math.max(0, duck - dt);
    air = Math.max(0, air - dt);
    if (type === 'hook' && hook && dist <= 33) {
      perfected = pointAt > 4 && pointAt <= 116;
      set('swing');
      sfx('stamp');
      return;
    }
    if (type === 'crumble' && dist <= 75 && !tiles) {
      tiles = true;
      if (!reduced) burst(debris, runner + 45, ground, ['#7c4139', '#f59054', '#a75344'], 16, 0.44);
      sfx('clatter');
    }
    if (dist <= 0 && !grabbed) {
      const valid = low() ? duck > 0.12 : type === 'hook' ? hook : air > 0.13;
      if (!valid) {
        if (assist) {
          dist = 0;
          return;
        }
        return trip();
      }
      grabbed = true;
      perfected = pointAt > 0 && pointAt < 100;
      if (type === 'express') sfx('eurostar');
    }
    if (dist < -86) {
      if (type === 'climb') {
        set('hang');
        say('Tap to pull yourself up.');
      } else pass();
    }
  }
  function draw(dt) {
    frame(820, 495);
    const type = obstacle(),
      edge = runner + dist;
    const gap = low() ? 0 : type === 'hook' ? 230 : 86;
    const rise = type === 'climb' ? 99 : 0;
    const zoom = mode === 'pull' ? smooth(age / 0.52) : 0;
    g.save();
    g.translate(0, rise * zoom);
    const clock = reduced ? 0 : road / 270;
    box(g, enamel(g, 0, ground, ['#13144091', '#d2796b17', '#fab77140']), -1400, -800, 3600, ground + 800);
    birds(g, 773 - ((clock * 45) % 1180), 87, clock, 7);
    for (let i = -2; i <= 3; i++) {
      const u = i * 345 - ((clock * 38) % 345);
      stroke(g, ink, 3, u, ground - 130, u, ground - 245);
      stroke(g, ink, 2, u - 16, ground - 227, u + 19, ground - 227);
      g.beginPath();
      g.moveTo(u, ground - 227);
      g.quadraticCurveTo(u + 159, ground - 143, u + 345, ground - 227);
      g.stroke();
      glow(g, u, ground - 245, 17);
      star(g, u, ground - 245, 5);
    }
    if (train && (type === 'express' || mode === 'start')) express(g, runner + dist * 2.35, 221);
    else if (!train) {
      const travel = reduced ? 0 : road * 0.24;
      for (let j = -5; j < 12; j++) {
        const n = j + Math.floor(travel / 137);
        const x = j * 137 - (travel % 137);
        const y = ground - 64 - 24 * Math.sin(n * 2.3);
        box(g, '#172035ec', x, y, 137, 530);
        box(g, '#342934', x + 93, y, 44, 530);
        box(g, '#142338', x + 22, y - 54, 15, 46);
        for (let i = 0; i < 6; i++) {
          const age = (i / 6 + clock * 0.28) % 1;
          oval(
            g,
            'rgba(238,210,196,' + 0.23 * (1 - age) + ')',
            x + 30 - age * 60 + Math.sin(age * 10) * 7,
            y - 60 - age * 69,
            6 + age * 9,
            8 + age * 10,
          );
        }
        box(g, '#423243', x + 18, y - 55, 22, 6);
        path(g, '#1b2338', x - 5, y, x + 40, y - 42, x + 96, y - 42, x + 142, y);
        path(g, '#30334a', x + 40, y - 42, x + 96, y - 42, x + 84, y, x - 5, y);
        stroke(g, '#c28b6eb0', 2, x - 5, y, x + 40, y - 42, x + 96, y - 42);
        box(g, '#433845', x + 2, y, 135, 6);
        box(g, '#10182a', x, y + 7, 137, 4);
        for (let k = 0; k < 4; k++) {
          const left = x + 14 + k * 30;
          box(g, '#0c1729', left - 3, y + 18, 23, 31, 3);
          box(g, (k + n) % 3 ? '#e0a267' : '#726057', left, y + 21, 17, 25);
          stroke(g, '#302532', 2, left, y + 30, left + 17, y + 30);
          stroke(g, '#302532', 2, left + 8, y + 21, left + 8, y + 46);
        }
      }
    }
    building(g, edge - 1550, ground, 1550, train);
    building(g, edge + gap, ground - rise, 1580, train);
    if (type === 'crumble')
      for (let i = 0; i < 8; i++) {
        const fall = clamp((80 - dist - i * 12) / 155);
        g.save();
        g.translate(edge - 49 + i * 18, ground + 10 + 280 * fall ** 2);
        g.rotate(fall * (i % 2 ? 2 : -3));
        box(g, '#6a332c', -9, -10, 18, 37);
        box(g, '#ed874b', -9, -10, 17, 5);
        g.restore();
      }
    if (low()) {
      box(g, ink, edge, -500, 68, 760);
      for (let j = -3; j < 8; j++)
        path(
          g,
          '#f5b044',
          edge + 2,
          j * 33,
          edge + 66,
          j * 33 - 22,
          edge + 66,
          j * 33 - 6,
          edge + 2,
          j * 33 + 16,
        );
      box(g, '#0b11264a', edge + 2, -500, 66, 751);
      for (const x of [edge, edge + 64]) {
        box(g, '#642e29', x, -500, 6, 758);
        for (let j = 0; j < 4; j++) bolt(g, x + 3, j * 73 + 18, 3);
      }
      box(g, '#ac3831', edge - 4, 254, 76, 10, 4);
      for (const off of [10, 58]) {
        glow(g, edge + off, 258, 20);
        oval(g, '#ffe692', edge + off, 258, 4);
      }
    }
    if (type === 'hook') {
      const x = edge + 115;
      stroke(g, '#51372b', 7, x, -510, x, 34);
      oval(g, gold, x, 45, 17);
      oval(g, ink, x, 45, 10);
      if (dist < 145 && mode === 'run') {
        glow(g, x, 45, 55);
        oval(g, mint, x, 45, 7);
      }
      if (hook) stroke(g, mint, 3, x, 45, runner + 8, mode === 'swing' ? 45 + swingPoint(age).y : 226);
    }
    if (mode === 'start' || (mode === 'run' && dist > 180)) {
      const away = mode === 'start' ? 0 : clamp(1 - dist / 490);
      actor(g, 764 + away * 250, ground - rise, {
        fox: true,
        look: away < 0.22,
        size: 0.73,
        run: mode === 'start' ? 0 : 0.75,
        phase: elapsed * 14,
      });
    }
    const jump = air ? 4 * (air / 0.92) * (1 - air / 0.92) : 0;
    const reach = mode === 'hang' || mode === 'pull';
    const st = mode === 'fall' ? Math.sin(clamp(age / 0.57) * Math.PI) : 0;
    const y =
      mode === 'swing'
        ? 45 + swingPoint(age).y + 111
        : ground - (reach ? 32 + 67 * zoom : jump * 137) + (!low() ? st * 126 : 0);
    const x = runner + (mode === 'finish' ? age * 413 : 0) + (reach ? zoom * 48 - 21 : 0);
    if (!gap || x < edge || x > edge + gap)
      oval(g, '#04122599', x, ground - (x > edge ? rise : 0), 33 - 13 * jump, 6);
    if (!reduced && mode === 'run') {
      if (air) flare(g, x - (0.92 - air) * 217, ground - 12, (0.92 - air) * 2.4, 73);
      else
        for (let i = 0; i < 8; i++) {
          const p = (i / 8 + clock * 3) % 1;
          oval(
            g,
            'rgba(252,199,123,' + 0.68 * (1 - p) + ')',
            x - 15 - p * 92,
            ground - p * (7 + 4 * (i % 4)),
            4 + 3 * p,
            1.6 + p,
          );
        }
    }
    actor(g, x, y, {
      phase: elapsed * 14,
      run: mode === 'run' || mode === 'finish' ? 1 : 0,
      leap: jump,
      duck: duck ? 1 : 0,
      stumble: st,
      hang: reach ? 1 - zoom : mode === 'swing' ? 1 : 0,
      size: 0.9,
    });
    fragments(g, debris, dt, 800);
    g.restore();
    const ready = (mode === 'run' && !grabbed && dist <= 114 && dist >= 0) || mode === 'hang';
    const label =
      mode === 'start'
        ? 'Start'
        : mode === 'hang'
          ? '↑ Climb'
          : mode === 'fall'
            ? 'Retry'
            : mode !== 'run'
              ? ''
              : type === 'hook'
                ? '↑ Hook'
                : low()
                  ? '↓ Duck'
                  : '↑ Jump';
    if (cue.textContent !== label) cue.textContent = label;
    cue.classList.toggle('ready', ready);
    cue.hidden = !label;
  }
  return {
    key(k, d) {
      if (d === 1 || d === 3 || k === ' ' || k === 'enter') act(d === 3);
      else return false;
    },
    tick(dt) {
      update(dt);
      if (canvas.isConnected) draw(dt);
    },
    hint: () => 'Act when the sign turns mint. Swipe up to jump or hook and down to duck.',
  };
}
