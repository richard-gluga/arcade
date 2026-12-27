import { board, disc, label, point } from './instruments.js';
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
    <rect width="500" height="380" fill="#06102caa" rx="24" stroke="#c2985f" stroke-width="4"/>
    <g clip-path="url(#lit)">
      <rect width="500" height="380" fill="${listening ? '#02484255' : '#733dea66'}"/>
      ${listening ? '' : label(tx, ty, marks[spot.id % 6], 54, '#b0ffdd')}
    </g>
    <g id="probe">
      ${disc(0, 0, 75, 'none', listening ? '#92ebda' : '#cab2ff', 3)}
      ${disc(0, 0, 35, 'none', '#fff9', 1)}
      <path d="M-10 0H10 M0 -10V10" stroke="white" stroke-width="2"/>
      <path id="signal" d="M-48 56h96" stroke="#91ffba" stroke-width="7"/>
    </g>`,
  );
  let x = 250,
    y = 190,
    locked = 0,
    wait = 0;
  const probe = svg.querySelector('#probe'),
    halo = svg.querySelector('#halo'),
    meter = svg.querySelector('#signal');
  function move(a, b) {
    x = Math.max(0, Math.min(500, a));
    y = Math.max(0, Math.min(380, b));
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
    <path d="M12 42H488" stroke="#9c6a3c" stroke-width="15"/>
    ${disc(target, 67, 30, '#091423', 'url(#brass)', 9)}
    ${label(target, 66, '✦', 36)}
    <g id="rope"><path d="M250 344V67" stroke="#ffe09c" stroke-width="4" stroke-dasharray="5 8"/>
    <g id="claw"><path d="M250 346V297Q220 296 227 275L231 279 M250 297Q280 296 273 275L269 279" fill="none" stroke="#f5c97a" stroke-linejoin="round" stroke-width="9"/></g></g>
    ${disc(250, 344, 32)}${label(250, 344, '↑', 35)}`,
  );
  const rope = svg.querySelector('#rope'),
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
        claw.setAttribute('transform', 'translate(0 ' + -219 * length + ')');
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
        tally('Shortcut');
      }
    },
    hint: () => 'Tap as the dotted line passes through the gold star.',
  };
}
