import { stamp } from './engraving.js';
import { exposure } from './exposure.js';
import { duel } from './duel.js';
import { crossroads } from './crossroads.js';
import { backstage } from './backstage.js';
import { relay } from './relay.js';
import { painter, actor, enamel, box } from './actors.js';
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
  field.append(arena, voice);
  const portrait = document.createElement('canvas');
  portrait.width = portrait.height = 128;
  portrait.setAttribute('aria-hidden', 'true');
  const cast = { You: {}, Fox: { fox: true }, Nell: { nell: true }, Warden: { warden: true } };
  let face,
    elapsed = 0,
    lastPose = -1;
  function cameo() {
    const g = portrait.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    box(
      g,
      enamel(g, 0, 128, face.fox || face.warden ? ['#fbaf6f', '#9a283e'] : ['#ffde94', '#357f9a']),
      0,
      0,
      128,
      128,
    );
    g.lineCap = g.lineJoin = 'round';
    actor(g, 59, face.warden ? 239 : 261, { ...face, size: face.warden ? 2.13 : 2.31, phase: elapsed * 4 });
  }
  function sayLine(line) {
    const [who, message] = line.split('|');
    const emblem = { You: '✦', Nell: '☾', Fox: '◆', Warden: '♛', Valmont: '♜' }[who] || '☀';
    voice.firstChild.innerHTML = `<svg aria-hidden="true" viewBox="-24 -24 48 48">${stamp(emblem, 0, 0, 45, 'currentColor')}</svg>`;
    face = cast[who];
    if (face) {
      voice.firstChild.replaceChildren(portrait);
      cameo();
    }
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
  const play = acts[type]({
    ...ctx,
    ...view,
    type,
    arena,
    level,
    button,
    sayLine,
    turn: () => sayLine(twist),
  });
  return {
    ...play,
    tick(dt) {
      play.tick(dt);
      if (!face || ctx.reduced) return;
      elapsed += dt;
      const pose = Math.floor(elapsed * 15);
      if (lastPose !== pose) {
        cameo();
        lastPose = pose;
      }
    },
  };
}
