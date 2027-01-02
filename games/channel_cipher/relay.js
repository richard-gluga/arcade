import { star, ring, flare } from './spectacle.js';
import { enamel, bolt, box, stroke, oval, glow, text, ink, gold, mint } from './actors.js';
import { sfx } from './audio.js';

// Bits are west, north, east and south. A spanning tree with two terminals
// guarantees each machine has a solution even when the player spins every tile.
export const rotate = (mask) => ((mask << 1) & 15) | (mask >> 3);
const off = [
  [-1, 0],
  [0, -1],
  [1, 0],
  [0, 1],
];
const bit = (d) => 1 << d;
function neighbor(n, i, d) {
  const x = (i % n) + off[d][0],
    y = Math.floor(i / n) + off[d][1];
  return x < 0 || x >= n || y < 0 || y >= n ? -1 : y * n + x;
}
export function circuit(level, seed) {
  const n = [3, 3, 4, 4, 4, 4, 5, 5, 5][level],
    start = n * (level % n),
    end = n - 1 + n * ((level + 2) % n);
  const tree = Array(n * n).fill(0),
    front = [];
  let v = (level + 1) * 100003 + seed;
  function random(m) {
    v = (Math.imul(v, 1664525) + 1013904223) >>> 0;
    return Math.floor((v * m) / 4294967296);
  }
  function add(i) {
    for (let d = 0; d < 4; d++) {
      const j = neighbor(n, i, d);
      if (tree[j] === 0) front.push([i, j, d]);
    }
  }
  tree[start] = 1;
  add(start);
  while (front.length) {
    const [i, j, d] = front.splice(random(front.length), 1)[0];
    if (tree[j]) continue;
    tree[i] |= bit(d);
    tree[j] = bit(d ^ 2);
    add(j);
  }
  tree[end] |= 4;
  const tiles = tree.map((mask, i) => {
    const turns = random(4);
    if (i === start) return rotate(mask);
    for (let j = 0; j < turns; j++) mask = rotate(mask);
    return mask;
  });
  // Start with a broken circuit, even if the inlet happens to be a cross.
  for (const [i, socket] of [
    [start, 1],
    [end, 4],
  ]) {
    if (tiles[i] === 15) continue;
    while (tiles[i] & socket) tiles[i] = rotate(tiles[i]);
  }
  if (tiles[start] === 15 && tiles[end] === 15) {
    const leaf = tree.findIndex((mask) => [1, 2, 4, 8].includes(mask));
    tiles[leaf] = rotate(tree[leaf]);
  }
  return { n, start, end, tree, tiles };
}
export function power({ n, start, end, tiles }) {
  // Breadth-first distance keeps the pulse travelling away from the inlet,
  // even after a turn creates a loop through the neighbouring tiles.
  const lit = new Set(),
    distance = tiles.map(() => -1);
  if (tiles[start] & 1) {
    lit.add(start);
    distance[start] = 0;
  }
  for (const i of lit) {
    for (let d = 0; d < 4; d++) {
      const j = neighbor(n, i, d);
      if (!lit.has(j) && tiles[i] & bit(d) && tiles[j] & bit(d ^ 2)) {
        distance[j] = distance[i] + 1;
        lit.add(j);
      }
    }
  }
  return { lit, distance, complete: lit.size === n * n && !!(tiles[end] & 4) };
}

