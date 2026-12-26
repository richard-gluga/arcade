import { floorName } from './walk.js';
import { cue } from './sound.js';
import { members, isPet } from './residents.js';
import { portrait } from './household.js';

const ideas = [
  'A bench by a window would be a lovely place to slow down.',
  'How about a sofa facing the TV for movie nights?',
  'I’d love a spot to stretch after a swim.',
  'A big table near the kitchen would bring everyone together.',
  'A reading chair beside a lamp would make my day.',
  'Imagine waking up to flowers outside the window.',
  'Let’s leave space for friends around the table.',
  'Could we fit a piano in the living room?',
  'A pet bed in the sun would be perfect.',
  'An easel near the garden would get the best light.',
];
function response(person, kind, sky, current) {
  if (isPet(person)) {
    if (kind === 'play')
      return person.kind === 11 ? 'Hops up for another round!' : 'Bounces up, ready to play!';
    if (kind === 'treat') return 'Nibbles the treat and looks up for more.';
    return [
      'Sniffs your hand and leans closer.',
      'Wriggles happily.',
      'Nuzzles against your hand.',
      'Leans in with a sleepy sigh.',
      'Pauses to enjoy a quick scratch.',
    ][person.trait];
  }
  if (kind === 'idea') return ideas[person.trait];
  if (kind === 'chat') {
    const activity = {
      swim: 'The water feels wonderful. Come on in!',
      tv: 'Just in time for the good part!',
      read: 'I’m saving you the next chapter.',
      cook: 'Come keep me company while I cook.',
      dance: 'Join me for a dance!',
      garden: 'The garden is coming along beautifully.',
    };
    if (current.phase === 'doing' && activity[current.key]) return activity[current.key];
    return [
      'I could spend all day here with you.',
      'I love the sound of rain on the roof.',
      'Let’s watch the storm from inside.',
      'The garden looks so different in the mist.',
      'Have you seen the snow outside?',
      'What a blustery day!',
      'It’s a day for staying warm indoors.',
      'Quick, look for the rainbow!',
    ][sky.kind];
  }
  return sky.minute < 360 || sky.minute >= 1240
    ? 'Still awake? I was just winding down.'
    : sky.minute < 720
      ? 'Good morning! Did you sleep well?'
      : sky.minute < 1020
        ? 'Hi there! Good to see you.'
        : 'Good evening! How was your day?';
}

