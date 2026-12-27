import { sfx, bell } from './audio.js';
import { wrap, marks } from './puzzles.js';
import { board, disc, label, point, repeat } from './instruments.js';

export function figure(scarf = '#ed3933', hat = true) {
  return `<path d="M-30 48L-24 7Q-18 -4 0 -4T24 7L30 48Z" fill="#0c1422" stroke="#526485" stroke-width="2"/>
    <path d="M-15 -29Q-16 -3 0 2Q16 -3 15 -29Z" fill="#9e7154"/>
    <path d="M-18 -19Q-24 -47 0 -46T18 -19L0 -12Z" fill="#121827"/>
    ${hat ? '<path d="M-32 -25L-18 -30L-14 -47L12 -47L19 -30L31 -26L30 -23H-32Z" fill="#0d1422" stroke="#dba86c" stroke-width="1.4"/>' : ''}
    <path d="M-19 -6L16 -10L20 0L-5 5L-18 22L-39 16L-22 14L-11 3Z" fill="${scarf}"/>`;
}

export function scope({ field, controls, say, tally, on, done }) {
  let x = 215,
    y = 232,
    focus = 18,
    lock = 0;
  const target = { x: 370, y: 305 };
  const svg = board(
    field,
    500,
    500,
    `
    <defs><clipPath id="glass"><circle cx="250" cy="250" r="218"/></clipPath></defs>
    ${disc(250, 250, 241, '#071420', 'url(#brass)', 10)}
    <g clip-path="url(#glass)">
      <g id="scopeView">
        <image href="./assets/montmartre.webp" x="-250" y="-150" width="1200" height="675"/>
        <g transform="translate(124 295) scale(.85)">${figure('#55bccc', false)}</g>
        <g transform="translate(292 341) scale(.72)">${figure('#e5ae52')}</g>
        <g transform="translate(${target.x} ${target.y}) scale(.95)">${figure()}</g>
      </g>
    </g>
    ${repeat(60, (i) => `<path d="M250 33v${i % 5 ? 7 : 17}" transform="rotate(${6 * i} 250 250)" stroke="#fff3bd" stroke-width="2"/>`)}
    <path d="M30 250H212M288 250H470M250 32V212M250 288V468" stroke="#ffefb8" stroke-width="2"/>
    ${disc(250, 250, 37, 'none', '#fff5c9', 2)}
    ${disc(250, 250, 3, '#fff', 'none')}
    <circle id="lock" cx="250" cy="250" r="41" fill="none" stroke="#8cffdf" stroke-width="6" stroke-dasharray="0 260"/>
  `,
  );
  const view = svg.querySelector('#scopeView'),
    ring = svg.querySelector('#lock');
  controls.innerHTML =
    '<label>Focus <input type="range" min="0" max="100" value="18" aria-label="Focus"></label>';
  const knob = controls.querySelector('input');
  on(knob, 'input', () => {
    focus = +knob.value;
  });
  let last;
  on(svg, 'pointerdown', (e) => {
    last = point(svg, e);
    svg.setPointerCapture(e.pointerId);
  });
  on(svg, 'pointermove', (e) => {
    if (!svg.hasPointerCapture(e.pointerId)) return;
    const p = point(svg, e);
    x += last.x - p.x;
    y += last.y - p.y;
    last = p;
  });
  on(svg, 'pointerup', (e) => {
    const p = point(svg, e);
    if (Math.hypot(p.x - 250 + x - target.x, p.y - 250 + y - target.y) < 50) {
      x = target.x;
      y = target.y;
    }
  });
  say('Drag the skyline to centre the red scarf. Adjust focus.');
  return {
    tick(dt) {
      x = Math.max(10, Math.min(550, x));
      y = Math.max(100, Math.min(355, y));
      view.setAttribute('transform', `translate(${250 - x} ${250 - y})`);
      const error = Math.abs(focus - 72);
      view.style.filter = 'blur(' + Math.max(0, (error - 5) / 15) + 'px)';
      const aimed = Math.hypot(x - target.x, y - target.y) < 36;
      lock = aimed && error < 10 ? lock + dt : 0;
      ring.setAttribute('stroke-dasharray', lock * 400 + ' 260');
      tally(aimed ? (lock ? 'Locked' : 'Focus ' + (focus < 72 ? '→' : '←')) : 'Find the Fox');
      if (lock > 0.64) {
        sfx('spot');
        done();
      }
    },
    key(k, d) {
      if (d !== undefined) {
        x += [-18, 0, 18, 0][d];
        y += [0, -18, 0, 18][d];
      } else if (k === '+' || k === '=' || k === '-') {
        knob.value = focus + (k === '-' ? -5 : 5);
        focus = +knob.value;
      } else return false;
    },
    hint: () => 'Tap the red scarf on the right, then focus near 70%. Arrows aim and + / − focus.',
  };
}

