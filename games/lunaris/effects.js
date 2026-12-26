import { clamp, random } from './simulation.js';
const tau = 2 * Math.PI;
const rng = random(1703);
const grains = Array.from({ length: 56 }, (_, i) => ({
  angle: (tau * (i + rng())) / 56,
  reach: 0.32 + 0.68 * rng(),
  lift: 0.4 + 1.3 * rng(),
  delay: 0.28 * rng(),
  size: 0.03 + 0.076 * rng(),
}));
const dust = document.createElement('canvas');
dust.width = dust.height = 88;
const d = dust.getContext('2d');
for (const { angle, reach, size } of grains) {
  const x = 44 + Math.cos(angle) * reach * 26,
    y = 44 + Math.sin(angle) * reach * 26,
    r = 11 + size * 79;
  const g = d.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, '#dfd8d75c');
  g.addColorStop(1, '#bcb4bf00');
  d.fillStyle = g;
  d.fillRect(x - r, y - r, r * 2, r * 2);
}

export function createEffects(c, sprites, light, project) {
  const particles = [];
  let last;
  function plume(x, y, r, opacity) {
    c.globalAlpha = clamp(opacity, 1);
    c.drawImage(dust, x - r, y - r * 0.64, r * 2, r * 1.28);
  }
  function engine(x, y, u, t) {
    const load = 1 + 0.12 * Math.sin(t * 79) + 0.09 * Math.cos(t * 172);
    c.save();
    c.globalCompositeOperation = 'lighter';
    light.spot(x, y, u * 1.87, 'sun', 0.98);
    light.spot(x, y + u * 0.33, u * 0.88, 'ice', 0.77);
    const g = c.createLinearGradient(x, y, x, y + u * 3.6 * load);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.28, '#ffea9c');
    g.addColorStop(0.5, '#ff802cbd');
    g.addColorStop(1, '#ff562000');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - u * 0.36, y);
    c.lineTo(x + u * 0.36, y);
    c.lineTo(x + u * 0.1, y + u * 3.6 * load);
    c.lineTo(x - u * 0.13, y + u * 3.6 * load);
    c.fill();
    c.restore();
  }
  // Exhaust bursts follow the contact points of the rear wheels. The low
  // lunar gravity gives each grain a long ballistic arc before it settles.
  function tracks(r, state, moving, dt, u) {
    const side = moving && r.driving && !state.x.walking && state.x.vehicle !== 4 && state.site !== 5;
    if (side && dt && last && Math.hypot(last.x - r.x, last.y - r.y) > 0.02) {
      const a = (r.heading * tau) / 16;
      for (const sign of [-1, 1]) {
        const g = grains[Math.floor(rng() * grains.length)];
        particles.push({
          x: r.x - 0.93 * Math.cos(a) - sign * 0.67 * Math.sin(a),
          y: r.y - 0.93 * Math.sin(a) + sign * 0.67 * Math.cos(a),
          age: 0,
          v: g.reach,
          z: g.lift * 0.73,
          a: a + sign * 0.3,
        });
      }
    }
    last = { x: r.x, y: r.y };
    c.save();
    for (let i = particles.length - 1; i >= 0; i--) {
      const b = particles[i],
        t = (b.age += dt);
      if (t > 1.32) {
        particles.splice(i, 1);
        continue;
      }
      const q = project({ x: b.x - Math.cos(b.a) * t * b.v, y: b.y - Math.sin(b.a) * t * b.v });
      const z = Math.max(0, b.z * t - 0.81 * t * t);
      plume(q.x, q.y - z * u, u * (0.17 + 0.45 * t), 0.26 * (1 - t / 1.32));
      if (z > 0) {
        c.fillStyle = '#d9d7cd';
        c.globalAlpha = 0.7 * (1 - t / 1.32);
        c.fillRect(q.x, q.y - z * u, 1.82, 1.82);
      }
    }
    c.restore();
  }
  function scatter(p, t, u, burning = false) {
    for (const g of grains) {
      const f = t - g.delay * 0.57;
      if (f <= 0 || f > 1.17) continue;
      const x = p.x + Math.cos(g.angle) * g.reach * u * f * 4.3;
      const y = p.y + Math.sin(g.angle) * g.reach * u * f * 2.4;
      const z = Math.max(0, g.lift * 2.36 * f - 3.5 * f * f);
      if (g.reach > 0.64) plume(x, y - u * z * 0.42, u * (0.4 + f * 0.7), 0.39 * (1 - f));
      c.globalAlpha = clamp(1 - f, 1);
      c.fillStyle = burning ? '#ffc976' : '#aaaab1';
      c.fillRect(x, y - z * u, g.size * u, g.size * u);
    }
  }
  function impact(p, t, u, intercept) {
    const hit = { x: p.x, y: p.y - u * (intercept ? 3.4 : 1.09) };
    if (t < 0.56) {
      const dx = (0.56 - t) * u * 24;
      const x = hit.x - dx,
        y = hit.y - dx * 1.18;
      c.save();
      c.globalCompositeOperation = 'lighter';
      const streak = c.createLinearGradient(x, y, x - u * 5, y - u * 6);
      streak.addColorStop(0, '#ffe7b8');
      streak.addColorStop(0.32, '#ff642ba3');
      streak.addColorStop(1, '#ff432500');
      c.fillStyle = streak;
      c.beginPath();
      c.moveTo(x - u * 0.13, y + u * 0.09);
      c.lineTo(x - u * 5.5, y - u * 5.4);
      c.lineTo(x - u * 4.6, y - u * 6.29);
      c.lineTo(x + u * 0.19, y - u * 0.16);
      c.closePath();
      c.fill();
      light.spot(x, y, u * 1.461, 'sun');
      light.spot(x, y, u * 0.62, 'white');
      if (intercept && t > 0.28) {
        const x2 = hit.x + dx * 0.76,
          y2 = hit.y + dx * 0.82;
        c.strokeStyle = '#7bffff';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(x2, y2);
        c.lineTo(hit.x + u * 4.8, hit.y + u * 5.26);
        c.stroke();
        light.spot(x2, y2, u * 0.55, 'ice');
      }
      c.restore();
    } else {
      const a = t - 0.56;
      scatter(hit, a, u, true);
      c.globalCompositeOperation = 'lighter';
      light.spot(hit.x, hit.y, u * (1 + a * 4), intercept ? 'ice' : 'sun', 1 - a);
      light.spot(hit.x, hit.y, u * 2, 'white', 1 - 2.4 * a);
      c.strokeStyle = intercept ? '#bcfbff' : '#ffd68b';
      c.lineWidth = u * 0.07;
      c.globalAlpha = Math.max(0, 1 - 1.6 * a);
      c.beginPath();
      c.arc(hit.x, hit.y, u * 3.8 * Math.sqrt(a), 0, tau);
      c.stroke();
    }
  }
  function launch(t, w, h, stars) {
    c.save();
    const q = clamp((1.5 - t) * 2.85, 1);
    const sky = c.createLinearGradient(0, 0, w, h);
    sky.addColorStop(0, '#091731');
    sky.addColorStop(1, '#02050d');
    c.globalAlpha = q;
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#cbe4ff';
    for (const [x, y, r] of stars) c.fillRect(x * w, ((y + t * t * 0.24) % 1) * h, r, r * (1 + t * 2));
    const d = Math.min(w, h) * 0.58;
    c.drawImage(sprites.earth, w * 0.12 - d * 0.25, h * 0.14 + t * t * h * 0.26, d, d);
    const radius = w * 1.29;
    const center = h * 1.96 + radius - h + t * t * 0.25 * h;
    const halo = c.createRadialGradient(w / 2, center, radius * 0.84, w / 2, center, radius * 1.07);
    halo.addColorStop(0, '#132344');
    halo.addColorStop(0.69, '#3e98ff');
    halo.addColorStop(0.7, '#e5f7ff');
    halo.addColorStop(0.73, '#4486eb96');
    halo.addColorStop(1, '#097cff00');
    c.fillStyle = halo;
    c.fillRect(0, 0, w, h);
    const scale = Math.min(h / 10, w / 6),
      y = h * (0.74 - 0.621 * t * t);
    c.translate(w * 0.52, y);
    c.rotate(0.12 + t * 0.21);
    for (const j of [-1, 0, 1])
      engine(j * scale * 0.786, (j ? 2.327 : 2.417) * scale, scale * (j ? 0.65 : 0.91), t);
    c.globalAlpha = q;
    c.drawImage(sprites.shuttle, -scale * 4.5, -scale * 4.5, scale * 9, scale * 9);
    c.restore();
  }
  function landing(p, t, u, h) {
    const x = p.x + u * 0.51,
      y = p.y + u * 1.98;
    const drop = Math.max(0, 1 - t) ** 2;
    const py = y - h * 1.41 * drop;
    c.save();
    c.fillStyle = 'rgba(3,9,19,' + 0.56 * (1 - drop) + ')';
    c.beginPath();
    c.ellipse(x + u * 0.31, y, u * 1.44, u * 0.69, 0, 0, tau);
    c.fill();
    if (t < 1) {
      for (let j = -1; j <= 1; j += 2) engine(x + j * u * 0.628, py - u * 0.086, u * 0.48, t);
    }
    if (t > 0.62) scatter({ x, y }, t - 0.62, u * 0.673);
    c.globalAlpha = clamp((1.5 - t) * 5, 1);
    const size = 5.9 * u;
    c.drawImage(sprites.capsule, x - size / 2, py - size * 0.628, size, size);
    c.restore();
  }
  function pulse(p, t, u, building) {
    c.globalCompositeOperation = 'lighter';
    const fade = clamp(1.28 - t, 1);
    const r = building ? u * 2.15 : u * (0.37 + t * 0.78);
    c.lineWidth = 1.45;
    c.strokeStyle = building ? '#6effde' : '#e4fffd';
    c.globalAlpha = fade * 0.82;
    c.beginPath();
    c.ellipse(p.x, p.y, r, r * 0.579, 0, 0, tau);
    c.stroke();
    for (let i = 0; i < grains.length; i += 2) {
      const g = grains[i];
      const f = (t + g.delay * 2.3) % 1;
      const x = p.x + Math.cos(g.angle) * r,
        y = p.y + Math.sin(g.angle) * r * 0.579;
      c.globalAlpha = fade * (1 - f);
      c.fillStyle = i % 4 ? '#ffbd67' : '#7ffcff';
      c.fillRect(x, y - u * f * g.lift * 1.61, u * 0.039, Math.max(2, u * 0.15 * (1 - f)));
    }
    if (building) {
      const h = u * clamp(1.16 - t, 1) * 2.37;
      const g = c.createLinearGradient(0, p.y - h, 0, p.y + u);
      g.addColorStop(0, '#52ffd900');
      g.addColorStop(1, '#52ffd944');
      c.globalAlpha = fade;
      c.fillStyle = g;
      c.fillRect(p.x - r, p.y - h, 2 * r, h);
    }
  }
  return {
    tracks,
    impact,
    launch,
    landing,
    pulse,
    clear() {
      particles.length = 0;
      last = null;
    },
  };
}
