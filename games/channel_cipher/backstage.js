import { star, ring } from './spectacle.js';
import { bolt, enamel } from './actors.js';
import {
  actor,
  box,
  oval,
  path,
  stroke,
  text,
  glow,
  ink,
  gold,
  mint,
  mix,
  clamp,
  burst,
  fragments,
} from './actors.js';
import { sfx } from './audio.js';

// A/B are the two starting positions. The shutters (= and |) open from the
// opposite side of the room when a partner holds the matching floor switch.
export const wings = [
  ['A..o#B...', '##.#####.', '...##..#=', '.####.##.', '|...#..u.', '###.#.###', 'E...#...E'],
  ['A#..#B..#', '.#.o###.#', '...##.=..', '##.##.###', '.|..#..u.', '.####.#.#', '...E#..*E'],
  ['A...#B...', '###.###=#', 'o...#.#..', '.####.##.', '..|.#u...', '###.#.###', 'E*..#...E'],
  ['A..##B.#E', '##.##..#.', 'o...##.#.', '##.##.=u.', 'E#..#.##.', '.#.##.*#.', '.|..#..#.'],
  ['A...#B#..', '###.#.#.#', '...o#...=', '.#######.', '.|..#u...', '..#.#.#.#', '*.#E#E#.*'],
  ['A.#o#B...', '..#.####.', '.#..#..=.', '...##.#.#', '##|##.#..', '*..E#u##.', '..###..*E'],
  ['A#..#B..#', '.#.o#.#.#', '...##.#.#', '##..###=.', '..#.#u.#.', '.##|#.#..', 'E*..#..*E'],
  ['A..##B#..', '##.##.#.*', 'o..##...#', '.#..##.=#', '###.###..', 'E.|.#u#.#', '*#..#..E.'],
];
export const galleries = [
  ['A...#..*.', '.##.#.##.', '..#...T..', '..T.###..', '#....#..#', '*.##...#.', '.....#..E'],
  ['A...*....', '..#..#T#.', '...T..#..', '.#.##...#', '.#...T#..', '..#.##.#.', '*.#....#E'],
  ['A...#..*.', '###.#T##.', '..#......', '..T##.T#.', '#...#...#', '*.#...#..', '..##*.#.E'],
  ['*..T..#.E', '##..#....', '...##.T#.', '.#......#', '..T.#.#..', '.#..#..#.', 'A..*#T..*'],
  ['A.#...#.*', '..#.T...#', 'T...##...', '.#.#..#T.', '...#*....', '##.##T##.', '*....#..E'],
  ['A.....*.#', '.##T###..', '.*#...T#.', '##.##....', '..T.#.#.*', '.#....#..', '..#T#...E'],
  ['A..*..#.*', '..##T....', 'T....#...', '..#.###T.', '*.#.....#', '.#.T.##..', '...#.*T.E'],
  ['A..T....*', '.#.##.##.', '.#...T.#.', '.*#T.#..*', '##...##T.', '...#...#.', '*T...#..E'],
];
const delta = [-1, -9, 1, 9];
const tile = 64,
  X = (i) => (i % 9) * tile + 32,
  Y = (i) => Math.floor(i / 9) * tile + 32;
