import { art } from './fair.js';
import { distance } from './promenade.js';
import { discoveries, venues, unlocked } from './campaign.js';
import { sparkle } from './park.js';
import { performer } from './outings.js';
export function landscape(c, s, pos, t, zoom, hunt) {
  if (hunt) {
    const [x, y] = hunt.targets[hunt.index].point;
    art(c, 15, x, y - 24 + 6 * Math.sin(5 * t), 68);
    for (let j = 0; j < 8; j++)
      sparkle(c, x + 33 * Math.sin(t + j * 0.78), y - 22 + 32 * Math.cos(t + j * 0.78), 7, '#ffffad');
    return;
  }
  const f = performer(s, t);
  if (f.available) {
    const [x, y] = f.point;
    c.fillStyle = '#4a183a66';
    c.beginPath();
    c.ellipse(x, y, 21, 6, 0, 0, Math.PI * 2);
    c.fill();
    art(c, f.i, x, y - 37 + 4 * Math.sin(t * 7), 74, 0.07 * Math.sin(t * 6));
    sparkle(c, x + 17, y - 72, 10 + 3 * Math.sin(7 * t), '#fff366');
  }
  if (zoom < 0.3) return;
  for (const [i, d] of discoveries.entries()) {
    if (s.secrets & (1 << i) || distance(pos, d.point) > 205) continue;
    const [x, y] = d.point;
    art(c, 12, x, y - 15, 28 + 5 * Math.cos(t * 4));
    sparkle(c, x + 15, y - 28, 7 + 4 * Math.sin(t * 6), '#ffee9f');
  }
  for (const [i, v] of venues.entries()) {
    if (i === 3 && !unlocked(s, 1)) continue;
    const [x, y] = v.point;
    c.save();
    c.translate(x, y - 33);
    c.beginPath();
    c.arc(0, 0, 28, 0, 2 * Math.PI);
    c.fillStyle = '#143669';
    c.fill();
    c.lineWidth = 3;
    c.strokeStyle = '#ffdb70';
    c.stroke();
    art(c, v.sprite, 0, -3, 51, 0.05 * Math.sin(t * 3 + i));
    c.restore();
  }
}
export function moodPose(c, s, t, mood, celebrate) {
  if (mood === 'dizzy') {
    c.rotate(0.125 * Math.sin(t * 7));
    for (let j = 0; j < 3; j++)
      sparkle(c, Math.sin(t * 5 + j * 2.09) * 24, -92 + 5 * Math.cos(t * 5 + j * 2.09), 7, '#fff277');
  } else if (mood === 'tired') c.scale(1, 0.92 + 0.025 * Math.sin(t * 4));
  else if (mood === 'nervous') c.translate(2.4 * Math.sin(t * 45), 0);
  if (celebrate > 0) {
    c.translate(0, -25 * Math.abs(Math.sin(celebrate * 6)));
    for (let j = 0; j < 8; j++)
      sparkle(c, 52 * Math.sin(j * 24 + t), -32 - 95 * ((j * 0.314 + t) % 1), 7, '#ffdf42');
  }
  if (mood === 'excited') art(c, 12, 26, -94 + Math.sin(t * 5) * 5, 22);
}
