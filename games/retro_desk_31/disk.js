import { packNames, packCommands } from './collection.js';
import { env, el, ask, dialog, message, confirmBox } from './ui.js';
export const names = {
  file: 'File Manager',
  control: 'Control Panel',
  print: 'Print Manager',
  clip: 'Clipboard Viewer',
  dos: 'MS-DOS Prompt',
  setup: 'RetroDesk Setup',
  pif: 'PIF Editor',
  read: 'Read Me',
  write: 'Write',
  paint: 'Paintbrush',
  terminal: 'Terminal',
  notepad: 'Notepad',
  recorder: 'Recorder',
  cardfile: 'Cardfile',
  calendar: 'Calendar',
  calc: 'Calculator',
  clock: 'Clock',
  pack: 'Object Packager',
  charmap: 'Character Map',
  media: 'Media Player',
  sound: 'Sound Recorder',
  solitaire: 'Solitaire',
  mines: 'Minesweeper',
  freecell: 'FreeCell',
  reversi: 'Reversi',
  packs: 'Game Packs',
  ...packNames,
  manager: 'Program Manager',
};
export const aliases = {
  winfile: 'file',
  printman: 'print',
  clipbrd: 'clip',
  command: 'dos',
  pifedit: 'pif',
  pbrush: 'paint',
  packager: 'pack',
  mplayer: 'media',
  sndrec32: 'sound',
  soundrec: 'sound',
  sol: 'solitaire',
  winmine: 'mines',
  progman: 'manager',
  win: 'manager',
  ...packCommands,
  landgrab: 'divide',
  ballcorral: 'divide',
  chips: 'vault',
  pipe: 'pipes',
  wep: 'packs',
};
export const programs = Object.keys(names);
export const exe = (id) => (Object.keys(aliases).find((k) => aliases[k] === id) || id).toUpperCase() + '.EXE';
export const readme = `RetroDesk 3.1 SIMULATOR
=====================
Welcome to Program Manager!

Double-click a program to open it, or tap once on a touch screen. Drag title bars to move windows. Double-click the top left control box to close a program, or click it for the system menu. Use Ctrl + Esc to switch tasks.

Try these commands in File / Run
    NOTEPAD README.TXT
    PBRUSH
    WINMINE
    SOL
    WEP
    SKIFREE
    JEZZBALL
    CALC
    COMMAND

Open Game Packs for four volumes of new games inspired by the RetroDesk Entertainment Packs. Use the Game menu or F2 for a fresh game and F1 for help.

Your virtual C drive lives in this browser. Save work in C:\\DOCS. Use File Manager to copy, rename, remove or export files. The simulated command prompt never runs host software. This is a tribute built for the browser. Programs, formats and devices are simulated.

Try changing the wallpaper in Control Panel, recording a sequence of program launches in Recorder, and adding favourite tools to StartUp. Game records sync through your arcade account. See Arcade for sound settings and scores.`;
export const doc = 'C:\\DOCS',
  win = 'C:\\RETRODESK';
let prefix = 'win31:guest:',
  session = false;
export const localData = {
  getItem: (key) => (session ? sessionStorage : localStorage).getItem(prefix + key),
  setItem: (key, data) => (session ? sessionStorage : localStorage).setItem(prefix + key, data),
};
const key = 'disk:1';
const initial = {
  'C:': null,
  [doc]: null,
  [win]: null,
  [win + '\\SYSTEM']: null,
  [doc + '\\README.TXT']: readme,
  [doc + '\\NOTES.TXT']:
    'Things to do today\n\n  - Draw something in Paintbrush\n  - Beat my Minefield record\n  - Try the DOS prompt\n',
};
let disk = { ...initial };
export function mountDrive(uid, sessionOnly = false) {
  prefix = 'win31:' + (uid ? 'user:' + uid : 'guest') + ':';
  session = sessionOnly;
  disk = { ...initial };
  try {
    const saved = JSON.parse(localData.getItem(key));
    if (saved && saved[doc] === null) disk = saved;
  } catch {}
}
const binaries = Object.fromEntries(programs.map((id) => [win + '\\' + exe(id), id]));
export const leaf = (path) => path.split('\\').at(-1),
  dir = (path) => path.slice(0, path.lastIndexOf('\\')) || 'C:';
