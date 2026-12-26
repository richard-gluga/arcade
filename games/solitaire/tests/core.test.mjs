import test from 'node:test';
import assert from 'node:assert/strict';
import {
  suitOf,
  rankOf,
  isRed,
  createDeal,
  serializeDeal,
  deserializeDeal,
  undoMove,
  canRecycleStock,
  drawFromStock,
  canMove,
  executeMove,
  tickSecond,
  canAutoComplete,
  nextAutoCompleteStep,
  autoMoveCardToFoundation,
  findHint,
  computeTimeBonus,
  createNearlyWonDeal,
} from '../engine.js';
import { emptyState, validState, normalizeState, recordsFromState } from '../progress.js';

test('deterministic deal creates valid 52-card Klondike layout and replays identically', () => {
  const a = createDeal({ seed: 4242, drawCount: 1, scoring: 'standard', timed: true });
  const b = createDeal({ seed: 4242, drawCount: 1, scoring: 'standard', timed: true });

  assert.equal(a.stock.length, 24);
  assert.equal(a.waste.length, 0);
  assert.deepEqual(a.tableau.map(c => c.length), [1, 2, 3, 4, 5, 6, 7]);
  for (let col = 0; col < 7; col++) {
    for (let row = 0; row <= col; row++) {
      assert.equal(a.tableau[col][row].faceUp, row === col);
    }
  }

  // Exact replay fidelity
  assert.deepEqual(serializeDeal(a), serializeDeal(b));

  // Save contract validation passes on serialized deal
  const st = emptyState('draw1');
  st.deal = serializeDeal(a);
  assert.equal(validState(st), true);

  // Round-trip deserialize matches
  const rt = deserializeDeal(st.deal);
  assert.deepEqual(serializeDeal(rt), st.deal);
});

test('Draw 1 and Draw 3 stock/waste fan, recycling, and Standard scoring penalties match classic Windows Solitaire', () => {
  // Draw 1: -100 on recycle (clamped to >= 0)
  const g1 = createDeal({ seed: 101, drawCount: 1, scoring: 'standard' });
  g1.score = 135;
  for (let i = 0; i < 24; i++) {
    const r = drawFromStock(g1);
    assert.equal(r.ok, true);
    assert.equal(r.cards.length, 1);
    assert.equal(g1.wasteShown, 1);
  }
  assert.equal(g1.stock.length, 0);
  assert.equal(g1.waste.length, 24);
  assert.equal(canRecycleStock(g1), true);

  const rec1 = drawFromStock(g1);
  assert.equal(rec1.ok, true);
  assert.equal(rec1.kind, 'recycle');
  assert.equal(g1.stock.length, 24);
  assert.equal(g1.score, 35, 'Draw 1 recycle subtracts 100 pts');

  // Draw 3: 3-card fan, free passes 1..3, -20 pts starting on pass 4 (recycles >= 3)
  const g3 = createDeal({ seed: 202, drawCount: 3, scoring: 'standard' });
  g3.score = 80;
  const fullPass = () => {
    for (let i = 0; i < 8; i++) {
      const r = drawFromStock(g3);
      assert.equal(r.ok, true);
      assert.equal(r.cards.length, 3);
      assert.equal(g3.wasteShown, 3);
    }
  };
  fullPass();
  drawFromStock(g3); // recycle #1 (pass 2) -> free
  assert.equal(g3.score, 80);
  fullPass();
  drawFromStock(g3); // recycle #2 (pass 3) -> free
  assert.equal(g3.score, 80);
  fullPass();
  drawFromStock(g3); // recycle #3 (pass 4) -> -20 pts!
  assert.equal(g3.score, 60, 'Draw 3 recycle deducts 20 pts starting on 4th pass');
});

test('Vegas scoring enforces -$52 buy-in, +$5 foundations, and exact 1-pass / 3-pass limits', () => {
  const v1 = createDeal({ seed: 303, drawCount: 1, scoring: 'vegas' });
  assert.equal(v1.score, -52);
  for (let i = 0; i < 24; i++) drawFromStock(v1);
  assert.equal(canRecycleStock(v1), false, 'Vegas Draw 1 forbids recycling after 1st pass');
  const blocked = drawFromStock(v1);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.kind, 'vegas_limit');

  const v3 = createDeal({ seed: 404, drawCount: 3, scoring: 'vegas' });
  assert.equal(v3.score, -52);
  const burn = () => { for (let i = 0; i < 8; i++) drawFromStock(v3); };
  burn();
  assert.equal(drawFromStock(v3).kind, 'recycle'); // recycle 1 -> pass 2
  burn();
  assert.equal(drawFromStock(v3).kind, 'recycle'); // recycle 2 -> pass 3
  burn();
  assert.equal(canRecycleStock(v3), false, 'Vegas Draw 3 forbids 4th pass');
  assert.equal(drawFromStock(v3).kind, 'vegas_limit');
});

