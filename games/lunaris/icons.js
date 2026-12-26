const shapes = {
  suit: 'M4 13V10a8 8 0 0 1 16 0v3m-16-4H2v6h3l3 4h8l3-4h3V9h-2M6 12a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM9 11l2-1M7 22h10',
  door: 'M12 3h8v18h-8M2 12h13m-5-5 5 5-5 5',
  car: 'M4 16H2v-5l3-1 3-6h8l3 6 3 1v5h-2M5 10h14M12 4v6M9 16h6M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  corridors: 'M3 8h5v8H3zM16 3h5v6h-5zM16 15h5v6h-5zM8 12h4V6h4m-4 6v6h4',
  rotate: 'M20 4v6h-6M20 10a8.3 8.3 0 1 0-.8 7M12 9v4l3 2',
  magnet: 'M3 4h6v9a3 3 0 0 0 6 0V4h6v9a9 9 0 0 1-18 0ZM3 9h6m6 0h6',
  power: 'M14 2 4 14h7l-1 8 10-13h-7z',
  alloy: 'm2 10 4-6h12l4 6-10 5zM2 10v5l10 6 10-6v-5M12 15v6M6 4l6 5 6-5M12 9v6',
  ice: 'm12 2 8 6-2 10-6 4-7-5-1-9zM4 8l8 3 8-3M12 11v11M9 3 7 9l1 10',
  gas: 'M7 6c-4 0-6 6-3 9m5 4h8a5 5 0 0 0 1-10 6.2 6.2 0 0 0-12-1m3 6a3 3 0 0 0-3 3 3 3 0 0 0 3 3m3-5a2 2 0 1 1 2-3',
  crew: 'M14 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M8 11a4 4 0 1 1 0-8 4 4 0 1 1 0 8Zm8-8a4 4 0 0 1 0 8m2 3a5 5 0 0 1 4 5v2',
  science: 'M8 2h8M10 2v7l-7 10q-1 2 2 2h14q3 0 2-2L14 9V2M7 14h10M11 17h.2',
  arrow: 'm9 5 7 7-7 7',
  close: 'm6 6 12 12M6 18 18 6',
  down: 'm5 9 7 7 7-7',
  build: 'm12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  cargo: 'm3 7 4-4h10l4 4v13H3zM3 8h18M9 8v5h6V8M7 17h3',
  colony: 'M2 21h20M4 21v-9h5v9M9 12V4h7v17m0-11h4v11M12 8h1m-1 4h1m-1 4h1M6 12V9M18 10V7',
  launch:
    'M8 15c1-7 7-13 14-13 0 7-6 13-13 14Zm0-3H2l4-4 5-1m1 9v6l4-4 1-5M6 17q-4 0-4 5 5-1 5-4M16 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z',
  focus: 'M2 12h4m12 0h4M12 2v4m0 12v4M12 4a8 8 0 1 0 .1 0M12 11a1 1 0 1 0 .1 0',
  goal: 'M21 10a9 9 0 1 1-7-7M17 12a5 5 0 1 1-5-5M12 12l8-8M16 8V5l4-3v3h3l-4 3z',
  pause: 'M8 5v14m8-14v14',
  play: 'm6 4 13 8-13 8z',
  settings:
    'm10 2-.7 2.5-2.1 1.2L4.7 5 2.6 9l1.9 1.7v2.6L2.6 15l2.1 4 2.5-.7 2.1 1.2L10 22h4l.7-2.5 2.1-1.2 2.5.7 2.1-4-1.9-1.7v-2.6L21.4 9l-2.1-4-2.5.7-2.1-1.2L14 2zM12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8',
  map: 'm2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15',
  scan: 'M12 12 22 3m-2 9a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4',
  back: 'M21 12H3m7-7-7 7 7 7',
  check: 'm4 12 5 5L20 6',
  time: 'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
  ammo: 'M12 2Q6 6 7 17h10Q18 6 12 2M6 21h12M8 11h8',
};
export function icon(name) {
  return (
    '<svg class="icon ' +
    name +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
    (name === 'pause' ? 3.6 : 1.85) +
    '" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' +
    shapes[name] +
    '"/></svg>'
  );
}
