import { volumes } from './collection.js';
// Hand-drawn program icons on a 32-pixel grid.
const k = '#0b091a',
  w = '#fff',
  a = '#c0c0c8',
  d = '#62627a',
  b = '#1533e0',
  n = '#161484',
  s = '#63ddff',
  r = '#ef1123',
  p = '#ff82ab',
  g = '#00ac65',
  m = '#4affaa',
  o = '#ffb018',
  y = '#ffff64',
  t = '#973d15';
export function icon(name, size) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  c.className = 'icon';
  if (size) c.style.width = size + 'px';
  const ctx = c.getContext('2d');
  function R(x, Y, W, H, col = k) {
    ctx.fillStyle = col;
    ctx.fillRect(x, Y, W, H);
  }
  function box(x, Y, W, H, col = w) {
    R(x, Y, W, H);
    R(x + 1, Y + 1, W - 2, H - 2, col);
  }
  function bevel(x, Y, W, H, col = a, light = w, shade = d) {
    box(x, Y, W, H, shade);
    R(x + 1, Y + 1, W - 3, H - 3, light);
    R(x + 2, Y + 2, W - 4, H - 4, col);
  }
  function L(x, Y, X, V, col = k, z = 1) {
    const count = Math.max(1, Math.abs(X - x), Math.abs(V - Y));
    for (let i = 0; i <= count; i++)
      R(Math.round(x + ((X - x) * i) / count), Math.round(Y + ((V - Y) * i) / count), z, z, col);
  }
  function O(x, Y, W, H, col = k) {
    for (let i = -H; i <= H; i++) {
      const D = Math.round(W * Math.sqrt(1 - (i * i) / (H + 0.25) ** 2));
      R(x - D, Y + i, 2 * D + 1, 1, col);
    }
  }
  function paper(x, Y, W, H, col = w) {
    box(x, Y, W, H, col);
    R(x + W - 2, Y + 1, 1, H - 2, a);
    R(x + 1, Y + H - 2, W - 2, 1, a);
    for (let i = 0; i < Math.floor((H - 2) / 3); i++) R(x + 2, Y + 3 + i * 3, W - 6 - (i % 2) * 3, 1, d);
  }
  function pencil(x, Y) {
    L(x, Y, x + 15, Y - 15, k, 5);
    L(x + 1, Y, x + 15, Y - 14, o, 4);
    L(x + 1, Y, x + 15, Y - 14, y, 2);
    L(x, Y + 4, x + 3, Y + 1, t, 2);
    L(x - 2, Y + 6, x, Y + 4, k, 2);
    L(x + 14, Y - 14, x + 18, Y - 10, r, 2);
  }
  function monitor(col = b) {
    bevel(8, 22, 17, 6);
    bevel(4, 2, 24, 22);
    box(7, 5, 18, 14, col);
    R(21, 20, 3, 1, g);
    L(8, 6, 23, 6, n);
    bevel(2, 26, 28, 5);
    R(5, 28, 21, 1, d);
  }
  function floppy(x, Y, col) {
    box(x, Y, 18, 19, col);
    box(x + 4, Y, 10, 8, a);
    R(x + 10, Y + 1, 2, 5);
    box(x + 3, Y + 10, 12, 9);
    R(x + 5, Y + 13, 8, 1, d);
    R(x + 5, Y + 15, 5, 1, d);
    R(x + 1, Y + 16, 1, 1, w);
  }
  function card(x, Y, col) {
    box(x, Y, 15, 21);
    R(x + 2, Y + 2, 2, 3, col);
    R(x + 11, Y + 16, 2, 3, col);
    if (col === r) {
      O(x + 5, Y + 9, 2, 2, col);
      O(x + 9, Y + 9, 2, 2, col);
      for (let i = 0; i < 5; i++) R(x + 3 + i, Y + 10 + i, 9 - i * 2, 1, col);
    } else {
      O(x + 5, Y + 11, 2, 2, col);
      O(x + 9, Y + 11, 2, 2, col);
      O(x + 7, Y + 8, 2, 2, col);
      R(x + 7, Y + 11, 1, 4, col);
      R(x + 5, Y + 15, 5, 1, col);
    }
  }
  switch (name) {
    case 'file':
      box(1, 5, 27, 22, o);
      box(1, 3, 12, 5, o);
      R(2, 6, 15, 3, y);
      paper(6, 7, 19, 16);
      for (let i = 0; i <= 14; i++) {
        R(5 - Math.floor(i / 4), 12 + i, 27, 1);
        if (i > 0 && i < 14) R(6 - Math.floor(i / 4), 12 + i, 25, 1, i < 3 ? w : i < 12 ? y : o);
      }
      R(17, 16, 8, 4, o);
      R(18, 17, 6, 2, w);
      break;
    case 'control':
      bevel(2, 5, 28, 23);
      box(5, 8, 22, 16, n);
      R(6, 9, 20, 2, s);
      for (let i = 0; i < 3; i++) {
        let x = 9 + 6 * i;
        R(x, 10, 2, 12);
        bevel(x - 2, [14, 11, 16][i], 6, 6, [r, m, o][i]);
      }
      break;
    case 'print':
      paper(7, 1, 18, 20);
      bevel(3, 10, 26, 13);
      bevel(1, 15, 30, 11);
      R(5, 13, 22, 2);
      R(6, 18, 19, 2);
      R(26, 18, 2, 2, g);
      paper(7, 20, 17, 11);
      break;
    case 'clip':
      box(5, 4, 22, 26, t);
      R(6, 5, 20, 23, o);
      paper(8, 7, 16, 19);
      O(16, 4, 4, 4);
      O(16, 4, 3, 3, a);
      R(15, 3, 3, 2);
      bevel(10, 5, 13, 5);
      R(11, 19, 7, 4, b);
      break;
    case 'dos':
    case 'terminal':
      monitor(k);
      L(10, 9, 13, 12, m);
      L(13, 12, 10, 15, m);
      R(15, 14, 6, 2, m);
      if (name === 'terminal') {
        bevel(14, 21, 17, 8);
        for (let x = 17; x < 28; x += 3) R(x, 24, 2, 2, x % 2 ? r : g);
      }
      break;
    case 'setup':
      monitor(s);
      R(8, 14, 16, 4, g);
      O(18, 10, 2, 2, y);
      floppy(14, 13, n);
      break;
    case 'pif':
      floppy(2, 3, b);
      paper(11, 10, 18, 21);
      R(13, 12, 13, 4, n);
      R(15, 13, 4, 2, s);
      R(21, 13, 3, 2, s);
      break;
    case 'read':
      paper(2, 4, 14, 23);
      paper(16, 4, 14, 23);
      R(15, 6, 2, 22, k);
      R(21, 3, 3, 12, r);
      break;
    case 'write':
      paper(3, 2, 22, 28);
      R(6, 5, 14, 7, w);
      for (const x of [6, 12]) {
        L(x, 5, x + 3, 11, n, 2);
        L(x + 3, 11, x + 5, 5, n, 2);
      }
      pencil(12, 22);
      break;
    case 'paint':
      O(13, 18, 12, 10);
      O(13, 18, 11, 9, o);
      O(13, 17, 11, 8, y);
      O(18, 21, 3, 2);
      O(18, 21, 2, 1, w);
      [
        [5, 16, r],
        [10, 12, g],
        [7, 22, b],
        [13, 25, '#a040e0'],
        [17, 12, p],
      ].forEach(([x, Y, col]) => {
        O(x, Y, 2, 2, col);
        R(x - 1, Y - 1, 1, 1, w);
      });
      L(16, 14, 27, 1, k, 4);
      L(17, 14, 28, 2, t, 2);
      L(16, 14, 20, 10, a, 3);
      O(14, 17, 3, 2);
      R(10, 19, 5, 1, n);
      R(13, 16, 2, 2, b);
      break;
    case 'notepad':
      box(5, 4, 22, 26, n);
      box(4, 3, 22, 26, y);
      R(5, 5, 20, 3, o);
      for (let x = 6; x <= 24; x += 4) {
        R(x, 1, 2, 5);
        R(x, 1, 1, 4, w);
      }
      for (let Y = 10; Y < 27; Y += 3) R(5, Y, 20, 1, '#68aeca');
      R(9, 8, 1, 20, p);
      pencil(11, 23);
      break;
    case 'recorder':
      bevel(2, 6, 28, 20);
      box(4, 9, 24, 12, t);
      R(5, 10, 22, 7, w);
      for (const x of [9, 22]) {
        O(x, 14, 4, 4);
        O(x, 14, 2, 2, a);
        R(x - 1, 13, 3, 3);
      }
      R(9, 22, 14, 2, d);
      R(14, 10, 4, 2, r);
      break;
    case 'cardfile':
      box(2, 9, 27, 19, t);
      for (let i = 0; i < 3; i++) {
        box(4 - i, 4 + 4 * i, 25, 13, [s, y, w][i]);
        R(5 + i * 7, 2 + i * 4, 6, 3, [b, r, g][i]);
      }
      R(5, 14, 10, 1);
      R(5, 16, 14, 1);
      bevel(1, 18, 29, 12, o, y, t);
      box(9, 20, 13, 6);
      R(12, 22, 6, 2, d);
      break;
    case 'calendar':
      box(3, 5, 26, 24);
      R(4, 6, 24, 5, r);
      R(5, 6, 20, 1, p);
      for (let x = 6; x < 28; x += 5) bevel(x, 2, 3, 6);
      for (let Y = 13; Y < 28; Y += 4) for (let x = 5; x < 27; x += 4) R(x, Y, 3, 3, x === 5 ? r : n);
      R(12, 16, 5, 5, o);
      break;
    case 'calc':
      bevel(5, 1, 22, 30);
      box(8, 4, 16, 6, '#b6f18e');
      R(20, 6, 2, 2);
      for (let x = 8; x <= 21; x += 4)
        for (let Y = 12; Y < 28; Y += 4) box(x, Y, 4, 4, Y === 12 ? r : x === 20 ? s : w);
      break;
    case 'clock':
      O(16, 16, 14, 14);
      O(16, 16, 13, 13, b);
      O(16, 16, 11, 11, w);
      for (let i = 0; i < 12; i++)
        R(
          Math.round(15.5 + 9 * Math.cos((i * Math.PI) / 6)),
          Math.round(15.5 + 9 * Math.sin((i * Math.PI) / 6)),
          2,
          2,
        );
      L(16, 16, 11, 12, k, 2);
      L(16, 16, 21, 9);
      L(16, 16, 20, 22, r);
      break;
    case 'pack':
      box(3, 9, 26, 19, o);
      R(4, 10, 16, 17, y);
      R(20, 10, 1, 17);
      R(10, 10, 4, 17, t);
      R(21, 17, 7, 4, t);
      for (let i = 0; i < 7; i++) {
        R(3 + i, 9 - i, 26 - i, 1, i === 6 ? k : t);
        R(4 + i, 9 - i, 15, 1, o);
        R(10 + i, 9 - i, 4, 1, y);
      }
      box(6, 16, 11, 6);
      R(8, 18, 6, 1);
      break;
    case 'charmap':
      bevel(2, 3, 28, 26);
      box(5, 6, 22, 19);
      L(8, 21, 14, 9, n, 2);
      L(14, 9, 20, 21, n, 2);
      R(10, 17, 9, 2, n);
      R(7, 21, 5, 2, n);
      R(18, 21, 6, 2, n);
      R(20, 9, 4, 4, r);
      break;
    case 'media':
      box(2, 5, 28, 23);
      R(3, 6, 26, 5);
      R(3, 22, 26, 5);
      for (let x = 4; x < 28; x += 4) {
        R(x, 7, 2, 2, w);
        R(x, 24, 2, 2, w);
      }
      R(3, 11, 26, 11, s);
      for (let i = 0; i < 10; i++) R(12 + i, 10 + Math.floor(i / 2), 1, 12 - 2 * Math.floor(i / 2), n);
      break;
    case 'sound':
    case 'volume':
      for (let i = 0; i < 12; i++) {
        let h = 4 + i;
        R(5 + i, 16 - h, 1, 2 * h);
        if (i < 11) R(5 + i, 17 - h, 1, 2 * h - 2, i < 6 ? o : y);
      }
      box(1, 11, 6, 10, o);
      for (const D of [0, 5]) {
        L(20 + D, 10 - D, 23 + D, 14 - D, b, 2);
        R(23 + D, 14 - D, 2, 4 + 2 * D, b);
        L(23 + D, 18 + D, 20 + D, 22 + D, b, 2);
      }
      break;
    case 'solitaire':
      card(1, 8, k);
      card(9, 2, r);
      card(16, 9, k);
      break;
    case 'freecell':
      card(3, 2, k);
      card(13, 8, r);
      box(1, 21, 14, 8, o);
      R(3, 23, 10, 1, t);
      R(3, 26, 7, 1, t);
      break;
    case 'mines':
      for (let i = 0; i < 4; i++) {
        let dx = Math.round(13 * Math.cos((i * Math.PI) / 4)),
          dy = Math.round(13 * Math.sin((i * Math.PI) / 4));
        L(13 - dx, 17 - dy, 13 + dx, 17 + dy, k, 2);
      }
      O(14, 18, 10, 10);
      O(13, 17, 8, 8, d);
      O(15, 19, 7, 7);
      O(10, 14, 3, 2, w);
      R(27, 1, 2, 18);
      for (let i = 0; i < 12; i++) {
        let h = Math.round((12 - i) / 2);
        R(26 - i, 6 - h, 1, h * 2, r);
      }
      break;
    case 'reversi':
      box(2, 2, 28, 28, g);
      R(3, 15, 26, 1);
      R(15, 3, 1, 26);
      for (const x of [9, 22])
        for (const Y of [9, 22]) {
          O(x, Y, 5, 5);
          O(x, Y - 1, 4, 4, x === Y ? w : k);
          R(x - 2, Y - 3, 3, 1, x === Y ? a : w);
        }
      break;
    case 'suits':
    case 'twentyone':
      card(3, 2, name === 'suits' ? r : k);
      card(13, 8, name === 'suits' ? k : r);
      if (name === 'twentyone')
        for (let i = 0; i < 3; i++) {
          O(8, 28 - i * 3, 6, 3);
          O(8, 27 - i * 3, 5, 2, o);
        }
      break;
    case 'fairway':
    case 'links':
      O(16, 24, 14, 6);
      O(16, 23, 13, 5, g);
      O(10, 23, 4, 2);
      R(9, 2, 2, 22);
      for (let i = 0; i < 14; i++) R(11 + i, 2 + Math.floor(i / 3), 1, 10 - Math.floor(i * 0.7), r);
      if (name === 'fairway') card(16, 10, k);
      else {
        O(24, 20, 4, 4);
        O(24, 19, 3, 3, w);
      }
      break;
    case 'marbles':
    case 'valve':
    case 'bloom':
    case 'divide': {
      const pieces =
        name === 'marbles'
          ? [
              [10, 20, 9, b],
              [21, 10, 7, r],
              [24, 24, 5, g],
            ]
          : name === 'bloom'
            ? [
                [9, 9, 5, b],
                [22, 9, 5, b],
                [9, 22, 5, r],
                [22, 22, 5, g],
              ]
            : [
                [8, 10, 5, r],
                [23, 19, 6, b],
                [11, 25, 3, r],
                [20, 5, 3, b],
              ];
      if (name === 'divide' || name === 'valve') {
        bevel(1, 1, 30, 30, name === 'divide' ? n : a);
        R(15, 3, 2, name === 'divide' ? 26 : 11, w);
        R(15, 20, 2, 8, w);
        if (name === 'divide') R(4, 16, 24, 2, y);
      }
      for (const [x, h, z, col] of pieces) {
        O(x, h, z, z);
        O(x, h, z - 1, z - 1, col);
        O(x - 1, h - 2, 1, 1, w);
      }
      break;
    }
    case 'lantern':
      for (let i = 0; i < 2; i++) {
        const x = 1 + 12 * i,
          h = 2 + 6 * i;
        bevel(x, h, 17, 23, w, w, g);
        for (let j = 0; j < 3; j++) O(x + 5 + (j % 2) * 6, h + 5 + j * 5, 2, 2, i ? g : r);
      }
      break;
    case 'kiln':
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < [3, 2, 1, 2][i]; j++) bevel(2 + 7 * i, 23 - j * 7, 8, 8, [r, o, g, b][i]);
      bevel(16, 2, 8, 8, b);
      bevel(23, 2, 8, 8, b);
      bevel(16, 9, 8, 8, b);
      break;
    case 'cube':
    case 'drop':
    case 'mosaic':
      for (let i = 0; i < 9; i++) {
        const x = 2 + (i % 3) * 9,
          h = 2 + Math.floor(i / 3) * 9;
        box(x, h, 11, 11, name === 'drop' ? n : w);
        if (name === 'cube' && i % 4 === 0) {
          L(x + 2, h + 2, x + 7, h + 7, r, 2);
          L(x + 2, h + 7, x + 7, h + 2, r, 2);
        } else if (name === 'mosaic' || [1, 3, 6, 7, 8].includes(i))
          O(x + 5, h + 5, 3, 3, name === 'drop' ? (i % 2 ? r : y) : [b, g, r, o][i % 4]);
      }
      break;
    case 'postcard':
    case 'slalom':
      box(1, 4, 30, 24, s);
      O(22, 11, 4, 4, y);
      for (let i = 0; i < 12; i++) R(12 - i, 8 + i, i * 2 + 1, 1, i < 5 ? w : n);
      R(2, 20, 28, 7, name === 'postcard' ? b : w);
      if (name === 'slalom') {
        L(6, 25, 25, 10, r, 3);
        L(10, 29, 29, 14, t, 3);
      } else {
        R(23, 15, 2, 9);
        R(18, 23, 11, 2, r);
        R(20, 18, 3, 5, w);
      }
      break;
    case 'pipes':
      bevel(2, 3, 19, 10, a);
      bevel(13, 3, 10, 25, a);
      bevel(13, 19, 17, 10, a);
      bevel(1, 1, 6, 14, b);
      bevel(25, 17, 6, 14, b);
      break;
    case 'ribbon':
      for (let i = 0; i < 10; i++) bevel(2 + i * 2, Math.round(14 + Math.cos(i * 0.7) * 9), 7, 7, m);
      O(23, 7, 5, 5);
      O(23, 7, 4, 4, r);
      R(24, 1, 3, 3, g);
      R(24, 24, 2, 2);
      break;
    case 'crates':
    case 'freight':
      for (let i = 0; i < 3; i++) {
        const x = [2, 15, 8][i],
          h = i === 2 ? 3 : 16;
        bevel(x, h, 14, 14, name === 'freight' && i === 2 ? r : o);
        L(x + 2, h + 2, x + 10, h + 10, t, 2);
        L(x + 2, h + 10, x + 10, h + 2, t, 2);
      }
      break;
    case 'summit':
    case 'thirteen':
      for (let j = 0; j < 3; j++)
        for (let i = 0; i <= j; i++) {
          let x = 11 - j * 5 + i * 10,
            h = j * 8 + 1;
          box(x, h, 10, 13, w);
          O(x + 5, h + 5, 2, 2, i % 2 ? r : k);
        }
      break;
    case 'vault':
      L(7, 24, 21, 10, k, 6);
      L(7, 24, 21, 10, o, 4);
      L(7, 24, 21, 10, y, 2);
      O(22, 9, 8, 8);
      O(22, 9, 7, 7, o);
      O(22, 9, 3, 3);
      L(5, 24, 10, 29, o, 3);
      L(10, 19, 15, 24, o, 3);
      break;
    case 'packs':
      floppy(2, 1, b);
      floppy(11, 6, r);
      bevel(2, 13, 28, 17, n, s, k);
      R(5, 16, 22, 10, b);
      R(10, 17, 3, 8, w);
      R(7, 20, 9, 3, w);
      O(20, 23, 2, 2, r);
      O(24, 19, 2, 2, y);
      break;
    case 'startup':
    case 'apps':
    case 'games':
    case 'main':
    case 'accessories':
      bevel(3, 5, 26, 22);
      box(5, 7, 22, 18);
      R(5, 7, 22, 3, n);
      for (let i = 0; i < 5; i++) {
        let x = 7 + (i % 3) * 6,
          Y = i < 3 ? 12 : 18;
        box(x, Y, 5, 5, [r, s, g, o, p][i]);
      }
      if (name === 'startup') {
        L(23, 14, 15, 23, k, 3);
        L(15, 23, 24, 19, o, 3);
        L(24, 20, 17, 29, k, 3);
        L(22, 14, 16, 22, y, 2);
        L(24, 20, 17, 29, y, 2);
      }
      break;
    default: {
      const vol = volumes.findIndex((v) => v.some(([id]) => id === name));
      if (vol >= 0) {
        const entry = volumes[vol].find(([id]) => id === name);
        const color = [n, '#005f52', '#7c2049', '#4d248d'][vol];
        const accent = [y, m, '#ffb497', s][vol];
        bevel(2, 2, 28, 28, color, accent, k);
        R(5, 25, 22, 2, accent);
        for (let i = 0; i <= vol; i++) R(6 + i * 4, 5, 3, 2, accent);
        ctx.font = 'bold ' + (entry[3].length > 1 ? 15 : 19) + 'px serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = w;
        ctx.fillText(entry[3], 16, 23, 21);
        break;
      }
      monitor();
      box(9, 7, 10, 8);
      R(10, 8, 8, 2, r);
    }
  }
  return c;
}
