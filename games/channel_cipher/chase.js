// Continuous steering on a perspective course. A retry keeps the haul.
import { sfx } from './audio.js';
import { CHASES } from './puzzles.js';

export function chase({ field, controls, on, say, tally, done, intel }, kind, checkpoint) {
  const water = kind === 'river';
  const canvas = document.createElement('canvas');
  field.append(canvas);
  const g = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gold = '#ffd66d',
    ink = '#0c182a';
  let width = 0,
    height = 0,
    lane = 1,
    position = 1,
    start = false,
    phase = 0,
    shake = 0;
  let seconds = 0,
    retry = 0,
    won = 0,
    haul = checkpoint.haul || 0,
    pace = 1,
    velocity = 0,
    air = 0,
    boost = 0;
  const course = water ? [0, 2, 1, 2, 0, 0, 1, 0, 2] : [1, 0, 2, 1, 2, 0, 0, 1, 2];
  const rows = course.map((reward, i) => ({ reward, hazard: (reward + 1 + (i % 2)) % 3, ramp: i % 3 === 1 }));
  const interval = 1.46;
  const length = interval * (rows.length - 1) + 2.8;
  controls.innerHTML =
    '<button class="icon-btn" data-shift="-1" aria-label="Move left">←</button><button class="icon-btn" data-shift="1" aria-label="Move right">→</button>';
  controls.innerHTML += '<button class="icon-btn" data-jump aria-label="Jump">↑</button>';
  function jump() {
    if (!air && !retry && !won) {
      air = 0.8;
      steer(lane);
    }
  }
  function steer(to) {
    if (retry || won) return;
    lane = Math.min(2, Math.max(0, to));
    if (!start) {
      start = true;
      say(CHASES[kind].prompt);
    }
  }
  on(controls, 'click', (e) => {
    if (e.target.hasAttribute('data-jump')) jump();
    if (e.target.dataset.shift) steer(lane + Number(e.target.dataset.shift));
  });
  on(canvas, 'pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    steer(1 + (e.offsetX - width / 2) / (Math.min(width * 0.5, height * 1.3) * 0.6));
  });
  on(canvas, 'pointermove', (e) => {
    if (canvas.hasPointerCapture(e.pointerId))
      steer(1 + (e.offsetX - width / 2) / (Math.min(width * 0.5, height * 1.3) * 0.6));
  });
  function polygon(color, ...pts) {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.closePath();
    g.fill();
  }
  function oval(x, y, w, h, color) {
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    g.fill();
  }
  function line(color, w, ...pts) {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.stroke();
  }
  function character(fox, x) {
    const coat = fox ? '#182239' : '#e0ac61';
    g.save();
    g.translate(x, 0);
    const stride = 0;
    oval(0, 0, 27, 5, '#05142366');
    line(ink, 10, -7, -25, -10 + stride, -4, -12 + stride, -4);
    line(ink, 10, 7, -25, 10 - stride, -4, 14 - stride, -4);
    line('#492e2d', 11, -12, -47, -23, -29 + stride);
    line('#492e2d', 11, 12, -47, 23, -29 - stride);
    polygon(ink, -22, -19, -19, -51, 0, -58, 19, -51, 22, -19);
    polygon(coat, -19, -21, -16, -50, 0, -55, 16, -50, 19, -21);
    line('#572f2b', 4, -17, -32, 17, -32);
    oval(0, -61, 13, 13, '#54322a');
    {
      polygon(ink, -24, -66, -14, -69, -12, -81, 12, -81, 15, -69, 24, -66, 24, -62, -24, -62);
      polygon(coat, -22, -66, -13, -68, -10, -79, 10, -79, 12, -68, 22, -66);
      line(fox ? '#a93832' : '#9b632c', 3, -12, -69, 12, -69);
    }
    polygon('#0b142633', -16, -49, -1, -39, -2, -24, -20, -21);
    line('#fff9cd66', 1, -14, -43, -17, -26);
    polygon(
      fox ? '#fc4035' : '#5ddef8',
      -14,
      -57,
      15,
      -58,
      13,
      -51,
      -2,
      -50,
      -27,
      -36 + stride * 0.4,
      -39,
      -42 + stride * 0.4,
      -22,
      -44,
      -10,
      -51,
    );
    if (!fox) {
      g.fillStyle = '#792c20';
      g.fillRect(-9, -48, 19, 21);
      line(gold, 3, -6, -44, 7, -44, 7, -32, -6, -32, -6, -44);
    }
    g.restore();
  }
  function vehicle(fox) {
    if (!water) {
      g.save();
      g.translate(0, -9);
      g.scale(0.84, 0.84);
      character(fox, 0);
      g.restore();
      oval(0, -9, 13, 25, ink);
      line('#818496', 4, 0, -21, 0, 6);
      line(ink, 6, -30, -53, 30, -53);
      polygon(fox ? '#e23a32' : '#31c8cf', -22, -39, 22, -39, 15, -17, -15, -17);
      line('#ffd884', 6, -12, -26, 12, -26);
      return;
    }
    polygon('#fffdf1aa', -30, -10, -69, 35, -19, 9, 15, 9, 66, 35, 32, -10);
    g.save();
    g.translate(0, 1);
    g.scale(0.63, 0.63);
    character(fox, 0);
    g.restore();
    for (let i = 0; i < 9; i++) {
      const d = (i * 7 + phase * 25) % 36;
      for (const side of [-1, 1]) oval(side * (40 + d * 0.75), d * 0.94 - 10, 2, 2, '#eaf8ffb0');
    }
    polygon(ink, -55, -28, 55, -28, 34, 0, -34, 0);
    polygon(fox ? '#df473a' : '#4dc3d9', -49, -24, 49, -24, 32, -4, -32, -4);
    line('#fff0c0', 4, -44, -18, 44, -18);
    g.fillStyle = ink;
    g.fillRect(-12, -18, 24, 21);
  }
  function barrier() {
    oval(0, 2, 36, 7, '#05142355');
    if (water) {
      oval(0, -4, 30, 9, '#fff5cc');
      polygon('#ba392f', -25, -4, -9, -63, 9, -63, 25, -4);
      polygon('#fff1dc', -21, -18, -17, -33, 17, -33, 21, -18);
      oval(0, -62, 9, 5, '#ffb648');
    } else {
      polygon('#b93537', -49, 0, -49, -38, -30, -66, 30, -66, 49, -38, 49, 0);
      polygon('#1e3549', -34, -39, -24, -59, 24, -59, 34, -39);
      line(ink, 13, -38, -6, -38, 4);
      line(ink, 13, 38, -6, 38, 4);
      for (const side of [-1, 1]) oval(side * 35, -22, 9, 5, '#ffd780');
    }
    line('#fff5d7', 5, -11, -31, 11, -11);
    line('#fff5d7', 5, 11, -31, -11, -11);
  }
  function pickup() {
    oval(0, -29, 30, 30, ink);
    oval(0, -29, 27, 27, gold);
    oval(0, -29, 23, 23, '#78472c');
    {
      g.fillStyle = '#ffe6a0';
      g.fillRect(-17, -40, 34, 22);
      line('#824321', 2, -17, -39, 0, -27, 17, -39);
      oval(0, -27, 4, 4, '#b93030');
    }
  }
  function lamp() {
    oval(0, 0, 22, 6, '#0f142189');
    line(ink, 8, 0, 0, 0, -120);
    line('#d0a66a', 1, 2, 0, 2, -120);
    polygon(ink, -14, -120, 14, -120, 18, -158, 0, -173, -18, -158);
    polygon('#ffdc8d', -10, -126, 10, -126, 13, -154, -13, -154);
    line(ink, 2, 0, -120, 0, -155);
    const halo = g.createRadialGradient(0, -140, 4, 0, -140, 56);
    halo.addColorStop(0, '#fff6ab9c');
    halo.addColorStop(1, '#ffa53800');
    oval(0, -140, 56, 56, halo);
  }
  function bystander(n) {
    const fabric = ['#762f32', '#396b70', '#4b364e', '#73534a', '#597795'][n % 5];
    oval(0, 0, 22, 5, '#0d1f3699');
    line(ink, 9, -6, -4, -6, -32);
    line(ink, 9, 6, -4, 6, -32);
    polygon(fabric, -19, -18, -14, -51, 14, -51, 19, -18);
    oval(0, -56, 11, 13, n % 2 ? '#6d4339' : '#3e2f31');
    if (n % 3) oval(0, -63, 15, 5, fabric);
    line('#ffdd9977', 3, -14, -46, 12, -40);
  }
  function draw() {
    const bounds = field.getBoundingClientRect();
    if (bounds.width !== width || bounds.height !== height) {
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(2, devicePixelRatio);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    const horizon = height * 0.345;
    const unit = Math.min(width / 520, height / 415, 1.95);
    const center = width * 0.5;
    const half = (depth) => Math.min(width * 0.5, height * 1.3) * (0.19 + 0.81 * depth);
    const px = (lane, depth) => center + (lane - 1) * half(depth) * 0.68;
    const py = (depth) => horizon + depth * height * 0.58;
    const place = (x, y, scale, fn) => {
      g.save();
      g.translate(x, y);
      g.scale(scale, scale);
      fn();
      g.restore();
    };
    g.clearRect(0, 0, width, height);
    // Lay the road into the scene with a continuous quay or pavement on both sides.
    const paving = g.createLinearGradient(0, horizon - 30, 0, height);
    paving.addColorStop(0, '#41323700');
    paving.addColorStop(0.1, water ? '#35566d' : '#907259');
    paving.addColorStop(1, '#17182a');
    g.fillStyle = paving;
    g.fillRect(0, horizon - 30, width, height);
    const bg = g.createLinearGradient(0, horizon, 0, height);
    bg.addColorStop(0, water ? '#243f5c' : '#635047');
    bg.addColorStop(1, water ? '#144966' : '#282432');
    polygon(
      bg,
      center - half(0),
      horizon,
      center + half(0),
      horizon,
      center + half(1.15),
      py(1.15),
      center - half(1.15),
      py(1.15),
    );
    if (water) {
      for (let n = 0; n < 12; n++) {
        const x = ((n + 0.5) * width) / 12;
        const glow = g.createLinearGradient(0, horizon, 0, height);
        glow.addColorStop(0, '#ffe29b35');
        glow.addColorStop(1, '#9de2f900');
        polygon(glow, x, horizon, x + 12, horizon, x + width * 0.08, height, x - width * 0.08, height);
      }
    }
    for (let j = 0; j < 21; j++) {
      const d = 1.18 * ((j / 21 + phase * 0.27) % 1) ** 2;
      const w = half(d);
      const y = py(d);
      if (water) {
        for (let n = 0; n < 4; n++) {
          const x = center + w * (((j * 7) % 13) / 34 + n * 0.46 - 0.95);
          line('#9bdcef61', 1 + 2 * d, x, y, x + w * 0.1, y + 2);
        }
      } else {
        line('#edd2a525', 1 + 2 * d, center - w, y, center + w, y);
        for (let n = -4; n <= 4; n++) {
          const x = center + (w * (n + (j % 2) * 0.5)) / 5;
          line('#0002', 2, x, y, x, y - 4 - 15 * d);
        }
      }
    }
    for (const side of [-1, 1]) {
      line('#ffe5aa99', 3, center + side * half(0), horizon, center + side * half(1.15), py(1.15));
      g.setLineDash([13, 14]);
      line(
        '#ffeac367',
        2,
        center + (side * half(0)) / 3,
        horizon,
        center + (side * half(1.15)) / 3,
        py(1.15),
      );
      g.setLineDash([]);
      for (let j = 0; j < 11; j++) {
        const d = ((j / 11 + phase * 0.27) % 1) ** 2;
        const size = unit * (0.2 + 0.76 * d);
        if (j % 3 === 0) place(center + side * half(d) * 1.1, py(d), size, lamp);
        else if (!water) {
          const n = j + (side === 1 ? 3 : 0);
          place(
            center + side * half(d) * (1.13 + 0.09 * (n % 3)),
            py(d),
            size * (0.85 + (n % 3) * 0.12),
            () => bystander(n),
          );
        }
      }
    }
    place(px(1 + Math.sin(phase * 1.35) * 0.85, 0.035), py(0.035), unit * 0.61, () => vehicle(true));

    for (let i = rows.length - 1; i >= 0; i--) {
      const t = (seconds - i * interval) / 2.75;
      if (t < 0 || t > 1.21) continue;
      const d = 0.14 + 0.72 * t ** 1.4;
      const scale = unit * (0.32 + 0.89 * d);
      const row = rows[i];
      if (row.ramp)
        place(px(row.reward, d), py(d), scale, () => {
          polygon('#258984', -47, 10, -36, -27, 36, -27, 47, 10);
          line('#71ffe1', 6, -25, 4, 0, -10, 25, 4);
        });
      if (!row.taken) place(px(row.reward, d), py(d), scale, pickup);
      place(px(hazard(row, seconds), d), py(d), scale, barrier);
    }
    place(px(position, 0.86), py(0.86) - unit * 80 * Math.sin((air * Math.PI) / 0.8), unit, () => {
      g.rotate(velocity * 0.035);
      vehicle(false);
    });
    if (shake > 0 && !reduced) {
      const shade = shake / 0.5;
      g.strokeStyle = 'rgba(255,70,53,' + shade + ')';
      g.lineWidth = 28 * shade;
      g.strokeRect(0, 0, width, height);
    }
    const progress = Math.min(1, seconds / length);
    g.fillStyle = '#10192d';
    g.fillRect(width * 0.15, 14, width * 0.7, 7);
    g.fillStyle = gold;
    g.fillRect(width * 0.15, 14, width * 0.7 * progress, 7);
  }
  say('Drag to steer or use ← →. Take 3 letters. Mint ramps boost.');
  function hazard(row, t) {
    return row.hazard + (water ? 0.18 : 0.43) * Math.sin(t * 2.1 + row.reward);
  }
  function advance(dt) {
    const previous = seconds;
    air = Math.max(0, air - dt);
    boost = Math.max(0, boost - dt);
    seconds += dt * pace * (boost ? 1.45 : 1);
    const dtStep = dt / 4;
    for (let n = 0; n < 4; n++) {
      // A broadside current makes the boat slide through turns.
      const current = water ? 14 * Math.sin(seconds * 2.25) : 0;
      velocity += (current + (lane - position) * (water ? 84 : 210) - velocity * (water ? 12 : 26)) * dtStep;
      position = Math.max(0, Math.min(2, position + velocity * dtStep));
    }
    const i = Math.floor((seconds - 2.75) / interval);
    if (i >= 0 && i < rows.length && previous < 2.75 + i * interval) {
      const row = rows[i];
      if (Math.abs(position - row.reward) < (intel?.kit & 4 ? 0.74 : 0.48)) {
        if (row.ramp) {
          boost = 1.18;
          air = 0.8;
          say(water ? 'Wake jump!' : 'Quay shortcut!');
        }
        haul++;
        row.taken = true;
        sfx('spot');
      } else if (Math.abs(position - hazard(row, seconds)) < 0.49 && !air && !intel?.relaxed) {
        haul = Math.max(0, haul - 1);
        shake = 0.5;
        sfx('trivia_miss');
      }
      checkpoint.haul = haul;
    }
    if (seconds >= length) {
      if (haul >= 3) {
        won = 1;
        sfx('puzzle_solve');
        say('The Fox slips away. His letters reveal the next lead.');
      } else {
        retry = 1.65;
        say('Try again at a slower pace. Keep your finds!');
      }
    }
  }
  return {
    tick(dt) {
      if (won) {
        if ((won -= dt) <= 0) return done();
      } else if (retry) {
        if ((retry -= dt) <= 0) {
          retry = 0;
          seconds = 0;
          pace = Math.max(0.6, pace * 0.83);
          rows.forEach((r) => (r.taken = false));
          say(CHASES[kind].prompt);
        }
      } else if (start) advance(dt);
      if (!reduced || start) phase += dt * pace;
      shake = Math.max(0, shake - dt);
      tally((boost ? 'Boost · ' : 'Mail ') + haul + (haul >= 3 ? ' ✓' : ' / 3'));
      draw();
    },
    key(k, d) {
      if (d === 0 || d === 2) steer(lane + d - 1);
      else if (k === ' ' || k === 'enter' || d === 1) jump();
      else if (+k > 0 && +k <= 3) steer(+k - 1);
      else return false;
    },
    hint: () => 'Use 1, 2, 3 or tap a lane to collect gold circles. A collision costs one.',
  };
}