const colors = ['#fbc563', '#bc9aff'];
export function step(board, i, d) {
  const j = i + delta[d];
  return j < 0 || j >= board.length || Math.abs((i % 9) - (j % 9)) > 1 || '#T'.includes(board[j]) ? -1 : j;
}
export function moveTeam(board, heroes, open, player, d) {
  const j = step(board, heroes[player], d),
    other = heroes[1 - player];
  if (j < 0 || j === other) return;
  const lock = '=|'.indexOf(board[j]);
  if (lock >= 0) {
    if (!(open & (1 << lock)) && board[other] !== 'ou'[lock]) return;
    open |= 1 << lock;
  }
  const team = heroes.slice();
  team[player] = j;
  return { heroes: team, open };
}
function route(board, heroes, open, player, dest) {
  const seen = new Set([heroes[player]]),
    todo = [[heroes, open, []]];
  for (const [team, bits, path] of todo) {
    if (team[player] === dest) return path;
    for (let d = 0; d < 4; d++) {
      const next = moveTeam(board, team, bits, player, d);
      if (!next || seen.has(next.heroes[player])) continue;
      seen.add(next.heroes[player]);
      todo.push([next.heroes, next.open, [...path, d]]);
    }
  }
  return [];
}
export function sweep(board, time) {
  const lights = [];
  for (let i = 0; i < board.length; i++)
    if (board[i] === 'T') {
      const d = (Math.floor(time / 1.7) + i) % 4;
      let j = i;
      const cells = [];
      for (let count = 0; count < 5; count++) {
        j = step(board, j, d);
        if (j < 0) break;
        cells.push(j);
      }
      lights.push({ i, d, cells });
    }
  return lights;
}
function paving(g, x, y, i, wall, level) {
  const hue = ['#233547', '#372946', '#153845'][level % 3];
  if (wall) {
    box(g, ink, x - 32, y - 31, 64, 66, 4);
    if (level % 3 === 1) {
      box(g, enamel(g, y - 35, 60, ['#5e585d', '#242038', '#453648']), x - 31, y - 36, 62, 60, 5);
      box(g, '#9b7161', x - 30, y - 34, 60, 4);
      box(g, '#171727', x - 25, y - 26, 50, 39, 4);
      for (let j = 0; j < 5; j++) box(g, '#59404a', x - 23, y - 24 + j * 7, 46, 4, 2);
      for (const j of [-1, 1]) bolt(g, x + 24 * j, y + 17, 3);
      return;
    }
    box(g, '#77483d', x - 31, y - 38, 62, 57, 3);
    box(g, '#a96848', x - 31, y - 39, 62, 49, 3);
    box(g, '#492f35', x - 27, y - 35, 54, 41, 2);
    for (let k = 0; k < 5; k++)
      box(g, ['#956042', '#5f3a34', '#bb8056'][(i + k) % 3], x - 24 + 10 * k, y - 33, 9, 37, 1);
    stroke(g, '#382436', 8, x - 25, y - 27, x + 25, y + 1);
    stroke(g, '#a5623e', 6, x - 25, y - 29, x + 25, y + 1);
    stroke(g, '#d79962', 2, x - 25, y - 30, x + 25, y);
    for (const j of [-1, 1]) oval(g, '#ebc178', x + 23 * j, y - 14, 2.5);
  } else {
    box(g, hue, x - 31, y - 31, 62, 62, 3);
    if (level % 3 === 0) {
      for (let j = -1; j < 2; j++) {
        box(g, '#040f1d38', x - 31, y + j * 20 - 9, 62, 2);
        stroke(g, '#cbd6b61a', 1, x - 24, y + j * 20 - 5, x + 5, y + j * 20 - 4, x + 21, y + j * 20 - 6);
      }
    } else {
      stroke(g, '#caced015', 1, x - 26, y, x, y - 26, x + 26, y, x, y + 26, x - 26, y);
    }
    box(g, i % 2 ? '#fff1cd09' : '#03081822', x - 29, y - 29, 58, 58, 3);
    for (const sign of [-1, 1])
      stroke(
        g,
        '#eed5af47',
        1,
        x - 23 * sign,
        y - 28 * sign,
        x - 28 * sign,
        y - 28 * sign,
        x - 28 * sign,
        y - 22 * sign,
      );
  }
}

