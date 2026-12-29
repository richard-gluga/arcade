import { board, disc, point, repeat, label } from './instruments.js';
import { sfx } from './audio.js';

// Rue Cler from above. Walk the aisles or cut across the two central gaps.
export function market({ field, controls, on, tally, say, done, intel, perfect, impact, reduced }) {
  const stalls = [
    [144, 147],
    [414, 147],
    [144, 333],
    [414, 333],
  ];
  const ring = [
    [43, 50],
    [278, 50],
    [520, 50],
    [520, 241],
    [520, 445],
    [280, 445],
    [43, 445],
    [43, 241],
  ];
  const actor = (id, color, band) => `<g id="${id}">
 <ellipse cx="3" cy="6" rx="22" ry="23" fill="#27112166"/>
 <path d="M14 -12Q-1 -24 -19 -15L-15 0L-20 16Q0 22 14 12Z" fill="${color}" stroke="#17192a" stroke-width="2"/>
 <path d="M4 -16L13 -20M-6 15L-15 19" stroke="#271e2b" stroke-width="9" stroke-linecap="round"/>
 <path d="M-8 1Q-28 3 -35 -9L-33 0L-42 2Q-26 14 -5 10Z" fill="${band}"/>
 ${disc(4, 0, 15, color, '#171e2c', 2)}${disc(4, 0, 11, '#050b1b55', band, 3)}
 <path d="M-2 -4Q7 -13 11 -2Q7 -5 1 1Z" fill="#ffffff55"/></g>`;
  const svg = board(
    field,
    560,
    490,
    `
 <defs><pattern id="brick" width="35" height="30" patternUnits="userSpaceOnUse"><path fill="#a77b5c" stroke="#805844" d="M0 0H35V30H0Z"/><path d="M0 15H35M17 15V30" stroke="#805844"/></pattern></defs>
 <defs><linearGradient id="awning" x2="0" y2="1">
 <stop stop-color="#292035" stop-opacity=".35"/><stop offset=".5" stop-color="#fffed6" stop-opacity=".31"/><stop offset=".54" stop-color="#401520" stop-opacity=".15"/><stop offset=".92" stop-color="#180f23" stop-opacity=".47"/><stop offset="1" stop-color="#ffffff" stop-opacity=".23"/>
 </linearGradient></defs>
 <rect x="4" y="4" width="552" height="482" rx="16" fill="url(#brick)" stroke="url(#brass)" stroke-width="7"/>
 <rect x="12" y="12" width="536" height="466" rx="12" fill="none" stroke="#efc486" stroke-width="3"/>
 ${repeat(80, (j) => `<path d="M${13 + ((j * 93) % 529)} ${16 + ((j * 71) % 446)}q8 -2 9 6q-5 2 -9 -6" fill="${j % 2 ? '#fae59c88' : '#4d312966'}"/>`)}
 ${stalls
   .map(
     ([x, y], i) => `<g class="stall" data-stall="${i}" transform="translate(${x} ${y})">
 <rect x="-69" y="-32" width="148" height="93" rx="5" fill="#281d2588"/>
 <rect x="-73" y="-39" width="146" height="87" fill="#4e2d24"/>
 ${repeat(12, (j) => disc(-64 + j * 11.6, 37, 5, ['#ed9227', '#b3bc5e', '#bd3829'][(j + i) % 3], '#753a24', 1))}
 ${repeat(10, (j) => `<rect x="${-75 + 15 * j}" y="-45" width="15.5" height="74" rx="4" fill="${j % 2 ? '#ffebbd' : i % 2 ? '#176d70' : '#aa292b'}"/>`)}
 <rect x="-75" y="-45" rx="5" width="150" height="74" fill="url(#awning)" stroke="#371d26"/>
 <path d="M-74 -6H74" stroke="#ffdd9188" stroke-width="2"/>
 ${repeat(10, (j) => `<path transform="translate(${-75 + 15 * j} 22)" d="M0 0H15V5Q8 16 0 5Z" fill="${j % 2 ? '#ffebbd' : i % 2 ? '#176d70' : '#aa292b'}" stroke="#57392480"/>`)}
 ${[0, 1, 2].map((j) => `<path d="M${-72 + 48 * j} 30v18h48v-18" stroke="#e2ab65" stroke-width="3" fill="none"/>`).join('')}
 ${disc(0, -6, 18, 'url(#varnish)', 'url(#leaf)', 2)}${label(0, -6, ['☀', '✦', '☾', '✧'][i], 24)}</g>`,
   )
   .join('')}
 <path id="trailRed" stroke="#a21635" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 12" pointer-events="none"/>
 <path id="trailMint" stroke="#b1ffea" stroke-width="4" fill="none" stroke-dasharray="3 9" stroke-linecap="round" pointer-events="none"/>
 <g id="destination" pointer-events="none">${disc(0, 0, 11, '#101429b0', '#a1ffe4', 2)}${label(0, 0, '✦', 15, '#afffe2')}</g>
 ${repeat(3, (i) => actor('crowd' + i, '#5b4241', '#d7af87'))}
 ${actor('pocket', '#663580', '#fcafdb')}${actor('runner', '#141f37', '#ff3d2d')}
 ${actor('player', '#ecaf44', '#84faff')}
 <g id="marker">${disc(0, 0, 24, 'none', '#8cffff', 3)}</g>
 <g id="callout"><rect x="-30" y="-14" rx="7" width="60" height="28" fill="#101526" stroke="#ffce7c"/>${label(0, 0, 'YOU', 19, '#fff')}</g>`,
  );
  const el = (id) => svg.querySelector('#' + id);
  const place = (id, x, y, a = 0) => el(id).setAttribute('transform', `translate(${x} ${y}) rotate(${a})`);
  let x = 280,
    y = 245,
    tx = x,
    ty = y,
    t = 0,
    start = false,
    win = 0,
    face = 0,
    stop = 0,
    stolen = false,
    theft = 0;
  const relaxed = intel?.relaxed,
    drone = intel?.kit & 4;
  const prompt = 'Catch red! Tip stalls to block purple.';
  const tipped = new Set();
  let frozen = 0,
    pocketClock = 0;
  const spill = document.createElementNS(svg.namespaceURI, 'g');
  svg.insertBefore(spill, el('pocket'));
  const fruit = [];
  function tip(i) {
    if (win || tipped.has(i)) return;
    start = true;
    tipped.add(i);
    el('callout').style.display = 'none';
    const [sx, sy] = stalls[i];
    const stall = svg.querySelector('[data-stall="' + i + '"]');
    stall.setAttribute('opacity', '.32');
    stall.setAttribute('transform', 'translate(' + sx + ' ' + sy + ') rotate(17) scale(1 .36)');
    const dir = sy < 220 ? 1 : -1;
    if (!reduced)
      for (let j = 0; j < 17; j++) {
        const node = document.createElementNS(svg.namespaceURI, 'circle');
        node.setAttribute('fill', ['#ef8634', '#acd34b', '#f04231'][j % 3]);
        node.setAttribute('r', 6);
        node.setAttribute('stroke', '#602e26');
        spill.append(node);
        fruit.push({
          x: sx + (j - 8) * 7,
          y: sy,
          vx: 60 * Math.sin(j),
          vy: dir * (90 + Math.random() * 100),
          node,
          t: 0,
        });
      }
    frozen = 1.95;
    if (stolen) {
      stolen = false;
      perfect('Snatched back!');
    } else impact('clatter');
    if (tipped.size === stalls.length) controls.replaceChildren();
    say('Pickpocket blocked! Cut across the stall.');
  }
  controls.innerHTML = '<button class="btn-primary">Tip stall</button>';
  const closest = () =>
    stalls
      .map(([sx, sy], i) => [Math.hypot(x - sx, y - sy), i])
      .filter(([, i]) => !tipped.has(i))
      .sort((a, b) => a[0] - b[0])[0]?.[1];
  on(controls, 'click', () => {
    const i = closest();
    if (i !== undefined) tip(i);
  });

  say('Drag or use arrows to run. ' + prompt);
  function aim(a, b) {
    tx = a;
    ty = b;
    start = true;
    el('callout').style.display = 'none';
    if (!stolen) say(prompt);
  }
  function target(e) {
    const p = point(svg, e);
    aim(p.x, p.y);
  }
  on(svg, 'pointerdown', (e) => {
    const stall = e.target.closest('.stall');
    if (stall && !tipped.has(+stall.dataset.stall)) return tip(+stall.dataset.stall);
    svg.setPointerCapture(e.pointerId);
    target(e);
  });
  on(svg, 'pointermove', (e) => {
    if (svg.hasPointerCapture(e.pointerId)) target(e);
  });
  function valid(a, b) {
    return (
      a >= 25 &&
      b >= 25 &&
      a <= 535 &&
      b <= 465 &&
      !stalls.some(([sx, sy], i) => !tipped.has(i) && Math.abs(a - sx) < 91 && Math.abs(b - sy) < 62)
    );
  }
  function draw(dt) {
    if (start) t += dt;

    const step = Math.min(15, 1.5 * t) * 0.58 * (relaxed ? 0.65 : 1);
    const i = Math.floor(step) % 8,
      [a, b] = ring[i],
      [u, v] = ring[(i + 1) % 8];
    const fx = a + (u - a) * (step % 1),
      fy = b + (v - b) * (step % 1);
    // Show which corner the Fox will take, even when the scarf stops moving.
    el('trailRed').setAttribute('d', `M${fx} ${fy} L${u} ${v}`);
    place('runner', fx, fy, (Math.atan2(v - b, u - a) * 180) / Math.PI);
    frozen = Math.max(0, frozen - dt);
    if (start && !frozen) pocketClock += dt;
    for (const f of fruit) {
      if (f.t > 1.25) continue;
      f.t += dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.vy *= Math.exp(-dt * 1.7);
      f.node.setAttribute('cx', f.x);
      f.node.setAttribute('cy', f.y - Math.abs(Math.sin(f.t * 11)) * 28 * (1 - f.t / 1.25));
    }
    el('pocket').style.opacity = frozen ? '.4' : '1';
    const thiefX = 280 + 230 * Math.sin(pocketClock * 1.7 + 1.3);
    place('pocket', thiefX, 240, Math.cos(pocketClock * 1.7 + 1.3) > 0 ? 0 : 180);
    const near = (a, b) => Math.hypot(a - x, b - y) < 32;
    for (let j = 0; j < 3; j++) {
      const cx = [46, 280, 513][j],
        cy = 241 + 190 * Math.sin(t * 1.5 + 2 * j + 0.42);
      place('crowd' + j, cx, cy, 90);
      if (near(cx, cy)) stop = 0.07;
    }
    if (!relaxed && !frozen && near(thiefX, 240) && !stolen && start && t > 1 && theft === 0) {
      theft = t;
      stolen = true;
      sfx('trivia_miss');
      say('Pickpocket! Tag purple to recover, or sprint after red.');
    } else if (stolen && ((near(thiefX, 240) && t - theft > 0.55) || t - theft > 4)) {
      stolen = false;
      sfx('spot');
      say(prompt);
      stop = 0.55;
    }
    const dx = tx - x,
      dy = ty - y,
      distance = Math.hypot(dx, dy);
    const delta = Math.min(distance, dt * (drone ? 335 : 275) * (stop > 0 ? 0.54 : 1) * (stolen ? 0.75 : 1));
    stop -= dt;
    if (distance > 1) {
      face = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (valid(x + (dx * delta) / distance, y)) x += (dx * delta) / distance;
      if (valid(x, y + (dy * delta) / distance)) y += (dy * delta) / distance;
    }
    el('destination').style.display = distance > 31 ? '' : 'none';
    place('destination', tx, ty);
    el('trailMint').setAttribute('d', distance > 31 ? `M${x} ${y} L${tx} ${ty}` : '');
    place('player', x, y, face);
    place('marker', x, y);
    place('callout', x, y - 39);
    tally(Math.round(Math.hypot(fx - x, fy - y) / 6) + ' m');
    if (near(fx, fy)) {
      win = 0.48;
      say('Caught! The trail starts here.');
      if (t < 6) perfect('Cut off!');
      else sfx('puzzle_solve');
    }
  }
  draw(0);
  return {
    tick(dt) {
      if (win) {
        if ((win -= dt) <= 0) done();
        return;
      }
      draw(dt);
    },
    key(k, d) {
      if (k === 'enter' || k === ' ') {
        const i = closest();
        if (i !== undefined) tip(i);
        return;
      }
      if (d === undefined) return false;
      aim(x + [-84, 0, 84, 0][d], y + [0, -84, 0, 84][d]);
    },
    hint: () => 'You are gold. Cut through the centre and catch red at a corner.',
  };
}
