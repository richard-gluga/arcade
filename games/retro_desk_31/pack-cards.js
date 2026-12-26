import { rank, suit, red as warm, shuffle } from './rules.js';
import { range, ink, ivory, green, red, blue, gold } from './board.js';
const deck = () => shuffle(range(52));
const faces = ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'];
const symbols = '♠♥♦♣';
function table(g) {
  const hits = [];
  function card(id, c, x, y, w = 59, h = 83, lit = false) {
    const color = warm(c) ? red : ink;
    g.tile(x, y, w, h, c == null ? '#338e70' : lit ? gold : ivory);
    if (c === -1) {
      g.rect(x + 6, y + 6, w - 13, h - 13, blue);
      for (let i = 12; i < w - 8; i += 10)
        for (let j = 12; j < h - 8; j += 10) g.dot(x + i, y + j, 2, '#97cbf6');
    } else if (c != null) {
      g.text(faces[rank(c)] + symbols[suit(c)], x + w / 2, y + 15, Math.round(w * 0.38), color, w - 6);
      g.text(symbols[suit(c)], x + w / 2, y + h * 0.67, Math.round(w * 0.59), color);
    }
    hits.push({ id, x, y, w, h });
  }
  return {
    card,
    clear() {
      hits.length = 0;
      g.fill(green);
    },
    tap(x, y, fn) {
      const hit = hits.findLast((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
      if (hit) fn(hit.id);
    },
  };
}
export function tableau(mode) {
  const cards = [];
  function row(n, x, y, gap, step) {
    return range(n).map((i) => {
      cards.push({ x: x + i * gap, y, below: [], step });
      return cards.length - 1;
    });
  }
  if (mode === 'fairway') {
    for (let i = 0; i < 5; i++) row(7, 7, 12 + i * 51, 68, 59);
    cards.slice(0, 28).forEach((c, i) => (c.below = [i + 7]));
  } else if (mode === 'summit') {
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const ids = row(i + 1, 91 - i * 23 + 138 * j, 12 + 66 * i, 46, 45);
        ids.forEach((k, l) => {
          const child = [3 + 2 * j, 9 + 3 * j, 18 + 3 * j][i] + l;
          cards[k].below = [child, child + 1];
        });
      }
    row(10, 22, 210, 46, 45);
  } else {
    for (let i = 0; i < 7; i++)
      row(i + 1, 210 - i * 33, 5 + 44 * i, 66, 58).forEach((k) => {
        if (i < 6) cards[k].below = [k + i + 1, k + i + 2];
      });
  }
  return cards;
}
function patience(g, mode) {
  const pyramid = mode === 'thirteen',
    layout = tableau(mode),
    t = table(g);
  let s = { stock: deck(), waste: [], board: [], pick: null },
    history = [];
  s.board = layout.map(() => s.stock.pop());
  s.waste.push(s.stock.pop());
  const get = (i) => (i === -1 ? s.waste.at(-1) : s.board[i]);
  const open = (i) => get(i) != null && (i === -1 || layout[i].below.every((j) => get(j) == null));
  const remove = (i) => (i === -1 ? s.waste.pop() : (s.board[i] = null));
  const adjacent = (i, j) =>
    pyramid ? rank(get(i)) + rank(get(j)) === 11 : [1, 12].includes(Math.abs(rank(get(i)) - rank(get(j))));
  function possible() {
    const exposed = [-1, ...range(layout.length)].filter(open);
    return pyramid
      ? exposed.some((i) => rank(get(i)) === 12 || exposed.some((j) => i !== j && adjacent(i, j)))
      : exposed.some((i) => i !== -1 && adjacent(i, -1));
  }
  function move(i) {
    const before = structuredClone(s);
    if (i === -2) {
      if (!s.stock.length) return;
      s.waste.push(s.stock.pop());
    } else if (!open(i)) return;
    else if (pyramid) {
      if (rank(get(i)) === 12) remove(i);
      else if (s.pick != null && s.pick !== i && adjacent(s.pick, i)) {
        remove(i);
        remove(s.pick);
      } else {
        s.pick = s.pick === i ? null : i;
        return;
      }
    } else if (i !== -1 && adjacent(i, -1)) s.waste.push(removeCard(i));
    else return;
    s.pick = null;
    history.push(before);
    g.cue('deal');
    if (!s.board.some((x) => x != null)) g.finish(true, 'Table cleared!');
    else if (!s.stock.length && !possible()) g.finish(false, 'No moves left');
  }
  function removeCard(i) {
    const c = get(i);
    remove(i);
    return c;
  }
  const draw = () => move(-2);
  return {
    help:
      (pyramid
        ? 'Tap two exposed cards totaling 13. Kings go alone. Aces count as 1, jacks 11 and queens 12. You may use the face-up discard.'
        : 'Tap an uncovered card one rank above or below the discard. Aces connect to kings and twos.') +
      '\nClear the table before the stock runs out of useful cards. Draw from the blue pile.',
    buttons: {
      Draw: draw,
      Undo: () => {
        if (history.length) s = history.pop();
      },
    },
    keys: { ' ': draw },
    tap: (x, y) => t.tap(x, y, move),
    draw() {
      t.clear();
      layout.forEach(({ x, y, step }, i) => {
        if (get(i) != null)
          t.card(i, mode === 'summit' && !open(i) ? -1 : get(i), x, y, step, step * 1.38, s.pick === i);
      });
      t.card(-2, s.stock.length ? -1 : null, 149, 383);
      t.card(-1, get(-1), 268, 383, 59, 83, s.pick === -1);
      g.text(s.stock.length + ' left', 79, 425, 21);
      g.text(pyramid ? '= 13' : '± 1', 397, 425, 30, gold);
      g.status(
        s.board.filter((c) => c != null).length +
          ' cards left  ·  ' +
          (pyramid ? 'Pair to 13' : 'Play one higher or lower'),
      );
    },
  };
}
function suits(g) {
  const t = table(g),
    stock = deck().filter((c) => rank(c) !== 0);
  let s = { home: [0, 0, 0, 0], piles: range(12).map(() => stock.splice(0, 4)), pick: null },
    history = [];
  function move(i) {
    const src = s.piles[i],
      c = src?.at(-1);
    if (c == null) return;
    const before = structuredClone(s);
    if (s.pick !== null && i !== s.pick) {
      const from = s.piles[s.pick],
        d = from.at(-1);
      if (suit(d) === suit(c) && rank(d) + 1 === rank(c)) src.push(from.pop());
      else {
        s.pick = i;
        return;
      }
    } else if (rank(c) === s.home[suit(c)] + 1) {
      s.home[suit(c)]++;
      src.pop();
    } else {
      s.pick = s.pick == null ? i : null;
      return;
    }
    s.pick = null;
    history.push(before);
    if (s.home.every((v) => v === 12)) g.finish(true, 'Four complete suits!');
  }
  return {
    help: 'Tap an exposed card to send it to its ace automatically if it fits. Otherwise select a top card, then its next higher card of the same suit. Empty spaces stay empty until you redeal.\nRedeal gathers all piles in order and groups them in fours. Move cards to change the order.',
    buttons: {
      Redeal() {
        const flat = s.piles.flat();
        history.push(structuredClone(s));
        s.piles = range(12).map(() => flat.splice(0, 4));
        s.pick = null;
        g.cue('deal');
      },
      Undo() {
        if (history.length) s = history.pop();
      },
    },
    tap: (x, y) => t.tap(x, y, move),
    draw() {
      t.clear();
      s.home.forEach((n, i) => t.card(-1, n + 13 * i, 85 + i * 84, 8));
      s.piles.forEach((p, i) => {
        const x = 8 + (i % 6) * 78,
          y = 106 + Math.floor(i / 6) * 187;
        if (!p.length) t.card(i, null, x, y);
        p.forEach((c, j) =>
          t.card(
            i,
            c,
            x,
            y + j * Math.min(31, 93 / (p.length - 1 || 1)),
            69,
            88,
            s.pick === i && j === p.length - 1,
          ),
        );
      });
      g.status('Build up by suit  ·  ' + s.piles.flat().length + ' remaining');
    },
  };
}
export function count21(hand) {
  let n = hand.reduce((s, c) => s + Math.min(10, rank(c) + 1), 0);
  return n <= 11 && hand.some((c) => rank(c) === 0) ? n + 10 : n;
}
function club(g) {
  const t = table(g);
  let stock = deck(),
    player = [stock.pop(), stock.pop()],
    house = [stock.pop(), stock.pop()],
    reveal = false;
  const hit = () => {
    player.push(stock.pop());
    if (count21(player) >= 21) stand();
  };
  function stand() {
    reveal = true;
    const p = count21(player);
    while (p <= 21 && count21(house) < 17) house.push(stock.pop());
    const h = count21(house);
    const natural = (hand) => count21(hand) === 21 && hand.length === 2;
    const diff = p > 21 ? -1 : h > 21 ? 1 : Number(natural(player)) - Number(natural(house)) || p - h;
    g.finish(diff > 0, (diff > 0 ? 'You win' : diff < 0 ? 'Dealer wins' : 'Push') + '  ·  ' + p + ' to ' + h);
  }
  return {
    help: 'Get closer to 21 than the dealer without going over. Hit draws a card. Stand ends your turn. Aces count as 1 or 11. A two-card 21 beats any other 21. Dealer stands on 17.',
    buttons: { Hit: hit, Stand: stand },
    keys: { h: hit, s: stand },
    draw() {
      t.clear();
      function hand(cards, y, title) {
        const gap = Math.min(82, 390 / (cards.length - 1));
        g.text(title, 240, y - 20, 23, gold);
        cards.forEach((c, i) => t.card(i, c, 201 + (i - (cards.length - 1) / 2) * gap, y, 77, 107));
      }
      hand(reveal ? house : [house[0], -1], 54, 'DEALER' + (reveal ? '  ·  ' + count21(house) : ''));
      g.text('C L U B   ♠   2 1', 240, 235, 34, '#91cfac');
      hand(player, 331, 'YOUR HAND  ·  ' + count21(player));
      g.status('You have ' + count21(player) + '  ·  Hit or stand?');
    },
  };
}
export const cards = {
  fairway: (g) => patience(g, 'fairway'),
  summit: (g) => patience(g, 'summit'),
  thirteen: (g) => patience(g, 'thirteen'),
  suits,
  twentyone: club,
};