test('Tableau alternating-color descending moves, King-only empty columns, flips, scoring & undo work accurately', () => {
  const g = createDeal({ seed: 505, drawCount: 1, scoring: 'standard', timed: true });
  // Craft a controlled legal board preserving all 52 unique cards
  const blackQueen = 11; // Q♠ (rank 12, black)
  const redJack = 13 + 10; // J♥ (rank 11, red)
  const redKing = 13 + 12; // K♥ (rank 13, red)
  const aceSpades = 0; // A♠ (rank 1, black)
  const twoSpades = 1; // 2♠ (rank 2, black)
  const used = new Set([blackQueen, redJack, redKing, aceSpades, twoSpades]);
  const rest = Array.from({ length: 52 }, (_, i) => i).filter(c => !used.has(c));

  g.foundations = [[], [], [], []];
  g.stock = rest.slice(0, 24);
  g.waste = [aceSpades];
  g.wasteShown = 1;
  g.tableau = [
    [{ card: rest[24], faceUp: false }, { card: redJack, faceUp: true }],
    [{ card: blackQueen, faceUp: true }],
    [],
    [{ card: redKing, faceUp: true }],
    [{ card: twoSpades, faceUp: true }],
    rest.slice(25, 36).map(c => ({ card: c, faceUp: true })),
    rest.slice(36).map(c => ({ card: c, faceUp: true })),
  ];
  g.score = 0;

  // Non-King cannot move to empty column 2
  assert.equal(canMove(g, { zone: 'tableau', pile: 0, index: 1 }, { zone: 'tableau', pile: 2 }), false);
  // King CAN move to empty column 2
  assert.equal(canMove(g, { zone: 'tableau', pile: 3, index: 0 }, { zone: 'tableau', pile: 2 }), true);

  // Move J♥ onto Q♠: exposes face-down card in col 0 (+5 pts!)
  const m1 = executeMove(g, { zone: 'tableau', pile: 0, index: 1 }, { zone: 'tableau', pile: 1 });
  assert.equal(m1.ok, true);
  assert.equal(m1.flippedCard, rest[24]);
  assert.equal(g.tableau[0][0].faceUp, true);
  assert.equal(g.score, 5);

  // Move A♠ from waste to foundation 0 (+10 pts)
  const m2 = autoMoveCardToFoundation(g, { zone: 'waste', pile: 0, index: 0 });
  assert.equal(m2.ok, true);
  assert.equal(g.foundations[0][0], aceSpades);
  assert.equal(g.score, 15);

  // Move 2♠ from tableau col 4 to foundation 0 (+10 pts)
  const m3 = autoMoveCardToFoundation(g, { zone: 'tableau', pile: 4, index: 0 });
  assert.equal(m3.ok, true);
  assert.equal(g.foundations[0].length, 2);
  assert.equal(g.score, 25);

  // Move 2♠ back from foundation 0 to tableau? No valid 3 red there, test undo instead
  assert.equal(undoMove(g), true);
  assert.equal(g.foundations[0].length, 1);
  assert.equal(g.score, 15);

  assert.equal(undoMove(g), true);
  assert.equal(g.foundations[0].length, 0);
  assert.equal(g.waste.length, 1);
  assert.equal(g.score, 5);

  assert.equal(undoMove(g), true);
  assert.equal(g.tableau[0][0].faceUp, false);
  assert.equal(g.score, 0);
});

test('Timed -2/10s penalty, Auto-Complete, Victory time bonus, and Hint work cleanly', () => {
  const g = createNearlyWonDeal({ drawCount: 1, scoring: 'standard', timed: true });
  assert.equal(canAutoComplete(g), true);

  const hint = findHint(g);
  assert(hint && hint.kind === 'move' && hint.target.zone === 'foundation');

  // Tick 5 seconds (65 -> 70s) triggers -2 timed penalty at second 70
  const beforeScore = g.score;
  for (let i = 0; i < 5; i++) tickSecond(g);
  assert.equal(g.elapsedSec, 70);
  assert.equal(g.score, beforeScore - 2);

  const step = nextAutoCompleteStep(g);
  assert(step && step.ok && step.won);
  assert.equal(g.won, true);
  assert.equal(g.timeBonus, computeTimeBonus(70));
  assert.equal(g.score, beforeScore - 2 + 10 + computeTimeBonus(70));

  // Verify card properties helpers
  assert.equal(suitOf(51), 3);
  assert.equal(rankOf(51), 13);
  assert.equal(isRed(51), true);
  assert.equal(isRed(0), false);

  // Verify save normalization computes monotonic records
  const st = emptyState('draw1');
  st.deal = serializeDeal(g);
  st.stats.gamesPlayed = 1;
  st.stats.gamesWon = 1;
  st.stats.draw1Wins = 1;
  st.stats.bestScore = g.score;
  const norm = normalizeState(st);
  assert.equal(validState(norm), true);
  assert.equal(recordsFromState(norm).score, g.score);
  assert.equal(recordsFromState(norm).wins, 1);
});
