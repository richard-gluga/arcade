import { board, label, repeat } from './instruments.js';
import { figure } from './encounters.js';
import { sfx } from './audio.js';

export function rooftops({ field, controls, on, say, tally, done, intel }, train, checkpoint) {
  // Heights are relative to the roof the runner is on. A caught ledge pauses the scroll.
  const obstacles = train
    ? ['duck', 'leap', 'duck', 'duck', 'leap', 'duck']
    : ['leap', 'climb', 'crumble', 'climb', 'leap', 'crumble'];
  if (train) field.style.setProperty('--scene', 'url(./assets/city.webp)');
  const svg = board(
    field,
    700,
    370,
    `
 <defs><pattern id="slate" width="29" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H29V18H0Z" fill="#384053" stroke="#0f192e"/></pattern>
 <linearGradient id="steel" x2=".1" y2="1"><stop stop-color="#d9ebef"/><stop offset="1" stop-color="#758192"/></linearGradient></defs>
 <g id="town">${repeat(16, (i) => `<g transform="translate(${i * 64} ${100 + ((i * 27) % 70)})"><rect width="64" height="240" fill="${i % 2 ? '#23344a' : '#182538'}"/><path d="M-2 0L32 -44L65 0" fill="#122135"/>${repeat(3, (j) => `<rect x="${9 + j * 18}" y="13" width="8" height="19" fill="#edbb70"/>`)}</g>`)}</g>
 <g id="roof"></g>
 <g id="runner"><g id="legs" stroke="#161826" stroke-width="11" stroke-linecap="round"><path/><path/></g>
 <g transform="translate(0 -49) scale(.56)">${figure('#8bf7ff').replace('#0c1422', '#e9ac4f')}</g></g>
 <g id="cue"><rect x="-84" y="-21" width="168" height="42" rx="20" fill="#0a1729" stroke="#fdd788" stroke-width="2"/>${label(0, 0, '', 23)}</g>`,
  );
  const el = (id) => svg.querySelector('#' + id);
  const move = (id, x, y, scale = 1) =>
    el(id).setAttribute('transform', `translate(${x} ${y}) scale(1 ${scale})`);
  const feet = svg.querySelectorAll('#legs path');
  const relaxed = intel?.relaxed,
    drone = intel?.kit & 4;
  let step = checkpoint.roof || 0,
    dist = 395,
    air = 0,
    duck = 0,
    hang = false,
    ready = false,
    finish = 0,
    fail = 0,
    falls = 0,
    pace = 0;
  const current = () => obstacles[step];
  function roof(x, y, w) {
    return `<rect x="${x}" y="${y}" width="${w}" height="230" rx="9" fill="${train ? 'url(#steel)' : 'url(#slate)'}" stroke="#0b1326" stroke-width="4"/>
 <rect x="${x}" y="${y + 8}" width="${w}" height="8" fill="${train ? '#e7b544' : '#995335'}"/>
 ${repeat(Math.floor(w / 80), (i) => `<rect x="${x + 15 + i * 80}" y="${y + 32}" width="47" height="53" rx="7" fill="#112137" stroke="#655956" stroke-width="4"/><rect x="${x + 20 + i * 80}" y="${y + 37}" width="37" height="28" fill="#ffcf82"/>`)}`;
  }
  function build() {
    const low = current() === 'duck',
      rise = current() === 'climb',
      breaks = current() === 'crumble';
    el('roof').innerHTML =
      roof(-700, 260, 700) +
      roof(low ? 0 : 72, rise ? 171 : 260, 950) +
      (low
        ? `<rect x="0" y="0" width="54" height="221" fill="#38394b" stroke="#111624" stroke-width="5"/>${repeat(6, (i) => `<path d="M0 ${i * 32 + 14}l54 -12v16L0 ${i * 32 + 30}Z" fill="#e3a62e"/>`)}`
        : breaks
          ? '<g id="slab"><rect x="-68" y="260" width="140" height="114" fill="#7b3c2f"/><path d="M-27 260l28 29 -22 19 57 50M36 260l-15 21 17 13" stroke="#2a192b" stroke-width="6" fill="none"/></g>'
          : '');
    tally(step + 1 + ' / 6');
  }
  controls.innerHTML = `<button class="btn-primary" data-move="up">↑ ${train ? 'Jump' : 'Jump / climb'}</button>${train ? '<button class="btn-secondary" data-move="down">↓ Duck</button>' : ''}`;
  function pass() {
    if (++step === obstacles.length) {
      say(train ? 'Clear of the tunnel!' : 'Over the last parapet!');
      sfx('puzzle_solve');
      finish = 0.55;
      return;
    }
    checkpoint.roof = step;
    say(train ? 'Duck under stripes. Jump the gaps.' : 'Jump the gaps. Pull up on high ledges.');
    dist = 390;
    air = duck = 0;
    hang = false;
    falls = 0;
    build();
    sfx('spot');
  }
  function act(down = false) {
    if (finish || fail) return;
    if (!ready) {
      ready = true;
      say(train ? 'Duck under stripes. Jump the gaps.' : 'Leap gaps. Grab high ledges and climb.');
      return;
    }
    if (hang) {
      if (!down) pass();
      return;
    }
    if (down) {
      duck = 0.78;
      air = 0;
    } else if (!air) {
      air = 0.87;
      duck = 0;
    }
  }
  on(controls, 'click', (e) => act(e.target.dataset.move === 'down'));
  on(svg, 'pointerdown', (e) =>
    act(train && e.clientY > field.getBoundingClientRect().top + field.clientHeight * 0.65),
  );
  say('Tap or press Enter to run.');
  build();
  return {
    key(k, d) {
      if (d === 1 || d === 3 || k === ' ' || k === 'enter') act(d === 3);
      else return false;
    },
    tick(dt) {
      if (finish) {
        if ((finish -= dt) <= 0) done();
        return;
      }
      if (fail) {
        if ((fail -= dt) <= 0) {
          fail = air = duck = 0;
          dist = 310;
          ready = false;
          say('Tap to retry this roof.');
        }
        return;
      }
      const low = current() === 'duck',
        rise = current() === 'climb';
      const velocity = Math.max(165, (train ? 271 : 244) - falls * 28);
      const assist = relaxed || drone || falls >= 2;
      const waiting = assist && dist <= 65 && !(low ? duck : air);
      if (ready && !hang && !waiting) {
        dist -= dt * velocity;
        pace += dt * 13;
      }
      duck = Math.max(0, duck - dt);
      air = Math.max(0, air - dt);
      const height = air ? Math.sin((air * Math.PI) / 0.87) * 103 : 0;
      move('town', -((pace * 3) % 256), 0);
      move('roof', 150 + dist, 0);
      if (el('slab')) move('slab', 0, Math.max(0, 80 - dist) ** 2 * 0.025);
      move('runner', 150, hang ? 226 : 260 - height, duck ? 0.45 : 1);
      feet.forEach((f, i) => {
        const x = (i ? 1 : -1) * (air ? 17 : Math.sin(pace) * 13);
        f.setAttribute('d', `M0 -31L${x} -14L${x - 5} -5`);
      });
      move('cue', Math.min(608, Math.max(180, 177 + dist)), 70);
      el('cue').querySelector('text').textContent = !ready
        ? 'Start'
        : hang
          ? '↑ Climb'
          : low
            ? '↓ Duck'
            : '↑ Jump';
      el('cue')
        .querySelector('rect')
        .setAttribute('stroke', dist < 112 ? '#50ffd3' : '#eaba62');
      if (!ready || hang) return;
      if (dist < 0 && dist > -56 && (low ? !duck : height < 10) && !assist) {
        fail = 0.45;
        falls++;
        say('Missed!');
        sfx('trivia_miss');
        return;
      }
      if (dist <= -56) {
        if (rise) {
          hang = true;
          say('Caught the ledge! Tap ↑ to pull up.');
        } else pass();
      }
    },
    hint: () => 'Use the arrow on the sign as its rim turns mint.',
  };
}
