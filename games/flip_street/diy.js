import { btn, ic, art } from './ui.js';
import { jobs, colors } from './economy.js';
import { cue } from './audio.js';

const shuffle = (items) => {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[j], items[i]] = [items[i], items[j]];
  }
  return items;
};
const count = (document) => document.getElementById('workCount');
export function task(job, color, side, show, complete) {
  const title = side ? 'Repair a neighbor’s fence' : jobs[job][0];
  const begin = (help, board, total) => {
    show(
      'diy',
      title,
      `<p>${help}</p>${board}<p>${side ? 'Finish to earn $4,000 in 5 days.' : 'Materials and holding costs are charged on completion.'}</p>`,
      '<strong id="workCount">0 / ' + total + '</strong>',
    );
  };
  let done = 0;
  function progress(n, max) {
    done = n;
    count(document).textContent = n + ' / ' + max;
    if (n === max) complete();
  }
  if (!side && [1, 8, 12].includes(job)) {
    // Every puzzle is a shuffled inventory of the pieces required by the blueprint.
    const target = shuffle(Array.from({ length: 12 }, (_, i) => i % 4));
    let pieces;
    do pieces = shuffle([...target]);
    while (pieces.every((x, i) => x === target[i]));
    const icons = ['◆', '●', '✦', '▲'];
    const mark = (k) => '<i class="samplePiece tone' + k + '">' + icons[k] + '</i>';
    begin(
      'Recreate the pattern. Select two tiles to swap them. A check marks each correct tile.',
      '<div class="blueprint">' +
        target.map(mark).join('') +
        '</div><div class="mosaic">' +
        pieces.map((n, i) => btn('nail', mark(n), 'piece', i, false, 'Swap tile ' + (i + 1))).join('') +
        '</div>',
      12,
    );
    const nodes = Array.from(document.querySelectorAll('.piece'));
    const markCorrect = () => {
      nodes.forEach((b, i) => b.classList.toggle('placed', pieces[i] === target[i]));
      progress(pieces.filter((x, i) => x === target[i]).length, 12);
    };
    let first;
    markCorrect();
    return {
      strike(i, b) {
        if (first === undefined) {
          first = i;
          b.classList.add('current');
          return;
        }
        nodes[first].classList.remove('current');
        [pieces[first], pieces[i]] = [pieces[i], pieces[first]];
        nodes[first].innerHTML = mark(pieces[first]);
        b.innerHTML = mark(pieces[i]);
        first = undefined;
        cue('work');
        markCorrect();
      },
    };
  }
  if (!side && [2, 10, 13].includes(job)) {
    // The scrambled grid was made with the same switches the player has.
    const plus = (i) =>
      [i, i - 3, i + 3, ...(i % 3 ? [i - 1] : []), ...(i % 3 < 2 ? [i + 1] : [])].filter(
        (n) => n >= 0 && n < 9,
      );
    const lit = Array(9).fill(true),
      toggle = (i) => plus(i).forEach((k) => (lit[k] = !lit[k]));
    const moves = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, job === 13 ? 5 : 3);
    moves.forEach(toggle);
    begin(
      'Light all nine windows. Tapping a window switches it and the windows directly above, below and beside it.',
      '<div class="litGrid">' +
        lit.map((v, i) => btn('nail', '<i></i>', 'pane', i, false, 'Window ' + (i + 1))).join('') +
        '</div>',
      9,
    );
    const nodes = Array.from(document.querySelectorAll('.pane'));
    function refresh() {
      nodes.forEach((b, i) => {
        b.classList.toggle('lit', lit[i]);
        b.setAttribute('aria-pressed', String(lit[i]));
      });
      progress(lit.filter(Boolean).length, 9);
    }
    refresh();
    return {
      strike(i) {
        toggle(i);
        cue('tap');
        refresh();
      },
    };
  }
  if (!side && [7, 11, 14].includes(job)) {
    // A continuous route with two fixed endpoints. Rotate elbows and straight sections.
    const size = 12;
    const rows = [0, 1, 2];
    const route = rows.flatMap((_, y) => Array.from({ length: 4 }, (_, i) => y * 4 + (y % 2 ? 3 - i : i)));
    if (Math.random() > 0.5) route.splice(0, size, 0, 4, 8, 9, 5, 1, 2, 3, 7, 6, 10, 11);
    const ends = Array.from({ length: size }, () => []);
    const direction = (offset) => ({ '-4': 0, 1: 1, 4: 2, '-1': 3 })[offset];
    route.forEach((a, i) => {
      ends[a] = [direction((route[i - 1] ?? -1) - a), direction((route[i + 1] ?? 12) - a)];
    });
    const cells = ends.map(([a, b]) => {
      const turn = Math.floor(Math.random() * 4);
      return [(a + turn) % 4, (b + turn) % 4];
    });
    while (cells[0].includes(3)) cells[0] = cells[0].map((d) => (d + 1) % 4);
    const diagram = (i) =>
      `<svg viewBox="0 0 64 64" aria-hidden="true">${cells[i].map((d) => `<path d="M32 32V0" stroke="currentColor" stroke-width="10" transform="rotate(${d * 90} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="8" fill="currentColor"/></svg>`;
    begin(
      'Tap to turn the pieces. Connect the left inlet to the right outlet through all 12 tiles.',
      `<div class="pipes">${cells.map((_, i) => btn('nail', diagram(i), 'pipe', i, false, 'Rotate tile ' + (i + 1))).join('')}</div>`,
      size,
    );
    const check = () => {
      let pos = 0,
        enter = 3;
      const seen = new Set();
      while (!seen.has(pos) && cells[pos]?.includes(enter)) {
        seen.add(pos);
        const exit = cells[pos].find((d) => d !== enter);
        const next = pos + [-4, 1, 4, -1][exit];
        if ((exit === 1 && pos % 4 === 3) || (exit === 3 && pos % 4 === 0)) {
          if (pos !== 11 || exit !== 1) seen.delete(pos);
          break;
        }
        if (seen.size === size) {
          seen.delete(pos);
          break;
        }
        pos = next;
        enter = (exit + 2) % 4;
      }
      document.querySelectorAll('.pipe').forEach((b, i) => b.classList.toggle('flow', seen.has(i)));
      progress(seen.size, size);
    };
    check();
    return {
      strike(i, b) {
        cells[i] = cells[i].map((d) => (d + 1) % 4);
        b.innerHTML = diagram(i);
        cue('tap');
        check();
      },
    };
  }
  if (!side && [6, 9].includes(job)) {
    const cards = shuffle([0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]);
    begin(
      'Match six pairs of supply cards. Tap two at a time to reveal them.',
      `<div class="wood cards">${cards.map((_, i) => btn('nail', ic('hammer'), 'tile', i, false, 'Supply ' + (i + 1))).join('')}</div>`,
      6,
    );
    let first, second;
    return {
      strike(i, b) {
        if (second) {
          [first, second].forEach((el) => {
            el.innerHTML = ic('hammer');
            el.classList.remove('turned');
          });
          first = second = null;
        }
        if (b === first) return;
        b.innerHTML = art(cards[i]);
        b.classList.add('turned');
        cue('tap');
        if (!first) {
          first = b;
          return;
        }
        if (cards[+first.dataset.i] === cards[i]) {
          first.classList.add('hit');
          b.classList.add('hit');
          first = null;
          cue('coin');
          progress(done + 1, 6);
        } else second = b;
      },
    };
  }
  const paint = !side && [3, 4].includes(job),
    yard = !side && [0, 5].includes(job);
  const total = paint ? 20 : side || yard ? 12 : 8;
  const goal =
    job === 0 ? 'Remove the debris in order, from 1 to 12.' : 'Plant the garden in order, from 1 to 12.';
  const points = shuffle(Array.from({ length: total }, (_, i) => i + 1));
  begin(
    paint ? 'Drag or tap to cover every board.' : yard ? goal : 'Tap each raised nail to hammer it flush.',
    `<div class="wood ${paint ? 'painting' : yard ? 'garden' : ''}" style="--dye:${paint ? colors[color] : '#cf9559'}">${points.map((n, i) => btn('nail', paint ? '' : yard ? n : '<i></i>', 'plank', i, false, yard ? 'Patch ' + n : (paint ? 'Paint board ' : 'Hammer nail ') + (i + 1))).join('')}</div>`,
    total,
  );
  return {
    paint,
    strike(i, b) {
      if (yard) {
        if (points[i] !== done + 1) {
          cue('tap');
          return;
        }
        b.innerHTML = ic(job === 5 ? 'star' : 'check');
      }
      b.classList.add('hit');
      cue(paint ? 'tap' : yard ? 'coin' : 'hammer');
      progress(done + 1, total);
    },
  };
}
