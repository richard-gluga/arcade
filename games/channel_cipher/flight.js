import {
  actor,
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

function balloon(g, x, y, t, enemy = false) {
  g.save();
  g.translate(x, y);
  const dark = enemy ? '#291d37' : '#893735',
    light = enemy ? '#605371' : '#fff49f';
  g.rotate(Math.sin(t * 2.8) * 0.032);
  for (const d of [-1, 1]) {
    stroke(g, ink, 3, 43 * d, 8, 15 * d, 52);
    stroke(g, gold, 1.4, 43 * d, 8, 15 * d, 52);
  }
  // Brass stabilisers, scalloped silk, swaying gondola.
  path(g, dark, -35, -25, -72, -48, -66, -15, -76, 4, -37, -5);
  stroke(g, gold, 2, -72, -48, -66, -15, -76, 4);
  path(
    g,
    enemy ? '#ec384e' : mint,
    -60,
    -16,
    -91,
    -12 + Math.sin(t * 11) * 3,
    -106,
    -20 + Math.cos(t * 8) * 5,
    -108,
    -14,
    -86,
    -6,
    -60,
    -11,
  );
  oval(g, ink, 0, -15, 61, 42);
  const silk = g.createLinearGradient(0, -54, 15, 26);
  silk.addColorStop(0, light);
  silk.addColorStop(0.46, enemy ? '#34334e' : '#ec9839');
  silk.addColorStop(1, dark);
  oval(g, silk, 0, -15, 58, 39);
  for (const w of [21, 44, 56]) {
    g.beginPath();
    g.ellipse(0, -15, w, 39, 0, 0, Math.PI * 2);
    g.strokeStyle = dark;
    g.lineWidth = 2;
    g.stroke();
  }
  stroke(g, ink, 10, -57, -13, 57, -13);
  stroke(g, gold, 2, -57, -9, 57, -9);
  oval(g, ink, 0, -14, 16);
  oval(g, gold, 0, -14, 13);
  oval(g, dark, 0, -14, 11);
  if (enemy) text(g, '×', 0, -15, 25, '#ff9181');
  else path(g, mint, -10, -20, 1, -16, 10, -22, 4, -12, 0, -6, -2, -12);
  actor(g, 0, 58, { size: 0.31, phase: t * 4, fox: enemy, reach: 0.64 });
  box(g, ink, -21, 45, 42, 17, 5);
  box(g, '#b16939', -18, 49, 36, 10, 3);
  stroke(g, gold, 4, -21, 46, 21, 46);
  for (let i = -1; i <= 1; i++) oval(g, light, 11 * i, 54, 2);
  glow(g, 20, 44, 15);
  oval(g, '#fff8ac', 20, 43, 3);
  g.restore();
}
function packet(g, x, y, t) {
  g.save();
  g.translate(x, y);
  g.rotate(Math.sin(t * 4) * 0.16);
  glow(g, 0, 0, 54);
  g.strokeStyle = mint;
  g.lineWidth = 3;
  g.beginPath();
  g.arc(0, 0, 32 + 2 * Math.sin(t * 5), 0, Math.PI * 2);
  g.stroke();
  box(g, ink, -23, -17, 46, 34, 3);
  box(g, '#fff1bc', -21, -15, 42, 30, 2);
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
    path(g, ink, -7, -19, 0, -36, 7, -19);
  }
  oval(g, ink, 0, 0, 26);
  oval(g, '#da343f', 0, 0, 22);
  stroke(g, '#ffe1ae', 5, -9, -9, 9, 9);
  stroke(g, '#ffe1ae', 5, 9, -9, -9, 9);
  g.restore();
}
function skyline(g, h, t, night, reduced) {
  box(g, night ? '#0b112a63' : '#371a281a', -1600, -1000, 4000, h + 2000);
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
    mid = false;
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
      const playerY = y(pos) + (reduced ? 0 : Math.sin(time * 3) * 4);
      for (let i = 0; i < 3; i++) {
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
            for (const l of r.threats) mine(g, u, y(l), time);
            packet(g, u, y(r.lane), time);
          }
        }
      guard.classList.toggle('lit', blockNow);
      if (boss) {
        g.save();
        g.translate(726 + 80 * won, h * 0.5 + Math.sin(time * 1.4) * h * 0.24 + won * won * h);
        g.scale(-1.22, 1.22);
        balloon(g, 0, 0, time, true);
        g.restore();
        box(g, ink, 550, 16, 228, 13, 6);
        box(g, '#ff5b53', 554, 19, 220 * (1 - (letters + returned) / 12), 7, 4);
      }
      const u = x + smooth(won / 1.14) * 1050;
      g.save();
      g.translate(u, playerY);
      g.rotate(hit * 1.1 + (pos - lane) * 0.14);
      if (shield > 0) {
        oval(g, '#68ffee40', 0, 0, 83);
        g.strokeStyle = mint;
        g.lineWidth = 4;
        g.beginPath();
        g.arc(0, 0, 83, 0, Math.PI * 2);
        g.stroke();
      }
      balloon(g, 0, 0, time);
      g.restore();
      fragments(g, scrap, dt, h + 900);
      field.dataset.beat = won ? 'land' : !started ? 'launch' : route[index].shell ? 'block' : 'mail';
    },
  };
}