export function backstage({
  type,
  level,
  intel,
  field,
  frame,
  canvas,
  point,
  g,
  button,
  on,
  turn,
  say,
  tally,
  done,
  perfect,
  miss,
  reduced,
}) {
  const pair = type === 'pair',
    board = (pair ? wings : galleries)[level].join('');
  let heroes = [board.indexOf('A')],
    open = 0,
    player = 0,
    clock = 0,
    wait = 0,
    moves = [],
    talked = false,
    won = 0;
  if (pair) heroes.push(board.indexOf('B'));
  let lastSafe = heroes[0],
    alarm = 0,
    cloak = 0,
    reload = 0,
    shake = 0;
  const pose = heroes.map((i) => ({ x: X(i), y: Y(i), dir: 1 }));
  const remains = new Set([...board].flatMap((s, i) => (s === '*' ? [i] : []))),
    sparks = [];
  const total = remains.size;
  function line() {
    if (pair) {
      if (open === 0) return 'Stand on ◆. Switch partners to cross its gate.';
      if (open !== 3) return 'Hold the other switch. Cross the matching gate.';
    }
    return remains.size
      ? 'Take the gold files' + (pair ? ' before you leave.' : '. Cloak to cross red beams.')
      : pair
        ? 'Get both partners to the exits.'
        : 'Reach the mint exit.';
  }
  function update() {
    tally(
      pair
        ? (player ? (intel.story.trust === 1 && level >= 5 ? 'Fox' : 'Nell') : 'You') +
            ' · ' +
            ((open & 1) + (open >> 1)) +
            '/2'
        : total - remains.size + '/' + total,
    );
    say(line());
  }
  function change() {
    if (won) return;
    if (pair) {
      player = 1 - player;
      moves = [];
      update();
      sfx('click');
    } else if (reload <= 0) {
      cloak = 2.7;
      reload = intel.story.trust === 1 ? 3.6 : 5;
      alarm = 0;
      sfx('stamp');
    }
  }
  const action = button(pair ? 'Switch' : 'Cloak', change, true);
  function go(d) {
    const move = moveTeam(board, heroes, open, player, d);
    if (!move) {
      moves = [];
      sfx('click');
      const lock = '=|'.indexOf(board[heroes[player] + delta[d]]);
      if (lock >= 0) say('Your partner must hold ' + ['◆', '●'][lock] + ' first.');
      return;
    }
    heroes = move.heroes;
    const i = heroes[player],
      a = pose[player];
    if (X(i) !== a.x) a.dir = Math.sign(X(i) - a.x);
    if (move.open !== open || remains.delete(i)) {
      if (!talked) {
        turn();
        talked = true;
      }
      open = move.open;
      burst(sparks, X(i), Y(i), [gold, mint, '#fff6d6'], reduced ? 1 : 10, 0.4);
      perfect(board[i] === '*' ? 'Recovered' : 'Gate latched', false);
    }
    if ('ou'.includes(board[i])) sfx('stamp');
    wait = reduced ? 0.115 : 0.153;
    update();
    if (!remains.size && heroes.every((j) => board[j] === 'E')) {
      won = 0.001;
      perfect(pair ? 'Together' : 'Clear!');
      moves = [];
    }
  }
  function aim(dest) {
    if (won || dest < 0 || dest >= board.length) return;
    if (heroes.includes(dest)) return change();
    moves = route(board, heroes, open, player, dest);
    if (!moves.length && board[dest] !== '#')
      say(pair ? 'Switch partners or open the matching gate.' : 'Find a clear path around the lamp.');
  }
  let origin;
  on(canvas, 'pointerdown', (e) => {
    origin = point(e);
    canvas.setPointerCapture(e.pointerId);
  });
  on(canvas, 'pointercancel', () => (origin = null));
  on(canvas, 'pointerup', (e) => {
    if (!origin) return;
    const [cx, cy] = point(e),
      x = cx - 18,
      y = cy - 21,
      dx = cx - origin[0],
      dy = cy - origin[1];
    origin = null;
    if (Math.hypot(dx, dy) > 26) {
      moves = [Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 2 : 0) : dy > 0 ? 3 : 1];
      return;
    }
    if (x >= 0 && x < 576 && y >= 0 && y < 448) aim(Math.floor(y / tile) * 9 + Math.floor(x / tile));
  });
  update();
  return {
    key(k, d) {
      if (d !== undefined) {
        if (moves.length > 2) moves = [];
        if (moves.length < 3) moves.push(d);
      } else if (k === 'enter' || k === ' ') change();
      else return false;
    },
    hint: () =>
      pair
        ? 'Gold ◆ opens the striped gold gate. Purple ● opens its own. A crossed gate stays open.'
        : 'Tap a floor tile to run. Cloak lasts three seconds. Files stay collected if spotted.',
    tick(dt) {
      clock += dt;
      wait -= dt;
      shake = Math.max(0, shake - dt);
      if (won) {
        won += dt;
        if (won > 0.85) return done();
      } else if (wait <= 0 && moves.length) go(moves.shift());
      const lights = pair ? [] : sweep(board, clock);
      if (!pair && !won) {
        cloak = Math.max(0, cloak - dt);
        reload = Math.max(0, reload - dt);
        const label = cloak ? 'Veiled' : reload ? '◷ ' + Math.ceil(reload) : 'Cloak';
        if (action.textContent !== label) action.textContent = label;
        action.disabled = !!reload;
        if (lights.some((l) => l.cells.includes(heroes[0])) && !cloak && !intel.relaxed) {
          alarm += dt;
          if (alarm > (intel.kit & 2 ? 1.55 : 0.83)) {
            miss();
            moves = [];
            heroes[0] = lastSafe;
            shake = 0.5;
            cloak = 1.4;
            alarm = 0;
            say('Spotted! Your files are safe. Try the cloak.');
          }
        } else {
          alarm = Math.max(0, alarm - dt * 4);
          if (!cloak) lastSafe = heroes[0];
        }
      }
      frame(612, 490);
      g.translate(18, 21);
      box(g, '#09152975', -1500, -1500, 4000, 4000);
      box(g, '#d7a25b', -10, -10, 596, 468, 10);
      box(g, '#071327', -7, -7, 590, 462, 7);
      for (const x of [-5, 581]) for (const y of [-5, 453]) bolt(g, x, y, 4);
      for (let i = 0; i < board.length; i++) {
        const c = board[i],
          x = X(i),
          y = Y(i);
        paving(g, x, y, i, c === '#', level);
        if (c === 'E') {
          box(g, ink, x - 24, y - 24, 48, 48, 15);
          box(g, '#235658', x - 20, y - 20, 40, 40, 12);
          text(g, '➜', x, y, 29, mint);
          stroke(g, mint, 3, x - 17, y + 22, x + 17, y + 22);
        }
        const pad = 'ou'.indexOf(c),
          lock = '=|'.indexOf(c);
        if (pad >= 0) {
          oval(g, ink, x, y, 25);
          oval(g, colors[pad], x, y, 20);
          text(g, pad ? '●' : '◆', x, y, 20, ink);
          const pressed = heroes.includes(i);
          if (pressed) glow(g, x, y, 44);
          for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) / 2 + (reduced ? 0 : clock * 0.79);
            ring(g, x, y, 26, pressed ? 3 : 1.4, pressed ? mint : colors[pad], a, 0.96);
          }
        }
        if (lock >= 0 && !(open & (1 << lock))) {
          const released = heroes.some((j) => board[j] === 'ou'[lock]);
          if (!released) {
            box(g, ink, x - 30, y - 30, 60, 60, 3);
            for (let k = -1; k <= 1; k++)
              stroke(g, colors[lock], 5, x + k * 20 - 8, y - 26, x + k * 20 + 8, y + 26);
          }
          oval(g, ink, x, y, 18);
          text(g, released ? '✓' : lock ? '●' : '◆', x, y, 22, released ? mint : colors[lock]);
        }
        if (remains.has(i)) {
          glow(g, x, y, 33);
          box(g, gold, x - 16, y - 15, 16, 11, 3);
          box(g, '#b26932', x - 17, y - 11, 34, 23, 3);
          box(g, '#fff3df', x - 15, y - 10, 30, 17, 1);
          box(g, enamel(g, y - 7, 21, ['#ffed95', '#ffad30']), x - 18, y - 7, 36, 21, 3);
          star(g, x + 14, y - 9, reduced ? 6 : 7 + 5 * Math.sin(clock * 3 + i));
          text(g, '★', x, y + 3, 16, ink);
        }
      }
      if (pair && level === 4) {
        // Surging Thames water recedes as each lock opens.
        const surface = 124 + ((open & 1) + (open >> 1)) * 142;
        box(g, '#25639655', 0, surface, 576, 448 - surface);
        for (let j = 0; j < 48; j++) {
          const x = (j * 137 + (reduced ? 0 : clock * 36)) % 548;
          const y = surface + ((j * 81) % Math.max(1, 438 - surface));
          stroke(g, '#8cdff28e', 2, x, y, x + 18, y);
        }
      }
      if (!pair && level === 4) {
        const x = X(heroes[0]),
          y = Y(heroes[0]);
        const shade = g.createRadialGradient(x, y, 62, x, y, intel.kit & 1 ? 495 : 216);
        shade.addColorStop(0, '#10142c00');
        shade.addColorStop(1, '#02081587');
        box(g, shade, 0, 0, 576, 448);
      }
      // Preview the next sweep while the current beam is still active.
      if (!pair && clock % 1.7 > 1.15)
        for (const { cells } of sweep(board, clock + 0.56)) {
          for (const cell of cells) {
            const x = X(cell),
              y = Y(cell);
            for (let i = -1; i <= 1; i++)
              stroke(g, '#ffbc7799', 3, x + i * 12 - 4, y + 8, x + i * 12 + 4, y - 8);
          }
        }
      for (const { i, d, cells } of lights) {
        g.save();
        g.translate(X(i), Y(i));
        g.rotate(((d - 2) * Math.PI) / 2);
        const range = 32 + cells.length * 64;
        const beam = g.createLinearGradient(14, 0, range, 0);
        beam.addColorStop(0, '#ffdb6e94');
        beam.addColorStop(0.35, '#fa3b3099');
        beam.addColorStop(1, '#ff354551');
        path(g, beam, 0, -8, range, -30, range, 30, 0, 8);
        if (!reduced)
          for (let k = 0; k < 18; k++) {
            const p = (clock * 0.48 + k * 0.28) % 1;
            oval(g, '#ffe5ab82', p * range, Math.sin(k * 47) * (5 + 19 * p), 1.2);
          }
        stroke(g, '#fa675a', 1.8, 0, -8, range, -30, range, 30, 0, 8);
        oval(g, ink, 0, 0, 22);
        oval(g, '#6f4747', 0, 0, 16);
        box(g, '#b98355', -7, -12, 28, 24, 3);
        for (const x of [-2, 3, 8]) stroke(g, ink, 2, x, -6, x, 6);
        oval(g, '#ff645d', 19, 0, 5, 10);
        glow(g, 20, 0, 22);
        g.restore();
      }
      if (moves.length) {
        let j = heroes[player];
        for (const d of moves) {
          j += delta[d];
          oval(g, mint, X(j), Y(j), 4);
        }
      }
      for (const [k, i] of heroes.entries()) {
        const p = pose[k],
          x = X(i),
          y = Y(i),
          walk = Math.abs(x - p.x) + Math.abs(y - p.y) > 4;
        const f = reduced ? 1 : clamp(dt * 18);
        p.x = mix(p.x, x, f);
        p.y = mix(p.y, y, f);
        oval(g, '#0911219c', p.x, p.y + 21, 23, 8);
        const ally = k === 1 && intel.story.trust === 1 && level >= 5;
        if (pair && k === player) {
          g.strokeStyle = mint;
          g.lineWidth = 3;
          g.beginPath();
          g.roundRect(p.x - 29, p.y - 29, 58, 58, 9);
          g.stroke();
        }
        if (cloak) {
          oval(g, '#51f7e34d', p.x, p.y, 28);
          ring(g, p.x, p.y, 28, 2, mint);
          for (let j = -3; j < 4; j++)
            stroke(g, '#bfffffc7', 1, p.x - 17, p.y + j * 6, p.x + 17, p.y + j * 6);
        }
        g.save();
        if (cloak) g.globalAlpha = 0.67;
        actor(g, p.x, p.y + 25, {
          size: 0.4,
          fox: ally,
          nell: k === 1 && !ally,
          dir: p.dir,
          phase: walk ? clock * 22 : reduced ? 0 : clock * 3,
          run: walk ? 1 : 0,
          stumble: 2 * shake,
        });
        g.restore();
        if (pair && 'ou'.includes(board[i])) text(g, '✓', p.x + 17, p.y + 11, 19, mint);
        if (alarm) {
          box(g, ink, p.x - 26, p.y - 39, 52, 10);
          box(g, '#ff594a', p.x - 24, p.y - 37, 48 * clamp(alarm / (intel.kit & 2 ? 1.55 : 0.83)), 6);
        }
      }
      if (pair && level === 2) {
        for (const left of [-25, 582]) {
          const offset = reduced ? 0 : (clock * 258) % 87;
          for (let j = -1; j <= 5; j++) {
            const y = j * 87 + offset;
            box(g, '#f4bf6cbb', left, y, 18, 39, 4);
            glow(g, left + 9, y + 19, 35);
          }
        }
      }
      fragments(g, sparks, dt, 575);
    },
  };
}
