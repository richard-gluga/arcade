import {words} from './contract.js';
import {deal, current, advance, award, pair} from './reading.js?v=2';
import {garden, grow, fillBook, sticker, rowSize} from './garden.js';
import {Listener, supported, checkDeviceSpeech} from './listen.js?v=2';
import {Sound} from './sound.js?v=2';
import {platform, theme} from './platform.js';
import {createGameAnalytics} from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const sound = new Sound(), mic = new Listener();
const praise = [
  ['well','Well done!'], ['great','That’s great!'], ['brilliant','Brilliant!'],
  ['wow','Wow! Great reading!'], ['super','Super job!'],
];
const blocks = new Set(['loading']);
let state = null, phase = 'welcome', unavailable = !supported;
let localSpeech = false;
let wait = 0, elapsed = 0, reminded = false, attempts = 0;
let micState = 'starting', signalReady = false;
let lastFrame = 0, listeningSince = 0, fastEnds = 0;
const reading = () => phase === 'read' && !blocks.size && !document.hidden && true;
const byVoice = () => sound.prefs.voice && !unavailable;
const listening = () => micState === 'live' || micState === 'hearing';
const playing = () => reading() && (listening() || !$('choices').hidden);
const analytics = createGameAnalytics({gameId:'word-pond', isPlaying: playing, mode: () => 'reading'});
const account = platform({apply, current: () => state, playing, block});

function prompt(text, icon = '') {
  $('prompt').textContent = text;
  const svg = $('cue').querySelector('svg');
  svg.style.display = icon ? '' : 'none';
  svg.firstElementChild.setAttribute('href', '#' + icon);
}

function showWord(progress = garden(state?.stars ?? 0), earned = false) {
  const word = state ? current(state) : words[0];
  $('stars').textContent = state?.stars ?? 0;
  $('tally').classList.toggle('large', state?.stars >= 1000);
  $('tally').setAttribute('aria-label', 'My garden, ' + $('stars').textContent + ' reading stars');
  $('cover').replaceChildren(sticker(progress.latest ?? 'lotus'));
  grow($('garden'), progress, earned);
  $('visitor').hidden = !earned || !progress.full;
  $('visitor').replaceChildren();
  $('companion').replaceChildren();
  if (!$('visitor').hidden) $('visitor').append(sticker(progress.latest));
  else if (progress.latest) $('companion').append(sticker(progress.latest));
  $('word').setAttribute('aria-label', word);
  $('word').classList.toggle('long', word.length === 4);
  $('word').classList.toggle('tail', /[gp]/.test(word));
  $('word').replaceChildren(...Array.from(word, letter => {
    const span = document.createElement('span');
    span.textContent = letter;
    return span;
  }));
}

function icon(button, name) {
  $(button).querySelector('use').setAttribute('href', '#' + name);
}

function render() {
  const welcome = phase === 'welcome', won = phase === 'won';
  $('pond').dataset.phase = phase;
  const micVisible = !welcome && !won && byVoice() && !blocks.size;
  $('pond').dataset.mic = micVisible && phase === 'read' ? micState : 'off';
  $('start').hidden = $('notice').hidden = !welcome;
  $('start').disabled = blocks.size > 0;
  $('tally').disabled = blocks.size > 0 || (!welcome && phase !== 'read');
  $('choices').hidden = welcome || won || (byVoice() && attempts < 1);
  $('listening').hidden = !micVisible;
  icon('listening', phase === 'cue' ? 'sound' : listening() ? 'mic' : 'dots');
  $('reward').hidden = !won;
  $('hear').hidden = welcome || won || sound.prefs.muted || !sound.prefs.speech || !sound.ctx;
  $('hear').disabled = phase !== 'read' || blocks.size > 0;
  $('choices').inert = phase !== 'read' || blocks.size > 0;
  $('settings').setAttribute('aria-label', welcome ? 'Settings' : 'Pause and settings');
  icon('settings', welcome ? 'gear' : 'pause');
  icon('mute', sound.prefs.muted ? 'off' : 'sound');
  $('mute').setAttribute('aria-label', sound.prefs.muted ? 'Unmute sound' : 'Mute sound');
  if (welcome) {
    prompt(byVoice() ? 'Read aloud!' : 'Find the picture!');
    $('notice').textContent = !byVoice() ? 'Picture play · Microphone off' : localSpeech ?
      'Microphone · On-device speech' : 'Your browser may send audio to its speech service.';
  } else if (phase === 'read') {
    if (blocks.size) prompt('Paused', 'pause');
    else if (!byVoice()) prompt('Tap the picture!');
    else if (micState === 'hearing') prompt('I hear you!', 'mic');
    else if (micState === 'checking') prompt('Thinking…', 'dots');
    else if (micState === 'starting') prompt('Getting ready…', 'dots');
    else prompt(attempts ? 'Say or tap!' : 'Listening!', 'mic');
  }
}

