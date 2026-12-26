import { env, el, btn, toolbar, select, blocked, message, top } from './ui.js';
import { deal, rank, suit, red, pile, move, survey, flips } from './rules.js';
import { score, leaderboard, checkpoint } from './platform.js';
import { cue } from './audio.js';
function gameMenu(a, reset, items = []) {
  a.menubar({
    Game: [
      ['New game', reset, 'F2'],
      ...items,
      null,
      ['Leaderboard…', leaderboard],
      ['Sound…', env.volume],
      ['Exit', () => a.close()],
    ],
  });
  a.key = (e) => {
    if (e.key === 'F2') {
      e.preventDefault();
      reset();
    }
  };
}
function finish(a, won, caption) {
  a.finished = true;
  cue(won ? 'win' : 'lose');
  message(a.title, caption + '\n\nChoose New to play again.');
}
function mines(a) {
  a.instructions =
    'Chart every safe tile. Each number counts mines in the eight surrounding squares. Right-click to mark a flag, or switch to Flag mode. Click a number again to clear its neighbours when you have marked enough flags. One sonar scan uncovers a safe tile per game.';
  const sizes = { Cove: [9, 9, 10], Bay: [16, 16, 40], Ocean: [30, 16, 99] };
  let state,
    flag = false,
    time = 0,
    mode = 'Cove',
    started = false;
  const row = toolbar(a.body, [['New', reset]]);
  row.append(
    select(Object.keys(sizes), (v) => {
      mode = v;
      reset();
    }),
  );
  const toggle = btn('⚑ Flag', () => {
    flag = !flag;
    toggle.classList.toggle('chosen', flag);
  });
  const scan = btn('Sonar', () => {
    const i = Array.from({ length: state.size }, (_, i) => i).find(
      (i) => !state.open.has(i) && !state.bombs.has(i) && !state.flags.has(i),
    );
    if (i != null && !a.finished) {
      scan.disabled = true;
      reveal(i, false);
    }
  });
  row.append(toggle, scan);
  const panel = el('div', 'survey fill'),
    grid = el('div', 'minegrid'),
    stats = el('div', 'footer');
  panel.append(grid);
  a.body.append(panel, stats);
  function reset() {
    checkpoint();
    a.finished = false;
    time = 0;
    flag = false;
    started = false;
    scan.disabled = false;
    toggle.classList.remove('chosen');
    state = survey(...sizes[mode]);
    grid.replaceChildren();
    grid.style.setProperty('--cols', sizes[mode][0]);
    for (let i = 0; i < state.size; i++) {
      const cell = btn('', () => reveal(i, flag), 'tile');
      cell.setAttribute('aria-label', 'Tile ' + (i + 1));
      cell.oncontextmenu = (e) => {
        e.preventDefault();
        reveal(i, true);
      };
      grid.append(cell);
    }
    paint();
  }
  function status() {
    stats.textContent =
      (a.finished ? 'Final survey' : mode) +
      '   •   ' +
      state.open.size +
      ' clear   •   ' +
      (sizes[mode][2] - state.flags.size) +
      ' flags   •   ' +
      time +
      ' s';
  }
  function paint() {
    [...grid.children].forEach((cell, i) => {
      const open = state.open.has(i),
        mine = a.finished && state.bombs.has(i),
        value = state.value(i);
      cell.classList.toggle('clear', open);
      cell.classList.toggle('mine', mine);
      cell.textContent = mine ? '✹' : state.flags.has(i) ? '⚑' : open && value ? value : '';
      cell.style.color = open
        ? ['', '#045abc', '#03754c', '#ad153e', '#4a2489', '#901005', '#00626c', '#111', '#555'][value]
        : '#941234';
    });
    status();
  }
  function reveal(i, mark) {
    if (a.finished) return;
    if (mark) {
      if (state.open.has(i)) return;
      if (state.flags.has(i)) state.flags.delete(i);
      else state.flags.add(i);
      cue('flag');
    } else {
      const result = state.clear(i);
      started = !!state.bombs.size;
      score('mines', state.open.size, result === 'won', !!result);
      if (result)
        finish(
          a,
          result === 'won',
          result === 'won'
            ? 'All waters charted!'
            : 'Mine struck. ' + state.open.size + ' safe tiles surveyed.',
        );
      else cue();
    }
    paint();
  }
  const timer = setInterval(() => {
    if (started && !blocked() && !a.finished && top() === a) {
      time++;
      status();
    }
  }, 1000);
  a.dispose = () => clearInterval(timer);
  gameMenu(a, reset);
  reset();
}
function reversi(a) {
  let board, turn, history;
  const row = toolbar(a.body, [
    ['New', reset],
    ['Undo', undo],
  ]);
  const variant = select(['Computer', 'Two players'], reset);
  row.append(variant);
  const surface = el('div', 'discSurface fill'),
    grid = el('div', 'discs'),
    status = el('div', 'footer');
  surface.append(grid);
  a.body.append(surface, status);
  a.instructions =
    'Black starts. Place a disc on a marked square to bracket and flip an unbroken line of opposing discs. A side without moves passes. The most discs at the end wins. Only computer games count toward records.';
  const options = () => board.map((_, i) => i).filter((i) => flips(board, i, turn).length);
  function reset() {
    checkpoint();
    a.finished = false;
    history = [];
    board = Array(64).fill(0);
    board[27] = board[36] = -1;
    board[28] = board[35] = turn = 1;
    render();
  }
  function undo() {
    if (!a.finished && history.length) {
      [board, turn] = history.pop();
      render();
    }
  }
  function play(i) {
    if (a.finished || !flips(board, i, turn).length) return;
    history.push([board.slice(), turn]);
    cue('deal');
    do {
      for (const j of [i, ...flips(board, i, turn)]) board[j] = turn;
      turn = -turn;
      if (!options().length) turn = -turn;
      const black = board.filter((c) => c === 1).length,
        white = board.filter((c) => c === -1).length,
        done = !options().length;
      if (variant.selectedIndex === 0) score('reversi', black, done && black > white, done);
      if (done) {
        finish(
          a,
          black > white,
          (black === white ? 'Draw' : black > white ? 'Black wins' : 'White wins') +
            ' · ' +
            black +
            ' to ' +
            white,
        );
        break;
      }
      const weight = (j) =>
        flips(board, j, turn).length +
        ([0, 7, 56, 63].includes(j) ? 100 : [9, 14, 49, 54].includes(j) ? -12 : 0);
      i = options().sort((x, y) => weight(y) - weight(x))[0];
    } while (turn === -1 && !variant.selectedIndex);
    render();
  }
  function render() {
    grid.replaceChildren();
    board.forEach((c, i) => {
      const node = btn('', () => play(i), 'disc');
      node.dataset.face = c;
      node.disabled = !flips(board, i, turn).length;
      node.setAttribute('aria-label', 'ABCDEFGH'[i % 8] + (1 + Math.floor(i / 8)));
      grid.append(node);
    });
    status.textContent =
      'Black ' +
      board.filter((c) => c === 1).length +
      '    •    White ' +
      board.filter((c) => c === -1).length +
      '    •    ' +
      (a.finished ? 'Game over' : turn === 1 ? 'Black to play' : 'White to play');
  }
  gameMenu(a, reset);
  reset();
}
function cards(a) {
  const free = a.id === 'freecell',
    suits = '♠♥♣♦',
    table = el('div', 'table fill'),
    board = el('div', 'board'),
    footer = el('div', 'footer');
  let state,
    selected,
    history,
    draw = 1,
    drag;
  a.instructions =
    (free
      ? 'Use the four free cells for temporary storage. Sequence moves require enough spare cells and columns.'
      : 'Click the stock to draw. Click the empty stock to recycle. Only kings can start an empty column.') +
    ' Build columns downward in alternating colours. Build each suit up from ace in the four foundations. Click a card and its target, drag a run, or double-click to send one home. Orbit automatically sends available low cards home.';
  const row = toolbar(a.body, [
    ['New', reset],
    ['Undo', undo],
    ['Orbit', orbit],
    ['Hint', hint],
  ]);
  if (!free)
    row.append(
      select(['Draw 1', 'Draw 3'], (v) => {
        draw = Number(v.at(-1));
        reset();
      }),
    );
  table.append(board);
  a.body.append(table, footer);
  board.style.setProperty('--count', free ? 8 : 7);
  function reset() {
    checkpoint();
    state = deal(free);
    history = [];
    selected = null;
    a.finished = false;
    render();
  }
  function remember(previous) {
    history.push(previous);
    if (history.length > 160) history.shift();
  }
  function undo() {
    if (!a.finished && history.length) {
      state = history.pop();
      selected = null;
      render();
    }
  }
  const homes = ['h0', 'h1', 'h2', 'h3'],
    left = free ? ['c0', 'c1', 'c2', 'c3'] : ['w'],
    cols = Array.from({ length: free ? 8 : 7 }, (_, i) => 't' + i);
  function settle() {
    selected = null;
    const total = state.home.reduce((n, p) => n + p.length, 0);
    score(a.id, total, total === 52, total === 52);
    if (total === 52) finish(a, true, 'All four constellations complete in ' + state.moves + ' moves!');
    else cue('deal');
    render();
  }
  function attempt(src, index, dest) {
    const before = structuredClone(state);
    if (!move(state, src, index, dest)) return false;
    remember(before);
    settle();
    return true;
  }
  function orbit() {
    if (a.finished) return;
    const before = structuredClone(state);
    let changed;
    do {
      changed = false;
      for (const key of [...cols, ...left]) {
        const src = pile(state, key),
          c = src.at(-1);
        if (c != null && move(state, key, src.length - 1, 'h' + suit(c))) changed = true;
      }
    } while (changed);
    if (state.moves !== before.moves) {
      remember(before);
      settle();
    } else footer.textContent = 'No cards can go home yet.';
  }
  function hint() {
    if (a.finished) return;
    for (const dest of [...homes, ...cols, ...(free ? left : [])])
      for (const src of [...left, ...cols]) {
        const pileSrc = pile(state, src);
        for (let i = 0; i < pileSrc.length; i++) {
          if (!i && src[0] === 't' && dest[0] === 't' && !pile(state, dest).length) continue;
          if (move(structuredClone(state), src, i, dest)) {
            selected = [src, i];
            render();
            board.querySelector('[data-key="' + dest + '"]').classList.add('target');
            footer.textContent = 'Move the highlighted card to the gold outline.';
            return;
          }
        }
      }
    footer.textContent = free ? 'No move found. Try Undo.' : 'Draw from the stock or undo a move.';
  }
  function drawCards() {
    if (a.finished) return;
    remember(structuredClone(state));
    state.moves++;
    if (state.stock.length)
      for (let i = 0; i < draw && state.stock.length; i++) state.waste.push(state.stock.pop());
    else state.stock = state.waste.splice(0).reverse();
    selected = null;
    cue('deal');
    render();
  }
  function choose(key, index, auto) {
    if (a.finished) return;
    const list = pile(state, key),
      card = list[index];
    if (auto && card !== undefined && attempt(key, index, 'h' + suit(card))) return;
    if (selected && attempt(...selected, key)) return;
    if (card === undefined || (selected?.[0] === key && selected[1] === index)) selected = null;
    else selected = [key, index];
    mark();
  }
  function mark() {
    for (const node of board.querySelectorAll('.card'))
      node.classList.toggle(
        'marked',
        !!selected &&
          node.parentNode.dataset.key === selected[0] &&
          Number(node.dataset.index) >= selected[1],
      );
  }
  function stack(key) {
    const node = el('div', 'pile');
    node.dataset.key = key;
    const list = pile(state, key),
      col = key.startsWith('t'),
      covered = col ? state.hidden[Number(key[1])] : 0;
    const blank = btn(
      key.startsWith('h') ? suits[key[1]] : key.startsWith('c') ? '◇' : '',
      () => choose(key, -1),
      'slot',
    );
    blank.setAttribute('aria-label', key);
    node.append(blank);
    for (let i = col ? 0 : list.length - 1; i >= 0 && i < list.length; i++) {
      const c = list[i],
        hidden = i < covered,
        code = ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'][rank(c)] + suits[suit(c)];
      const card = btn(
        '',
        (e) => choose(key, i, e.detail === 2),
        'card' + (hidden ? ' back' : red(c) ? ' red' : ''),
      );
      card.disabled = hidden;
      card.dataset.index = i;
      if (!hidden) {
        card.append(el('b', '', code), el('strong', '', suits[suit(c)]), el('b', '', code));
        card.setAttribute('aria-label', code);
      }
      if (col)
        card.style.marginTop = 'calc(var(--step) * ' + (i <= covered ? i * 0.52 : i - covered * 0.48) + ')';
      card.onpointerdown = (e) => {
        if (a.finished || hidden || e.button) return;
        drag = [key, i, e.clientX, e.clientY];
        card.setPointerCapture(e.pointerId);
      };
      card.onpointermove = (e) => {
        if (!drag || !card.hasPointerCapture(e.pointerId)) return;
        const [, j, x, y] = drag;
        for (const n of node.querySelectorAll('.card'))
          if (Number(n.dataset.index) >= j) {
            n.style.translate = e.clientX - x + 'px ' + (e.clientY - y) + 'px';
            n.style.zIndex = 5;
            n.style.pointerEvents = 'none';
          }
      };
      card.onlostpointercapture = () => {
        if (drag) {
          drag = null;
          render();
        }
      };
      card.onpointerup = (e) => {
        if (!drag) return;
        const [from, j, x, y] = drag;
        drag = null;
        const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('.pile')?.dataset.key;
        if (Math.hypot(e.clientX - x, e.clientY - y) > 6 && target && target !== from) {
          if (!attempt(from, j, target)) render();
        } else
          for (const n of node.querySelectorAll('.card')) {
            n.style.translate = '';
            n.style.zIndex = '';
            n.style.pointerEvents = '';
          }
      };
      node.append(card);
    }
    return node;
  }
  function render() {
    board.replaceChildren();
    if (!free) {
      const stock = btn(
        state.stock.length ? '' : '↻',
        drawCards,
        'slot stock' + (state.stock.length ? ' back' : ''),
      );
      stock.setAttribute('aria-label', 'Draw cards');
      board.append(stock, stack('w'), el('div'));
    } else for (const k of left) board.append(stack(k));
    for (const k of [...homes, ...cols]) board.append(stack(k));
    mark();
    footer.textContent =
      state.moves +
      ' moves    •    ' +
      state.home.flat().length +
      ' / 52 home' +
      (free ? '' : '    •    ' + state.stock.length + ' in stock');
  }
  gameMenu(a, reset, [
    ['Undo', undo],
    ['Orbit', orbit],
    ['Hint', hint],
  ]);
  reset();
}
export const games = {
  mines: [442, 530, mines],
  reversi: [520, 632, reversi],
  solitaire: [825, 670, cards],
  freecell: [885, 680, cards],
};
