import { stamp } from './engraving.js';
import { exposure } from './exposure.js';
import { duel } from './duel.js';
import { crossroads } from './crossroads.js';
import { backstage } from './backstage.js';
import { relay } from './relay.js';
import { painter } from './actors.js';
import { flight } from './flight.js';
import { currentScene } from './serial.js';

const acts = { exposure, duel, fork: crossroads, flight, sneak: backstage, pair: backstage, relay };
export function episode(ctx) {
  const { intel, field, controls, on } = ctx;
  const [type, , level, intro, twist] = currentScene(intel);
  field.dataset.act = type;
  const voice = document.createElement('div'),
    arena = document.createElement('div');
  voice.className = 'story-voice';
  arena.className = 'story-arena';
  voice.innerHTML = '<strong></strong><span></span>';
  voice.setAttribute('aria-live', 'polite');
  field.append(voice, arena);
  function sayLine(line) {
    const [who, message] = line.split('|');
    const emblem = { You: '✦', Nell: '☾', Fox: '◆', Warden: '♛', Valmont: '♜' }[who] || '☀';
    voice.firstChild.innerHTML = `<svg aria-hidden="true" viewBox="-24 -24 48 48">${stamp(emblem, 0, 0, 45, 'currentColor')}</svg>`;
    voice.firstChild.append(who);
    voice.lastChild.textContent = message;
    voice.dataset.who = who;
  }
  sayLine(intro);
  function button(label, fn, primary = false) {
    const b = document.createElement('button');
    b.className = primary ? 'btn-primary' : 'btn-secondary';
    b.textContent = label;
    controls.append(b);
    on(b, 'click', () => {
      field.focus({ preventScroll: true });
      fn();
    });
    return b;
  }
  const view = painter(arena);
  return acts[type]({ ...ctx, ...view, type, arena, level, button, sayLine, turn: () => sayLine(twist) });
}
