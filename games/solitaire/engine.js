// Classic Solitaire — Pure Klondike Rules Engine (Windows sol.exe faithful)

import { MAX_SCORE, MAX_TIME_SEC, MIN_VEGAS, MAX_VEGAS } from './progress.js';

export const SUITS = Object.freeze(['spades', 'hearts', 'clubs', 'diamonds']);
export const SUIT_SYMBOLS = Object.freeze(['♠', '♥', '♣', '♦']);
export const RANK_LABELS = Object.freeze(['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']);

export const suitOf = card => Math.floor(card / 13); // 0=S, 1=H, 2=C, 3=D
export const rankOf = card => (card % 13) + 1; // 1=A .. 13=K
export const isRed = card => {
  const s = suitOf(card);
  return s === 1 || s === 3;
};
export const colorOf = card => (isRed(card) ? 1 : 0);

// Deterministic PRNG (Mulberry32) so Replay Deal reproduces the exact shuffle
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed() {
  return (Math.floor(Math.random() * 2_147_483_646) + 1) | 0;
}

export function shuffledDeck(seed) {
  const deck = Array.from({ length: 52 }, (_, i) => i);
  const rng = mulberry32(seed);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}

export function createDeal({
  seed = randomSeed(),
  drawCount = 1,
  scoring = 'standard',
  timed = true,
  vegasStart = 0,
} = {}) {
  const cleanSeed = Math.max(1, Math.min(2_147_483_647, Math.trunc(seed) || 1));
  const cleanDraw = drawCount === 3 ? 3 : 1;
  const cleanScoring = scoring === 'vegas' || scoring === 'none' ? scoring : 'standard';
  const deck = shuffledDeck(cleanSeed);

  const tableau = [[], [], [], [], [], [], []];
  let idx = 0;
  for (let col = 0; col < 7; col++) {
    for (let row = 0; row <= col; row++) {
      tableau[col].push({ card: deck[idx++], faceUp: row === col });
    }
  }
  // Remaining 24 cards form the stock (top of stock is end of array)
  const stock = deck.slice(idx);

  let initialScore = 0;
  if (cleanScoring === 'vegas') {
    initialScore = Math.max(MIN_VEGAS, Math.min(MAX_VEGAS, Math.trunc(vegasStart) - 52));
  }

  return {
    seed: cleanSeed,
    drawCount: cleanDraw,
    scoring: cleanScoring,
    timed: Boolean(timed),
    started: false,
    won: false,
    score: initialScore,
    timeBonus: 0,
    elapsedSec: 0,
    moves: 0,
    recycles: 0,
    wasteShown: 0,
    stock,
    waste: [],
    foundations: [[], [], [], []],
    tableau,
    undoStack: [],
  };
}

export function serializeDeal(game) {
  if (!game) return null;
  const encodeCol = col => col.map(e => (e.faceUp ? e.card + 64 : e.card));
  return {
    seed: game.seed,
    drawCount: game.drawCount,
    scoring: game.scoring,
    timed: Boolean(game.timed),
    started: Boolean(game.started),
    won: Boolean(game.won),
    score: Math.max(MIN_VEGAS, Math.min(MAX_VEGAS, Math.trunc(game.score) || 0)),
    elapsedSec: Math.max(0, Math.min(MAX_TIME_SEC, Math.trunc(game.elapsedSec) || 0)),
    moves: Math.max(0, Math.min(100_000, Math.trunc(game.moves) || 0)),
    recycles: Math.max(0, Math.min(10_000, Math.trunc(game.recycles) || 0)),
    wasteShown: Math.max(0, Math.min(3, Math.min(game.waste.length, Math.trunc(game.wasteShown) || 0))),
    stock: game.stock.slice(),
    waste: game.waste.slice(),
    f0: game.foundations[0].slice(),
    f1: game.foundations[1].slice(),
    f2: game.foundations[2].slice(),
    f3: game.foundations[3].slice(),
    t0: encodeCol(game.tableau[0]),
    t1: encodeCol(game.tableau[1]),
    t2: encodeCol(game.tableau[2]),
    t3: encodeCol(game.tableau[3]),
    t4: encodeCol(game.tableau[4]),
    t5: encodeCol(game.tableau[5]),
    t6: encodeCol(game.tableau[6]),
  };
}