export const read = (path) => disk[path];
export function pathOf(name, folder = doc) {
  name = name.trim().replaceAll('/', '\\').toUpperCase();
  const parts = name.startsWith('C:') || name.startsWith('\\') ? ['C:'] : folder.split('\\');
  for (const x of name.replace(/^C:/, '').split('\\')) {
    if (x === '..') {
      if (parts.length > 1) parts.pop();
    } else if (x && x !== '.') parts.push(x);
  }
  return parts.join('\\');
}
export function list(folder) {
  return [...Object.keys(disk), ...Object.keys(binaries)]
    .filter((f) => f !== 'C:' && dir(f) === folder)
    .sort((a, b) => Number(read(b) === null) - Number(read(a) === null) || a.localeCompare(b));
}
function commit(next) {
  try {
    localData.setItem(key, JSON.stringify(next));
    disk = next;
    window.dispatchEvent(new Event('fileschanged'));
    return true;
  } catch {
    message('Disk error', 'Cannot write to the virtual drive. Check available browser storage.');
    return false;
  }
}
export function store(path, value, remove) {
  if (
    !path ||
    !/^[-!() A-Z0-9_.]{1,64}$/.test(leaf(path)) ||
    read(dir(path)) !== null ||
    read(path) === null ||
    Object.hasOwn(binaries, path)
  ) {
    message('File error', 'Invalid filename, protected item or missing directory.');
    return false;
  }
  const next = { ...disk, [path]: value };
  if (remove && remove !== path) delete next[remove];
  return commit(next);
}
export function remove(path) {
  if (read(path) === undefined || ['C:', win, doc, win + '\\SYSTEM'].includes(path) || list(path).length)
    return false;
  const next = { ...disk };
  delete next[path];
  return commit(next);
}
export async function saveAs(initial, value, title) {
  const typed = await ask('File name', initial, title + ' — Save As');
  if (!typed) return;
  const path = pathOf(typed);
  if (read(path) !== undefined && !(await confirmBox(title, 'Replace ' + path + '?'))) return;
  if (store(path, value)) return path;
}
export async function choose(title, filter = () => true, folder = doc) {
  const box = el('div', 'stack'),
    select = el('select');
  select.size = 9;
  box.append(el('span', '', folder + '\\'), select);
  if (folder !== 'C:') select.add(new Option('[..]', dir(folder)));
  for (const path of list(folder))
    if (read(path) === null || filter(path))
      select.add(new Option(read(path) === null ? '[' + leaf(path) + ']' : leaf(path), path));
  select.selectedIndex = select.options.length > 1 && folder !== 'C:' ? 1 : 0;
  select.ondblclick = () => select.closest('dialog').close('Open');
  if ((await dialog(title, box, ['Open', 'Cancel'], select)) === 'Open' && select.value) {
    if (read(select.value) === null) return choose(title, filter, select.value);
    return select.value;
  }
}
export function appFor(path) {
  if (binaries[path]) return binaries[path];
  if (read(path) === null) return 'file';
  return (
    {
      BMP: 'paint',
      PNG: 'paint',
      WRI: 'write',
      PIF: 'pif',
      PKG: 'pack',
      WAV: 'media',
      WEBM: 'media',
      MAC: 'recorder',
    }[path.split('.').pop()] || 'notepad'
  );
}
export function openFile(path) {
  if (read(path) === undefined && !binaries[path]) return message('File error', 'File not found.');
  return env.launch(appFor(path), binaries[path] ? undefined : path);
}
export function run(line, folder = doc) {
  if (!line?.trim()) return false;
  if (line.trim().toLowerCase() === 'land grab') return Boolean(env.launch('divide'));
  const [first, ...args] = line.trim().split(/\s+/),
    key = first
      .toLowerCase()
      .split('\\')
      .at(-1)
      .replace(/\.(com|exe)$/, '');
  let id = Object.hasOwn(aliases, key)
    ? aliases[key]
    : programs.find((x) => x === key || names[x].toLowerCase() === line.toLowerCase());
  if (id) {
    env.launch(id, args.length ? pathOf(args.join(' '), folder) : undefined);
    return true;
  }
  const file = pathOf(line, folder);
  if (read(file) !== undefined) {
    openFile(file);
    return true;
  }
  return false;
}
export function download(path) {
  const data = read(path);
  if (typeof data !== 'string') return;
  const link = el('a');
  let url;
  if (/^data:(image\/png|audio\/(webm|wav|ogg))[^,]*;base64,/.test(data)) {
    link.href = data;
    link.download = leaf(path).replace(/\.BMP$/, '.PNG');
  } else {
    url = URL.createObjectURL(new Blob([data], { type: 'text/plain' }));
    link.href = url;
    link.download = leaf(path) + (/\.TXT$/.test(path) ? '' : '.txt');
  }
  link.click();
  if (url) setTimeout(() => URL.revokeObjectURL(url), 5000);
}
