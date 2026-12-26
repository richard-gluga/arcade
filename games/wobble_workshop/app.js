import {bells, clips, fresh, fit, names, next, puzzle, settled, village} from './jobs.js';
import {defs, piece, star, svg} from './toys.js';
import {scene} from './scenes.js';
import {Sound} from './sound.js';
import {platform,theme} from './platform.js';
import {createGameAnalytics} from './arcade-sdk.js';

const $ = id => document.getElementById(id);
const sound = new Sound();
const blocks = new Set(['loading']);
let state = null, phase = 'welcome', wait = 0, idle = 0, previousTime = 0, misses = 0;
let board, drag, activeClip, echo = 0, overlay, manualReturn;
const ready = () => !blocks.size && !document.hidden && true;
const playing = () => ready() && phase === 'choose';
const analytics = createGameAnalytics({gameId:'wobble-workshop',mode:()=> 'workshop', isPlaying:playing});
const account = platform({apply,current:()=>state,playing,block:sharedBlock});
const effects = {0:'roll',7:'boing',8:'water',15:'launch'};

$('paint').innerHTML = defs;
const letters = [...'WOBBLE'].map((letter,i) => {
  const x = [82,186,279,368,450,523][i], y = [200,194,197,192,186,178][i];
  const colour = ['yellow','red','mint','yellow','red','blue'][i];
  return `<text x="${x}" y="${y}" transform="rotate(${[-8,-2,4,-4,2,7][i]} ${x} ${y})" font-size="138" fill="url(#${colour})">${letter}</text>`;
}).join('');
$('letters').innerHTML = '<g transform="translate(0 7)">'+letters+'</g>'+letters+star(95,75,.44)+star(516,48,.57);
function sparkle() {
  $('sparkles').innerHTML = [[20,44],[70,16],[45,24],[79,61],[57,68],[24,70],[40,59],[83,33]].map(
    ([x,y],i)=>`<i style="left:${x}%;top:${y}%;animation-delay:-${.37*i}s"></i>`).join('');
}
function celebrate() {
  $('sparkles').innerHTML = Array.from({length:32},(_,i)=>
    `<b style="--dx:${Math.random()*100-50}vw;--dy:${-Math.random()*49}vh;background:${['#ffda21','#ff5743','#04ddca','#fff7d7','#aa6af9'][i%5]};animation-delay:${Math.random()*.15}s"></b>`).join('');
}
function speak(key) {
  activeClip = key;
  if (key) $('prompt').textContent = clips[key];
  void sound.say(key);
}
function render() {
  const home = phase === 'welcome', town = phase === 'town' || phase === 'visit';
  $('game').dataset.phase = phase;
  $('welcome').hidden = !home;
  $('bench').hidden = home || town;
  $('town').hidden = !town;
  $('back').hidden = phase !== 'visit';
  $('start').disabled = !!blocks.size;
  $('count').textContent = state?.repairs ?? 0;
  $('tally').setAttribute('aria-label','My village, '+$('count').textContent+' repairs');
  $('tally').disabled = !!blocks.size || !state?.repairs || (!home && phase !== 'choose');
  $('tally').hidden = town;
  $('settings').setAttribute('aria-label',home?'Settings':'Pause and settings');
  $('settings').querySelector('use').setAttribute('href',home?'#gear':'#pause');
  $('mute').setAttribute('aria-label',sound.prefs.muted?'Unmute sound':'Mute sound');
  $('mute').querySelector('use').setAttribute('href',sound.prefs.muted?'#off':'#sound');
  $('choices').inert = !playing();
  $('hear').disabled = !playing();
  $('game').classList.toggle('still',!!blocks.size);
}
function showBoard() {
  board = puzzle(state);
  $('stage').innerHTML = scene(board);
  $('stage').classList.toggle('poke',board.answer==='button');
  $('stage').setAttribute('aria-label',names[state.job]);
  $('choices').replaceChildren(...board.choices.map(name=>{
    const b = document.createElement('button');
    b.className = 'part';
    b.setAttribute('aria-label',name);
    b.innerHTML = svg('-54 -54 108 108',piece(name,state.job));
    b.onclick = () => choose(b,name);
    b.onpointerdown = e => beginDrag(b,name,e);
    return b;
  }));
}
function ask(start=false) {
  phase = 'choose';
  wait = idle = misses = echo = 0;
  $('sparkles').replaceChildren();
  showBoard();
  render();
  if (start) {
    analytics.start('workshop');
    account.stage();
  }
  // Let the child finish the phrase without replaying the whole melody after each note.
  if (board.job===11 && board.step) echo=3;
  else speak(board.cue);
}
function choose(b,name) {
  if (!playing() || !$('choices').contains(b)) return;
  clearDrag();
  const correct = name === board.answer;
  const {job} = board;
  const bell = bells.indexOf(name);
  if (bell>=0) sound.effect(bell);
  if (!correct) {
    phase = 'trial';
    misses++;
    wait = job===0?1700:1000;
    $('stage').innerHTML = scene(board,name);
    b.classList.add('rattle');
    if (bell<0) sound.effect(job===0?(name==='triangle'?'wobble':'bump'):'try');
    speak(job===0?name:job===1?'small':job===3||job===6?'short':misses%2?'try':'again');
  } else {
    b.classList.add('chosen');
    state = fit(state);
    const done = settled(state);
    phase = done?'won':'fitting';
    wait = done?1840:job===11?400:740;
    account.stage();
    if (done) {
      void account.checkpoint();
      analytics.end('completed');
      celebrate();
    }
    $('stage').innerHTML = scene(puzzle(state));
    if (bell<0 || done) sound.effect(done?(effects[job]||'win'):'snap');
    if (done) speak('won'+job);
    else if (job===11) speak(null);
    else speak(state.step===1?'snap':'ding');
  }
  render();
}
function beginDrag(b,name,e) {
  if (!playing() || !e.isPrimary || e.button!==0 || drag) return;
  sound.unlock();
  drag = {b,name,id:e.pointerId,x:e.clientX,y:e.clientY};
  b.setPointerCapture(e.pointerId);
}
function clearDrag() {
  if (!drag) return;
  const {b,id,ghost} = drag;
  drag = null;
  if (b.hasPointerCapture(id)) b.releasePointerCapture(id);
  b.classList.remove('dragging');
  ghost?.remove();
}
window.addEventListener('pointermove',e=>{
  if (!drag || e.pointerId!==drag.id || !playing()) return;
  if (!drag.ghost) {
    if (Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<10) return;
    const ghost = drag.ghost = document.createElement('div');
    ghost.className = 'drag';
    ghost.style.width = drag.b.offsetWidth+'px';
    ghost.innerHTML = drag.b.innerHTML;
    drag.b.classList.add('dragging');
    $('game').append(ghost);
  }
  drag.ghost.style.left = e.clientX+'px';
  drag.ghost.style.top = e.clientY+'px';
});
window.addEventListener('pointerup',e=>{
  if (!drag || e.pointerId!==drag.id) return;
  const {b,name,ghost} = drag;
  if (!ghost) { drag = null; return; }
  const rect = $('stage').getBoundingClientRect();
  clearDrag();
  // The captured click that follows an out-of-bounds drag must not pick a part.
  b.addEventListener('click',suppress,{capture:true,once:true});
  function suppress(event) { event.stopImmediatePropagation(); }
  setTimeout(()=>b.removeEventListener('click',suppress,true),0);
  if (e.clientY<rect.bottom+30 && e.clientY>rect.top-50 && e.clientX>rect.left-50 && e.clientX<rect.right+50) choose(b,name);
});
window.addEventListener('pointercancel',clearDrag);
window.addEventListener('resize',clearDrag);

