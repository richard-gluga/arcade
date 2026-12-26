import { env, el, btn, toolbar, select, message } from './ui.js';
import { read, doc, saveAs, choose, programs, names } from './disk.js';
import { listen, quiet } from './audio.js';
function recorder(a, path) {
  let sequence = [],
    recording = false;
  const display = el('div', 'sheet fill prose');
  function refresh() {
    display.textContent =
      (recording ? 'Recording launches…' : 'Program macro') +
      '\n' +
      sequence.map((id) => names[id]).join(' → ');
  }
  function stop() {
    recording = false;
    env.record = null;
    refresh();
  }
  a.open = (p) => {
    try {
      sequence = JSON.parse(read(p))
        .filter((id) => programs.includes(id) && id !== 'recorder')
        .slice(0, 20);
      stop();
    } catch {
      message(a.title, 'Cannot read this macro.');
    }
  };
  toolbar(a.body, [
    [
      'Record',
      () => {
        sequence = [];
        recording = true;
        env.record = (id) => {
          sequence.push(id);
          refresh();
          if (sequence.length >= 20) stop();
        };
        refresh();
      },
    ],
    ['Stop', stop],
    [
      'Play',
      () => {
        stop();
        for (const id of sequence) env.launch(id);
      },
    ],
    ['Save', () => saveAs(doc + '\\LAUNCH.MAC', JSON.stringify(sequence), a.title)],
    [
      'Open',
      async () => {
        const p = await choose(a.title, (f) => f.endsWith('.MAC'));
        if (p) a.open(p);
      },
    ],
  ]);
  a.body.append(display);
  a.dispose = stop;
  refresh();
  if (path) a.open(path);
  a.instructions =
    'Record a sequence of newly launched programs. This utility never records typing. Press Stop, then save a macro or play it back.';
}
function audio(a, path) {
  const input = el('input'),
    player = el('audio'),
    status = el('div', 'footer'),
    box = el('div', 'stack');
  let stream, rec, timer, objectUrl;
  input.type = 'file';
  input.accept = 'audio/*';
  player.controls = true;
  player.style.width = '100%';
  const unlisten = listen(player);
  player.onplay = () => quiet('media-' + a.id, false);
  function load(value, label) {
    player.src = value;
    status.textContent = label;
  }
  a.open = (p) => {
    const value = read(p);
    if (/^data:audio\//.test(value)) load(value, p);
    else message(a.title, 'Choose a sound recorded here.');
  };
  input.onchange = () => {
    const file = input.files[0];
    if (file) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = URL.createObjectURL(file);
      load(objectUrl, file.name);
    }
  };
  const browse = async () => {
    const file = await choose(a.title, (p) => /\.(WEBM|WAV)$/.test(p));
    if (file) a.open(file);
  };
  const stop = () => {
    clearTimeout(timer);
    if (rec?.state === 'recording') rec.stop();
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
  };
  async function record() {
    if (stream) return;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!a.root.isConnected) return stop();
      rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => {
        if (!a.root.isConnected) return;
        const reader = new FileReader();
        reader.onload = () => load(reader.result, 'Recorded sound');
        reader.readAsDataURL(e.data);
      };
      player.pause();
      rec.start();
      status.textContent = 'Recording… (30 second limit)';
      timer = setTimeout(stop, 30000);
    } catch {
      stop();
      message(a.title, 'Recording requires a supported microphone and browser permission.');
    }
  }
  box.append(player, 'Open local audio', input);
  const actions = [
    ['Open…', browse],
    [
      'Stop',
      () => {
        stop();
        player.pause();
        player.currentTime = 0;
      },
    ],
    [
      'Loop',
      (e) => {
        player.loop = !player.loop;
        e.target.classList.toggle('chosen', player.loop);
      },
    ],
  ];
  if (a.id === 'sound')
    actions.push(
      ['Record', record],
      [
        'Save…',
        () =>
          player.src.startsWith('data:audio/')
            ? saveAs(doc + '\\SOUND.WEBM', player.src, a.title)
            : message(a.title, 'Record a sound first.'),
      ],
    );
  toolbar(box, actions);
  a.body.append(box, status);
  status.textContent = 'Ready';
  a.dispose = () => {
    stop();
    unlisten();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  };
  if (path) a.open(path);
}
export const media = { recorder: [480, 310, recorder], media: [475, 290, audio], sound: [505, 300, audio] };
