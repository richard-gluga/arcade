import { Chess } from './vendor/chess.js';
import { range, near, cells, directions, blue, green, red, ink, sky, gold, ivory } from './board.js';
import { shuffle } from './rules.js';
export function winningLines(w, h, z, n) {
  const lines = [];
  for (let k = 0; k < z; k++)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        for (let a = -1; a <= 1; a++)
          for (let b = -1; b <= 1; b++)
            for (let c = 0; c <= 1; c++) {
              if (!(c || b > 0 || (b === 0 && a > 0))) continue;
              const line = [];
              for (let j = 0; j < n; j++) {
                const X = x + j * a,
                  Y = y + j * b,
                  Z = k + j * c;
                if (X >= 0 && X < w && Y >= 0 && Y < h && Z < z) line.push(X + w * (Y + h * Z));
              }
              if (line.length === n) lines.push(line);
            }
      }
  return lines;
}
function lineup(g, drop) {
  const w = drop ? 7 : 3,
    h = drop ? 6 : 3,
    z = drop ? 1 : 3,
    n = drop ? 4 : 3;
  const board = Array(w * h * z).fill(0),
    lines = winningLines(w, h, z, n);
  let win = [],
    last = -1,
    rival = 0;
  function choices() {
    return range(board.length).filter((i) => !board[i] && (!drop || board[i + w] !== 0));
  }
  function move(i, player) {
    board[i] = player;
    last = i;
    win = lines.find((line) => line.every((j) => board[j] === player)) || [];
    if (win.length) g.finish(player === 1, player === 1 ? 'You win!' : 'Computer wins');
    else if (!choices().length) g.finish(false, 'Draw');
    else if (player === 1) rival = 0.38;
  }
  function evaluate(i) {
    let value = 0;
    for (const line of lines) {
      if (!line.includes(i)) continue;
      const count = (player) => line.filter((j) => board[j] === player).length;
      const theirs = count(1),
        ours = count(2);
      if (!theirs) value += ours === n - 1 ? 10000 : 3 ** ours;
      if (!ours) value += theirs === n - 1 ? 1000 : 2 ** theirs;
    }
    return value;
  }
  return {
    help: drop
      ? 'Drop a red token by tapping any column. Beat the computer by connecting four tokens horizontally, vertically or diagonally.'
      : 'You are X. Complete a line of three in a single layer or through all three, including diagonals. Each board shows one slice of the cube.',
    tap(x, y) {
      if (rival) return;
      if (drop) {
        const i = choices().find((i) => i % w === Math.floor((x / 480) * w));
        if (i != null) move(i, 1);
      } else {
        const i = zones.findIndex(([cx, cy]) => Math.abs(cx - x) < 32 && Math.abs(cy - y) < 32);
        if (i >= 0 && !board[i]) move(i, 1);
      }
    },
    tick(dt) {
      if (!rival || (rival -= dt) > 0) return false;
      rival = 0;
      const legal = shuffle(choices());
      move(legal.sort((a, b) => evaluate(b) - evaluate(a))[0], 2);
    },
    draw() {
      g.fill(blue);
      if (!drop) {
        g.text('X  vs  O', 361, 301, 37, ivory);
        g.text('Across layers', 361, 366, 20, sky);
        g.text('↘    ↓    ↙', 361, 410, 32, gold);
      } else g.text('▼      ▼      ▼      ▼      ▼      ▼      ▼', 240, 27, 21, gold);
      board.forEach((v, i) => {
        if (drop) {
          const x = (i % 7) * 68 + 36,
            y = Math.floor(i / 7) * 68 + 85;
          g.gem(x, y, win.includes(i) ? 33 : 29, [ink, '#ff5866', gold][v]);
          if (i === last) g.dot(x, y, 5, ivory);
        } else {
          const [x, y] = zones[i];
          if (i % 9 === 1) g.text(['TOP', 'MIDDLE', 'BOTTOM'][Math.floor(i / 9)], x, y - 46, 15, ivory);
          g.tile(x - 32, y - 32, 64, 64, win.includes(i) ? gold : i === last ? sky : ivory);
          if (v) g.text(v === 1 ? 'X' : 'O', x, y + 2, 43, v === 1 ? red : ink);
        }
      });
      g.status(
        rival
          ? 'Computer thinking…'
          : drop
            ? 'Your turn  ·  Drop red to connect four'
            : 'You are X  ·  Connect three across any layer',
      );
    },
  };
}
const zones = range(27).map((i) => [
  55 + (Math.floor(i / 9) % 2) * 240 + (i % 3) * 64,
  62 + Math.floor(i / 18) * 240 + Math.floor((i % 9) / 3) * 64,
]);
const chessPieces = { p: '♟', k: '♚', q: '♛', r: '♜', b: '♝', n: '♞' };
const material = { p: 1, k: 0, q: 9, r: 5, b: 3, n: 3 };
export function chooseChess(position) {
  let best = -Infinity,
    chosen;
  for (const move of shuffle(position.moves({ verbose: true }))) {
    position.move(move);
    const loss = Math.max(0, ...position.moves({ verbose: true }).map((m) => material[m.captured] || 0));
    const evalMove = position.isCheckmate()
      ? 1e5
      : (material[move.captured] || 0) -
        loss +
        (move.promotion ? 8 : 0) +
        (position.isCheck() ? 0.42 : 0) +
        ('cdef'.includes(move.to[0]) ? 0.1 : 0);
    position.undo();
    if (evalMove > best) {
      chosen = move;
      best = evalMove;
    }
  }
  return chosen;
}
function chess(g) {
  const position = new Chess();
  let pick = '',
    choices = [],
    last = '',
    delay = 0,
    promotion = 'q';
  function move(m) {
    const played = position.move(m);
    last = played.san;
    pick = '';
    choices = [];
    if (position.isCheckmate())
      g.finish(
        position.turn() === 'b',
        position.turn() === 'b' ? 'Checkmate! You win' : 'Checkmate. Black wins',
      );
    else if (position.isDraw()) g.finish(false, 'Draw');
    else if (position.turn() === 'b') delay = 0.25;
  }
  return {
    help: 'Play White. Tap a piece, then a marked destination. For castling move your king two squares. To underpromote, use Promote to cycle through queen, rook, bishop and knight before moving a pawn to the final rank.',
    buttons: {
      Undo() {
        if (position.history().length) {
          if (!delay) position.undo();
          position.undo();
          delay = 0;
          choices = [];
          pick = last = '';
        }
      },
      Promote() {
        promotion = 'qrbn'[('qrbn'.indexOf(promotion) + 1) % 4];
      },
    },
    tap(x, y) {
      if (delay) return;
      const square = 'abcdefgh'[Math.floor(x / 60)] + (8 - Math.floor(y / 60));
      const m = choices.find((m) => m.to === square && (!m.promotion || m.promotion === promotion));
      if (m) move(m);
      else {
        pick = square;
        choices = position.moves({ square, verbose: true });
      }
    },
    tick(dt) {
      if (!delay || (delay -= dt) > 0) return false;
      delay = 0;
      move(chooseChess(position));
      g.cue('deal');
    },
    draw() {
      position
        .board()
        .flat()
        .forEach((p, i) => {
          const x = (i % 8) * 60,
            y = Math.floor(i / 8) * 60,
            sq = 'abcdefgh'[i % 8] + (8 - y / 60);
          g.rect(x, y, 60, 60, pick === sq ? gold : (x + y) % 120 ? '#488686' : '#f0d8b0');
          if (p) {
            const sym = chessPieces[p.type];
            if (p.color === 'w')
              for (const [u, v] of directions) g.text(sym, x + 30 + u * 2, y + 32 + v * 2, 46, ink);
            g.text(sym, x + 30, y + 32, 46, p.color === 'w' ? 'white' : ink);
          }
          if (choices.some((m) => m.to === sq)) g.gem(x + 30, y + 30, 10, '#ff7246');
          if (!x) g.text(8 - y / 60, 6, y + 9, 11, ink);
          if (y === 420) g.text(sq[0], x + 53, 471, 11, ink);
        });
      g.status(
        (delay ? 'Black thinking…' : position.isCheck() ? 'Check!' : 'White to move') +
          '  ·  ' +
          (last || '1.') +
          '  ·  Promote ' +
          promotion.toUpperCase(),
      );
    },
  };
}
export function generation(board, n) {
  return board.map((v, i) => {
    const x = i % n,
      y = Math.floor(i / n),
      adj = [];
    for (let r = y - 1; r <= y + 1; r++)
      for (let c = x - 1; c <= x + 1; c++) {
        if (r < 0 || c < 0 || r >= n || c >= n || (x === c && y === r)) continue;
        if (board[r * n + c]) adj.push(board[r * n + c]);
      }
    if (adj.length === 3) return v || (adj.filter((a) => a === 1).length >= 2 ? 1 : 2);
    return adj.length === 2 ? v : 0;
  });
}
function bloom(g) {
  const n = 15;
  let board = Array(n * n).fill(0),
    age = 0,
    delay = 0,
    remaining = 4,
    auto = false;
  for (const i of [18, 34, 47, 48, 49, 91, 92, 106, 107, 168, 169, 170]) {
    board[i] = 1;
    board[224 - i] = 2;
  }
  function evolve() {
    const possible = shuffle(range(225).filter((i) => !board[i] && near(i, n).some((j) => board[j] === 2)));
    for (const j of possible.slice(0, 2)) board[j] = 2;
    board = generation(board, n);
    remaining = 4;
    age++;
    const a = board.filter((v) => v === 1).length,
      b = board.filter((v) => v === 2).length;
    if (age === 24 || !b || !a)
      g.finish(a > b, (a === b ? 'Tie' : a > b ? 'Blue wins!' : 'Red wins') + '  ·  ' + a + ' to ' + b);
  }
  return {
    help: 'Help blue outgrow red over 24 generations. Plant up to four blue cells each turn. Red plants two. A cell with two or three neighbors survives. Exactly three neighbors create a new cell in the majority color. Use Step or let the garden run.',
    buttons: {
      Step: evolve,
      'Run / stop'() {
        auto = !auto;
      },
    },
    tap(x, y) {
      const i = cells(n, x, y);
      if (!board[i] && remaining) {
        board[i] = 1;
        remaining--;
      }
    },
    tick(dt) {
      if (!auto || (delay -= dt) > 0) return false;
      delay = 0.75;
      evolve();
    },
    draw() {
      g.fill();
      board.forEach((v, i) => {
        const x = (i % 15) * 32,
          y = Math.floor(i / 15) * 32;
        g.rect(x + 1, y + 1, 30, 30, '#223550');
        if (v) g.gem(x + 16, y + 16, 14, v === 1 ? sky : '#ff596a');
      });
      g.status(
        'Turn ' +
          age +
          '/24  ·  ' +
          remaining +
          ' seeds  ·  Blue ' +
          board.filter((v) => v === 1).length +
          ' vs ' +
          board.filter((v) => v === 2).length,
      );
    },
  };
}
export const strategy = { cube: (g) => lineup(g, false), drop: (g) => lineup(g, true), chess, bloom };
