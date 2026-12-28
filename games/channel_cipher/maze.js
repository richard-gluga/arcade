import { figure } from './encounters.js';
import { stamp } from './engraving.js';
import { sfx } from './audio.js';
import { PUZZLE_DEFS } from './puzzles.js';

// Both the rival and the player move on the garden's walkable tiles.
export function maze({ field, controls, say, tally, on, done, intel, reduced }) {
  const grid = PUZZLE_DEFS['hampton-maze'].grid;
  const tiles = grid.join(''),
    cols = grid[0].length;
  const moves = [-1, -cols, 1, cols];
  let pos = tiles.indexOf('S'),
    fox = tiles.indexOf('G'),
    elapsed = 0,
    alerted = false,
    delay = 0,
    win = 0;
  const cover = [3 * cols + 3, 5 * cols + 7, 7 * cols + 5, cols + 7];
  const seals = new Set([cols + 1, 7 * cols + 9]);
  const legal = (p) => tiles[p] && tiles[p] !== '#';
  const neighbours = (p) => moves.map((m) => p + m).filter(legal);
  let route = [],
    step = 0;
  function flood() {
    const distance = new Map([[pos, 0]]);
    const queue = [pos];
    for (const p of queue)
      for (const n of neighbours(p))
        if (!distance.has(n)) {
          distance.set(n, distance.get(p) + 1);
          queue.push(n);
        }
    return distance;
  }
  function sight() {
    const visible = new Set();
    if (seals.size && !(intel?.kit & 2) && !intel?.relaxed) {
      for (const m of moves) for (let n = fox + m; legal(n); n += m) if (!cover.includes(n)) visible.add(n);
    }
    alerted = visible.has(pos);
    return visible;
  }
  function hunt() {
    const distance = flood();
    sight();
    const options = neighbours(fox).sort((a, b) => distance.get(a) - distance.get(b));
    fox = seals.size && alerted ? options[0] : options.at(-1);
  }
  const clover =
    '<path fill="#346848" stroke="#fff1b9" stroke-width="1.4" d="M-2 4Q-23 16 -22 -4T-6 -8Q-16 -25 0 -25T6 -8Q24 -24 22 -4T2 4L7 21H-7Z"/>';
  const token = (body, size = 60) => `<svg viewBox="-${size / 2} -${size / 2} ${size} ${size}">${body}</svg>`;
  const portrait = (fox) =>
    token(
      `<circle r="53" fill="${fox ? '#981f31' : '#20658a'}" stroke="#fff0ac" stroke-width="5"/>${figure(fox ? '#fa312a' : '#6affdf', true, fox ? '#151c2c' : '#ffb949')}`,
      116,
    );
  const star = token(
    `<circle r="25" fill="#703923" stroke="#f9c05e" stroke-width="3"/>${stamp('★', 0, 0, 47)}`,
  );
  field.innerHTML =
    '<div class="garden">' +
    Array.from(
      tiles,
      (t, i) =>
        `<div class="${t === '#' ? 'hedge' : 'path'}" style="--variant:${((i * 17) % 7) * 9}deg"></div>`,
    ).join('') +
    '</div>';
  const cells = field.querySelector('.garden').children;
  const player = portrait(false),
    rival = portrait(true);
  let lastHero = pos,
    lastFox = fox;
  function slide(to, from) {
    if (to === from || reduced || !neighbours(to).includes(from)) return;
    cells[to].querySelector('svg')?.animate(
      [
        {
          transform: `translate(${((from % cols) - (to % cols)) * 100}%,${(Math.floor(from / cols) - Math.floor(to / cols)) * 100}%)`,
        },
        { transform: 'none' },
      ],
      { duration: 115, easing: 'ease-out' },
    );
  }
  controls.innerHTML = ['←', '↑', '→', '↓']
    .map((a, i) => `<button class="icon-btn" data-dir="${i}">${a}</button>`)
    .join('');
  say('Grab both stars, then tag the red scarf. Hide on clovers.');
  function draw() {
    if (seals.delete(pos)) {
      sfx('spot');
      if (!seals.size) say('Now tag the Fox!');
    }
    if (pos === fox && seals.size) {
      route = [];
      pos = tiles.indexOf('S');
      alerted = false;
      sfx('trivia_miss');
      say('Spotted! Break sight behind hedges. Stars kept.');
    }
    const visible = sight();
    tally(seals.size ? (alerted ? 'Hunted · ' : '') + (2 - seals.size) + '/2' : 'Catch red');
    for (const [i, c] of Array.from(cells).entries()) {
      c.classList.toggle('fox', fox === i);
      c.classList.toggle('sleuth', pos === i);
      c.classList.toggle('sight', visible.has(i));
      c.classList.toggle('route', route.includes(i));
      const kind =
        i === pos ? 'hero' : i === fox ? 'fox' : seals.has(i) ? 'seal' : cover.includes(i) ? 'hide' : '';
      if ((c.dataset.token || '') !== kind) {
        c.dataset.token = kind;
        c.innerHTML =
          kind === 'hero'
            ? player
            : kind === 'fox'
              ? rival
              : kind === 'seal'
                ? star
                : kind === 'hide'
                  ? token(clover, 80)
                  : '';
      }
    }
    slide(pos, lastHero);
    if (fox !== pos) slide(fox, lastFox);
    lastHero = pos;
    lastFox = fox;
    if (pos === fox && !win) {
      win = 0.68;
      sfx('spot');
      say('Caught! You found the Tudor seal.');
    }
  }
  function move(d, walking = false) {
    if (!walking) route = [];
    if (win || !legal(pos + moves[d])) return;
    pos += moves[d];
    sfx('walk');
    draw();
  }
  on(controls, 'click', (e) => {
    if (e.target.dataset.dir) move(+e.target.dataset.dir);
  });
  on(field, 'pointerdown', (e) => {
    let dest = Array.prototype.indexOf.call(cells, e.target.closest('.path'));
    if (win || !legal(dest)) return;
    const dist = flood();
    if (!dist.has(dest)) return;
    route = [];
    while (dest !== pos) {
      route.unshift(dest);
      dest = neighbours(dest).find((n) => dist.get(n) === dist.get(dest) - 1);
    }
    step = 0;
    draw();
  });
  draw();
  return {
    key(k, d) {
      if (d === undefined) return false;
      move(d);
    },
    tick(dt) {
      if (win) {
        if ((win -= dt) <= 0) done();
        return;
      }
      if (route.length && (step -= dt) <= 0) {
        move(moves.indexOf(route.shift() - pos), true);
        step = 0.146;
        if (win) return;
      }
      if (!seals.size) elapsed += dt;
      delay += dt;
      if (delay > (alerted ? 0.55 : 0.92) && elapsed < 6) {
        hunt();
        delay = 0;
        draw();
      }
      if (elapsed >= 6 && elapsed - dt < 6) say('The Fox is cornered. Move onto his tile!');
    },
    hint: () => 'Look for stars at the top left and bottom right. Tap a path or use arrows.',
  };
}
