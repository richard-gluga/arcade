import {
  enamel,
  bolt,
  actor,
  box,
  oval,
  stroke,
  path,
  glow,
  text,
  painter,
  burst,
  fragments,
  clamp,
  smooth,
  mix,
  ink,
  mint,
  gold,
} from './actors.js';
import { sfx } from './audio.js';

// A deterministic nine-second reconstruction. Every prop and actor samples the same clock,
// including the footprints and key arc, so seeking never needs a replay buffer.
export function robbery(t) {
  const entry = smooth(t / 3.8),
    exit = smooth((t - 5.5) / 3.25);
  const pass = clamp((t - 4) / 1.35);
  const guard = -300 + 220 * entry - 202 * exit,
    fox = 320 - 231 * entry + 252 * exit;
  const reach = clamp(Math.min(t - 3.4, 5.97 - t) * 2);
  return {
    guard,
    fox,
    reach,
    pass,
    key: mix(guard + 25 + reach * 24, fox - 25 - reach * 24, pass),
    height: 82 + reach * 17 + 65 * 4 * pass * (1 - pass),
  };
}
export function proofVisible(t, side) {
  return side && t >= 4 && t <= 5.35;
}
export function rewind({ field, on, controls, tally, say, done, perfect, impact, reduced }) {
  const { g, canvas, frame, point } = painter(field);
  const picture = new Image();
  picture.src = './assets/seine.webp';
  const debris = [];
  let time = 8.9,
    speed = -1,
    side = false,
    phase = 'film',
    age = 0,
    slide = 0,
    dragX = 0,
    dragging = false,
    dragBase = 0,
    auto = false;
  const tools = document.createElement('div');
  tools.className = 'reel';
  tools.innerHTML = `<button data-cam>Side view ↑</button>
 <button data-play aria-label="Freeze or play">Ⅱ</button>
 <input id="film" aria-label="Robbery timeline in seconds" type="range" min="0" max="9" step=".01" value="8.9">
 <button data-reverse aria-label="Play backwards">◀◀</button>`;
  field.append(tools);
  const film = tools.querySelector('input'),
    play = tools.querySelector('[data-play]'),
    camera = tools.querySelector('[data-cam]');
  controls.innerHTML = '<button class="btn-primary">Catch the lie</button>';
  const action = controls.firstElementChild;
  say('Rewind the theft. Find a clear view of the key changing hands.');
  function mode(rate) {
    speed = rate;
    play.textContent = rate ? 'Ⅱ' : '▶';
    play.title = rate ? 'Freeze' : 'Play';
  }
  function seek(value) {
    mode(0);
    time = clamp(value, 0, 9);
  }
  function angle() {
    side = !side;
    camera.textContent = side ? 'Front view ↓' : 'Side view ↑';
    sfx('click');
  }
  function change(next) {
    phase = field.dataset.beat = next;
    age = 0;
  }
  function expose() {
    if (phase === 'rope') {
      change('fall');
      impact('thud');
      action.hidden = true;
      say('The guard is looking away!');
    } else if (phase === 'frame') {
      auto = true;
    } else if (phase === 'film') {
      mode(0);
      if (!proofVisible(time, side)) {
        say(
          !side
            ? 'The statue blocks the handoff. Change the angle ↑.'
            : time < 4
              ? 'Too early. Scrub right →.'
              : 'Too late. Scrub left ←.',
        );
        return sfx('trivia_miss');
      }
      change('caught');
      perfect('Alibi broken');
      tools.hidden = action.hidden = true;
      say('The guard gave the Fox the key!');
      tally('Proof ✓');
    }
  }
  on(tools.querySelector('[data-reverse]'), 'click', () => {
    if (time === 0) time = 9;
    mode(-1);
  });
  on(play, 'click', () => {
    if (time >= 9) time = 0;
    mode(speed ? 0 : 1);
  });
  on(camera, 'click', angle);
  on(film, 'input', () => seek(+film.value));
  on(film, 'pointerdown', () => mode(0));
  on(controls, 'click', expose);
  on(canvas, 'pointerdown', (e) => {
    const [x, y] = point(e);
    if (phase === 'film') {
      if (side && Math.abs(x - 400) < 165 && y < 310) expose();
      else mode(speed ? 0 : 1);
    } else if (phase === 'rope' && Math.abs(x - 206) < 100 && y < 203) expose();
    else if (phase === 'frame' && Math.abs(x - (536 + slide)) < 136 && Math.abs(y - 206) < 110) {
      dragging = true;
      dragX = x;
      dragBase = slide;
      canvas.setPointerCapture(e.pointerId);
    }
  });
  on(canvas, 'pointermove', (e) => {
    if (!dragging) return;
    slide = clamp(dragBase + point(e)[0] - dragX, 0, 196);
  });
  on(canvas, 'pointerup', () => {
    dragging = false;
  });
  on(canvas, 'pointercancel', () => {
    dragging = false;
  });
  function project(x, z) {
    const yaw = side ? 0.85 : 0;
    return [
      400 + x * Math.cos(yaw) + z * Math.sin(yaw),
      317 + (-x * Math.sin(yaw) + z * Math.cos(yaw)) * 0.29,
    ];
  }
  function gallery() {
    box(g, '#06183398', -1400, -1200, 3600, 2600);
    for (let i = -2; i <= 3; i++) {
      const x = 105 + 204 * i;
      box(g, '#2d2130', x - 4, 32, 183, 248);
      box(g, '#815839', x, 35, 175, 241);
      box(g, '#132b41', x + 4, 39, 167, 232);
      box(g, enamel(g, 48, 216, ['#4f7794', '#34455e', '#1b2237']), x + 12, 48, 151, 216);
      stroke(g, '#e2bc7466', 1, x + 11, 264, x + 11, 46, x + 164, 46, x + 164, 264);
      for (const a of [7, 168]) for (const b of [42, 266]) bolt(g, x + a, b, 3);
      path(g, '#b4eef621', x + 12, 136, x + 99, 48, x + 150, 48, x + 12, 202);
      for (let j = 0; j < 6; j++) stroke(g, '#121d3080', 3, x + 16 + j * 28, 52, x + 16 + j * 28, 262);
    }
    const floor = g.createLinearGradient(0, 270, 0, 490);
    floor.addColorStop(0, '#162e4c');
    floor.addColorStop(1, '#0a1426');
    box(g, floor, -1400, 270, 3600, 1300);
    for (let i = -8; i <= 8; i++) {
      stroke(g, '#9bc9c736', 2, 400 + i * 63, 270, 400 + i * 228, 640);
      stroke(g, '#9bc9c736', 2, -500, 270 + i * i * 10, 1300, 270 + i * i * 10);
    }
    stroke(g, gold, 3, -400, 270, 1200, 270);
  }
  function replay() {
    const s = robbery(time);
    for (let i = 0; i < time * 4; i++) {
      const age = time - i / 4;
      if (age > 2.25) continue;
      const sample = robbery(i / 4);
      g.save();
      g.globalAlpha = clamp(1 - age / 2.25);
      for (const fox of [false, true]) {
        const [x, y] = project(fox ? sample.fox : sample.guard, i % 2 ? 10 : -10);
        oval(g, fox ? '#ff8a75' : mint, x, y, 7, 3);
      }
      g.restore();
    }
    for (const fox of [true, false]) {
      const [x, y] = project(fox ? s.fox : s.guard, 0);
      const moving = time < 3.55 || time > 5.65;
      const dir = (fox ? -1 : 1) * (time > 5.69 ? -1 : 1);
      oval(g, '#82f4ed42', x, y, 43, 8);
      g.save();
      g.globalAlpha = 0.9;
      g.shadowColor = fox ? '#ff6542' : '#75fcff';
      g.shadowBlur = 10;
      actor(g, x, y, {
        fox,
        guard: !fox,
        dir,
        run: moving ? 0.8 : 0,
        phase: time * 13,
        reach: s.reach,
        look: fox && time > 6 && time < 7,
      });
      g.restore();
    }
    if (s.pass > 0) {
      const a = robbery(4);
      let prev = project(a.key, 0);
      prev[1] -= a.height;
      for (let i = 1; i <= 32 * s.pass; i++) {
        const snap = robbery(4 + (i * 1.35) / 32),
          p = project(snap.key, 0);
        p[1] -= snap.height;
        if (i % 3) stroke(g, '#ffd379bf', 2, ...prev, ...p);
        prev = p;
      }
    }
    const [x, y] = project(s.key, 0);
    g.save();
    g.translate(x, y - s.height);
    g.rotate(s.pass * 6.28 - 0.48);
    glow(g, 0, 0, 35);
    oval(g, gold, -10, 0, 10);
    oval(g, ink, -10, 0, 5);
    stroke(g, gold, 5, 0, 0, 20, 0, 20, 7);
    stroke(g, gold, 4, 12, 0, 12, 6);
    g.restore();
    const [sx, sy] = project(0, 245);
    // A stone bust hides the handoff from the front camera.
    g.save();
    g.translate(sx, sy);
    box(g, '#161e32', -72, -198, 144, 202, 5);
    box(g, '#997d6a', -61, -186, 122, 174);
    box(g, '#605454', -52, -175, 104, 152);
    box(g, '#dac49d', -82, -195, 164, 18, 3);
    box(g, '#b59978', -80, -19, 160, 16, 4);
    path(g, '#bba98e', -59, -196, -47, -234, -16, -248, -14, -266, 20, -261, 19, -245, 46, -236, 60, -196);
    oval(g, '#d9c2a3', 0, -276, 30, 39);
    path(g, '#918578', -28, -270, -38, -296, -17, -321, 14, -318, 33, -298, 25, -281, -8, -294, -21, -273);
    path(g, '#948675', -25, -267, 0, -248, 16, -240, -9, -245, -23, -254);
    path(g, '#f5d9ac', -5, -289, 17, -289, 25, -269, 17, -264, 12, -252, -4, -259);
    path(g, '#917258', 3, -279, 12, -265, 3, -264);
    stroke(g, '#534748', 3, -14, -279, -5, -277, 0, -279);
    stroke(g, '#534748', 2, 9, -281, 17, -281);
    stroke(g, '#856556', 2, 0, -258, 10, -257, 13, -258);
    for (let j = -2; j <= 2; j++) {
      oval(g, '#9c8a79', j * 11, -303 + j * j * 2, 11, 12);
      oval(g, '#c6af8e', j * 11, -307 + j * j * 2, 8, 9);
    }
    path(g, '#8b746b', -49, -229, -8, -202, 31, -238, -12, -215, -39, -237);
    stroke(g, '#f7dbab', 4, -52, -203, -45, -221, -18, -202);
    box(g, '#302332', -32, -134, 64, 59, 4);
    for (const sign of [-1, 1]) bolt(g, sign * 24, -126, 3);
    text(g, 'III', 0, -102, 31);
    g.restore();
    box(g, '#071427e8', 157, 12, 486, 48, 7);
    text(g, 'Guard   “I never gave the Fox a key.”', 400, 36, 23, '#ffedc2');
    if (phase === 'film') {
      const rate = speed < 0 ? '◀◀' : speed > 0 ? '▶' : 'Ⅱ';
      tally(rate + '  ' + time.toFixed(1) + ' s');
      film.value = time;
    }
  }
  function passage(dt) {
    const falling = phase === 'fall',
      up = phase === 'rope';
    const drop = up ? 0 : falling ? clamp(age / 0.68) ** 2 : 1;
    const x = 206;
    box(g, '#101320', 426, 114, 202, 205, 5);
    for (let j = 0; j < 6; j++) box(g, '#585766', 433 + j * 11, 307 - j * 10, 188 - j * 22, 8);
    text(g, '✦', 521, 185, 56, mint);
    const left = 411 + slide;
    box(g, '#4b2b22', left, 107, 249, 193);
    box(g, '#eab663', left + 4, 111, 241, 185);
    box(g, ink, left + 13, 120, 223, 167);
    if (picture.naturalWidth) g.drawImage(picture, left + 18, 125, 213, 157);
    if (phase === 'frame') {
      oval(g, ink, left + 120, 207, 37);
      text(g, '→', left + 120, 207, 60, mint);
    }
    const focus = up ? 0 : falling ? smooth(age / 1.16) : 1;
    actor(g, 345 - focus * 248, 350, {
      guard: true,
      dir: up ? 1 : -1,
      run: falling ? 0.7 : 0,
      phase: age * 13,
      stumble: falling ? 0.5 : 0,
    });
    const approach = phase === 'exit' ? smooth(age / 0.85) : 0;
    actor(g, 713 - approach * 194, 378 - approach * 102, {
      dir: -1,
      run: approach ? 1 : 0,
      phase: age * 13,
      size: 1 - approach * 0.81,
      reach: phase === 'frame' ? 0.7 : 0,
    });
    if (up) {
      stroke(g, gold, 5, x, -50, x, 131);
      oval(g, ink, x, 68, 30);
      text(g, '✂', x, 68, 35, mint);
    }
    g.save();
    g.translate(x, 126 + drop * 213);
    g.rotate(drop * 0.71);
    stroke(g, '#794930', 10, -69, 0, 0, 23, 69, 0);
    for (let i = -2; i <= 2; i++) {
      const dx = i * 31;
      stroke(g, gold, 6, dx, 12, dx, -16);
      oval(g, '#ffe299', dx, -21, 7, 12);
      glow(g, dx, -22, 33);
    }
    g.restore();
    if (falling && age >= 0.68 && age - dt < 0.68) {
      impact('glass');
      if (!reduced) burst(debris, x, 341, [gold, '#d5f2ff', '#f7a951'], 33);
    }
    fragments(g, debris, dt, 391);
  }
  change('film');
  return {
    key(k, d) {
      if (phase === 'film') {
        if (d === 0 || d === 2) seek(time + (d === 0 ? -0.25 : 0.25));
        else if (d !== undefined) angle();
        else if (k === ' ') mode(speed ? 0 : time >= 9 ? -1 : 1);
        else if (k === 'r') mode(-1);
        else if (k === 'enter') expose();
        else return false;
      } else if (k === 'enter' || k === ' ' || d === 2) expose();
      else return false;
    },
    tick(dt) {
      age += dt;
      frame(800, 460);
      gallery();
      if (phase === 'film') {
        time = clamp(time + dt * speed, 0, 9);
        if (time === 0 || time === 9) mode(0);
      }
      if (phase === 'caught' && age > 0.83) {
        change('rope');
        action.hidden = false;
        action.textContent = 'Cut rope';
        say('Distract the guard. Cut the chandelier loose.');
      }
      if (phase === 'fall' && age > 1.12) {
        change('frame');
        action.hidden = false;
        action.textContent = 'Slide →';
        say('Drag the painting right.');
        tally('Escape');
      }
      if (phase === 'frame') {
        if (auto) slide += dt * 430;
        if (slide >= 165) {
          change('exit');
          slide = 196;
          perfect('Secret passage', false);
          action.hidden = true;
          say('Through the wall!');
        }
      }
      if (phase === 'exit' && age > 0.89) return done();
      if (phase === 'film' || phase === 'caught') replay();
      else passage(dt);
    },
    hint: () =>
      phase === 'film'
        ? 'Side view ↑ · Freeze at 4.6 seconds. Enter marks the handoff.'
        : 'Cut the rope and slide the painting to the right.',
  };
}
