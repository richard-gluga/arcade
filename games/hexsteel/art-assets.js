// Local, original artwork. Atlas cells are padded to avoid texture bleeding.
export const artwork = {};
export let artRevision = 0;
const files = ['covenant', 'dominion', 'environment', 'sundering', 'arena', 'materials'];
export const artReady = Promise.all(files.map(name => new Promise(resolve => {
  const img = new Image();
  img.onload = () => { artwork[name] = img; artRevision++; resolve(true); };
  img.onerror = () => resolve(false); // A failed decorative download never blocks a battle.
  img.src = new URL(`./assets/art/${name}.webp`, import.meta.url).href;
})));
export function sprite(c, name, index, x, y, width, height = width) {
  const img = artwork[name];
  if (!img || !Number.isInteger(index) || index < 0) return false;
  const cols = name === 'environment' ? 4 : 6;
  c.drawImage(img, index % cols * 256, Math.floor(index / cols) * 256, 256, 256,
    x - width / 2, y - height / 2, width, height);
  return true;
}
export function cover(c, img, x, y, w, h) {
  if (!img) return;
  const scale = Math.max(w / img.width, h / img.height), sw = w / scale, sh = h / scale;
  c.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}
