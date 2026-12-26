import { env, el, btn, ask, dialog, confirmBox, message, toolbar, select, desk } from './ui.js';
import {
  localData,
  doc,
  win,
  leaf,
  dir,
  pathOf,
  list,
  read,
  store,
  remove,
  choose,
  openFile,
  download,
  run,
  names,
  appFor,
  exe,
  programs,
  saveAs,
} from './disk.js';
import { icon } from './icons.js';
import { cue } from './audio.js';
function files(a, path) {
  let folder = path || doc,
    selected;
  const pathbar = el('div', 'footer'),
    row = el('div', 'files fill'),
    tree = el('div', 'sheet'),
    view = el('div', 'sheet'),
    info = el('div', 'footer');
  function open() {
    if (!selected) return;
    if (read(selected) === null) {
      folder = selected;
      render();
    } else openFile(selected);
  }
  function render() {
    if (read(folder) !== null) folder = doc;
    pathbar.textContent = folder + '\\';
    tree.replaceChildren();
    view.replaceChildren();
    selected = null;
    const branch = (p, depth) => {
      const node = btn(
        leaf(p) + (p === 'C:' ? '\\' : ''),
        () => {
          folder = p;
          render();
        },
        'pick' + (p === folder ? ' selected' : ''),
      );
      node.style.paddingLeft = depth * 12 + 4 + 'px';
      node.prepend(icon('file', 22));
      tree.append(node);
      for (const q of list(p)) if (read(q) === null) branch(q, depth + 1);
    };
    branch('C:', 0);
    const entries = list(folder);
    if (folder !== 'C:') entries.unshift(dir(folder));
    for (const file of entries) {
      const item = btn(
        file === dir(folder) ? '[..]' : leaf(file),
        (e) => {
          selected = file;
          view.querySelector('.selected')?.classList.remove('selected');
          item.classList.add('selected');
          info.textContent =
            file + '   ' + (typeof read(file) === 'string' ? new Blob([read(file)]).size + ' bytes' : '');
          if (e.detail === 2 || e.detail === 0 || e.pointerType === 'touch') open();
        },
        'pick',
      );
      item.prepend(icon(appFor(file), 24));
      view.append(item);
    }
    info.textContent = list(folder).length + ' items     •     Virtual drive C';
  }
  async function create() {
    const name = await ask('Directory name', '', 'Create Directory');
    if (name) store(pathOf(name, folder), null);
  }
  async function copy(move) {
    const from = selected;
    if (typeof read(from) !== 'string') return message('File Manager', 'Select a document first.');
    const target = await ask('Destination', from, move ? 'Rename or Move' : 'Copy');
    if (!target) return;
    const to = pathOf(target, folder);
    if (to === from) return;
    if (read(to) !== undefined && !(await confirmBox('File Manager', 'Replace ' + to + '?'))) return;
    store(to, read(from), move ? from : null);
  }
  async function del() {
    const f = selected;
    if (f && (await confirmBox('Delete', 'Delete ' + f + '?')) && !remove(f))
      message('File Manager', 'Protected item or non-empty directory.');
  }
  toolbar(a.body, [
    ['Open', open],
    [
      'Up',
      () => {
        folder = dir(folder);
        render();
      },
    ],
    ['New Folder', create],
    ['Rename', () => copy(true)],
    ['Copy', () => copy(false)],
    ['Delete', del],
  ]);
  a.menubar({
    File: [
      ['Open', open],
      ['New Text File', () => env.launch('notepad')],
      ['Create Directory…', create],
      ['Copy…', () => copy(false)],
      ['Move…', () => copy(true)],
      ['Delete…', del],
      ['Export to device', () => download(selected)],
      ['Exit', () => a.close()],
    ],
    Disk: [
      [
        'C:\\',
        () => {
          folder = 'C:';
          render();
        },
      ],
      ['Refresh', render],
    ],
  });
  a.body.append(pathbar, row, info);
  row.append(tree, view);
  render();
  a.open = (next) => {
    folder = next;
    render();
  };
  a.key = (e) => {
    if (e.key === 'Delete') del();
  };
  window.addEventListener('fileschanged', render);
  a.dispose = () => window.removeEventListener('fileschanged', render);
  a.instructions =
    'Select a document and use the toolbar or File menu. Double-click to open. Use Rename to move a file by entering the new full path. The virtual drive is stored locally on this browser.';
}
function dos(a) {
  let cwd = doc,
    last = '',
    connected = false;
  const terminal = a.id === 'terminal';
  const output = el('div', 'console fill'),
    log = el('div'),
    prompt = el('span'),
    input = el('input'),
    footer = el('div', 'commandLine');
  output.append(log, footer);
  footer.append(prompt, input);
  input.spellcheck = false;
  input.autocomplete = 'off';
  input.setAttribute('aria-label', 'Command');
  function print(line) {
    log.textContent = (log.textContent + line + '\n').slice(-25000);
  }
  function reset() {
    prompt.textContent = terminal ? (connected ? 'BBS> ' : '') : cwd + (cwd === 'C:' ? '\\' : '') + '>';
    input.value = '';
    output.scrollTop = output.scrollHeight;
  }
  function modem(line) {
    if (!connected) {
      if (line.startsWith('ATD')) {
        connected = true;
        print('CONNECT 2400\n*** THE LOCAL BULLETIN BOARD ***\nREAD   POST   BYE');
        cue('start');
      } else print(line === 'AT' ? 'OK' : 'Use ATDT 555-3100 to connect to the local BBS.');
    } else if (line === 'BYE') {
      connected = false;
      print('NO CARRIER');
    } else if (line === 'READ') print(read(doc + '\\BBS.TXT') || 'Welcome! Type POST and a message.');
    else if (line.startsWith('POST ')) {
      store(doc + '\\BBS.TXT', (read(doc + '\\BBS.TXT') || '') + line.slice(5) + '\n');
      print('Saved on this device.');
    } else print('READ   POST <message>   BYE');
  }
  function command(line) {
    const [cmd, ...rest] = line.split(/\s+/),
      arg = rest.join(' '),
      file = pathOf(arg, cwd);
    if (terminal) return modem(line.toUpperCase());
    const bad = () => print('File or directory not found.');
    switch (cmd.toUpperCase()) {
      case '':
        break;
      case 'HELP':
        print(
          'DIR  CD  MD  RD  COPY  REN  DEL  TYPE  ECHO  CLS  DATE  TIME  VER  EXIT\nTry CALC, SOL, NOTEPAD or WIN.',
        );
        break;
      case 'DIR':
        if (read(file) !== null) return bad();
        print(
          'Directory of ' +
            file +
            '\\\n' +
            list(file)
              .map((f) => leaf(f).padEnd(18) + (read(f) === null ? '<DIR>' : (read(f)?.length ?? 'Program')))
              .join('\n'),
        );
        break;
      case 'CD..':
        cwd = dir(cwd);
        break;
      case 'CD\\':
        cwd = 'C:';
        break;
      case 'CD':
        if (read(file) === null) cwd = file;
        else bad();
        break;
      case 'MD':
      case 'MKDIR':
        if (read(file) === undefined) store(file, null);
        else print('Already exists');
        break;
      case 'RD':
      case 'DEL':
        if (!remove(file)) bad();
        break;
      case 'REN':
      case 'COPY': {
        const [f, to] = rest,
          F = pathOf(f || '', cwd);
        if (typeof read(F) === 'string' && to && read(pathOf(to, cwd)) === undefined)
          store(pathOf(to, cwd), read(F), cmd.toUpperCase() === 'REN' ? F : null);
        else print('Check source or destination.');
        break;
      }
      case 'TYPE':
        if (typeof read(file) === 'string') print(read(file));
        else bad();
        break;
      case 'ECHO': {
        const [text, out] = arg.split('>');
        if (out) store(pathOf(out, cwd), text.trim());
        else print(text);
        break;
      }
      case 'DATE':
        print(new Date().toLocaleDateString());
        break;
      case 'TIME':
        print(new Date().toLocaleTimeString());
        break;
      case 'CLS':
        log.textContent = '';
        break;
      case 'VER':
        print('MS-DOS simulation 6.22');
        break;
      case 'EXIT':
      case 'WIN':
        a.close();
        env.tasks.get('manager').focus();
        break;
      default:
        if (!run(line, cwd)) print('Bad command or file name');
    }
  }
  print(
    terminal
      ? 'Offline modem simulation. Type ATDT 555-3100 to dial.'
      : 'MS-DOS simulation 6.22\nType HELP for commands.',
  );
  a.body.append(output);
  reset();
  input.onkeydown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      input.value = last;
    }
    if (e.key === 'Enter') {
      last = input.value.trim();
      print(prompt.textContent + last);
      command(last);
      reset();
    }
  };
  output.onclick = a.onfocus = () => input.focus();
  input.focus();
}
function control(a) {
  const box = el('div', 'stack'),
    colors = el('div', 'bar'),
    custom = el('input');
  custom.type = 'color';
  custom.value = env.settings.background;
  const apply = (color) => {
    custom.value = env.settings.background = color;
    env.save();
  };
  for (const col of [
    '#008080',
    '#006e9f',
    '#000080',
    '#408040',
    '#800040',
    '#4c387e',
    '#808080',
    '#000000',
  ]) {
    const b = btn('', () => apply(col), 'swatch');
    b.style.background = col;
    b.title = col;
    colors.append(b);
  }
  custom.oninput = () => apply(custom.value);
  colors.append(custom);
  const pattern = select(['Solid', 'Weave', 'Dots'], (v) => {
    env.settings.pattern = v;
    env.save();
  });
  pattern.value = env.settings.pattern;
  const single = el('input');
  single.type = 'checkbox';
  single.checked = env.settings.single;
  single.onchange = () => {
    env.settings.single = single.checked;
    env.save();
  };
  const label = el('label', '', ' Open programs with one click');
  label.prepend(single);
  const accent = select(['Navy', 'Plum', 'Forest', 'Maroon'], (value) => {
    env.settings.accent = value;
    env.save();
  });
  accent.value = env.settings.accent || 'Navy';
  box.append(el('b', '', 'Desktop colour'), colors, 'Pattern', pattern, 'Active title bar', accent, label);
  toolbar(box, [
    ['Sound…', env.volume],
    ['Date & Time', () => env.launch('clock')],
    ['Printers', () => env.launch('print')],
  ]);
  a.body.append(box);
}
function calc(a) {
  let left,
    op,
    fresh = true,
    memory = 0,
    previous;
  const screen = el('output', 'display', '0'),
    grid = el('div', 'keys fill'),
    status = el('div', 'footer', 'Standard');
  function show(n) {
    screen.textContent = Number.isFinite(n) ? String(+n.toPrecision(12)) : 'Error';
    fresh = true;
  }
  function key(k) {
    cue();
    let v = Number(screen.textContent);
    if ('0123456789.'.includes(k)) {
      let s = fresh || screen.textContent === '0' ? '' : screen.textContent;
      if (k === '.' && !s) s = '0';
      if (s.length < 13 && !(k === '.' && s.includes('.'))) screen.textContent = s + k;
      fresh = false;
      return;
    }
    if (k === 'C') {
      left = op = previous = undefined;
      show(0);
    }
    if (k === 'CE') show(0);
    if (k === '←') {
      screen.textContent = screen.textContent.slice(0, -1).replace(/^-$|^$/, '0');
      fresh = false;
    }
    if (k === 'MC') memory = 0;
    if (k === 'MR') show(memory);
    if (k === 'MS') memory = v;
    if (k === 'M+') memory += v;
    if (k === '±') show(-v);
    if (k === '√') show(Math.sqrt(v));
    if (k === '1/x') show(1 / v);
    if (k === '%') show(((op === '+' || op === '-' ? left : 1) * v) / 100);
    if (['=', '+', '-', '*', '/'].includes(k)) {
      if (!op && k === '=' && previous) {
        left = v;
        [op, v] = previous;
      }
      if (op && (!fresh || k === '=' || ['MR', '√', '1/x', '±', '%'].includes(grid.dataset.last))) {
        previous = [op, v];
        v = { '+': left + v, '-': left - v, '*': left * v, '/': left / v }[op];
        show(v);
      }
      op = k === '=' ? null : k;
      left = v;
      fresh = true;
    }
    grid.dataset.last = k;
    status.textContent = (memory ? 'M    ' : '') + (op ? left + ' ' + op : 'Standard');
  }
  for (const k of [
    'MC',
    'MR',
    'MS',
    'M+',
    '←',
    '7',
    '8',
    '9',
    '/',
    '√',
    '4',
    '5',
    '6',
    '*',
    '%',
    '1',
    '2',
    '3',
    '-',
    '1/x',
    '0',
    '±',
    '.',
    '+',
    '=',
    'CE',
    'C',
  ]) {
    const b = btn(k, () => key(k), 'push');
    if (isNaN(Number(k))) b.style.color = '#9d1029';
    grid.append(b);
  }
  a.body.append(screen, grid, status);
  a.key = (e) => {
    const k = { Enter: '=', Escape: 'C', Backspace: '←' }[e.key] || e.key;
    if (/^[\d.+*/=%-]$/.test(k) || k === 'C' || k === '←') {
      e.preventDefault();
      key(k);
    }
  };
  a.menubar({
    Edit: [
      ['Copy', () => (env.clip = screen.textContent)],
      ['Paste', () => show(Number(env.clip))],
    ],
  });
}
function clock(a) {
  const face = el('canvas'),
    digital = el('div', 'digital');
  face.width = face.height = 320;
  const c = face.getContext('2d');
  a.body.classList.add('clock');
  a.body.append(face, digital);
  function draw() {
    const time = new Date(),
      sec = time.getSeconds(),
      min = time.getMinutes(),
      hr = time.getHours();
    digital.textContent = time.toLocaleTimeString() + '\n' + time.toLocaleDateString();
    c.clearRect(0, 0, 320, 320);
    c.save();
    c.translate(160, 160);
    c.beginPath();
    c.arc(0, 0, 152, 0, Math.PI * 2);
    c.fillStyle = 'white';
    c.fill();
    c.lineWidth = 6;
    c.strokeStyle = '#151544';
    c.stroke();
    for (let i = 0; i < 60; i++) {
      c.rotate(Math.PI / 30);
      c.fillStyle = 'black';
      c.fillRect(-2, -143, 4, i % 5 ? 5 : 14);
    }
    c.font = 'bold 23px Arial';
    c.textAlign = 'center';
    for (let i = 1; i <= 12; i++)
      c.fillText(i, 110 * Math.sin((i * Math.PI) / 6), 8 - 110 * Math.cos((i * Math.PI) / 6));
    for (const [angle, size, W, color] of [
      [(hr + min / 60) * 5, 72, 9, '#121245'],
      [min, 102, 6, '#121245'],
      [sec, 133, 2, 'red'],
    ]) {
      c.save();
      c.rotate((angle * Math.PI) / 30);
      c.fillStyle = color;
      c.fillRect(-W / 2, -size, W, size + 18);
      c.restore();
    }
    c.restore();
  }
  a.menubar({
    Settings: [
      ['Analog / Digital', () => (face.hidden = !face.hidden)],
      [
        'Show date and time',
        () => {
          digital.hidden = !digital.hidden;
          if (digital.hidden) face.hidden = false;
        },
      ],
    ],
  });
  draw();
  const t = setInterval(draw, 1000);
  a.dispose = () => clearInterval(t);
}
function calendar(a) {
  let day = new Date();
  day.setHours(12, 0, 0, 0);
  const title = el('b'),
    month = el('div', 'month'),
    note = el('textarea', 'fill');
  note.placeholder = 'Appointments and notes';
  const shift = (n) => {
    day.setDate(1);
    day.setMonth(day.getMonth() + n);
    draw();
  };
  const row = toolbar(a.body, [
    ['◀', () => shift(-1)],
    [
      'Today',
      () => {
        day = new Date();
        draw();
      },
    ],
    ['▶', () => shift(1)],
  ]);
  row.append(title);
  a.body.append(month, note);
  const key = (i) => 'calendar:' + day.getFullYear() + '-' + day.getMonth() + '-' + i;
  function draw() {
    title.textContent = day.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    month.replaceChildren();
    for (const d of 'SMTWTFS') month.append(el('b', '', d));
    const m = day.getMonth(),
      y = day.getFullYear();
    for (let i = 0; i < new Date(y, m, 1).getDay(); i++) month.append(el('span'));
    for (let i = 1; i <= new Date(y, m + 1, 0).getDate(); i++) {
      const button = btn(
        i,
        () => {
          day.setDate(i);
          draw();
        },
        'pick' + (day.getDate() === i ? ' selected' : ''),
      );
      month.append(button);
      try {
        if (localData.getItem(key(i))) button.classList.add('booked');
      } catch {}
    }
    try {
      note.value = localData.getItem(key(day.getDate())) || '';
    } catch {}
  }
  note.oninput = () => {
    try {
      localData.setItem(key(day.getDate()), note.value);
      month.querySelector('.selected').classList.toggle('booked', !!note.value);
    } catch {
      message('Calendar', 'Cannot save on this device.');
    }
  };
  draw();
}
function cardfile(a) {
  const key = 'cards';
  let cards = [];
  try {
    cards = JSON.parse(localData.getItem(key)) || [];
  } catch {}
  const list = el('select'),
    name = el('input'),
    note = el('textarea', 'fill'),
    box = el('div', 'stack fill');
  name.placeholder = 'Index heading';
  note.placeholder = 'Name, number or notes';
  const draw = (idx) => {
    list.replaceChildren();
    cards.forEach(([key], i) => list.add(new Option(key || 'Untitled', i)));
    list.selectedIndex = idx;
    [name.value, note.value] = cards[idx] || ['', ''];
  };
  list.onchange = () => draw(list.selectedIndex);
  function save(idx) {
    try {
      localData.setItem(key, JSON.stringify(cards));
      draw(idx);
    } catch {
      message('Cardfile', 'Cannot save on this device.');
    }
  }
  toolbar(box, [
    ['New', () => draw(-1)],
    [
      'Save',
      () => {
        let i = list.selectedIndex;
        if (i < 0) i = cards.length;
        cards[i] = [name.value, note.value];
        save(i);
      },
    ],
    [
      'Delete',
      async () => {
        if (list.selectedIndex >= 0 && (await confirmBox('Cardfile', 'Remove this entry?'))) {
          cards.splice(list.selectedIndex, 1);
          save(0);
        }
      },
    ],
  ]);
  box.append(list, name, note);
  a.body.append(box);
  draw(0);
}
function chars(a) {
  const grid = el('div', 'chars fill'),
    out = el('input');
  out.placeholder = 'Characters to copy';
  for (let i = 32; i < 256; i++)
    if (i < 127 || i > 160) {
      const c = String.fromCharCode(i);
      grid.append(btn(c, () => (out.value += c), 'pick'));
    }
  a.body.append(grid, out);
  toolbar(a.body, [
    [
      'Copy',
      () => {
        env.clip = out.value;
        env.tasks.get('clip')?.refresh();
        out.select();
        cue('open');
      },
    ],
    ['Clear', () => (out.value = '')],
  ]);
}
function clip(a) {
  const text = el('textarea', 'fill');
  a.body.append(text);
  a.refresh = a.onfocus = () => (text.value = env.clip);
  text.oninput = () => (env.clip = text.value);
  toolbar(a.body, [
    ['Clear', () => (env.clip = text.value = '')],
    ['Select All', () => text.select()],
  ]);
  a.refresh();
}
function print(a) {
  const view = el('div', 'sheet fill prose');
  env.prints ??= [];
  a.refresh = () => {
    view.replaceChildren();
    if (!env.prints.length)
      view.textContent = 'Printer ready. Use File → Print in Notepad, Write or Paintbrush.';
    for (const job of env.prints) {
      const line = el('div', 'bar', job.title);
      const preview = () => {
        const node = el(job.image ? 'img' : 'pre', 'preview');
        if (job.image) node.src = job.text;
        else node.textContent = job.text;
        return node;
      };
      line.append(
        btn('Preview', () => dialog(job.title, preview())),
        btn('Print', () => {
          const page = preview();
          document.body.append(page);
          window.print();
          page.remove();
        }),
        btn('Cancel', () => {
          env.prints.splice(env.prints.indexOf(job), 1);
          a.refresh();
        }),
      );
      view.append(line);
    }
  };
  a.body.append(view);
  a.refresh();
}
function setup(a) {
  const box = el('div', 'stack'),
    size = select(['Standard', 'Large', 'Compact'], (v) => {
      env.settings.size = v;
      env.save();
    });
  size.value = env.settings.size || 'Standard';
  box.append(
    'RetroDesk 3.1 Simulator',
    'Display · ' + innerWidth + ' × ' + innerHeight + ' pixels',
    'Keyboard · Browser layout',
    'Pointing device · Mouse and touch',
    'System text size',
    size,
    btn('Configure desktop…', () => env.launch('control')),
  );
  a.body.append(box);
}
function pack(a, path) {
  const pif = a.id === 'pif',
    box = el('div', 'stack'),
    input = el('input');
  input.placeholder = pif ? 'Program command line' : 'Virtual file path';
  let data = null;
  a.open = (file) => {
    try {
      const saved = JSON.parse(read(file));
      input.value = saved.name;
      data = saved.data;
    } catch {
      message(a.title, 'Invalid package.');
    }
  };
  const browse = async () => {
    const file = await choose('Browse');
    if (file) {
      input.value = file;
      data = read(file);
    }
  };
  box.append(pif ? 'DOS program or application' : 'Embed a virtual document', input, btn('Browse…', browse));
  const save = async () => {
    if (!input.value) return;
    if (!pif && typeof read(pathOf(input.value)) !== 'string')
      return message(a.title, 'Choose a file first.');
    await saveAs(
      doc + (pif ? '\\PROGRAM.PIF' : '\\OBJECT.PKG'),
      JSON.stringify({ name: input.value, data: pif ? null : read(pathOf(input.value)) }),
      a.title,
    );
  };
  toolbar(box, [
    ['Save As…', save],
    [
      pif ? 'Run' : 'Extract…',
      () => {
        if (pif) {
          if (!run(input.value)) message(a.title, 'Unknown program.');
        } else if (typeof data === 'string') saveAs(input.value, data, a.title);
        else message(a.title, 'Browse for a document first.');
      },
    ],
  ]);
  a.body.append(box);
  if (path) a.open(path);
}
export const apps = {
  file: [700, 460, files],
  control: [460, 445, control],
  dos: [670, 410, dos],
  terminal: [580, 375, dos],
  calc: [355, 445, calc],
  calendar: [425, 490, calendar],
  cardfile: [450, 345, cardfile],
  clock: [315, 405, clock],
  charmap: [500, 405, chars],
  print: [510, 350, print],
  clip: [450, 330, clip],
  setup: [435, 335, setup],
  pif: [400, 260, pack],
  pack: [400, 260, pack],
};
