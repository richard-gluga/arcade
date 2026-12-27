import { campaign, storyTask } from './campaign.js';
import { normalize, emptyState, points, readyToAccuse } from './progress.js';
import { rooms, objections, connects, caseFile, objective, verdict, addEvidence, challenge } from './case.js';
import { renderScene, move, guide } from './scene.js';
import { icon } from './icons.js';
import { setChapter, unlock, adjust, sound, soundState, playNotes, prefs } from './audio.js';
import { connect, checkpoint, persist, ready, leaders, saves } from './platform.js';
import { createGameAnalytics } from './arcade-sdk.js';
import * as views from './views.js';

const $ = id => document.getElementById(id);
const panel = $('panel'), sheet = $('sheet');
let round = 0, picked = [];
let state = emptyState(), shared = false, view = '', answers = [], puzzle, origin;
const isPlaying = () => ready() && ['active','interlude'].includes(state.phase) && !shared &&
  !['menu','reset','brief'].includes(view) && !document.hidden && true;
const analytics = createGameAnalytics({ gameId:'last-encore', mode:()=> 'investigation', isPlaying });
const feature = feature => analytics.track('feature_used', {feature});
const event = action => analytics.track('encore_action', {action});
const syncSound = () => soundState(shared, ['menu','brief','reset'].includes(view));
function overlay(open) {
  shared = open;
  syncSound();
}
function refresh() {
  setChapter(state.chapter);
  renderScene(state,state.chapter || state.phase==='interlude' ? storyTask(state) : objective(state)[0]);
}
function save() {
  state.best = Math.max(state.best, points(state));
  persist(state);
  refresh();
}
function show(name,html) {
  const wasOpen = panel.open;
  if (!wasOpen) origin = document.activeElement;
  view = name;
  panel.className = name;
  sheet.innerHTML = html;
  if (!wasOpen) panel.showModal();
  sheet.scrollTop=0;
  $('heading').focus({preventScroll:true});
  syncSound();
}
function close() {
  panel.close();
  view = '';
  puzzle = null;
  syncSound();
  if (origin?.isConnected) origin.focus({preventScroll:true});
  origin = null;
}
function restore(snapshot) {
  if (panel.open) close();
  novel.clear();
  state = normalize(snapshot);
  answers = [];
  refresh();
}
function start() {
  if (state.phase !== 'new') return;
  state.phase='active';
  analytics.start('investigation');
  save();
}
function restart(next) {
  checkpoint();
  if (['active','interlude'].includes(state.phase)) analytics.end('quit');
  novel.clear();
  const variant=(state.variant + Number(next)) % 4;
  const best=state.best;
  close();
  state={...emptyState(),variant,best};
  answers=[];
  start();
  if (next) show('brief',views.brief(state));
}
function travel(id) {
  start();
  close();
  state.room=(id+rooms.length)%rooms.length;
  save();
  sound('move');
}
function discover(id,review=false) {
  const fresh = state.phase !== 'solved' && addEvidence(state,id);
  if (fresh) {
    save();
    event('discovery');
    if (id!==3) sound('clue');
  }
  show('clue',views.clue(state,id,fresh,review));
}
function inspect(id) {
  start();
  if (![2,3,4,5,13].includes(id) || state.clues.includes(id)) return discover(id);
  const tiles=['Ⅰ','Ⅱ','Ⅲ','◆','◆','Ⅰ','Ⅲ','Ⅱ'];
  for (let i=tiles.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [tiles[i],tiles[j]]=[tiles[j],tiles[i]];
  }
  puzzle={id,rpm:0,played:'',dials:[0,0,0,0],scraps:[],turned:[],tiles};
  show('puzzle',views.puzzle(state,id));
}
function feedback(message,miss=true) {
  $('feedback').textContent=message;
  if (miss) sound('miss');
  $('feedback').scrollIntoView({block:'nearest'});
}
function solve(act,n,b) {
  const {id,dials,turned,tiles,scraps} = puzzle;
  const {notes, code} = caseFile(state.variant);
  if (act==='tip') {
    if (!state.hints.includes(n)) {
      state.hints.push(n); save(); event('hint');
    }
    b.replaceWith(Object.assign(document.createElement('p'),{
      className:'label', textContent: views.tips[n],
    }));
    sheet.scrollTop=sheet.scrollHeight;
  } else if (act==='rpm') {
    puzzle.rpm=n;
    sheet.querySelectorAll('.speed').forEach(el=>el.setAttribute('aria-pressed',el===b));
    sound('tick');
  } else if (act==='play') {
    if (!puzzle.rpm) return feedback('Choose a speed first.');
    if (puzzle.rpm!==78) {
      playNotes(notes.slice(0,2),puzzle.rpm/78);
      return feedback('The tune is too '+(puzzle.rpm<78?'slow.':'fast.'),false);
    }
    playNotes(notes);
    discover(id);
  } else if (act==='listen') {
    playNotes(notes);
  } else if (act==='note') {
    playNotes(n);
    if (puzzle.played.length===4) puzzle.played='';
    puzzle.played+=n;
    $('played').textContent=[...puzzle.played.padEnd(4,'—')].join(' ');
    $('feedback').textContent='';
    if (puzzle.played===notes) discover(id);
    else if (puzzle.played.length===4) feedback('The catch stays shut. Play four notes again.');
  } else if (act==='up'||act==='down') {
    dials[n]=(dials[n]+(act==='up'?1:9))%10;
    b.parentNode.querySelector('output').value=dials[n];
    sound('tick');
  } else if (act==='unlock') {
    if (dials.join('')!==code) return feedback('Locked. Check the white key numbers.');
    sound('lock'); discover(id);
  } else if (act==='scrap') {
    if (scraps.length!==n) return feedback('That edge doesn’t fit yet. Try a different scrap.');
    sound('page');
    $('feedback').textContent='';
    b.disabled=true;
    $('assembled').append(b);
    scraps.push(n);
    if (scraps.length===4) discover(id);
  } else if (act==='coin') {
    if (turned.length===2) {
      for (const el of turned) {
        el.innerHTML='<span>♛</span>'; el.classList.remove('flipped');
      }
      turned.length=0;
    }
    if (turned.includes(b)) return;
    sound('splash');
    b.textContent=tiles[n]; b.classList.add('flipped');
    turned.push(b);
    if (turned.length<2) return;
    if (turned[0].textContent!==turned[1].textContent) return feedback('Different marks. Try another pair.',false);
    if (tiles[n]==='◆') return discover(id);
    for (const el of turned) el.disabled=true;
    turned.length=0;
    feedback('A pair of pennies. Keep looking for two blue diamonds.',false);
  }
}
function hear(i,which) {
  const index=i*2+which;
  if (!state.asked.includes(index) && state.phase!=='solved') {
    state.asked.push(index); save();
  }
  show('interview',views.interview(state,i,which?'alibi':'claim'));
}
function present(i,id) {
  if (!challenge(state,i,id)) return feedback('“I’m afraid that proves nothing.” Try another clue or keep searching.');
  save(); checkpoint(); sound('lie'); event('contradiction');
  show('interview',views.interview(state,i,'rebuttal','Lie exposed  ·  +50'));
}
function submit() {
  if (!readyToAccuse(state) || state.phase!=='active') return;
  if (![0,1,2,3].every(i=>answers[i]>=0)) return feedback('Answer all four questions before presenting your case.');
  const error=verdict(state.variant,answers);
  event('accusation');
  if (error>=0) {
    state.mistakes=Math.min(99,state.mistakes+1);
    save();
    return feedback(['The pin and the photograph tell a different story.', 'Read the announcement from the safe again.',
      'Which drink carried the blue syrup?', 'Who could have arranged an encore without a pianist?'][error]);
  }
  rebuttal(0);
}
function rebuttal(step) {
  round=step;
  picked=[];
  sound('objection');
  show('confrontation',views.confrontation(state,round,picked));
}
function connectClues(id) {
  if (view!=='confrontation' || !objections[round].pool.includes(id)) return;
  picked = picked.includes(id) ? [] : [...picked,id];
  if (picked.length<2) {
    sound('page');
    show('confrontation',views.confrontation(state,round,picked));
    return;
  }
  if (!connects(round,picked)) {
    picked=[];
    show('confrontation',views.confrontation(state,round,picked));
    return feedback(objections[round].hint);
  }
  if (!round) {
    sound('lie');
    return show('deduction',views.deduction(state));
  }
  novel.handle('conclude');
}
function mute() {
  const label=prefs.mute?'Unmute audio':'Mute audio';
  $('mute').title=label;
  $('mute').setAttribute('aria-label',label);
  $('mute').innerHTML=icon(prefs.mute?'silent':'sound');
}
async function action(command,b) {
  if (!ready() || shared) return;
  const [act,id,extra]=command.split(':'), n=Number(id);
  if (novel.handle(act,id,extra)) return;
  switch (act) {
    case 'close': return close();
    case 'next': return travel(state.room+1);
    case 'prev': return travel(state.room-1);
    case 'room': return travel(n);
    case 'panRight': case 'panLeft': start(); return move(act==='panRight'?1:-1);
    case 'lead': {
      const target=objective(state)[1];
      if (!target.startsWith('spot:')) return action(target);
      const clue=Number(target.slice(5));
      travel(Math.floor(clue/5)); guide(clue);
      return;
    }
    case 'spot': return inspect(n);
    case 'review': return discover(n,true);
    case 'brief': case 'book': case 'hint': case 'reset': case 'map': case 'menu': case 'suspects':
      if (act==='menu') { checkpoint(); feature('settings'); }
      if (act==='suspects') start();
      sound('page');
      return show(act,views[act](state));
    case 'interview': start(); return show(act,views.interview(state,n));
    case 'ask': return hear(n,Number(extra));
    case 'truth': return show('interview',views.interview(state,n,'rebuttal'));
    case 'present': return show(act,views.present(state,n));
    case 'show': return present(n,Number(extra));
    case 'accuse':
      return show('accuse',views.accuse(state,answers));
    case 'answer':
      answers[n]=Number(extra);
      sound('page');
      return show('accuse',views.accuse(state,answers));
    case 'revise':
      delete answers[n];
      return show('accuse',views.accuse(state,answers));
    case 'connect': return connectClues(n);
    case 'objection': return rebuttal(1);
    case 'verdict': return submit();
    case 'replay': case 'again': return restart(act==='replay');
    case 'mute': adjust('mute',!prefs.mute); mute(); sound('tick'); return;
    case 'full':
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
        if (view==='menu') show('menu',views.menu(state));
      } catch { $('status').textContent='Fullscreen unavailable'; }
      return;
    case 'rank':
      close(); feature('leaderboard'); return leaders($('menu'));
    case 'privacy': {
      const client=await analytics.ready;
      if (view!=='menu') return;
      if (!client) { $('status').textContent='Analytics unavailable on this device'; return; }
      close(); client.showSettings(); return;
    }
    case 'home':
      checkpoint();
      await saves?.serial;
      location.assign('/'); return;
    default:
      if (view==='puzzle') solve(act,act==='note'?id:n,b);
  }
}

