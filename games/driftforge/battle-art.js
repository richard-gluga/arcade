import { relative } from './flight.js';
const tau = Math.PI * 2;
const frames = [
  [47, 10, 332, 361],
  [433, 12, 388, 364],
  [928, 4, 240, 377],
  [29, 386, 365, 352],
  [438, 398, 377, 329],
  [841, 384, 405, 350],
  [0, 743, 418, 442],
  [420, 738, 420, 441],
  [842, 735, 412, 469],
];
const colors = [
  '#ff5063',
  '#ffb84a',
  '#e386ff',
  '#ff443d',
  '#52ffca',
  '#ff5a48',
  '#ffb84a',
  '#36ffda',
  '#b477ff',
];
export function raider(c, image, kind, x, y, size, a) {
  const [u, v, w, h] = frames[kind];
  c.save();
  c.translate(x, y);
  c.rotate(a + Math.PI / 2);
  c.drawImage(image, u, v, w, h, ((-size * w) / h) * 0.5, -size * 0.5, (size * w) / h, size);
  c.restore();
}
export function battleArt(scene, b, { assets, glow, line, circle, label, corners, sprite }) {
  const { c, zoom: z, t, w, h, cx, cy } = scene;
  const project = (o) => scene.project(b, o);
  const visible = (p, r) => p.x >= -r && p.x < w + r && p.y >= -r && p.y < h + r;
  const beam = (a, d, color, width) => {
    line(c, a.x, a.y, d.x, d.y, color + '33', width * 4);
    line(c, a.x, a.y, d.x, d.y, color, width);
  };
  const bar = (p, e, width, offset, color) => {
    c.fillStyle = '#000a1edd';
    c.fillRect(p.x - width / 2 - 2, p.y - offset - 2, width + 4, 8);
    c.fillStyle = color;
    c.fillRect(p.x - width / 2, p.y - offset, width * Math.max(0, e.hp / e.max), 4);
  };
  const pointer = (o, color) => {
    const v = relative(b, o),
      a = Math.atan2(v.y, v.x);
    const reach = Math.min((w * 0.422) / Math.abs(Math.cos(a)), (h * 0.265) / Math.abs(Math.sin(a)));
    if (v.d * z < reach) return;
    const x = cx + Math.cos(a) * reach,
      y = cy + Math.sin(a) * reach;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.beginPath();
    c.moveTo(9, 0);
    c.lineTo(-7, 7);
    c.lineTo(-3, 0);
    c.lineTo(-7, -7);
    c.closePath();
    c.strokeStyle = '#02122e';
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = color;
    c.fill();
    c.restore();
  };
  const target = b.target;
  if ((b.guiding && target) || b.destination) {
    const p = project(b.destination || target);
    c.setLineDash([4, 7]);
    line(c, cx, cy, p.x, p.y, '#88fbffe0', 1.7);
    c.setLineDash([]);
    circle(c, p.x, p.y, 9, '#b7ffff', 1.5);
  }
  if (target && b.radius) {
    const p = project(target),
      r = b.radius * z;
    const color = b.type === 'M' ? '#ffc85e' : b.type === 'R' ? '#61ffd2' : '#52e9ff';
    glow(c, p.x, p.y, r * 1.6, color, 0.21);
    circle(c, p.x, p.y, r, color + 'a6', 2);
    for (let i = 0; i < 4; i++)
      circle(c, p.x, p.y, r + 6, color, 3, t + (i * tau) / 4, t + (i * tau) / 4 + 0.65);
    if (b.charge)
      circle(c, p.x, p.y, r - 7, '#ffc54e', 7, -Math.PI / 2 + 0.45 * tau, -Math.PI / 2 + 0.78 * tau);
    if (b.charge)
      circle(c, p.x, p.y, r - 4, '#ffffff', 4, -Math.PI / 2, tau * (b.charge / b.required) - Math.PI / 2);
    if (b.type === 'M') {
      sprite(c, target.index % 3, p.x, p.y, 153 * z, t * 0.07);
      if (b.charge) beam({ x: cx, y: cy }, p, '#ffbf52', 3);
    } else if (b.type === 'R') raider(c, assets.raiders, 4, p.x, p.y, 108 * z, -Math.PI / 2);
    else if (b.type === 'T') sprite(c, 3, p.x, p.y, 149 * z, t * 0.1, true);
    else circle(c, p.x, p.y, r * 0.74, color, 4);
    label(c, Math.ceil(p.d) + ' m', p.x, p.y + r + 21, 13, color);
  }
  for (const o of b.hazards) {
    const p = project(o);
    glow(c, p.x, p.y, z * o.size, '#ff3926', 0.51);
    circle(c, p.x, p.y, z * o.size, '#ff5f52', 2);
    circle(c, p.x, p.y, (z * o.size * o.left) / 2.4, '#ffd078', 2);
  }
  for (const d of b.cache ? [...b.drops, b.cache] : b.drops) {
    const p = project(d),
      col = d === b.cache ? '#ed90ff' : d.repair ? '#59ff94' : '#ffc653';
    glow(c, p.x, p.y, 65 * z, col, 0.45);
    circle(c, p.x, p.y, 35 * z, col, 1.5, t, t + 5.6);
    label(c, d === b.cache ? '◆' : d.repair ? '+' : '⚡', p.x, p.y + 6, 20, col);
    if (d === b.cache) label(c, 'Cache', p.x, p.y + 35 * z + 15, 12, col);
  }
  if (b.ally) {
    const p = project(b.ally),
      escort = b.type === 'E';
    circle(c, p.x, p.y, 430 * z, '#64fbe255', 1.2);
    glow(c, p.x, p.y, 125 * z, '#0bdcd7', 0.3);
    sprite(
      c,
      escort ? 1 : 3,
      p.x,
      p.y,
      (escort ? 135 : 173) * z,
      escort ? b.ally.angle + Math.PI / 2 : 0,
      true,
    );
    bar(p, b.ally, 76, 92 * z, '#62ffdc');
  }
  for (const e of b.foes) {
    const p = project(e),
      r = e.radius * z * 1.4,
      color = colors[e.kind];
    if (!visible(p, r + 34) && !e.aim) continue;
    if (e.aim && e.kind !== 4) {
      const len = (e.kind === 2 ? 970 : Math.min(735, p.d + 85)) * z;
      const q = { x: p.x + len * Math.cos(e.aim.angle), y: p.y + len * Math.sin(e.aim.angle) };
      c.setLineDash([6, 4]);
      line(c, p.x, p.y, q.x, q.y, e.kind === 2 ? '#fe4fdc' : '#ff6156cc', e.aim.delay < 0.2 ? 2.6 : 1.2);
      c.setLineDash([]);
      glow(c, p.x, p.y, 2.3 * r, color, 0.6);
    }
    if (e.guard) beam(p, project(b.boss), '#70ffda', 2);
    if (e.boss && b.guards) circle(c, p.x, p.y, r, '#59f4c6', 4);
    if (e.tower) {
      circle(c, p.x, p.y, 1.3 * r, color, 2);
      circle(c, p.x, p.y, 1.5 * r, color, 3, -t, -t + 3.4);
    }
    if (e.stun) circle(c, p.x, p.y, 1.3 * r, '#80ecff', 2, t, t + 5.2);
    glow(c, p.x, p.y, r * 1.58, color, e.flash ? 0.75 : 0.23);
    raider(c, assets.raiders, e.kind, p.x, p.y, r * 2, e.kind === 3 ? t : e.angle);
    if (e.flash) {
      c.globalCompositeOperation = 'lighter';
      glow(c, p.x, p.y, r, '#fff6db', 0.64);
      c.globalCompositeOperation = 'source-over';
    }
    if (b.focus === e || b.aim === e)
      corners(c, p.x, p.y, r + 3, b.focus === e ? '#fff' : '#ff8b77', Math.max(6, 14 * z));
    bar(p, e, Math.max(e.boss ? 96 : 32, r * 1.65), r + 12, color);
    if (e.boss) label(c, b.info.boss, p.x, p.y - r - 18, 14, '#ffcabd');
  }
  scene.pilot(b);
  if (b.shield || b.invincible) {
    const color = b.invincible ? '#fffbd5' : '#4deaff';
    glow(c, cx, cy, 92 * z, color, b.invincible ? 0.42 : 0.11);
    circle(c, cx, cy, 81 * z, color + '50', 1);
    circle(c, cx, cy, 81 * z, color, 2.5, -Math.PI / 2, (tau * b.shield) / b.maxShield - Math.PI / 2);
  }
  if (b.boost) circle(c, cx, cy, 90 * z, '#ffce5f', 2, t * 4, t * 4 + 4.4);
  for (const shot of b.shots) {
    const p = project(shot);
    if (!visible(p, 36)) continue;
    const length = (shot.ours ? 38 : 24) * z;
    const color = shot.ours ? '#56efff' : '#ff4531';
    const q = { x: p.x - length * Math.cos(shot.a), y: p.y - length * Math.sin(shot.a) };
    glow(c, p.x, p.y, shot.ours ? 15 : 22, color, 0.76);
    beam(p, q, color, shot.ours ? 3 : 5);
    line(c, p.x, p.y, q.x, q.y, '#fffbc0', 1.6);
  }
  for (const e of b.effects) {
    const p = project(e);
    if (e.type === 'beam') beam(p, project(e.end), e.color, 4);
    else {
      c.globalAlpha = e.ttl * 2;
      circle(c, p.x, p.y, (1 - e.ttl * 2) * 570 * z, '#67eaff', 7);
      glow(c, p.x, p.y, 480 * z, '#56dfff', 0.34);
      c.globalAlpha = 1;
    }
  }
  if (target) pointer(target, '#ffde79');
  for (const e of b.foes) if (e !== target && relative(b, e).d < 700) pointer(e, '#ff6456');
  if (b.invincible && !b.dashTime) {
    c.strokeStyle = b.shieldDelay > 2 ? '#ff775155' : '#51daff33';
    c.lineWidth = 12;
    c.strokeRect(0, 0, w, h);
  }
}
