import { moodPose } from './trail.js';
import { art } from './fair.js';
import { raining } from './campaign.js';
import { clamp, sparkle, visitor } from './park.js';
import { friends, guest } from './promenade.js';
const atlas = new Image();
atlas.src = 'art/keepsakes.webp';
export function drawPin(c, i, x, y, size) {
  if (!atlas.naturalWidth) return;
  const w = atlas.naturalWidth / 4,
    h = atlas.naturalHeight / 4;
  c.drawImage(
    atlas,
    (i % 4) * w + 1,
    Math.floor(i / 4) * h + 1,
    w - 2,
    h - 2,
    x - size / 2,
    y - size / 2,
    size,
    size,
  );
}
export const pin = (i) =>
  '<i aria-hidden="true" class="pin" style="background-position:' +
  ((i % 4) * 100) / 3 +
  '% ' +
  (Math.floor(i / 4) * 100) / 3 +
  '%"></i>';
const lamps = [
  [636, 536],
  [619, 563],
  [887, 544],
  [963, 574],
  [1036, 575],
  [984, 494],
  [559, 480],
  [690, 689],
  [910, 707],
  [657, 800],
  [945, 800],
  [740, 356],
  [856, 356],
  [746, 435],
  [841, 435],
  [536, 885],
  [1080, 881],
  [788, 311],
  [468, 339],
  [1117, 345],
  [341, 723],
  [987, 731],
];
function glow(c, x, y, r) {
  const halo = c.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, '#fffbd9');
  halo.addColorStop(0.18, '#ffdb6dba');
  halo.addColorStop(1, '#ffb02000');
  c.fillStyle = halo;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
export function light(c, state, t) {
  if (state.time < 8) return;
  c.save();
  c.globalAlpha = clamp((state.time - 7) / 7);
  const sky = c.createLinearGradient(0, 0, 0, 980);
  sky.addColorStop(0, '#f46d747a');
  sky.addColorStop(0.7, '#ffb65722');
  c.fillStyle = sky;
  c.fillRect(-2000, -1500, 6000, 4000);
  if (state.time >= 13 && state.time < 19) {
    const x = 500 + state.time * 13,
      y = 70;
    const sunset = c.createRadialGradient(x, y, 8, x, y, 590);
    sunset.addColorStop(0, '#fff9c2');
    sunset.addColorStop(0.2, '#ffaf4488');
    sunset.addColorStop(0.74, '#fa60552a');
    sunset.addColorStop(1, '#f1485a00');
    c.fillStyle = sunset;
    c.fillRect(0, -400, 1586, 1190);
  }
  const dusk = clamp((state.time - 13) / 7);
  c.globalAlpha = dusk;
  c.fillStyle = '#0b125993';
  c.fillRect(-2000, -1500, 6000, 4000);
  for (let i = 0; i < lamps.length; i++) {
    const [x, y] = lamps[i];
    c.fillStyle = '#352749';
    c.fillRect(x - 1.8, y + 4, 3.6, 31);
    c.fillRect(x - 5, y + 33, 10, 3);
    c.fillRect(x - 7, y - 8, 14, 16);
    glow(c, x, y, 26 + Math.sin(t * 3 + i) * 3);
    sparkle(c, x, y, 8, '#ffffc1');
  }
  for (let i = 0; i < 60; i++)
    sparkle(c, (i * 743) % 1580, 20 + ((i * 13) % 106), 2 + 1.8 * Math.sin(t * 3 + i), '#fff5da');
  c.restore();
}
export function season(c, s, t, w, h) {
  const kind = raining(s) ? 2 : [0, 1, 0, 3][(s.day - 1) % 4];
  if (!kind) return;
  if (kind === 2) {
    c.fillStyle = '#192a5542';
    c.fillRect(0, 0, w, h);
  }
  c.save();
  c.fillStyle = ['', '#ffdee7df', '#cdf8ff9c', '#ffd55aba'][kind];
  for (let i = 0; i < (kind === 2 ? 89 : 36); i++) {
    const f = (i * 0.395 + t * (kind === 2 ? 1.15 : 0.19 + (i % 3) * 0.015)) % 1;
    const x = ((1 + i * 0.712 - f * 0.16) * w) % w,
      y = h * f;
    if (kind === 2) c.fillRect(x, y, 1, 13);
    else {
      c.beginPath();
      c.ellipse(x + 16 * Math.cos(f * 8 + i), y, 4, 2 + Math.sin(t * 4) * 0.6, t + i, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.restore();
}
export function people(c, state, pos, t, moving, face, path, zoom, aspect, mood, cheer) {
  for (let i = 0; i < 12; i++) {
    const [x, y, f] = guest(i, t);
    c.save();
    c.translate(x, y);
    c.scale(0.32 * f, 0.32);
    c.translate(0, Math.sin(t * 12 + i) * 4);
    visitor(c, 0, 0, t + i, true, 1, i);
    c.restore();
  }
  if (path.length) {
    c.save();
    c.strokeStyle = '#fffde8ea';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.setLineDash([2, 15]);
    c.lineDashOffset = -t * 27;
    c.beginPath();
    c.moveTo(...pos);
    for (const p of path) c.lineTo(...p);
    c.stroke();
    c.restore();
  }
  for (const [i, f] of friends.entries()) {
    const [x, y] = f.pos,
      stage = state.errands[i];
    const dy = Math.sin(t * 2.8 + i) * 2;
    const size = 56 + zoom * 10;
    c.fillStyle = '#4a183a66';
    c.beginPath();
    c.ellipse(x, y, 21, 6, 0, 0, Math.PI * 2);
    c.fill();
    drawPin(c, i, x, y - size * 0.48 + dy, size);
    if (stage !== 3) {
      const v = y - size - 10 + dy;
      if (i === 3 || stage === 1) drawPin(c, i === 3 ? 7 : i + 4, x, v, 27);
      else {
        c.font = 'bold 28px Fredoka,sans-serif';
        c.lineWidth = 5;
        c.textAlign = 'center';
        c.lineJoin = 'round';
        c.strokeStyle = '#633039';
        c.strokeText(stage === 2 ? '✓' : '!', x, v + 9);
        c.fillStyle = stage === 2 ? '#70ff9c' : '#fff8aa';
        c.fillText(stage === 2 ? '✓' : '!', x, v + 9);
      }
    }
    if (stage === 1) {
      const [ix, iy] = f.item;
      glow(c, ix, iy - 14, 48);
      drawPin(c, i + 4, ix, iy - 18 + dy * 2, 45);
      sparkle(c, ix + 18, iy - 35, 9 + dy * 3, '#fff8b3');
    }
  }
  c.save();
  c.translate(...pos);
  c.scale(aspect, 1);
  moodPose(c, state, t, mood, cheer);
  visitor(c, 0, 0, t, moving, face, -1, state.gold, cheer > 0);
  if (state.gold) art(c, 15, 0, -83, 39);
  if (state.charm >= 0) drawPin(c, 8 + state.charm, face * 31, -24 + 3 * Math.sin(t * 3), 29);
  c.restore();
}
