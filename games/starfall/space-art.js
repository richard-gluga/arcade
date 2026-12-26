// Artwork is generated once and cached. Combat rendering only draws sprites.
const TAU = Math.PI * 2;
const hash = (x, y, seed) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + seed * 31 | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967295; };
function noise(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y); let fx = x - ix, fy = y - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy, seed), b = hash(ix + 1, iy, seed), c = hash(ix, iy + 1, seed), d = hash(ix + 1, iy + 1, seed);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}
function fbm(x, y, seed) { return noise(x, y, seed) * .53 + noise(x * 2.1, y * 2.1, seed) * .26 + noise(x * 4.3, y * 4.3, seed) * .13 + noise(x * 8.6, y * 8.6, seed) * .08; }
function surface(size, draw) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = size; const c = canvas.getContext('2d'), pixels = c.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const rgba = draw((x + .5) / size * 2 - 1, (y + .5) / size * 2 - 1, x, y), i = (y * size + x) * 4; if (rgba) pixels.data.set(rgba, i); }
  c.putImageData(pixels, 0, 0); return canvas;
}
export function asteroidSprite(seed, radius) {
  seed = (seed | 0) % 19; const craters = Array.from({ length: 15 }, (_, i) => ({ x: hash(i, 1, seed) * 1.6 - .8, y: hash(i, 2, seed) * 1.6 - .8, r: .05 + hash(i, 3, seed) * .18 }));
  const shape = a => .82 + .065 * Math.sin(a * 5 + seed) + .06 * Math.cos(a * 7 + seed * 4) + .04 * Math.sin(a * 3 + seed * 2);
  const relief = (x, y) => {
    let h = Math.sqrt(Math.max(0, 1 - (x * x + y * y) / .9)) * .7 + (fbm(x * 9, y * 9, seed) - .5) * .19;
    for (const c of craters) { const d = Math.hypot(x - c.x, y - c.y) / c.r; if (d < 1.3) h += d < 1 ? -.13 * (1 - d * d) : .025 * Math.sin((d - 1) / .3 * Math.PI); }
    return h;
  };
  const sprite = surface(128, (x, y, px, py) => {
    const a = Math.atan2(y, x), d = Math.hypot(x, y), edge = shape(a); if (d > edge) return null;
    const dx = (relief(x + .013, y) - relief(x - .013, y)) * 28, dy = (relief(x, y + .013) - relief(x, y - .013)) * 28;
    const light = Math.max(0, (dx * .55 + dy * .7 + .7) / Math.hypot(dx, dy, 1));
    const macro = Math.max(.04, -x * .55 - y * .65 + Math.sqrt(Math.max(0, 1 - d * d / (edge * edge))) * .55);
    const illumination = macro * (.35 + light * .65), grain = .92 + hash(px, py, seed) * .12, mineral = fbm(x * 18, y * 18, seed + 8), rim = Math.max(0, 1 - (edge - d) * 35) * .24;
    return [(15 + illumination * 160 + mineral * 8) * grain + rim * 30, (22 + illumination * 151 + mineral * 8) * grain + rim * 66, (30 + illumination * 138 + mineral * 8) * grain + rim * 85, Math.min(255, (edge - d) * 128 * 255)];
  });
  sprite.drawSize = radius * 2.38; return sprite;
}
export function nebulaTexture(sector) {
  const palettes = [[[22, 94, 116], [99, 48, 133]], [[172, 58, 35], [115, 33, 72]], [[91, 49, 161], [26, 128, 144]]];
  return surface(384, (x, y) => {
    const n = fbm(x * 2.6 + 7, y * 3.1, sector + 114), detail = fbm(x * 9, y * 9, sector + 71);
    const band = Math.exp(-Math.pow((y + x * .36 - .1 - Math.sin(x * 3) * .18) * 1.6, 2));
    const density = Math.max(0, (n - .26) * 1.5) * band, dust = Math.max(.08, 1 - Math.pow(detail, 3) * 3);
    const mix = Math.min(1, Math.max(0, x * .55 + .5)), [a, b] = palettes[sector];
    return [0, 1, 2].map(i => (a[i] * mix + b[i] * (1 - mix)) * density * dust).concat(255);
  });
}
export function planetTexture(sector) {
  return surface(384, (x, y) => {
    const d = x * x + y * y; if (d > .96) return null; const z = Math.sqrt(1 - d), light = Math.max(0, -x * .58 - y * .48 + z * .42), n = fbm(x * 5 / (z + .5), y * 5, sector + 30), detail = fbm(x * 18, y * 20, 65);
    const base = sector === 0 ? (n > .52 ? [91, 120, 126] : [24, 66, 95]) : sector === 1 ? [185 + 30 * n, 71 + 60 * n, 31 + 30 * n] : [66 + n * 70, 43 + n * 45, 111 + n * 70];
    const cloud = Math.max(0, (detail + n - 1.1) * 2.6), shade = .025 + light * 1.1, rim = Math.pow(1 - z, 5) * light;
    return base.map((c, i) => (c * (.8 + n * .4) + cloud * 110) * shade + rim * [80, 150, 210][i]).concat(Math.min(255, (.96 - d) * 6000));
  });
}
export function drawStation(c, w, h, sector) {
  c.save(); c.translate(w * .78, h * .63); c.rotate(-.33); c.scale(.8, .5); c.globalAlpha = .32;
  const r = h * .28; c.strokeStyle = '#607989'; c.lineWidth = 13; c.beginPath(); c.arc(0, 0, r, .25, TAU - .45); c.stroke();
  c.strokeStyle = '#122538'; c.lineWidth = 8; c.stroke(); c.strokeStyle = ['#94d8ed', '#eaae75', '#c99aff'][sector]; c.lineWidth = 1;
  for (let i = 0; i < 70; i++) { const a = i / 70 * TAU; c.save(); c.rotate(a); c.beginPath(); c.moveTo(r - 6, 0); c.lineTo(r + 6, 0); c.stroke(); if (i % 9 === 0) { c.fillStyle = '#344b5b'; c.fillRect(r - 4, -8, 24, 16); c.fillStyle = c.strokeStyle; c.fillRect(r + 13, -5, 3, 10); } c.restore(); }
  for (const a of [1, 3.3, 5.3]) { c.save(); c.rotate(a); c.fillStyle = '#273d51'; c.fillRect(r - 65, -2, 75, 4); for (const y of [-25, 6]) { c.fillStyle = '#203c53'; c.fillRect(r - 72, y, 55, 19); c.strokeRect(r - 72, y, 55, 19); for (let x = 0; x < 5; x++) { c.beginPath(); c.moveTo(r - 70 + x * 10, y); c.lineTo(r - 70 + x * 10, y + 19); c.stroke(); } } c.restore(); }
  c.restore();
}
