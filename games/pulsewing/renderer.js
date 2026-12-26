import { getLevel } from './levels.js';
import { POWERUPS, openings, ENEMY_ATTACKS } from './core.js';
import { drawAtmosphere } from './background.js';
const CYAN = '#70ffed', PINK = '#ff488d', GOLD = '#e7ff89';
export class Renderer {
  constructor(canvas) { this.canvas = canvas; this.ctx = canvas.getContext('2d', { alpha: false }); this.particles = []; this.rings = []; this.trail = []; this.shake = 0; this.focusMix = 0; this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; }
  burst(x, y, color = CYAN, count = 18) {
    for (let i = 0; i < Math.min(count, this.reduced ? 5 : count); i++) { const a = Math.random() * Math.PI * 2, s = 40 + Math.random() * 200; this.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: .4 + Math.random() * .45, color }); }
    if (this.particles.length > 320) this.particles.splice(0, this.particles.length - 320);
    this.rings.push({ x, y, r: 10, life: .5, color }); if (this.rings.length > 20) this.rings.shift();
  }
  event(type, data = {}) {
    if (type === 'boost') this.burst(data.x - 15, data.y, '#ffb46f', 24);
    if (['kill', 'bossHit', 'gate', 'overdrive', 'hit', 'death', 'core', 'win', 'node', 'mine', 'shield', 'powerup', 'bossPhase', 'boss', 'shatter', 'vent', 'rift'].includes(type)) this.burst(data.x, data.y, type === 'powerup' ? POWERUPS[data.type].color : ['hit', 'death', 'mine'].includes(type) ? PINK : ['overdrive', 'win', 'core', 'node', 'bossPhase'].includes(type) ? GOLD : CYAN, type === 'core' ? 100 : type === 'bossHit' ? 4 : type === 'powerup' && data.type === 'nova' ? 70 : 18);
    if (type === 'powerup' && data.type === 'nova' && this.rings.length) Object.assign(this.rings.at(-1), { speed: this.reduced ? 100 : 900, life: .8 });
    if (['hit', 'core', 'overdrive', 'bossPhase'].includes(type)) this.shake = this.reduced ? 0 : type === 'core' ? 14 : 6;
  }
  polygon(x, y, r, sides, angle, color, fill = '#0c2030') {
    const c = this.ctx; c.beginPath(); for (let i = 0; i <= sides; i++) { const a = angle + i * Math.PI * 2 / sides; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fillStyle = fill; c.fill(); c.strokeStyle = color; c.lineWidth = 2; c.stroke();
  }
  label(text, x, y, color, size = 11) {
    const c = this.ctx; c.save(); c.shadowBlur = 0; c.font = `600 ${size}px DM, sans-serif`; c.textAlign = 'center'; c.fillStyle = color; c.fillText(text, x, y); c.restore();
  }
  laser(laser, end) {
    const c = this.ctx, firing = laser.age >= laser.warning, progress = Math.min(1, laser.age / laser.warning);
    c.save(); c.shadowBlur = 0; c.fillStyle = firing ? '#ff488d40' : '#ff488d12'; c.fillRect(0, laser.y - 23, end, 46);
    c.strokeStyle = firing ? '#ffb6db' : '#ff699e'; c.lineWidth = firing ? 9 : 2; if (!firing) c.setLineDash([8, 9]);
    c.beginPath(); c.moveTo(0, laser.y); c.lineTo(end, laser.y); c.stroke(); c.setLineDash([]);
    if (firing) { c.strokeStyle = '#fff0f8'; c.lineWidth = 3; c.stroke(); }
    else { this.label(`BEAM LOCK / ${(laser.warning - laser.age).toFixed(1)}s`, Math.min(end / 2, 210), laser.y - 31, '#ffa8cc', 11); c.fillStyle = '#ff488d'; c.fillRect(0, laser.y + 25, end * progress, 2); }
    c.restore();
  }
  scenery(level, w, t) {
    const c = this.ctx;
    c.save(); c.shadowBlur = 0;
    if (level.id === 'glacier') {
      for (let ribbon = 0; ribbon < 4; ribbon++) {
        c.strokeStyle = ribbon % 2 ? '#86fbc425' : '#99bfff35'; c.lineWidth = 15 + ribbon * 8; c.beginPath();
        for (let x = -40; x < w + 40; x += 30) c.lineTo(x, 95 + ribbon * 22 + Math.sin(x / 170 + t * .22 + ribbon) * 38); c.stroke();
      }
      for (let layer = 0; layer < 3; layer++) {
        c.fillStyle = ['#123347', '#154152', '#1d5361'][layer]; c.globalAlpha = .45; c.beginPath(); c.moveTo(-200, 620);
        for (let i = -2; i < w / 110 + 3; i++) { const x = i * 110 - t * (8 + layer * 5) % 110; c.lineTo(x, 590 - layer * 12); c.lineTo(x + 45, 405 + Math.sin(i * 2.3 + layer) * 75 - layer * 22); c.lineTo(x + 90, 585); }
        c.lineTo(w + 200, 620); c.fill();
      }
      c.globalAlpha = .5; c.fillStyle = '#c1efff';
      for (let i = 0; i < 65; i++) { const x = ((i * 137.7 - t * 22) % w + w) % w, y = (i * 67.9 + t * (9 + i % 5 * 5)) % 620; c.fillRect(x, y, i % 3 ? 1.5 : 3, 2); }
    } else if (level.id === 'foundry') {
      c.strokeStyle = '#b85b322e'; c.lineWidth = 8;
      for (let row = 0; row < 4; row++) { c.beginPath(); c.moveTo(0, 90 + row * 138); c.lineTo(w, 90 + row * 138); c.stroke(); }
      for (let i = -1; i < w / 150 + 2; i++) {
        const x = i * 150 - t * 14 % 150; c.fillStyle = '#33202a'; c.fillRect(x, 340, 75, 260); c.fillStyle = '#e07b3940';
        for (let y = 365; y < 580; y += 34) c.fillRect(x + 13, y, 49, 10);
        c.globalAlpha = .35; this.polygon(x + 45, 165 + Math.sin(i) * 60, 60, 12, t * .2 * (i % 2 ? 1 : -1), '#e99054', '#231b25'); this.polygon(x + 45, 165 + Math.sin(i) * 60, 24, 6, -t * .2, '#e99054', '#231b25'); c.globalAlpha = 1;
      }
      c.fillStyle = '#ff8b3c15'; c.fillRect(0, 565, w, 55);
      for (let i = 0; i < 50; i++) { c.fillStyle = i % 3 ? '#ffb46f66' : '#ff665c88'; c.fillRect((i * 137.7 + Math.sin(t + i) * 15) % w, 620 - (i * 27.4 + t * 32) % 620, 2, 3); }
    } else {
      c.globalAlpha = .8;
      for (let i = 0; i < 100; i++) { c.fillStyle = i % 4 ? '#9f94c5' : '#c4e6ff'; c.fillRect(((i * 173.17 - t * (4 + i % 3 * 3)) % w + w) % w, i * 67.31 % 620, i % 4 ? 1 : 2, 1); }
      c.globalAlpha = .35;
      for (let i = -1; i < w / 190 + 2; i++) { const x = i * 190 - t * 12 % 190; c.strokeStyle = '#a88aec'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 620); c.lineTo(x, 260); c.quadraticCurveTo(x + 25, 140, x + 75, 100); c.quadraticCurveTo(x + 125, 140, x + 150, 260); c.lineTo(x + 150, 620); c.stroke(); }
      c.globalAlpha = .65; c.fillStyle = '#080713'; c.beginPath(); c.arc(w * .78, 280, 85, 0, 7); c.fill();
      c.strokeStyle = '#a58ae2'; c.lineWidth = 1.5; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(w * .78, 280, 130 + i * 13, 25 + i * 8, -.35 + Math.sin(t * .1) * .08, 0, 7); c.stroke(); }
    }
    c.restore();
  }
  encounters(game, w, t) {
    const c = this.ctx;
    c.save(); c.shadowBlur = 0;
    for (const p of game.panels || []) {
      c.fillStyle = '#9beaff35'; c.strokeStyle = '#c7f4ff'; c.lineWidth = 2; c.fillRect(p.x - 10, p.y - p.radius, 20, p.radius * 2); c.strokeRect(p.x - 10, p.y - p.radius, 20, p.radius * 2);
      c.beginPath(); c.moveTo(p.x - 9, p.y - 45); c.lineTo(p.x + 7, p.y - 12); c.lineTo(p.x - 6, p.y + 18); c.lineTo(p.x + 9, p.y + 49); c.stroke();
      this.label('SHATTER', p.x, p.y - p.radius - 13, '#c7f4ff', 10); c.fillStyle = '#c7f4ff'; c.fillRect(p.x - 15, p.y + p.radius + 9, 30 * p.hp / p.max, 3);
    }
    for (const h of game.hazards || []) {
      if (h.kind === 'shard') {
        if (h.age >= 0 && h.age < h.warning) { c.strokeStyle = '#a5eaff77'; c.setLineDash([5, 8]); c.beginPath(); c.moveTo(h.x, 30); c.lineTo(h.x, 590); c.stroke(); c.setLineDash([]); this.label('ICE FALL', h.x, h.direction > 0 ? 80 : 550, '#bceeff', 10); }
        c.save(); c.translate(h.x, h.y); c.scale(.65, 1.6); this.polygon(0, 0, 18, 3, h.direction > 0 ? Math.PI / 2 : -Math.PI / 2, '#e0faff', '#477d9b'); c.restore();
      } else if (h.kind === 'vent') {
        const active = h.age >= h.warning && h.age < h.warning + h.duration, y = h.direction < 0 ? h.y : 16, height = h.direction < 0 ? 604 - h.y : h.y - 16;
        c.fillStyle = active ? '#ff733b60' : '#ffb46f13'; c.fillRect(h.x - h.width / 2, y, h.width, height); c.strokeStyle = '#ffb46f'; c.setLineDash(active ? [] : [6, 6]); c.strokeRect(h.x - h.width / 2, y, h.width, height); c.setLineDash([]);
        if (active) for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(h.x - h.width / 2 + i * h.width / 5, h.direction < 0 ? 604 : 16); c.lineTo(h.x - h.width / 2 + i * h.width / 5 + 8, h.y + Math.sin(t * 9 + i) * 14); c.stroke(); }
        this.label(h.age < 0 ? 'VENT' : active ? 'IGNITION' : `VENT / ${Math.max(0, h.warning - h.age).toFixed(1)}s`, h.x, h.y + (h.direction < 0 ? -15 : 22), '#ffd5a4', 10);
      } else if (h.kind === 'well') {
        c.fillStyle = '#b28aff0d'; c.beginPath(); c.arc(h.x, h.y, h.radius, 0, 7); c.fill();
        for (let ring = 0; ring < 4; ring++) { c.strokeStyle = '#b28aff88'; c.beginPath(); c.ellipse(h.x, h.y, 24 + ring * 19, 12 + ring * 9, t * .3 + ring * .5, 0, Math.PI * 1.7); c.stroke(); }
        this.label('GRAVITY WELL', h.x, h.y + h.radius + 15, '#d6bfff', 10);
      } else if (h.kind === 'rift') {
        c.strokeStyle = '#cc9bff55'; c.setLineDash([3, 7]); c.beginPath(); c.moveTo(h.x, h.y); c.lineTo(h.x, h.targetY); c.stroke(); c.setLineDash([]);
        for (const [y, color] of [[h.y, '#cc9bff'], [h.targetY, '#a3ffd6']]) { c.strokeStyle = color; c.lineWidth = 3; c.beginPath(); c.ellipse(h.x, y, 16, 29, 0, 0, 7); c.stroke(); }
        this.label('RIFT +150', h.x, h.y + 46, '#dec7ff', 10);
      }
    }
    c.restore();
  }
  zone(z, w, t) {
    const c = this.ctx, active = z.age >= z.warning;
    c.save(); c.shadowBlur = 0;
    if (z.kind === 'gravity') {
      c.fillStyle = '#ba8aff12'; c.fillRect(0, z.y - 85, w, 170); c.strokeStyle = '#cba6ff66';
      for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(w * .45, z.y, 80 + i * 40, 20 + i * 14, t * .4 + i * .4, 0, 7); c.stroke(); }
      this.label('SINGULARITY / GRAVITY PULL', w / 2, z.y + 100, '#d7baff', 11);
    } else {
      const frost = z.kind === 'frost', y = frost ? z.y - z.radius : z.direction < 0 ? z.y : 16, height = frost ? z.radius * 2 : z.direction < 0 ? 604 - z.y : z.y - 16;
      c.fillStyle = frost ? active ? '#99eaff45' : '#99eaff14' : active ? '#ff75444a' : '#ff754418'; c.fillRect(0, y, w, height);
      c.strokeStyle = frost ? '#c5f5ff' : '#ffcb99'; c.lineWidth = 2; c.setLineDash(active ? [] : [7, 8]); c.strokeRect(0, y, w, height); c.setLineDash([]);
      if (active) for (let x = 15; x < w; x += 35) { const yy = frost ? z.y : z.direction < 0 ? 580 : 40; this.polygon(x, yy + Math.sin(t * 5 + x) * 14, frost ? 9 : 13, 3, frost ? Math.PI / 2 : -Math.PI / 2, frost ? '#ddfaff' : '#ffbc81', frost ? '#689abd' : '#d55435'); }
      this.label(`${frost ? 'FROST STORM' : 'FURNACE ERUPTION'}${active ? '' : ` / ${(z.warning - z.age).toFixed(1)}s`}`, w / 2, frost ? y - 15 : z.direction < 0 ? y - 15 : y + height + 23, frost ? '#d3f6ff' : '#ffd4ab', 11);
    }
    c.restore();
  }
  draw(game, dt, clock) {
    const c = this.ctx, w = game.width || 1000, h = 620, attract = game.status === 'idle', level = game.level || getLevel();
    const CYAN = level.accent, PINK = level.danger, GOLD = level.highlight;
    const rect = this.canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3_000_000 / Math.max(1, rect.width * rect.height)));
    if (this.canvas.width !== Math.round(rect.width * dpr) || this.canvas.height !== Math.round(rect.height * dpr)) { this.canvas.width = Math.round(rect.width * dpr); this.canvas.height = Math.round(rect.height * dpr); }
    c.setTransform(this.canvas.width / w, 0, 0, this.canvas.height / h, 0, 0);
    const focusTarget = game.focusTime > 0 && ['playing', 'paused'].includes(game.status) && !this.reduced ? 1 : 0;
    this.focusMix = this.reduced ? 0 : this.focusMix + (focusTarget - this.focusMix) * Math.min(1, dt * 10);
    const zoom = 1 + this.focusMix * .055, anchorY = Math.max(180, Math.min(440, game.y || 310));
    c.translate(w * .35, anchorY); c.scale(zoom, zoom); c.translate(-w * .35, -anchorY);
    const t = this.reduced ? 0 : attract ? clock : game.time || 0;
    c.fillStyle = level.background; c.fillRect(0, 0, w, h);
    const glow = c.createRadialGradient(w * .75, 310, 15, w * .65, 310, w * .7); glow.addColorStop(0, level.glow); glow.addColorStop(.6, level.background); glow.addColorStop(1, level.background); c.fillStyle = glow; c.fillRect(0, 0, w, h);
    drawAtmosphere(c, level, w, t, { reduced: this.reduced, phase: game.phase, boss: !!game.boss });
    c.save(); this.shake = Math.max(0, this.shake - dt * 22); if (this.shake && !game.focusTime) c.translate((Math.random() - .5) * this.shake, (Math.random() - .5) * this.shake);
    if (level.id === 'reactor') {
    // Receding lattice and orbital machinery give the flight corridor depth.
    c.strokeStyle = '#19323b'; c.lineWidth = .7;
    for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(w * .7 + i * 11, 280); c.lineTo(w * .7 + i * 180, h); c.stroke(); c.beginPath(); c.moveTo(w * .7 + i * 11, 340); c.lineTo(w * .7 + i * 180, 0); c.stroke(); }
    for (let i = 0; i < 10; i++) { const n = (i / 10 + t * .035) % 1, a = n * n * 270; c.globalAlpha = .15 + n * .35; c.beginPath(); c.moveTo(0, 310 + a); c.lineTo(w, 310 + a); c.moveTo(0, 310 - a); c.lineTo(w, 310 - a); c.stroke(); } c.globalAlpha = 1;
    for (let i = 0; i < 65; i++) { const x = ((i * 173.17 - t * (8 + i % 4 * 9)) % w + w) % w, y = (i * 77.31) % h; c.fillStyle = i % 5 === 0 ? '#77d8d4' : '#426674'; c.fillRect(x, y, i % 5 === 0 ? 2 : 1, 1); }
    c.save(); c.translate(w * .77, 310); c.rotate(t * .06); c.strokeStyle = '#23525b'; c.lineWidth = 1;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 0, 116 + i * 25, i * .8, i * .8 + Math.PI * 1.6); c.stroke(); }
    c.restore();
    } else this.scenery(level, w, t);
    c.fillStyle = level.glow; c.fillRect(0, 0, w, 15); c.fillRect(0, 605, w, 15); c.strokeStyle = level.accent + '88'; c.beginPath(); c.moveTo(0, 16); c.lineTo(w, 16); c.moveTo(0, 604); c.lineTo(w, 604); c.stroke();
    let gates = game.gates || [], enemies = game.enemies || [];
    if (attract) { gates = [{ x: w * .54, y: 320, gap: 245 }, { x: w * .96, y: 230, gap: 210 }]; enemies = [{ x: w * .69, y: 250 + Math.sin(t) * 24, kind: 0 }, { x: w * .78, y: 370 + Math.sin(t + 1) * 28, kind: 1 }, { x: w * .87, y: 300, kind: 0 }]; }
    c.shadowBlur = this.reduced ? 0 : 12;
    for (const flow of game.currents || []) {
      c.shadowBlur = 0; c.fillStyle = flow.direction < 0 ? '#79beff12' : '#cf9dff12'; c.fillRect(flow.x, 18, flow.width, 584);
      c.strokeStyle = flow.direction < 0 ? '#79beff66' : '#cf9dff66'; c.setLineDash([5, 8]); c.strokeRect(flow.x, 18, flow.width, 584); c.setLineDash([]);
      for (let row = 0; row < 6; row++) { const y = 70 + (row * 86 + t * 45 * flow.direction + 6200) % 500, x = flow.x + flow.width / 2; c.beginPath(); c.moveTo(x - 10, y - flow.direction * 8); c.lineTo(x, y + flow.direction * 5); c.lineTo(x + 10, y - flow.direction * 8); c.stroke(); }
      this.label(flow.direction < 0 ? 'UPDRAFT' : 'DOWNDRAFT', flow.x + flow.width / 2, 580, '#a4bce2', 10);
    }
    for (const g of gates) {
      const lanes = openings(g), left = g.x - 14, breadth = 28 + (g.span || 0), tint = g.kind === 'fork' ? '#cf9dff' : ['iris', 'piston'].includes(g.kind) ? level.danger : CYAN;
      c.shadowBlur = this.reduced ? 0 : 8; c.shadowColor = tint;
      let edge = 16;
      for (const lane of [...lanes, { y: 604, gap: 0 }]) {
        const top = lane.y - lane.gap / 2;
        c.fillStyle = g.kind === 'fork' ? '#211e38' : level.glow; c.fillRect(left, edge, breadth, top - edge);
        c.strokeStyle = tint; c.globalAlpha = .6; c.lineWidth = 1.5; c.strokeRect(left, edge, breadth, top - edge); c.globalAlpha = 1;
        edge = lane.y + lane.gap / 2;
      }
      for (const lane of lanes) {
        const top = lane.y - lane.gap / 2, bottom = lane.y + lane.gap / 2;
        c.fillStyle = tint; c.fillRect(left - 7, top - 4, breadth + 14, 4); c.fillRect(left - 7, bottom, breadth + 14, 4);
        c.shadowBlur = 0; c.strokeStyle = '#4c7c8680'; c.setLineDash([3, 7]); c.beginPath(); c.moveTo(g.x, top + 14); c.lineTo(g.x, bottom - 14); c.stroke(); c.setLineDash([]);
        if (g.kind === 'fork') {
          c.fillStyle = lane.route === 'arsenal' ? '#cf9dff0c' : '#e7ff890c'; c.fillRect(left, top + 5, breadth, lane.gap - 10);
          this.label(lane.route === 'arsenal' ? 'ARSENAL' : 'SALVAGE +150', left + breadth / 2, lane.y + 45, lane.route === 'arsenal' ? '#cf9dff' : GOLD, 10);
        }
        if (!g.counted) this.polygon(g.x + (g.span || 0), lane.y, 7, 4, Math.PI / 2, GOLD, '#223731');
      }
      if (['drift', 'iris', 'piston', 'phase'].includes(g.kind)) this.label({ drift: '↕ DRIFT', iris: '↔ IRIS', piston: '↓ PRESS ↑', phase: '↕ PHASE' }[g.kind], g.x, g.y - g.gap / 2 - 16, tint, 10);
    }
    this.encounters(game, w, t);
    for (const m of game.mines || []) {
      c.save(); if (m.arming > 0) c.globalAlpha = .5;
      c.shadowColor = '#ffb46f'; c.shadowBlur = this.reduced ? 0 : 12;
      this.polygon(m.x, m.y, 25, 8, t * 1.4, '#ffb46f', '#342331'); this.polygon(m.x, m.y, 16, 4, -t, PINK, '#491c37');
      c.strokeStyle = '#ffdb9c'; c.beginPath(); c.moveTo(m.x - 5, m.y - 5); c.lineTo(m.x + 5, m.y + 5); c.moveTo(m.x + 5, m.y - 5); c.lineTo(m.x - 5, m.y + 5); c.stroke();
      if (m.arming > 0) { c.globalAlpha = 1; c.beginPath(); c.arc(m.x, m.y, 31, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - m.arming / .8)); c.stroke(); this.label('ARMING', m.x, m.y - 39, '#ffdb9c', 9); }
      c.restore();
    }
    for (const e of enemies) {
      const color = e.kind === 4 || e.kind === 1 ? '#ffb46f' : e.kind === 3 ? '#e7ff89' : e.kind === 2 ? '#ff8dbc' : PINK;
      if (e.warning > 0) {
        const targetX = e.kind === 1 ? e.x + 35 : e.aimX, targetY = e.kind === 1 ? e.y : e.aimY;
        c.save(); c.shadowBlur = 0; c.strokeStyle = color; c.globalAlpha = .45; c.lineWidth = 1; c.setLineDash([5, 7]);
        c.beginPath(); c.moveTo(e.x, e.y); c.lineTo(targetX, targetY); c.stroke(); c.setLineDash([]);
        c.beginPath(); c.arc(targetX, targetY, e.kind === 1 ? 25 : 15, 0, 7); c.stroke(); c.globalAlpha = 1; c.lineWidth = 3;
        c.beginPath(); c.arc(e.x, e.y, 28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - e.warning / ENEMY_ATTACKS[e.kind].warning)); c.stroke();
        this.label(ENEMY_ATTACKS[e.kind].label, e.x, e.y - 38, color, 9); c.restore();
      }
      c.shadowBlur = this.reduced ? 0 : 12; c.shadowColor = color;
      if (e.kind === 3) {
        if (e.diveTime > 0) { c.strokeStyle = color; c.lineWidth = 3; c.beginPath(); c.moveTo(e.x + 10, e.y); c.lineTo(e.x + (this.reduced ? 28 : 65), e.y - e.diveVY * .1); c.stroke(); }
        c.fillStyle = '#33331a'; c.strokeStyle = color; c.lineWidth = 2; c.beginPath(); c.moveTo(e.x - 23, e.y); c.lineTo(e.x + 17, e.y - 19); c.lineTo(e.x + 5, e.y); c.lineTo(e.x + 17, e.y + 19); c.closePath(); c.fill(); c.stroke();
      } else {
        this.polygon(e.x, e.y, e.kind === 4 ? 22 : 18, e.kind === 4 ? 8 : e.kind === 2 ? 6 : e.kind ? 3 : 4, t * (e.kind ? -1 : 1), color, '#32172d');
        if (e.kind === 4) { c.fillStyle = color; for (const y of [-12, 0, 12]) c.fillRect(e.x - 27, e.y + y - 2, 12, 4); }
      }
      this.polygon(e.x, e.y, 7, 4, -t, '#fff0db', '#781d49');
      if (e.hp > 1) { c.fillStyle = color; c.fillRect(e.x - 9, e.y + 28, 18, 2); }
    }
    for (const p of game.pickups || []) {
      const power = POWERUPS[p.type]; c.shadowColor = power.color; c.shadowBlur = this.reduced ? 0 : 16;
      this.polygon(p.x, p.y, 23, 6, Math.PI / 6, power.color, '#172534'); c.shadowBlur = 0;
      this.label(power.symbol, p.x, p.y + 5, '#ffffff', 16); this.label(power.name, p.x, p.y - 32, power.color, 10);
    }
    c.shadowColor = CYAN; c.shadowBlur = this.reduced ? 0 : 12;
    for (const b of game.bullets || (attract ? [{ x: w * .36, y: 320 }, { x: w * .43, y: 320 }] : [])) {
      c.strokeStyle = b.kind === 'seeker' ? '#ffb46f' : b.kind === 'arc' || game.overdrive ? GOLD : b.kind === 'prism' ? '#cf9dff' : CYAN; c.lineWidth = b.kind === 'arc' ? 5 : 3;
      c.beginPath(); c.moveTo(b.x - (b.kind === 'arc' ? 32 : 13), b.y - (b.vy || 0) * .025); c.lineTo(b.x + 7, b.y); c.stroke();
      if (b.kind === 'seeker') this.polygon(b.x, b.y, 6, 3, 0, '#ffe7bf', '#ffb46f');
    }
    for (const s of game.sparks || []) this.polygon(s.x, s.y, s.kind === 'hot' || s.kind === 'ember' ? 10 : 8, s.kind === 'orb' ? 9 : s.kind === 'ice' ? 3 : 4, t, s.kind === 'ember' || s.kind === 'hot' ? '#ffb46f' : s.kind === 'ice' ? '#d9faff' : PINK);
    for (const laser of game.lasers || []) this.laser(laser, w);
    if (game.boss) {
      const b = game.boss, color = b.phase === 2 ? GOLD : PINK;
      if (b.defeatedAt == null) {
        if (b.zone) this.zone(b.zone, w, t);
        if (b.shift) { c.save(); c.globalAlpha = .35; this.polygon(b.x, b.shift.y, 65, 4, Math.PI / 4, CYAN, level.background); c.restore(); this.label(`RIFT SHIFT / ${Math.max(0, b.shift.warning - b.shift.age).toFixed(1)}s`, w / 2, 108, CYAN, 11); }
        if (b.beam) this.laser(b.beam, b.x - 35);
        c.shadowColor = color; c.shadowBlur = this.reduced ? 0 : 16;
        this.polygon(b.x, b.y, 67, level.id === 'foundry' ? 12 : level.id === 'void' ? 4 : level.id === 'glacier' ? 8 : 6, t * (b.phase === 2 ? 1.5 : .6), color, '#221831'); this.polygon(b.x, b.y, 46, level.id === 'glacier' ? 3 : 6, -t, CYAN, level.glow);
        if (level.id === 'glacier') for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + t * .2; this.polygon(b.x + Math.cos(a) * 65, b.y + Math.sin(a) * 65, 18, 3, a, CYAN, level.glow); }
        if (level.id === 'foundry') { c.strokeStyle = GOLD; c.lineWidth = 8; c.strokeRect(b.x - 46, b.y - 45, 92, 90); c.lineWidth = 2; }
        if (level.id === 'void') { c.strokeStyle = CYAN; c.lineWidth = 2; for (const side of [-1, 1]) { c.beginPath(); c.moveTo(b.x - 8, b.y); c.lineTo(b.x - 75, b.y + side * 72); c.lineTo(b.x - 48, b.y + side * 18); c.stroke(); } } this.polygon(b.x, b.y, 24, 4, t * 2, b.phase ? GOLD : '#778ca5', '#6d324e');
        if (b.phase === 0) { c.strokeStyle = '#79beff80'; c.lineWidth = 3; c.beginPath(); c.arc(b.x, b.y, 73, 0, Math.PI * 2); c.stroke(); }
        for (const node of b.nodes) {
          if (!node.hp) continue;
          const nx = b.x - 24, ny = b.y + node.offset;
          c.strokeStyle = '#79beff'; c.lineWidth = 2; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(nx, ny); c.stroke();
          this.polygon(nx, ny, 26, 6, -t, CYAN, '#123948'); this.polygon(nx, ny, 12, 4, t, GOLD, '#5c6940');
          c.fillStyle = '#ffffff'; c.fillRect(nx - 20, ny + Math.sign(node.offset) * 37, 40 * node.hp / node.max, 3);
          this.label('›', nx - 39, ny + 6, GOLD, 23);
        }
        c.shadowBlur = 0;
        const bw = Math.min(420, w - 32), bx = (w - bw) / 2, hp = b.hp + b.nodes.reduce((sum, n) => sum + n.hp, 0);
        c.fillStyle = '#080e1ded'; c.fillRect(bx - 8, 24, bw + 16, 58);
        this.label(`${level.boss.name} / ${b.phase === 0 ? 'BREAK BOTH SEALS' : b.phase === 1 ? 'CORE EXPOSED' : level.boss.stages[2]}`, w / 2, 44, b.phase === 0 ? CYAN : color, 12);
        c.fillStyle = '#38283c'; c.fillRect(bx, 54, bw, 5); c.fillStyle = color; c.fillRect(bx, 54, bw * hp / (b.max + b.nodes.reduce((sum, n) => sum + n.max, 0)), 5);
        this.label(`0${b.phase + 1} ${level.boss.stages[b.phase]}`, w / 2, 74, '#adbdce', 9);
      } else {
        const age = game.time - b.defeatedAt; c.shadowBlur = 0;
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; this.polygon(b.x + Math.cos(a) * age * (this.reduced ? 20 : 95), b.y + Math.sin(a) * age * (this.reduced ? 20 : 95), Math.max(2, 25 - age * 10), 3, a + age, GOLD, '#46554b'); }
        c.strokeStyle = GOLD; c.lineWidth = 3; c.globalAlpha = Math.max(0, 1 - age / 1.6); c.beginPath(); c.arc(b.x, b.y, 30 + age * (this.reduced ? 35 : 260), 0, 7); c.stroke(); c.globalAlpha = 1;
        this.label(`${level.boss.name} DESTROYED`, w / 2, 62, GOLD, 18);
      }
    }
    const px = attract ? w * .23 : game.x, py = attract ? 320 + Math.sin(t * 1.4) * 20 : game.y;
    if (attract || ['playing', 'paused'].includes(game.status)) {
      const boosting = game.boostTime > 0;
      if (boosting && !this.reduced) {
        c.save(); c.shadowBlur = 0; c.strokeStyle = '#ffcf8755'; c.lineWidth = 1.5;
        for (let i = 0; i < 8; i++) { const x = px + 45 - (t * 430 + i * 29) % 230, y = py + (i % 2 ? 1 : -1) * (28 + i * 6); c.beginPath(); c.moveTo(x - 38, y); c.lineTo(x, y); c.stroke(); }
        c.restore();
      }
      this.trail.push({ x: px, y: py }); if (this.trail.length > 22) this.trail.shift();
      c.shadowColor = game.overdrive ? GOLD : CYAN; c.shadowBlur = this.reduced ? 0 : 18;
      for (let i = 0; i < this.trail.length; i++) { const p = this.trail[i]; c.globalAlpha = i / this.trail.length * .5; c.fillStyle = boosting ? '#ffb46f' : game.overdrive ? GOLD : CYAN; c.beginPath(); c.ellipse(p.x - (this.trail.length - i) * 4 - 20, p.y, boosting ? 9 : 4, 1 + i * .11, 0, 0, 7); c.fill(); } c.globalAlpha = 1;
      c.save(); c.translate(px, py); c.rotate(attract ? -.08 : Math.max(-.3, Math.min(.4, game.vy / 750)));
      if (boosting) {
        const flame = this.reduced ? 43 : 72 + Math.sin(t * 40) * 9;
        c.shadowColor = '#ffb46f'; c.fillStyle = '#ffb46f'; c.beginPath(); c.moveTo(-15, -10); c.lineTo(-flame, 0); c.lineTo(-15, 10); c.fill();
        c.fillStyle = '#fff2d2'; c.beginPath(); c.moveTo(-12, -5); c.lineTo(-flame * .7, 0); c.lineTo(-12, 5); c.fill();
      }
      if (game.invincible > 0 && Math.floor(t * 12) % 2) c.globalAlpha = .5;
      c.fillStyle = '#d8fffb'; c.strokeStyle = CYAN; c.lineWidth = 2; c.beginPath(); c.moveTo(25, 0); c.lineTo(-20, -17); c.lineTo(-9, 0); c.lineTo(-20, 17); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#1f7f91'; c.beginPath(); c.moveTo(15, 0); c.lineTo(-9, -5); c.lineTo(-5, 0); c.closePath(); c.fill();
      if (game.overdrive > 0 || (game.powers?.aegis > 0 && game.aegis > 0)) { c.strokeStyle = game.overdrive ? GOLD : CYAN; c.beginPath(); c.arc(0, 0, 33, 0, 7); c.stroke(); if (game.aegis === 2 && !game.overdrive) { c.globalAlpha = .4; c.beginPath(); c.arc(0, 0, 38, 0, 7); c.stroke(); } } c.restore();
    }
    if (game.focusTime > 0) {
      c.save(); c.shadowBlur = 0; c.strokeStyle = '#ffffffb0'; c.lineWidth = 1;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) { c.beginPath(); c.moveTo(px + sx * 28, py + sy * 39); c.lineTo(px + sx * 39, py + sy * 39); c.lineTo(px + sx * 39, py + sy * 28); c.stroke(); }
      c.restore();
    }
    c.shadowBlur = 0;
    for (const p of this.particles) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.color; c.fillRect(p.x, p.y, 3, 3); }
    this.particles = this.particles.filter(p => p.life > 0);
    for (const r of this.rings) { r.life -= dt; r.r += dt * (r.speed || 210); c.globalAlpha = Math.max(0, r.life); c.strokeStyle = r.color; c.lineWidth = 2; c.beginPath(); c.arc(r.x, r.y, r.r, 0, 7); c.stroke(); } this.rings = this.rings.filter(r => r.life > 0); c.globalAlpha = 1;
    c.restore();
  }
}
