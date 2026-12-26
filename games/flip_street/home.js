import { colors, jobs, listing } from './economy.js';
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const rect = (x, y, w, h, c, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const path = (d, c) => `<path d="${d}" fill="${c}"/>`;
const line = (d, c, w = 2) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const g = (x, y, markup, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${markup}</g>`;
const oval = (x, y, w, h, c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
const shade = '#231f4060',
  white = '#fffbeb',
  ink = '#343544',
  wood = '#a35a32';
const roof = ['#426b60', '#cc633b', '#47526d', '#634973', '#b44734', '#46607b', '#d56b39'];
function shrub(x, y, size, flowers = 0) {
  return g(
    x,
    y,
    oval(4, 1, 43, 7, '#2d39256b') +
      many(9, (i) => {
        const a = i * 2.38,
          u = Math.sin(a) * 23,
          v = Math.cos(a) * 9;
        return (
          oval(u, v - 17, 15, 15, '#216046') +
          oval(u - 3, v - 22, 14, 13, '#579841') +
          oval(u - 5, v - 27, 11, 9, '#9dc740')
        );
      }) +
      (flowers > 1
        ? many(19, (i) =>
            oval(
              Math.sin(i * 8) * 30,
              -25 + Math.cos(i * 3.4) * 12,
              4,
              4,
              flowers === 2
                ? ['#fff2ee', '#efbeff', '#889dff'][i % 3]
                : ['#ffa2aa', '#ee5164', '#ffebe5'][i % 3],
            ),
          )
        : ''),
    size,
  );
}
function boards() {
  return [-22, 17]
    .map(
      (a, i) =>
        `<g transform="rotate(${a} 25 35)">` +
        rect(-6, 28, 66, 13, shade) +
        rect(-7, 24, 66, 13, wood) +
        rect(-7, 24, 66, 10, '#cf8853') +
        line('M-4 26h55', '#f6bc7d') +
        oval(-2, 29, 1.6, 1.6, ink) +
        oval(54, 29, 1.6, 1.6, ink) +
        '</g>',
    )
    .join('');
}
function windowAt(x, y, q, damage, c, scale = 1) {
  return g(
    x,
    y,
    rect(-9, 0, 72, 83, shade, 2) +
      [-18, 54]
        .map((a) => rect(a, -3, 14, 75, c) + many(11, (i) => rect(a + 2, i * 6 + 1, 10, 2, shade)))
        .join('') +
      rect(-5, -5, 60, 80, q === 3 ? '#96462d' : white) +
      rect(0, 0, 50, 70, q ? 'url(#glass)' : '#4e5658') +
      (q
        ? path('M0 50L38 0H50V7L2 70H0Z M35 70L50 48V57L41 70Z', '#ffffff55')
        : line('M0 24l15 4 7-9 1 18 22 22', '#232729')) +
      rect(23, 0, 4, 71, white) +
      rect(0, 32, 50, 4, white) +
      (q === 2 ? rect(0, 15, 50, 3, white) : '') +
      rect(-10, -10, 70, 7, white) +
      rect(-11, 73, 72, 7, white) +
      rect(-11, 80, 72, 3, '#c4b7a2') +
      (damage ? boards() : '') +
      (q === 3 ? shrub(24, 84, 0.68, 3) + rect(-5, 72, 60, 12, wood) : ''),
    scale,
  );
}
export function exterior(h, p) {
  const j = p.jobs,
    c = colors[p.paint],
    trim = colors[p.door],
    shingles = [roof[h.i], '#475466', '#cf583b', '#30445a'][j[1]];
  const style = h.i,
    wide = style === 2 || style === 5;
  const mansion = h.d === 3;
  const roofline = () =>
    wide
      ? [285, 450, 615].map((a) => peak(a, 157, 0.59)).join('')
      : style === 4
        ? [350, 545].map((a) => peak(a, 166, 0.62)).join('')
        : style === 6
          ? peak(358, 170, 0.75)
          : style === 0
            ? peak(388, 176, 1.05)
            : peak(450, 169, 0.98);
  const wall = (x, y, w, height) =>
    rect(x, y, w, height, c) +
    rect(x, y, w, height, 'url(#boards)') +
    (!j[3]
      ? rect(x, y, w, height, '#79592a49') +
        many(Math.floor(w / 8), (i) =>
          rect(
            x + ((i * 101) % (w - 16)),
            y + Math.floor(((i * 71) % height) / 11) * 11,
            6 + (i % 11),
            4,
            '#76623c50',
          ),
        )
      : '');
  const roofEdge = (x, y, w, height) =>
    g(
      x,
      y,
      path(`M-20 0L24 -${height}H${w - 24}L${w + 20} 0Z`, shingles) +
        path(`M-20 0L24 -${height}H${w - 24}L${w + 20} 0Z`, 'url(#tiles)') +
        rect(-21, -3, w + 42, 10, ink) +
        rect(-20, -3, w + 40, 6, white) +
        rect(-19, 7, w + 38, 4, shade),
    );
  const peak = (x, y, size) =>
    g(
      x,
      y,
      shadeGable(c) +
        windowAt(-17, -44, j[2], false, trim, 0.63) +
        line('M-105 1L0-102 105 1', ink, 23) +
        line('M-105 1L0-102 105 1', shingles, 18) +
        line('M-107 6L0-97 107 6', white, 8) +
        line('M-35-59H35M0 -59v-30', white, 5),
      size,
    );
  const post = (x) =>
    rect(x + 6, 282, 23, 117, shade) +
    rect(x, 282, 18, 120, '#dcc8ab') +
    rect(x, 282, 12, 120, white) +
    rect(x - 4, 283, 26, 9, white) +
    rect(x - 6, 379, 30, 24, '#916451') +
    rect(x - 7, 373, 32, 7, white);
  function shadeGable(color) {
    return path('M-96 12V0L0 -94L96 0V12Z', color) + path('M-96 12V0L0 -94L96 0V12Z', 'url(#boards)');
  }
  const wing = (x, garage) =>
    g(
      x,
      0,
      wall(0, 290, 147, 118) +
        roofEdge(0, 290, 147, 59) +
        rect(0, 301, 147, 10, shade) +
        (garage
          ? rect(11, 310, 124, 99, ink) +
            rect(16, 314, 114, 94, white) +
            many(7, (i) => rect(16, 323 + 12 * i, 114, 2, '#c7b9ad')) +
            many(4, (i) => rect(21 + i * 27, 320, 23, 16, 'url(#glass)'))
          : windowAt(43, 316, j[12], false, trim)) +
        rect(0, 407, 147, 7, ink),
    );
  const x = 202;
  return `<svg aria-label="Front elevation of ${h.address}" class="building" viewBox="0 0 900 540" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="boards" width="10" height="11" patternUnits="userSpaceOnUse">${rect(0, 0, 10, 2, '#35243832') + rect(0, 2, 10, 1, '#fffeddab')}</pattern>
    <pattern id="tiles" width="42" height="20" patternUnits="userSpaceOnUse">${line('M0 9H42M0 19H42M10 0V9M31 10V19', '#17193d53') + rect(0, 0, 42, 1, '#fff6d980') + rect(0, 10, 42, 1, '#fff6d980') + rect(11, 0, 20, 9, '#fff5bf1a')}</pattern>
    <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#275c88"/><stop offset=".6" stop-color="#81d1ec"/><stop offset=".61" stop-color="#e3faff"/><stop offset="1" stop-color="#ffcc64"/></linearGradient>
    </defs>
    ${oval(470, 416, 333, 20, '#29441e66')}
    ${j[12] ? wing(63, false) : ''}${j[13] ? wing(684, true) : ''}
    ${rect(x, 185, 496, 229, ink) + wall(x, 179, 496, 218) + rect(x, 186, 496, 29, shade) + rect(x, 182, 11, 213, white) + rect(687, 182, 11, 213, white)}
    ${rect(601, 78, 40, 103, '#9d5641') + many(10, (i) => rect(601, 80 + i * 9, 40, 1, '#e5bc9a')) + rect(596, 72, 50, 11, '#78493d') + rect(596, 72, 50, 4, '#e5bc9a')}
    ${roofEdge(x, 181, 496, 81 + (wide ? 0 : 6))}
    ${roofline()}
    ${[265, 427, 592].map((a, i) => windowAt(a, 205, j[2], !j[2] && i === 0, trim, 0.76)).join('')}
    ${j[1] ? '' : g(255, 128, path('M-4 34L8 -9L82 -3L94 37Z', '#476686') + line('M3 26L8 -9L74 -3L93 33M24 25L32 -5L60 30', '#769ab2', 4) + line('M0 32l89 4M6 -8L81 -4', '#39404d', 3))}
    ${
      j[14]
        ? g(
            wide ? 481 : style === 4 ? 390 : 540,
            111,
            many(
              3,
              (i) =>
                rect(44 * i, 0, 42, 55, '#283757', 1) +
                many(5, (k) => rect(44 * i, 2 + k * 11, 42, 1, '#c0d8ec')) +
                rect(44 * i + 20, 0, 1, 55, '#b8dbff'),
            ),
            wide ? 0.74 : 0.86,
          )
        : ''
    }
    ${rect(x, 276, 496, 116, shade) + windowAt(264, 298, j[2], !j[2], trim) + windowAt(586, 298, j[2], false, trim)}
    ${g(417, 291, rect(-6, -6, 78, 111, white) + rect(0, 0, 66, 105, ink) + rect(4, 3, 58, 102, trim) + [10, 34].map((a) => rect(a, 9, 21, 40, j[4] === 2 ? 'url(#glass)' : shade, 2) + rect(a, 58, 21, 39, shade, 1) + rect(a + 3, 61, 17, 33, trim)).join('') + (j[4] === 3 ? oval(33, 26, 18, 20, 'url(#glass)') : '') + oval(54, 52, 4, 4, '#fbc23d') + (!j[4] ? line('M11 3v21l17 17-4 14 7 13', '#373348') : ''))}
    ${[227, 354, 528, 653].map(post).join('') + roofEdge(206, 278, 488, 28)}
    ${style === 0 || style === 3 || style === 4 ? [242, 542].map((x) => g(x, 355, rect(0, 0, 115, 6, white) + rect(0, 36, 115, 5, white) + many(9, (i) => rect(6 + i * 12, 4, 5, 33, white)))).join('') : ''}
    ${style === 1 || style === 5 || mansion ? path('M364 276L449 225L536 276Z', c) + path('M364 276L449 225L536 276Z', 'url(#boards)') + line('M360 276L449 225L539 276', ink, 12) + line('M360 277L449 226L539 277', white, 7) + oval(450, 254, 14, 14, white) + oval(450, 254, 11, 11, 'url(#glass)') + line('M450 244V264M440 254H460', white, 2) : ''}
    ${j[11] ? [390, 512].map((x) => g(x, 298, rect(-6, -1, 14, 24, ink, 3) + rect(-4, 4, 10, 16, '#ffe769', 2) + oval(1, 10, 26, 26, '#ffe26730'))).join('') : ''}
    ${rect(194, 396, 512, 9, white) + rect(194, 405, 512, 9, '#816158') + many(3, (i) => rect(389 - 9 * i, 404 + i * 7, 122 + 18 * i, 8, '#816158') + rect(389 - 9 * i, 404 + i * 7, 122 + 18 * i, 4, '#ebd4b7'))}
    ${!j[15] ? line('M337 289l-4 23 11 13 -18 21 12 38M622 387l8 13 -5 11', '#473236', 4) : ''}
    ${style === 3 || mansion ? g(207, 186, wall(-43, 0, 86, 222) + windowAt(-20, 17, j[2], false, trim, 0.8) + windowAt(-20, 122, j[2], false, trim, 0.8) + path('M-61 0L0-126 61 0Z', shingles) + path('M-61 0L0-126 61 0Z', 'url(#tiles)') + rect(-62, -3, 124, 8, white) + oval(0, -124, 6, 7, '#ffa32e')) : ''}
    ${j[5] ? [152, 212, 269, 330, 565, 630, 690, 749].map((a, i) => shrub(a, 423, i % 2 ? 1.12 : 0.85, j[5])).join('') : many(45, (i) => g(i % 2 ? 140 + i * 5 : 530 + i * 5, 425 + (i % 10), path('M0 0L-8 -31L2-18L6 -45L10 -18L29 -33L17 -1Z', i % 3 ? '#73792f' : '#8e9945'), 0.45 + (i % 5) * 0.14))}
    ${
      !j[0]
        ? g(
            201,
            407,
            rect(-8, -34, 54, 53, wood) +
              rect(-8, -34, 54, 8, '#ddaa6b') +
              line('M-4 14L42-21', '#dfac73', 8) +
              many(4, (i) => rect(-45 + i * 7, 17 + i * 8, 134, 8, i % 2 ? wood : '#e3ab6b')),
          ) +
          g(
            647,
            426,
            many(
              3,
              (i) =>
                oval(i * 34, -i * 11, 29, 32, ink) +
                oval(i * 34 - 8, -i * 11 - 11, 14, 13, '#44475d') +
                rect(i * 34 - 4, -i * 11 - 34, 12, 7, '#111d2c'),
            ),
          )
        : ''
    }
    </svg>`;
}
export function house(s, inside, before) {
  const h = listing(s),
    p = before ? { ...s.project, jobs: Array(16).fill(0), paint: h.paint, door: h.door } : s.project;
  if (!inside) return `<div class="yard yard${h.d}">${exterior(h, p)}</div>`;
  return `<div class="inside floor${p.jobs[8]} ${p.jobs[11] ? 'lights' : ''}">${[6, 7, 9, 10].map((i, n) => `<button data-do="room" data-i="${i}" class="room" style="background-position:${(n * 100) / 3}% ${(p.jobs[i] * 100) / 3}%"><span>${jobs[i][0]} ${p.jobs[i] ? '✓' : ''}</span></button>`).join('')}</div>`;
}
