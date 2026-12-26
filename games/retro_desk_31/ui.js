import { icon } from './icons.js';
import { cue, update } from './audio.js';
export const $ = (s, el = document) => el.querySelector(s),
  desk = $('#desktop');
export const env = { launch: null, clip: '', overlay: false, ready: false, settings: {}, tasks: new Map() };
export function el(tag, cl = '', text) {
  const item = document.createElement(tag);
  if (cl) item.className = cl;
  if (text !== undefined) item.textContent = text;
  return item;
}
export function btn(label, fn, cls = 'push') {
  const node = el('button', cls, label);
  node.type = 'button';
  node.onclick = fn;
  return node;
}
export function shortcut(id, title, run) {
  const node = btn('', null, 'shortcut');
  node.dataset.app = id;
  node.title = title + ' — Double-click to open, or tap once';
  node.append(icon(id), el('span', '', title));
  node.onclick = (e) => {
    document.querySelectorAll('.selectedIcon').forEach((n) => n.classList.remove('selectedIcon'));
    node.classList.add('selectedIcon');
    if (e.detail === 0 || e.pointerType === 'touch' || env.settings.single || e.detail === 2) run();
  };
  node.oncontextmenu = (e) => {
    e.preventDefault();
    popup(node, [
      ['Open', run],
      [
        'Properties',
        () => message(title, 'Program item\n' + title + '\n\nDouble-click or press Enter to open.'),
      ],
    ]);
  };
  return node;
}
export function dialog(title, content, actions = ['OK'], focus) {
  closeMenu();
  return new Promise((resolve) => {
    const d = el('dialog', 'frame'),
      cap = el('div', 'caption', title),
      body = el('div', 'message'),
      footer = el('div', 'dialogActions');
    d.setAttribute('aria-label', title);
    body.append(content);
    for (const choice of actions) footer.append(btn(choice, () => d.close(choice)));
    d.append(cap, body, footer);
    document.body.append(d);
    d.onclose = () => {
      d.remove();
      update();
      resolve(d.returnValue || 'Cancel');
    };
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.matches('input')) {
        e.preventDefault();
        d.close(actions[0]);
      }
    });
    d.showModal();
    update();
    (focus || footer.firstChild).focus();
    focus?.select?.();
  });
}
export const message = (title, text) => dialog(title, el('div', 'prose', text));
export const confirmBox = async (title, text) =>
  (await dialog(title, el('div', 'prose', text), ['OK', 'Cancel'])) === 'OK';
