import { board, disc, label, point } from './instruments.js';
import { corners, rivet } from './engraving.js';
import { marks } from './puzzles.js';
import { sfx } from './audio.js';

// UV shows invisible ink inside the light. The receiver uses distance and a level meter.
export function scan(ctx, spot, listening) {
  const { field, on, say, tally, done } = ctx;
  const tx = 75 + ((spot.id * 103) % 350),
    ty = 72 + ((spot.id * 79) % 238);
  const svg = board(
    field,
    500,
    380,
    `
    <defs><clipPath id="lit"><circle id="halo" r="75"/></clipPath></defs>
    <defs><pattern id="graticule" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M0 25V0H25" stroke="#bcfff022" fill="none"/><path d="M0 3V0H3" stroke="#f4ffc980" stroke-width="2" fill="none"/></pattern></defs>
    <rect x="4" y="4" width="492" height="372" fill="${listening ? '#092129aa' : '#110f36a6'}" rx="18" stroke="url(#brass)" stroke-width="7"/>
    <rect x="14" y="14" width="472" height="352" fill="url(#graticule)" stroke="#ffda85a0" rx="8"/>
    ${corners(20, 20, 460, 340)}
    ${[28, 472].map((x) => rivet(x, 28) + rivet(x, 352)).join('')}
    ${[80, 135, 168].map((r) => disc(250, 190, r, 'none', '#faeca52f', 1)).join('')}
    <g clip-path="url(#lit)">
      <rect width="500" height="380" fill="${listening ? '#02484255' : '#733dea66'}"/>
      ${listening ? `<g transform="translate(${tx} ${ty})"><path d="M-27 0H-16L-10 10L0 -24L8 19L14 0H27" fill="none" stroke="#a4ffe2" stroke-width="4"/></g>` : label(tx, ty, marks[spot.id % 6], 54, '#b0ffdd')}
    </g>
    <g id="probe">
      ${disc(0, 0, 80, 'none', 'url(#brass)', 6)}
      <g id="bearing"><path d="M66 0L86 -9V9Z" fill="#ffd378" stroke="#392320" stroke-width="1.5"/></g>
      <path d="M-65 -20Q-47 -70 15 -65Q-31 -56 -65 -20Z" fill="#ffffff66"/>
      <circle id="dwell" r="39" stroke="#82ffcb" fill="none" stroke-width="5" stroke-dasharray="0 250"/>
      ${disc(0, 0, 75, 'none', listening ? '#92ebda' : '#cab2ff', 3)}
      ${disc(0, 0, 35, 'none', '#fff9', 1)}
      <path d="M-10 0H10 M0 -10V10" stroke="white" stroke-width="2"/>
      <path d="M-48 56h96" stroke="#0d1b33" stroke-width="11"/><path id="signal" d="M-48 56h96" stroke="#91ffba" stroke-width="7"/>
    </g>`,
  );
  let x = 250,
    y = 190,
    locked = 0,
    wait = 0;
  const probe = svg.querySelector('#probe'),
    halo = svg.querySelector('#halo'),
    bearing = svg.querySelector('#bearing'),
    dwell = svg.querySelector('#dwell'),
    meter = svg.querySelector('#signal');
  function move(a, b) {
    x = Math.max(0, Math.min(500, a));
    y = Math.max(0, Math.min(380, b));
    bearing.setAttribute('transform', `rotate(${(Math.atan2(ty - y, tx - x) * 180) / Math.PI})`);
    bearing.style.visibility = Math.hypot(x - tx, y - ty) < 35 ? 'hidden' : '';
    probe.setAttribute('transform', `translate(${x} ${y})`);
    halo.setAttribute('cx', x);
    halo.setAttribute('cy', y);
  }
  move(x, y);
  say(
    listening
      ? 'Follow the quickening clicks. Hold at the strongest signal.'
      : 'Sweep the glass. Hold the glowing mark in the small ring.',
  );
  const sweep = (e) => {
    const p = point(svg, e);
    move(p.x, p.y);
  };
  on(svg, 'pointerdown', (e) => {
    svg.setPointerCapture(e.pointerId);
    sweep(e);
  });
  on(svg, 'pointermove', sweep);
  return {
    key(k, d) {
      if (d === undefined) return false;
      move(x + [-18, 0, 18, 0][d], y + [0, -18, 0, 18][d]);
    },
    tick(dt) {
      const d = Math.hypot(x - tx, y - ty);
      locked = d < 35 ? locked + dt : 0;
      dwell.setAttribute('stroke-dasharray', Math.min(245, locked * 470) + ' 250');
      const power = Math.min(1, 1 - (d - 35) / 590);
      meter.setAttribute('stroke-dasharray', 96 * power + ' 100');
      tally(locked ? 'Locked' : Math.round(power * 100) + '%');
      if (listening && (wait -= dt) <= 0) {
        sfx('puzzle_tick');
        wait = 0.09 + d / 590;
      }
      if (locked > 0.52) done();
    },
    hint: () =>
      'Move ' +
      (tx < x ? 'left' : 'right') +
      ' and ' +
      (ty < y ? 'up' : 'down') +
      ' with the pointer or arrows.',
  };
}

