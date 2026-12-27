// Keep street traffic in the foreground walkable strip of each panorama.
const streets = new Set([
  'eiffel',
  'arc',
  'opera',
  'passages',
  'montmartre',
  'cite',
  'louvre',
  'westminster',
  'west-end',
  'borough',
  'city',
  'tower',
  'mayfair',
  'bodleian',
  'christ-church',
]);
export function traffic(ctx, s, w, h, t) {
  if (!s) return;
  ctx.save();
  if (s.loc === 'eurostar') {
    const x = (((t * 0.42) % 2.6) - 1.4) * w;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0.24 * w, 0.28 * h, 0.62 * w, 0.19 * h);
    ctx.clip();
    ctx.fillStyle = '#b4c4d6';
    ctx.fillRect(x, 0.32 * h, w, 0.12 * h);
    ctx.fillStyle = '#222c46';
    for (let i = 0; i < 16; i++) ctx.fillRect(x + (i * w) / 16, 0.34 * h, w / 21, h * 0.048);
    ctx.fillStyle = '#dca536';
    ctx.fillRect(x, 0.41 * h, w, h * 0.012);
    ctx.restore();
  }
  if (streets.has(s.loc)) {
    const weather = Math.max(0, Math.sin(t * 0.087 + s.trips));
    ctx.fillStyle = 'rgba(12,32,67,' + (0.07 + weather * 0.19) + ')';
    ctx.fillRect(0, 0, w, h);
    if (weather > 0.45) {
      ctx.strokeStyle = 'rgba(210,237,255,' + (weather - 0.45) * 0.47 + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 170; i++) {
        const x = w * ((i * 0.613 + ((t * 0.05) % 1)) % 1),
          y = h * ((i * 0.207 + t * (0.75 + (i % 4) * 0.07)) % 1);
        ctx.moveTo(x, y);
        ctx.lineTo(x + 3, y + 14);
      }
      ctx.stroke();
    }
    const hat = ['#5f434e', '#886447', '#194960', '#293043', '#1c2033'];
    for (let j = 0; j < 5; j++) {
      const patrol = j === 4,
        dir = j % 2 ? 1 : -1;
      const x = ((j * 0.263 + t * (0.032 + j * 0.004)) % 1) * 1.16 - 0.08;
      const scale = h * (patrol ? 0.00146 : 0.00108 + j * 0.00007),
        step = Math.sin(9 * t + 4 * j);
      ctx.save();
      ctx.translate((dir === 1 ? x : 1 - x) * w, h * (0.903 + 0.014 * j));
      ctx.scale(scale * dir, scale);
      ctx.fillStyle = '#03132455';
      ctx.beginPath();
      ctx.ellipse(-6, 0, 23, 4, 0, 0, 7);
      ctx.fill();
      ctx.strokeStyle = '#1f202d';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 3, -25);
        ctx.lineTo(4 + side * 6 * step, -13);
        ctx.lineTo(10 * step * side, -3);
        ctx.stroke();
      }
      ctx.translate(0, Math.abs(step) * 1.8);
      ctx.fillStyle = hat[j];
      ctx.beginPath();
      ctx.moveTo(-14, -21);
      ctx.lineTo(-8, -52);
      ctx.lineTo(8, -51);
      ctx.lineTo(13, -19);
      ctx.fill();
      ctx.fillStyle = '#ac7854';
      ctx.beginPath();
      ctx.arc(2, -57, 7.8, 0, 7);
      ctx.fill();
      ctx.fillStyle = hat[j];
      ctx.fillRect(-9, -68, 16, 10);
      ctx.fillRect(-12, -61, 25, 3);
      ctx.fillStyle = patrol ? '#f4c86b' : '#e1b182';
      ctx.fillRect(-8, -50, 15, 2);
      ctx.strokeStyle = patrol ? '#303650' : '#453338';
      ctx.beginPath();
      ctx.moveTo(-3, -46);
      ctx.lineTo(-5 - 8 * step, -29);
      ctx.stroke();
      if (patrol) {
        ctx.fillStyle = '#ffe09a26';
        ctx.beginPath();
        ctx.moveTo(9, -35);
        ctx.lineTo(104, -24);
        ctx.lineTo(92, 2);
        ctx.fill();
        ctx.fillStyle = '#ffdb93';
        ctx.fillRect(6, -37, 5, 6);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}