function town(manual) {
  if (manual) manualReturn = phase;
  clearDrag();
  phase = manual?'visit':'town';
  wait = manual?0:3500;
  sound.sync(true);
  const toys = village(state);
  $('village-title').textContent = 'My village';
  let lastReplay=-Infinity;
  $('lots').replaceChildren(...toys.map(p=>{
    const b = document.createElement('button');
    b.className = 'lot';
    b.setAttribute('aria-label',names[p.job]);
    b.innerHTML = scene(p);
    b.onclick = () => {
      if (!ready() || !$('lots').contains(b) || performance.now()-lastReplay<350) return;
      lastReplay=performance.now();
      for (const lot of $('lots').children) lot.classList.remove('replay');
      void b.offsetWidth;
      b.classList.add('replay');
      sound.effect(effects[p.job]??p.job);
      if (manual) speak('won'+p.job);
    };
    return b;
  }));
  $('sparkles').replaceChildren();
  sound.effect('town');
  speak(toys.length===names.length?'full':'town');
  render();
  if (manual) $('back').focus({preventScroll:true});
}
function leaveTown() {
  if (!ready() || phase!=='visit') return;
  $('lots').replaceChildren();
  phase = manualReturn;
  sound.sync(phase!=='welcome');
  if (phase==='choose') { idle=echo=0; speak(board.cue); }
  else sparkle();
  render();
  $('tally').focus({preventScroll:true});
}
function advance() {
  if (phase==='trial') {
    phase='choose';
    idle=echo=0;
    showBoard();
    render();
    speak(board.cue);
    if (misses>=2) hint();
  } else if (phase==='fitting') ask();
  else if (phase==='won' && state.job%4===3) town(false);
  else if (phase==='won' || phase==='town') {
    $('lots').replaceChildren();
    state = next(state);
    ask(true);
  }
}
function hint() {
  $('choices').children[board.choices.indexOf(board.answer)]?.classList.add('guide');
}
function tick(t) {
  const dt = previousTime ? Math.min(t-previousTime,100) : 0;
  previousTime = t;
  if (ready() && phase!=='welcome' && phase!=='visit') {
    if (phase==='choose') {
      idle+=dt;
      if (board.job===11 && !sound.speaking && echo<3 && idle>500*echo) {
        sound.effect(bells.indexOf(board.plan[echo]));
        $('stage').querySelector('.melody')?.classList.remove('melody');
        $('stage').querySelectorAll('.note')[echo]?.classList.add('melody');
        idle=echo*500;
        echo++;
      }
      if (idle>6000) hint();
      if (idle>11500) { idle=echo=0; speak(board.cue); }
    } else {
      wait-=dt;
      if (wait<=0 && !sound.speaking) advance();
    }
  }
  requestAnimationFrame(tick);
}
function block(reason,enabled) {
  if (blocks.has(reason)===enabled) return;
  if (enabled) {
    if (playing()) void account.checkpoint();
    blocks.add(reason);
    clearDrag();
    if (!sound.speaking && blocks.size===1) activeClip=null;
  } else blocks.delete(reason);
  previousTime = 0;
  sound.sync(!blocks.size && phase!=='welcome');
  render();
  if (!blocks.size && phase!=='welcome' && activeClip) speak(activeClip);
}
function apply(snapshot,loading) {
  sound.sync(false);
  clearDrag();
  phase='welcome';
  state=snapshot;
  board=activeClip=overlay=null;
  for (const id of ['stage','lots','choices']) $(id).replaceChildren();
  $('panel').close();
  block('loading',loading);
  sparkle();
  render();
}
$('start').onclick = () => {
  if (phase!=='welcome' || !ready()) return;
  sound.unlock();
  sound.sync(true);
  const start = !state || settled(state);
  state = state?next(state):fresh();
  ask(start);
};
$('tally').onclick = () => {
  if (!ready() || !state?.repairs || !['welcome','choose'].includes(phase)) return;
  sound.unlock();
  town(true);
};
$('back').onclick = () => {
  leaveTown();
  if (phase==='welcome') $('start').click();
};
$('stage').onclick = () => {
  if (playing() && board.answer==='button') $('choices').firstElementChild.click();
};
$('hear').onclick = () => {
  if (!playing()) return;
  idle=echo=0;
  speak(board.cue);
  hint();
};
$('mute').onclick = () => {
  if (!ready()) return;
  sound.unlock();
  sound.prefs.muted = !sound.prefs.muted;
  sound.save();
  if (playing() && !sound.prefs.muted) speak(board.cue);
  render();
};
function settings() {
  if (!ready()) return;
  block('settings',true);
  const home=phase==='welcome';
  $('title').textContent = home?'Settings':'Paused';
  $('resume').querySelector('span').textContent = home?'Back':'Play';
  $('muted').checked = sound.prefs.muted;
  for (const key of ['music','effects','speech']) $(key).value = sound.prefs[key];
  $('panel').showModal();
  $('panel').scrollTop=0;
  if (!overlay) analytics.track('feature_used',{feature:'settings'});
}
$('settings').onclick = settings;
$('resume').onclick = ()=>$('panel').close();
$('panel').onclose = () => {
  if (phase!=='welcome') sound.unlock();
  if (!$('panel').open) block('settings',false);
};
$('full').hidden = !document.fullscreenEnabled;
$('full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { $('full').hidden=true; }
};
document.addEventListener('fullscreenchange',()=>{ $('full').textContent=document.fullscreenElement?'Exit full screen':'Full screen'; });
for (const key of Object.keys(sound.prefs)) $(key).oninput = () => {
  sound.prefs[key] = key==='muted'?$(key).checked:$(key).valueAsNumber;
  sound.save();
  render();
};
for (const id of ['scores','privacy']) $(id).addEventListener('click',()=>{
  overlay=id==='scores'?'rankings':id;
  $('panel').close();
},true);
function sharedBlock(reason,enabled) {
  // Settings owns the intentional pause even while a shared panel is on top.
  if (!enabled && overlay===reason) {
    block('settings',true);
    block(reason,false);
    if (!$('panel').open) $('panel').showModal();
    overlay=null;
    return;
  }
  block(reason,enabled);
}
window.addEventListener('keydown',e=>{
  if (e.repeat && ['Enter',' ','Escape'].includes(e.key)) e.preventDefault();
  if (e.repeat || !ready()) return;
  if (e.key==='Escape') {
    e.preventDefault();
    if (phase==='visit') leaveTown(); else settings();
  }
  if (!playing()) return;
  const index = ['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.key);
  if (index>=0 || /^[123]$/.test(e.key)) {
    e.preventDefault();
    $('choices').children[index>=0?index:Number(e.key)-1]?.click();
  }
});
const focus = ()=>block('background',document.hidden || !document.hasFocus());
window.addEventListener('blur',()=>block('background',true));
window.addEventListener('focus',focus);
window.addEventListener('pagehide',()=>block('background',true));
window.addEventListener('pageshow',focus);
document.addEventListener('visibilitychange',focus);
void analytics.ready.then(client=>{
  const root = document.querySelector('[data-arcade-analytics]')?.shadowRoot;
  theme(root);
  const panel = root?.querySelector('.consent-panel');
  if (!panel || !client) return;
  $('privacy').hidden=false;
  $('privacy').onclick=()=>client.showSettings();
  new MutationObserver(()=>{
    document.body.classList.toggle('show-privacy',!panel.hidden);
    sharedBlock('privacy',!panel.hidden);
  }).observe(panel,{attributes:true,attributeFilter:['hidden']});
});
focus();
render();
requestAnimationFrame(tick);
void account.open().then(()=>analytics.loaded());
