import { COLS, ROWS, DIRS, SECTORS } from './core.js';
import { arenaView, safeInsets } from './viewport.js';
const CELL = 25, W = COLS * CELL, H = ROWS * CELL;
const center = p => [(p.x + .5) * CELL, (p.y + .5) * CELL];
export class Renderer {
  constructor(canvas) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d', { alpha: false }); this.particles = []; this.rings = []; this.labels = []; this.captures = []; this.shake = 0; this.reduced = false; this.time = 0;
    this.resize(); this.observer = new ResizeObserver(() => this.resize()); this.observer.observe(canvas);
  }
  resize() { const rect = this.canvas.getBoundingClientRect(); this.insets = safeInsets(); this.width = rect.width; this.height = rect.height; this.dpr = Math.min(2, window.devicePixelRatio || 1); this.canvas.width = Math.max(1, Math.round(rect.width * this.dpr)); this.canvas.height = Math.max(1, Math.round(rect.height * this.dpr)); }
  effect(type, p = {}) {
    if (!Number.isFinite(p.x)) return;
    const [x, y] = center(p), color = p.color || (type === 'death' ? '#ff557a' : type === 'phase' ? '#b598ff' : '#d0ff66');
    const count = this.reduced ? 5 : ['death', 'kill'].includes(type) ? 65 : type === 'phase' ? 26 : 14;
    for (let i = 0; i < count; i++) { const angle = Math.random() * Math.PI * 2, speed = 30 + Math.random() * (type === 'pickup' ? 110 : 300); this.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: .35 + Math.random() * .65, color }); }
    this.rings.push({ x, y, radius: 4, life: .6, color });
    if (type === 'loop') { this.captures.push({ cells: p.cells, life: 1.2 }); this.labels.push({ x, y: y - 45, text: 'CIRCUIT CLOSED', color, life: 1.5 }); }
    if (type === 'graze') this.labels.push({ x, y: y - 18, text: 'CLOSE CALL +7ϟ', color, life: .7 });
    if (type === 'echo') this.labels.push({ x, y: y - 35, text: 'YOUR TAIL IS ALIVE', color, life: 1.5 });
    if (type === 'armor') this.labels.push({ x, y: y - 35, text: 'ARMOR BREAK', color, life: 1.2 });
    if (type === 'overdrive') { this.rings.push({ x, y, radius: 60, life: 1.1, color }); if (!this.reduced) this.shake = 7; }
    if (p.points) this.labels.push({ x, y: y - 15, text: (p.ghost ? 'GHOST KILL ' : p.trapped ? 'TRAPPED! ' : '') + '+' + p.points, color, life: 1.1 });
    if (['death', 'kill', 'phase'].includes(type) && !this.reduced) this.shake = type === 'death' ? 12 : 5;
    this.particles = this.particles.slice(-350);
  }
  line(points, color, width, glow = 0) {
    const c = this.ctx; c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = color; c.shadowBlur = glow;
    c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.shadowBlur = 0;
  }
  text(value, x, y, color, size = 13, align = 'center') { const c = this.ctx; c.save(); c.translate(x, y); if (this.rotated) c.rotate(-Math.PI / 2); c.fillStyle = color; c.font = `600 ${Math.max(size, 8 / Math.max(.01, this.worldScale))}px monospace`; c.textAlign = align; c.fillText(value, 0, 0); c.restore(); }
  grid(game, t) {
    const c = this.ctx, color = game.overdriveLeft > 0 ? '#5ef8ff' : SECTORS[(game.sector - 1) % 8].color;
    c.fillStyle = '#080e16'; c.fillRect(0, 0, W, H);
    const gradient = c.createRadialGradient(W * .55, H * .45, 10, W * .55, H * .45, 750); gradient.addColorStop(0, game.blackout ? '#010305' : game.encounter === 'mirror' ? '#21142d' : game.encounter === 'remixer' ? '#2a1b14' : '#10272d'); gradient.addColorStop(1, '#080d15'); c.fillStyle = gradient; c.fillRect(0, 0, W, H);
    c.lineWidth = 1; c.strokeStyle = game.blackout ? '#0e161d' : '#1d343d70'; c.beginPath();
    for (let x = CELL; x < W; x += CELL) { c.moveTo(x, 0); c.lineTo(x, H); }
    for (let y = CELL; y < H; y += CELL) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
    c.fillStyle = '#43636c';
    for (let x = 100; x < W; x += 100) for (let y = 100; y < H; y += 100) c.fillRect(x - 1, y - 1, 2, 2);
    // A quiet bass pulse illuminates the perimeter, with no full-screen flashes.
    const pulse = this.reduced ? .35 : .25 + .18 * Math.max(0, 1 - (t * 128 / 60 % 1) * 4);
    c.strokeStyle = color; c.globalAlpha = pulse; c.lineWidth = 3; c.strokeRect(2, 2, W - 4, H - 4); c.globalAlpha = 1;
    const corners = [[0, 35, 0, 0, 35, 0], [W - 35, 0, W, 0, W, 35], [0, H - 35, 0, H, 35, H], [W - 35, H, W, H, W, H - 35]];
    for (const a of corners) this.line([[a[0], a[1]], [a[2], a[3]], [a[4], a[5]]], color, 4, 12);
  }
  trail(body, color, direction, player = false, phase = false, shield = false) {
    if (!body?.length) return;
    const c = this.ctx, points = body.map(center);
    // Phase cuts can leave disconnected fragments; never draw false solid bridges.
    const parts = [[]]; body.forEach((p, i) => { if (i && Math.abs(p.x - body[i - 1].x) + Math.abs(p.y - body[i - 1].y) > 1) parts.push([]); parts.at(-1).push(points[i]); });
    c.globalAlpha = phase ? this.reduced ? .8 : .6 + Math.sin(this.time * 20) * .1 : 1;
    for (const part of parts) {
      this.line(part, color + '18', player ? 27 : 21, 0);
      this.line(part, color, player ? 12 : 8, this.reduced ? 4 : 20);
      this.line(part, player ? '#f2ffd5' : '#ffffff8c', player ? 3.5 : 2, 0);
    }
    c.globalAlpha = 1;
    const [x, y] = points[0]; c.save(); c.translate(x, y); c.rotate(direction * Math.PI / 2);
    c.shadowColor = color; c.shadowBlur = this.reduced ? 6 : 24; c.fillStyle = color;
    c.beginPath(); c.moveTo(15, 0); c.lineTo(-9, -10); c.lineTo(-5, 0); c.lineTo(-9, 10); c.closePath(); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#fff'; c.fillRect(0, -3, 6, 6); c.restore();
    if (shield || phase) { c.strokeStyle = phase ? '#bb9aff' : '#efffa5'; c.lineWidth = 2; c.setLineDash([7, 5]); c.beginPath(); c.arc(x, y, 23, this.time, this.time + Math.PI * 2); c.stroke(); c.setLineDash([]); }
  }
  item(p, t) {
    const c = this.ctx, [x, y] = center(p), shield = p.kind === 'shield', color = shield ? '#b99bff' : p.kind === 'rush' ? '#ffcd66' : '#d1ff61';
    c.save(); c.translate(x, y); const size = 7 + (this.reduced ? 0 : Math.sin(t * 4 + p.x) * 1.5);
    c.strokeStyle = color + '55'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, 15, 0, Math.PI * 2); c.stroke();
    c.rotate(Math.PI / 4 + (this.reduced ? 0 : t * .5)); c.shadowColor = color; c.shadowBlur = 20; c.fillStyle = color; c.fillRect(-size / 2, -size / 2, size, size); c.shadowBlur = 0;
    if (shield) { c.strokeStyle = color; c.strokeRect(-8, -8, 16, 16); } c.restore();
  }
  draw(game, dt = 0, title = false) {
    this.time += dt; const c = this.ctx, t = this.time;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const backdrop = c.createRadialGradient(this.width / 2, this.height / 2, 0, this.width / 2, this.height / 2, Math.max(this.width, this.height));
    backdrop.addColorStop(0, '#102c37'); backdrop.addColorStop(1, '#020710'); c.fillStyle = backdrop; c.fillRect(0, 0, this.width, this.height);
    const view = arenaView(this.width, this.height, !title && game.guide !== 'done' && !game.lastChance, this.insets);
    this.rotated = view.portrait; this.worldScale = Math.min(view.width / (view.portrait ? H : W), view.height / (view.portrait ? W : H));
    c.translate(this.width / 2, view.top + view.height / 2); c.scale(this.worldScale, this.worldScale);
    if (this.rotated) c.rotate(Math.PI / 2); c.translate(-W / 2, -H / 2);
    this.grid(game, t); c.save();
    if (this.shake > .1) { c.translate((Math.random() - .5) * this.shake, (Math.random() - .5) * this.shake); this.shake *= .85; }
    for (const capture of this.captures) { capture.life -= dt; c.fillStyle = '#5ef8ff'; c.globalAlpha = Math.max(0, capture.life * .22); for (const p of capture.cells) c.fillRect(p.x * CELL, p.y * CELL, CELL, CELL); } c.globalAlpha = 1; this.captures = this.captures.filter(v => v.life > 0);
    for (const signal of game.spawnSignals || []) {
      const [x, y] = center(signal); c.strokeStyle = signal.color; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath(); c.arc(x, y, 20 + (this.reduced ? 0 : signal.left * 9), 0, Math.PI * 2); c.stroke(); c.setLineDash([]); this.text('INCOMING ' + Math.ceil(signal.left), x, y - 40, signal.color, 10);
    }
    for (const p of game.walls || []) { const [x, y] = center(p); c.fillStyle = '#253947'; c.fillRect(x - 11, y - 11, 22, 22); c.strokeStyle = '#62818f'; c.strokeRect(x - 8, y - 8, 16, 16); this.line([[x - 5, y + 5], [x + 5, y - 5]], '#6a8590', 1); }
    if (game.gate) {
      const [x, y] = center(game.gate), open = game.gateOpen;
      c.save(); c.translate(x, y); c.strokeStyle = open ? '#d7ff80' : '#395161'; c.lineWidth = 3; c.shadowColor = '#c8ff55'; c.shadowBlur = open ? 20 : 0;
      c.beginPath(); c.arc(0, 0, 31, 0, Math.PI * 2); c.stroke(); c.shadowBlur = 0; c.setLineDash([6, 10]); c.rotate(this.reduced ? 0 : t * .5); c.strokeRect(-22, -22, 44, 44); c.setLineDash([]); c.restore();
      this.text(open ? 'EXIT' : 'LOCKED', x, y + 51, open ? '#d7ff80' : '#6c8490', 11);
      if (open) this.text('↗', x, y + 8, '#edffc3', 24);
    }
    for (const mirror of game.mirrors || []) { const [x, y] = center(mirror), dy = mirror.slash ? -14 : 14; c.strokeStyle = '#ba83ff'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2); c.stroke(); this.line([[x - 14, y - dy], [x + 14, y + dy]], '#edbcff', 4, 14); }
    if (game.remix) for (const cell of game.remix.cells) { const [x, y] = center(cell), live = game.time >= game.remix.fires; c.fillStyle = live ? '#ff4864bb' : '#ffbc6140'; c.fillRect(x - 11, y - 11, 22, 22); c.strokeStyle = live ? '#ff6079' : '#ffbc61'; c.lineWidth = 2; c.strokeRect(x - 10, y - 10, 20, 20); }
    for (const item of game.items || []) this.item(item, t);
    for (const bot of game.bots || []) if (bot.alive) {
      this.trail(bot.body, bot.electricUntil > game.time ? '#5ef8ff' : bot.color, bot.direction);
      if (bot.warden) { const [x, y] = center(bot.body[0]); this.text(game.encounter === 'remixer' ? 'REMIXER' : 'WARDEN', x, y - 38, '#ffca80', 10); this.text('◆'.repeat(bot.armor) + '◇'.repeat(2 - bot.armor), x, y - 22, '#ffca80', 14); }
    }
    for (const echo of game.echoes || (game.echo ? [game.echo] : [])) {
      c.save(); c.setLineDash([8, 10]); this.line(echo.body.map(center), echo.color || '#c69cff', 5, this.reduced ? 3 : 16); c.setLineDash([]);
      this.trail(echo.body.slice(0, 1), echo.color || '#c69cff', echo.direction, false, true); const [x, y] = center(echo.body[0]); this.text(echo.returning ? 'CATCH ME' : 'YOUR GHOST', x, y - 30, '#d3b3ff', 10); c.restore();
    }
    if (!game.lastChance) this.trail(game.player, game.overdriveLeft > 0 ? '#5ef8ff' : '#c8ff55', game.direction, true, game.phaseLeft > 0, game.shield);
    if (game.player?.length && game.charge > 0 && !title) {
      const [x, y] = center(game.player[0]); c.strokeStyle = game.charge >= 100 ? '#5ef8ff' : '#5ef8ff70'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 29, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * game.charge / 100); c.stroke();
    }
    if (game.player?.length && !game.lastChance && !title) { const [x, y] = center(game.player[0]); this.text('YOU', x, y - 30, '#d4ff84', 12); }
    for (const p of this.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .97; p.vy *= .97; p.life -= dt; c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.color; c.fillRect(p.x - 2, p.y - 2, 4, 4); } c.globalAlpha = 1; this.particles = this.particles.filter(p => p.life > 0);
    for (const ring of this.rings) { ring.radius += dt * 180; ring.life -= dt; c.globalAlpha = Math.max(0, ring.life); c.strokeStyle = ring.color; c.lineWidth = 2; c.beginPath(); c.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2); c.stroke(); } c.globalAlpha = 1; this.rings = this.rings.filter(r => r.life > 0);
    for (const label of this.labels) { label.y -= dt * 25; label.life -= dt; c.globalAlpha = Math.max(0, Math.min(1, label.life)); this.text(label.text, label.x, label.y, label.color, 16); } c.globalAlpha = 1; this.labels = this.labels.filter(l => l.life > 0);
    c.restore();
    if (title) { const gradient = c.createLinearGradient(0, 0, W, 0); gradient.addColorStop(0, '#070d15f7'); gradient.addColorStop(.38, '#070d15e0'); gradient.addColorStop(.72, '#070d1520'); c.fillStyle = gradient; c.fillRect(0, 0, W, H); }
  }
  attract(t) {
    const path = [{ x: 26, y: 20 }, { x: 26, y: 19 }, { x: 26, y: 18 }, { x: 26, y: 17 }, { x: 26, y: 16 }, { x: 26, y: 15 }, { x: 27, y: 15 }, { x: 28, y: 15 }, { x: 29, y: 15 }, { x: 30, y: 15 }, { x: 31, y: 15 }, { x: 32, y: 15 }, { x: 33, y: 15 }, { x: 34, y: 15 }, { x: 35, y: 15 }, { x: 35, y: 14 }, { x: 35, y: 13 }, { x: 35, y: 12 }, { x: 35, y: 11 }, { x: 35, y: 10 }, { x: 34, y: 10 }, { x: 33, y: 10 }, { x: 32, y: 10 }, { x: 31, y: 10 }, { x: 30, y: 10 }, { x: 29, y: 10 }, { x: 28, y: 10 }, { x: 27, y: 10 }, { x: 26, y: 10 }, { x: 26, y: 11 }, { x: 26, y: 12 }, { x: 26, y: 13 }, { x: 26, y: 14 }];
    // A separate decorative circuit can never submit scores or gameplay events.
    const loop = []; const corners = [[25, 21], [40, 21], [40, 8], [25, 8]];
    for (let i = 0; i < corners.length; i++) { let [x, y] = corners[i], [tx, ty] = corners[(i + 1) % corners.length]; while (x !== tx || y !== ty) { loop.push({ x, y }); x += Math.sign(tx - x); y += Math.sign(ty - y); } }
    const at = Math.floor(t * 6) % loop.length, body = Array.from({ length: 27 }, (_, i) => loop[(at - i + loop.length) % loop.length]), a = body[0], b = body[1], direction = a.x > b.x ? 0 : a.y > b.y ? 1 : a.x < b.x ? 2 : 3;
    return { sector: 1, player: body, direction, time: 10, walls: [], items: [{ x: 42, y: 12 }, { x: 30, y: 5 }, { x: 36, y: 25 }, { x: 29, y: 17 }, { x: 44, y: 23 }], bots: [{ alive: true, body: path, direction: 1, color: '#ff53ac' }, { alive: true, body: Array.from({ length: 12 }, (_, i) => ({ x: 43 - i, y: 4 })), direction: 0, color: '#59c4ff' }] };
  }
}
