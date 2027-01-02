import { stamp, corners, rivet } from './engraving.js';
import { sfx, bell } from './audio.js';
import { wrap, marks } from './puzzles.js';
import { board, disc, label, point, repeat } from './instruments.js';

export function figure(scarf = '#ed3933', hat = true, coat = '#172439') {
  return `<path d="M-31 48L-26 8Q-23 -2 -12 -3L0 4L11 -4Q24 -2 26 8L32 48Z" fill="${coat}" stroke="#495b72" stroke-width="2"/>
    <path d="M-23 2L-9 -9L0 7L11 -9L21 4L12 7L16 11L0 37L-16 10L-11 6Z" fill="#34455d"/>
    <path d="M-31 48L-22 16L-19 48M19 48L22 16L30 48M-10 3L0 39L11 3Z" fill="#091522"/>
    <path d="M-14 -28Q-16 -13 -8 -5L3 1L13 -6L17 -14L14 -26Z" fill="#b97958"/>
    <path d="M2 -18L7 -10H3L4 -7H10L5 -5L6 -1L13 -6L17 -17Z" fill="#ffc088"/>
    <path d="M-16 -11Q-26 -47 0 -46T18 -19L12 -20L10 -16L-5 -16L-13 -6Z" fill="#1a1623"/>
    <path d="M6 -18H12L7 -16ZM-10 -17H-2L-6 -15Z" fill="#ffe6ad"/>
    ${hat ? '<path d="M-32 -25L-18 -30L-14 -47Q2 -43 13 -47L19 -30L31 -26L30 -23Q0 -18 -32 -23Z" fill="#0d1422" stroke="#dba86c" stroke-width="1.4"/><path d="M-18 -32Q1 -28 18 -32L17 -37Q0 -34 -16 -37" fill="#6c4233"/>' : ''}
    <path d="M-19 -7Q1 -3 17 -10L20 0L-5 7Q-13 28 -42 19L-37 15L-44 10Q-21 16 -14 2Z" fill="${scarf}"/>
    <path d="M-18 -2Q4 6 18 -5Q10 3 -6 5L-19 17L-12 3Z" fill="#240e26" opacity=".45"/><circle cy="39" r="2.2" fill="#ebbe7b"/>`;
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
    ${disc(250, 250, 228, 'url(#brocade)', 'url(#leaf)', 2)}
    ${repeat(8, (i) => `<g transform="rotate(${22.5 + 45 * i} 250 250)">${rivet(250, 18)}</g>`)}
    <g clip-path="url(#glass)">
      <g id="scopeView">
        <image href="./assets/montmartre.webp" x="-250" y="-150" width="1200" height="675"/>
        <g transform="translate(124 295) scale(.85)">${figure('#55bccc', false)}</g>
        <g transform="translate(292 341) scale(.72)">${figure('#e5ae52')}</g>
        <g transform="translate(${target.x} ${target.y}) scale(.95)">${figure()}</g>
      </g>
    </g>
    <path d="M75 134A204 204 0 0 1 388 92Q192 39 75 134" fill="#fff" opacity=".3"/>
    ${disc(250, 250, 218, 'none', 'url(#leaf)', 4)}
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
  on(knob, 'pointerup', () => field.focus({ preventScroll: true }));
  let last, lastFocus, lastX, lastY;
  on(svg, 'pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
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
    if (!svg.hasPointerCapture(e.pointerId)) return;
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
      if (x !== lastX || y !== lastY) {
        view.setAttribute('transform', `translate(${250 - x} ${250 - y})`);
        lastX = x;
        lastY = y;
      }
      const error = Math.abs(focus - 72);
      if (lastFocus !== focus) view.style.filter = 'blur(' + Math.max(0, (error - 5) / 15) + 'px)';
      lastFocus = focus;
      const aimed = Math.hypot(x - target.x, y - target.y) < 36;
      lock = aimed && error < 10 ? lock + dt : 0;
      ring.setAttribute('stroke-dasharray', (aimed ? 50 + lock * 325 : 0) + ' 260');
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
    <rect x="27" y="30" width="466" height="250" rx="14" stroke="#efbd78" fill="url(#brocade)"/>
    ${corners(36, 40, 448, 228, 1.2)}
    ${[45, 475].map((x) => rivet(x, 49) + rivet(x, 259)).join('')}
    ${label(260, 85, 'PARIS    ✦    MÉRIDIEN', 29)}
    <path d="M90 113H430M90 202H430" stroke="#b78040"/>
    ${['☀', '♜', '☾'].map((m, i) => stamp(m, 153 + i * 107, 158, 64)).join('')}
    ${label(260, 228, 'SAINTE-CHAPELLE', 23)}
    <defs><clipPath id="residue"><rect x="24" y="27" width="472" height="256" rx="15"/></clipPath>
    <radialGradient id="ochre"><stop stop-color="#ae8356"/><stop offset=".65" stop-color="#aa7a4b" stop-opacity=".9"/><stop offset="1" stop-color="#94704b" stop-opacity="0"/></radialGradient></defs>
    <g clip-path="url(#residue)">
    ${repeat(
      60,
      (
        i,
      ) => `<g class="dust" transform="translate(${51 + (i % 10) * 47} ${48 + Math.floor(i / 10) * 43}) rotate(${i * 137})">
      <ellipse rx="56" ry="51" fill="url(#ochre)"/>
      ${repeat(24, (j) => `<circle cx="${((i * 71 + j * 43) % 72) - 36}" cy="${((i * 53 + j * j * 7) % 70) - 35}" r="${0.45 + (j % 6) * 0.28}" fill="${j % 3 ? '#654726' : '#ffdc96'}" opacity=".46"/>`)}</g>`,
    )}
    </g>`,
  );
  tally('0%');
  say('Wipe the dust off the plaque.');
  const dust = Array.from(svg.querySelectorAll('.dust'));
  let win = 0;
  function wipe(p) {
    if (win) return;
    for (const [i, piece] of dust.entries()) {
      if (Math.hypot(51 + (i % 10) * 47 - p.x, 48 + Math.floor(i / 10) * 43 - p.y) < 69) piece.remove();
    }
    const count = dust.filter((el) => el.isConnected).length;
    tally(Math.min(100, Math.round((60 - count) * 2)) + '%');
    if (count <= 10 && !win) {
      dust.forEach((el) => el.remove());
      win = 1.2;
      say('Sainte-Chapelle! The plaque points to the rose.');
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
    ${i ? clues.map(([a, b, m]) => `<span style="left:${100 * a}%;top:${100 * b}%"><svg viewBox="-25 -25 50 50">${stamp(m, 0, 0, 46)}</svg></span>`).join('') : ''}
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
    if (win) return;
    const idx = clues.findIndex(([a, b]) => Math.hypot(x - a, (y - b) * 0.64) < 0.085);
    if (idx < 0) {
      say('No difference there. Compare the two circles.');
      sfx('trivia_miss');
      return;
    }
    if (found.has(idx)) return;
    found.add(idx);
    say(
      ['Crescent', 'Crown', 'Star'][idx] +
        ' captured. ' +
        (found.size === 3 ? 'Rewind the film.' : 'Keep looking.'),
    );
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
    <rect x="10" y="10" width="560" height="328" rx="29" fill="url(#varnish)" stroke="url(#brass)" stroke-width="7"/>
    <rect x="19" y="19" width="542" height="310" rx="21" fill="url(#oak)" stroke="#ebb773"/>
    ${corners(30, 30, 520, 290, 0.9)}
    <rect x="40" y="32" width="500" height="17" rx="7" fill="url(#leaf)"/>
    ${repeat(
      4,
      (i) => `<g class="bell" data-note="${i}" transform="translate(${92 + i * 132} 58)">
      <rect x="-62" y="-23" width="124" height="249" stroke-width="3" rx="10" fill="transparent"/>
      <path d="M-58 210V53Q-58 26 0 1Q58 26 58 53V210Z" fill="url(#enamel)" stroke="url(#brass)" stroke-width="3"/>
      <path d="M-51 204V55Q-51 26 0 9Q51 26 51 55V204Z" fill="url(#brocade)" stroke="#b8804b"/>
      <g class="sound-waves" pointer-events="none" stroke="${tones[i]}" stroke-width="3" fill="none">
      <ellipse cx="0" cy="113" rx="58" ry="47"/><ellipse cx="0" cy="113" rx="53" ry="38"/></g>
      <g class="swing">
      <rect x="-6" y="-12" width="12" height="65" rx="5" fill="url(#brass)"/>
      ${disc(0, 34, 11, 'none', 'url(#brass)', 5)}
      <ellipse cy="154" rx="53" ry="9" stroke="#dbad62" fill="#402226" stroke-width="4"/>
      ${disc(0, 161, 12, tones[i])}
      <path id="casting${i}" d="M-55 154Q-30 128-33 80Q-33 42 0 39Q33 42 33 80Q30 128 55 154Q0 144 -55 154Z" fill="url(#leaf)" stroke="#ffdf9d" stroke-width="3"/>

      <path d="M-31 68Q0 59 31 68M-33 74Q0 65 33 74M-37 122Q0 116 37 122M-42 131Q0 122 42 131" fill="none" stroke="#784326" stroke-width="2"/>
      <path d="M-45 138Q0 129 45 138" fill="none" stroke="${tones[i]}" stroke-width="7"/>
      <path d="M-31 151Q-20 111 -21 70Q-19 48 -8 44Q-16 61 -11 149Z" fill="#fff6be" opacity=".45"/>
      <path d="M36 151Q21 88 26 67L16 51Q25 93 19 150Z" fill="#4c2721" opacity=".36"/>
      ${disc(0, 95, 22, 'url(#enamel)', 'url(#brass)', 3)}${stamp(marks[i], 0, 95, 33, tones[i])}</g>
      ${rivet(0, -14, 8)}${disc(0, 202, 20, 'url(#enamel)', 'url(#leaf)', 2)}${label(0, 201, i + 1, 26, tones[i])}</g>`,
    )}
    ${repeat(notes.length, (i) => `<g class="note">${disc(206 + i * 42, 306, 15, 'url(#enamel)', 'url(#leaf)', 2)}${label(206 + i * 42, 306, '', 21, '#171d2b')}</g>`)}`,
  );
  const group = Array.from(svg.querySelectorAll('.bell'));
  const pips = svg.querySelectorAll('.note');
  controls.innerHTML = '<button class="btn-secondary">↻ Replay</button>';
  let cursor = 0,
    index = 0,
    wait = 0,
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
    if (win || wait) return;
    controls.firstChild.disabled = true;
    played = index;
    wait = 0.45;
    say(index ? 'Listen for the remaining notes.' : 'Watch and listen to the abbey bells.');
    tally('Listen');
  }
  listen();
  function strike(n) {
    if (wait || win) return;
    ring(n);
    if (n !== notes[index]) {
      say('Try bell ' + (notes[index] + 1) + ' next. Your other notes are safe.');
      sfx('trivia_miss');
      return;
    }
    pips[index].firstElementChild.classList.add('resonance');
    pips[index].firstElementChild.setAttribute('fill', tones[n]);
    pips[index].lastElementChild.textContent = n + 1;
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
          controls.firstChild.disabled = false;
          tally(index + ' / 5');
          say(index ? 'Your turn. Finish the sequence.' : 'Your turn. Tap the bells in order.');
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

export function books({ field, say, tally, on, done, reduced }) {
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
    <defs>
     <clipPath id="shelf"><rect x="23" y="14" width="494" height="412" rx="7"/></clipPath>
     <radialGradient id="lantern"><stop stop-color="#fff9ab"/><stop offset="1" stop-color="#ffbf69" stop-opacity="0"/></radialGradient>
     <radialGradient id="lamp"><stop stop-color="#ffdc89"/><stop offset="1" stop-color="#100e1c"/></radialGradient>
    </defs>
    <rect x="3" y="3" width="534" height="434" rx="19" fill="url(#varnish)" stroke="#150f1c" stroke-width="5"/>
    <rect x="8" y="7" width="524" height="426" rx="12" fill="url(#oak)" stroke="url(#brass)" stroke-width="3"/>
    <rect x="22" y="13" width="496" height="414" rx="8" fill="#140f1a" stroke="url(#leaf)" stroke-width="3"/>
    <g clip-path="url(#shelf)">
     <rect x="23" y="12" width="494" height="418" fill="url(#lamp)"/>
     ${repeat(10, (i) => `<path d="M${24 + i * 25} 427V193Q${24 + i * 25} ${88 + i * 10} 270 ${42 + i * 14}Q${516 - i * 25} ${88 + i * 10} ${516 - i * 25} 193V427" fill="none" stroke="#291824" opacity=".62" stroke-width="6"/>`)}
     <path d="M239 225H301L501 427H39Z" fill="#281923"/>
     ${repeat(10, (i) => {
       const rise = 201 * (i / 10) ** 1.6,
         y = 225 + rise,
         w = 31 + rise;
       return `<path d="M${270 - w} ${y}h${2 * w}l4 5H${266 - w}Z" fill="url(#leaf)" opacity="${0.86 - 0.06 * i}"/>`;
     })}
     ${[149, 391]
       .map(
         (x) => `<g transform="translate(${x} 186)">
       <circle r="69" fill="url(#lantern)" opacity=".8"/>
       <path d="M-14 -15L0 -28L14 -15L10 20H-10Z" fill="#241624"/>
       <rect x="-8" y="-12" width="16" height="25" rx="3" fill="#ffda85"/>
       <path d="M0 -12V13" stroke="#793d26" stroke-width="2"/>
     </g>`,
       )
       .join('')}
     <g id="bindings">
     <rect x="23" y="10" width="494" height="420" fill="#20161c"/>
     <rect x="23" y="10" width="494" height="420" fill="url(#oak)"/>
     ${repeat(
       5,
       (i) => `<g transform="translate(${78 + 96 * i} 0)">
        <rect x="-10" y="14" width="20" height="412" fill="#120e18"/>
        <path stroke="#674434" stroke-width="1.5" d="M-10 14V426M10 14V426"/>
        ${repeat(13, (k) => `<path d="M-6 ${22 + k * 33}h12" stroke="#c49960" stroke-width="2" opacity=".6"/>`)}
      </g>`,
     )}
     <path d="M12 220H528" stroke="#d5a356" stroke-dasharray="3 5" stroke-width="3"/>
     ${repeat(
       5,
       (i) => `<g data-book="${i}">
      <rect class="cover" x="-45" y="-135" width="90" height="270" rx="8" fill="${colors[i]}" stroke="#100a15" stroke-width="3"/>
      <rect x="-44" y="-134" width="88" height="268" rx="7" fill="url(#brocade)"/>
      <rect x="-44" y="-134" width="88" height="268" rx="7" fill="url(#spine)"/>
      <rect x="-32" y="-96" width="64" height="192" rx="3" stroke="#ffda8d" fill="none" opacity=".79"/>
      <rect x="-29" y="-93" width="58" height="186" rx="2" fill="none" stroke="#f0ba71" stroke-dasharray="2 3"/>
      ${corners(-32, -96, 64, 192, 0.45)}
      ${[-120, -105, 105, 120]
        .map(
          (y) => `<g transform="translate(0 ${y})">
       <rect x="-44" y="-4" width="88" height="11" rx="4" fill="#170e14" opacity=".8"/>
       <rect x="-44" y="-6" width="88" height="10" rx="4" fill="${colors[i]}"/>
       <rect x="-44" y="-6" width="88" height="10" rx="4" fill="url(#spine)"/>
       <path d="M-42 -4H42M-42 2H42" stroke="#eac179" stroke-width="1.3"/></g>`,
        )
        .join('')}
      <rect x="-26" y="-76" width="52" height="39" rx="3" fill="#1d1118" opacity=".73" stroke="#ebbd73"/>
      ${label(0, -56, ['I', 'II', 'III', 'IV', 'V'][i], 23)}
      <path d="M-21 -27H-7L0 -33L7 -27H21M-21 81H21" stroke="#f9d28b" fill="none"/>
      ${stamp(marks[i], 0, 56, 38)}
      <path d="M-46 0H46" stroke="#170d16" stroke-width="25"/>
      <rect x="-46" y="-10" width="92" height="20" rx="4" fill="#46262a" stroke="url(#leaf)" stroke-width="2"/>
      ${repeat(6, (k) => `<rect x="${-48 + k * 16}" y="-4" width="16" height="8" rx="4" stroke="#ffe09c" stroke-width="3.7" fill="none"/>`)}
      ${disc(0, 0, 20, '#261923', 'url(#brass)', 4)}
      <circle class="gem" r="14" fill="url(#enamel)" stroke="#f7c674" stroke-width="1.3"/>
      <path class="direction" d="M-6 3L0 -4L6 3" fill="none" stroke="#ffe4a0" stroke-width="3.4" stroke-linecap="round"/>
      </g>`,
     )}
     </g>
    </g>
    ${[1, -1]
      .map(
        (side) => `<g transform="translate(${side === 1 ? 4 : 536} 220) scale(${side} 1)">
      <path d="M0 -26H12L33 0L12 26H0Z" fill="url(#leaf)" stroke="#3e1f18" stroke-width="2"/>
      <path d="M7 -11L18 0L7 11Z" fill="#181b29"/>
      ${rivet(9, -197)}${rivet(9, 197)}</g>`,
      )
      .join('')}

    `,
  );
  const spines = Array.from(svg.querySelectorAll('[data-book]'));
  say('Tap or slide the books to join the gold chain.');
  function draw() {
    spines.forEach((b, i) => {
      b.setAttribute('transform', `translate(${78 + i * 96} ${220 + levels[i] * 33})`);
      b.querySelector('.cover').setAttribute('stroke', selected === i ? '#ffdb82' : '#120c11');
      b.classList.toggle('seated', !levels[i]);
      b.querySelector('.direction').setAttribute('transform', levels[i] < 0 ? 'rotate(180)' : '');
      b.querySelector('.gem').setAttribute('fill', levels[i] ? 'url(#enamel)' : 'url(#jade)');
    });
    tally(levels.filter((l) => !l).length + ' / 5');
    if (levels.every((l) => !l) && !win) {
      win = 1;
      sfx('stamp');
      say('The hidden stair is open.');
      if (reduced) svg.querySelector('#bindings').setAttribute('opacity', 0);
      else
        svg.querySelector('#bindings').animate(
          [
            { opacity: 1, offset: 0.24 },
            { opacity: 0, transform: 'translateY(-380px)' },
          ],
          { duration: 920, fill: 'forwards', easing: 'ease-in-out' },
        );
    }
  }
  draw();
  function move(level) {
    const next = Math.max(-2, Math.min(2, level));
    if (next === levels[selected]) return;
    levels[selected] = next;
    sfx(next ? 'puzzle_tick' : 'spot');
    draw();
  }
  on(svg, 'pointerdown', (e) => {
    const b = e.target.closest('[data-book]');
    if (!b || drag || win || e.button !== 0) return;
    selected = +b.dataset.book;
    drag = { id: e.pointerId, y: point(svg, e).y, level: levels[selected], moved: false };
    svg.setPointerCapture(e.pointerId);
    draw();
  });
  on(svg, 'pointermove', (e) => {
    if (drag?.id !== e.pointerId || win) return;
    const delta = Math.round((point(svg, e).y - drag.y) / 33);
    if (delta) drag.moved = true;
    if (drag.level + delta !== levels[selected]) move(drag.level + delta);
  });
  on(svg, 'pointerup', (e) => {
    if (drag?.id !== e.pointerId) return;
    if (!win && !drag.moved && levels[selected]) move(levels[selected] - Math.sign(levels[selected]));
    drag = null;
  });
  function release(e) {
    if (e.pointerId === drag?.id) drag = null;
  }
  on(svg, 'pointercancel', release);
  on(svg, 'lostpointercapture', release);
  return {
    tick(dt) {
      if (win && (win -= dt) <= 0) done();
    },
    key(k, d) {
      if (d === undefined || win || drag) return false;
      if (d % 2) move(levels[selected] + d - 2);
      else {
        selected = wrap(selected + d - 1, 5);
        draw();
      }
    },
    hint: () => 'Centre every gold link. Use ← → to pick a book and ↑ ↓ to slide.',
  };
}
