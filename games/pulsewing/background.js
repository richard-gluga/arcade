// Decorative scenery only: bounded geometry, no simulation state or random spawns.
const TAU = Math.PI * 2;
const wrap = (n, size) => ((n % size) + size) % size;
function glow(c, x, y, radius, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color); g.addColorStop(1, '#00000000'); c.fillStyle = g;
  c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}
export function drawAtmosphere(c, level, w, time, { reduced = false, phase = 0, boss = false } = {}) {
  const t = reduced ? 0 : time, beat = reduced ? .25 : Math.pow((1 + Math.cos(t * level.music.bpm / 60 * TAU)) / 2, 5);
  const intensity = 1 + Math.min(phase, 3) * .12 + (boss ? .2 : 0);
  c.save(); c.shadowBlur = 0; c.globalAlpha = 1;
  // Large soft light fields drift independently behind the architectural layers.
  for (let i = 0; i < 3; i++) {
    const x = w * (.2 + i * .35) + Math.sin(t * .12 + i * 2) * w * .1;
    const y = 160 + i % 2 * 290 + Math.cos(t * .17 + i) * 65;
    c.globalAlpha = (.14 + beat * .035) * intensity;
    glow(c, x, y, Math.min(470, w * .6), i % 2 ? level.danger : level.accent);
  }
  c.globalAlpha = 1;
  if (level.id === 'reactor') {
    // Moving packets follow distant circuit traces and spinning power couplings.
    for (let lane = 0; lane < 6; lane++) {
      const y = lane < 3 ? 48 + lane * 29 : 565 - (lane - 3) * 29, bend = lane % 2 ? 28 : -28;
      c.strokeStyle = '#348d8e26'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y); c.lineTo(w * .48, y); c.lineTo(w * .48 + 35, y + bend); c.lineTo(w, y + bend); c.stroke();
      for (let i = 0; i < 3; i++) {
        const x = wrap(i * w / 3 - t * (45 + lane * 9), w), yy = y + (x > w * .48 + 35 ? bend : x > w * .48 ? bend * (x - w * .48) / 35 : 0);
        c.fillStyle = '#75e8db70'; c.fillRect(x, yy - 1.5, 14, 3);
      }
    }
    c.save(); c.translate(w * .76, 310); c.rotate(t * .11); c.strokeStyle = '#62d6c533'; c.lineWidth = 12;
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.arc(0, 0, 195, a, a + .22); c.stroke(); }
    c.rotate(-t * .23); c.lineWidth = 2; c.strokeStyle = '#79c7de38';
    for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); c.strokeRect(95, -18, 72, 36); }
    c.restore();
    for (let i = 0; i < 5; i++) {
      const x = wrap(i * 267 - t * (15 + i * 4), w + 120) - 60, y = i % 2 ? 470 + Math.sin(t * .3 + i) * 25 : 165 + Math.sin(t * .25 + i) * 22;
      c.fillStyle = '#123744'; c.beginPath(); c.moveTo(x - 35, y); c.lineTo(x + 22, y - 9); c.lineTo(x + 40, y); c.lineTo(x + 22, y + 9); c.closePath(); c.fill(); c.fillStyle = '#67bab85c'; c.fillRect(x + 10, y - 1, 16, 2);
    }
  } else if (level.id === 'glacier') {
    // Aurora curtains billow above the ice, with different depths of snowfall.
    c.save(); c.globalCompositeOperation = 'screen';
    for (let i = 0; i < 36; i++) {
      const x = w * i / 35, y = 45 + Math.sin(i * .19 + t * .3) * 28;
      const gradient = c.createLinearGradient(x, y, x, y + 170);
      gradient.addColorStop(0, i % 3 ? '#75ffc929' : '#b499ff38'); gradient.addColorStop(1, '#75ffc900');
      c.fillStyle = gradient; c.fillRect(x, y, Math.max(6, w / 45), 100 + Math.sin(i * .3 + t * .45) * 65);
    }
    c.restore();
    c.globalAlpha = .5; glow(c, w * .78, 130, 90, '#c4faff'); c.fillStyle = '#a4dcf130'; c.beginPath(); c.arc(w * .78, 130, 42, 0, TAU); c.fill(); c.globalAlpha = 1;
    for (let i = 0; i < 28; i++) {
      const depth = 1 + i % 3, x = wrap(i * 173.7 - t * 18 * depth + Math.sin(t * .3 + i) * 18, w), y = wrap(i * 79.3 + t * 13 * depth, 620);
      c.strokeStyle = depth === 3 ? '#c2faff66' : '#95ced52e'; c.lineWidth = depth / 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - depth * 3, y + depth * 5); c.stroke();
    }
  } else if (level.id === 'foundry') {
    // Rolling molten bands and rising smoke occupy the distant factory floor.
    for (let layer = 0; layer < 3; layer++) {
      c.fillStyle = ['#ac39291c', '#ec5f2726', '#ff9f3938'][layer]; c.beginPath(); c.moveTo(0, 620);
      for (let x = 0; x <= w + 24; x += 24) c.lineTo(x, 570 + layer * 15 + Math.sin(x * .016 - t * (1 + layer * .2)) * (11 - layer * 2));
      c.lineTo(w + 24, 620); c.fill();
    }
    for (let i = 0; i < 7; i++) {
      const rise = wrap(t * 16 + i * 63, 400), x = wrap(i * 211 - t * 10, w + 160) - 80 + Math.sin(rise * .018 + i) * 25;
      c.globalAlpha = (1 - rise / 400) * .2; glow(c, x, 580 - rise, 55 + rise * .2, '#b87a69');
    }
    c.globalAlpha = 1;
    for (let i = 0; i < 4; i++) {
      const x = w * (i + .5) / 4, y = 45 + (1 + Math.sin(t * .65 + i * 1.8)) * 55;
      c.fillStyle = '#6c413737'; c.fillRect(x - 7, 0, 14, y); c.fillRect(x - 37, y, 74, 16);
      c.fillStyle = '#ee935c35'; c.fillRect(x - 32, y + 16, 64, 3);
    }
  } else {
    // Accretion streams and orbital fragments converge on the distant singularity.
    const cx = w * .78, cy = 280;
    c.save(); c.translate(cx, cy); c.rotate(-.35 + Math.sin(t * .1) * .08);
    for (let i = 0; i < 28; i++) {
      const a = i * TAU / 28 + t * (.08 + i % 3 * .025), r = 150 + i % 5 * 13;
      c.strokeStyle = i % 4 ? '#bb8eff40' : '#9cfce56b'; c.lineWidth = i % 3 ? 1 : 2; c.beginPath(); c.ellipse(0, 0, r, r * .31, 0, a, a + .18); c.stroke();
      c.fillStyle = '#9781c455'; c.fillRect(Math.cos(a) * (r + 45), Math.sin(a) * (r + 45) * .46, 4 + i % 4, 3);
    }
    c.restore();
    for (let i = 0; i < 32; i++) {
      const travel = wrap(i / 32 + t * .018 * intensity, 1), a = i * 2.39996, reach = 100 + travel * travel * Math.max(w, 650);
      const x = cx + Math.cos(a) * reach, y = cy + Math.sin(a) * reach * .6;
      c.strokeStyle = '#cfb9ff' + Math.round((.05 + travel * .18) * 255).toString(16).padStart(2, '0'); c.lineWidth = 1;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * travel * 18, y + Math.sin(a) * travel * 11); c.stroke();
    }
  }
  c.restore();
}
