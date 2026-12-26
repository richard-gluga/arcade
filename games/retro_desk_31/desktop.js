import {
  env,
  makeWindow,
  el,
  btn,
  select,
  shortcut,
  ask,
  dialog,
  message,
  confirmBox,
  desk,
  top,
  $,
  activate,
  blocked,
} from './ui.js';
import { names, programs, run, readme } from './disk.js';
import { begin, end, connect, account, leaderboard, feature, checkpoint, inspect } from './platform.js';
import { cue, mix, update } from './audio.js';
import { icon } from './icons.js';
import { apps } from './apps.js';
import { editors } from './editors.js';
import { games } from './games.js';
import { media } from './media.js';
import { packs } from './packs.js';
import { packCommands } from './collection.js';
const factories = { ...packs, ...apps, ...editors, ...games, ...media };
const config = 'win31:desktop:1';
const prefs = (env.settings = {
  background: '#008080',
  pattern: 'Solid',
  single: false,
  startup: [],
  apps: ['notepad', 'calc', 'paint'],
});
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem(config)));
} catch {}
env.save = () => {
  desk.style.backgroundColor = prefs.background;
  const theme = { Navy: '#000080', Maroon: '#780c20', Forest: '#005a42', Plum: '#68124c' };
  desk.style.setProperty('--navy', theme[prefs.accent] || '#000080');
  desk.dataset.size = prefs.size || 'Standard';
  desk.dataset.pattern = prefs.pattern;
  try {
    localStorage.setItem(config, JSON.stringify(prefs));
  } catch {}
};
env.save();
env.volume = () => {
  feature('settings');
  const box = el('div', 'stack');
  for (const key of ['music', 'effects', 'mute']) {
    const field = el(
        'label',
        'field',
        key === 'mute' ? 'Mute all sounds' : key === 'effects' ? 'Sound effects' : 'Background music',
      ),
      input = el('input');
    input.type = key === 'mute' ? 'checkbox' : 'range';
    input.value = mix[key];
    input.checked = !!mix[key];
    input.oninput = () => {
      mix[key] = key === 'mute' ? input.checked : Number(input.value);
      update(true);
    };
    input.onchange = () => cue('open');
    field.append(input);
    box.append(field);
  }
  return dialog('Sound', box);
};
env.switcher = async () => {
  const list = el('select');
  list.size = 7;
  for (const a of env.tasks.values())
    list.add(new Option(a.title + (a.root.hidden ? ' (minimized)' : ''), a.id));
  list.selectedIndex = 0;
  list.ondblclick = () => list.closest('dialog').close('Switch To');
  const action = await dialog('Task List', list, ['Switch To', 'End Task', 'Cancel'], list);
  const task = env.tasks.get(list.value);
  if (action === 'Switch To') task?.focus();
  if (action === 'End Task') task?.close();
};
const manager = makeWindow('manager', names.manager, 960, 650);
manager.root.classList.add('manager');
manager.auto = true;
const panels = manager.body;
panels.classList.add('groups');
const small = el('div', 'smallGroups');
panels.append(small);
const titles = {
  main: 'Main',
  accessories: 'Accessories',
  games: 'Games',
  apps: 'Applications',
  startup: 'StartUp',
};
const groups = (env.groups = new Map());
function items(id) {
  return (
    {
      main: programs.slice(0, 8),
      accessories: programs.slice(8, 21),
      games: ['solitaire', 'mines', 'freecell', 'reversi', 'divide', 'packs'],
    }[id] || prefs[id]
  );
}
function fill(group) {
  group.body.replaceChildren();
  for (const id of items(group.id)) {
    const node = shortcut(id, names[id], () => launch(id));
    if (id === 'divide') {
      node.title = 'Ball Corral · Inspired by JezzBall. Keep bouncing balls in one room.';
      node.setAttribute('aria-label', node.title);
    }
    group.body.append(node);
  }
  if (['apps', 'startup'].includes(group.id)) {
    const add = btn('Add program…', () => addProgram(group));
    group.body.append(add);
    if (items(group.id).length) group.body.append(btn('Remove…', () => addProgram(group, true)));
  }
}
async function addProgram(group = groups.get('apps'), remove = false) {
  if (!['apps', 'startup'].includes(group.id)) group = groups.get('apps');
  const ids = remove
    ? prefs[group.id]
    : programs.filter((id) => id !== 'manager' && !prefs[group.id].includes(id));
  if (!ids.length) return message(group.title, 'No more programs available.');
  const list = select(
    ids.map((id) => names[id]),
    () => {},
  );
  list.size = 10;
  list.selectedIndex = 0;
  if (
    (await dialog((remove ? 'Remove from ' : 'Add to ') + group.title, list, ['OK', 'Cancel'], list)) !== 'OK'
  )
    return;
  if (remove) prefs[group.id].splice(list.selectedIndex, 1);
  else prefs[group.id].push(ids[list.selectedIndex]);
  env.save();
  fill(group);
  group.focus();
}
for (const [id, title] of Object.entries(titles)) {
  const group = makeWindow(id, title, 0, 0, panels);
  groups.set(id, group);
  fill(group);
  if (['apps', 'startup'].includes(id)) group.min();
}
activate(groups.get('games'));
function arrange(cascade = false) {
  let offset = 0;
  for (const group of groups.values()) {
    const node = group.root;
    node.removeAttribute('style');
    node.classList.remove('maximum', 'placed');
    $('.up', node).classList.remove('both');
    if (['apps', 'startup'].includes(group.id)) {
      group.min();
      continue;
    }
    group.focus();
    if (cascade) {
      node.classList.add('placed');
      Object.assign(node.style, { top: offset + '%', left: offset + '%', width: '76%', height: '70%' });
      offset += 9;
    }
  }
}
function launch(id, path) {
  if (!env.ready || env.overlay) return;
  const existing = env.tasks.get(id);
  if (existing) {
    existing.focus();
    if (path) existing.open?.(path);
    return existing;
  }
  if (!Object.hasOwn(factories, id)) return;
  begin();
  cue('open');
  const [W, H, init] = factories[id],
    a = makeWindow(id, names[id], W, H);
  a.help = () => message(names[id], a.instructions || readme);
  a.menubar = (data) =>
    a.menus({
      ...data,
      Help: [
        ['How to use', a.help],
        ['About ' + names[id], () => message(names[id], names[id] + '\nRetroDesk 3.1 Simulator')],
      ],
    });
  a.menubar({ File: [['Exit', () => a.close()]] });
  init(a, path);
  env.record?.(id);
  return a;
}
env.launch = launch;
env.onClose = () => {
  checkpoint();
  if (env.tasks.size === 1) end();
};
env.resetSession = () => {
  for (const a of env.tasks.values()) if (a !== manager) a.close(true);
  env.clip = '';
  env.prints = [];
  env.record = null;
  document.querySelectorAll('body>dialog').forEach((d) => d.close('Cancel'));
};
const runBox = async () => {
  const value = await ask('Command Line', '', 'Run');
  if (value && !run(value)) message('Run', 'Cannot find the specified file or program.');
};
const about = () =>
  message(
    'About Program Manager',
    'RetroDesk 3.1 Simulator\nVersion 3.10\n\nAn independent, browser-based desktop with original artwork and games.\n\nVirtual files are stored on this device.',
  );
