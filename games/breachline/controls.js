import { hypot, clamp } from './math.js'
import { letters } from './menu.js'
import { nearest, hidden } from './combat.js'
export function gamepadState(p) {
  const axis = (i) => (Math.abs(p?.axes[i] || 0) > 0.19 ? p.axes[i] : 0)
  const down = (n) => p?.buttons[n]?.pressed || p?.buttons[n]?.value > 0.33
  const x = +down(15) - down(14) || axis(0),
    y = +down(13) - down(12) || axis(1)
  const keys = ['Space', 'Escape', 'KeyF', 'KeyB', 'KeyQ', 'KeyE', 'KeyX', 'KeyZ', 'KeyG', 'KeyP']
  const held = keys.filter((k, j) => down(j))
  if (Math.abs(y) > 0.55) held.push(y > 0 ? 'ArrowDown' : 'ArrowUp')
  else if (Math.abs(x) > 0.55) held.push(x > 0 ? 'ArrowRight' : 'ArrowLeft')
  return { x, y, ax: axis(2), ay: axis(3), held }
}
export function controls(app, ui, canvas, command, audio) {
  let keys = new Set(),
    pressed = new Set(),
    mouse = new Set(),
    sticks = new Map(),
    buttons = new Map(),
    pad = gamepadState(),
    point = null
  let source = matchMedia('(pointer:coarse)').matches ? 'touch' : 'keyboard'
  const accepted = /^(Arrow(Up|Down|Right|Left)|Key[ASWDQEFGXZPB]|Space|Enter|Escape|Digit[123])$/
  const local = (e) => {
    let r = canvas.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  function device(input) {
    if (source === input) return
    source = input
    app.pad = source === 'pad'
    app.prompt = true
  }
  function clear() {
    keys.clear()
    pressed.clear()
    mouse.clear()
    sticks.clear()
    buttons.clear()
  }
  function down(k) {
    if (k === 'Escape' || k === 'KeyP') {
      if (app.page !== 'home' && app.page !== 'choice') command('back')
      return
    }
    if (app.page === 'play') {
      pressed.add(k)
      return
    }
    const list = [...ui.querySelectorAll('button')],
      cur = list.findIndex((o) => o === document.activeElement)
    if (['Space', 'Enter'].includes(k)) {
      const active = list[cur] || ui.querySelector('.prime') || list[0]
      active?.click()
      return
    }
    if (!k.startsWith('Arrow') && !['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(k)) return
    let dir = ['ArrowUp', 'ArrowLeft', 'KeyA', 'KeyW'].includes(k) ? -1 : 1
    let index =
      cur === -1 ? list.indexOf(ui.querySelector('.prime')) : (cur + dir + list.length) % list.length
    if (index < 0) index = 0
    list.forEach((o) => o.classList.remove('focus'))
    let node = list[index]
    node?.classList.add('focus')
    node?.focus({ preventScroll: true })
    node?.scrollIntoView({ block: 'nearest' })
  }
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || !accepted.test(e.code)) return
    e.preventDefault()
    if (e.repeat) return
    audio.unlock()
    device('keyboard')
    keys.add(e.code)
    down(e.code)
  })
  addEventListener('keyup', (e) => keys.delete(e.code))
  addEventListener('contextmenu', (e) => e.preventDefault())
  addEventListener('pointerdown', (e) => {
    audio.unlock()
    const touch = e.pointerType !== 'mouse'
    device(touch ? 'touch' : 'mouse')
    if (app.page !== 'play') return
    const action = e.target.closest('[data-key]')?.dataset.key
    if (action) {
      buttons.set(e.pointerId, action)
      pressed.add(action)
      return
    }
    if (e.target !== canvas) return
    const pos = local(e)
    if (touch) {
      sticks.set(e.pointerId, { ...pos, dx: 0, dy: 0, aim: pos.x > canvas.clientWidth / 2 })
    } else {
      mouse.add(e.button)
      point = pos
      pressed.add(e.button === 0 ? 'lmb' : 'rmb')
    }
  })
  addEventListener('pointermove', (e) => {
    if (app.page !== 'play') return
    if (e.pointerType === 'mouse') {
      device('mouse')
      point = local(e)
    }
    let t = sticks.get(e.pointerId)
    if (t) {
      let pos = local(e),
        x = pos.x - t.x,
        y = pos.y - t.y,
        r = Math.max(30, hypot(x, y))
      t.dx = x / r
      t.dy = y / r
    }
  })
  const up = (e) => {
    mouse.delete(e.button)
    sticks.delete(e.pointerId)
    buttons.delete(e.pointerId)
  }
  addEventListener('pointerup', up)
  addEventListener('pointercancel', up)
  function poll() {
    let devices
    try {
      devices = navigator.getGamepads?.()
    } catch {
      return
    }
    let p = gamepadState(Array.from(devices || []).find(Boolean))
    if (p.held.length || p.x || p.y || p.ax || p.ay) device('pad')
    let prev = pad
    pad = p
    for (let key of pad.held)
      if (!prev.held.includes(key)) {
        audio.unlock()
        down(key)
      }
  }
  function input(g, v) {
    let down = (k) =>
      keys.has(k) || pad.held.includes(k) || [...buttons.values()].includes(k) || pressed.has(k)
    const joystick = [...sticks.values()],
      left = joystick.find((t) => !t.aim),
      right = joystick.find((t) => t.aim)
    let x =
      left?.dx ?? (pad.x || +(down('KeyD') || down('ArrowRight')) - +(down('KeyA') || down('ArrowLeft')))
    let y = left?.dy ?? (pad.y || +(down('KeyS') || down('ArrowDown')) - +(down('KeyW') || down('ArrowUp')))
    let ax = right?.dx ?? pad.ax,
      ay = right?.dy ?? pad.ay
    const p = g.p,
      [px, py] = v.project({ ...p, z: 1.35 })
    let aim
    if (hypot(ax, ay) > 0.15) aim = v.world(px + ax * v.scale * 16, py + ay * v.scale * 16, 1.35)
    else if (point && !down('KeyZ') && !down('KeyX') && !app.pad && source !== 'touch')
      aim = v.world(point.x, point.y, 1.35)
    else
      aim = nearest(g, p, 25, (u) => u.team === -1 && !hidden(g, u)) || {
        x: p.x + Math.cos(p.t) * 11,
        y: p.y + Math.sin(p.t) * 11,
        z: 1.35,
      }
    const i = {
      x: clamp(x, -1, 1),
      y: clamp(y, -1, 1),
      aim,
      fire: !!right || down('KeyZ') || mouse.has(0) || pressed.has('lmb'),
      alt: mouse.has(2) || pressed.has('rmb') || down('KeyX'),
      actions: ['KeyQ', 'KeyE', 'Space'].map((k) => pressed.has(k)),
      hack: down('KeyF'),
      signal: pressed.has('KeyG'),
      touch: source === 'touch',
      pad: app.pad,
      caps: letters(app.s),
      sticks: joystick,
    }
    for (let j = 0; j < 3; j++) if (pressed.has('Digit' + (j + 1))) i.switch = j
    if (pressed.has('KeyB')) i.switch = (g.slot + 1) % 3
    return i
  }
  return {
    clear,
    poll,
    input,
    consume() {
      pressed.clear()
    },
    get touch() {
      return source === 'touch'
    },
  }
}
