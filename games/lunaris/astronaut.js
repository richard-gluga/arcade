import { blueprints, dist } from './simulation.js';
import { craters, consolePoint } from './surface.js';

export function suit(c, image, p, player, u, moving, time, night = 0) {
  const size = 1.83 * u,
    row = moving ? 1 + (Math.floor(time * 10) % 8) : 0,
    col = Math.round(player.heading / 2) % 8;
  c.save();
  c.translate(p.x, p.y);
  if (night > 0.04) {
    const angle = (player.heading * Math.PI) / 8;
    c.save();
    c.scale(1, 0.579);
    c.rotate(angle);
    const light = c.createRadialGradient(u, 0, 0, 2 * u, 0, 3.7 * u);
    light.addColorStop(0, '#c8fcff70');
    light.addColorStop(1, '#76c4ff00');
    c.globalCompositeOperation = 'lighter';
    c.globalAlpha = night;
    c.fillStyle = light;
    c.beginPath();
    c.moveTo(-0.3 * u, 0);
    c.arc(0, 0, 5.7 * u, -0.51, 0.51);
    c.fill();
    c.restore();
  }
  c.beginPath();
  c.ellipse(0, 0, 0.44 * u, 0.2 * u, 0, 0, Math.PI * 2);
  c.fillStyle = '#040919ba';
  c.fill();
  c.strokeStyle = '#7fffe4';
  c.lineWidth = 1.55;
  c.stroke();
  const bob = moving ? 0 : 0.014 * u * Math.sin(time * 3);
  if (image.naturalWidth)
    c.drawImage(image, col * 160, row * 160, 160, 160, -size / 2, -size / 2 - 0.53 * u + bob, size, size);
  c.restore();
}

export function bootprints(c, project, trail, r, u) {
  if (!trail.length || dist(trail.at(-1), r) > 0.92) {
    const a = (r.heading * Math.PI) / 8;
    const side = trail.length ? -trail.at(-1).side : 1;
    trail.push({ ...r, side, a });
    if (trail.length > 32) trail.shift();
  }
  c.save();
  c.scale(1, 0.579);
  for (let i = 0; i < trail.length - 1; i++) {
    const point = trail[i],
      p = project(point);
    c.save();
    c.translate(p.x, p.y / 0.579);
    c.rotate(point.a);
    c.globalAlpha = 0.76 * (1 - (trail.length - i) / 36);
    c.fillStyle = '#111524';
    c.fillRect(-u * 0.15, point.side * 0.157 * u, 0.29 * u, 0.152 * u);
    c.fillStyle = '#d2d7e081';
    for (let j = -1; j <= 1; j++) c.fillRect(j * 0.082 * u, point.side * 0.157 * u, 0.031 * u, 0.152 * u);
    c.restore();
  }
  c.restore();
}

function tag(c, p, text, color) {
  c.save();
  c.font = '700 12px Space,sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const w = c.measureText(text).width + 17;
  c.beginPath();
  c.roundRect(p.x - w / 2, p.y - 11, w, 22, 7);
  c.fillStyle = '#081526ed';
  c.fill();
  c.lineWidth = 1;
  c.strokeStyle = color + '8f';
  c.stroke();
  c.fillStyle = color;
  c.fillText(text, p.x, p.y + 0.5);
  c.restore();
}

