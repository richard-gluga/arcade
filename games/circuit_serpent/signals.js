// A share link contains a starting seed and a score to chase, never progress.
const adjectives = ['Velvet', 'Electric', 'Midnight', 'Cosmic', 'Acid', 'Chrome', 'Ghost', 'Liquid', 'Laser', 'Ultraviolet', 'Turbo', 'Disco', 'Neon', 'Afterhours', 'Digital', 'Wild'];
const nouns = ['Afterlife', 'Fever', 'Voltage', 'Mirage', 'Daydream', 'Ritual', 'Heartbeat', 'Rebellion', 'Serenade', 'Static', 'Paradise', 'Trouble', 'Echo', 'Alchemy', 'Pulse', 'Escape'];
export function mixName(seed) { return `${adjectives[(seed >>> 8) % adjectives.length]} ${nouns[(seed >>> 16) % nouns.length]} / ${seed.toString(36).toUpperCase()}`; }
export function dailySignal(date = new Date()) {
  const day = date.toISOString().slice(0, 10); let seed = 2166136261;
  for (const char of 'serpent:mixtape:v1:' + day) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619) >>> 0;
  return { mode: 'circuit', seed, target: 0, source: 'daily', day };
}
export function freshSignal(mode = 'circuit') { const value = new Uint32Array(1); crypto.getRandomValues(value); return { mode, seed: value[0], target: 0, source: 'shuffle' }; }
export function parseSignal(hash) {
  if (typeof hash !== 'string' || hash.length > 60) return null;
  const match = /^#signal=v1\.([ce])\.([0-9a-z]{1,7})\.([0-9a-z]{1,5})$/.exec(hash); if (!match) return null;
  const seed = parseInt(match[2], 36), target = parseInt(match[3], 36);
  if (seed > 0xffffffff || target > 10_000_000) return null;
  return { mode: match[1] === 'c' ? 'circuit' : 'endless', seed, target, source: 'shared' };
}
export function signalHash({ mode, seed, target }) {
  if (!['circuit', 'endless'].includes(mode) || !Number.isInteger(seed) || seed < 0 || seed > 0xffffffff || !Number.isInteger(target) || target < 0 || target > 10_000_000) throw Error('Invalid signal');
  return `#signal=v1.${mode === 'circuit' ? 'c' : 'e'}.${seed.toString(36)}.${target.toString(36)}`;
}
export function runPersona(stats, flux) {
  if (stats.echoKills >= 2) return { name: 'GHOST WRANGLER', line: 'Even your past is dangerous.' };
  if (stats.loops) return { name: 'LOOP CULTIST', line: 'Everything comes around. Especially trouble.' };
  if (stats.echoes) return { name: 'AFTERLIFE OF THE PARTY', line: 'You left. Your tail stayed for the chaos.' };
  if (stats.closeCalls >= 5) return { name: 'PERSONAL SPACE INVADER', line: 'That was absolutely too close.' };
  if (stats.bestCombo >= 6) return { name: 'FLUX GREMLIN', line: 'One more spark. Always one more spark.' };
  if (flux >= 5) return { name: 'GRID MENACE', line: 'A little light. A lot of trouble.' };
  return { name: 'FRESH FREQUENCY', line: 'Every legend starts with a questionable turn.' };
}