manager.beforeClose = async () => {
  if (!(await confirmBox('Exit RetroDesk', 'End your RetroDesk session and return to the simulated DOS prompt?')))
    return false;
  for (const a of env.tasks.values()) if (a !== manager && !(await a.close())) return false;
  manager.min();
  launch('dos').max();
  return false;
};
manager.menus({
  File: [
    ['New…', () => addProgram(env.group)],
    ['Open', () => $('.selectedIcon', panels)?.dispatchEvent(new MouseEvent('click'))],
    ['Run…', runBox, 'Ctrl+R'],
    null,
    ['Exit RetroDesk…', () => manager.close()],
  ],
  Options: () => [
    [
      prefs.single ? '✓ Single click to open' : 'Single click to open',
      () => {
        prefs.single = !prefs.single;
        env.save();
      },
    ],
    ['Control Panel', () => launch('control')],
    ['Sound…', env.volume],
    [
      'Full screen',
      () =>
        document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen?.().catch(() => {}),
    ],
  ],
  Window: () => [
    ['Cascade', () => arrange(true)],
    ['Tile', () => arrange()],
    ['Task List…', env.switcher, 'Ctrl+Esc'],
    null,
    ...[...groups.values()].map((group) => [group.title, group.focus]),
  ],
  Help: [
    ['Getting Started', () => launch('read'), 'F1'],
    ['About Program Manager…', about],
  ],
  Arcade: [
    ['Account & friends', account],
    ['Leaderboard', leaderboard],
    [
      'Game records',
      () => {
        const data = inspect();
        message(
          'Game records',
          Object.entries(data.state.best)
            .map(([k, v]) => (names[k] || 'Wins') + '    ' + v)
            .join('\n') +
            '\n\nSave status · ' +
            data.saveState,
        );
      },
    ],
    ['Sound…', env.volume],
    [
      'Return to Arcade',
      () => {
        checkpoint();
        location.href = '/';
      },
    ],
  ],
});
const speaker = btn('', env.volume, 'speaker');
speaker.append(icon('volume', 22));
speaker.title = 'Sound';
speaker.setAttribute('aria-label', 'Sound');
manager.bar.append(speaker);
window.addEventListener('keydown', (e) => {
  if (blocked() || !env.ready) return;
  const a = top();
  if (e.ctrlKey && e.key === 'Escape') {
    e.preventDefault();
    env.switcher();
    return;
  }
  if (!a) return;
  if (e.altKey && e.key === 'F4') {
    e.preventDefault();
    a.close();
    return;
  }
  if (e.key === 'F1') {
    e.preventDefault();
    if (a === manager) launch('read');
    else a.help();
    return;
  }
  if (e.ctrlKey && e.key.toLowerCase() === 'r' && a === manager) {
    e.preventDefault();
    runBox();
    return;
  }
  if (e.altKey) {
    const node = [...a.bar.children].find((n) => n.textContent[0]?.toLowerCase() === e.key.toLowerCase());
    if (node) {
      e.preventDefault();
      node.click();
      return;
    }
  }
  a.key?.(e);
});
desk.ondblclick = (e) => {
  if (e.target === desk) env.switcher();
};
await connect();
for (const id of prefs.startup) launch(id);
// Only recognized pack entries may be opened from a public link.
function openPackLink() {
  const key = location.hash.slice(1).toLowerCase();
  if (key === 'pack4') launch('packs')?.open('divide');
  else if (key === 'ballcorral') launch('divide');
  else if (Object.hasOwn(packCommands, key)) launch(packCommands[key]);
}
openPackLink();
window.addEventListener('hashchange', openPackLink);
export { inspect, saves } from './platform.js';