export function markers(c, s, project, u, w, h, t, route, sprites) {
  const walking = s.x.walking;
  for (const v of craters(s)) {
    const p = project(v),
      done = s.taken.includes(v.id);
    if (p.x < -70 || p.x > w + 70 || p.y < 0 || p.y > h + 65) continue;
    const tint = done ? '#80e6cd' : '#f3c169';
    c.save();
    c.translate(p.x, p.y);
    c.lineWidth = 2;
    c.strokeStyle = tint;
    c.fillStyle = '#111e3775';
    c.beginPath();
    c.ellipse(0, 0, u * 0.55, u * 0.31, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    if (done) c.drawImage(sprites.flag, -1.14 * u, -1.62 * u, 2.28 * u, 2.28 * u);
    else c.drawImage(sprites[v.mineral], -1.19 * u, -1.34 * u, 2.38 * u, 2.38 * u);
    if (!done) {
      c.globalAlpha = 0.65 + 0.28 * Math.sin(t * 4);
      c.beginPath();
      c.ellipse(0, 0, 1.13 * u, 0.65 * u, 0, 0, Math.PI * 2);
      c.setLineDash([6, 6]);
      c.stroke();
    }
    c.restore();
    tag(c, { x: p.x, y: p.y - u * (done ? 1.31 : 0.88) - 12 }, v.name + (done ? ' ✓' : ''), tint);
  }
  if (!walking) return;
  const parked = project(s.x.parked);
  tag(c, { x: parked.x, y: parked.y - 1.44 * u - 6 }, 'Parked', '#ffbc71');
  if (!route) return;
  c.save();
  c.lineWidth = 2;
  c.strokeStyle = '#70f8de';
  c.setLineDash([6, 5]);
  c.lineDashOffset = -14 * t;
  c.beginPath();
  for (const v of [s.rover, ...route.points]) {
    const p = project(v);
    c.lineTo(p.x, p.y);
  }
  c.stroke();
  c.restore();
}

export function drawRoom(c, scene, image, room, project, u, w, h, t, moving, target) {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, 0.69 * Math.max(w, h));
  g.addColorStop(0, '#29455e');
  g.addColorStop(1, '#070e1d');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const p = project({ x: 0, y: 0 });
  const sy = p.y - 0.815 * u;
  c.save();
  c.beginPath();
  for (let x = p.x % 40; x < w; x += 40) {
    c.moveTo(x, 0);
    c.lineTo(x, h);
  }
  for (let y = sy % 40; y < h; y += 40) {
    c.moveTo(0, y);
    c.lineTo(w, y);
  }
  c.strokeStyle = '#a6d3ff0c';
  c.stroke();
  if (h > 1.28 * w && h - 7 * u > 365) {
    c.font = '700 19px Space,sans-serif';
    c.textAlign = 'center';
    c.fillStyle = '#edfaff';
    c.fillText(blueprints[room.module.kind][0], p.x, sy - 3.62 * u - 34);
    c.fillStyle = '#b0c9df';
    c.font = '500 13px Space,sans-serif';
    c.fillText('Tap the console or walk to the airlock', p.x, sy + 3.55 * u + 43);
  }
  c.restore();
  if (scene.naturalWidth) c.drawImage(scene, p.x - 5.7 * u, sy - 5.7 * u, u * 11.4, u * 11.4);
  else {
    c.fillStyle = '#263f56';
    c.fillRect(p.x - 4 * u, sy - 3 * u, 8 * u, 6 * u);
  }
  // Status displays on the rear console and the two illuminated exit markers.
  c.save();
  for (let j = -1; j <= 1; j++) {
    c.fillStyle = ['#7af3f6', '#c4fff8', '#92eaff'][1 + j];
    for (let i = 0; i < 10; i++) {
      const v = 0.055 + 0.153 * Math.abs(Math.sin(t * 2.8 + j * 2.1 + i * 0.55));
      c.fillRect(p.x + u * (j * 1.187 - 0.361 + i * 0.075), sy - u * (1.581 + v), 0.052 * u, v * u);
    }
  }
  if (target) {
    const q = project(target);
    c.strokeStyle = '#92ffdf';
    c.lineWidth = 1.6;
    c.beginPath();
    c.ellipse(q.x, q.y, u * 0.33, u * 0.194, 0, 0, 2 * Math.PI);
    c.stroke();
  }
  if (u > 48)
    tag(c, { x: p.x, y: sy - 1.61 * u }, room.label, dist(room, consolePoint) < 1.2 ? '#8affc8' : '#8aeaff');
  tag(c, { x: p.x, y: sy + 3.26 * u }, 'Airlock', '#9dfddd');
  suit(c, image, project(room), room, u * 1.07, moving, t);
  c.restore();
}
