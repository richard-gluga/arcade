const paths = {
  scope: 'M12 1v6m0 10v6M1 12h6m10 0h6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M13 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  ice: 'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4m15 8-4 2 1 4M6 19l1-4-4-2m15-8-1 4 4 2',
  wing: 'M2 4l10 5 10-5-3 9-7 6-7-6zM2 4l10 15L22 4',
  tools: 'M14 7l5-5a7 7 0 0 0-8 9l-9 8 3 3 9-8a7 7 0 0 0 8-8l-5 4z',
  play: 'M6 3l14 9L6 21z',
  book: 'M12 6C9 4 6 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2v15',
  cup: 'M6 3h12v6a6 6 0 0 1-12 0zM6 6H2c0 4 1 6 5 6m11-6h4q0 6-5 6M12 16v5M7 21h10',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14',
  silent: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  settings:
    'M10 2h4l1 3 3-1 3 3-1 3 2 1v3l-3 1 1 3-3 3-3-1-1 2h-3l-1-3-3 1-3-3 1-3-2-1v-3l3-1-1-3 3-3 3 1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  pause: 'M6 4h4v16H6zM15 4h4v16h-4z',
  close: 'M5 5l14 14M19 5L5 19',
  star: 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  coin: 'M12 2l9 5v10l-9 5-9-5V7zM12 8l4 4-4 4-4-4z',
  shield: 'M12 2l9 4v6q0 5-9 10-9-5-9-10V6z',
  burst: 'M14 1L3 14h8l-1 9 11-13h-8z',
  fire: 'M13 2c5 7-1 10 4 10l2-4q8 13-7 14Q-2 20 6 8l2 4z',
  gem: 'M12 2l7 10-7 10-7-10z',
};
export function icon(name) {
  return (
    '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="' +
    (['burst', 'play', 'pause', 'star', 'gem'].includes(name) ? 'currentColor' : 'none') +
    '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    paths[name] +
    '"/></svg>'
  );
}
