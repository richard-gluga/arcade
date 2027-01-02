// Continuous steering on a perspective course. A retry keeps the haul.
import { sfx } from './audio.js';
import { star, orbit, birds, flare } from './spectacle.js';
import { box, enamel, cut, bolt, glow, oval as ellipse, text as lettering } from './actors.js';
import { CHASES } from './puzzles.js';

export function chase(
  { field, controls, on, say, tally, done, intel, perfect, miss, impact, reduced },
  kind,
  checkpoint,
) {
  const water = kind === 'river';
  const canvas = document.createElement('canvas');
  field.append(canvas);
  const g = canvas.getContext('2d');
  const debris = [];
  let scatter = 0;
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
    boost = 0,
    caught = -1;
  const course = water ? [0, 2, 1, 2, 0, 0, 1, 0, 2] : [1, 0, 2, 1, 2, 0, 0, 1, 2];
  const rows = course.map((reward, i) => ({ reward, hazard: (reward + 1 + (i % 2)) % 3, ramp: i % 3 === 1 }));
  const interval = 1.46;
  const length = interval * (rows.length - 1) + 2.8;
  controls.innerHTML =
    '<button class="icon-btn" data-shift="-1" aria-label="Move left">←</button><button class="icon-btn" data-shift="1" aria-label="Move right">→</button>';
  controls.innerHTML += '<button class="icon-btn" data-jump aria-label="Jump">↑</button>';
  const jumpButton = controls.querySelector('[data-jump]');
  let falling = 0,
    splash = 0,
    dropX = 0,
    dropY = 0,
    radius = 0,
    dropOffered = false;
  function recover(caught) {
    if (caught) {
      haul++;
      checkpoint.haul = haul;
      perfect(falling < 0.42 ? 'Last second!' : 'Evidence saved');
      say('Photo saved · +1 letter');
    } else {
      splash = 0.48;
      say('Lost it in the Seine. Keep moving!');
    }
    falling = 0;
    jumpButton.textContent = '↑';
    jumpButton.setAttribute('aria-label', 'Jump');
  }
  function jump() {
    if (falling) return recover(true);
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
    if (falling && Math.hypot(e.offsetX - dropX, e.offsetY - dropY) < radius * 1.45) return recover(true);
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
    const stride = reduced ? 0 : 4 * Math.sin(phase * 12);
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
    cut(g, '#fef4c567', 'M-20 -66L-12 -69L-8 -79L9 -79L-5 -77L-9 -68L15 -66Z');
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
      for (let j = 0; j < 5; j++) {
        const y = -14 + ((j * 5 + phase * 78) % 25);
        line('#526276', 1.8, -6, y, 0, y + 3, 6, y);
      }
      for (const s of [-1, 1]) {
        line('#96989d', 4, 26 * s, -51, 34 * s, -64);
        oval(35 * s, -65, 7, 5, ink);
        oval(35 * s, -65, 5, 3, '#ffecbe');
        line(ink, 10, s * 21, -24, s * 17, -3);
        line('#959ba6', 5, s * 21, -24, s * 17, -3);
        oval(s * 17, -3, 5, 4, ink);
        oval(s * 17, -3, 3, 2, '#657284');
      }
      line(ink, 6, -30, -53, 30, -53);
      polygon(fox ? '#e23a32' : '#31c8cf', -22, -39, 22, -39, 15, -17, -15, -17);
      line('#f4e7b7', 2, -18, -36, 18, -36);
      box(g, ink, -15, -31, 30, 11, 4);
      box(g, fox ? '#ff8769' : '#ffe199', -12, -28, 24, 5, 2);
      line('#fff8e4', 1, -10, -27, 10, -27);
      for (const s of [-1, 1]) {
        g.save();
        g.scale(s, 1);
        cut(
          g,
          enamel(g, -38, 26, [fox ? '#faa163' : '#a7fffa', fox ? '#cd2534' : '#008798', '#1f2742']),
          'M14 -40Q36 -44 32 -11L14 -9L10 -17L19 -20Z',
          ink,
          2,
        );
        line(gold, 2, 16, -13, 30, -15);
        bolt(g, 24, -26, 3);
        if (!reduced && !fox && boost) {
          cut(g, '#36fff8bf', 'M15 -3L21 -3L25 48L18 30L11 73Z');
          star(g, 17, 2, 14);
        }
        g.restore();
      }
      glow(g, 0, -24, 22);
      if (!air && !fox) {
        g.save();
        g.scale(1, 0.35);
        glow(g, 0, 39, 38);
        g.restore();
      }
      return;
    }
    if (fox || !air)
      for (const side of [-1, 1]) {
        g.save();
        g.scale(side, 1);
        cut(
          g,
          '#ceffff7a',
          'M18 0L39 -21Q44 -7 63 -4L52 -2Q92 42 121 47L86 42L142 83L69 51L94 79Q66 42 18 0',
        );
        cut(g, '#f6ffffcd', 'M36 -7Q46 9 67 12L53 10L88 40L66 30L91 54Q54 27 32 14L44 16L18 0Z');
        for (let i = 0; i < 22; i++) {
          const p = (i * 0.321 + (reduced ? 0 : phase * 1.84)) % 1;
          const x = 35 + p * (49 + 11 * (i % 5)),
            y = -7 + p * p * 62 - (27 * Math.sin(p * Math.PI) * (i % 4)) / 3;
          oval(x, y, 1 + 3 * p, 1 + 2 * p, i % 2 ? '#ffffffa3' : '#adffffde');
        }
        g.restore();
      }
    g.save();
    g.translate(0, 1);
    g.scale(0.63, 0.63);
    character(fox, 0);
    g.restore();
    for (let i = 0; i < 9; i++) {
      const d = (i * 7 + phase * 25) % 36;
      for (const side of [-1, 1]) oval(side * (40 + d * 0.75), d * 0.94 - 10, 2, 2, '#eaf8ffb0');
    }
    cut(
      g,
      enamel(g, -36, 35, ['#feca7b', '#925026', '#362335']),
      'M-53 -25L-36 -37L35 -37L54 -25L38 0L-32 1Z',
      ink,
      2.6,
    );
    for (let i = -2; i <= 2; i++) line('#6a3025', 1.3, i * 14, -36, i * 17, -26);
    polygon(ink, -55, -28, 55, -28, 34, 0, -34, 0);
    polygon(fox ? '#df473a' : '#4dc3d9', -49, -24, 49, -24, 32, -4, -32, -4);
    cut(g, '#0b2d535d', 'M-44 -16L44 -16L31 -4L-31 -4Z');
    line('#fff0c0', 4, -44, -18, 44, -18);
    g.fillStyle = ink;
    g.fillRect(-12, -18, 24, 21);
    box(g, '#46516a', -9, -16, 18, 10, 2);
    for (const s of [-1, 1]) {
      oval(32 * s, -24, 6, 5, ink);
      oval(32 * s, -24, 4, 3, '#fff4a9');
      glow(g, 32 * s, -25, 14);
      for (let j = 0; j < 3; j++) bolt(g, (16 + j * 7) * s, -10, 1.8);
      if (air && !fox) continue;
      for (let j = 0; j < 6; j++) {
        const d = (j * 10 + (reduced ? 0 : phase * 94)) % 60;
        oval(s * (8 + d * 0.4), d + 3, 7 + d * 0.1, 1.8, '#d3fcff88');
      }
    }
  }
  function barrier() {
    oval(0, 2, 36, 7, '#05142355');
    if (water) {
      oval(0, -4, 30, 9, '#fff5cc');
      polygon('#ba392f', -25, -4, -9, -63, 9, -63, 25, -4);
      polygon('#fff1dc', -21, -18, -17, -33, 17, -33, 21, -18);
      polygon('#5417386b', 5, -58, 16, -35, 25, -4, 7, -4);
      line(ink, 4, 0, -62, 0, -72);
      oval(0, -73, 6, 6, '#fff1ba');
      oval(0, -62, 9, 5, '#ffb648');
      glow(g, 0, -73, 23);
      line('#ffb470', 2, -8, -55, -18, -18);
    } else {
      polygon('#b93537', -49, 0, -49, -38, -30, -66, 30, -66, 49, -38, 49, 0);
      polygon('#1e3549', -34, -39, -24, -59, 24, -59, 34, -39);
      polygon('#ffe3a738', -22, -57, 3, -57, -15, -40, -31, -40);
      line('#da8b60', 2, -44, -36, 44, -36);
      line('#7b3440', 5, -44, -9, 44, -9);
      line('#f3da9d', 3, -43, -5, 43, -5);
      line(ink, 13, -38, -6, -38, 4);
      line(ink, 13, 38, -6, 38, 4);
      for (const s of [-1, 1]) {
        oval(s * 35, -22, 11, 7, ink);
        oval(s * 35, -22, 9, 5, '#ffd780');
        glow(g, s * 35, -22, 22);
        star(g, s * 35, -22, 9);
      }
    }
    line('#fff5d7', 5, -11, -31, 11, -11);
    line('#fff5d7', 5, 11, -31, -11, -11);
  }
  function seating() {
    for (const side of [-1, 1]) {
      const x = side * 44;
      line('#542933', 6, x - 10, 1, x + 12, -29, x + 14, -55, x - 14, -55, x - 12, -29, x + 10, 1);
      line('#eb974b', 6, x - 14, -31, x + 16, -31);
    }
    line(ink, 9, 0, 0, 0, -41);
    polygon('#b93232', -42, -49, 42, -49, 49, -26, -48, -26);
    oval(0, -49, 42, 8, '#fff0d3');
    for (let i = -2; i <= 2; i++) line('#ffbf6e', 5, i * 16, -42, i * 17, -26);
    oval(9, -57, 7, 8, '#8fe1f2');
    oval(-12, -58, 7, 8, '#f1b638');
  }
  function pickup() {
    glow(g, 0, -29, 52);
    orbit(g, 0, -29, 31, reduced ? 0 : phase);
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
    for (const y of [-119, -113, -34, -27, -16]) {
      const r = y < -50 ? 6 : 8;
      box(g, enamel(g, y, 5, [gold, '#9c5239']), -r, y, r * 2, 5, 2);
    }
    bolt(g, 0, -173, 4);
    star(g, -6, -141, 9);
    polygon(enamel(g, -128, 129, ['#ffce6944', '#ffde8b05']), -9, -128, 9, -128, 61, 0, -61, 0);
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
    const bounds = { width: field.clientWidth, height: field.clientHeight };
    if (bounds.width !== width || bounds.height !== height) {
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(2, devicePixelRatio, 1920 / Math.max(1, width));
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
    const clock = reduced ? 0 : phase;
    birds(g, width * 0.63 - ((clock * 32) % (width * 1.5)), horizon * 0.52, clock);
    box(g, enamel(g, 0, horizon, ['#122d5044', '#ffb44b27']), 0, 0, width, horizon);
    // Lay the road into the scene with a continuous quay or pavement on both sides.
    const paving = g.createLinearGradient(0, horizon - 30, 0, height);
    paving.addColorStop(0, '#41323700');
    paving.addColorStop(0.1, water ? '#35566d' : '#907259');
    paving.addColorStop(1, '#17182a');
    g.fillStyle = paving;
    g.fillRect(0, horizon - 30, width, height);
    const bg = g.createLinearGradient(0, horizon, 0, height);
    bg.addColorStop(0, water ? '#d6925b' : '#b88b63');
    bg.addColorStop(0.18, water ? '#416587' : '#725148');
    bg.addColorStop(0.63, water ? '#15476c' : '#343047');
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
    // Stone bridge frames the vanishing point without obscuring the runner.
    if (water) {
      g.save();
      g.translate(center, horizon);
      g.scale(half(0) / 106, unit * 0.61);
      cut(
        g,
        enamel(g, -79, 85, ['#482a34', '#bf7146', '#412339']),
        'M-345 7V-87H345V8H292Q235 -114 164 5H116C92 -91 -87 -91 -116 5H-164Q-230 -114 -292 7Z',
        ink,
        3,
      );
      line(gold, 3, -345, -83, 345, -83);
      for (let i = -7; i <= 7; i++) {
        const x = i * 43;
        box(g, ink, x, -105, 4, 17);
        if (i % 2 === 0) {
          oval(x, -108, 4, 6, gold);
          glow(g, x, -108, 26);
        }
      }
      line(ink, 4, -345, -101, 345, -101);
      g.restore();
    }
    for (let i = 0; i < 38; i++) {
      const p = ((i * 0.173 + clock * 0.27) % 1) ** 2;
      const w = half(p);
      const side = i % 2 ? 1 : -1;
      const x = center + side * w * (0.48 + 0.31 * Math.sin(i * 237));
      const y = py(p);
      if (water) {
        polygon(
          i % 3 ? '#79d2f439' : '#ffd3914d',
          x - w * 0.13,
          y,
          x,
          y - p * 11,
          x + w * 0.12,
          y,
          x,
          y + 4 * p,
        );
      } else {
        line('#ffdda01f', 1 + 3 * p, x, y, x + (x - center) * 0.13 * p, y + 24 * p);
      }
    }
    // Reflections break into short ripples towards the viewer. Keep the
    // banks outside the three playable lanes even on a narrow phone.
    for (const side of [-1, 1]) {
      const x = (d) => center + side * half(d);
      const rise = (d) => unit * (11 + 55 * d);
      const bank = water ? '#403442' : '#4b3440';
      polygon(
        bank,
        x(0),
        horizon,
        x(1.16),
        py(1.16),
        x(1.16),
        py(1.16) - rise(1.16),
        x(0),
        horizon - rise(0),
      );
      polygon(
        water ? '#63504d' : '#8f6251',
        x(0),
        horizon - rise(0),
        x(1.16),
        py(1.16) - rise(1.16),
        x(1.16) + side * width,
        py(1.16) - rise(1.16),
        x(0) + side * width,
        horizon - rise(0),
      );
      for (const f of [0.35, 0.65, 1]) {
        line(
          f === 1 ? '#e6b577' : '#241e31',
          f === 1 ? 3 : 1.5,
          x(0),
          horizon - f * rise(0),
          x(1.16),
          py(1.16) - f * rise(1.16),
        );
      }
      for (let j = 0; j < 26; j++) {
        const d = 1.14 * ((j / 26 + phase * 0.27) % 1) ** 2,
          u = x(d),
          y = py(d),
          r = rise(d);
        line('#261e2a77', 1 + 2 * d, u, y, u, y - r);
        line('#34192e66', 1 + 2 * d, u, y - r, u + side * width * 0.6, y - r);
        if (j % 2 === 0) {
          line(ink, unit * (1 + 5 * d), u, y - r, u, y - r * 2.05);
          oval(u, y - r * 2.05, unit * (1.4 + 4 * d), unit * (1.4 + 4 * d), '#f3bb72');
        }
      }
      for (const f of [1.42, 1.93])
        line(ink, unit * 2, x(0), horizon - f * rise(0), x(1.16), py(1.16) - f * rise(1.16));
    }
    if (water)
      for (let i = 0; i < 92; i++) {
        const d = ((i * 47) % 97) / 98;
        const offset = (i % 2 ? 1 : -1) * (0.77 + 0.07 * Math.sin(i * 27 + (reduced ? 0 : phase * 3)));
        const x = center + half(d) * offset;
        line(
          i % 3 ? '#f9d0815c' : '#ffdf9e96',
          unit * (1 + 2 * d),
          x,
          py(d),
          x + ((i % 5) + 2) * (1 + 3 * d),
          py(d),
        );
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
        const sidewalk = py(d) - unit * (11 + 55 * d);
        if (j % 3 === 0) place(center + side * half(d) * 1.1, sidewalk, size, lamp);
        else if (!water) {
          const n = j + (side === 1 ? 3 : 0);
          place(
            center + side * half(d) * (1.13 + 0.09 * (n % 3)),
            sidewalk,
            size * (0.85 + (n % 3) * 0.12),
            () => {
              if (scatter) g.translate(side * 68 * scatter, -Math.sin(scatter * Math.PI) * 32);
              bystander(n);
            },
          );
        }
      }
    }
    for (const f of debris) {
      place(
        px(f.x, 0.86) + f.age * f.vx * unit,
        py(0.86) + unit * (f.age * f.age * 480 - f.vy * f.age),
        unit,
        () => {
          g.rotate(f.age * f.spin);
          g.fillStyle = f.color;
          g.fillRect(-f.size, -6, 2 * f.size, 10);
        },
      );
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
          polygon(ink, -53, 18, -39, -26, 39, -26, 53, 18);
          polygon('#207373', -47, 13, -35, -22, 35, -22, 47, 13);
          for (const s of [-1, 1]) line('#63ffdf', 4, 44 * s, 12, 34 * s, -21);
          line('#71ffe1', 6, -25, 4, 0, -10, 25, 4);
        });
      if (!row.taken) place(px(row.reward, d), py(d) - (row.ramp ? 29 : 0) * scale, scale, pickup);
      if (!row.broken)
        place(px(hazard(row, seconds), d), py(d), scale, !water && i % 3 === 2 ? seating : barrier);
    }
    if (!reduced && boost > 0) {
      g.save();
      g.globalAlpha = Math.min(1, boost * 3);
      for (let j = 0; j < 22; j++) {
        const d = 0.33 + ((j * 0.38 + phase * 1.48) % 1) * 0.9;
        const u = (j % 2 ? 1 : -1) * (0.92 + (j % 5) * 0.13);
        line(
          j % 3 ? '#b8fcff75' : '#ffdb95c2',
          1 + 2 * d,
          center + u * half(d),
          py(d),
          center + u * half(d + 0.21),
          py(d + 0.21),
        );
      }
      g.restore();
    }
    if (!reduced && caught >= 0)
      flare(g, px(position, 0.86), py(0.86) - 35 * unit, (phase - caught) / 0.4, 112 * unit);
    if (air) oval(px(position, 0.86), py(0.86), unit * (water ? 49 : 23), unit * 8, '#06132580');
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
    if (falling || splash) {
      const f = 1 - Math.max(0, falling) / 2;
      dropX = width * (0.58 + 0.23 * f);
      dropY = height * (0.18 + 0.53 * f * f);
      radius = Math.max(28, Math.min(60, height * 0.083, width * 0.11));
      const y = height * 0.71;
      ellipse(g, '#235874', width * 0.82, y + 12, width * 0.17, 23);
      ellipse(g, '#66d3ea', width * 0.82, y + 10, width * 0.13, 5);
      if (falling) {
        place(dropX, dropY, radius / 52, () => {
          g.rotate(reduced ? 0 : 0.25 * Math.sin(f * 8));
          ellipse(g, '#79ffee', 0, 0, 53);
          ellipse(g, ink, 0, 0, 49);
          box(g, '#fff2d1', -29, -36, 58, 72, 1);
          box(g, '#ae502f', -24, -31, 48, 47);
          lettering(g, '♛', 0, -7, 35, gold);
          lettering(g, 'SEINE', 0, 26, 11, ink);
        });
      } else if (!reduced) {
        for (let j = -4; j <= 4; j++)
          ellipse(
            g,
            '#c0f5ff',
            dropX + j * 52 * (0.5 - splash),
            y - 500 * splash * (0.5 - splash) * (1 + (j % 3) * 0.25),
            4,
          );
      }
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
    if (!water && !dropOffered && seconds > 7.3) {
      dropOffered = true;
      falling = 2;
      jumpButton.textContent = '✋';
      jumpButton.setAttribute('aria-label', 'Catch photo');
      say('The photo! Tap it or press ↑ before it hits the Seine.');
    }
    splash = Math.max(0, splash - dt);
    if (falling && (falling -= dt) <= 0) recover(false);
    seconds += dt * pace * (falling ? 0.33 : boost ? 1.45 : 1);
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
        caught = phase;
        if (Math.abs(position - row.reward) < 0.27) perfect(row.ramp ? 'Ramp launch' : 'Bullseye', row.ramp);
        else sfx('spot');
      } else if (!water && i % 3 === 2 && Math.abs(position - hazard(row, seconds)) < 0.53 && !air) {
        row.broken = true;
        scatter = reduced ? 0 : 1;
        if (!reduced)
          for (let j = 0; j < 18; j++)
            debris.push({
              age: 0,
              x: position,
              vx: 480 * (Math.random() - 0.5),
              vy: 130 + Math.random() * 300,
              spin: 10 * Math.random() - 5,
              size: j % 3 ? 7 : 25,
              color: ['#f6af54', '#f85130', '#fdf2c9'][j % 3],
            });
        impact('clatter');
        boost = 1.2;
        perfect('Terrace shortcut');
        say('Through the café! Boost!');
      } else if (Math.abs(position - hazard(row, seconds)) < 0.49 && !air && !intel?.relaxed) {
        miss();
        haul = Math.max(0, haul - 1);
        shake = 0.5;
        sfx('trivia_miss');
      } else if (
        (air || Math.abs(position - hazard(row, seconds)) >= 0.49) &&
        Math.abs(position - hazard(row, seconds)) < 0.66
      )
        perfect(air ? 'Cleared it!' : 'Near miss');
      checkpoint.haul = haul;
    }
    if (seconds >= length) {
      if (haul >= 3) {
        won = 1;
        sfx('puzzle_solve');
        say('The Fox slips away. His letters reveal the next lead.');
      } else {
        retry = 0.38;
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
          rows.forEach((r) => {
            r.taken = false;
            r.broken = false;
          });
          say(CHASES[kind].prompt);
        }
      } else if (start) advance(dt);
      if (!reduced || start) phase += dt * pace * (boost && !reduced ? 1.45 : 1);
      scatter = Math.max(0, scatter - dt);
      for (let i = debris.length - 1; i >= 0; i--) if ((debris[i].age += dt) > 1.05) debris.splice(i, 1);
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
