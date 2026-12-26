import { linkColors } from './construction.js';

// Orthographic construction markings use the same projection as the colony.
export function siteOverlay(c, project, unit, elevation, plan, tool, rotation, pinned, time, drawModel) {
  const { point, points, link, error } = plan;
  const p = project(point);
  const color = error ? '#ff756b' : '#57ffcf';
  const depth = unit * elevation;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';
  for (const v of points) {
    if (v === point) continue;
    const q = project(v);
    const d = Math.max(4, Math.min(9, unit * 0.17));
    c.beginPath();
    c.moveTo(q.x, q.y - d);
    c.lineTo(q.x + d, q.y);
    c.lineTo(q.x, q.y + d);
    c.lineTo(q.x - d, q.y);
    c.closePath();
    c.fillStyle = '#092536cb';
    c.fill();
    c.strokeStyle = '#95ffe8cc';
    c.lineWidth = 1.4;
    c.stroke();
    c.fillStyle = '#c1fff5';
    c.fillRect(q.x - 1.3, q.y - 1.3, 2.6, 2.6);
  }
  if (plan.partner) {
    const q = project(plan.partner);
    c.save();
    c.strokeStyle = '#6dffce';
    c.lineWidth = 2;
    c.setLineDash([6, 4]);
    c.lineDashOffset = -time * 20;
    c.beginPath();
    c.ellipse(q.x, q.y, unit * 2.65, depth * 2.65, 0, 0, 2 * Math.PI);
    c.stroke();
    c.restore();
  }
  if (!error && link) {
    const q = project(link.parent);
    const tint = linkColors[link.type];
    c.beginPath();
    c.moveTo(q.x, q.y);
    c.lineTo(p.x, p.y);
    c.strokeStyle = '#08172acc';
    c.lineWidth = 8;
    c.stroke();
    c.lineWidth = 2.6;
    c.strokeStyle = tint;
    c.setLineDash([9, 6]);
    c.lineDashOffset = -time * 24;
    c.stroke();
    c.setLineDash([]);
    c.beginPath();
    c.arc(q.x, q.y, 7, 0, Math.PI * 2);
    c.fillStyle = '#07152f';
    c.fill();
    c.lineWidth = 2;
    c.stroke();
    c.beginPath();
    c.arc(q.x, q.y, 3, 0, Math.PI * 2);
    c.fillStyle = tint;
    c.fill();
  }
  if (tool === 'tunnel' || tool === 'shelter') {
    const range = tool === 'tunnel' ? 6 : 10;
    c.beginPath();
    c.ellipse(p.x, p.y, unit * range, depth * range, 0, 0, Math.PI * 2);
    c.fillStyle = '#9d86ff19';
    c.fill();
    c.lineWidth = 1.7;
    c.strokeStyle = '#d1bfffcc';
    c.setLineDash([7, 6]);
    c.stroke();
    c.setLineDash([]);
  }
  // The bright bevels and moving hatch remain legible under the ghost at night.
  const radius = tool === 'rocket' ? 2.46 : 2.14;
  c.save();
  c.translate(p.x, p.y);
  c.scale(unit, depth);
  c.rotate((rotation * Math.PI) / 2);
  c.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) * Math.PI) / 6;
    c.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
  }
  c.closePath();
  c.fillStyle = error ? '#ab263b70' : '#0ab39547';
  c.fill();
  c.strokeStyle = '#081b2d';
  c.lineWidth = 6 / unit;
  c.stroke();
  c.strokeStyle = color;
  c.lineWidth = 3 / unit;
  c.stroke();
  c.clip();
  c.beginPath();
  for (let x = -6; x < 6; x += 0.45) {
    c.moveTo(x, -3);
    c.lineTo(x + 4, 3);
  }
  c.lineWidth = 1.4 / unit;
  c.strokeStyle = color + '70';
  c.stroke();
  c.restore();
  c.globalAlpha = error ? 0.4 : 0.66;
  drawModel();
  c.globalAlpha = 1;
  c.translate(p.x, p.y);
  c.scale(unit, depth);
  c.beginPath();
  c.arc(0, 0, radius, 0, Math.PI);
  c.lineWidth = 4 / unit;
  c.strokeStyle = '#071628';
  c.stroke();
  c.lineWidth = 2 / unit;
  c.strokeStyle = color;
  c.stroke();
  c.rotate((rotation * Math.PI) / 2);
  c.strokeStyle = color;
  c.lineWidth = 3 / unit;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.arc(0, 0, radius + 0.13, (i * Math.PI) / 2 - 0.27, (i * Math.PI) / 2 + 0.27);
    c.stroke();
  }
  // A single directional arrow identifies the front, even on a round shaft.
  c.beginPath();
  c.moveTo(0, radius + 0.85);
  c.lineTo(-0.48, radius + 0.18);
  c.lineTo(0, radius + 0.3);
  c.lineTo(0.48, radius + 0.18);
  c.closePath();
  c.lineWidth = 3 / unit;
  c.strokeStyle = '#071628';
  c.stroke();
  c.fillStyle = color;
  c.fill();
  if (pinned) {
    c.beginPath();
    c.arc(0, 0, radius + 0.34, 0, 2 * Math.PI);
    c.lineWidth = 1.6 / unit;
    c.strokeStyle = color + 'c0';
    c.setLineDash([0.11, 0.22]);
    c.stroke();
  }
  c.restore();
}
