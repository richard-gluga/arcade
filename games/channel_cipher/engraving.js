// Small engraved motifs in local SVG coordinates. Never depend on the OS
// choosing a text or emoji face for a game token.
const cuts = {
  '✦': 'M0 -21 Q3 -4 20 0 Q3 4 0 21 Q-3 4 -20 0 Q-3 -4 0 -21Z',
  '✧': 'M0 -21L6 -7L18 0L6 7L0 21L-6 7L-18 0L-6 -7ZM0 -12L-8 0L0 12L8 0Z',
  '☾': 'M9 -18A19 19 0 1 0 15 13A18 18 0 0 1 9 -18ZM10 -10L12 -5L17 -4L12 -2L11 3L9 -2L4 -3L9 -5Z',
  '♜': 'M-16 -18H-9V-12H-4V-18H4V-12H9V-18H16V-6L11 -2L13 12H-13L-11 -2L-16 -6ZM-4 9H4V2A4 4 0 0 0 -4 2ZM-16 14H16V19H-16Z',
  '☀': 'M10 0A10 10 0 1 1 -10 0A10 10 0 1 1 10 0ZM-3 -13L0 -22L3 -13ZM-3 13L0 22L3 13ZM13 -3L22 0L13 3ZM-13 -3L-22 0L-13 3ZM7 -11L15 -15L11 -7ZM-7 -11L-15 -15L-11 -7ZM7 11L15 15L11 7ZM-7 11L-15 15L-11 7Z',
  '⚓': 'M-3 -9A7 7 0 1 1 3 -9V-6H12V-2H3V14Q12 12 14 5L10 6L17 -2L21 9L17 7Q14 17 0 21Q-14 17 -17 7L-21 9L-17 -2L-10 6L-14 5Q-12 12 -3 14V-2H-12V-6H-3ZM3 -15A3 3 0 1 0 -3 -15A3 3 0 1 0 3 -15Z',
  '♛': 'M-20 -10L-10 0L0 -16L10 0L20 -10L14 11H-14ZM-14 14H14V18H-14ZM0 -6L-4 2L0 7L4 2ZM3 -18A3 3 0 1 0 -3 -18A3 3 0 1 0 3 -18ZM-17 -12A3 3 0 1 0 -23 -12A3 3 0 1 0 -17 -12ZM23 -12A3 3 0 1 0 17 -12A3 3 0 1 0 23 -12Z',
  '◆': 'M0 -21L19 0L0 21L-19 0Z',
  '★': 'M0 -21L6 -7L21 -6L10 5L13 20L0 12L-13 20L-10 5L-21 -6L-6 -7Z',
};
export function stamp(mark, x, y, size, color = '#ffde8c') {
  const d = cuts[mark];
  if (!d) return '';
  return `<g transform="translate(${x} ${y}) scale(${size / 46})" fill-rule="evenodd"><path d="${d}" transform="translate(0 1.8)" fill="#100e1b" opacity=".68"/><path d="${d}" fill="${color}"/></g>`;
}
export const finish = `
<linearGradient id="spine" x2="1" y2="0">
 <stop stop-color="#130717" stop-opacity=".8"/><stop offset=".085" stop-color="#241122" stop-opacity=".2"/>
 <stop offset=".17" stop-color="#fff0ba" stop-opacity=".25"/><stop offset=".38" stop-color="#fff0ba" stop-opacity=".04"/>
 <stop offset=".76" stop-color="#130517" stop-opacity=".27"/><stop offset=".95" stop-color="#130517" stop-opacity=".65"/><stop offset="1" stop-color="#e5a561" stop-opacity=".28"/>
</linearGradient>
<linearGradient id="leaf" x1="0" x2="0" y2="1">
 <stop stop-color="#fff7cb"/><stop offset=".28" stop-color="#e6b566"/><stop offset=".72" stop-color="#a36327"/><stop offset="1" stop-color="#ffe29d"/>
</linearGradient>
<linearGradient id="varnish" x1="0" x2=".24" y2="1">
 <stop stop-color="#934d29"/><stop offset=".23" stop-color="#5c2b24"/><stop offset=".67" stop-color="#381d21"/><stop offset="1" stop-color="#71321c"/>
</linearGradient>
<pattern id="brocade" width="20" height="22" patternUnits="userSpaceOnUse">
 <path fill="none" stroke="#f8dba1" stroke-opacity=".13" d="M0 11Q10 10 10 0Q10 10 20 11Q10 12 10 22Q10 12 0 11"/>
 <circle cx="10" cy="11" r="1.2" fill="#ffdb94" opacity=".21"/>
</pattern>
<pattern id="oak" width="161" height="14" patternUnits="userSpaceOnUse">
 <path fill="none" stroke="#1e0e15" stroke-opacity=".32" d="M0 1Q126 8 161 1M0 4Q61 11 102 6T161 4M0 10Q24 12 73 10T161 10"/>
 <path fill="none" stroke="#e8905e" stroke-opacity=".14" d="M0 12Q90 14 161 12"/>
</pattern>
<radialGradient id="jade" cx=".35" cy=".22" r=".8">
 <stop stop-color="#e2ffeb"/><stop offset=".29" stop-color="#61fcd5"/><stop offset=".82" stop-color="#0a867f"/><stop offset="1" stop-color="#144448"/>
</radialGradient>
<path id="etched-corner" d="M0 35V0H35 M6 25V6H25 M1 17Q19 18 18 1M6 6L25 25M25 25Q10 24 12 35M25 25Q24 10 35 12" stroke="#e9bd74" stroke-width="1.4" fill="none"/>
`;
export function rivet(x, y, r = 4) {
  return `<g transform="translate(${x} ${y})"><circle r="${r + 1}" fill="#160f19"/><circle r="${r}" fill="url(#leaf)"/><path d="M${-r * 0.57} ${r * 0.57}L${r * 0.57} ${-r * 0.57}" stroke="#643623" stroke-width="1.3"/></g>`;
}
export function corners(x, y, w, h, scale = 1) {
  return [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ]
    .map(
      ([a, b, k, l]) =>
        `<use href="#etched-corner" transform="translate(${a} ${b}) scale(${scale * k} ${scale * l})"/>`,
    )
    .join('');
}