export function deserializeDeal(d) {
  if (!d) return null;
  const decodeCol = arr => arr.map(v => (v >= 64 ? { card: v - 64, faceUp: true } : { card: v, faceUp: false }));
  return {
    seed: d.seed,
    drawCount: d.drawCount,
    scoring: d.scoring,
    timed: Boolean(d.timed),
    started: Boolean(d.started),
    won: Boolean(d.won),
    score: d.score,
    timeBonus: 0,
    elapsedSec: d.elapsedSec,
    moves: d.moves,
    recycles: d.recycles,
    wasteShown: Math.min(d.wasteShown, d.waste.length),
    stock: d.stock.slice(),
    waste: d.waste.slice(),
    foundations: [d.f0.slice(), d.f1.slice(), d.f2.slice(), d.f3.slice()],
    tableau: [
      decodeCol(d.t0),
      decodeCol(d.t1),
      decodeCol(d.t2),
      decodeCol(d.t3),
      decodeCol(d.t4),
      decodeCol(d.t5),
      decodeCol(d.t6),
    ],
    undoStack: [],
  };
}

function captureUndoSnapshot(game) {
  return {
    stock: game.stock.slice(),
    waste: game.waste.slice(),
    wasteShown: game.wasteShown,
    foundations: game.foundations.map(f => f.slice()),
    tableau: game.tableau.map(col => col.map(e => ({ card: e.card, faceUp: e.faceUp }))),
    score: game.score,
    moves: game.moves,
    recycles: game.recycles,
    started: game.started,
    won: game.won,
    timeBonus: game.timeBonus,
  };
}

function pushUndo(game) {
  game.undoStack.push(captureUndoSnapshot(game));
  if (game.undoStack.length > 250) game.undoStack.shift();
}

export function undoMove(game) {
  if (!game || game.won || game.undoStack.length === 0) return false;
  const snap = game.undoStack.pop();
  game.stock = snap.stock;
  game.waste = snap.waste;
  game.wasteShown = snap.wasteShown;
  game.foundations = snap.foundations;
  game.tableau = snap.tableau;
  game.score = snap.score;
  game.moves = snap.moves;
  game.recycles = snap.recycles;
  game.started = snap.started;
  game.won = snap.won;
  game.timeBonus = snap.timeBonus;
  return true;
}

function applyScore(game, delta) {
  if (game.scoring === 'none') {
    game.score = 0;
    return;
  }
  if (game.scoring === 'standard') {
    game.score = Math.max(0, Math.min(MAX_SCORE, game.score + delta));
  } else if (game.scoring === 'vegas') {
    game.score = Math.max(MIN_VEGAS, Math.min(MAX_VEGAS, game.score + delta));
  }
}

export function canRecycleStock(game) {
  if (!game || game.won || game.stock.length > 0 || game.waste.length === 0) return false;
  if (game.scoring === 'vegas') {
    // Vegas Draw 1: 1 pass (0 recycles). Vegas Draw 3: 3 passes (2 recycles).
    const maxRecycles = game.drawCount === 3 ? 2 : 0;
    return game.recycles < maxRecycles;
  }
  return true;
}

export function drawFromStock(game) {
  if (!game || game.won) return { ok: false, kind: 'none' };

  if (game.stock.length > 0) {
    pushUndo(game);
    const n = Math.min(game.drawCount, game.stock.length);
    const drawn = [];
    for (let i = 0; i < n; i++) {
      const card = game.stock.pop();
      game.waste.push(card);
      drawn.push(card);
    }
    game.wasteShown = n;
    game.started = true;
    game.moves++;
    return { ok: true, kind: 'draw', cards: drawn };
  }

  if (game.waste.length === 0) {
    return { ok: false, kind: 'empty' };
  }

  if (!canRecycleStock(game)) {
    return { ok: false, kind: 'vegas_limit' };
  }

  pushUndo(game);
  while (game.waste.length > 0) {
    game.stock.push(game.waste.pop());
  }
  game.wasteShown = 0;
  game.recycles++;
  game.started = true;
  game.moves++;

  if (game.scoring === 'standard') {
    if (game.drawCount === 1) {
      applyScore(game, -100);
    } else if (game.drawCount === 3 && game.recycles >= 3) {
      // Exact Windows sol.exe rule: -20 points on the 4th and subsequent passes
      applyScore(game, -20);
    }
  }

  return { ok: true, kind: 'recycle', recycles: game.recycles };
}

