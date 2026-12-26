import { T, clamp, vector } from './geometry.js';
import { cell, col, row } from './contract.js';
import { icon } from './icons.js';
const radians = Math.PI / 180;
const ground = new T.Plane(vector(0, 1, 0), 0);
export function view(canvas) {
  const camera = new T.PerspectiveCamera(32, 1, 0.06, 142);
  const ray = new T.Raycaster(),
    center = vector(7, 0, 5),
    distance = vector();
  let yaw = 8,
    pitch = 47,
    zoom = 1,
    width = 1,
    height = 1,
    fit = 20,
    reset = true,
    focus = 0;
  ray.layers.enable(1);
  const pressed = new Map();
  let moved = false;
  const frame = document.getElementById('camera');
  const controls = [
    ['out', 'minus', 'Zoom out'],
    ['in', 'plus', 'Zoom in'],
    ['left', 'left', 'Rotate left'],
    ['right', 'right', 'Rotate right'],
    ['focus', 'castle', 'View the keep'],
    ['home', 'target', 'Reset camera'],
  ];
  frame.innerHTML = controls
    .map(
      ([key, symbol, label]) =>
        '<button type="button" data-view="' +
        key +
        '" aria-label="' +
        label +
        '" title="' +
        label +
        '">' +
        icon(symbol) +
        '</button>',
    )
    .join('');
  function position() {
    const a = yaw * radians,
      t = pitch * radians;
    distance.set(Math.sin(a) * Math.cos(t), Math.sin(t), Math.cos(a) * Math.cos(t));
    camera.position.copy(center).addScaledVector(distance, fit / zoom);
    camera.lookAt(center);
    camera.updateMatrixWorld();
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const v = camera.aspect;
    // Analytically fit all four corners in perspective at the home orientation.
    const a = 8 * radians,
      b = 47 * radians;
    const border = Math.tan((camera.fov * radians) / 2);
    fit = 0;
    for (const x of [-7.69, 7.69])
      for (const z of [-5.69, 5.69]) {
        const horizontal = x * Math.cos(a) - z * Math.sin(a),
          depth = x * Math.sin(a) + z * Math.cos(a);
        fit = Math.max(
          fit,
          depth * Math.cos(b) +
            Math.max(Math.abs(horizontal) / (border * v), Math.abs(depth * Math.sin(b)) / border),
        );
      }
    if (reset) {
      center.set(7, 0, 5.45);
      zoom = 1.075;
    }
    position();
  }
  function project(x, z, y = 0) {
    const p = vector(x, y, z).project(camera);
    return { x: ((p.x + 1) * width) / 2, y: ((1 - p.y) * height) / 2, visible: p.z >= -1 && p.z <= 1 };
  }
  function floor(x, y) {
    ray.setFromCamera({ x: (x / width) * 2 - 1, y: 1 - (y / height) * 2 }, camera);
    return ray.ray.intersectPlane(ground, vector());
  }
  function local(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  function locate(e, modelRoot) {
    const p = local(e),
      hit = floor(p.x, p.y);
    if (!hit) return -1;
    const x = Math.round(hit.x),
      z = Math.round(hit.z);
    const tile = x < 0 || x >= 15 || z < 0 || z >= 11 ? -1 : cell(x, z);
    if (modelRoot) {
      if (modelRoot.children.some((child) => child.userData.tile === tile)) return tile;
      const first = ray
        .intersectObjects(modelRoot.children, true)
        .find((item) => item.object.isMesh && !item.object.material.transparent);
      if (first) {
        let o = first.object;
        while (o.parent !== modelRoot) o = o.parent;
        return o.userData.tile;
      }
    }
    return tile;
  }
  function changeScale(amount, x = width / 2, y = height / 2) {
    const a = floor(x, y);
    zoom = clamp(zoom * amount, 0.825, fit / 3.23);
    position();
    const b = floor(x, y);
    if (a && b) center.add(a.sub(b));
    constrain();
  }
  function constrain() {
    reset = false;
    center.x = clamp(center.x, -0.2, 14.2);
    center.z = clamp(center.z, -0.2, 10.2);
    pitch = clamp(pitch, 10, 79);
    position();
  }
  function home() {
    reset = true;
    pitch = 47;
    yaw = 8;
    center.set(7, 0, 5.45);
    zoom = 1.075;
    resize();
  }
  function command(id) {
    if (id === 'in' || id === 'out') return changeScale(id === 'in' ? 1.38 : 1 / 1.38);
    if (id === 'home') return home();
    if (id === 'focus') {
      center.set(col(focus), 0.928, row(focus));
      yaw = -24;
      pitch = 17;
      zoom = fit / (6.88 / Math.min(1, camera.aspect * 1.7));
    } else if (id === 'right' || id === 'left') yaw += id === 'left' ? -24 : 24;
    else return;
    constrain();
  }
  frame.addEventListener('click', (e) => command(e.target.closest('button')?.dataset.view));
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const a = local(e);
      changeScale(Math.exp(-clamp(e.deltaY, -230, 230) * 0.00174), a.x, a.y);
    },
    { passive: false },
  );
  canvas.addEventListener('pointerdown', (e) => {
    if (!pressed.size) moved = false;
    canvas.setPointerCapture(e.pointerId);
    const p = local(e);
    pressed.set(e.pointerId, { ...p, origin: p, rotate: e.button !== 0 || e.shiftKey });
    if (pressed.size > 1) moved = true;
  });
  canvas.addEventListener('pointermove', (e) => {
    const old = pressed.get(e.pointerId);
    if (!old) return;
    const p = local(e);
    if (!moved && Math.hypot(p.x - old.origin.x, p.y - old.origin.y) < 5) return;
    moved = true;
    const dx = p.x - old.x,
      dy = p.y - old.y;
    if (pressed.size === 2) {
      const other = [...pressed.values()].find((v) => v !== old);
      const span = (q) => Math.max(16, Math.hypot(q.x - other.x, q.y - other.y));
      changeScale(span(p) / span(old), (p.x + other.x) / 2, (p.y + other.y) / 2);
      const angle = (q) => Math.atan2(q.y - other.y, q.x - other.x);
      yaw -= (angle(p) - angle(old)) / radians;
      pitch += dy * 0.11;
    } else if (old.rotate) {
      yaw -= dx * 0.36;
      pitch += dy * 0.27;
    } else {
      const a = floor(old.x, old.y),
        b = floor(p.x, p.y);
      if (a && b) center.add(a.sub(b));
    }
    Object.assign(old, p);
    constrain();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(type, (e) => pressed.delete(e.pointerId));
  canvas.addEventListener(
    'click',
    (e) => {
      if (moved) {
        moved = false;
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  return {
    camera,
    resize,
    home,
    locate,
    project,
    command,
    get dragging() {
      return moved && pressed.size;
    },
    setFocus: (i) => (focus = i),
  };
}
