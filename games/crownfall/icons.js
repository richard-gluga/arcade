const paths = {
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  left: 'M5 11a8 8 0 1 1 2 7M5 4v7h7',
  right: 'M19 11a8 8 0 1 0-2 7M19 4v7h-7',
  book: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M5 8l4 1m6 0 4-1',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  silent: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  settings:
    'M10 2h4l.8 2.8 2 .9 2.6-1.2 2.1 3.6-2 2v3.8l2 2-2.1 3.6-2.6-1.2-2 .9L14 22h-4l-.8-2.8-2-.9-2.6 1.2-2.1-3.6 2-2v-3.8l-2-2 2.1-3.6 2.6 1.2 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
  cup: 'M6 3h12v7a6 6 0 0 1-12 0zM6 5H2q0 7 4 7m12-7h4q0 7-4 7m-6 4v5m-5 0h10',
  pause: 'M6 4h3v16H6zM15 4h3v16h-3z',
  close: 'M5 5l14 14m0-14L5 19',
  check: 'M4 12l5 5L20 6',
  zoom: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  undo: 'M9 4 2 11l7 7m-6-7h12q6 0 6 7v1',
  shield: 'M3 4l9-2 9 2v6q0 7-9 12-9-5-9-12zM12 3v18',
  swords:
    'M2 2l5 1 11 12-3 3L3 7zM13 20l7-7m-3 4 5 5M2 22l5-5m-3-4 7 7m-5-5 3-3m3-3 5-6 5-1-1 5-6 5m-3 3-3 3',
  castle: 'M3 21V7h3v3h3V3h2v2h2V3h2v7h3V7h3v14h-7v-4a2 2 0 1 0-4 0v4z',
  flag: 'M5 22V3q4-2 8 0t8 0v10q-4 2-8 0t-8 0',
  target: 'M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M12 1v7m0 8v7M1 12h7m8 0h7',
};
export function icon(id) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
    (id === 'pause' ? 'currentColor' : 'none') +
    '" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="' +
    paths[id] +
    '"/></svg>'
  );
}

const heraldry = {
  crown:
    '<path fill="#be762a" stroke="#ffe0a6" d="M2 8l5.5 5 4.5-10 4.5 10L22 8l-2 10H4z"/><path fill="#ffedb1" d="M2 8l6 6 4-11 4 11 6-6-3 9H5z"/><path fill="#a26029" d="M9 15l3-5 3 5-3 3z"/><path stroke="#f6bb61" stroke-width="2" d="M4 20h16"/><path stroke="#fff5b5" stroke-width="2.8" stroke-linecap="round" d="M2 8h0M12 3h0M22 8h0"/>',
  coin: '<circle cx="12" cy="12" r="10" fill="#edaf38" stroke="#fff0a3" stroke-width="1.5"/><circle cx="12" cy="12" r="7.5" stroke="#a35e20" fill="none"/><path fill="#ffefae" d="M12 5l4 7-4 7-4-7z"/>',
  heart:
    '<path fill="#e34843" stroke="#ffac89" stroke-width="1.5" d="M12 21C-10 8 8-2 12 7c4-9 22 1 0 14Z"/><path fill="#ffafa8" d="M5 10Q6 4 10 8Q7 8 5 12"/>',
  lore: '<path fill="#a379ed" stroke="#ffdfef" stroke-width="1.4" d="M12 2l8 12-8 8-8-8z"/><path fill="#fad5ff" d="M12 2l-2 12H4z"/><path fill="#864edc" d="M12 22l-2-8h10z"/>',
};
export function jewel(id) {
  return '<svg aria-hidden="true" class="emblem ' + id + '" viewBox="0 0 24 24">' + heraldry[id] + '</svg>';
}
