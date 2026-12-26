export const liveries = {
  Azure: ['#204687', '#4da4da', '#97e4ff', '#ff4147'],
  Crimson: ['#a12034', '#fe594c', '#ffc264', '#ffcb33'],
  Ivy: ['#10614b', '#4bb655', '#b6f186', '#4ee5ce'],
  Amethyst: ['#57228b', '#a164dd', '#f4b7ff', '#ed76e8'],
};
const colorsKey = 'crownfall:colors:v1';
export let livery = 'Azure';
try {
  const name = localStorage.getItem(colorsKey);
  if (Object.hasOwn(liveries, name)) livery = name;
} catch {}
export function recolor(name) {
  if (!Object.hasOwn(liveries, name)) return;
  livery = name;
  try {
    localStorage.setItem(colorsKey, livery);
  } catch {}
}
export const sprite = (kind) => '<img class="sprite" alt="" src="assets/models/' + kind + '.webp">';
