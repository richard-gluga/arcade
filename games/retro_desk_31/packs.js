import { env, el, btn, top, blocked } from './ui.js';
import { volumes } from './collection.js';
import { icon } from './icons.js';
import { score, checkpoint } from './platform.js';
import { cue } from './audio.js';
import { brushes, arrows, gold, ink } from './board.js';
import { cards } from './pack-cards.js';
import { puzzles } from './pack-puzzles.js';
import { strategy } from './pack-strategy.js';
import { mazes } from './pack-mazes.js';
import { physics } from './pack-physics.js';
import { action } from './pack-action.js';
const games = { ...physics, ...mazes, ...cards, ...puzzles, ...strategy, ...action };
function library(a) {
  a.finished = true;
  const tabs = el('div', 'packTabs'),
    shelf = el('div', 'packShelf');
  const searchBar = el('div', 'packSearch', 'Find');
  const search = el('input');
  search.type = 'search';
  search.placeholder = 'Game, original title or keyword';
  search.setAttribute('aria-label', 'Find a game in all packs');
  search.autocomplete = 'off';
  const clear = btn('Clear', () => {
    search.value = '';
    open(volume);
    search.focus();
  });
  searchBar.append(search, clear);
  let volume = 0;
  a.body.append(
    searchBar,
    tabs,
    shelf,
    el('div', 'packNote', 'Select a game to play. Press F1 or choose Help for the rules.'),
  );
  a.instructions =
    'Open a volume, then click a game. Press F1 inside any game for its rules. F2 starts over. Your wins count towards Game records in the Arcade menu.';
  function open(index) {
    volume = index;
    search.value = '';
    display();
  }
  const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '');
  function display() {
    const query = normalize(search.value);
    shelf.replaceChildren();
    Array.from(tabs.children).forEach((b, i) => b.setAttribute('aria-pressed', !query && i === volume));
    for (const [number, items] of volumes.entries()) {
      if (!query && number !== volume) continue;
      for (const [id, name, ref, , hint] of items) {
        const terms = normalize(
          [name, ref, hint, id === 'divide' ? 'land grab bouncing balls capture divide walls' : ''].join(' '),
        );
        if (!terms.includes(query)) continue;
        const item = btn('', () => env.launch(id), 'packItem');
        item.dataset.play = id;
        const lines = el('span');
        lines.append(
          el('strong', '', name),
          el('small', '', hint),
          el(
            'em',
            '',
            (query ? 'Pack ' + (number + 1) + ' · ' : '') +
              (ref === name ? 'Included with desktop' : 'Inspired by ' + ref),
          ),
        );
        item.append(icon(id), lines);
        shelf.append(item);
      }
    }
    if (!shelf.childElementCount)
      shelf.append(el('p', 'packMissing', 'No games found. Try another name or keyword.'));
    shelf.scrollTop = 0;
  }
  search.oninput = display;
  search.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      shelf.querySelector('button')?.click();
    }
    if (e.key === 'Escape') open(volume);
  };
  const choices = volumes.map((_, i) => ['Pack ' + (i + 1), () => open(i)]);
  for (const [name, fn] of choices) tabs.append(btn(name, fn, ''));
  a.menubar({ File: [['Close', () => a.close()]], Volume: choices });
  a.open = (id) =>
    open(
      Math.max(
        0,
        volumes.findIndex((v) => v.some(([key]) => key === id)),
      ),
    );
  a.open();
}
function play(a) {
  a.body.classList.add('packFrame');
  const box = el('div', 'packGame'),
    stage = el('div', 'packStage'),
    canvas = el('canvas', 'packCanvas'),
    panel = el('div', 'packPanel'),
    counter = el('div', 'packMeters'),
    hud = el('div', 'packReadout'),
    keys = el('div', 'packKeys'),
    tools = el('div', 'packTools');
  canvas.setAttribute('aria-label', a.title + ' board');
  canvas.tabIndex = 0;
  stage.append(canvas);
  const tip = el('div', 'packTip');
  panel.append(counter, hud, keys, tools, tip);
  function meters(values) {
    values.forEach((value, i) => {
      if (!counter.children[i]) counter.append(el('span'));
      if (counter.children[i].textContent !== value) counter.children[i].textContent = value;
    });
  }
  box.append(stage, panel);
  a.body.append(box);
  let paused = false,
    result = '',
    frame,
    last,
    game,
    notice = '';
  const paint = brushes(canvas);
  const pause = btn('Pause', toggle);
  const catalog = () => env.launch('packs').open(a.id);
  const newButton = btn('New', () => start());
  const next = btn('Next round', () => start(game.next));
  tools.append(newButton, pause, btn('Rules', a.help), btn('Packs', catalog));
  let mode;
  function menus() {
    a.menubar({
      Game: () => [
        ['New game', () => start(), 'F2'],
        [paused ? 'Resume' : 'Pause', toggle, 'Esc'],
        ['Game Packs', catalog],
        ['Sound…', env.volume],
        null,
        ['Exit', () => a.close()],
      ],
      ...(game.modes
        ? {
            Mode: () =>
              game.modes.map((name) => [(name === mode ? '✓ ' : '') + name, () => start({ mode: name })]),
          }
        : {}),
    });
  }
  function toggle() {
    if (result) return;
    paused = !paused;
    a.finished = paused;
    if (paused) checkpoint();
    pause.textContent = paused ? 'Resume' : 'Pause';
    draw();
  }
  function draw() {
    game.draw();
    if (paused || result) {
      paint.rect(12, 192, 456, 96, ink + 'ef');
      paint.rect(12, 192, 456, 3, gold);
      paint.text(paused ? 'Paused' : result, 240, 228, 30, gold, 440);
      paint.text(
        paused
          ? 'Resume to continue'
          : next.isConnected
            ? 'Choose Next round to continue'
            : 'Choose New to play again',
        240,
        263,
        18,
      );
    }
    const line = result || notice;
    if (hud.textContent !== line) hud.textContent = line;
    const pressed = game.pressed?.();
    const disabled = game.disabled?.() || [];
    for (const b of keys.children) {
      const inactive = !!result || paused || disabled.includes(b.textContent);
      if (b.disabled !== inactive) b.disabled = inactive;
      if (pressed && b.getAttribute('aria-pressed') !== String(b.textContent === pressed))
        b.setAttribute('aria-pressed', b.textContent === pressed);
    }
  }
  function finish(won, msg) {
    if (result) return;
    result = msg || (won ? 'You win!' : 'Game over');
    a.finished = true;
    if (won && game.next) pause.replaceWith(next);
    pause.disabled = true;
    score('wins', 0, won, true);
    cue(won ? 'win' : 'lose');
  }
  const status = (s) => (notice = s);
  function input(fn, ...args) {
    if (blocked() || top() !== a || result || paused || !fn) return;
    cue('click');
    fn(...args);
    draw();
  }
  function start(settings = { mode }) {
    if (game) checkpoint();
    cancelAnimationFrame(frame);
    last = 0;
    if (next.isConnected) next.replaceWith(pause);
    pause.disabled = paused = a.finished = false;
    pause.textContent = 'Pause';
    notice = result = '';
    game = games[a.id]({ ...paint, status, finish, cue, meters }, settings);
    mode = settings.mode || game.modes?.[0];
    menus();
    a.instructions = game.help;
    canvas.title = game.hover ? '' : game.help.split('\n')[0];
    tip.textContent = game.tip || game.help;
    keys.replaceChildren();
    for (const [name, fn] of Object.entries(game.buttons || {})) {
      const button = btn(name, () => {
        input(fn);
        canvas.focus({ preventScroll: true });
      });
      keys.append(button);
    }
    cue('deal');
    draw();
    if (game.hover) canvas.focus({ preventScroll: true });
    if (game.tick) frame = requestAnimationFrame(loop);
  }
  function loop(t) {
    if (!result && !paused && top() === a && !blocked()) {
      const dt = last ? Math.min(0.06, (t - last) / 1000) : 0;
      if (game.tick(dt) !== false) draw();
    }
    last = t;
    if (!result) frame = requestAnimationFrame(loop);
  }
  function point(e) {
    const r = canvas.getBoundingClientRect();
    return [
      Math.max(0, Math.min(479, ((e.clientX - r.left) * 480) / r.width)),
      Math.max(0, Math.min(479, ((e.clientY - r.top) * 480) / r.height)),
    ];
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    canvas.focus({ preventScroll: true });
    input(game.tap, ...point(e));
  };
  canvas.oncontextmenu = (e) => {
    if (!game.rightClick) return;
    e.preventDefault();
    input(game.rightClick);
  };
  canvas.onpointermove = (e) => {
    if (game.hover && e.pointerType !== 'touch' && !paused && !result && !blocked() && top() === a)
      game.hover(...point(e));
  };
  canvas.onpointerleave = () => game.hover?.();
  a.key = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'F2') {
      e.preventDefault();
      start();
      return;
    }
    if (e.key === 'Escape') {
      toggle();
      return;
    }
    if (e.key === 'Enter' && next.isConnected) {
      e.preventDefault();
      next.click();
      return;
    }
    if (a.root.contains(e.target) && e.target.tagName === 'BUTTON' && ['Enter', ' '].includes(e.key)) return;
    const index = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key);
    const fn = game.buttons?.[arrows[index]] || game.keys?.[e.key] || game.keys?.[e.key.toLowerCase()];
    if (fn || (game.type && e.key.length === 1)) {
      e.preventDefault();
      input(fn || game.type, e.key);
    }
  };
  a.dispose = () => cancelAnimationFrame(frame);
  start();
}
export const packs = {
  packs: [660, 580, library],
  ...Object.fromEntries(Object.keys(games).map((id) => [id, [540, id === 'divide' ? 735 : 675, play]])),
};
