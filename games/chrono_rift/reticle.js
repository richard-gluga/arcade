// Draw in screen pixels so the target stays legible on both arena renderers.
export function drawReticle(ctx, x, y, radius, width, height, boss) {
  const top = (width <= 740 ? 114 : 70) + (boss ? 68 : 0);
  const bottom = height - 60;
  const cx = Math.max(16, Math.min(width - 16, x));
  const cy = Math.max(top + 12, Math.min(bottom - 12, y));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  if (x !== cx || y !== cy) {
    // Point toward a target offscreen or underneath the flight instruments.
    ctx.rotate(Math.atan2(y - cy, x - cx));
    ctx.moveTo(-4, -6);
    ctx.lineTo(4, 0);
    ctx.lineTo(-4, 6);
  } else {
    const r = Math.max(13, radius + 5);
    const tick = Math.min(10, r * 0.35);
    for (let i = 0; i < 4; i++) {
      ctx.moveTo(r - tick, -r);
      ctx.lineTo(r, -r);
      ctx.lineTo(r, -r + tick);
      ctx.rotate(Math.PI / 2);
    }
  }
  ctx.strokeStyle = '#021127';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = '#84ffff';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}