export function canPlaceOnFoundation(game, card, fIndex) {
  if (fIndex < 0 || fIndex > 3) return false;
  const pile = game.foundations[fIndex];
  if (pile.length === 0) return rankOf(card) === 1;
  const top = pile[pile.length - 1];
  return suitOf(card) === suitOf(top) && rankOf(card) === rankOf(top) + 1;
}

export function findFoundationForCard(game, card) {
  for (let i = 0; i < 4; i++) {
    if (canPlaceOnFoundation(game, card, i)) return i;
  }
  return -1;
}

export function canPlaceOnTableau(game, leadCard, tIndex) {
  if (tIndex < 0 || tIndex > 6) return false;
  const col = game.tableau[tIndex];
  if (col.length === 0) return rankOf(leadCard) === 13;
  const top = col[col.length - 1];
  if (!top.faceUp) return false;
  return colorOf(leadCard) !== colorOf(top.card) && rankOf(leadCard) === rankOf(top.card) - 1;
}

export function getMovableCards(game, source) {
  if (!game || !source) return null;
  if (source.zone === 'waste') {
    if (game.waste.length === 0) return null;
    return [game.waste[game.waste.length - 1]];
  }
  if (source.zone === 'foundation') {
    const pile = game.foundations[source.pile];
    if (!pile || pile.length === 0) return null;
    return [pile[pile.length - 1]];
  }
  if (source.zone === 'tableau') {
    const col = game.tableau[source.pile];
    if (!col || source.index < 0 || source.index >= col.length) return null;
    if (!col[source.index].faceUp) return null;
    return col.slice(source.index).map(e => e.card);
  }
  return null;
}

export function canMove(game, source, target) {
  if (!game || game.won || !source || !target) return false;
  if (source.zone === target.zone && source.pile === target.pile) return false;
  const cards = getMovableCards(game, source);
  if (!cards || cards.length === 0) return false;

  if (target.zone === 'foundation') {
    if (cards.length !== 1) return false;
    return canPlaceOnFoundation(game, cards[0], target.pile);
  }
  if (target.zone === 'tableau') {
    return canPlaceOnTableau(game, cards[0], target.pile);
  }
  return false;
}

export function computeTimeBonus(elapsedSec) {
  return Math.floor(700_000 / Math.max(30, elapsedSec));
}

export function isWon(game) {
  return !!game && game.foundations.every(f => f.length === 13);
}

export function executeMove(game, source, target) {
  if (!canMove(game, source, target)) return { ok: false };

  pushUndo(game);
  const cards = getMovableCards(game, source);
  let flippedCard = null;

  // Remove from source
  if (source.zone === 'waste') {
    game.waste.pop();
    game.wasteShown = Math.max(0, game.wasteShown - 1);
    if (game.wasteShown === 0 && game.waste.length > 0) game.wasteShown = 1;
  } else if (source.zone === 'foundation') {
    game.foundations[source.pile].pop();
  } else if (source.zone === 'tableau') {
    const col = game.tableau[source.pile];
    col.splice(source.index);
    if (col.length > 0 && !col[col.length - 1].faceUp) {
      col[col.length - 1].faceUp = true;
      flippedCard = col[col.length - 1].card;
    }
  }

  // Place onto target
  if (target.zone === 'foundation') {
    game.foundations[target.pile].push(cards[0]);
  } else if (target.zone === 'tableau') {
    const col = game.tableau[target.pile];
    for (const card of cards) col.push({ card, faceUp: true });
  }

  // Classic Windows Klondike scoring rules
  if (game.scoring === 'standard') {
    if (source.zone === 'waste' && target.zone === 'tableau') applyScore(game, 5);
    else if (source.zone === 'waste' && target.zone === 'foundation') applyScore(game, 10);
    else if (source.zone === 'tableau' && target.zone === 'foundation') applyScore(game, 10);
    else if (source.zone === 'foundation' && target.zone === 'tableau') applyScore(game, -15);
    if (flippedCard !== null) applyScore(game, 5);
  } else if (game.scoring === 'vegas') {
    if (target.zone === 'foundation' && source.zone !== 'foundation') applyScore(game, 5);
    else if (source.zone === 'foundation' && target.zone === 'tableau') applyScore(game, -5);
  }

  game.started = true;
  game.moves++;

  let wonNow = false;
  if (isWon(game)) {
    game.won = true;
    wonNow = true;
    if (game.scoring === 'standard' && game.timed) {
      const bonus = computeTimeBonus(game.elapsedSec);
      game.timeBonus = bonus;
      applyScore(game, bonus);
    }
  }

  return {
    ok: true,
    cards,
    source,
    target,
    flippedCard,
    won: wonNow,
    toFoundation: target.zone === 'foundation',
  };
}

