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
 <ellipse cx="5" cy="8" rx="18" ry="25" fill="#29182e66"/>
 <rect x="-13" y="-16" width="28" height="32" rx="8" fill="${color}" stroke="#191c2a" stroke-width="3"/>
 <path d="M2 1L-30 9L-21 16L8 5" fill="${band}"/>
 ${disc(3, 0, 14, color, '#171e2c', 2)}${disc(3, 0, 9, color, band, 2)}</g>`;
  const svg = board(
    field,
    560,
    490,
    `
 <defs><pattern id="brick" width="35" height="30" patternUnits="userSpaceOnUse"><path fill="#a77b5c" stroke="#805844" d="M0 0H35V30H0Z"/><path d="M0 15H35M17 15V30" stroke="#805844"/></pattern></defs>
 <rect x="4" y="4" width="552" height="482" rx="16" fill="url(#brick)" stroke="url(#brass)" stroke-width="7"/>
 ${stalls
   .map(
     ([x, y], i) => `<g class="stall" data-stall="${i}" transform="translate(${x} ${y})">
 <rect x="-69" y="-32" width="148" height="93" rx="5" fill="#281d2588"/>
 <rect x="-73" y="-39" width="146" height="87" fill="#4e2d24"/>
 ${repeat(12, (j) => disc(-64 + j * 11.6, 37, 5, ['#ed9227', '#b3bc5e', '#bd3829'][(j + i) % 3], '#753a24', 1))}
 ${repeat(10, (j) => `<rect x="${-75 + 15 * j}" y="-45" width="15.5" height="74" rx="4" fill="${j % 2 ? '#ffebbd' : i % 2 ? '#176d70' : '#aa292b'}"/>`)}
 <path d="M-75 -3H75" stroke="#412d314d" stroke-width="5"/></g>`,
   )
   .join('')}
 ${repeat(3, (i) => actor('crowd' + i, '#5b4241', '#d7af87'))}
 ${actor('pocket', '#663580', '#fcafdb')}${actor('runner', '#141f37', '#ff3d2d')}
 ${actor('player', '#ecaf44', '#84faff')}
 <g id="marker">${disc(0, 0, 24, 'none', '#8cffff', 3)}</g>
 <g id="callout">${label(0, 0, 'YOU', 19, '#fff')}</g>`,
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
