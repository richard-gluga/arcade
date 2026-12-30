// Artwork uses local coordinates so the same pieces can sit on the rug and in the furniture.
export function surface(canvas, width, height, units = width) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const c = canvas.getContext('2d');
  c.scale(canvas.width / units, canvas.height / (height * units / width));
  c.lineJoin = c.lineCap = 'round';

  function paint(shape, fill, line, weight = 4) {
    if (fill) {
      c.fillStyle = fill;
      c.fill(shape);
    }
    if (line) {
      c.lineWidth = weight;
      c.strokeStyle = line;
      c.stroke(shape);
    }
  }
  function path(data, ...inks) {
    paint(new Path2D(data), ...inks);
  }
  function rect(x, y, w, h, radius, ...inks) {
    const p = new Path2D();
    p.roundRect(x, y, w, h, radius);
    paint(p, ...inks);
  }
  function oval(x, y, rx, ry, ...inks) {
    const p = new Path2D();
    p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    paint(p, ...inks);
  }
  function shade(top, bottom, ...colors) {
    const gradient = c.createLinearGradient(0, top, 0, bottom);
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
    return gradient;
  }
  function place(x, y, scale, degrees, draw) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.rotate(degrees * Math.PI / 180);
    draw();
    c.restore();
  }
  function star(x, y, size, fill, edge = fill) {
    place(x, y, size / 100, 0, () => {
      path('M0-46 14-17 46-12 23 10 29 41 0 26-29 41-23 10-46-12-14-17Z', fill, edge, 13);
    });
  }
  return {c, path, rect, oval, shade, place, star};
}