export function visit({ world, plot, activity, note, use, stand, ready }) {
  const $ = (id) => document.getElementById(id);
  const pad = $('steps'),
    prompt = $('interact'),
    reply = $('reply'),
    hud = $('visit');
  const buildLabel = $('view').getAttribute('aria-label');
  const held = new Set();
  let pointer = null,
    side = 0,
    forward = 0,
    nextLook = 0,
    step = 0,
    guest = null,
    until = 0,
    lastLabel = '',
    lastInput = 0;
  function stopPad() {
    pointer = null;
    side = forward = 0;
    pad.style.removeProperty('--dx');
    pad.style.removeProperty('--dy');
  }
  function reset() {
    stopPad();
    held.clear();
    nextLook = step = 0;
    reply.hidden = true;
    guest = null;
  }
  function point(e) {
    const box = pad.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2,
      y = e.clientY - box.top - box.height / 2;
    const magnitude = Math.max(box.width * 0.31, Math.hypot(x, y));
    side = x / magnitude;
    forward = -y / magnitude;
    pad.style.setProperty('--dx', side * box.width * 0.28 + 'px');
    pad.style.setProperty('--dy', -forward * box.width * 0.28 + 'px');
  }
  pad.onpointerdown = (e) => {
    if (pointer !== null || !ready() || !world.player()) return;
    e.preventDefault();
    activity();
    pointer = e.pointerId;
    pad.setPointerCapture(pointer);
    point(e);
    // A quick tap still takes a small step between animation frames.
    move(0.09);
  };
  pad.onpointermove = (e) => {
    if (e.pointerId === pointer) point(e);
  };
  pad.onlostpointercapture =
    pad.onpointerup =
    pad.onpointercancel =
      (e) => {
        if (e.pointerId === pointer) stopPad();
      };
  pad.onclick = (e) => {
    if (e.detail) e.stopPropagation();
  };
  function talk(id, kind) {
    const person = members(plot())[id];
    if (!person) return;
    const pet = isPet(person);
    const result = world.greet(id, kind === 'idea' ? 'chat' : kind);
    if (result !== true) {
      reply.hidden = true;
      return note(
        result === 'sleep'
          ? person.name + ' is sleeping peacefully'
          : result === 'busy'
            ? person.name + ' is on the move'
            : 'Move closer to ' + person.name,
      );
    }
    guest = id;
    until = performance.now() + 5400;
    cue(pet ? 'pet' : 'hello');
    $('face').innerHTML = portrait(person);
    $('speaker').textContent = person.name;
    $('words').textContent = response(person, kind, world.climate, world.household[id]);
    $('follow').textContent = pet ? 'Play' : 'Chat';
    $('ask').textContent = pet ? 'Give treat' : 'Design idea';
    reply.hidden = false;
  }
  function interact(x, y) {
    if (!world.player()) return;
    activity();
    const target = world.focusAt(x, y);
    if (!target) return note('Move closer and aim at a person, pet or object');
    if (target.person != null) return talk(target.person, target.pet ? 'cuddle' : 'wave');
    if (target.blocked) return note('Step clear of the doorway to close it');
    reply.hidden = true;
    if (target.stair) {
      world.takeStairs(target);
      cue('step');
    } else use(target.id);
    nextLook = 0;
  }
  prompt.onclick = () => {
    if (ready()) interact();
  };
  function follow(second) {
    if (!ready() || guest == null) return;
    activity();
    talk(guest, isPet(members(plot())[guest]) ? (second ? 'treat' : 'play') : second ? 'idea' : 'chat');
  }
  $('follow').onclick = () => follow(false);
  $('ask').onclick = () => follow(true);
  const directions = [
    'w',
    'a',
    's',
    'd',
    'arrowup',
    'arrowleft',
    'arrowdown',
    'arrowright',
    'i',
    'j',
    'k',
    'l',
    'shift',
  ];
  function key(e) {
    const k = e.key.toLowerCase();
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (k === 'e') {
      e.preventDefault();
      if (!e.repeat) interact();
    } else if (directions.includes(k)) {
      e.preventDefault();
      if (e.repeat) return;
      activity();
      held.add(k);
      if (k !== 'shift') move(0.053);
    }
  }
  function move(dt) {
    const down = (a, b) => Number(held.has(a) || held.has(b));
    const x = side + down('d', 'arrowright') - down('a', 'arrowleft');
    const z = forward + down('w', 'arrowup') - down('s', 'arrowdown');
    const yaw = down('l') - down('j'),
      pitch = down('k') - down('i');
    if (yaw || pitch) world.orbit(yaw * dt * 305, pitch * dt * 227);
    if (Math.hypot(x, z) < 0.12) return;
    const pose = world.player()?.pose;
    if (pose && pose !== 'Swim') stand();
    const speed = pose === 'Swim' ? 1.35 : held.has('shift') ? 4.25 : 2.32;
    const d = (dt * speed) / Math.max(1, Math.hypot(x, z));
    step += world.stride(x * d, z * d);
    if (step > 0.85) {
      cue(world.indoors ? 'step' : 'grass');
      step %= 0.85;
    }
  }
  function tick(now, dt) {
    if (pointer != null || held.size) {
      if (now - lastInput > 3000) {
        activity();
        lastInput = now;
      }
      move(dt);
    }
    world.advance(dt);
    if (now < nextLook) return;
    nextLook = now + 106;
    const q = world.player(),
      target = world.focusAt();
    if (!reply.hidden) {
      const a = world.household[guest];
      if (now > until || !a || a.f !== q.f || Math.hypot(q.x - a.x, q.z - a.z) > 3.35) reply.hidden = true;
    }
    const label = target ? target.label + ' · ' + target.name : '';
    if (label !== lastLabel) {
      lastLabel = label;
      prompt.hidden = !target;
      $('dot').classList.toggle('aim', !!target);
      if (target) {
        $('verb').textContent = target.label;
        $('subject').textContent = target.name;
      }
    }
    const status = (q.stairs ? 'Stairs' : floorName(q.f)) + '  ·  ' + world.climate.clock;
    if ($('where').textContent !== status) $('where').textContent = status;
  }
  function show(on) {
    $('game').classList.toggle('walking', on);
    if (hud.hidden === !on) return;
    $('view').setAttribute(
      'aria-label',
      on
        ? 'First person. WASD to walk, drag or IJKL to look, E to interact and Escape to build.'
        : buildLabel,
    );
    hud.hidden = pad.hidden = !on;
    reset();
    if (on) tick(performance.now(), 0);
  }
  return {
    get moving() {
      return pointer != null || held.size > 0 || world.player()?.stairs;
    },
    reset,
    key,
    up: (k) => held.delete(k.toLowerCase()),
    interact,
    tick,
    show,
  };
}
