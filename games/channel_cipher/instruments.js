// Direct manipulation for the brass and glass instruments. All angles are eighth turns.
import { marks, wrap, rotateGears, nextGearHint } from './puzzles.js';
import { sfx } from './audio.js';

const palette = ['#358bd0', '#e04d62', '#2fb68c', '#c286e0', '#f2ad42', '#50b1b8'];
export const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const brass = `<defs>
  <linearGradient id="brass" x2=".45" y2="1"><stop stop-color="#ffdf94"/><stop offset=".28" stop-color="#bc7934"/><stop offset=".55" stop-color="#f9cf79"/><stop offset=".88" stop-color="#865527"/><stop offset="1" stop-color="#eeb968"/></linearGradient>
  <radialGradient id="enamel"><stop stop-color="#244568"/><stop offset="1" stop-color="#081323"/></radialGradient>
</defs>`;
export function board(field, w, h, markup) {
  field.innerHTML = `<svg viewBox="0 0 ${w} ${h}" class="instrument" xmlns="http://www.w3.org/2000/svg">${brass}${markup}</svg>`;
  return field.firstElementChild;
}

export function point(svg, e) {
  return new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
}
export function disc(x, y, r, fill = 'url(#enamel)', stroke = 'url(#brass)', sw = 4) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
}
export function label(x, y, txt, size = 25, color = '#ffe4a5') {
  return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Georgia, serif" fill="${color}" font-size="${size}">${txt}</text>`;
}
const ticks = (r, n = 48) =>
  repeat(
    n,
    (i) =>
      `<path transform="rotate(${(i * 360) / n})" d="M0 ${-r}v${i % 3 ? 4 : 9}" stroke="#ffe2a1" stroke-width="${i % 3 ? 1 : 2}"/>`,
  );
const radial = (r, angle) => [Math.sin((angle * Math.PI) / 4) * r, -Math.cos((angle * Math.PI) / 4) * r];

// Keep picking independent of the ornamentation, even where neighbouring wheels mesh.
function spin(ctx, svg, centers, pick, turn, draw) {
  let grabbed = null,
    selected = 0;
  const angle = (p, i) => (Math.atan2(p.y - centers[i][1], p.x - centers[i][0]) * 4) / Math.PI;
  ctx.on(svg, 'pointerdown', (e) => {
    const p = point(svg, e),
      i = pick(p);
    if (i < 0) return;
    svg.setPointerCapture(e.pointerId);
    selected = i;
    grabbed = { id: e.pointerId, angle: angle(p, i), moved: false };
    draw(i);
  });
  ctx.on(svg, 'pointermove', (e) => {
    if (e.pointerId !== grabbed?.id) return;
    const diff = Math.round(wrap(angle(point(svg, e), selected) - grabbed.angle + 4) - 4);
    if (!diff) return;
    grabbed.angle += diff;
    grabbed.moved = true;
    turn(selected, diff);
    draw(selected);
  });
  ctx.on(svg, 'pointerup', (e) => {
    if (e.pointerId !== grabbed?.id) return;
    if (!grabbed.moved) turn(selected, 1);
    grabbed = null;
    draw(selected);
  });
  ctx.on(svg, 'pointercancel', () => {
    grabbed = null;
  });
  draw(selected);
  return (k, dir) => {
    if (dir === 1 || dir === 3) selected = wrap(selected + (dir - 2), centers.length);
    else if (dir === 0 || dir === 2) turn(selected, dir - 1);
    else if (k === 'enter' || k === ' ') turn(selected, 1);
    else if (Number(k) >= 1 && Number(k) <= centers.length) {
      selected = Number(k) - 1;
      turn(selected, 1);
    } else return false;
    draw(selected);
  };
}