// Use the same fixed sprite in a clue and its celebration. Artwork has
// slightly different margins per row, so each frame has its own centre.
function picture(node, word) {
  const id = words.indexOf(word), row = Math.floor(id / 6);
  const x = [142,393,644,890,1139,1383][id % 6], y = [155,405,645,880][row];
  const size = 246;
  node.style.backgroundSize = (1536/size*100) + '% ' + (1024/size*100) + '%';
  node.style.backgroundPosition = ((x-size/2)/(1536-size)*100) + '% ' + ((y-size/2)/(1024-size)*100) + '%';
}

function choices() {
  $('choices').replaceChildren(...pair(current(state)).map(word => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', word);
    const art = document.createElement('span');
    art.className = 'picture';
    picture(art, word);
    button.append(art);
    button.onclick = () => {
      if (!reading() || $('choices').hidden) return;
      if (word === current(state)) win();
      else {
        button.classList.add('miss');
        button.onanimationend = () => button.classList.remove('miss');
        retry();
      }
    };
    return button;
  }));
}

function stopMic() {
  mic.stop();
  micState = 'starting';
}

function listen() {
  if (!reading() || !byVoice() || mic.session) return;
  listeningSince = performance.now();
  mic.start(current(state), event => {
    if (!reading()) return stopMic();
    if (['starting','live','hearing','checking'].includes(event)) {
      micState = event;
      if (event === 'live' && signalReady) sound.effect('ready');
      if (listening()) signalReady = false;
      if (event === 'hearing') elapsed = Math.min(elapsed, 16000);
      render();
      return;
    }
    stopMic();
    fastEnds = event === 'quiet' && performance.now() - listeningSince < 1200 ? fastEnds+1 : 0;
    if (event === 'correct') win();
    else if (event === 'again') retry();
    else if (event === 'unavailable' || fastEnds >= 3) {
      unavailable = true;
      cue('tap', 'Tap the picture!');
    } else {
      wait = 400;
      render();
    }
  });
}

function cue(name, label) {
  stopMic();
  signalReady = true;
  phase = 'cue';
  prompt(label, name === 'tap' ? '' : 'sound');
  wait = 520;
  render();
  void sound.say(name);
}

function retry() {
  attempts++;
  elapsed = 0;
  sound.effect('try');
  cue('again', 'Try again!');
}

function celebrate() {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 30; i++) {
    const angle = i * Math.PI / 15, radius = .8 + Math.random()*.35;
    const star = $('tally').querySelector('svg').cloneNode(true);
    star.style.setProperty('--x', Math.sin(angle)*radius*40 + 'vw');
    star.style.setProperty('--y', Math.cos(angle)*radius*42 - 6 + 'dvh');
    star.style.setProperty('--delay', Math.random()*.24 + 's');
    star.style.setProperty('--size', 2 + Math.random()*5 + 'vmin');
    fragment.append(star);
  }
  $('confetti').replaceChildren(fragment);
}

