import { abs, clamp, min, max, cos, sin, PI, tau, dist } from './math.js'
import { missions, hulls, weapons, skills, clock, digits } from './data.js'
import { names } from './field.js'
import { plume, detonation } from './clouds.js'
import { lesson, calls } from './operations.js'
import { dispatches, regions } from './sectors.js'
import { siteCode, projects } from './vault.js'
import { hidden, protectedTarget } from './combat.js'
const amber = '#ffba28',
  white = '#fff8e9',
  cyan = '#60eaf4',
  muted = '#b5c4c6',
  red = '#ff654c',
  ink = '#09161cf2'
export function hud(ctx, v, g, input) {
  const { w, h, project: P, scale } = v
  const u = clamp(min(w / 1180, h / 805) * (g.save.prefs.large ? 1.2 : 1), 0.62, 2.15),
    W = w / u,
    H = h / u,
    small = W < 890,
    short = H < 640
  const p = g.p,
    [px, py] = P(p),
    { pad, caps, touch } = input
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  function text(t, x, y, size = 19, col = white, font = 'Narrow', align = 'left', limit = Infinity) {
    ctx.font = size + 'px ' + font
    ctx.fillStyle = col
    ctx.textAlign = align
    if (Number.isFinite(limit)) ctx.fillText(t, x, y, limit)
    else ctx.fillText(t, x, y)
  }
  function tag(t, x, y, col = white) {
    ctx.font = '19px Narrow'
    let a = ctx.measureText(t).width / 2 + 10
    rect(x - a, y - 21, a * 2, 28, ink)
    text(t, x, y, 19, col, 'Narrow', 'center')
  }
  function line(x, y, X, Y, c, s = 2) {
    ctx.strokeStyle = c
    ctx.lineWidth = s
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(X, Y)
    ctx.stroke()
  }
  function ring(x, y, r, c, s = 2, f = 1, b = 1) {
    ctx.strokeStyle = c
    ctx.lineWidth = s
    ctx.beginPath()
    ctx.ellipse(x, y, r, r * b, 0, -PI / 2, tau * f - PI / 2)
    ctx.stroke()
  }
  function panel(x, y, w, h, col = ink) {
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + w, y)
    ctx.lineTo(x + w, y + h - 11)
    ctx.lineTo(x + w - 11, y + h)
    ctx.lineTo(x, y + h)
    ctx.fillStyle = col
    ctx.fill()
  }
  function glow(x, y, r, a, b) {
    const f = ctx.createRadialGradient(x, y, 0, x, y, r)
    f.addColorStop(0, a)
    f.addColorStop(0.4, b)
    f.addColorStop(1, b.slice(0, 7) + '00')
    rect(x - r, y - r, 2 * r, 2 * r, f)
  }
  ctx.clearRect(0, 0, w, h)
  const edge = ctx.createRadialGradient(px, py, min(w, h) * 0.3, px, py, max(w, h) * 0.67)
  edge.addColorStop(0, '#0a171b00')
  edge.addColorStop(1, g.hit > 0.06 ? '#dc261abc' : '#0413199e')
  rect(0, 0, w, h, edge)
  for (const o of [...g.pads, ...(g.zones || []), ...g.mines]) {
    const [x, y] = P(o)
    let c = o.hold === -1 ? red : cyan,
      r = (o.d ? 0.67 : 4.7) * scale
    ring(x, y, r, c + '77', 2 * u, 1, v.tilt)
    ring(x, y, r, c, 5 * u, clamp(o.progress ?? Math.abs(o.hold || 0)), v.tilt)
    if (o === g.pads[0] && g.id === 0 && g.link > 0 && !g.linked) {
      ring(x, y, scale * 13, '#62d3ff99', 3 * u, 1, v.tilt)
      ring(x, y, r * 0.94, amber, 5 * u, g.link / 20, v.tilt)
    }
    if (o.progress !== undefined && o !== g.pad) {
      ctx.save()
      ctx.scale(u, u)
      tag(o.progress === 1 ? 'LZ  /  ONLINE' : 'LZ', x / u, y / u)
      ctx.restore()
    }
  }
  for (const o of g.fire) {
    let [x, y] = P(o)
    for (let i = 0; i < 8; i++) {
      let a = i * 1.6,
        r = (scale * o.r * i) / 10
      const life = (g.time * 1.914 + i * 0.431) % 1
      plume(
        ctx,
        2,
        x + cos(a) * r,
        y + sin(a) * r * v.tilt - life * scale,
        scale * (1.72 - life),
        a + life,
        0.81,
      )
      plume(
        ctx,
        1,
        x + cos(a) * r + life * scale,
        y + sin(a) * r * v.tilt - life * scale * 2.5,
        scale * (1 + life),
        a - life,
        life * (1 - life),
      )
    }
  }
  for (const o of g.warnings) {
    const [x, y] = P(o),
      c = o.team === 1 ? (o.w === 16 ? '#c99bff' : cyan) : red
    if (o.w === 16) {
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4 + o.time * 5,
          r = scale * o.r * (0.23 + (0.74 * o.time) / o.total)
        line(
          x + cos(a) * r,
          y + sin(a) * r * v.tilt,
          x + cos(a - 0.65) * r * 0.64,
          y + sin(a - 0.65) * r * v.tilt * 0.64,
          c,
          3 * u,
        )
      }
    }
    ring(x, y, o.r * scale, c, 3 * u, 1, v.tilt)
    ring(x, y, (o.r * scale * o.time) / o.total, c, 2 * u, 1, v.tilt)
    line(x - 10, y, x + 10, y, c)
    line(x, y - 10, x, y + 10, c)
    if (o.from) {
      let f = o.time / o.total,
        [x1, y1] = P(o.from)
      glow(x * (1 - f) + x1 * f, y * (1 - f) + y1 * f - 10 * scale * sin(f * PI), scale * 0.63, white, amber)
    }
  }
  if (g.nodes) {
    for (const n of g.nodes) {
      if (n.done || g.mode === 'recover') continue
      const [x, y] = P(n)
      ring(x, y, n.r * scale, n.cool ? muted : g.target === n ? amber : cyan, 2 * u, 1, v.tilt)
      if (n.progress > 0) ring(x, y, n.r * scale * 0.89, white, 5 * u, clamp(n.progress), v.tilt)
    }
    if (g.cache?.visible && !g.foundCipher) {
      const [x, y] = P(g.cache)
      ring(x, y, scale * 2.15, '#ee89ff', 3 * u, 1, v.tilt)
      ctx.save()
      ctx.scale(u, u)
      tag('CIPHER', x / u, y / u - 70, '#ee89ff')
      ctx.restore()
    }
    if (g.wreck) ring(...P(g.wreck), scale * 4.8, cyan, u * 5, clamp(g.wreck.progress), v.tilt)
    for (const o of [g.prize, g.main])
      if (o && protectedTarget(g, o)) ring(...P(o), scale * (o.r + 1.1), cyan, u * 3, 1, 0.88)
  }
  const [gx, gy] = P({ ...p, z: 0 })
  ring(gx, gy, scale * 2.36, g.cloak ? cyan : '#ffe297ad', 1.8 * u, 1, v.tilt)
  if (g.hit > 0) {
    let a = g.incoming + Math.atan2(v.s, v.c)
    ctx.strokeStyle = red
    ctx.lineWidth = 4 * u
    ctx.beginPath()
    ctx.ellipse(px, py, scale * 3, scale * 3 * v.tilt, 0, a - 0.41, a + 0.41)
    ctx.stroke()
  }
  if (g.matrix || g.surge || p.shield > 0) ring(px, py, scale * 2.56, cyan, 1.66 * u, 1, 0.91)
  const mark = P({ ...p, x: p.x + cos(p.a) * 2.84, y: p.y + sin(p.a) * 2.84 })
  let theta = Math.atan2(mark[1] - py, mark[0] - px)
  for (let i of [-1, 1])
    line(
      ...mark,
      mark[0] - cos(theta + i * 0.7) * 10 * u,
      mark[1] - sin(theta + i * 0.7) * 10 * u,
      amber,
      3 * u,
    )
  const aim = P(input.aim),
    tip = (r) => P({ x: p.x + cos(p.t) * r, y: p.y + sin(p.t) * r, z: (p.z || 0) + 1.35 })
  ctx.setLineDash([5 * u, 6 * u])
  line(...tip(3.8), ...tip(clamp(dist(input.aim, p), 5, 27)), g.charge ? cyan : '#ffedb6ab', 1.55 * u)
  ctx.setLineDash([])
  for (let o of g.units) {
    if (o.hp <= 0 || o === p || dist(o, p) > g.range || hidden(g, o)) continue
    const [x, y] = P({ ...o, z: (o.z || 0) + (o.building ? 5.2 : o === g.boss ? 5 : 2.6) })
    if (o.kind === 'prototype' && o.fake) continue
    if (!o.team) {
      if (o.kind === 'mine' || o.kind === 'gridmine') ring(...P(o), scale * 0.87, red, 2 * u)
      continue
    }
    if (x < 40 * u || x > w - 40 * u || y < 30 * u || y > h - 26 * u) continue
    if (o.charge) line(x, y, px, py, '#ff6a388c', 3 * u)
    if (o.team === 1 && o.hp >= o.max && o !== g.home) continue
    const wide = o.building || o.name || o.kind === 'truck',
      a = (wide ? 36 : 18) * u
    rect(x - a - u, y - 2 * u, 2 * a + 2 * u, 6 * u, ink)
    rect(x - a, y - u, (a * 2 * o.hp) / o.max, 3 * u, o.emp ? muted : o.team === -1 ? red : cyan)
    if (o.shield) rect(x - a, y - 5 * u, 2 * a * min(o.shield / 90, 1), 2 * u, cyan)
    const label = o.timer ? Math.ceil(o.timer) + 's' : o.name || names[o.kind]
    if (
      label &&
      (!short || dist(p, o) < 14) &&
      x > 73 * u &&
      x < w - 73 * u &&
      !(x > w - 330 * u && y < 278 * u) &&
      !(x < 420 * u && y < 152 * u) &&
      !(Math.abs(x - px) < 114 * u && Math.abs(y - py) < 75 * u)
    ) {
      ctx.save()
      ctx.scale(u, u)
      tag(label + (o.emp || o.off ? '  /  OFF' : ''), x / u, y / u - 14, o.team === 1 ? cyan : white)
      ctx.restore()
    }
  }
  for (const b of g.shots) {
    let [x, y] = P(b),
      c =
        b.team === 1
          ? g.tier === 3
            ? '#fff35c'
            : b.w === 15
              ? '#ff92c9'
              : b.w === 14
                ? '#ff8226'
                : b.w === 3
                  ? '#7bff5f'
                  : amber
          : red
    const tail = P({ ...b, x: b.x - b.vx * 0.047, y: b.y - b.vy * 0.047 })
    line(x, y, ...tail, c + '75', 6.4 * u)
    line(x, y, ...tail, c, 2.97 * u)
    if (b.w === 2 || b.w === 6)
      for (let j = 1; j <= 3; j++)
        plume(
          ctx,
          1,
          x + (tail[0] - x) * j,
          y + (tail[1] - y) * j,
          scale * (0.483 + j * 0.216),
          b.x + j,
          0.376 - j * 0.06,
        )
    glow(x, y, 14 * u, white, c)
    ring(x, y, 2.4 * u, white, 2 * u)
  }
  for (const b of g.fx) {
    let [x, y] = P(b),
      t = 1 - b.life / b.max
    ctx.globalAlpha = clamp(1 - t * t)
    if (b.type === 'boom' || b.type === 'flash') {
      const r = scale * (b.type === 'boom' ? (0.62 + t * 2) * b.r : 0.8)
      if (b.type === 'boom') detonation(ctx, x, y, r, t, b.x * 0.19 + b.y)
      glow(x, y, r * (1 - t * 0.66), '#fffdea', '#ff91197d')
      if (b.type === 'boom') {
        ring(x, y, r * 1.12, '#ffba5688', 2 * u, 1, 0.7)
        for (let j = 0; j < 8; j++) {
          let a = b.x + j * 2.41,
            d = r * (1.23 + 0.391 * cos(j * 33))
          line(
            x + cos(a) * d * 0.77,
            y + sin(a) * d * 0.62,
            x + cos(a) * d,
            y + sin(a) * d * 0.81,
            '#ffe7a9bd',
            1.433 * u,
          )
        }
      }
    } else if (b.type === 'smoke' || b.type === 'dust' || b.type === 'wake') {
      plume(
        ctx,
        b.type === 'dust' ? 0 : b.type === 'wake' ? 3 : 1,
        x + t * scale * 0.58,
        y - t * scale,
        scale * (0.779 + t * 2.51),
        b.x + t * 0.93,
        b.type === 'smoke' ? 0.678 : 0.364,
      )
    } else if (b.type === 'shield' || b.type === 'pulse')
      ring(x, y, scale * (b.r ? t * b.r : 2.2), cyan, 2 * u, 1, 0.74)
    else if (b.end) {
      const [x2, y2] = P({ ...b.end, z: 1.35 + (b.end.z || 0) })
      const c = b.team < 0 ? red : b.type === 'flame' ? amber : cyan
      line(x, y, x2, y2, c + '55', (b.type === 'flame' ? 21 : 10) * u)
      line(x, y, x2, y2, c, 3 * u)
      if (b.type === 'arc')
        for (let i = 0; i < 8; i++) {
          let t = i / 8
          line(
            x + t * (x2 - x),
            y + t * (y2 - y),
            x + (t + 0.12) * (x2 - x) + sin(i * 3) * 15,
            y + (t + 0.12) * (y2 - y) + cos(i * 3) * 15,
            white,
            1.6 * u,
          )
        }
    } else line(x, y, x - b.vx * 0.023 || x + 2, y + 3, amber, 2.2 * u)
    ctx.globalAlpha = 1
  }
  const [mx, my] = input.lock
    ? P({ ...input.lock, z: (input.lock.z || 0) + (input.lock.building ? 2 : 1) })
    : aim
  const sight = input.lock ? cyan : white
  ring(mx, my, 14 * u, ink, 4 * u)
  ring(mx, my, 14 * u, sight, 2 * u)
  for (let i of [-1, 1]) {
    line(mx + i * 8 * u, my, mx + i * 21 * u, my, sight, 2 * u)
    line(mx, my + i * 8 * u, mx, my + i * 21 * u, sight, 2 * u)
  }
  if (touch)
    for (const t of input.sticks) {
      ring(t.x, t.y, 43, '#ffffff70', 2)
      ring(t.x + t.dx * 28, t.y + t.dy * 28, 17, '#ffeab4a8', 7)
    }
  ctx.save()
  ctx.scale(u, u)
  const inset = small ? 10 : 20,
    top = short ? 11 : 20,
    m = small ? 133 : short ? 147 : 176
  const mX = W - m - 78,
    base = H - top
  const titleWidth = min(small ? 345 : 376, mX - 2 * inset, small ? W : W / 2 - 140)
  panel(inset, top, titleWidth, g.detail ? 103 : 76)
  rect(inset, top, 4, 76, amber)
  text(
    g.drill
      ? 'TRAINING   /   ' + g.drill + ' OF 8'
      : (g.id === 15 ? '∞' : g.site ? siteCode(g.id) : digits(g.id + 1)) +
          '    /    ' +
          missions[g.id].name.toUpperCase(),
    inset + 17,
    top + 28,
    20,
    amber,
    'Heavy',
  )
  text(g.order, inset + 17, top + 58, titleWidth < 283 ? 20 : 24, white, 'Narrow', 'left', titleWidth - 26)
  if (g.detail)
    text(
      g.mode === 'escort' ? g.detail + ' · ' + (touch ? 'Tap' : pad ? 'Select' : 'G') : g.detail,
      inset + 17,
      top + 86,
      20,
      cyan,
      'Narrow',
      'left',
      titleWidth - 26,
    )
  if (!small) {
    panel(W / 2 - 113, top, 226, 43)
    text(clock(g.time), W / 2 - 90, top + 28, 21)
    text(g.cash + ' CR', W / 2 + 93, top + 28, 21, amber, 'Heavy', 'right')
  }
  panel(mX, top, m, m + 25)
  const map = (o) => [mX + 7 + (o.x * (m - 14)) / 112, top + 7 + (o.y * (m - 14)) / 112]
  for (let i = 0; i <= 7; i++) {
    rect(mX + 7 + (i * (m - 14)) / 7, top + 7, 1, m - 14, '#293a41')
    rect(mX + 7, top + 7 + (i * (m - 14)) / 7, m - 14, 1, '#293a41')
  }
  let jam = ((g.power && g.radar.hp && !g.radar.emp) || g.jam) && !g.scan
  for (let [a, b] of g.links)
    if (g.seen.has(a.key) && g.seen.has(b.key)) line(...map(a), ...map(b), '#bb8a43', 1)
  if (!jam) {
    for (const [rx, ry, rw, rl, angle] of g.roads) {
      const [xx, yy] = map({ x: rx, y: ry })
      const dx = ((angle ? rl : rw) * (m - 14)) / 112,
        dy = ((angle ? rw : rl) * (m - 14)) / 112
      rect(xx - dx / 2, yy - dy / 2, dx, dy, '#bacac624')
    }
  }
  for (const o of [...g.pads, ...g.units]) {
    if (o.hp <= 0 || o === p) continue
    let [x, y] = map(o)
    if (o.progress != null) ring(x, y, 4, cyan, 1.6)
    else if (g.seen.has(o.key) || (!jam && dist(p, o) < g.range && !hidden(g, o) && o.team)) {
      let r = o.building ? 3 : 1.6
      rect(x - r, y - r, r * 2, r * 2, o.team === -1 ? red : o.team === 1 ? cyan : muted)
    }
  }
  if (g.cache?.visible && !g.foundCipher) ring(...map(g.cache), 5, '#ee89ff', 3)
  if (g.nodes && g.mode !== 'recover')
    for (const n of g.nodes) if (!n.done) ring(...map(n), 3, n.cool ? muted : cyan, 2)
  let [x, y] = map(p)
  ring(x, y, (g.range * (m - 14)) / 112, '#92aeac96', 1)
  ring(x, y, 3, white, 3)
  text(jam ? 'RADAR JAM' : 'RADAR', mX + 10, top + m + 14, 16, jam ? red : cyan)
  text(g.power ? 'GRID ON' : 'LOW GRID', mX + m - 9, top + m + 14, 16, white, 'Narrow', 'right')
  if (g.mode === 'escort' && g.exit) {
    ring(...map(g.exit), 5, cyan)
  }
  if (g.target) {
    let [a, b] = P(g.target)
    if (g.drill && (g.drill === 1 || g.drill === 8))
      ring(a / u, b / u, (scale * (g.drill === 1 ? 3.3 : 4.5)) / u, amber, 4, 1, v.tilt)
    if (g.nodes && dist(p, g.target) < 4.9) b -= u * 62
    if (g.target === g.pads[0] && dist(p, g.target) < 5) b -= u * 65
    a /= u
    b /= u
    const dx = a - W / 2,
      dy = b - H / 2,
      ratio = max(1, abs(dx) / (W * 0.46), abs(dy) / (H * 0.32))
    a = W / 2 + dx / ratio
    b = H / 2 + dy / ratio
    if (a > mX - 25 && b < top + m + 54) b = top + m + 58
    if (a < inset + titleWidth && b < top + 128) b = top + 135
    for (const [x, y, l] of [
      [a, b, 11],
      [...map(g.target), 5],
    ]) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(PI / 4)
      rect(-l, -l, l * 2, l * 2, amber)
      rect(-l * 0.62, -l * 0.62, l * 1.24, l * 1.24, ink)
      ctx.restore()
    }
    if (ratio > 1) tag(Math.round(dist(p, g.target)) + ' m', a, b + 35, amber)
  }
  const width = min(291, (W - 3 * inset) * 0.5)
  panel(inset, base - 97, width, 97)
  const start = inset + 15,
    end = inset + width - 15
  text(hulls[g.hull].name.toUpperCase(), start, base - 65, 25, white, 'Heavy')
  text(Math.ceil(p.hp) + ' HP', end, base - 66, 20, cyan, 'Narrow', 'right')
  for (let j = 0; j < 23; j++)
    rect(
      start + (j * (width - 30)) / 23,
      base - 53,
      (width - 30) / 23 - 1.7,
      11,
      j < (p.hp / p.max) * 23 ? (p.hp < p.max * 0.25 ? red : cyan) : '#41535f',
    )
  text(['ROOKIE', '★ VETERAN', '★★ ELITE', '★★★ HEROIC'][g.tier], start, base - 15, 16, amber)
  rect(end - 125, base - 26, 125, 7, '#3c5057')
  rect(end - 125, base - 26, (125 * g.vet) / 100, 7, amber)
  const right = W - width - inset
  panel(right, base - 97, width, 97)
  if (!pad && !touch) {
    const auto = input.autoFire
    const y = base - (small ? 216 : 130)
    panel(right, y, width, 30)
    text('R', right + 14, y + 21, 17, amber, 'Heavy')
    text(auto ? 'AUTO FIRE ON' : 'AUTO FIRE OFF', right + 34, y + 21, 17, auto ? cyan : muted)
    text('L', right + width - 115, y + 21, 17, amber, 'Heavy')
    text('NEXT TARGET', right + width - 97, y + 21, 17, white)
  }
  for (let j of [0, 1]) {
    let slots = p.weapons.filter((w, n) => w >= 0 && (g.hull === 4 ? n === 2 : n % 2 === 0) === (j === 0))
    let y = base - 69 + j * 29
    text(
      pad ? (j ? 'L2' : 'R2') : touch ? (j ? 'ALT' : 'AIM') : j ? 'K / RMB' : 'J / LMB',
      right + 14,
      y,
      18,
      amber,
    )
    text(
      slots.map((w) => weapons[w].name).join(' + ') || 'Empty',
      right + (touch || pad ? 62 : 78),
      y,
      slots.length > 1 ? 17 : 21,
      white,
      'Narrow',
    )
  }
  rect(right + 14, base - 24, width - 28, 7, '#3c5057')
  rect(right + 14, base - 24, (width - 28) * min(1, g.heat / 100), 7, g.heat > 75 ? red : amber)
  const center = W / 2
  if (!touch) {
    let y = base - (small ? 110 : 0)
    for (let j = 0; j < 3; j++) {
      let x = center - 191 + j * 129,
        cd = g.ability[j]
      panel(x, y - 70, 123, 70, cd ? '#15252bd9' : ink)
      text((pad ? ['L1', 'R1', caps[0]] : ['Q', 'E', 'SPACE'])[j], x + 11, y - 45, 18, amber, 'Heavy')
      text(cd > 0 ? Math.ceil(cd) + 's' : '', x + 108, y - 45, 17, muted, 'Narrow', 'right')
      text(j === 2 ? 'Boost' : skills[g.kit.active[j]][0], x + 11, y - 17, 17, cd ? muted : white)
    }
    rect(center - 188, y - 80, 376, 4, '#40525b')
    rect(center - 188, y - 80, (376 * g.cap) / (g.hull === 2 ? 135 : 100), 4, cyan)
  } else rect(start, base - 38, (end - start) * min(1, g.cap / 100), 4, white)
  let status = g.swap
    ? 'Dropship   ' + Math.ceil(g.swap.time)
    : p.emp
      ? 'EMP   /   offline'
      : g.overheat
        ? 'Venting heat'
        : g.repair
          ? 'Repairing'
          : g.near
            ? (touch ? 'Hold HACK' : (pad ? caps[2] : 'F') + '   /   Hold to hack') +
              '  ·  ' +
              names[g.near.kind]
            : g.pad
              ? g.pad.progress < 1
                ? 'Clear and hold the LZ'
                : g.drop
                  ? 'Dropship  ' + Math.ceil(g.drop) + 's'
                  : (touch ? 'SWAP' : pad ? caps[3] : '1   2   3') + '   /   Swap vehicle'
              : g.cloak
                ? 'Cloaked'
                : ''
  if (status && !g.drill) tag(status, px / u, py / u + 91, cyan)
  if (g.core) tag('CORE', px / u, py / u - 82, amber)
  if (g.pad && g.pad.progress >= 1 && !g.swap && !short && (!g.drill || g.drill === 6)) {
    const y = py / u + 116
    const width = small ? 118 : 150
    g.bay.forEach((id, j) => {
      const x = center + width * (j - 1)
      rect(x - width / 2 + 1, y, width - 2, 40, ink)
      text(
        (touch || pad ? '' : j + 1 + '  ') + hulls[id].name,
        x,
        y + 21,
        17,
        j === g.slot ? amber : white,
        'Narrow',
        'center',
      )
      rect(x - width / 2 + 7, y + 28, ((width - 14) * g.health[j]) / hulls[id].hp, 4, cyan)
    })
  }
  if (g.save.protocol >= 0 && !short && !small && !touch) {
    const title = g.phoenix ? 'PHOENIX  /  USED' : projects[g.save.protocol].name.toUpperCase()
    panel(start, base - 129, Math.min(width, 150), 28)
    text(title, start + 12, base - 109, 16, g.phoenix ? muted : cyan, 'Narrow')
  }
  if (g.hacking) ring(px / u, py / u, 63, cyan, 4, g.hacking)
  if (g.p.hp < g.p.max * 0.3) {
    const alert = 0.45 + 0.35 * sin(g.time * 6)
    ctx.globalAlpha = alert
    rect(0, H - 6, W, 6, red)
    ctx.globalAlpha = 1
  }
  if (g.mode === 'siege' && !g.breached) {
    const [x, y] = P(g.main)
    ring(x / u, y / u, (5.2 * scale) / u, '#5feaffbd', 3, 1, v.tilt)
    if (x > 100 && x < w - 100 && y > 90 && y < h - 110) tag('COMMAND SHIELD', x / u, y / u - 58, cyan)
  }
  for (const drum of g.pipes)
    if (drum.hp > 0 && drum.burn > 0) {
      const [x, y] = P(drum)
      ring(x / u, y / u, (4.8 * scale) / u, red, 3, 1, v.tilt)
    }
  const instruction = g.drill ? '' : lesson(g, input)
  let msg = g.messages.find((o) => o.until > g.time)
  const com = g.radio?.until > g.time ? calls[g.radio.n] : ''
  const caption = (str, y, width, col) => {
    const n = Math.min(width, W - 24)
    panel(center - n / 2, y - 26, n, 36)
    text(str, center, y, 20, col, 'Narrow', 'center', n - 20)
  }
  if (com && !short)
    caption(
      'KESTREL   /   ' + com,
      small ? top + m + 61 : top + 87,
      Math.min(460, small ? W - 18 : W - 2 * m - 146),
      cyan,
    )
  if (msg) caption(msg.msg, short ? H * 0.34 : small ? top + m + 102 : top + 132, 320, amber)
  if (instruction && !short && !g.hacking) caption(instruction, H - (touch ? 176 : 127), 510, white)
  ctx.restore()
}