export function rubbing({ field, say, tally, on, done }) {
  const svg = board(
    field,
    520,
    310,
    `
    <rect x="15" y="18" width="490" height="274" rx="24" fill="url(#enamel)" stroke="url(#brass)" stroke-width="13"/>
    ${label(260, 85, 'PARIS    ✦    MÉRIDIEN', 29)}
    ${label(260, 162, '☀   →   ♜   →   ☾', 55)}
    ${label(260, 228, 'SAINTE-CHAPELLE', 23)}
    ${repeat(60, (i) => `<rect class="dust" x="${27 + (i % 10) * 47}" y="${26 + Math.floor(i / 10) * 43}" width="48" height="45" fill="#ac8255" opacity="${0.8 + ((i * 13) % 19) / 100}"/>`)}`,
  );
  say('Wipe the dust off the plaque.');
  const dust = Array.from(svg.querySelectorAll('.dust'));
  let win = 0;
  function wipe(p) {
    for (const [i, piece] of dust.entries()) {
      if (Math.hypot(51 + (i % 10) * 47 - p.x, 48 + Math.floor(i / 10) * 43 - p.y) < 69) piece.remove();
    }
    const count = dust.filter((el) => el.isConnected).length;
    tally(Math.min(100, Math.round((60 - count) * 2)) + '%');
    if (count <= 10 && !win) {
      dust.forEach((el) => el.remove());
      win = 1.2;
      sfx('spot');
    }
  }
  on(svg, 'pointerdown', (e) => {
    svg.setPointerCapture(e.pointerId);
    wipe(point(svg, e));
  });
  on(svg, 'pointermove', (e) => {
    if (svg.hasPointerCapture(e.pointerId)) wipe(point(svg, e));
  });
  return {
    tick(dt) {
      if (win && (win -= dt) <= 0) done();
    },
    key(k) {
      if (k !== ' ' && k !== 'enter') return false;
      const i = dust.findIndex((el) => el.isConnected);
      if (i >= 0) wipe({ x: 51 + (i % 10) * 47, y: 48 + Math.floor(i / 10) * 43 });
    },
    hint: () => 'Swipe across the brass, or hold Space to brush.',
  };
}

