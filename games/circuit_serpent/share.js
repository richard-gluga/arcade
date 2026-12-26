import { mixName, signalHash, runPersona } from './signals.js';
export const challengeURL = (signal, score) => 'Open Slop Arcade' + (signal ? signalHash({ ...signal, target: score }) : '');
export function makeRunCard(game, signal, arena) {
  const card = document.createElement('canvas'); card.width = 1200; card.height = 630;
  const c = card.getContext('2d'), persona = runPersona(game.stats, game.totalFlux);
  c.fillStyle = '#071019'; c.fillRect(0, 0, 1200, 630);
  // Read the freshly rendered frame synchronously; never record a player's screen.
  c.save(); c.beginPath(); c.rect(470, 0, 730, 630); c.clip();
  const scale = Math.max(880 / arena.width, 630 / arena.height);
  c.drawImage(arena, 780 - arena.width * scale / 2, 315 - arena.height * scale / 2, arena.width * scale, arena.height * scale); c.restore();
  const shade = c.createLinearGradient(300, 0, 1000, 0); shade.addColorStop(0, '#071019'); shade.addColorStop(.55, '#071019aa'); shade.addColorStop(1, '#07101922'); c.fillStyle = shade; c.fillRect(0, 0, 1200, 630);
  c.fillStyle = '#c69cff'; c.fillRect(48, 48, 6, 33); c.font = '600 16px monospace'; c.fillText('CIRCUIT SERPENT / THE MIXTAPES', 70, 70);
  c.fillStyle = '#eaffcf'; c.font = '700 106px Barlow, sans-serif'; c.fillText(game.score.toLocaleString(), 48, 203);
  c.font = '600 18px monospace'; c.fillStyle = '#c8ff55'; c.fillText('POINTS. YOUR MOVE.', 52, 240);
  c.font = '700 36px Barlow, sans-serif'; c.fillStyle = '#d6baff'; c.fillText(persona.name, 50, 320);
  c.font = '16px DM, sans-serif'; c.fillStyle = '#dce8ed'; c.fillText(persona.line, 50, 351);
  c.font = '600 17px monospace'; c.fillStyle = '#fff'; c.fillText(`${game.stats.echoKills} GHOST KILLS   ${game.stats.loops} LOOPS   ×${game.stats.bestCombo} COMBO`, 50, 410);
  c.fillStyle = '#a0bbc6'; c.font = '14px monospace'; c.fillText(signal ? mixName(signal.seed).toUpperCase() : 'SECTOR CHECKPOINT RUN', 50, 484);
  c.fillText(game.mode.toUpperCase() + ' / ' + game.cleared + ' SECTORS CLEARED', 50, 510);
  c.fillStyle = '#263d48'; c.fillRect(50, 546, 1100, 1); c.fillStyle = '#dbe9ec'; c.font = '15px monospace'; c.fillText('Open Slop Arcade/circuit-serpent/', 50, 582);
  c.textAlign = 'right'; c.fillStyle = '#c8ff55'; c.fillText(signal ? 'SAME MIX. BEAT MY SCORE. ↗' : 'YOUR TAIL GETS A SECOND LIFE. ↗', 1150, 582);
  return card;
}
export function downloadCard(canvas) {
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (!blob) { reject(Error('Card unavailable')); return; }
    const url = URL.createObjectURL(blob), link = document.createElement('a'); link.href = url; link.download = 'circuit-serpent-mixtape.png'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 10000); resolve();
  }, 'image/png'));
}
