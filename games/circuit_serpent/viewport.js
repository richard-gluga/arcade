// Both renderers and every input device share this orientation. A portrait
// arena turns clockwise; steering always follows the direction on the screen.
export const portrait = (width, height) => height > width;
export const worldDirection = (direction, width, height) => portrait(width, height) ? (direction + 3) % 4 : direction;

export function safeInsets() {
  const style = getComputedStyle(document.documentElement);
  return Object.fromEntries(['top', 'right', 'bottom', 'left'].map(side => [side, parseFloat(style.getPropertyValue('--safe-' + side)) || 0]));
}

export function arenaView(width, height, guiding = false, insets = {}) {
  const tall = portrait(width, height), short = height <= 550;
  const top = Math.max(short ? 58 : 88, (insets.top || 0) + (short ? 48 : 70)) + (guiding ? short ? 64 : 100 : 0);
  const bottom = Math.max(tall ? 172 : short ? 76 : 104, (insets.bottom || 0) + (tall ? 150 : short ? 66 : 84));
  const side = Math.max(width < 650 ? 12 : 24, insets.left || 0, insets.right || 0);
  return { portrait: tall, top, bottom, side, width: Math.max(1, width - side * 2), height: Math.max(1, height - top - bottom) };
}
