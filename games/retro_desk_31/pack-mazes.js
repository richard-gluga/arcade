import { range, steer, directions, near, blue, green, red, ink, sky, gold, ivory } from './board.js';
import { shuffle } from './rules.js';

export function slide(pieces, i, d) {
  const next = pieces.map((p) => p.slice());
  const p = next[i];
  p[0] += directions[d][0];
  p[1] += directions[d][1];
  const [x, y, w, h] = p;
  if (x < 0 || y < 0 || x + w > 4 || y + h > 5) return;
  if (pieces.some(([a, b, c, e], j) => i !== j && a < x + w && x < a + c && b < y + h && y < b + e)) return;
  return next;
}
function freight(g) {
  let pieces = [
    [1, 0, 2, 2],
    [0, 0, 1, 2],
    [3, 0, 1, 2],
    [0, 2, 1, 2],
    [3, 2, 1, 2],
    [1, 2, 2, 1],
    [1, 3, 1, 1],
    [2, 3, 1, 1],
    [0, 4, 1, 1],
    [3, 4, 1, 1],
  ];
  let pick = 0,
    history = [];
  function move(d) {
    const next = slide(pieces, pick, d);
    if (!next) return;
    history.push(pieces);
    pieces = next;
    if (pieces[0][0] === 1 && pieces[0][1] === 3)
      g.finish(true, 'Delivered in ' + history.length + ' moves!');
  }
  return {
    help: 'Slide the large red crate down to the striped loading bay, centered on the bottom row. Select any crate and use the arrows or tap the empty space beside it. Crates cannot turn or overlap.',
    buttons: {
      ...steer(move),
      Undo() {
        if (history.length) pieces = history.pop();
      },
    },
    tap(x, y) {
      const u = Math.floor((x - 56) / 92),
        v = Math.floor((y - 6) / 92);
      const j = pieces.findIndex(([a, b, w, h]) => a <= u && u < a + w && b <= v && v < b + h);
      if (j >= 0) pick = j;
      else {
        const [a, b, w, h] = pieces[pick];
        if (v >= b && v < b + h) move(u < a ? 2 : 0);
        else if (u >= a && u < a + w) move(v < b ? 3 : 1);
      }
    },
    draw() {
      g.fill('#374659');
      g.rect(56, 6, 368, 460, ink);
      for (let i = 0; i < 9; i++) g.line(148 + i * 20, 478, 158 + i * 20, 466, gold, 9);
      pieces.forEach(([a, b, w, h], j) => {
        const x = 56 + a * 92,
          y = 6 + b * 92,
          W = w * 92,
          H = h * 92;
        g.tile(x, y, W, H, j === 0 ? red : w * h === 2 ? '#448b91' : '#ad7d4a');
        const color = pick === j ? gold : '#0004';
        g.line(x + 12, y + 12, x + W - 14, y + H - 14, color, 9);
        g.line(x + W - 12, y + 12, x + 12, y + H - 14, color, 9);
        for (const dx of [12, W - 14]) for (const dy of [12, H - 14]) g.dot(x + dx, y + dy, 6, ivory);
        if (!j) g.text('↓', x + W / 2, y + H / 2, 78, ivory);
      });
      g.status('Move red to the dock  ·  ' + history.length + ' moves');
    },
  };
}
export const floors = [
  [
    '###########',
    '#@..#....E#',
    '#.#.#.###D#',
    '#.#...#...#',
    '#.#.###.#.#',
    '#.#..*..#.#',
    '#.#####.#.#',
    '#....K#.#.#',
    '###.#.#.#.#',
    '#*..#...#*#',
    '###########',
  ],
  [
    '###########',
    '#@...#...E#',
    '#.##.#.##D#',
    '#.*#.#....#',
    '##.#...#.*#',
    '#..###D####',
    '#.K..#..K.#',
    '####.#.##.#',
    '#*...#.#*.#',
    '#......#..#',
    '###########',
  ],
  [
    '###########',
    '#*..#..D.E#',
    '###D#.#####',
    '#...#.K..*#',
    '#.#.#.###.#',
    '#.#K#...#.#',
    '#.#####D#.#',
    '#...@...#.#',
    '#.###.#.#.#',
    '#K..#*#...#',
    '###########',
  ],
];
export function walk(s, d) {
  const i = near(s.pos, 11)[d],
    v = s.field[i];
  if (!v || v === '#' || (v === 'D' && !s.keys) || (v === 'E' && s.field.includes('*'))) return;
  const field = s.field.slice();
  field[i] = '.';
  return { field, pos: i, keys: s.keys + Number(v === 'K') - Number(v === 'D'), won: v === 'E' };
}
function pointDirection(x, y, pos, n) {
  const dx = x - (((pos % n) + 0.5) * 480) / n,
    dy = y - ((Math.floor(pos / n) + 0.5) * 480) / n;
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3;
}
function vault(g) {
  let s,
    stage = 0,
    history = [];
  function load() {
    const field = floors[stage].join('').split('');
    s = { field, pos: field.indexOf('@'), keys: 0 };
    history = [];
  }
  load();
  function move(d) {
    const next = walk(s, d);
    if (!next) return;
    history.push(s);
    if (s.keys !== next.keys || s.field[next.pos] === '*') g.cue('flag');
    s = next;
    if (s.won) {
      if (stage === floors.length - 1) g.finish(true, 'All three deliveries complete!');
      else {
        stage++;
        load();
        g.cue('start');
      }
    }
  }
  return {
    help: 'Route the courier through three depots. Collect every star and reach the green exit. Each key opens one amber door. Tap towards the direction you want to go or use the arrows.',
    buttons: {
      ...steer(move),
      Undo() {
        if (history.length) s = history.pop();
      },
      Retry: load,
    },
    tap(x, y) {
      move(pointDirection(x, y, s.pos, 11));
    },
    draw() {
      g.fill();
      const step = 480 / 11;
      s.field.forEach((v, i) => {
        const x = ((i % 11) + 0.5) * step,
          y = (Math.floor(i / 11) + 0.5) * step;
        if (v === '#') g.tile(x - step / 2, y - step / 2, step, step, '#536990');
        if (v === 'D') {
          g.tile(x - 21, y - 21, 42, 42, gold);
          g.dot(x, y, 7, ink);
          g.rect(x - 3, y, 6, 13, ink);
        }
        if (v === 'K') {
          g.line(x - 8, y + 9, x + 7, y - 6, gold, 6);
          g.line(x - 5, y + 6, x, y + 11, gold, 5);
          g.dot(x + 7, y - 7, 9, gold);
          g.dot(x + 7, y - 7, 4, ink);
        }
        if (v === '*') g.text('★', x, y, 29, sky);
        if (v === 'E') {
          g.tile(x - 21, y - 21, 42, 42, green);
          g.text('↑', x, y, 29, ivory);
        }
        if (i === s.pos) {
          g.tile(x - 14, y - 15, 28, 31, '#fc634a');
          g.rect(x - 10, y - 8, 20, 10, ivory);
          g.dot(x + 5, y - 3, 3, ink);
          g.dot(x - 5, y - 3, 3, ink);
        }
      });
      g.status(
        'Depot ' +
          (stage + 1) +
          '/3  ·  ' +
          s.keys +
          ' keys  ·  ' +
          s.field.filter((v) => v === '*').length +
          ' stars left',
      );
    },
  };
}
function crates(g) {
  const n = 11;
  let board = range(n * n).map((i) => (near(i, n).includes(-1) ? '#' : '.'));
  let pos = 60,
    bots = [12, 108],
    history = [];
  for (let i of [
    14, 16, 18, 23, 24, 26, 30, 31, 35, 36, 37, 39, 40, 42, 45, 48, 50, 53, 56, 58, 62, 64, 67, 70, 72, 75,
    78, 80, 81, 83, 84, 85, 89, 90, 94, 96, 97, 102, 104, 106,
  ])
    board[i] = 'B';
  const empty = (i) => board[i] === '.' && !bots.includes(i);
  function move(d) {
    const to = near(pos, n)[d];
    let end = to;
    while (board[end] === 'B') end = near(end, n)[d];
    if (!empty(end)) return;
    history.push({ pos, board: board.slice(), bots: bots.slice() });
    if (to !== end) {
      board[to] = '.';
      board[end] = 'B';
    }
    pos = to;
    for (let j = bots.length - 1; j >= 0; j--) {
      const p = bots[j],
        adj = near(p, n).filter(empty);
      if (!adj.length) {
        board[p] = 'X';
        bots.splice(j, 1);
        g.cue('flag');
        continue;
      }
      if (history.length % 3 === 0) {
        const dist = (i) => Math.abs((pos % n) - (i % n)) + Math.abs(Math.floor(pos / n) - Math.floor(i / n));
        bots[j] = shuffle(adj).sort((a, b) => dist(a) - dist(b))[0];
        if (bots[j] === pos) {
          g.finish(false, 'Caught by a drone');
          return;
        }
      }
    }
    if (!bots.length) g.finish(true, 'Drones contained!');
  }
  return {
    help: 'You are the blue ball. Push rows of wooden crates to box each drone in on all four sides. Drones chase you every third step. A sealed drone turns into a fixed wall. Use Undo if you get stuck.',
    buttons: {
      ...steer(move),
      Undo() {
        if (history.length) ({ pos, board, bots } = history.pop());
      },
    },
    tap(x, y) {
      move(pointDirection(x, y, pos, n));
    },
    draw() {
      g.fill('#dfce9c');
      const s = 480 / n;
      board.forEach((v, i) => {
        const x = (i % n) * s,
          y = Math.floor(i / n) * s;
        if (v === '#' || v === 'X') g.tile(x, y, s, s, '#445668');
        if (v === 'B') {
          g.tile(x, y, s, s, '#ba713d');
          g.line(x + 7, y + 7, x + 35, y + 35, '#693524', 4);
          g.line(x + 35, y + 7, x + 7, y + 35, '#693524', 4);
        }
        if (pos === i) g.gem(x + 22, y + 22, 18, blue);
        if (bots.includes(i)) {
          g.tile(x + 4, y + 8, 36, 28, red);
          g.rect(x + 10, y + 14, 23, 9, ink);
          g.dot(x + 22, y + 18, 4, gold);
        }
      });
      g.status(bots.length + ' drones  ·  They move in ' + (3 - (history.length % 3)) + ' steps');
    },
  };
}
export const mazes = { crates, freight, vault };