function win() {
  if (!reading()) return;
  const before = state.stars;
  if (!award(state)) return;
  stopMic();
  phase = 'won';
  void account.checkpoint();
  account.stage();
  analytics.end('completed');
  const earned = state.stars > before;
  const progress = garden(state.stars, earned);
  let [name, text] = praise[(state.stars - 1 + progress.total) % praise.length];
  if (earned && state.stars === 1) [name, text] = ['garden-grow', 'You grew a flower!'];
  if (earned && progress.filled === rowSize - 1) [name, text] = ['garden-nearly', 'One more flower!'];
  if (progress.full) [name, text] = ['garden-' + progress.latest, 'Hello, ' + progress.latest + '!'];
  picture($('reward').firstElementChild, current(state));
  showWord(progress, earned);
  prompt(text, 'star');
  celebrate();
  wait = progress.full ? 3100 : 1850;
  render();
  sound.effect(progress.full ? 'friend' : 'win');
  void sound.say(name);
}

function begin(fresh) {
  elapsed = attempts = wait = fastEnds = 0;
  signalReady = true;
  reminded = false;
  $('confetti').replaceChildren();
  phase = 'read';
  showWord();
  choices();
  render();
  if (fresh) {
    account.stage();
    analytics.start('reading');
  }
  listen();
}

function next() {
  void account.checkpoint();
  if (!state.done) analytics.end('quit');
  stopMic();
  state = advance(state);
  if (!byVoice()) sound.effect('turn');
  begin(true);
}

// Only foreground frames advance the round. Audio completion gates both
// transitions and microphone restart, with a short tail to exclude echoes.
function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(100, now - (lastFrame || now));
  lastFrame = now;
  if (phase === 'welcome' || blocks.size || document.hidden || !document.hasFocus()) return;
  if (sound.speaking) {
    wait = Math.max(wait - dt, 320);
    return;
  }
  wait = Math.max(0, wait - dt);
  if (wait) return;
  if (phase === 'won') return next();
  if (phase === 'cue') {
    phase = 'read';
    render();
  }
  listen();
  if (!playing() || (byVoice() && micState !== 'live')) return;
  elapsed += dt;
  if (!reminded && elapsed > 7200) {
    reminded = true;
    if (byVoice()) cue('say', 'Say the word!');
    else cue('tap', 'Tap the picture!');
  } else if (elapsed > 25000) next();
  else if (byVoice() && elapsed > 12500 && !attempts) {
    attempts = 1;
    render();
  }
}

function block(reason, enabled) {
  if (blocks.has(reason) === enabled) return;
  if (enabled) {
    if (!blocks.size && phase !== 'welcome') void account.checkpoint();
    blocks.add(reason);
    stopMic();
  } else blocks.delete(reason);
  lastFrame = 0;
  $('pond').classList.toggle('still', !!blocks.size);
  sound.sync(!blocks.size && phase !== 'welcome');
  render();
  if (!blocks.size && !wait) listen();
}

function apply(snapshot, loading) {
  stopMic();
  sound.sync(false);
  phase = 'welcome';
  state = snapshot;
  $('confetti').replaceChildren();
  $('choices').replaceChildren();
  if ($('panel').open) $('panel').close();
  if ($('book').open) $('book').close();
  $('bouquet').replaceChildren();
  $('collection').replaceChildren();
  $('friends-title').textContent = '';
  block('loading', loading);
  showWord();
  render();
}