export function rose(ctx) {
  const { field, tally, say, done } = ctx;
  const angles = [3, 5, 2],
    radii = [182, 122, 62],
    centers = radii.map(() => [250, 250]);
  const svg = board(field, 500, 500, '');
  say('Drag the three rings. Bring every jewel into the sunbeam.');
  function draw(selected) {
    const aligned = angles.filter((a) => a === 0).length;
    tally(aligned + ' / 3');
    svg.innerHTML =
      brass +
      `<g transform="translate(250 250)">
      ${disc(0, 0, 232)}${ticks(224, 96)}
      ${radii
        .map(
          (r, i) => `<g transform="rotate(${angles[i] * 45})">
        ${disc(0, 0, r + 29, '#101931', i === selected ? '#fff5ba' : 'url(#brass)', 3)}
        ${repeat(
          16,
          (j) => `<g transform="rotate(${j * 22.5}) translate(0 ${-r})">
          <path d="M0 -26 Q${r * 0.31} 0 0 26 Q${-r * 0.31} 0 0 -26Z" fill="${palette[i]}" stroke="#ffe9ab" stroke-width="1.1"/>
          <path d="M0 -20L${r * 0.095} 0 0 17Z" fill="#ffffff66"/>
          ${disc(0, 0, 4, '#fff6c0', 'none')}</g>`,
        )}
        ${disc(0, -r, 18, '#131d36', 'url(#brass)', 4)}
        ${label(0, -r, '✦', 31, angles[i] ? '#ffcf63' : '#fff')}
      </g>`,
        )
        .join('')}
      <path d="M-12 -238H12L0 -210Z" fill="#fff1ac"/>
      <path d="M0 -220V${aligned === 3 ? 0 : -202}" stroke="#fff4ac" stroke-width="7" class="beam"/>
      ${angles.map((a, i) => (a ? '' : `<path class="beam" d="M0 ${-radii[i] - 28}v56" stroke="${palette[i]}" stroke-width="7"/>`)).join('')}
      ${disc(0, 0, 29)}${label(0, 0, '☀', 36)}</g>`;
  }
  let win = 0;
  const key = spin(
    ctx,
    svg,
    centers,
    (p) => {
      const r = Math.hypot(p.x - 250, p.y - 250);
      return radii.findIndex((v) => Math.abs(r - v) <= 30);
    },
    (i, d) => {
      angles[i] = wrap(angles[i] + d);
      sfx(angles[i] ? 'puzzle_tick' : 'spot');
      win = angles.every((a) => !a) ? 0.55 : 0;
    },
    draw,
  );
  return {
    key,
    tick(dt) {
      if (win && (win -= dt) <= 0) done();
    },
    hint: () => 'Line up the stars at the top. Use ↑ ↓ to select, ← → to turn.',
  };
}

export function wheel(ctx, bonus = false) {
  const { field, say, tally, done } = ctx;
  const svg = board(field, 500, 500, '');
  const symbols = [...marks, '◆', '♛'];
  const order = bonus ? [4] : [2, 5, 1];
  let angle = 3,
    stage = 0,
    delay = 0;
  say('Turn the wheel to match the symbol in the centre at the gold arrow.');
  const key = spin(
    ctx,
    svg,
    [[250, 250]],
    (p) => (Math.hypot(p.x - 250, p.y - 250) < 230 ? 0 : -1),
    (_, delta) => {
      if (delay) return;
      angle = wrap(angle + delta);
      sfx('puzzle_tick');
      if (wrap(-angle) === order[stage]) {
        sfx('spot');
        delay = 0.48;
      }
    },
    draw,
  );
  function draw() {
    tally(stage + ' / ' + order.length);
    svg.innerHTML =
      brass +
      `<g transform="translate(250 250)">
      ${disc(0, 0, 231)}${ticks(220)}
      <g transform="rotate(${angle * 45})">${symbols
        .map((m, i) => {
          const [x, y] = radial(158, i);
          return `<g transform="translate(${x} ${y}) rotate(${-45 * angle})">${disc(0, 0, 49, wrap(i + angle) === 0 ? '#6b4628' : '#121f31')}${label(0, 0, m, 54)}</g>`;
        })
        .join('')}</g>
      ${disc(0, 0, 91, delay ? '#166054' : 'url(#enamel)')}${label(0, 0, symbols[order[stage]], 89)}
      <path d="M-18 -230H18L0 -203Z" fill="#ffda76"/></g>`;
  }
  return {
    key,
    tick(dt) {
      if (delay && (delay -= dt) <= 0) {
        delay = 0;
        if (++stage === order.length) return done();
        draw();
      }
    },
    hint: () => 'Match the big symbol at twelve o’clock. Drag either way or use ← →.',
  };
}

