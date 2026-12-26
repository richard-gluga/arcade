export function shuffle(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
export function survey(cols, rows, count) {
  const size = cols * rows,
    bombs = new Set(),
    flags = new Set(),
    open = new Set();
  function near(i) {
    const result = [];
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++) {
        const j = i + cols * y + x;
        if (j >= 0 && j < size && (i % cols) + x >= 0 && (i % cols) + x < cols && i !== j) result.push(j);
      }
    return result;
  }
  const value = (i) => near(i).filter((n) => bombs.has(n)).length;
  function clear(i) {
    if (flags.has(i)) return;
    if (!bombs.size) {
      const options = Array.from({ length: size }, (_, j) => j).filter(
        (j) => j !== i && !near(i).includes(j),
      );
      shuffle(options)
        .slice(0, count)
        .forEach((j) => bombs.add(j));
    }
    const queue = open.has(i)
      ? near(i).filter((j) => flags.has(j)).length === value(i)
        ? near(i)
        : []
      : [i];
    while (queue.length) {
      const j = queue.pop();
      if (flags.has(j) || open.has(j)) continue;
      if (bombs.has(j)) return 'lost';
      open.add(j);
      if (!value(j)) queue.push(...near(j));
    }
    if (open.size === size - count) return 'won';
  }
  return { open, flags, bombs, value, clear, size };
}
export function flips(board, i, turn) {
  if (board[i]) return [];
  const result = [];
  for (let dx = -1; dx <= 1; dx++)
    for (let dy = -1; dy <= 1; dy++) {
      if (!dx && !dy) continue;
      const line = [];
      let x = (i % 8) + dx,
        y = Math.floor(i / 8) + dy;
      while (x >= 0 && x < 8 && y >= 0 && y < 8) {
        const j = x + 8 * y;
        if (board[j] !== -turn) {
          if (board[j] === turn) result.push(...line);
          break;
        }
        line.push(j);
        x += dx;
        y += dy;
      }
    }
  return result;
}
export const rank = (c) => c % 13,
  suit = (c) => Math.floor(c / 13),
  red = (c) => suit(c) % 2 === 1;
export function deal(free) {
  const deck = shuffle(Array.from({ length: 52 }, (_, i) => i));
  const columns = Array.from({ length: free ? 8 : 7 }, (_, i) =>
    free ? deck.filter((_, j) => j % 8 === i) : deck.splice(0, i + 1),
  );
  return {
    columns,
    hidden: columns.map((_, i) => (free ? 0 : i)),
    stock: free ? [] : deck,
    waste: [],
    cells: [[], [], [], []],
    home: [[], [], [], []],
    moves: 0,
    free,
  };
}
export const pile = (s, key) =>
  key === 'w' ? s.waste : { t: s.columns, c: s.cells, h: s.home }[key[0]][Number(key[1])];
export function move(state, source, at, target) {
  if (source === target) return false;
  const from = pile(state, source),
    to = pile(state, target),
    card = from[at],
    count = from.length - at;
  const index = Number(source[1]);
  if (card == null || at < 0 || (source[0] === 't' && at < state.hidden[index])) return false;
  const fits = (a, b) => rank(a) + 1 === rank(b) && red(a) !== red(b);
  for (let i = at + 1; i < from.length; i++) if (!fits(from[i], from[i - 1])) return false;
  if (target[0] === 'h') {
    if (count !== 1 || rank(card) !== to.length || suit(card) !== Number(target[1])) return false;
  } else if (target[0] === 'c') {
    if (count !== 1 || to.length || !state.free) return false;
  } else if (target[0] === 't') {
    if (to.length ? !fits(card, to.at(-1)) : !state.free && rank(card) !== 12) return false;
    if (state.free) {
      const spare = state.columns.filter((t) => t !== to && !t.length).length;
      if (count > (1 + state.cells.filter((t) => !t.length).length) * 2 ** spare) return false;
    }
  } else return false;
  to.push(...from.splice(at));
  state.moves++;
  if (source[0] === 't') state.hidden[index] = Math.min(state.hidden[index], Math.max(0, from.length - 1));
  return true;
}
