import { el, btn, ask, confirmBox, dialog, message, env, toolbar, select } from './ui.js';
import { doc, read, store, choose, saveAs, leaf, names, readme, download } from './disk.js';

function fileMenu(a, path, ext, value, load, items = {}) {
  let file,
    dirty = false;
  const title = () => a.rename(names[a.id] + ' - ' + (file ? leaf(file) : 'Untitled') + (dirty ? ' *' : ''));
  const change = () => {
    dirty = true;
    title();
  };
  const save = async (as = false) => {
    const data = value();
    if (as || !file) {
      const result = await saveAs(file || doc + '\\UNTITLED.' + ext, data, names[a.id]);
      if (!result) return false;
      file = result;
    } else if (!store(file, data)) return false;
    dirty = false;
    title();
    return true;
  };
  async function check() {
    if (!dirty) return true;
    const answer = await dialog(names[a.id], 'Save changes to ' + (file || 'Untitled') + '?', [
      'Yes',
      'No',
      'Cancel',
    ]);
    return answer === 'Yes' ? save() : answer === 'No';
  }
  async function open(next) {
    if (!(await check())) return;
    if (next === undefined) {
      next = await choose('Open', (p) =>
        ext === 'BMP' ? /\.(BMP|PNG)$/.test(p) : /\.(TXT|WRI|INI|BAT|LOG|DOC)$/.test(p),
      );
      if (!next) return;
    }
    if (next && read(next) === undefined) {
      message('Open', 'File not found.');
      return;
    }
    if (load(next ? read(next) : '', next) === false) return;
    file = next;
    dirty = false;
    title();
  }
  a.open = open;
  a.beforeClose = check;
  const print = () => {
    env.prints ??= [];
    env.prints.push({ title: a.title, text: a.plain?.() ?? value(), image: ext === 'BMP' });
    env.launch('print')?.refresh?.();
  };
  a.menubar({
    File: [
      ['New', () => open(null), 'Ctrl+N'],
      ['Open…', () => open(), 'Ctrl+O'],
      ['Save', () => save(), 'Ctrl+S'],
      ['Save As…', () => save(true)],
      [
        'Export…',
        async () => {
          if (await save()) download(file);
        },
      ],
      null,
      ['Print…', print, 'Ctrl+P'],
      ['Exit', () => a.close()],
    ],
    ...items,
  });
  a.key = (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    const action = {
      s: () => save(e.shiftKey),
      o: () => open(),
      n: () => open(null),
      p: print,
      z: a.undo,
      f: a.find,
    }[e.key.toLowerCase()];
    if (action) {
      e.preventDefault();
      action();
    }
  };
  title();
  if (path) open(path);
  return change;
}
function textEditor(a, path) {
  const rich = a.id === 'write',
    edit = el(rich ? 'div' : 'textarea', 'edit fill' + (rich ? ' rich' : '')),
    footer = el('div', 'footer');
  if (rich) edit.contentEditable = 'true';
  edit.spellcheck = false;
  edit.setAttribute('aria-label', 'Document');
  const get = () => (rich ? edit.innerText : edit.value);
  const insert = (text) => {
    edit.focus();
    document.execCommand('insertText', false, text);
  };
  const copy = () => {
    env.clip = rich ? String(getSelection()) : edit.value.slice(edit.selectionStart, edit.selectionEnd);
    env.tasks.get('clip')?.refresh();
  };
  const exec = (cmd, arg) => {
    edit.focus();
    document.execCommand(cmd, false, arg);
  };
  const tools = [
    ['Undo', () => exec('undo'), 'Ctrl+Z'],
    ['Redo', () => exec('redo')],
    null,
    [
      'Cut',
      () => {
        copy();
        exec('delete');
      },
      'Ctrl+X',
    ],
    ['Copy', copy, 'Ctrl+C'],
    ['Paste', () => insert(env.clip), 'Ctrl+V'],
    ['Select All', () => exec('selectAll'), 'Ctrl+A'],
    ['Time/Date', () => insert(new Date().toLocaleString())],
  ];
  let last = '';
  const find = async () => {
    const word = await ask('Find what', last, 'Find');
    if (!word) return;
    last = word;
    edit.focus();
    if (rich) {
      if (!window.find(word, false, false, true)) message('Find', 'Text not found.');
      return;
    }
    const data = edit.value.toLowerCase(),
      q = word.toLowerCase();
    let index = data.indexOf(q, edit.selectionEnd);
    if (index < 0) index = data.indexOf(q);
    if (index < 0) return message('Find', 'Text not found.');
    edit.setSelectionRange(index, index + word.length);
    edit.scrollTop = Math.max(0, (edit.value.slice(0, index).split('\n').length - 3) * 20);
  };
  a.find = find;
  a.plain = get;
  const menus = {
    Edit: tools,
    Search: [
      ['Find…', find, 'Ctrl+F'],
      [
        'Replace All…',
        async () => {
          const q = await ask('Find what', last, 'Replace All');
          if (!q) return;
          const replacement = await ask('Replace with', '', 'Replace All');
          if (replacement === null) return;
          const result = get().split(q).join(replacement);
          exec('selectAll');
          insert(result);
        },
      ],
    ],
  };
  if (rich) {
    const row = toolbar(a.body, [
      ['B', () => exec('bold')],
      ['I', () => exec('italic')],
      ['U', () => exec('underline')],
      ['Left', () => exec('justifyLeft')],
      ['Center', () => exec('justifyCenter')],
      ['Right', () => exec('justifyRight')],
      ['• List', () => exec('insertUnorderedList')],
    ]);
    row.querySelectorAll('button').forEach((n) => (n.onmousedown = (e) => e.preventDefault()));
    row.prepend(select(['Times New Roman', 'Arial', 'Courier New', 'Georgia'], (v) => exec('fontName', v)));
    const size = select(['1', '2', '3', '4', '5', '6', '7'], (v) => exec('fontSize', v));
    size.value = '3';
    const color = el('input');
    color.type = 'color';
    color.oninput = () => exec('foreColor', color.value);
    row.append(size, color);
    edit.onpaste = (e) => {
      e.preventDefault();
      insert(e.clipboardData.getData('text/plain'));
    };
    edit.ondrop = (e) => e.preventDefault();
  } else menus.Edit.push(['Word Wrap', () => (edit.wrap = edit.wrap === 'off' ? 'soft' : 'off')]);
  a.body.append(edit, footer);
  a.onfocus = () => edit.focus();
  function status() {
    const s = get();
    footer.textContent = s.length + ' characters   •   ' + s.split('\n').length + ' lines';
  }
  function load(data, file) {
    if (rich) {
      edit.replaceChildren();
      if (file?.endsWith('.WRI')) {
        // Rebuild only passive text formatting, never attach stored HTML.
        const template = el('template');
        template.innerHTML = data;
        function append(parent, node) {
          if (node.nodeType === 3) {
            parent.append(node.nodeValue);
            return;
          }
          if (!/^(B|I|U|EM|STRONG|BR|SPAN|DIV|P|UL|LI|FONT)$/.test(node.tagName)) {
            parent.append(node.textContent);
            return;
          }
          const out = el(node.tagName);
          if (node.tagName === 'FONT') {
            for (const key of ['color', 'face', 'size'])
              if (node.getAttribute(key)) out.setAttribute(key, node.getAttribute(key));
          }
          for (const prop of [
            'textAlign',
            'fontWeight',
            'fontStyle',
            'textDecoration',
            'color',
            'fontFamily',
            'fontSize',
          ])
            out.style[prop] = node.style[prop];
          node.childNodes.forEach((child) => append(out, child));
          parent.append(out);
        }
        template.content.childNodes.forEach((n) => append(edit, n));
      } else edit.innerText = data;
    } else edit.value = data;
    status();
    edit.focus();
  }
  const change = fileMenu(a, path, rich ? 'WRI' : 'TXT', () => (rich ? edit.innerHTML : get()), load, menus);
  edit.oninput = () => {
    change();
    status();
  };
  edit.oncopy = copy;
  edit.oncut = copy;
  edit.focus();
  status();
  a.instructions =
    'Use File to save to the virtual C drive. Cut, Copy and Paste in Edit use Clipboard Viewer. Keyboard clipboard shortcuts use the browser.';
}
function paint(a, path) {
  const canvas = el('canvas', 'drawing');
  canvas.width = 640;
  canvas.height = 400;
  const c = canvas.getContext('2d', { willReadFrequently: true }),
    past = [],
    future = [];
  let ink = '#000000',
    width = 3,
    tool = 'Pen',
    start,
    base,
    prev;
  function clear() {
    c.fillStyle = 'white';
    c.fillRect(0, 0, 640, 400);
  }
  clear();
  const snap = () => c.getImageData(0, 0, 640, 400),
    put = (img) => c.putImageData(img, 0, 0);
  function commit(img) {
    past.push(img);
    if (past.length > 20) past.shift();
    future.length = 0;
    change();
  }
  function step(from, to) {
    if (!from.length) return;
    to.push(snap());
    put(from.pop());
    change();
  }
  const undo = () => step(past, future),
    redo = () => step(future, past);
  a.undo = undo;
  const tools = ['Pen', 'Brush', 'Spray', 'Eraser', 'Fill', 'Line', 'Box', 'Oval', 'Text', 'Pick'];
  const palette = [
    '#000000',
    '#808080',
    '#800000',
    '#808000',
    '#008000',
    '#008080',
    '#000080',
    '#800080',
    '#8c4516',
    '#ff8844',
    '#ffffff',
    '#c0c0c0',
    '#ff0000',
    '#ffff00',
    '#00ff00',
    '#00ffff',
    '#0000ff',
    '#ff00ff',
    '#ffd3b6',
    '#ff7799',
  ];
  const row = toolbar(
    a.body,
    tools.map((name) => [
      name,
      () => {
        tool = name;
        for (const node of row.children) node.classList.toggle('chosen', node.textContent === name);
      },
    ]),
  );
  row.firstChild.classList.add('chosen');
  const holder = el('div', 'canvasHolder fill'),
    swatch = el('input'),
    colors = el('div', 'bar');
  holder.append(canvas);
  a.body.append(holder, colors);
  swatch.type = 'color';
  swatch.oninput = () => (ink = swatch.value);
  const sizes = select(['1 px', '3 px', '6 px', '10 px', '18 px'], (v) => (width = parseInt(v)));
  sizes.value = '3 px';
  colors.append(swatch, sizes);
  for (const color of palette) {
    const button = btn('', () => (ink = swatch.value = color), 'swatch');
    button.style.backgroundColor = color;
    button.title = color;
    colors.append(button);
  }
  function load(data) {
    if (data && !data.startsWith('data:image/png;base64,')) {
      message('Paintbrush', 'Select a picture saved by Paintbrush.');
      return false;
    }
    clear();
    past.length = future.length = 0;
    if (data) {
      const img = new Image();
      img.onload = () => c.drawImage(img, 0, 0);
      img.src = data;
    }
  }
  const change = fileMenu(a, path, 'BMP', () => canvas.toDataURL(), load, {
    Edit: [
      ['Undo', undo, 'Ctrl+Z'],
      ['Redo', redo],
      [
        'Clear',
        () => {
          commit(snap());
          clear();
        },
      ],
      [
        'Invert colors',
        () => {
          commit(snap());
          const image = snap();
          for (let i = 0; i < image.data.length; i++) if (i % 4 !== 3) image.data[i] = 255 - image.data[i];
          put(image);
        },
      ],
    ],
  });
  const point = (e) => {
    const rect = canvas.getBoundingClientRect();
    return [
      Math.floor(((e.clientX - rect.left) * 640) / rect.width),
      Math.floor(((e.clientY - rect.top) * 400) / rect.height),
    ];
  };
  function flood(x, y) {
    const img = snap(),
      data = new Uint32Array(img.data.buffer),
      i = x + y * 640,
      old = data[i];
    const target = parseInt('ff' + ink.slice(5) + ink.slice(3, 5) + ink.slice(1, 3), 16);
    if (old === target || old === undefined) return;
    const todo = [i];
    while (todo.length) {
      const j = todo.pop();
      if (data[j] !== old) continue;
      data[j] = target;
      if (j % 640) todo.push(j - 1);
      if (j % 640 !== 639) todo.push(j + 1);
      todo.push(j - 640, j + 640);
    }
    put(img);
  }
  function draw(e) {
    if (!start) return;
    const [x, y] = point(e),
      [X, Y] = start;
    c.fillStyle = c.strokeStyle = tool === 'Eraser' ? '#ffffff' : ink;
    c.lineWidth = width * (tool === 'Brush' || tool === 'Eraser' ? 3 : 1);
    c.lineJoin = c.lineCap = 'round';
    if (['Oval', 'Box', 'Line'].includes(tool)) put(base);
    c.beginPath();
    if (tool === 'Oval')
      c.ellipse((x + X) / 2, (y + Y) / 2, Math.abs(x - X) / 2, Math.abs(y - Y) / 2, 0, 0, Math.PI * 2);
    else if (tool === 'Box') c.rect(X, Y, x - X, y - Y);
    else if (tool === 'Spray') {
      for (let i = 0; i < 28; i++) {
        const d = Math.random() * width * 3,
          r = Math.random() * 7;
        c.fillRect(x + Math.sin(r) * d, y + Math.cos(r) * d, 1, 1);
      }
    } else {
      c.moveTo(...(tool === 'Line' ? start : prev));
      c.lineTo(x + 0.01, y + 0.01);
    }
    c.stroke();
    prev = [x, y];
  }
  canvas.onpointerdown = async (e) => {
    const [x, y] = point(e);
    if (tool === 'Pick') {
      ink = swatch.value =
        '#' +
        Array.from(c.getImageData(x, y, 1, 1).data.slice(0, 3), (v) => v.toString(16).padStart(2, '0')).join(
          '',
        );
      return;
    }
    if (tool === 'Text') {
      const str = await ask('Text', '', 'Paintbrush');
      if (str) {
        commit(snap());
        c.fillStyle = ink;
        c.font = 14 + width * 3 + 'px Arial';
        c.fillText(str, x, y);
      }
      return;
    }
    base = snap();
    commit(base);
    if (tool === 'Fill') return flood(x, y);
    start = prev = [x, y];
    canvas.setPointerCapture(e.pointerId);
    draw(e);
  };
  canvas.onpointermove = draw;
  canvas.onlostpointercapture = () => (start = null);
  a.instructions =
    'Choose a tool, colour and stroke width, then draw on the canvas. Use Pick to sample colours. Save a virtual bitmap with File. Export downloads a PNG.';
}
export const editors = {
  write: [765, 590, textEditor],
  notepad: [645, 445, textEditor],
  paint: [825, 635, paint],
  read: [
    565,
    500,
    (a) => {
      a.body.append(el('div', 'sheet fill prose', readme));
    },
  ],
};
