import {
  actor,
  cut,
  bolt,
  enamel,
  box,
  oval,
  path,
  stroke,
  glow,
  text,
  clamp,
  ink,
  gold,
  mint,
  burst,
  fragments,
  mix,
  smooth,
} from './actors.js';
import { star, ring, orbit, birds, flare } from './spectacle.js';
import { impact, sfx } from './audio.js';

// Each column is read from high sky to rooftops. Ringed packets are safe.
const routes = [
  '102120210120',
  '20120211021010',
  '010221020120012',
  '2101210212001012',
  '10121002210020112',
  '20120210012021012',
];
export function airRoute(level) {
  return [...routes[level]].map((c, i) => {
    const lane = Number(c),
      other = [(lane + 1) % 3, (lane + 2) % 3];
    const threats =
      i < 2 && !level ? [] : i % 4 === 1 || (level >= 3 && i % 3 === 0) ? other : [other[(i + level) % 2]];
    return { lane, threats, shell: level >= 2 && i % 3 === 2 };
  });
}

export function balloon(g, x, y, t, enemy = false) {
  const shadow = enemy ? '#2b1740' : '#98253a',
    paint = enemy ? '#4c4478' : '#ff902f',
    shine = enemy ? '#b7a5db' : '#fff7a8',
    flag = enemy ? '#ff3151' : mint;
  g.save();
  g.translate(x, y);
  g.rotate(0.042 * Math.sin(t * 2.5));
  // Aft fin, wind streamer and propeller.
  cut(g, shadow, 'M-40 -41L-79 -55L-69 -21L-82 5L-43 -4Z', ink, 2);
  cut(g, paint, 'M-54 -38L-74 -50L-65 -25L-75 1L-46 -14Z', gold, 1);
  stroke(g, ink, 5, -49, -21, -85, -21);
  oval(g, '#fff5bb9c', -84, -21, 3, 24 * Math.abs(Math.cos(t * 24)));
  bolt(g, -84, -21, 4);
  g.beginPath();
  g.moveTo(-70, -44);
  g.bezierCurveTo(-86, -60, -93, -42 + 6 * Math.sin(t * 10), -116, -49 + 6 * Math.sin(t * 9));
  g.strokeStyle = flag;
  g.lineWidth = 5;
  g.stroke();
  for (const d of [-1, 1]) {
    for (const a of [19, 49]) {
      stroke(g, ink, 3, a * d, 4, 16 * d, 50);
      stroke(g, gold, 1, a * d, 4, 16 * d, 50);
    }
    stroke(g, ink, 3, 11 * d, 20, 12 * d, 44);
  }
  // Alternating silk panels follow the curvature of the envelope.
  const silk = enamel(g, -64, 88, [shine, paint, shadow, '#39172c']);
  cut(g, silk, 'M-69 -20C-66 -77 62 -83 70 -23C76 35 -61 38 -69 -20Z', ink, 3);
  cut(
    g,
    '#300f334a',
    'M-49 -48Q-74 -8 -39 11Q-58 -16 -28 -57 M-18 -59Q-42 -10 -12 19Q-25 -27 0 -62 M14 -62Q35 -38 22 18Q49 -12 29 -60 M42 -54Q68 -24 43 10Q73 -12 52 -48',
  );
  cut(
    g,
    null,
    'M0 -62C-39 -60 -35 20 1 21C36 20 36 -60 0 -62ZM-22 -59C-61 -47 -55 -2 -23 17 M25 -59C58 -49 59 -3 28 17 M-45 -51Q-79 -21 -42 10 M48 -49Q82 -19 43 10',
    shadow,
    1.2,
  );
  cut(g, '#fff7cc59', 'M-62 -34Q-37 -67 24 -58Q-12 -59 -20 -46L-27 -49L-48 -35L-44 -41Z');
  cut(g, ink, 'M-69 -23Q-5 -15 70 -25L69 -15Q0 1 -66 -14Z', gold, 1.3);
  for (const side of [-1, 1]) {
    g.save();
    g.scale(side, 1);
    cut(g, gold, 'M10 -23L48 -30L39 -22L29 -21L37 -19L30 -14L12 -12Z', shadow, 1);
    cut(g, shine, 'M16 -22L45 -29L36 -25Z');
    bolt(g, 55, -19, 2);
    g.restore();
  }
  oval(g, ink, 0, -17, 18);
  oval(g, gold, 0, -17, 16);
  oval(g, shadow, 0, -17, 14);
  oval(g, ink, 0, -18, 12);
  if (enemy) cut(g, flag, 'M-10 -24L-3 -20L0 -27L4 -20L10 -24L7 -12H-7Z');
  else cut(g, flag, 'M0 -29L3 -20L10 -18L3 -15L0 -6L-3 -15L-10 -18L-3 -20Z');
  star(g, -8, -30, 5 + 3 * Math.sin(t * 4));
  g.translate(0, 27);
  g.rotate(-0.08 * Math.sin(t * 2.5));
  g.translate(0, -27);
  actor(g, 0, 58, { size: 0.33, phase: t * 3, fox: enemy, reach: 0.64 });
  cut(
    g,
    enamel(g, 42, 21, ['#ffde85', '#b66631', '#411826']),
    'M-30 44Q0 47 31 41L25 56Q15 66 -20 62Z',
    ink,
    2.5,
  );
  stroke(g, gold, 2, -28, 46, 23, 45);
  for (let i = -1; i <= 1; i++) {
    oval(g, ink, 12 * i, 53, 4);
    oval(g, flag, 12 * i, 52, 2);
  }
  glow(g, 30, 42, 28);
  star(g, 30, 42, 9);
  g.restore();
}