export async function ask(label, value = '', title = 'Program Manager') {
  const row = el('label', 'field', label),
    input = el('input');
  row.append(input);
  input.value = value;
  input.autocomplete = 'off';
  return (await dialog(title, row, ['OK', 'Cancel'], input)) === 'OK' ? input.value : null;
}
let menu, trigger;
export function closeMenu() {
  if (menu) {
    menu.remove();
    menu = undefined;
    trigger?.classList.remove('pressed');
    trigger = undefined;
    update();
  }
}
export function popup(button, list) {
  const previous = trigger;
  closeMenu();
  if (previous === button) return;
  trigger = button;
  button.classList.add('pressed');
  menu = el('div', 'popup');
  menu.role = 'menu';
  for (const pair of typeof list === 'function' ? list() : list) {
    if (!pair) {
      menu.append(el('hr'));
      continue;
    }
    const [title, fn, key] = pair,
      item = btn(
        title,
        () => {
          closeMenu();
          button.focus();
          fn();
        },
        'command',
      );
    if (key) item.append(el('span', 'key', key));
    item.disabled = !fn;
    item.role = 'menuitem';
    menu.append(item);
  }
  document.body.append(menu);
  update();
  const rect = button.getBoundingClientRect();
  menu.style.left = Math.max(0, Math.min(rect.left, innerWidth - menu.offsetWidth - 3)) + 'px';
  menu.style.top = Math.max(0, Math.min(rect.bottom, innerHeight - menu.offsetHeight - 3)) + 'px';
  menu.onkeydown = (e) => {
    const items = [...menu.querySelectorAll('button:enabled')],
      i = items.indexOf(document.activeElement);
    if (e.key === 'Escape') {
      closeMenu();
      button.focus();
    }
    if (['ArrowDown', 'ArrowUp', 'Tab'].includes(e.key)) {
      e.preventDefault();
      items[(i + (e.key === 'ArrowUp' || e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
    }
    e.stopPropagation();
  };
  menu.querySelector('button:enabled')?.focus({ preventScroll: true });
}
document.addEventListener(
  'pointerdown',
  (e) => {
    if (menu && !menu.contains(e.target) && !trigger.contains(e.target)) closeMenu();
  },
  true,
);
export function toolbar(parent, items, cls = 'bar') {
  const row = el('div', cls);
  for (const [name, fn] of items) row.append(btn(name, fn));
  parent.append(row);
  return row;
}
export function select(options, handler) {
  const s = el('select');
  for (const opt of options) s.add(new Option(opt, opt));
  s.onchange = () => handler(s.value);
  return s;
}
export const blocked = () =>
  env.overlay || document.hidden || !document.hasFocus() || !!document.querySelector('dialog[open],.popup');
let z = 10;
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
export const top = () =>
  [...env.tasks.values()].filter((a) => !a.root.hidden).sort((a, b) => b.order - a.order)[0];
export function activate(a) {
  const peers = a.group
    ? [...a.parent.querySelectorAll('.group')]
    : [...env.tasks.values()].map((it) => it.root);
  for (const peer of peers) peer.classList.toggle('active', peer === a.root);
  a.order = ++z;
  a.root.style.zIndex = a.order;
  if (a.group) env.group = a;
}
function position(a, x, y, W, H) {
  const pw = a.parent.clientWidth,
    ph = a.parent.clientHeight;
  const width = clamp(W, Math.min(245, pw), pw),
    height = clamp(H, 125, ph);
  Object.assign(a.root.style, {
    left: clamp(x, 0, pw - width) + 'px',
    top: clamp(y, 0, ph - height) + 'px',
    width: width + 'px',
    height: height + 'px',
  });
}
export function makeWindow(id, title, W, H, parent = desk) {
  const root = el('section', 'window frame'),
    cap = el('header', 'caption'),
    text = el('span', 'captionText', title),
    body = el('div', 'content'),
    bar = el('nav', 'menus');
  const group = parent !== desk;
  const a = {
    id,
    root,
    cap,
    body,
    parent,
    group,
    bar,
    title,
    order: 0,
    rename(t) {
      a.title = t;
      text.textContent = t;
      root.setAttribute('aria-label', t);
    },
    menus(data) {
      bar.replaceChildren();
      for (const [name, list] of Object.entries(data)) {
        const item = btn('', () => popup(item, list), 'menuButton');
        item.append(el('u', '', name[0]), name.slice(1));
        item.setAttribute('aria-label', name);
        bar.append(item);
      }
    },
    focus() {
      if (root.hidden) {
        root.hidden = false;
        a.mini?.remove();
      }
      activate(a);
      a.onfocus?.();
    },
    close: async (force = false) => {
      if (!force && a.beforeClose && (await a.beforeClose()) === false) return false;
      if (group) {
        a.min();
        return true;
      }
      a.dispose?.();
      root.remove();
      a.mini?.remove();
      env.tasks.delete(id);
      const next = top();
      if (next) activate(next);
      env.onClose?.(a);
      cue('close');
      a.origin?.focus({ preventScroll: true });
      return true;
    },
    max() {
      root.classList.toggle('maximum');
      max.classList.toggle('both', root.classList.contains('maximum'));
      max.title = max.classList.contains('both') ? 'Restore' : 'Maximize';
      max.setAttribute('aria-label', max.title);
      a.focus();
    },
    min() {
      if (root.hidden) return;
      root.hidden = true;
      a.mini = shortcut(id, a.title, () => a.focus());
      a.mini.onclick = () => a.focus();
      (group ? $('.smallGroups', parent) : $('#minimized')).append(a.mini);
      if (!group) {
        const next = top();
        if (next) activate(next);
        env.checkpoint?.();
      } else {
        const next = [...env.groups.values()].find((it) => !it.root.hidden);
        if (next) activate(next);
      }
    },
    fit() {
      if (!root.hidden && !root.classList.contains('maximum') && !group && !a.auto)
        position(a, root.offsetLeft, root.offsetTop, root.offsetWidth, root.offsetHeight);
    },
  };
  a.origin = document.activeElement;
  const sys = btn(
    '',
    () =>
      popup(sys, () => [
        ['Restore', root.classList.contains('maximum') ? a.max : null],
        ['Minimize', a.min],
        ['Maximize', !root.classList.contains('maximum') ? a.max : null],
        null,
        ['Close', () => a.close(), group ? 'Ctrl+F4' : 'Alt+F4'],
        !group && ['Switch To…', env.switcher, 'Ctrl+Esc'],
      ]),
    'system',
  );
  sys.ondblclick = () => {
    closeMenu();
    a.close();
  };
  const min = btn('', a.min, 'down'),
    max = btn('', a.max, 'up');
  for (const [item, label] of [
    [sys, 'Control menu'],
    [min, 'Minimize'],
    [max, 'Maximize'],
  ]) {
    item.title = label;
    item.setAttribute('aria-label', label);
  }
  cap.append(sys, text, min, max);
  text.ondblclick = a.max;
  if (!group && id !== 'manager') {
    const close = btn('×', () => a.close(), 'touchClose');
    close.setAttribute('aria-label', 'Close ' + title);
    cap.append(close);
  }
  const grip = el('div', 'grip');
  root.append(cap, bar, body, grip);
  parent.append(root);
  root.dataset.id = id;
  root.classList.toggle('group', group);
  a.rename(title);
  if (!group) {
    env.tasks.set(id, a);
    let delta = ((env.tasks.size - 2) % 6) * 18;
    position(a, (parent.clientWidth - W) / 2 + delta, (parent.clientHeight - H) / 2 + delta, W, H);
  }
  const raise = () => {
    if (!root.classList.contains('active')) activate(a);
  };
  root.addEventListener('pointerdown', raise, true);
  root.addEventListener('focusin', raise);
  for (const handle of [text, grip])
    handle.onpointerdown = (e) => {
      if (e.button || root.classList.contains('maximum')) return;
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = root;
      handle.setPointerCapture(e.pointerId);
      handle.onpointermove = (ev) => {
        const dx = ev.clientX - e.clientX,
          dy = ev.clientY - e.clientY;
        if (Math.abs(dx) + Math.abs(dy) < 3) return;
        root.classList.add('placed');
        a.auto = false;
        if (handle === grip) position(a, x, y, w + dx, h + dy);
        else position(a, x + dx, y + dy, w, h);
      };
      handle.onlostpointercapture = () => (handle.onpointermove = null);
    };
  activate(a);
  return a;
}
window.addEventListener('resize', () => {
  closeMenu();
  for (const a of env.tasks.values()) a.fit();
});