export function relay({
  level,
  intel,
  canvas,
  g,
  point,
  frame,
  button,
  turn,
  tally,
  say,
  on,
  done,
  perfect,
  reduced,
}) {
  const machine = circuit(level, intel.seed);
  const { tiles, n, tree, start, end } = machine;
  const fixed = new Set();
  const loose = tree.findIndex((m, i) => m !== tiles[i]);
  if (intel.story.plates === 2 || intel.relaxed) {
    for (let i = 2; i < tiles.length; i += intel.relaxed ? 3 : 6) {
      if (i !== start && i !== end && i !== loose) {
        tiles[i] = tree[i];
        fixed.add(i);
      }
    }
  }
  let active = start,
    guide = -1,
    time = 0,
    ending = 0,
    spoken = false,
    turns = 0;
  const motion = tiles.map(() => 0),
    ignition = tiles.map(() => -1);
  let state = power(machine);
  const r = 84 * n;
  const enamelColors = [
    ['#243d55', '#132235', '#0b1526'],
    ['#4f3442', '#2e1e30', '#1b152a'],
    ['#204456', '#1c3143', '#101527'],
  ][level % 3];
  function update() {
    const previous = state;
    state = power(machine);
    for (const i of state.lit) if (!previous.lit.has(i)) ignition[i] = time + 0.026 * state.distance[i];
    tally(state.lit.size + '/' + tiles.length);
    if (!spoken && (state.complete || (turns >= 3 && state.lit.size >= Math.floor(tiles.length * 0.45)))) {
      spoken = true;
      turn();
    }
    if (state.complete) {
      ending = 0.001;
      perfect('Connected');
      say('Full power!');
    } else if (state.lit.size === tiles.length) say('Connect the last pipe to the gold socket on the right.');
  }
  function spin(i, reverse = false) {
    if (ending || i < 0 || i >= n * n) return;
    active = i;
    if (fixed.has(i)) {
      say('Riveted in place. Turn another tile.');
      return;
    }
    turns++;
    sfx('puzzle_tick');
    tiles[i] = reverse ? rotate(rotate(rotate(tiles[i]))) : rotate(tiles[i]);
    if (!reduced) motion[i] = reverse ? 1 : -1;
    if (i === guide && tiles[i] === tree[i]) guide = -1;
    say('Rotate the pipes. Light every tile from left to right.');
    update();
  }
  button('↶', () => spin(active, true));
  button('Turn ↻', () => spin(active), true);
  on(canvas, 'pointerdown', (e) => {
    const [x, y] = point(e),
      i = Math.floor((x - 71) / 84),
      j = Math.floor((y - 29) / 84);
    if (i >= 0 && i < n && j >= 0 && j < n) spin(j * n + i);
  });
  function hint() {
    if (ending) return 'Full power!';
    guide = tiles.findIndex((t, i) => t !== tree[i] && state.lit.has(i));
    if (guide < 0) guide = tiles.findIndex((t, i) => t !== tree[i]);
    active = guide;
    let turns = 0,
      mask = tiles[guide];
    while (mask !== tree[guide]) {
      turns++;
      mask = rotate(mask);
    }
    return 'Turn the marked tile ' + turns + ' click' + (turns === 1 ? '' : 's') + ' clockwise.';
  }
  say('Rotate the pipes. Light every tile from left to right.');
  update();
  return {
    hint,
    key(k, d) {
      if (d !== undefined) {
        const j = neighbor(n, active, d);
        if (j >= 0) active = j;
      } else if (k === 'enter' || k === ' ') spin(active);
      else if (k === 'r') spin(active, true);
      else return false;
    },
    tick(dt) {
      time += dt;
      if (ending) {
        ending += dt;
        if (ending > 0.96) return done();
      }
      frame(r + 142, r + 58);
      g.translate(71, 29);
      box(g, '#0c1020c7', -3000, -2000, 6000, 5000);
      box(g, '#101320', -17, -15, r + 34, r + 34, 16);
      box(g, '#c98c4e', -13, -13, r + 26, r + 26, 13);
      box(g, enamel(g, -9, r + 18, ['#ffe8aa', '#7b3e22', '#e3ac60']), -9, -9, r + 18, r + 18, 10);
      box(g, '#0a1322', -6, -6, r + 12, r + 12, 6);
      for (const x of [-6, r + 6]) for (const y of [-6, r + 6]) bolt(g, x, y, 5);
      for (let j = 0; j < tiles.length; j++) {
        const x = ((j + 0.5) * r) / tiles.length;
        box(
          g,
          j < state.lit.size ? mint : '#342431',
          x - (r / tiles.length) * 0.38,
          -11,
          (r / tiles.length) * 0.76,
          4,
          1,
        );
      }
      for (const [i, x, sign] of [
        [start, -33, 1],
        [end, r + 33, -1],
      ]) {
        const y = Math.floor(i / n) * 84 + 42,
          color = i === start || ending ? mint : gold;
        stroke(g, ink, 26, x, y, x + sign * 40, y);
        stroke(g, color, 13, x, y, x + sign * 40, y);
        oval(g, ink, x, y, 24);
        oval(g, color, x, y, 20);
        oval(g, ink, x, y, 16);
        text(g, '➜', x, y, 20, color);
      }
      for (const [i, piece] of tiles.entries()) {
        const x = (i % n) * 84 + 42,
          y = Math.floor(i / n) * 84 + 42,
          live = state.lit.has(i);
        const col = live ? mint : '#e4a65b';
        box(g, guide === i ? '#fff8d4' : active === i ? gold : '#0a1826', x - 41, y - 41, 82, 82, 7);
        box(
          g,
          enamel(g, y - 37, 74, live ? ['#29696b', '#0d393e', '#122b36'] : enamelColors),
          x - 37,
          y - 37,
          74,
          74,
          6,
        );
        oval(g, '#030c18a1', x, y + 1, 33);
        oval(g, live ? '#154d55' : '#ffffff0c', x, y, 31);
        for (let j = 0; j < 8; j++) {
          const u = ((j + 0.5) * Math.PI) / 4;
          stroke(
            g,
            '#fbcc8866',
            1,
            x + 26 * Math.cos(u),
            y + 26 * Math.sin(u),
            x + 30 * Math.cos(u),
            y + 30 * Math.sin(u),
          );
        }
        g.save();
        g.translate(x, y);
        g.rotate((motion[i] * Math.PI) / 2);
        motion[i] = Math.sign(motion[i]) * Math.max(0, Math.abs(motion[i]) - dt * 8);
        if (live) {
          glow(g, 0, 0, 40);
          ring(g, 0, 0, 28, 1.4, '#83fff9b5');
          if (!reduced) for (let s = 0; s < 2; s++) ring(g, 0, 0, 31, 2, mint, time * 2 + s * Math.PI, 0.64);
        }
        for (let d = 0; d < 4; d++) {
          if (!(piece & bit(d))) continue;

          const j = neighbor(n, i, d);
          const linked =
            (j >= 0 && tiles[j] & bit(d ^ 2)) || (i === start && d === 0) || (i === end && d === 2);
          g.save();
          g.rotate((d * Math.PI) / 2);
          const extent = linked ? 42 : 35;
          box(g, ink, -extent, -12, extent, 26);
          box(g, enamel(g, -10, 20, ['#743824', col, '#fff1ba', col, '#85452a']), -extent, -10, extent, 20);
          box(g, ink, -34, -14, 9, 28, 2);
          box(g, enamel(g, -13, 26, ['#af6937', '#fff5b3', '#ad6434', '#5a2830']), -33, -13, 7, 26, 2);
          if (!linked) box(g, live ? '#ff8867' : '#965934', -38, -7, 4, 14, 1);
          else if (live) {
            box(g, '#12565c', -42, -4, 32, 8);
            stroke(g, mint, 2, -42, 0, -12, 0);
            if (!reduced) {
              const p = (time * 2.5 + tiles.length - 0.5 * state.distance[i]) % 1;
              const incoming = state.distance[j] < state.distance[i] || (j < 0 && i === start);
              const u = (incoming ? 1 - p : p) * 84;
              if (u <= 42) {
                oval(g, '#ffffffbd', -u, 0, 7, 2);
                star(g, -u, 0, 7, '#fff');
              }
            }
          }
          g.restore();
        }
        oval(g, ink, 0, 0, 16);
        oval(g, col, 0, 0, 12);
        oval(g, ink, 0, 0, 9);
        if (fixed.has(i)) text(g, '✦', 0, 0, 14, gold);
        else if (live) {
          oval(g, mint, 0, 0, 6);
          oval(g, '#fbffe4', -2, -2, 2.7);
        } else bolt(g, 0, 0, 6);
        g.restore();
        if (piece !== 15) {
          for (const dx of [-30, 30]) bolt(g, x + dx, y - 30, 2.6);
        }
        if (live && !reduced) {
          if (ignition[i] >= 0) flare(g, x, y, (time - ignition[i]) / 0.42, 37, mint);
          if (ending) flare(g, x, y, (ending - (0.42 * state.distance[i]) / tiles.length) / 0.52, 53);
        }
        if (guide === i) {
          oval(g, ink, x, y, 19);
          text(g, '↻', x, y, 25, 'white');
        }
      }
    },
  };
}