export function vault(ctx, escape) {
  const { field, say, tally, on } = ctx;
  const svg = board(field, 540, 530, '');
  const placed = new Set(),
    order = [3, 0, 4, 1, 5, 2];
  const slots = marks.map((_, i) => [
    270 + Math.sin((i * Math.PI) / 3) * 142,
    195 - Math.cos((i * Math.PI) / 3) * 142,
  ]);
  const tray = order.map((_, i) => [60 + i * 84, 463]);
  const nearest = (p, list, r) => list.findIndex(([x, y]) => Math.hypot(x - p.x, y - p.y) <= r);
  let selected = 0,
    cursor = -1,
    drag = null,
    gears = false,
    spinKey,
    open = 0;
  say('Fit each seal into its matching socket. Drag or tap both.');
  function draw() {
    tally(placed.size + ' / 6');
    svg.innerHTML =
      brass +
      `<g transform="translate(270 195)">
      ${disc(0, 0, 190)}${ticks(182, 72)}${disc(0, 0, 94)}${disc(0, 0, 77)}${label(0, 0, '♛', 81)}
      ${repeat(6, (i) => `<path transform="rotate(${i * 60})" d="M0 -80V-122" stroke="url(#brass)" stroke-width="9"/>`)}</g>
      ${slots.map(([x, y], i) => disc(x, y, 36, placed.has(i) ? palette[i] : '#07111c', i === cursor ? 'white' : 'url(#brass)', i === cursor ? 8 : 4) + label(x, y, marks[i], 38, placed.has(i) ? '#fff' : '#c6ae89')).join('')}
      ${tray.map(([x, y], i) => (placed.has(order[i]) ? '' : `<g data-seal="${i}">${disc(x, y, 36, palette[order[i]], selected === i ? 'white' : 'url(#brass)', 5)}${label(x, y, marks[order[i]], 40, 'white')}</g>`)).join('')}`;
  }
  function drop(index) {
    if (index !== order[selected]) {
      sfx('trivia_miss');
      return;
    }
    placed.add(index);
    sfx('stamp');
    selected = order.findIndex((n) => !placed.has(n));
    draw();
    if (placed.size === 6) {
      gears = true;
      spinKey = gearLock(ctx, svg, () => {
        open = 0.85;
      });
    }
  }
  on(svg, 'pointerdown', (e) => {
    if (gears) return;
    const p = point(svg, e),
      i = nearest(p, tray, 42);
    if (i >= 0 && !placed.has(order[i])) {
      selected = i;
      drag = e.pointerId;
      svg.setPointerCapture(drag);
      draw();
    } else {
      const idx = nearest(p, slots, 42);
      if (idx >= 0) drop(idx);
    }
  });
  on(svg, 'pointermove', (e) => {
    if (e.pointerId !== drag) return;
    const p = point(svg, e),
      [x, y] = tray[selected];
    svg
      .querySelector('[data-seal="' + selected + '"]')
      .setAttribute('transform', `translate(${p.x - x} ${p.y - y})`);
  });
  on(svg, 'pointerup', (e) => {
    if (e.pointerId !== drag) return;
    drag = null;
    const index = nearest(point(svg, e), slots, 46);
    draw();
    if (index >= 0) drop(index);
  });
  on(svg, 'pointercancel', () => {
    drag = null;
    if (!gears) draw();
  });
  draw();
  return {
    key(k, dir) {
      if (gears) return spinKey(k, dir);
      if (dir !== undefined) {
        cursor = wrap(cursor + ([0, 1].includes(dir) ? -1 : 1), 6);
        draw();
      } else if (k === 'enter' || k === ' ') drop(Math.max(0, cursor));
      else if (Number(k) >= 1 && Number(k) <= 6) drop(Number(k) - 1);
      else return false;
    },
    tick(dt) {
      if (open && (open -= dt) <= 0) escape();
    },
    hint: () =>
      gears ? spinKey.hint() : 'Match the highlighted seal. Keys 1–6 select sockets clockwise from the top.',
  };
}