export function tickSecond(game) {
  if (!game || !game.started || game.won) return false;
  game.elapsedSec = Math.min(MAX_TIME_SEC, game.elapsedSec + 1);
  if (game.timed && game.scoring === 'standard' && game.elapsedSec % 10 === 0) {
    applyScore(game, -2);
    return true;
  }
  return false;
}

export function canAutoComplete(game) {
  if (!game || game.won) return false;
  if (game.stock.length > 0) return false;
  if (game.waste.length > 1) return false;
  for (let col = 0; col < 7; col++) {
    for (const entry of game.tableau[col]) {
      if (!entry.faceUp) return false;
    }
  }
  return true;
}

export function nextAutoCompleteStep(game) {
  if (!game || game.won) return null;
  let best = null;

  // Pick lowest-rank eligible card from waste or tableau tops to feed foundations cleanly
  if (game.waste.length > 0) {
    const card = game.waste[game.waste.length - 1];
    const fi = findFoundationForCard(game, card);
    if (fi >= 0) {
      best = {
        rank: rankOf(card),
        card,
        source: { zone: 'waste', pile: 0, index: game.waste.length - 1 },
        target: { zone: 'foundation', pile: fi },
      };
    }
  }

  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    if (stack.length === 0) continue;
    const top = stack[stack.length - 1];
    if (!top.faceUp) continue;
    const fi = findFoundationForCard(game, top.card);
    if (fi >= 0) {
      const r = rankOf(top.card);
      if (!best || r < best.rank) {
        best = {
          rank: r,
          card: top.card,
          source: { zone: 'tableau', pile: col, index: stack.length - 1 },
          target: { zone: 'foundation', pile: fi },
        };
      }
    }
  }

  if (!best) return null;
  const result = executeMove(game, best.source, best.target);
  return result.ok ? { ...result, card: best.card } : null;
}

export function autoMoveCardToFoundation(game, source) {
  const cards = getMovableCards(game, source);
  if (!cards || cards.length !== 1) return { ok: false };
  const fi = findFoundationForCard(game, cards[0]);
  if (fi < 0) return { ok: false };
  return executeMove(game, source, { zone: 'foundation', pile: fi });
}

