import { range, near, cells, directions, rand, ink, blue, green, red, ivory, sky, gold } from './board.js';
import { shuffle } from './rules.js';
import { racks } from './racks.js';
export function jumps(board, i) {
  if (board[i] !== 1) return [];
  return near(i, 7).flatMap((mid, d) => {
    if (board[mid] !== 1) return [];
    const end = near(mid, 7)[d];
    return board[end] === 0 ? [end] : [];
  });
}
function marbles(g) {
  let board = range(49).map((i) =>
      Math.abs((i % 7) - 3) > 1 && Math.abs(Math.floor(i / 7) - 3) > 1 ? -1 : i === 24 ? 0 : 1,
    ),
    pick = -1;
  const history = [];
  function tap(x, y) {
    const i = cells(7, x, y);
    if (board[i] === 1) {
      pick = pick === i ? -1 : i;
      return;
    }
    if (!jumps(board, pick).includes(i)) return;
    history.push(board.slice());
    board[i] = 1;
    board[pick] = board[(pick + i) / 2] = 0;
    pick = -1;
    const left = board.filter((v) => v === 1).length;
    if (left === 1) g.finish(true, 'One marble left!');
    else if (!board.some((_, j) => jumps(board, j).length)) g.status('No jumps left. Undo or start again.');
  }
  return {
    help: 'Select a marble, then a lit empty hole. Jump horizontally or vertically over one neighbor to remove it. Finish with just one marble anywhere.',
    tap,
    buttons: {
      Undo() {
        if (history.length) board = history.pop();
        pick = -1;
      },
      Hint() {
        pick = board.findIndex((_, i) => jumps(board, i).length);
      },
    },
    draw() {
      g.fill('#693824');
      for (let i = 0; i < 480; i += 10) g.line(0, i, 480, i + 12, '#784029', 3);
      const moves = jumps(board, pick);
      board.forEach((v, i) => {
        if (v < 0) return;
        const x = (i % 7) * 68 + 36,
          y = Math.floor(i / 7) * 68 + 36;
        g.dot(x, y + 3, 27, '#f7b975');
        g.dot(x, y, 27, moves.includes(i) ? gold : '#411e16');
        if (v) g.gem(x, y, 24, i === pick ? gold : sky);
      });
      if (board.some((_, j) => jumps(board, j).length))
        g.status(32 - history.length + ' marbles  ·  Jump over a neighbor');
    },
  };
}
function lantern(g) {
  const tiles = [],
    symbols = '✿◆♥☀♠♣✦●▲■★☾';
  for (let z = 0; z < 3; z++) {
    for (let x = z; x < 8 - z; x++) for (let y = z; y < 6 - z; y++) tiles.push({ x, y, z });
  }
  const available = (t) => !tiles.some((o) => !o.gone && o.z > t.z && o.x === t.x && o.y === t.y);
  const free = (t) =>
    !t.gone &&
    available(t) &&
    [-1, 1].some((d) => !tiles.some((o) => !o.gone && o.z === t.z && o.y === t.y && o.x === t.x + d));
  // Work from the outside in to guarantee a full matching sequence.
  const pairs = shuffle(range(tiles.length / 2).map((i) => i % symbols.length));
  for (const n of pairs) {
    const level = Math.max(...tiles.filter(free).map((t) => t.z));
    const [a, b] = shuffle(tiles.filter((t) => free(t) && t.z === level));
    a.n = b.n = n;
    a.gone = b.gone = true;
  }
  tiles.forEach((t) => (t.gone = false));
  let pick,
    history = [];
  function pair() {
    const open = tiles.filter(free);
    for (const a of open) {
      const b = open.find((t) => t !== a && a.n === t.n);
      if (b) return [a, b];
    }
  }
  let hint = [];
  return {
    help: 'Match two identical tiles. A playable tile has nothing above it and at least one side open on its layer. Use Undo to recover from a blocked position.',
    buttons: {
      Hint() {
        hint = pair() || [];
        pick = null;
      },
      Undo() {
        history.pop()?.forEach((t) => (t.gone = false));
        pick = null;
        hint = [];
      },
    },
    tap(x, y) {
      const t = tiles.findLast((o) => !o.gone && x >= o.X && x < o.X + 56 && y >= o.Y && y < o.Y + 70);
      if (!t || !free(t)) return;
      hint = [];
      if (t === pick) pick = null;
      else if (pick && pick.n === t.n) {
        history.push([pick, t]);
        pick.gone = t.gone = true;
        pick = null;
        g.cue('flag');
        if (history.length === pairs.length) g.finish(true, 'All pairs found!');
      } else pick = t;
    },
    draw() {
      g.fill('#5d2339');
      tiles.forEach((t) => {
        if (t.gone) return;
        t.X = 19 + t.x * 56 - t.z * 5;
        t.Y = 38 + t.y * 70 - t.z * 7;
        g.tile(t.X, t.Y, 56, 76, '#3c9176');
        g.tile(t.X, t.Y, 56, 70, pick === t || hint.includes(t) ? gold : free(t) ? ivory : '#d6c9b3');
        g.text(symbols[t.n], t.X + 28, t.Y + 32, 35, [red, blue, green][t.n % 3]);
        g.text(t.n + 1, t.X + 42, t.Y + 58, 12, ink);
      });
      g.status(
        pair()
          ? pairs.length - history.length + ' pairs left  ·  Match open edges'
          : 'Blocked. Undo a pair to try another route.',
      );
    },
  };
}
function postcard(g) {
  const { ctx } = g,
    order = shuffle(range(16));
  let first = -1,
    preview = false,
    moves = 0;
  function scene() {
    g.fill('#62c3ed');
    for (let j = 0; j < 14; j++) g.rect(0, 100 + j * 10, 480, 10, 'hsl(' + (202 - j * 12) + ' 80% 80%)');
    g.dot(334, 155, 56, '#fffaa3');
    for (let i = 0; i < 6; i++) {
      const x = (i * 175 + 18) % 460,
        y = 25 + i * 16;
      g.rect(x, y, 54, 9, ivory);
      g.rect(x + 12, y - 10, 21, 10, ivory);
    }
    for (let x = 0; x < 480; x += 4) {
      const y = 196 + Math.round(Math.sin(x * 0.03) * 20 + Math.cos(x * 0.04) * 14);
      g.rect(x, y, 4, 250 - y, '#706fa0');
    }
    g.rect(0, 238, 480, 242, '#167cb8');
    for (let i = 0; i < 250; i++) {
      const x = (i * 211) % 480,
        y = 241 + ((i * 37) % 232);
      g.rect(x, y, ((i * 7) % 48) + 2, 3, Math.abs(x - 320) < (y - 170) / 4 ? '#ffe18a' : i % 3 ? sky : blue);
    }
    for (let x = 0; x < 360; x += 4) {
      const y = 287 + Math.floor((x * x) / 670 + Math.cos(x * 0.025) * 18);
      g.rect(x, y, 4, 480 - y, '#343558');
      g.rect(x, y - 3, 4, 16, '#2ba269');
    }
    for (let i = 0; i < 5; i++) g.rect(85 - i * 3, 107 + i * 38, 48 + i * 6, 38, i % 2 ? red : ivory);
    g.tile(72, 70, 74, 46, ink);
    g.rect(83, 76, 52, 28, gold);
    for (let i = 0; i < 9; i++) g.rect(105 - i * 5, 36 + i * 4, 9 + i * 10, 5, red);
    g.rect(360, 319, 80, 12, red);
    g.rect(400, 249, 4, 72, ink);
    for (let i = 1; i < 15; i++) g.rect(400 - i * 3, 252 + i * 4, i * 3, 5, ivory);
  }
  scene();
  const art = document.createElement('canvas');
  art.width = art.height = 960;
  art.getContext('2d').drawImage(ctx.canvas, 0, 0);
  function piece(i, dest) {
    const x = (dest % 4) * 110 + 20,
      y = Math.floor(dest / 4) * 110 + 20;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let d = 0; d < 4; d++) {
      const [dx, dy] = directions[d],
        sx = x + (d === 1 || d === 2 ? 110 : 0),
        sy = y + (d >= 2 ? 110 : 0);
      if (near(dest, 4)[(d + 3) % 4] !== -1) {
        ctx.lineTo(sx + dx * 42, sy + dy * 42);
        ctx.arc(sx + dx * 55, sy + dy * 55, 13, (d * Math.PI) / 2 + Math.PI, (d * Math.PI) / 2, d >= 2);
      }
      ctx.lineTo(sx + dx * 110, sy + dy * 110);
    }
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(art, x - 20 - (i % 4) * 110, y - 20 - Math.floor(i / 4) * 110, 480, 480);
    ctx.strokeStyle = first === dest ? gold : dest === i ? '#80ffbe' : ink;
    ctx.lineWidth = first === dest ? 10 : 3;
    ctx.stroke();
    ctx.restore();
  }
  return {
    help: 'Tap two pieces to swap them. Green seams mark pieces in the correct place. Toggle Preview to study the full postcard.',
    buttons: {
      Preview() {
        preview = !preview;
      },
    },
    tap(x, y) {
      if (preview) {
        preview = false;
        return;
      }
      if (x < 20 || y < 20 || x >= 460 || y >= 460) return;
      const i = Math.floor((x - 20) / 110) + Math.floor((y - 20) / 110) * 4;
      if (first < 0) first = i;
      else {
        [order[first], order[i]] = [order[i], order[first]];
        moves++;
        first = -1;
        if (order.every((v, j) => j === v)) {
          preview = true;
          g.finish(true, 'Picture complete!');
        }
      }
    },
    draw() {
      g.fill();
      if (preview) ctx.drawImage(art, 0, 0, 480, 480);
      else order.forEach(piece);
      g.status(
        preview
          ? 'Preview  ·  Tap to return'
          : order.filter((v, i) => v === i).length + ' / 16 in place  ·  ' + moves + ' swaps',
      );
    },
  };
}
export const rotate = (mask) => ((mask << 1) & 15) | (mask >> 3);
export function flood(board, n) {
  const wet = new Set([0]);
  for (const i of wet)
    near(i, n).forEach((j, d) => {
      if (j >= 0 && board[i] & (1 << d) && board[j] & (1 << (d + 2) % 4)) wet.add(j);
    });
  return wet;
}
export function pipeGrid(n) {
  const board = range(n * n).map(() => 0);
  const visited = new Set([0]),
    stack = [0];
  while (stack.length) {
    const i = stack.at(-1);
    const d = shuffle(range(4)).find((d) => {
      const j = near(i, n)[d];
      return j >= 0 && !visited.has(j);
    });
    if (d == null) {
      stack.pop();
      continue;
    }
    const j = near(i, n)[d];
    board[i] |= 1 << d;
    board[j] |= 1 << (d + 2) % 4;
    visited.add(j);
    stack.push(j);
  }
  return board;
}
function pipes(g) {
  const n = 6,
    board = pipeGrid(n).map((m) => range(rand(4)).reduce(rotate, m));
  let turns = 0;
  return {
    help: 'Tap a pipe to turn it clockwise. Connect every pipe to the reservoir at the upper left. Running water glows blue.',
    tap(x, y) {
      const i = cells(n, x, y);
      board[i] = rotate(board[i]);
      turns++;
      if (flood(board, n).size === board.length) g.finish(true, 'Flow restored in ' + turns + ' turns!');
    },
    draw() {
      const wet = flood(board, n);
      board.forEach((m, i) => {
        const x = (i % n) * 80 + 40,
          y = Math.floor(i / n) * 80 + 40;
        g.tile(x - 40, y - 40, 80, 80, '#576773');
        const col = wet.has(i) ? sky : '#d5bea2';
        directions.forEach(([dx, dy], d) => {
          if (m & (1 << d)) {
            g.line(x, y, x + dx * 40, y + dy * 40, ink, 28);
            g.line(x, y, x + dx * 40, y + dy * 40, col, 19);
          }
        });
        g.gem(x, y, 17, i === 0 ? gold : col);
      });
      g.status(wet.size + ' / 36 connected  ·  ' + turns + ' turns');
    },
  };
}
export function stoneFits(a, b) {
  return a === '*' || b === '*' || range(3).filter((i) => a[i] === b[i]).length >= 2;
}
function mosaic(g) {
  const hand = range(3).map(draw),
    board = Array(64).fill(null);
  let pick = 0,
    left = 3;
  function draw() {
    return rand(10) ? [rand(3), rand(2), rand(3)] : '*';
  }
  function legal(i, v) {
    return !board[i] && near(i, 8).every((j) => !board[j] || stoneFits(v, board[j]));
  }
  function check() {
    if (!left && !hand.some((v) => board.some((_, j) => legal(j, v)))) g.finish(false, 'No spaces left');
  }
  function show(v, x, y, sel) {
    g.tile(x, y, 54, 54, sel ? gold : ink);
    if (!v) return;
    g.tile(x + 4, y + 4, 46, 46, v === '*' ? green : [ivory, sky, '#ffad94'][v[0]]);
    g.text(v === '*' ? '★' : '▲●✿'[v[2]], x + 27, y + 28, 27, v === '*' ? gold : [blue, red][v[1]]);
  }
  return {
    help: 'Choose a stone below, then a highlighted space. Each neighbor must match at least two traits — background, ink and symbol. Stars are wild. Place 48 stones before running out of moves. You can trade three times.',
    buttons: {
      Trade() {
        if (left) {
          hand[pick] = draw();
          left--;
          check();
        }
      },
    },
    tap(x, y) {
      if (y >= 418) {
        if (x >= 144 && x < 336) pick = Math.floor((x - 144) / 64);
        return;
      }
      if (x < 32 || x >= 448 || y >= 416) return;
      const i = Math.floor((x - 32) / 52) + Math.floor(y / 52) * 8;
      if (!legal(i, hand[pick])) return;
      board[i] = hand[pick];
      hand[pick] = draw();
      if (board.filter(Boolean).length >= 48) g.finish(true, 'Mosaic complete!');
      else check();
    },
    draw() {
      g.fill('#4b3959');
      board.forEach((v, i) => show(v, 32 + (i % 8) * 52, Math.floor(i / 8) * 52, legal(i, hand[pick])));
      hand.forEach((v, i) => show(v, 149 + i * 64, 423, i === pick));
      g.status(board.filter(Boolean).length + ' / 48 stones  ·  ' + left + ' trades left');
    },
  };
}
export function edgeGrid() {
  const tiles = range(9).map(() => range(4).map(() => rand(7)));
  tiles.forEach((v, i) =>
    near(i, 3).forEach((j, d) => {
      if (j > i) tiles[j][d + 2] = v[d];
    }),
  );
  return tiles;
}
export function edgeScore(tiles) {
  return tiles.reduce(
    (sum, v, i) => sum + near(i, 3).filter((j, d) => j > i && tiles[j][d + 2] === v[d]).length,
    0,
  );
}
function edges(g) {
  let board = shuffle(edgeGrid()),
    pick = -1;
  if (edgeScore(board) === 12) board.reverse();
  return {
    help: 'Swap two tiles at a time. All touching numbers must match. Edges facing the outside can show any number. Green numbers have a partner.',
    tap(x, y) {
      const i = cells(3, x, y);
      if (pick === -1) pick = i;
      else {
        [board[pick], board[i]] = [board[i], board[pick]];
        pick = -1;
        if (edgeScore(board) === 12) g.finish(true, 'All twelve seams match!');
      }
    },
    draw() {
      board.forEach((v, i) => {
        const x = (i % 3) * 160 + 80,
          y = Math.floor(i / 3) * 160 + 80;
        g.tile(x - 80, y - 80, 160, 160, i === pick ? gold : '#d7d0b5');
        for (const k of [-1, 1]) g.line(x - 76, y - 76 * k, x + 76, y + 76 * k, '#968c85', 2);
        directions.forEach(([dx, dy], d) => {
          const j = near(i, 3)[d],
            match = j >= 0 && board[j][(d + 2) % 4] === v[d];
          g.text(v[d], x + dx * 51, y + dy * 51, 37, j < 0 ? blue : match ? green : red);
        });
      });
      g.status(edgeScore(board) + ' / 12 seams  ·  Swap two squares');
    },
  };
}
const signs = ['+', '−', '×', '÷'];
export function calculate(a, b, op) {
  return [a + b, a - b, a * b, b !== 0 && a % b === 0 ? a / b : NaN][op];
}
export function challenge() {
  for (;;) {
    const values = range(4).map(() => rand(9) + 1),
      order = shuffle(range(4)),
      ops = range(3).map(() => rand(4));
    const target = order.slice(1).reduce((n, j, i) => calculate(n, values[j], ops[i]), values[order[0]]);
    if (target >= 12 && target <= 135) return { values, target, order, ops };
  }
}
function totals(g) {
  const { values, target, order, ops } = challenge();
  let sequence = [],
    note = 'Use all four numbers';
  function value() {
    let result = values[sequence[0]];
    for (let i = 2; i < sequence.length; i += 2)
      result = calculate(result, values[sequence[i]], sequence[i - 1]);
    return result;
  }
  function used(i) {
    return sequence.some((v, j) => j % 2 === 0 && v === i);
  }
  function select(i, op) {
    if (sequence.length === 7 || op !== !!(sequence.length % 2) || (!op && used(i))) return;
    sequence.push(i);
    note = 'Use all four numbers';
    if (!Number.isFinite(value())) {
      sequence.pop();
      note = 'Whole numbers only';
      return;
    }
    if (sequence.length === 7) {
      if (value() === target) g.finish(true, 'Exactly ' + target + '!');
      else note = 'Try another order';
    }
  }
  return {
    help: 'Tap a number, an operator, then another number. Use each number once to reach the target. Calculate from left to right and keep each result a whole number.',
    buttons: {
      Undo() {
        sequence.pop();
        note = 'Use all four numbers';
      },
      Clear() {
        sequence = [];
        note = 'Use all four numbers';
      },
      Hint() {
        note = 'Try starting with ' + values[order[0]] + ' ' + signs[ops[0]] + ' ' + values[order[1]];
      },
    },
    tap(x, y) {
      if (y > 244 && y < 440) select(Math.floor(x / 120), y >= 345);
    },
    draw() {
      g.fill('#102f40');
      g.text('T A R G E T', 240, 39, 23, sky);
      g.text(target, 240, 111, 86, gold);
      g.text(sequence.map((j, i) => (i % 2 ? signs[j] : values[j])).join(' ') || '?', 240, 201, 40);
      values.forEach((v, i) => {
        const x = 120 * i + 9;
        g.tile(x, 252, 102, 87, used(i) ? '#51606e' : ivory);
        g.text(v, x + 51, 297, 46, ink);
        g.tile(x, 351, 102, 87, sky);
        g.text(signs[i], x + 51, 397, 44, ink);
      });
      g.status((sequence.length ? 'Result ' + value() + '  ·  ' : '') + note);
    },
  };
}
function anagram(g) {
  const choices = Object.keys(racks),
    rack = choices[rand(choices.length)],
    letters = shuffle([...rack]),
    dictionary = racks[rack].split(' ');
  let selection = [],
    found = [],
    time = 90,
    note = 'Spell seven words',
    started = false;
  function select(i) {
    if (i >= 0 && !selection.includes(i)) {
      selection.push(i);
      started = true;
      note = 'Spell seven words';
    }
  }
  function enter() {
    const word = selection.map((i) => letters[i]).join('');
    if (found.includes(word)) note = 'Already found';
    else if (!dictionary.includes(word)) note = 'Try another word';
    else {
      found.push(word);
      note = 'Correct!';
      g.cue('flag');
      if (found.length === 7) g.finish(true, 'Seven words found!');
    }
    selection = [];
  }
  const undo = () => selection.pop();
  return {
    help: 'Make seven different English words of three or more letters. Use each tile once per word. The 90-second clock starts with the first letter. Tap letters or type, then press Enter.',
    buttons: {
      Enter: enter,
      Back: undo,
      Shuffle() {
        selection = [];
        shuffle(letters);
      },
    },
    keys: { Enter: enter, Backspace: undo },
    type(k) {
      select(letters.findIndex((v, i) => v === k.toLowerCase() && !selection.includes(i)));
    },
    tap(x, y) {
      if (y > 360) select(Math.floor((x * 7) / 480));
    },
    tick(dt) {
      if (!started) return false;
      const before = Math.ceil(time);
      time -= dt;
      if (time <= 0) g.finish(false, 'Time up  ·  ' + found.length + ' / 7 words');
      return before !== Math.ceil(time);
    },
    draw() {
      g.fill(blue);
      g.text('L E T T E R    S P R I N T', 240, 40, 23, gold);
      range(7).forEach((i) => {
        const x = (i % 2) * 226 + 26,
          y = Math.floor(i / 2) * 55 + 80;
        g.tile(x, y, 200, 45, found[i] ? green : ink);
        g.text(found[i]?.toUpperCase() || '· · ·', x + 100, y + 23, 22);
      });
      g.text(Math.max(0, Math.ceil(time)) + ' s', 350, 265, 32, gold);
      g.text(
        selection
          .map((i) => letters[i])
          .join('')
          .toUpperCase() || '—',
        240,
        330,
        39,
      );
      letters.forEach((c, i) => {
        const x = (i * 480) / 7;
        g.tile(x + 2, 370, 65, 80, selection.includes(i) ? '#8a9aab' : ivory);
        g.text(c.toUpperCase(), x + 34, 410, 35, ink);
      });
      g.status(note + '  ·  ' + found.length + ' / 7');
    },
  };
}
export const puzzles = { marbles, lantern, postcard, mosaic, pipes, edges, totals, anagram };