document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');
  if (b) { unlock(); void action(b.dataset.act,b); }
  else if (e.target===panel && (e.clientX<panel.offsetLeft || e.clientX>panel.offsetLeft+panel.offsetWidth ||
    e.clientY<panel.offsetTop || e.clientY>panel.offsetTop+panel.offsetHeight)) close();
});
panel.addEventListener('cancel',e=>{ e.preventDefault(); close(); });
panel.addEventListener('input',e=>{
  const el=e.target;
  if (el.id==='silent') { adjust('mute',el.checked); mute(); }
  if (['music','effects'].includes(el.id)) {
    adjust(el.id,Number(el.value)); el.nextElementSibling.value=el.value;
  }
});
panel.addEventListener('change',e=>{ if (e.target.id==='effects') sound('page'); });
document.addEventListener('keydown',e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || shared || !ready() || e.repeat) return;
  unlock();
  if (panel.open) {
    if (view==='puzzle' && puzzle?.id===2 && sheet.querySelector('.piano') && /^[a-g]$/i.test(e.key)) action('note:'+e.key.toUpperCase());
    return;
  }
  const cmd={Escape:'menu',ArrowLeft:'prev',ArrowRight:'next',m:'map',b:'book',s:'suspects',h:'hint'}[e.key];
  if (cmd) { e.preventDefault(); action(cmd); }
});
for (const type of ['blur','focus','pageshow','pagehide']) window.addEventListener(type,syncSound);
document.addEventListener('visibilitychange',syncSound);
const novel=campaign({get:()=>state,show,close,save,checkpoint,event,
  finish:()=>analytics.end('won'),feedback,travel});
mute();
refresh();
$('game').inert=true;
void connect({get:()=>state,restore,overlay,active:isPlaying,feature}).then(()=>{
  $('game').inert=false;
  void analytics.ready.then(client=>{ if (client) observePrivacy(document.querySelector('[data-arcade-analytics]')); });
  analytics.loaded();
});
function observePrivacy(host) {
  // The shared privacy control lives in the game menu, including before the first clue.
  const privacy=host?.shadowRoot?.querySelector('section');
  if (!privacy) return;
  const observer = new MutationObserver(()=>{ $('game').inert = !privacy.hidden; overlay(!privacy.hidden); });
  observer.observe(privacy,{attributes:true,attributeFilter:['hidden']});
}