$('start').onclick = () => {
  if (blocks.size || phase !== 'welcome') return;
  sound.unlock();
  sound.sync(true);
  if (!byVoice()) sound.effect('start');
  const fresh = !state || state.done;
  if (!state) state = deal();
  else if (state.done) state = advance(state);
  begin(fresh);
  if (!byVoice()) cue('tap', 'Tap the picture!');
};
$('hear').onclick = () => {
  if (reading()) {
    elapsed = 0;
    cue(current(state), 'Listen…');
  }
};
$('mute').onclick = () => {
  if (blocks.size) return;
  sound.unlock();
  sound.prefs.muted = !sound.prefs.muted;
  sound.save();
  render();
};
function settings() {
  if (blocks.size) return;
  block('settings', true);
  $('title').textContent = phase === 'welcome' ? 'Settings' : 'Paused';
  $('resume').querySelector('span').textContent = phase === 'welcome' ? 'Back' : 'Play';
  $('voice').checked = byVoice();
  $('voice').disabled = !supported;
  $('mic-info').textContent = (unavailable ? 'Speech recognition unavailable. Tap pictures to play. ' :
    localSpeech ? 'This browser can recognise speech on the device. ' :
    'Your browser may send audio to its speech service. ') +
    'Word Pond saves no recordings or transcripts. Speak when the mic turns green. A blue speaker means it’s the game’s turn. Turn the mic off for picture play.';
  $('muted').checked = sound.prefs.muted;
  for (const key of ['music','effects','speech']) $(key).value = sound.prefs[key];
  $('panel').showModal();
  analytics.track('feature_used', {feature:'settings'});
}
$('settings').onclick = $('notice').onclick = settings;
$('close').onclick = $('resume').onclick = () => $('panel').close();
$('panel').onclose = () => {
  if (phase !== 'welcome') sound.unlock();
  block('settings', false);
};
$('tally').onclick = () => {
  if (blocks.size || (phase !== 'welcome' && !reading())) return;
  block('garden', true);
  const {blooms, visitors, total} = garden(state?.stars ?? 0);
  fillBook($('bouquet'), blooms);
  fillBook($('collection'), visitors);
  $('friends-title').textContent = total ? total + (total === 1 ? ' pond friend' : ' pond friends') :
    'Grow five flowers to meet a friend!';
  $('back').querySelector('span').textContent = phase === 'welcome' ? 'Back' : 'Play';
  $('book').showModal();
  $('book').querySelector('.scroll').scrollTop = 0;
};
$('close-book').onclick = $('back').onclick = () => $('book').close();
$('book').onclose = () => block('garden', false);
for (const key of Object.keys(sound.prefs)) {
  $(key).oninput = () => {
    sound.prefs[key] = $(key).type === 'checkbox' ? $(key).checked : $(key).valueAsNumber;
    if (key === 'voice') {
      unavailable = !supported;
      attempts = fastEnds = 0;
    }
    sound.save();
    render();
  };
}
window.addEventListener('keydown', event => {
  if (event.repeat && [' ', 'Enter','Escape'].includes(event.key)) event.preventDefault();
  if (event.repeat || blocks.size || phase === 'welcome') return;
  if (event.key === 'Escape') { event.preventDefault(); settings(); }
  if (reading() && !$('choices').hidden && ['ArrowLeft','ArrowRight'].includes(event.key))
    $('choices').children[event.key === 'ArrowLeft' ? 0 : 1].click();
});
const focus = () => block('background', document.hidden || !document.hasFocus());
window.addEventListener('blur', () => block('background', true));
window.addEventListener('focus', focus);
document.addEventListener('visibilitychange', focus);
window.addEventListener('pagehide', () => block('background', true));
window.addEventListener('pageshow', focus);
void analytics.ready.then(() => {
  const root = document.querySelector('[data-arcade-analytics]')?.shadowRoot;
  theme(root);
  const panel = root?.querySelector('.consent-panel');
  if (panel) new MutationObserver(() => block('privacy', !panel.hidden))
    .observe(panel, {attributes:true, attributeFilter:['hidden']});
});
for (const [x,y] of [[13,32],[25,24],[71,18],[85,29],[37,82],[64,84],[31,73],[71,74],[7,56],[94,59]]) {
  const glint = document.createElement('i');
  glint.style.cssText = 'left:'+x+'%;top:'+y+'%;animation-delay:-'+Math.random()*2+'s';
  document.querySelector('.glints').append(glint);
}
focus();
render();
void checkDeviceSpeech().then(available => { localSpeech = available; render(); });
requestAnimationFrame(tick);
void account.open().then(() => analytics.loaded());
