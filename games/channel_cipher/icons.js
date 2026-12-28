// Crisp inline SVG icon helpers for HUD, map modes, hotspots, and dialogs.

const PATHS = {
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3.6"/>',
  play: '<path d="M6 4L20 12L6 20Z" fill="currentColor"/>',
  lens: '<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 9q0-2 3-2"/>',
  uv: '<path d="M3 4h9l-1 6-2 2v9H6v-9l-2-2zM15 3l4-2m-4 5h7m-7 3 4 2"/>',
  camera: '<path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/>',
  ear: '<path d="M4 12a8 8 0 1 1 16 0M4 12h4v8H4zM16 12h4v8h-4zM12 10v6"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><path d="m9 9 8-2-2 8-8 2zM9 9l6 6"/>',
  hook: '<path d="M12 3v13q0 5-5 5t-4-8l3 3M9 3h6M15 10l4-5 3 5m-3-5v14"/>',

  map: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Zm6-2.5v13.5m6-11v13.5"/>',
  eye: '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.8"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M8 7h8M8 11h6"/>',
  passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 16.5h7"/>',
  spark: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z"/>',
  done: '<path d="m5 12.5 4.2 4.2L19 7"/>',
  hint: '<path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1 1.2 1 2.1h5c0-.9.3-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m2.8-9.8a9 9 0 0 1 0 12.6"/>',
  muted: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6m0-6-5 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8.5 14.5h.01M15.5 14.5h.01M8 21l2-4m6 4-2-4"/>',
  bus: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 10h16M7.5 14h.01M16.5 14h.01M7 17v3m10-3v3"/>',
  boat: '<path d="M4 14l2 5h12l2-5-8-3-8 3Z"/><path d="M7 12V7h10v5M10 7V4h4v3"/>',
  walk: '<circle cx="12" cy="4.5" r="2"/><path d="M9 21l2.2-6.5L14 17v4m-5.5-9.5L11 9l3.5 1.5L17 9"/>',
  taxi: '<path d="M5 11l2-4h10l2 4v6H5v-6Z"/><path d="M9 7V5h6v2M7.5 14h.01M16.5 14h.01M6 17v2m12-2v2"/>',
  puzzle: '<path d="M9 4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 1-4 0H5v-4a2 2 0 1 1 0-4V4h4Z"/>',
  trivia: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.3m0 3h.01"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/>',
  trophy: '<path d="M8 21h8m-4-4v4M6 4h12v4a6 6 0 0 1-12 0V4Z"/><path d="M6 6H3.5A1.5 1.5 0 0 0 2 7.5 3.5 3.5 0 0 0 5.5 11H6m12-5h2.5A1.5 1.5 0 0 1 22 7.5a3.5 3.5 0 0 1-3.5 3.5H18"/>',
  sleep: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
};

export function icon(name, cls = 'ic') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name] || PATHS.spark}</svg>`;
}
