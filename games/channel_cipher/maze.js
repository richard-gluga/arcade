import { sfx } from './audio.js';
import { PUZZLE_DEFS } from './puzzles.js';

// Both the rival and the player move on the garden's walkable tiles.
export function maze({ field, controls, say, tally, on, done, intel }) {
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
  function hunt() {
    // Flood from the player. Hedges block sight and force a detour.
    const distance = new Map([[pos, 0]]),
      queue = [pos];
    for (const p of queue)
      for (const n of neighbours(p))
        if (!distance.has(n)) {
          distance.set(n, distance.get(p) + 1);
          queue.push(n);
        }
    const exposed = !cover.includes(pos) && !(intel?.kit & 2) && !intel?.relaxed;
    alerted =
      exposed &&
      moves.some((m) => {
        for (let n = fox + m; legal(n); n += m) {
          if (n === pos) return true;
        }
        return false;
      });
    const options = neighbours(fox).sort((a, b) => distance.get(a) - distance.get(b));
    fox = seals.size && alerted ? options[0] : options.at(-1);
  }
  field.innerHTML =
    '<div class="garden">' +
    Array.from(tiles, (t) => '<div class="' + (t === '#' ? 'hedge' : 'path') + '"></div>').join('') +
    '</div>';
  const cells = field.querySelector('.garden').children;
  controls.innerHTML = ['←', '↑', '→', '↓']
    .map((a, i) => `<button class="icon-btn" data-dir="${i}">${a}</button>`)
    .join('');
  say('Grab both stars, then tag the Fox ♠. Hide on clovers.');
  function draw() {
    if (seals.delete(pos)) {
      sfx('spot');
      if (!seals.size) say('Now tag the Fox!');
    }
    if (pos === fox && seals.size) {
      pos = tiles.indexOf('S');
      alerted = false;
      sfx('trivia_miss');
      say('Spotted! Break sight behind hedges. Stars kept.');
    }
    tally(seals.size ? (alerted ? 'Hunted · ' : '') + (2 - seals.size) + '/2' : 'Catch ♠');
    for (const [i, c] of Array.from(cells).entries()) {
      c.classList.toggle('fox', fox === i);
      c.classList.toggle('sleuth', pos === i);
      c.textContent =
        i === pos ? '♟' : i === fox ? '♠' : seals.has(i) ? '★' : cover.includes(i) ? '♣' : '';
    }
    if (pos === fox && !win) {
      win = 0.68;
      sfx('spot');
      say('Caught! You found the Tudor seal.');
    }
  }
  function move(d) {
    if (win || !legal(pos + moves[d])) return;
    pos += moves[d];
    sfx('walk');
    draw();
  }
  on(controls, 'click', (e) => {
    if (e.target.dataset.dir) move(+e.target.dataset.dir);
  });
  on(field, 'pointerdown', (e) => {
    const p = cells[pos].getBoundingClientRect();
    const dx = e.clientX - p.x - p.width / 2,
      dy = e.clientY - p.y - p.height / 2;
    move(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 0 : 2) : dy < 0 ? 1 : 3);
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
