export const range = (n) => Array.from({ length: n }, (_, i) => i);
export const rand = (n) => Math.floor(Math.random() * n);
export const clamp = (n, l, h) => Math.max(l, Math.min(n, h));
export const directions = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
export const arrows = ['→', '↓', '←', '↑'];
export const steer = (fn) => Object.fromEntries([2, 3, 1, 0].map((i) => [arrows[i], () => fn(i)]));
export const cells = (n, x, y) => Math.floor((x * n) / 480) + n * Math.floor((y * n) / 480);
export const near = (i, w, h = w) =>
  directions.map(([dx, dy]) => {
    const x = (i % w) + dx,
      y = Math.floor(i / w) + dy;
    return x < 0 || x >= w || y < 0 || y >= h ? -1 : y * w + x;
  });
export const ivory = '#fff7d9',
  gold = '#ffda58',
  blue = '#173576',
  green = '#006851',
  red = '#b5203c',
  sky = '#8cdcec',
  ink = '#131a30';
export function brushes(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.height = 960;
  ctx.scale(2, 2);
  function rect(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  }
  function fill(c = ink) {
    rect(0, 0, 480, 480, c);
  }
  function dot(x, y, r, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function line(x, y, u, v, c, w = 3) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.stroke();
  }
  function text(t, x, y, s = 22, c = ivory, limit = 465) {
    ctx.fillStyle = c;
    ctx.font = 'bold ' + s + 'px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t, x, y, limit);
  }
  function tile(x, y, w, h, c = ivory) {
    rect(x, y, w, h, ink);
    rect(x + 1, y + 1, w - 3, h - 3, c);
    rect(x + 1, y + 1, w - 3, 3, '#ffffff66');
    rect(x + 1, y + 1, 3, h - 3, '#ffffff66');
    rect(x + 3, y + h - 5, w - 5, 3, '#0003');
    rect(x + w - 5, y + 2, 3, h - 4, '#0003');
  }
  function gem(x, y, r, c) {
    dot(x, y, r, ink);
    dot(x, y - 1, r - 2, c);
    dot(x - r * 0.25, y - r * 0.35, r * 0.22, '#ffffffaa');
  }
  return { ctx, rect, fill, dot, line, text, tile, gem };
}