// The active beam is reflected along the chain until it meets a misaligned mirror.
function gearLock(ctx, svg, unlock) {
  const { say, tally } = ctx;
  const centers = [
    [116, 188],
    [270, 271],
    [424, 188],
  ];
  let angles = [7, 3, 6],
    won = false;
  say('Turn the meshed gears to carry the beam to the crown.');
  function draw(sel) {
    const filled = angles.findIndex((n) => n !== 0);
    const count = filled < 0 ? 3 : filled;
    tally(count + ' / 3');
    const path = [[28, 64], ...centers, [512, 64]];
    let light = 'M28 64';
    for (let i = 0; i <= count; i++) light += 'L' + path[i + 1].join(' ');
    if (count < 3) {
      const [x, y] = centers[count],
        [dx, dy] = radial(100, angles[count] + (count === 0 ? 2.65 : count === 1 ? 1.35 : 0.8));
      light += `L${x + dx} ${y + dy}`;
    }
    svg.innerHTML =
      brass +
      `${disc(270, 252, 241)}<g transform="translate(270 252)">${ticks(233, 96)}</g>
      ${label(28, 50, '☀', 42)}${label(504, 48, '♛', 50)}
      <polyline points="${path.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#cfbb89" stroke-dasharray="4 7" stroke-width="3"/>
      ${centers
        .map(
          ([x, y], i) => `<g transform="translate(${x} ${y})">
        <g transform="rotate(${angles[i] * 45})">
        ${repeat(16, (j) => `<path d="M-10 -78L-8 -94H8L10 -78Z" fill="url(#brass)" transform="rotate(${j * 22.5 + (i === 1 ? 11.25 : 0)})"/>`)}
        ${disc(0, 0, 79, 'url(#enamel)', sel === i ? '#fff1b5' : 'url(#brass)', 7)}
        ${ticks(70, 24)}${disc(0, -52, 9, '#66f9ed')}
        <path d="M-25 12L25 -12" stroke="#b9effd" stroke-width="9"/></g>
        <path d="M-10 -105H10L0 -90Z" fill="#fff2a5"/>${label(0, 38, i + 1, 19)}</g>`,
        )
        .join('')}
      <path class="beam" d="${light}" fill="none" stroke="#fff8b8" stroke-width="6"/>
      ${label(270, 414, count === 3 ? 'VALMONT FOUND' : 'MERIDIAN', 26)}
      ${count === 3 ? label(270, 460, '♛  ✦  ♛', 28) : ''}`;
  }
  const key = spin(
    ctx,
    svg,
    centers,
    (p) => centers.findIndex(([x, y]) => Math.hypot(x - p.x, y - p.y) < 93),
    (i, delta) => {
      if (won) return;
      angles = rotateGears(angles, i, delta);
      sfx('puzzle_tick');
      if (angles.every((a) => !a)) {
        won = true;
        unlock();
        sfx('puzzle_solve');
        say('The Fox is here! Get Valmont and the Folio out.');
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
          svg.animate(
            [
              { transform: 'none', opacity: 1, offset: 0.35 },
              {
                transform: 'perspective(900px) rotateY(-88deg)',
                transformOrigin: '15% center',
                opacity: 0.25,
              },
            ],
            { duration: 830, fill: 'forwards' },
          );
      }
    },
    draw,
  );
  key.hint = () => nextGearHint(angles) + ' Line up all three dots at the top.';
  return key;
}