function packet(g, x, y, t) {
  g.save();
  g.translate(x, y);
  g.rotate(Math.sin(t * 4) * 0.16);
  glow(g, 0, 0, 54);
  orbit(g, 0, 0, 31, t);
  box(g, ink, -23, -17, 46, 34, 3);
  box(g, enamel(g, -16, 32, ['#fffbe3', '#ffc45e']), -21, -15, 42, 30, 2);
  stroke(g, '#b76744', 1, -21, 14, 0, -2, 21, 14);
  stroke(g, '#b36236', 2, -20, -14, 0, 2, 20, -14);
  oval(g, '#ba2a39', 0, 2, 6);
  oval(g, gold, -1, 1, 2);
  g.restore();
}
function mine(g, x, y, t) {
  g.save();
  g.translate(x, y);
  stroke(g, ink, 2, 0, 0, 0, 36, 6, 42);
  g.rotate(Math.sin(t * 3) * 0.1);
  for (let i = 0; i < 8; i++) {
    g.rotate(Math.PI / 4);
    path(g, ink, -7, -19, 0, -37, 7, -19);
    path(g, '#ad7381', 0, -33, 4, -23, 0, -22);
  }
  oval(g, ink, 0, 0, 26);
  ring(g, 0, 0, 24, 1.8, '#bf7272');
  oval(g, enamel(g, -22, 44, ['#ff9044', '#e92138', '#5e1337']), 0, 0, 21);
  ring(g, 0, 0, 18, 2, '#ffbda387', 3.37, 1.8);
  glow(g, -9, -14, 11 + 4 * Math.sin(6 * t));
  stroke(g, '#ffe1ae', 5, -9, -9, 9, 9);
  stroke(g, '#ffe1ae', 5, 9, -9, -9, 9);
  g.restore();
}
function skyline(g, h, t, night, reduced) {
  box(g, night ? '#0b112a63' : '#371a281a', -1600, -1000, 4000, h + 2000);
  const clock = reduced ? 0 : t;
  box(g, enamel(g, 0, h, ['#0a1a407d', '#b5787040', '#f5ad5840', '#403153b4']), -1200, -1000, 3400, h + 2000);
  for (let i = 0; i < 8; i++) {
    g.save();
    g.translate(1300 - ((i * 367 + clock * (16 + (i % 3) * 14)) % 2100), h * (0.14 + ((i * 53) % 69) * 0.01));
    g.scale(0.65 + (i % 4) * 0.36, 0.62 + (i % 3) * 0.21);
    cut(
      g,
      enamel(g, -39, 50, ['#fff6d33d', '#fff7e609']),
      'M-118 8Q-99 -1 -65 1Q-61 -16 -34 -12C-20 -51 18 -39 29 -17Q55 -27 73 -4L135 8Z',
    );
    g.restore();
  }
  birds(g, 1200 - ((clock * 39) % 1840), h * 0.23, clock);
  for (let i = 0; i < 3; i++) {
    const x = -30 + 420 * i,
      tip = x + 260 * Math.sin(0.37 * clock + 2 * i);
    path(
      g,
      enamel(g, 0, h, ['#ffffdc00', '#fff2ba0c', '#fffabd55']),
      x,
      h - 40,
      tip - 110,
      -35,
      tip + 110,
      -35,
    );
  }
  if (!reduced)
    for (let i = 0; i < 32; i++) {
      const x = 1200 - ((i * 283 + t * (100 + (i % 4) * 100)) % 1800),
        y = (i * 71) % h;
      stroke(g, '#ffe7ba4c', 1.3, x, y, x + 25 + (i % 4) * 8, y);
    }
  const travel = reduced ? 0 : t * 77;
  // Index buildings in world space. Recycling one column must not change the others.
  for (let i = -10; i <= 19; i++) {
    const x = i * 124 - ((travel * 0.43) % 124);
    const j = i + Math.floor((travel * 0.43) / 124);
    const y = h - 42 - 19 * Math.sin(j * 1.6);
    box(g, '#161f3299', x, y, 123, 200);
    path(g, '#202a4288', x, y, x + 18, y - 11, x + 96, y - 11, x + 124, y);
    if (j % 3 === 1) {
      box(g, '#1b2539a8', x + 43, y - 37, 28, 38);
      path(g, '#1c263bbb', x + 38, y - 37, x + 57, y - 76, x + 76, y - 37);
    }
  }
  for (let i = -10; i <= 19; i++) {
    const x = i * 124 - (travel % 124),
      k = i + Math.floor(travel / 124),
      y = h - 19 - 12 * Math.cos(k * 2.5);
    box(g, '#151d33', x, y, 124, 1100);
    path(g, '#292c44', x - 3, y, x + 16, y - 20, x + 106, y - 20, x + 126, y);
    stroke(g, '#db9c70aa', 1.5, x + 16, y - 20, x + 106, y - 20);
    stroke(g, ink, 4, x, y, x + 124, y);
    box(g, '#151d33', x + 25, y - 31, 13, 29);
    if (k % 3 === 0) {
      box(g, ink, x + 27, y - 46, 6, 16);
      oval(g, gold, x + 30, y - 46, 2);
      glow(g, x + 30, y - 46, 12);
    }
    box(g, '#0a1425', x + 23, y - 32, 17, 4);
    for (let j = 0; j < 4; j++) {
      const w = x + 14 + j * 26;
      box(g, (j + k) % 3 === 0 ? '#624e50' : '#d89852', w, y + 7, 13, 17);
      stroke(g, ink, 2, w + 6, y + 7, w + 6, y + 24);
    }
  }
}
export function flight({
  field,
  level,
  intel,
  button,
  on,
  turn,
  canvas,
  g,
  frame,
  point,
  arena,
  say,
  tally,
  done,
  perfect,
  miss,
  reduced,
}) {
  const route = airRoute(level),
    boss = level === 5,
    help = intel.relaxed,
    x = 138;
  const hullMax = 3 + (intel.story.plates === 1 ? 1 : 0);
  let returned = 0,
    repairTime = 0,
    lane = 1,
    pos = 1,
    started = false,
    time = 0,
    index = 0,
    travel = 0,
    letters = 0,
    hull = hullMax,
    hit = 0,
    cooldown = 0,
    shield = 0,
    won = 0,
    h = 460,
    repairs = 0,
    mid = false,
    echo = null;
  const wake = [];
  const scrap = [],
    shieldTime = help ? 1.45 : 0.69;
  const goal = boss ? 9 : Math.ceil(route.length * 0.68);
  const y = (l) => h * 0.5 + (l - 1) * h * 0.295;
  const instruction = boss
    ? 'Block three red bolts and catch nine letters.'
    : 'Collect letters. Dodge the red mines or block them.';
  say('↑ ↓ or tap a flight level to launch.');
  function launch() {
    if (started) return;
    started = true;
    say(instruction);
    impact('rush');
  }
  function steer(d) {
    lane = clamp(lane + d, 0, 2);
    launch();
  }
  function block() {
    launch();
    if (cooldown > 0) return;
    shield = shieldTime;
    cooldown = help ? 1.55 : 2.3;
    sfx('stamp');
  }
  button('↑', () => steer(-1));
  button('↓', () => steer(1));
  const guard = button('Block', block, true);
  function touch(e) {
    const [u, v] = point(e);
    if (u < 230 && Math.abs(v - y(pos)) < 58 && started) return block();
    lane = clamp(Math.round((v / h - 0.5) / 0.295) + 1, 0, 2);
    launch();
  }
  on(canvas, 'pointerdown', touch);
  on(canvas, 'pointermove', (e) => {
    if (e.buttons && point(e)[0] > 225) touch(e);
  });
  function cross(r) {
    const l = Math.round(pos);
    const contact = r.shell || r.threats.includes(l);
    const safe = shield > 0 || help;
    if (!reduced && ((safe && contact) || r.lane === l)) echo = { time, y: y(pos), bolt: r.shell };
    if ((!r.shell && r.lane === l) || (r.shell && safe)) {
      if (r.shell && boss) returned = Math.min(3, returned + 1);
      else letters = Math.min(goal, letters + 1);
      perfect(r.shell ? 'Returned fire!' : 'Air mail', r.shell || letters === goal);
      burst(scrap, x + 40, y(pos), [gold, mint, '#fff7ce'], reduced ? 2 : 15, 0.75);
    } else if (contact && !safe) {
      miss();
      hit = 0.48;
      hull--;
      burst(scrap, x, y(pos), ['#ef4954', gold, '#784a34'], reduced ? 1 : 18);
      if (!hull) {
        repairs++;
        hull = hullMax;
        shield = repairTime = 3;
        say('Emergency patch! Free shield for three seconds.');
      }
    } else if (contact) perfect('Deflected');
    else sfx('click');
    guard.classList.remove('lit');
    index++;
    if (!mid && index >= Math.ceil(route.length / 2)) {
      mid = true;
      turn();
    }
    if (letters === goal && (!boss || returned === 3)) {
      won = 0.001;
      impact(boss ? 'clatter' : 'rush');
      if (boss) burst(scrap, 726, h * 0.46, ['#f55339', gold, ink], reduced ? 3 : 40);
      return;
    }
    if (index >= route.length) index = 0;
  }
  const rngLane = (i) => route[i % route.length];
  return {
    key(k, d) {
      if (['1', '2', '3'].includes(k)) {
        lane = Number(k) - 1;
        launch();
      } else if (d === 1 || d === 3) steer(d === 1 ? -1 : 1);
      else if (k === 'enter' || k === ' ') started ? block() : launch();
      else return false;
    },
    hint: () =>
      'Steer to the sealed envelopes. Block a red bolt just before impact. Missed letters circle back.',
    tick(dt) {
      h = clamp((800 * arena.clientHeight) / Math.max(arena.clientWidth, 1), 460, 960);
      frame(800, h);
      time += dt;
      if (repairTime > 0 && (repairTime -= dt) <= 0) say(instruction);
      pos = mix(pos, lane, 1 - Math.exp(-dt * 10));
      hit = Math.max(0, hit - dt);
      shield = Math.max(0, shield - dt);
      cooldown = Math.max(0, cooldown - dt);
      guard.disabled = cooldown > 0;
      const label = cooldown > 0 ? '◷ ' + cooldown.toFixed(1) : 'Block';
      if (guard.textContent !== label) guard.textContent = label;
      const pace = (help ? 2.3 : 1.72 - 0.095 * level) + Math.min(0.45, repairs * 0.18);
      if (started && !won) {
        travel += dt / pace;
        if (travel >= 1) {
          travel--;
          cross(route[index]);
        }
      }
      if (won) {
        won += dt;
        if (won > 1.15) return done();
      }
      tally('✉ ' + letters + '/' + goal + (boss ? ' ⚡' + returned + '/3' : '') + ' · ' + '♥'.repeat(hull));
      skyline(g, h, time, level > 1, reduced);
      const clock = reduced ? 0 : time;
      const playerY = y(pos) + (reduced ? 0 : Math.sin(time * 3) * 4);
      for (let i = 0; i < 3; i++) {
        if (i === lane) {
          box(g, '#89ffec16', 210, y(i) - 18, 1180, 36);
          for (let j = 0; j < 3; j++) {
            const u = 235 + j * 15 - ((clock * 36) % 15);
            stroke(g, '#93ffedbf', 2, u + 6, y(i) - 6, u, y(i), u + 6, y(i) + 6);
          }
        }
        g.setLineDash([7, 18]);
        stroke(g, '#fff3d199', 1.8, 230, y(i), 1300, y(i));
        g.setLineDash([]);
        if (!started) {
          box(g, ink, 23, y(i) - 23, 47, 46, 17);
          text(g, ['↑', '•', '↓'][i], 46, y(i) - 1, 30, mint);
        }
      }
      const spacing = boss ? 425 : 475;
      let blockNow = false;
      if (!won)
        for (let i = 2; i >= 0; i--) {
          const r = rngLane(index + i),
            u = x + spacing * (1 + i - travel);
          if (r.shell) {
            if (u > 650) continue;
            stroke(g, '#ff7b6266', 6, x, playerY, u, playerY);
            glow(g, u, playerY, 43);
            path(g, '#ff4748', u - 34, playerY, u + 18, playerY - 12, u + 18, playerY + 12);
            path(g, '#ffe779', u - 22, playerY, u + 14, playerY - 6, u + 8, playerY, u + 14, playerY + 6);
            if (i === 0) {
              const ready = ((u - x) * pace) / spacing < shieldTime;
              blockNow = ready;
              box(g, ink, u - 47, playerY - 54, 94, 30, 9);
              text(g, ready ? 'BLOCK!' : 'Incoming', u, playerY - 39, 20, ready ? mint : gold);
            }
          } else {
            for (const l of r.threats) mine(g, u, y(l), clock);
            packet(g, u, y(r.lane), clock);
          }
        }
      guard.classList.toggle('lit', blockNow);
      if (boss) {
        g.save();
        g.translate(726 + 80 * won, h * 0.5 + Math.sin(clock * 1.4) * h * 0.24 + won * won * h);
        g.scale(-1.22, 1.22);
        balloon(g, 0, 0, clock, true);
        g.restore();
        box(g, ink, 550, 16, 228, 13, 6);
        box(g, '#ff5b53', 554, 19, 220 * (1 - (letters + returned) / 12), 7, 4);
      }
      const u = x + smooth(won / 1.14) * 1050;
      g.save();
      if (!reduced) {
        wake.push({ x: u, y: playerY, t: time });
        while (wake.length > 46 || time - wake[0].t > 0.54) wake.shift();
        for (let i = 1; i < wake.length; i++) {
          const a = wake[i - 1],
            b = wake[i],
            p = 1 - (time - a.t) / 0.54;
          g.globalAlpha = 0.62 * p;
          for (const side of [-1, 1]) {
            stroke(
              g,
              side < 0 ? mint : gold,
              3 * p,
              a.x - 48 - (time - a.t) * 390,
              a.y + side * 18,
              b.x - 48 - (time - b.t) * 390,
              b.y + side * 18,
            );
          }
        }
        g.globalAlpha = 1;
      }
      g.translate(u, playerY);
      g.rotate(hit * 1.1 + (pos - lane) * 0.14);
      if (shield > 0) {
        oval(g, '#68ffee30', 0, 0, 85);
        ring(g, 0, 0, 85, 1.6, mint);
        ring(g, 0, 0, 85, 6, mint, -Math.PI / 2, 6.283 * clamp(shield / shieldTime));
        for (let j = 0; j < 12; j++) {
          const a = clock * 2 + (j * Math.PI) / 6;
          ring(g, 0, 0, 92, 2, '#fffcd7', a, 0.3);
          star(g, 92 * Math.cos(a), 92 * Math.sin(a), 5);
        }
      }
      balloon(g, 0, 0, clock);
      if (!reduced) flare(g, 0, 0, 1 - hit / 0.48, 129, '#ff7254');
      g.restore();
      g.save();
      if (echo) {
        const age = (time - echo.time) / 0.68;
        flare(g, x + 36, echo.y, age * 1.7, 93, mint);
        if (echo.bolt) {
          const bx = x + 57 + age * 608,
            by = mix(echo.y, h * 0.5 + Math.sin(time * 1.4) * h * 0.24, age);
          path(g, mint, bx - 122, by, bx - 18, by - 7, bx, by, bx - 18, by + 7);
          glow(g, bx, by, 37);
          star(g, bx, by, 20);
          flare(g, 712, by, (age - 0.78) * 4, 103);
        }
        if (age >= 1) echo = null;
      }
      g.restore();
      fragments(g, scrap, dt, h + 900);
      field.dataset.beat = won ? 'land' : !started ? 'launch' : route[index].shell ? 'block' : 'mail';
    },
  };
}