export function findHint(game) {
  if (!game || game.won) return null;

  // 1. Any Ace or Two directly to Foundation
  if (game.waste.length > 0) {
    const c = game.waste[game.waste.length - 1];
    const fi = findFoundationForCard(game, c);
    if (fi >= 0 && rankOf(c) <= 2) {
      return {
        kind: 'move',
        source: { zone: 'waste', pile: 0, index: game.waste.length - 1 },
        target: { zone: 'foundation', pile: fi },
      };
    }
  }
  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    if (stack.length === 0) continue;
    const top = stack[stack.length - 1];
    const fi = findFoundationForCard(game, top.card);
    if (fi >= 0 && rankOf(top.card) <= 2) {
      return {
        kind: 'move',
        source: { zone: 'tableau', pile: col, index: stack.length - 1 },
        target: { zone: 'foundation', pile: fi },
      };
    }
  }

  // 2. Tableau stack move that exposes a face-down card (or frees an empty column for a useful King)
  const hasWaitingKing =
    (game.waste.length > 0 && rankOf(game.waste[game.waste.length - 1]) === 13) ||
    game.tableau.some(col => {
      const idx = col.findIndex(e => e.faceUp);
      return idx > 0 && rankOf(col[idx].card) === 13;
    });

  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    const firstUp = stack.findIndex(e => e.faceUp);
    if (firstUp < 0) continue;
    const lead = stack[firstUp].card;
    const uncoversDown = firstUp > 0;

    for (let dst = 0; dst < 7; dst++) {
      if (dst === col) continue;
      if (!canPlaceOnTableau(game, lead, dst)) continue;
      // Don't bounce a King from base of one column to another empty column
      if (firstUp === 0 && game.tableau[dst].length === 0) continue;
      // Prefer moving whole face-up run if it uncovers a face-down card OR frees column for a waiting King
      if (uncoversDown || (firstUp === 0 && hasWaitingKing)) {
        return {
          kind: 'move',
          source: { zone: 'tableau', pile: col, index: firstUp },
          target: { zone: 'tableau', pile: dst },
        };
      }
    }
  }

  // 3. Any card to Foundation (rank 3..K)
  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    if (stack.length === 0) continue;
    const top = stack[stack.length - 1];
    const fi = findFoundationForCard(game, top.card);
    if (fi >= 0) {
      return {
        kind: 'move',
        source: { zone: 'tableau', pile: col, index: stack.length - 1 },
        target: { zone: 'foundation', pile: fi },
      };
    }
  }
  if (game.waste.length > 0) {
    const c = game.waste[game.waste.length - 1];
    const fi = findFoundationForCard(game, c);
    if (fi >= 0) {
      return {
        kind: 'move',
        source: { zone: 'waste', pile: 0, index: game.waste.length - 1 },
        target: { zone: 'foundation', pile: fi },
      };
    }
  }

  // 4. Waste card to Tableau
  if (game.waste.length > 0) {
    const c = game.waste[game.waste.length - 1];
    for (let dst = 0; dst < 7; dst++) {
      if (canPlaceOnTableau(game, c, dst)) {
        return {
          kind: 'move',
          source: { zone: 'waste', pile: 0, index: game.waste.length - 1 },
          target: { zone: 'tableau', pile: dst },
        };
      }
    }
  }

  // 5. Partial face-up split that enables an immediate foundation move on the card beneath
  for (let col = 0; col < 7; col++) {
    const stack = game.tableau[col];
    const firstUp = stack.findIndex(e => e.faceUp);
    if (firstUp < 0) continue;
    for (let idx = firstUp + 1; idx < stack.length; idx++) {
      const beneath = stack[idx - 1].card;
      if (findFoundationForCard(game, beneath) < 0) continue;
      for (let dst = 0; dst < 7; dst++) {
        if (dst === col) continue;
        if (canPlaceOnTableau(game, stack[idx].card, dst)) {
          return {
            kind: 'move',
            source: { zone: 'tableau', pile: col, index: idx },
            target: { zone: 'tableau', pile: dst },
          };
        }
      }
    }
  }

  // 6. Stock draw or recycle
  if (game.stock.length > 0) return { kind: 'stock' };
  if (canRecycleStock(game)) return { kind: 'recycle' };

  return null;
}

// Helper for QA & deterministic unit testing: builds a legal 52-card deal 1 move away from victory!
export function createNearlyWonDeal({ drawCount = 1, scoring = 'standard', timed = true } = {}) {
  const foundations = [
    Array.from({ length: 13 }, (_, r) => r), // Spades A..K
    Array.from({ length: 13 }, (_, r) => 13 + r), // Hearts A..K
    Array.from({ length: 13 }, (_, r) => 26 + r), // Clubs A..K
    Array.from({ length: 12 }, (_, r) => 39 + r), // Diamonds A..Q (K of Diamonds left on tableau!)
  ];
  const kingOfDiamonds = 51;
  return {
    seed: 777777,
    drawCount: drawCount === 3 ? 3 : 1,
    scoring,
    timed: Boolean(timed),
    started: true,
    won: false,
    score: scoring === 'vegas' ? 203 : scoring === 'none' ? 0 : 620,
    timeBonus: 0,
    elapsedSec: 65,
    moves: 98,
    recycles: 0,
    wasteShown: 0,
    stock: [],
    waste: [],
    foundations,
    tableau: [[{ card: kingOfDiamonds, faceUp: true }], [], [], [], [], [], []],
    undoStack: [],
  };
}
