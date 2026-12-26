import { TAU, randomGenerator } from './core.js';
import { POWERS, SHIPS, ENCOUNTERS } from './content.js';
import { asteroidSprite, nebulaTexture, planetTexture, drawStation } from './space-art.js';
const circle = (c, x, y, r) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); };
const poly = (c, points) => { c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
export class Renderer {
  constructor(canvas) {
    this.canvas = canvas; this.c = canvas.getContext('2d', { alpha: false }); this.particles = []; this.rings = []; this.trails = []; this.shake = 0; this.flash = 0; this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; this.cache = new Map();
    const random = randomGenerator(89214); this.stars = Array.from({ length: 180 }, () => ({ x: random(), y: random(), r: random() * 1.4 + .25, phase: random() * TAU }));
    this.decor = Array.from({ length: 15 }, () => ({ x: .44 + random() * .58, y: random(), r: 14 + random() * 52, seed: random() * 10000, spin: (random() - .5) * .2, angle: random() * TAU, type: 'rock' }));
  }
  glow(x, y, r, color, alpha = 1) { const c = this.c; c.save(); c.globalAlpha *= alpha; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, color + '00'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
  event(type, data) {
    if (type === 'explosion' || type === 'damage' || type === 'nova' || type === 'dash' || type === 'shield' || type === 'sling' || type === 'gate' || type === 'beacon') {
      const color = data.color || (type === 'damage' ? '#ff7e70' : '#89f7ff'), n = type === 'nova' ? 70 : data.boss ? 100 : type === 'dash' ? 12 : 25;
      for (let i = 0; i < (this.reduced ? n / 2 : n); i++) { const a = Math.random() * TAU, v = Math.random() * (data.boss ? 400 : 190) + 40; this.particles.push({ x: data.x, y: data.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, color, life: .3 + Math.random() * .65, max: 1, r: Math.random() * 3 + 1 }); }
      this.rings.push({ x: data.x, y: data.y, r: 10, speed: type === 'nova' ? 1100 : data.boss ? 450 : 160, life: type === 'nova' ? .8 : .5, color });
      this.shake = this.reduced ? 0 : type === 'damage' ? 12 : data.boss ? 18 : type === 'nova' ? 9 : 3;
      if (type === 'damage') this.flash = .25;
    }
    if (this.particles.length > 500) this.particles.splice(0, this.particles.length - 500);
  }
  background(game) {
    const key = `${game.width}:${game.height}:${game.sectorIndex}`;
    if (this.backgroundKey === key) return;
    this.backgroundKey = key; const canvas = document.createElement('canvas'); canvas.width = game.width; canvas.height = game.height;
    const c = canvas.getContext('2d'), w = game.width, h = game.height, sector = game.sector;
    c.fillStyle = sector.bg; c.fillRect(0, 0, w, h);
    c.globalAlpha = .7; c.drawImage(nebulaTexture(game.sectorIndex), 0, 0, w, h); c.globalAlpha = 1;
    drawStation(c, w, h, game.sectorIndex);
    const fog = (x, y, r, color) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, '#00000000'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
    fog(w * .68, h * .25, w * .7, ['#21475677', '#7e302244', '#4d287a66'][game.sectorIndex]);
    fog(w * .3, h * .8, w * .55, ['#281c4d88', '#6d173666', '#0a5a6844'][game.sectorIndex]);
    const rand = randomGenerator(719 + game.sectorIndex);
    for (let i = 0; i < 60; i++) { const x = rand() * w, y = (x / w * .4 + .2 + (rand() - .5) * .42) * h; fog(x, y, rand() * 120 + 30, sector.color + '06'); }
    const px = w * .77, py = h * .27, pr = h * .25;
    c.save(); c.translate(px, py); c.rotate(-.4);
    c.strokeStyle = sector.color + '22'; c.lineWidth = 11; c.beginPath(); c.ellipse(0, 0, pr * 1.65, pr * .34, 0, Math.PI, TAU); c.stroke(); c.lineWidth = 2; c.strokeStyle = sector.color + '50'; c.stroke();
    const pg = c.createRadialGradient(-pr * .5, -pr * .5, pr * .1, pr * .2, pr * .2, pr * 1.1); pg.addColorStop(0, sector.planet); pg.addColorStop(.6, sector.bg); pg.addColorStop(1, '#040914'); c.fillStyle = pg; circle(c, 0, 0, pr); c.fill();
    c.save(); circle(c, 0, 0, pr); c.clip();
    for (let i = 0; i < 30; i++) { c.strokeStyle = sector.color + '08'; c.lineWidth = rand() * 13; c.beginPath(); c.ellipse(rand() * 50 - 25, rand() * pr * 2 - pr, pr * 1.2, pr * .2, 0, 0, TAU); c.stroke(); }
    c.restore(); c.drawImage(planetTexture(game.sectorIndex), -pr * 1.02, -pr * 1.02, pr * 2.04, pr * 2.04); c.strokeStyle = sector.color + '33'; c.lineWidth = 1.5; circle(c, 0, 0, pr); c.stroke();
    c.strokeStyle = sector.color + '35'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 0, pr * 1.65, pr * .34, 0, 0, Math.PI); c.stroke(); c.lineWidth = 1; c.strokeStyle = sector.color + '77'; c.stroke(); c.restore();
    // Fine orbital survey lines give the world depth without obscuring threats.
    c.strokeStyle = '#c8edff09'; c.lineWidth = 1;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(w * .5, h * .55, w * (.35 + i * .14), h * (.28 + i * .1), -.25, 0, TAU); c.stroke(); }
    const vignette = c.createRadialGradient(w / 2, h / 2, h * .2, w / 2, h / 2, w * .7); vignette.addColorStop(0, '#00000000'); vignette.addColorStop(1, '#020711bb'); c.fillStyle = vignette; c.fillRect(0, 0, w, h);
    this.bg = canvas;
  }
  rock(e, color) {
    const c = this.c, key = `${Math.floor(e.seed) % 19}:${Math.round(e.r)}`;
    let sprite = this.cache.get(key);
    if (!sprite) { sprite = asteroidSprite(e.seed, e.r); this.cache.set(key, sprite); if (this.cache.size > 100) this.cache.delete(this.cache.keys().next().value); }
    c.save(); c.translate(e.x, e.y); c.rotate(e.angle); const size = sprite.drawSize; c.drawImage(sprite, -size / 2, -size / 2, size, size);
    if (e.crystal) {
      c.strokeStyle = '#dbaeff'; c.lineWidth = 1.5; c.shadowBlur = 10; c.shadowColor = '#b482ff';
      for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); poly(c, [[-4, -3], [e.r * .65, -7], [e.r * .85, 0], [e.r * .32, 5]]); c.fillStyle = i % 2 ? '#c99cdd' : '#574475'; c.fill(); c.stroke(); }
      c.shadowBlur = 0;
    }
    if (e.flash) { c.globalAlpha = .5; c.fillStyle = '#d2f9ff'; circle(c, 0, 0, e.r * .8); c.fill(); } c.restore();
  }
  ship(p, time, scale = 1, decorative = false, id = 'wayfarer') {
    const c = this.c; c.save(); c.translate(p.x, p.y); c.rotate(p.angle); c.scale(scale, scale);
    const color = SHIPS[id].color;
    const thrust = decorative || p.thrust > 0 || p.dash > 0;
    c.globalAlpha *= p.invincible > 0 && Math.sin(time * 24) < -.4 ? .4 : 1;
    if (thrust) {
      c.save(); c.globalCompositeOperation = 'lighter'; const length = 24 + Math.sin(time * 45) * 7 + (p.dash ? 50 : 0);
      const grad = c.createLinearGradient(-15, 0, -length - 20, 0); grad.addColorStop(0, '#c4ffff'); grad.addColorStop(.3, '#50d8ff'); grad.addColorStop(1, '#1c8cff00'); c.fillStyle = grad;
      for (const y of [-9, 9]) { poly(c, [[-12, y - 4], [-length - 20, y], [-12, y + 4]]); c.fill(); } c.restore();
    }
    if (p.thrust < 0) {
      c.save(); c.globalCompositeOperation = 'lighter'; const length = 32 + Math.sin(time * 45) * 4;
      const grad = c.createLinearGradient(12, 0, length + 15, 0); grad.addColorStop(0, '#fff5d2'); grad.addColorStop(.3, '#ffbc80'); grad.addColorStop(1, '#ff934000'); c.fillStyle = grad;
      for (const y of [-10, 10]) { poly(c, [[12, y - 3], [length + 15, y], [12, y + 3]]); c.fill(); } c.restore();
    }
    const metal = c.createLinearGradient(0, -20, 0, 20); metal.addColorStop(0, '#f4f9f5'); metal.addColorStop(.5, '#9cb4c3'); metal.addColorStop(.53, '#405a70'); metal.addColorStop(1, '#bed0d9'); c.fillStyle = metal;
    const silhouette = id === 'wraith' ? [[34,0],[-24,-23],[-15,-5],[-7,0],[-15,5],[-24,23]] : id === 'bulwark' ? [[22,-7],[8,-17],[-5,-25],[-24,-25],[-19,-8],[-24,0],[-19,8],[-24,25],[-5,25],[8,17],[22,7]] : [[30,0],[-18,-22],[-12,-7],[-25,-5],[-25,5],[-12,7],[-18,22]];
    poly(c, silhouette); c.fill(); c.strokeStyle = '#c3e9fa'; c.lineWidth = .8; c.stroke();
    for (const side of [-1, 1]) { c.fillStyle = '#344d64'; poly(c, [[-18,side*16],[-6,side*12],[10,side*3],[-10,side*7]]); c.fill(); c.strokeStyle = color; c.lineWidth = 1; c.beginPath(); c.moveTo(-17,side*18); c.lineTo(-4,side*10); c.stroke(); c.fillStyle = '#172738'; c.fillRect(-23, side*10-3, 12, 6); c.fillStyle = color; c.fillRect(-24,side*10-2,2,4); }
    c.strokeStyle = '#effcff55'; c.lineWidth = .6; c.beginPath(); c.moveTo(27,0); c.lineTo(-19,0); c.stroke();
    c.fillStyle = '#162b40'; poly(c, [[18, 0], [-9, -6], [-14, 0], [-9, 6]]); c.fill();
    c.fillStyle = color; poly(c, [[12, 0], [-6, -3], [-10, 0], [-6, 3]]); c.fill();
    c.strokeStyle = '#f7ab68'; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, -14); c.lineTo(2, -6); c.moveTo(-12, 14); c.lineTo(2, 6); c.stroke();
    c.fillStyle = '#ffb37b'; circle(c, -13, -15, 1.5); c.fill(); circle(c, -13, 15, 1.5); c.fill();
    if (p.shield > 0 || p.dash > 0) { c.strokeStyle = '#81ffd3aa'; c.lineWidth = 1.5; circle(c, 0, 0, 32 + Math.sin(time * 4) * 2); c.stroke(); }
    c.restore();
  }
  enemy(e) {
    const c = this.c; c.save(); c.translate(e.x, e.y); c.rotate(e.angle); const color = e.type === 'mine' ? '#ffc07a' : e.type === 'hunter' ? '#ffc18b' : '#ff7f91';
    if (e.type === 'hunter') { c.scale(1.45,1.25); c.setLineDash([3,5]); c.strokeStyle = color; circle(c,0,0,32); c.stroke(); c.setLineDash([]); }
    c.fillStyle = '#28313f'; c.strokeStyle = color; c.lineWidth = 1.4;
    if (e.type === 'mine') { poly(c, Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU, r = i % 2 ? 12 : 23; return [Math.cos(a) * r, Math.sin(a) * r]; })); }
    else poly(c, [[23, 0], [-6, -22], [-20, -17], [-9, 0], [-20, 17], [-6, 22]]);
    c.fill(); c.stroke(); c.fillStyle = e.flash ? '#ffffff' : color; circle(c, 0, 0, 5); c.fill(); c.restore(); this.glow(e.x, e.y, 35, color, .17);
  }
  boss(b, game, time) {
    if (b.dead) return; const c = this.c, color = game.sector.secondary;
    this.glow(b.x, b.y, b.r * 2.2, color, .2);
    c.save(); c.translate(b.x, b.y);
    // Each titan has a different outer structure and silhouette.
    c.save(); c.rotate(b.angle * .4);
    for (let i = 0; i < (game.sectorIndex === 0 ? 4 : game.sectorIndex === 1 ? 8 : 7); i++) { c.save(); c.rotate(i / (game.sectorIndex === 0 ? 4 : game.sectorIndex === 1 ? 8 : 7) * TAU); c.strokeStyle = color; c.fillStyle = '#24364a'; c.lineWidth = 1.5;
      if (game.sectorIndex === 0) { poly(c,[[30,-13],[b.r*1.3,-18],[b.r*1.4,-7],[b.r*.8,12],[30,10]]); c.fill(); c.stroke(); c.fillStyle = '#64768a'; c.fillRect(b.r*.82,-21,33,8); c.fillStyle = color; c.fillRect(b.r*1.25,-21,6,8); }
      else if (game.sectorIndex === 1) { poly(c,[[28,-4],[b.r*1.45,-18],[b.r*.9,13],[40,16]]); const blade=c.createLinearGradient(30,0,b.r*1.5,0); blade.addColorStop(0,'#a5482a');blade.addColorStop(.7,'#ffcb7288');blade.addColorStop(1,'#ffad5c00'); c.fillStyle=blade;c.fill();c.stroke(); }
      else { c.beginPath(); c.moveTo(30,0); c.bezierCurveTo(65,-35,b.r*1.3,30+Math.sin(time*2+i)*20,b.r*1.5,Math.sin(time+i)*25);c.lineWidth=10;c.strokeStyle='#46325c';c.stroke();c.lineWidth=2;c.strokeStyle=color;c.stroke(); } c.restore(); } c.restore();
    for (let layer = 0; layer < 2; layer++) {
      c.save(); c.rotate((layer ? -1 : 1) * b.angle); const n = 6 + game.sectorIndex * 2, r = b.r * (layer ? .64 : 1);
      for (let i = 0; i < n; i++) { c.save(); c.rotate(i / n * TAU); c.fillStyle = b.flash ? '#d7e8f4' : layer ? '#263245' : '#364358'; c.strokeStyle = color; c.lineWidth = 1.2; poly(c, [[r * .4, -10], [r, -20], [r * 1.13, 0], [r, 20], [r * .4, 10]]); c.fill(); c.stroke(); c.fillStyle = color; c.fillRect(r * .78, -4, 13, 8); c.restore(); }
      c.restore();
    }
    c.fillStyle = '#080d1c'; circle(c, 0, 0, b.r * .43); c.fill(); c.strokeStyle = color; c.lineWidth = 3; c.stroke();
    const g = c.createRadialGradient(-8, -8, 0, 0, 0, b.r * .28); g.addColorStop(0, '#fff9de'); g.addColorStop(.3, color); g.addColorStop(1, '#4c1658'); c.fillStyle = g; circle(c, 0, 0, b.r * .27 * (1 + .05 * Math.sin(time * 8))); c.fill(); c.restore();
    if (b.telegraph > 0) { c.save(); c.translate(b.x, b.y); c.rotate(b.targetAngle); c.setLineDash([14, 12]); c.strokeStyle = '#ffbd79cc'; c.lineWidth = 2; c.beginPath(); c.moveTo(b.r, 0); c.lineTo(1800, 0); c.stroke(); c.setLineDash([]); c.fillStyle = '#ff936414'; c.fillRect(b.r, -22, 1800, 44); c.restore(); }
  }
  mechanics(g, time) {
    const c = this.c, event = g.encounter;
    if (event && !event.failed && (!event.done || event.type === 'gates')) {
      const color = ENCOUNTERS[event.type].color;
      for (const [i, n] of event.nodes.entries()) {
        if (n.taken) continue;
        this.glow(n.x, n.y, 65, color, .2); c.save(); c.translate(n.x,n.y); c.rotate(time * .6); c.strokeStyle = color; c.lineWidth = 2; c.setLineDash([18,8]); circle(c,0,0,event.type === 'gates' ? 33 : 23); c.stroke(); c.setLineDash([]);
        c.rotate(-time * 1.4); c.lineWidth = 1; circle(c,0,0,event.type === 'gates' ? 40 : 29); c.stroke(); c.restore();
        c.fillStyle = color; c.textAlign = 'center'; c.font = '11px monospace'; c.fillText(event.type === 'gates' ? 'JUMP' : String(i+1), n.x,n.y+4);
      }
    }
    for (const echo of g.echoes || []) { c.save(); c.globalAlpha = Math.min(.5,echo.life/3); this.ship(echo,time,1,false,'wraith'); c.restore(); this.glow(echo.x,echo.y,38,'#c3a3ff',.15); }
    for (const d of g.drones || []) { c.save(); c.translate(d.x,d.y);c.rotate(time*2+d.phase); c.fillStyle='#344358';c.strokeStyle='#ffd18b';poly(c,[[10,0],[0,-6],[-10,0],[0,6]]);c.fill();c.stroke();c.fillStyle='#fff4ca';circle(c,0,0,2);c.fill();c.restore(); }
    if (g.held) { const r=g.held; c.save();c.strokeStyle='#92f3ff77';c.lineWidth=2;c.setLineDash([6,5]);c.beginPath();c.moveTo(g.ship.x,g.ship.y);c.lineTo(r.x,r.y);c.stroke();c.setLineDash([]);c.restore();this.glow(r.x,r.y,r.r*1.8,'#85ecff',.25);this.rock(r,'#b6f5ff'); }
    for (const r of g.throws || []) { c.save();c.strokeStyle='#b4f8ff33';c.lineWidth=r.r;c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x-r.vx*.1,r.y-r.vy*.1);c.stroke();c.restore();this.rock(r,'#b6f5ff'); }
  }
  draw(game, dt, time) {
    const c = this.c, canvas = this.canvas, w = game.width, h = game.height, pixel = Math.min(devicePixelRatio || 1, 2), rect = canvas.getBoundingClientRect();
    const pw = Math.round(rect.width * pixel), ph = Math.round(rect.height * pixel); if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0); this.background(game); c.drawImage(this.bg, 0, 0, w, h);
    for (const s of this.stars) { const x = (s.x * w + (this.reduced ? 0 : time * (s.r * 1.6))) % w; c.fillStyle = `rgba(211,234,247,${.3 + .4 * (Math.sin(time * .6 + s.phase) * .5 + .5)})`; circle(c, x, s.y * h, s.r); c.fill(); }
    c.save(); if (this.shake > .1) c.translate((Math.random() - .5) * this.shake, (Math.random() - .5) * this.shake); this.shake *= Math.exp(-dt * 12);
    if (game.status === 'idle') {
      c.globalAlpha = w < 800 ? .35 : .85;
      for (const rock of this.decor) this.rock({ ...rock, x: rock.x * w, y: ((rock.y * h + (this.reduced ? 0 : time * rock.spin * 18)) % h + h) % h, angle: rock.angle + (this.reduced ? 0 : time * rock.spin) }, game.sector.color);
      c.globalAlpha = 1;
      const shipY = w < 800 ? h * .81 : h * .55;
      this.glow(w * .72, shipY, 130, '#79eaff', .16); this.ship({ x: w * .72, y: shipY + (this.reduced ? 0 : Math.sin(time * .8) * 12), angle: -.7 }, time, Math.min(w / 260, 3.6), true, game.shipId);
      c.restore(); return;
    }
    if (game.sectorIndex === 2) {
      const x = w / 2, y = h / 2;
      this.glow(x, y, 160, '#a779ff', .12);
      for (let i = 0; i < 4; i++) { c.strokeStyle = `rgba(183,130,255,${.08 + i * .035})`; c.lineWidth = 2 + i; c.beginPath(); c.ellipse(x, y, 45 + i * 12, 15 + i * 6, time * .18, 0, TAU); c.stroke(); }
      c.fillStyle = '#050511'; circle(c, x, y, 28); c.fill();
    }
    for (const z of game.hazards) {
      c.save(); if (z.type === 'flare') {
        const warning = z.age < z.warmup; c.strokeStyle = '#ffab70'; c.fillStyle = warning ? '#ffab7010' : '#ff874877'; c.lineWidth = warning ? 1.5 : 4; circle(c, z.x, z.y, z.r); c.fill(); c.stroke();
        if (warning) { c.setLineDash([6, 7]); circle(c, z.x, z.y, z.r * (1 - z.age / z.warmup)); c.stroke(); c.font = '10px monospace'; c.textAlign = 'center'; c.fillStyle = '#ffd6ac'; c.fillText('SOLAR FLARE', z.x, z.y); } else this.glow(z.x, z.y, z.r * 1.5, '#ff975c', .6);
      } else { c.translate(z.x, z.y); c.rotate(z.angle); c.fillStyle = '#ff8e6844'; c.fillRect(0, -24, 1800, 48); c.fillStyle = '#fff2c7'; c.fillRect(0, -7, 1800, 14); } c.restore();
    }
    this.mechanics(game, time);
    for (const e of game.enemies) e.type === 'rock' ? this.rock(e, game.sector.color) : this.enemy(e);
    if (game.boss) this.boss(game.boss, game, time);
    for (const p of game.pickups) {
      const item = POWERS[p.type]; this.glow(p.x, p.y, 45, item.color, .23); c.save(); c.translate(p.x, p.y); c.rotate(Math.sin(time) * .1); c.strokeStyle = item.color; c.fillStyle = '#0b1928'; c.lineWidth = 1.5; poly(c, Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * TAU) * 20, Math.sin(i / 6 * TAU) * 20])); c.fill(); c.stroke(); c.fillStyle = item.color; c.font = 'bold 24px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(item.symbol, 0, 0); c.restore();
    }
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const b of game.bullets) { const color = b.hostile ? '#ff827a' : b.seeker ? '#e6a2ff' : b.support ? '#ffdaa6' : '#83ecff'; c.strokeStyle = color + '44'; c.lineWidth = b.hostile ? 13 : 10; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx * .018, b.y - b.vy * .018); c.stroke(); c.strokeStyle = color; c.lineWidth = b.hostile ? 5 : 3; c.stroke(); c.fillStyle = '#fff8e4'; circle(c, b.x, b.y, 1.5); c.fill(); }
    c.restore();
    if (game.playing && !this.reduced && game.ship.thrust) this.trails.push({ x: game.ship.x, y: game.ship.y, life: .3 });
    this.trails = this.trails.filter(t => (t.life -= dt) > 0); for (const t of this.trails) { c.fillStyle = '#74dfff'; c.globalAlpha = t.life * .4; circle(c, t.x, t.y, 8 * t.life); c.fill(); } c.globalAlpha = 1;
    if (game.status !== 'dead') {
      // Draw the portion crossing an edge on the opposite side, including corners.
      const p = game.ship, xs = [0], ys = [0], margin = 110;
      if (p.x < margin) xs.push(w); if (p.x > w - margin) xs.push(-w);
      if (p.y < margin) ys.push(h); if (p.y > h - margin) ys.push(-h);
      for (const x of xs) for (const y of ys) this.ship({ ...p, x: p.x + x, y: p.y + y }, time, 1, false, game.shipId);
    }
    c.save(); c.globalCompositeOperation = 'lighter';
    this.particles = this.particles.filter(p => (p.life -= dt) > 0); for (const p of this.particles) { p.x += p.vx * dt; p.y += p.vy * dt; c.globalAlpha = Math.min(1, p.life * 2); c.strokeStyle = p.color; c.lineWidth = p.r; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * .035, p.y - p.vy * .035); c.stroke(); }
    this.rings = this.rings.filter(r => (r.life -= dt) > 0); for (const r of this.rings) { r.r += r.speed * dt; c.globalAlpha = r.life; c.strokeStyle = r.color; c.lineWidth = 3; circle(c, r.x, r.y, r.r); c.stroke(); } c.restore();
    c.restore(); if (this.flash > 0) { this.flash -= dt; c.fillStyle = `rgba(255,87,72,${this.flash * .5})`; c.fillRect(0, 0, w, h); }
  }
}