export function forgery({ field, say, tally, on, done }) {
  const clues = [
    [0.18, 0.21, '☾'],
    [0.73, 0.34, '♛'],
    [0.45, 0.78, '✦'],
  ];
  const found = new Set();
  let win = 0,
    x = 0.5,
    y = 0.5;
  field.innerHTML = `<div class="gallery">${['Original', 'Forgery']
    .map(
      (name, i) => `<div class="canvas">
    <img src="./assets/seine.webp" alt="${name} of the Seine" draggable="false">
    ${i ? clues.map(([a, b, m]) => `<span style="left:${100 * a}%;top:${100 * b}%">${m}</span>`).join('') : ''}
    <b>${name}</b><i></i></div>`,
    )
    .join('')}</div>`;
  const pictures = Array.from(field.querySelectorAll('.canvas'));
  say('Compare the paintings. Photograph three added symbols.');
  tally('0 / 3');
  function aim(a, b) {
    x = Math.max(0, Math.min(1, a));
    y = Math.max(0, Math.min(1, b));
    for (const p of pictures) {
      const frame = p.querySelector('i');
      frame.style.left = x * 100 + '%';
      frame.style.top = y * 100 + '%';
    }
  }
  function snap() {
    const idx = clues.findIndex(([a, b]) => Math.hypot(x - a, (y - b) * 0.64) < 0.085);
    if (idx < 0) {
      sfx('trivia_miss');
      return;
    }
    found.add(idx);
    pictures[1].querySelectorAll('span')[idx].classList.add('exposed');
    sfx('spot');
    tally(found.size + ' / 3');
    if (found.size === 3) win = 0.55;
  }
  for (const pic of pictures) {
    function move(e) {
      const r = pic.getBoundingClientRect();
      aim((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    }
    on(pic, 'pointermove', move);
    on(pic, 'click', (e) => {
      move(e);
      snap();
    });
  }
  aim(x, y);
  return {
    key(k, d) {
      if (d !== undefined) aim(x + [-0.04, 0, 0.04, 0][d], y + [0, -0.04, 0, 0.04][d]);
      else if (k === ' ' || k === 'enter') snap();
      else return false;
    },
    tick(dt) {
      if (win && (win -= dt) <= 0) done();
    },
    hint: () => 'Find a crescent, crown and star. Tap or use arrows and Space.',
  };
}

export function bells({ field, say, tally, controls, on, done }) {
  const notes = [0, 2, 1, 3, 2];
  const tones = ['#7cd1fe', '#f7bd55', '#f28f86', '#74dbbc'];
  const svg = board(
    field,
    580,
    350,
    `
    <rect x="10" y="10" width="560" height="328" rx="60" fill="url(#enamel)" stroke="url(#brass)" stroke-width="6"/>
    <path d="M18 63H562" stroke="url(#brass)" stroke-width="12"/>
    ${repeat(
      4,
      (i) => `<g class="bell" data-note="${i}" transform="translate(${92 + i * 132} 62)">
      <rect x="-62" y="-23" width="124" height="277" fill="transparent"/>
      <g class="swing">${disc(0, 158, 14, tones[i])}
      <path d="M0 0V45" stroke="#efcf79" stroke-width="8"/>
      <path d="M-55 150Q-30 128-33 80Q-33 42 0 39Q33 42 33 80Q30 128 55 150Z" fill="url(#brass)" stroke="#ffdf9d" stroke-width="3"/>
      <path d="M-48 139H48" stroke="${tones[i]}" stroke-width="7"/>
      ${label(0, 97, marks[i], 35, '#31222a')}</g>${label(0, 215, i + 1, 27, tones[i])}</g>`,
    )}
    ${repeat(notes.length, (i) => disc(222 + i * 34, 310, 8))}`,
  );
  const group = Array.from(svg.querySelectorAll('.bell'));
  const pips = svg.querySelectorAll(':scope > circle');
  controls.innerHTML = '<button class="btn-secondary">↻ Replay</button>';
  let cursor = 0,
    index = 0,
    wait = 0.52,
    played = 0,
    active = -1,
    fade = 0,
    win = 0;
  function ring(n) {
    group.forEach((el, i) => el.classList.toggle('ringing', i === n));
    active = n;
    fade = 0.39;
    bell(n);
  }
  function listen() {
    played = 0;
    wait = 0.52;
    index = 0;
    pips.forEach((p) => p.setAttribute('fill', '#0c1925'));
    say('Watch and listen to the abbey bells.');
    tally('Listen');
  }
  listen();
  function strike(n) {
    if (wait || win) return;
    ring(n);
    if (n !== notes[index]) {
      say('Try that note again.');
      sfx('trivia_miss');
      return;
    }
    pips[index].setAttribute('fill', tones[n]);
    tally(++index + ' / 5');
    say('Repeat the chimes.');
    if (index === 5) win = 0.65;
  }
  on(controls.firstChild, 'click', listen);
  group.forEach((el, i) => on(el, 'click', () => strike(i)));
  return {
    tick(dt) {
      if (active >= 0 && (fade -= dt) <= 0) {
        group[active].classList.remove('ringing');
        active = -1;
      }
      if (win && (win -= dt) <= 0) return done();
      if (wait && (wait -= dt) <= 0) {
        if (played < notes.length) {
          ring(notes[played++]);
          wait = 0.73;
        } else {
          wait = 0;
          tally('0 / 5');
          say('Your turn. Tap the bells in order.');
        }
      }
    },
    key(k, d) {
      if (d !== undefined) {
        cursor = wrap(cursor + (d === 0 || d === 1 ? -1 : 1), 4);
        group.forEach((el, i) =>
          el.querySelector('rect').setAttribute('stroke', cursor === i ? '#ffdf90' : 'none'),
        );
      } else if (k === 'enter' || k === ' ') strike(cursor);
      else if (k === 'r') listen();
      else if (+k >= 1 && +k <= 4) strike(+k - 1);
      else return false;
    },
    hint: () => 'From left to right use 1, 3, 2, 4, 3. Press R to replay.',
  };
}

export function books({ field, say, tally, on, done }) {
  const levels = [-2, 1, 2, -1, 2],
    colors = ['#9f3741', '#224f71', '#2e715d', '#b46a36', '#673e68'];
  let selected = 0,
    drag = null,
    win = 0;
  const svg = board(
    field,
    540,
    440,
    `
    <rect x="8" y="9" width="524" height="420" rx="9" fill="#231b20" stroke="url(#brass)" stroke-width="10"/>
    ${repeat(
      5,
      (i) => `<g data-book="${i}">
      <rect x="-46" y="-139" width="92" height="278" rx="7" fill="${colors[i]}" stroke="#190e0c" stroke-width="4"/>
      ${repeat(4, (j) => `<path d="M-43 ${[-114, -102, 102, 114][j]}h86" stroke="url(#brass)" stroke-width="6"/>`)}
      ${label(0, -72, ['I', 'II', 'III', 'IV', 'V'][i], 28)}
      ${label(0, 70, marks[i], 35)}<path d="M-48 0H48" stroke="#f1c362" stroke-width="10"/>
      ${disc(0, 0, 15)}</g>`,
    )}
    <path d="M10 204L35 220L10 236ZM530 204L505 220L530 236Z" fill="#fff4cb"/>`,
  );
  const spines = Array.from(svg.querySelectorAll('[data-book]'));
  say('Slide the books to make one gold chain between the arrows.');
  function draw() {
    spines.forEach((b, i) => {
      b.setAttribute('transform', `translate(${78 + i * 96} ${220 + levels[i] * 33})`);
      b.querySelector('rect').setAttribute('stroke', selected === i ? '#ffe39a' : '#190e0c');
      b.querySelector('circle').setAttribute('fill', levels[i] ? '#172232' : '#ffdf84');
    });
    tally(levels.filter((l) => !l).length + ' / 5');
    if (levels.every((l) => !l) && !win) {
      win = 1;
      sfx('stamp');
      spines.forEach((b, i) =>
        b.animate([{ translate: '0' }, { translate: (i < 2 ? -270 : 320) + 'px 0' }], {
          duration: 920,
          fill: 'forwards',
        }),
      );
    }
  }
  draw();
  function move(level) {
    levels[selected] = Math.max(-2, Math.min(2, level));
    sfx('puzzle_tick');
    draw();
  }
  on(svg, 'pointerdown', (e) => {
    const b = e.target.closest('[data-book]');
    if (!b || win) return;
    selected = +b.dataset.book;
    drag = { y: point(svg, e).y, level: levels[selected], moved: false };
    svg.setPointerCapture(e.pointerId);
    draw();
  });
  on(svg, 'pointermove', (e) => {
    if (!drag || win) return;
    const delta = Math.round((point(svg, e).y - drag.y) / 33);
    if (delta) drag.moved = true;
    if (drag.level + delta !== levels[selected]) move(drag.level + delta);
  });
  on(svg, 'pointerup', () => {
    if (drag && !drag.moved) move(wrap(levels[selected] + 3, 5) - 2);
    drag = null;
  });
  on(svg, 'pointercancel', () => {
    drag = null;
  });
  return {
    tick(dt) {
      if (win && (win -= dt) <= 0) done();
    },
    key(k, d) {
      if (d === undefined || win) return false;
      if (d % 2) move(levels[selected] + d - 2);
      else {
        selected = wrap(selected + d - 1, 5);
        draw();
      }
    },
    hint: () => 'Centre every gold link. Use ← → to pick a book and ↑ ↓ to slide.',
  };
}
