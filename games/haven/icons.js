const paths = {
  play: 'M7 4l13 8-13 8Z',
  pause: 'M8 5v14M16 5v14',
  rain: 'M5 15a4 4 0 0 1-.1-8A6.6 6.6 0 0 1 17.4 6a4.5 4.5 0 0 1 .8 9H7M7 18l-1 3m6-3-1 3m6-3-1 3',
  storm: 'M6 14a4 4 0 1 1-1-8A6.5 6.5 0 0 1 17.5 6 4.5 4.5 0 0 1 18 15M13 10l-5 7h4l-1 5 6-8h-5z',
  snow: 'M12 2v20M4 7l16 10M4 17 20 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1 0-4M4 14l4 1 0 4M20 10l-4-1 0-4M20 14l-4 1 0 4',
  wind: 'M2 8h10a3 3 0 1 0-3-3M5 12h14a3 3 0 1 0-2.6-4.5M2 16h11a3 3 0 1 1-3 3',
  mist: 'M7 5h12M3 10h12M9 15h12M4 20h13',
  rainbow: 'M2 18a10 10 0 0 1 20 0M5 18a7 7 0 0 1 14 0M8 18a4 4 0 0 1 8 0',
  people:
    'M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM1 21v-2a7 6 0 0 1 14 0v2M16 5a3.5 3.5 0 0 1 0 7M17 14q6 0 6 6v1',
  magnet: 'M4 4h5v10a3 3 0 0 0 6 0V4h5v10a8 8 0 1 1-16 0z M4 9h5m6 0h5',
  drop: 'M12 3v12m-5-5 5 5 5-5M3 19h18',
  house: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1z M1 12 12 2l11 10',
  sofa: 'M5 10V7q0-3 3-3h8q3 0 3 3v3 M5 20v-2m14 2v-2 M7 14v-2a2.5 2.5 0 0 0-5 0v4q0 2 2 2h16q2 0 2-2v-4a2.5 2.5 0 0 0-5 0v2z',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  right: 'm9 5 7 7-7 7',
  left: 'm15 5-7 7 7 7',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
  moon: 'M21 14A9 9 0 1 1 10 3a8 8 0 0 0 11 11Z',
  camera: 'M5 7h2l2-3h6l2 3h2q3 0 3 3v7q0 3-3 3H5q-3 0-3-3v-7q0-3 3-3 M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  settings:
    'M10 2h4l.7 2.5 2.3 1.3 2.6-.6 2 3.5-1.9 2v2.6l1.9 2-2 3.5-2.6-.6-2.3 1.3L14 22h-4l-.7-2.5L7 18.2l-2.6.6-2-3.5 1.9-2v-2.6l-1.9-2 2-3.5 2.6.6 2.3-1.3z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
  select: 'M4 3 21 11 14 13 11 21Z',
  pan: 'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
  paint: 'M4 3h14v7H4z M18 6h3v7h-9v3M10 16h4v6h-4z',
  erase: 'm3 13 10-10q1-1 2 0l6 6q1 1 0 2L11 21H9l-6-6q-1-1 0-2M7 9l8 8M10 21h11',
  undo: 'M8 5 3 10l5 5M3 10h11c5 0 7 3.5 7 8.5',
  redo: 'm16 5 5 5-5 5m5-5H10c-5 0-7 3.5-7 8.5',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  focus:
    'M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  grid: 'M3 3h18v18H3z M9 3v18M15 3v18M3 9h18M3 15h18',
  layers: 'm2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  heart: 'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6z',
  close: 'm6 6 12 12M6 18 18 6',
  check: 'm4 12 5 5L20 6',
  cloud: 'M6 18a4 4 0 0 1-.6-8A6.7 6.7 0 0 1 18.6 9a4.6 4.6 0 0 1-.6 9M8 13l3 3 5-5',
  copy: 'M9 9h12v12H9z M5 15H3V3h12v2',
  rotate: 'M20 9a8 8 0 1 0-.5 7M20 4v5h-5',
  adjust: 'M4 6h4m4 0h8M4 12h9m4 0h3M4 18h2m4 0h10M8 4h4v4H8zM13 10h4v4h-4zM6 16h4v4H6z',
  bin: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  save: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3v.2',
  plan: 'M3 3h18v18H3zM3 11h9V3m0 18v-6h9',
  eye: 'M2 12Q12-3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  leaf: 'M4 16C3 7 9 6 20 3c1 12-4 18-13 16M3 22l12-12',
};
export const icon = (name, size = 21) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85"><path d="${paths[name]}"/></svg>`;
const drawings = {
  Build:
    '<path fill="#d79559" d="m3 24 13-13 4 4L7 28q-5 1-4-4Z"/><path fill="#78918b" d="m10 7 5-5q6-1 12 5l3 5-7-3-3 3 2 3-5 5-8-8-3-1-1-3 3-3Z"/><path d="m15 3 2 4m-6 4 8 7"/>',
  Furnish:
    '<rect x="5" y="6" width="22" height="16" rx="5" fill="#e4a473"/><path fill="#f9c28d" d="M16 7v10M5 16h22v8H5z"/><path fill="#d88c5f" d="M8 20v-4a3 3 0 0 0-6 0v6q0 3 4 3h20q4 0 4-3v-6a3 3 0 0 0-6 0v4Z"/><path d="M6 25v3m20-3v3"/>',
  Decor:
    '<path fill="#f6c464" d="M10 4h12l5 15H5Z"/><path d="M16 19v9M9 28h14M22 20v4"/><circle fill="#da824e" cx="22" cy="24" r="1.5"/><path stroke="#fff0ba" d="m12 8-2 8"/>',
  Garden:
    '<path d="M16 28V15" stroke="#855e3e" stroke-width="3"/><path fill="#89af58" d="M3 17q-1-6 5-8Q9 2 16 2q6 0 8 7 6 2 5 8-1 7-10 5l-3-2q-10 6-13-3Z"/><path fill="none" d="M16 28V11m0 7-6-4m6 3 6-5"/>',
  Luxury:
    '<path fill="#f6bc63" d="M2 12 9 4h14l7 8-14 16Z"/><path fill="#ffe6a7" d="m2 12 7-8 7 8 7-8 7 8Z"/><path d="M2 12h28M9 4l7 24 7-24"/>',
  Landscape:
    '<path fill="#9ebf85" d="M2 24 13 5l12 19Z"/><path fill="#fcf7df" d="M8 14 13 5l6 10-4-1-2 2Z"/><path fill="#6b9a70" d="m13 24 10-14 8 14Z"/><path fill="#c5db87" d="M2 23q9-5 28 2v3H2Z"/>',
};
export const illustration = (cat) =>
  `<svg class="art" aria-hidden="true" width="27" height="27" viewBox="0 0 32 32" stroke="#495748" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none">${drawings[cat]}</svg>`;
export const mark = `<svg aria-hidden="true" width="43" height="43" viewBox="0 0 50 50" stroke="#345c49" stroke-width="2.35" stroke-linejoin="round" stroke-linecap="round"><path fill="#e1a364" d="M31 10h6v13h-6z"/><path fill="#ffe9c6" d="M10 25 25 11 40 25v17H10z"/><path fill="#dc7751" d="m5 24 20-19 20 19-3 3L25 12 8 27z"/><path fill="#609275" d="M20 42V32a5 5 0 0 1 10 0v10Z"/><path fill="#87a450" d="M15 42H5q-6-13 4-10 3-7 7 1Zm19 0h10q5-11-1-10-2-9-9-2Z"/><path d="M3 43h44"/><circle fill="#ffc76c" cx="25" cy="21" r="2.4"/></svg>`;
