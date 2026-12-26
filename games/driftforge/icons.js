const icons = {
  crosshair:
    '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/>',
  credit:
    '<path d="M12 1.8 21 7v10l-9 5.2L3 17V7Z"/><path d="M16 9.5 12 7l-4.5 2.6v4.8L12 17l4-2.5" stroke-width="2.6"/>',
  box: '<path d="M12 2 22 7.5V17L12 22 2 17V7.5ZM2 7.5 12 13l10-5.5M12 13v9M7 5l10 5.2v3.3"/>',
  sound: '<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
  muted: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
  pause: '<path stroke-width="4" d="M8.3 5v14M15.7 5v14"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2.3c-2 1.6-2 1-2 3m0 2.6v.2"/>',
  contract: '<path d="m3 9 9-7 9 7v8l-9 5-9-5zM7.5 12l3 3 6-6"/>',
  galaxy:
    '<circle cx="12" cy="12" r="7.6"/><path d="M5 11c-3.1 2.9-4.1 5.4-3.2 6.4 1.5 2 7.4.6 13.1-2.8s9.2-7.6 7.7-9.3c-.8-1-3.1-.9-5.9.1"/>',
  ship: '<path d="M12 2 2 21l10-5 10 5zM12 16V9"/><path d="m10 20 2 2 2-2"/>',
  market: '<path d="M3 20h18M5 16v-3m6 3v-6m6 6V9M3 9l6-5 5 2 7-4m-5 0h5v5"/>',
  scan: '<path d="M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M2 12h20"/><circle cx="12" cy="12" r="4.5"/>',
  laser: '<path d="M2 19l11-9 1 1-9 11zM13 5l-2-3m7 4 2-3m0 7 3-1m-5 5 3 3m-8-1-1 4M9 8 4 7"/>',
  jet: '<path d="M4 19l8-6 8 6M4 12l8-6 8 6"/>',
  crystal: '<path d="m12 2 8 6-3 10-5 4-5-4L4 8zM12 2l4 6-4 14L8 8zM4 8h16"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  pin: '<path d="M20 10q0 4-8 12Q4 14 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  mouse: '<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  trophy: '<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H2q0 7 5 7m10-7h5q0 7-5 7m-5 3v5m-5 1h10"/>',
  arrow: '<path d="M3 12h17M14 6l6 6-6 6"/>',
  signal:
    '<circle cx="12" cy="12" r="3"/><path d="M7 7a7 7 0 0 0 0 10m10 0a7 7 0 0 0 0-10M4 4a11 11 0 0 0 0 16m16 0a11 11 0 0 0 0-16"/>',
};
export const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