export function hook({ field, on, say, tally, done }, spot) {
  const target = 115 + ((spot.id * 113) % 270);
  const svg = board(
    field,
    500,
    400,
    `
    <rect x="14" y="22" width="472" height="34" rx="8" fill="url(#varnish)" stroke="url(#leaf)" stroke-width="4"/>
    <rect x="14" y="22" width="472" height="34" rx="8" fill="url(#oak)"/>
    ${[30, 470].map((x) => rivet(x, 38, 7)).join('')}
    <path d="M60 298A195 195 0 0 1 440 298" fill="none" stroke="#ffdda575" stroke-dasharray="2 9" stroke-width="10"/>
    <g id="target">${disc(target, 67, 30, '#091423', 'url(#brass)', 9)}</g>
    ${label(target, 66, '✦', 36)}
    <g id="rope"><path d="M250 344V67" stroke="#ffe09c" stroke-width="4" stroke-dasharray="5 8"/>
    <g id="claw"><path d="M250 346V297Q220 296 227 275L231 279 M250 297Q280 296 273 275L269 279" fill="none" stroke="#f5c97a" stroke-linejoin="round" stroke-width="9"/></g></g>
    ${disc(250, 344, 32)}${label(250, 344, '↑', 35)}`,
  );
  const rope = svg.querySelector('#rope'),
    bull = svg.querySelector('#target circle'),
    claw = svg.querySelector('#claw');
  let time = 0,
    shot = 0,
    caught = false,
    angle = 0,
    attempt = 0;
  say('Fire when the line crosses the brass ring. Tap or press Space.');
  function fire() {
    if (shot) return;
    const diff = Math.abs(target - 250 - 277 * Math.tan(angle));
    caught = diff < 35 + attempt * 6;
    shot = 0.64;
    if (!caught) attempt++;
    sfx(caught ? 'stamp' : 'trivia_miss');
  }
  on(svg, 'pointerdown', fire);
  return {
    key(k) {
      if (k === ' ' || k === 'enter') fire();
      else return false;
    },
    tick(dt) {
      if (shot) {
        shot -= dt;
        const length = Math.min(1, (0.64 - shot) * 4);
        const lift = 277 / Math.cos(angle) - 58;
        claw.setAttribute('transform', 'translate(0 ' + -lift * length + ')');
        if (shot <= 0) {
          if (caught) return done();
          shot = 0;
          claw.removeAttribute('transform');
          say('Almost! Time your shot as the rope swings back.');
        }
      } else {
        time += dt;
        angle = 0.63 * Math.sin(time * Math.max(0.7, 1.85 - attempt * 0.18));
        rope.setAttribute('transform', `rotate(${(angle * 180) / Math.PI} 250 344)`);
        const ready = Math.abs(target - 250 - 277 * Math.tan(angle)) < 35 + attempt * 6;
        bull.setAttribute('fill', ready ? 'url(#jade)' : '#091423');
        tally(ready ? 'Fire!' : 'Shortcut');
      }
    },
    hint: () => 'Tap as the dotted line passes through the gold star.',
  };
}