export function briefing(ctx, v, g, input, t) {
  const { w, h } = v
  const k = Math.min(1.6, Math.max(0.66, Math.min(w / 840, h / 520)))
  const margin = 32 * k,
    band = 128 * k
  ctx.clearRect(0, 0, w, h)
  const gradient = ctx.createLinearGradient(0, h - band * 1.7, 0, h)
  gradient.addColorStop(0, '#06111600')
  gradient.addColorStop(0.64, '#061116ed')
  gradient.addColorStop(1, '#061116')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, w, 38 * k)
  const write = (str, x, y, size, color, font = 'Narrow') => {
    ctx.font = size * k + 'px ' + font
    ctx.fillStyle = color
    ctx.fillText(str, x, y, w - margin * 2)
  }
  write(
    'KESTREL    /    ' + regions[g.id].toUpperCase() + '     •     MOVE TO SKIP',
    margin,
    26 * k,
    17,
    cyan,
  )
  write(missions[g.id].name.toUpperCase(), margin, h - band + 30 * k, 41, amber, 'Heavy')
  let row = '',
    y = h - band + 60 * k
  ctx.font = 20 * k + 'px Narrow'
  for (const word of dispatches[g.id][0].split(' ')) {
    if (ctx.measureText(row + word).width > Math.min(740 * k, w - margin * 2)) {
      write(row, margin, y, 20, white)
      y += 23 * k
      row = ''
    }
    row += word + ' '
  }
  write(row, margin, y, 20, white)
  ctx.fillStyle = amber
  ctx.fillRect(0, h - 5 * k, t * w, 5 * k)
}
