import {controls} from './input.js';
import {rooms, tasks, prizes, visit, praise, numbers, advance, helpNeeded, choose, putAway, finished, destination, layout, restore} from './game.mjs';
import {playtime} from './activity.js';
import {paintPip, piece, furniture} from './art.js';
import {room} from './room.js';
import {showHouse, showMission, sing, decorations} from './house.js';
import {Sound} from './audio.js';

const play = document.querySelector('#play');
const cue = document.querySelector('#cue');
const pip = document.querySelector('#pip');
const guide = document.querySelector('#guide');
const pause = document.querySelector('#pause');
const resume = document.querySelector('#resume');
const overlay = document.querySelector('#break');
const next = document.querySelector('#next');
const sound = document.querySelector('#sound');
const get = id => document.getElementById(id);
const music = get('music'), stage = get('stage'), album = get('album'), mission = get('mission');
const area = get('activity'), count = get('count'), reward = get('reward');
const audio = new Sound(syncIcons);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const key = 'arcade.tidy_with_pip.progress';

let data;
try { data = JSON.parse(localStorage.getItem(key)); } catch { /* Optional in the arcade sandbox. */ }
const house = restore(data);
let game = house.rounds[house.active] || visit(house,house.active);
audio.muted = house.muted;
function save() {
  house.muted = audio.muted;
  try { localStorage.setItem(key, JSON.stringify(house)); } catch { /* Continue in memory. */ }
}

let scene, view, things, homes, drag;
let hintTimer, smileTimer, exampleTimer, voice;
let paused = false, usingKeys = false;
const loose = () => things.filter(b => !b.hidden && !b.classList.contains('landing'));
function syncIcons() {
  sound.setAttribute('aria-pressed',String(!audio.muted));
  play.classList.toggle('singing',audio.music && !audio.muted);
  sing(mission,audio);
  music.setAttribute('aria-pressed',String(audio.music && !audio.muted));
}

function position(button, box) {
  button.style.left = box.x - box.w/2 + 'px';
  button.style.top = box.y - box.h/2 + 'px';
  button.style.width = box.w + 'px';
  button.style.height = box.h + 'px';
}

function object(parent, name) {
  const button = document.createElement('button');
  button.setAttribute('aria-label', name);
  button.append(document.createElement('canvas'));
  parent.append(button);
  return button;
}

function start() {
  clearTimeout(exampleTimer);
  cancelDrag();
  audio.silence();
  stage.querySelector('.example')?.remove();
  get('house').setAttribute('aria-pressed','false');
  get('house').setAttribute('aria-label','Visit Pip’s house');
  stage.hidden = false;
  area.replaceChildren();
  mission.hidden = album.hidden = true;
  scene = rooms[game.room];
  const items = document.querySelector('#things');
  const places = document.querySelector('#homes');
  items.replaceChildren();
  places.replaceChildren();
  things = scene.pieces.slice(0,game.count).map(([, name], i) => {
    const button = object(items, name);
    button.className = 'thing';
    button.hidden = game.away.includes(i);
    button.onpointerdown = e => pickUp(e,i);
    button.onpointermove = move;
    button.onpointerup = release;
    button.onlostpointercapture = cancelDrag;
    button.onclick = e => {
      // Physical taps are already handled on release. Preserve assistive clicks.
      if (e.detail === 0) select(i);
    };
    return button;
  });
  homes = Object.entries(scene.homes).map(([id, [name]]) => {
    const button = object(places, name);
    button.className = 'home';
    button.dataset.home = id;
    button.onclick = () => tryHome(button);
    return button;
  });
  next.querySelector('span').textContent = advance(house) === undefined ? 'House' : 'Next';
  items.hidden = game.playing;
  area.hidden = !game.playing;
  count.replaceChildren(...things.map(() => document.createElement('i')));
  stage.dataset.dance = (game.room+house.wins[game.room])%3;
  render();
  update();
  if (usingKeys) focusOn(primary());
}

function drawHome(button) {
  const name = button.dataset.home;
  const stored = game.away.map(i => scene.pieces[i]).filter(p => p[2] === name).map(p => p[0]);
  furniture(button.firstChild,view.homes[homes.indexOf(button)],name,stored);
}

function pose(smile) {
  clearTimeout(smileTimer);
  paintPip(pip.firstChild,view.pip,smile || finished(game));
  if (smile && !finished(game)) smileTimer = setTimeout(() => pose(false),950);
}

function render() {
  cancelDrag();
  const w = play.clientWidth, h = play.clientHeight;
  if (!w || !h) return;
  view = layout(w,h,things.length);
  if (game.replay) view.pieces.reverse();
  const earned = decorations(house,scene).filter(kind=>!finished(game) || prizes[scene.id]!==kind);
  room(get('room'),w,h,view,scene,earned,game.playing ? null : game.lines);
  if (!album.hidden) showHouse(album,house,enter);
  things.forEach((button,i) => {
    position(button,view.pieces[i]);
    piece(button.firstChild,view.pieces[i],scene.pieces[i][0]);
  });
  homes.forEach((button,i) => {
    position(button,view.homes[i]);
    drawHome(button);
  });
  pose(false);
  positionPip();
  if (game.playing) paintActivity();
  else area.replaceChildren();
  trail();
}

function prompt(label,clip) {
  cue.textContent = label;
  voice = clip;
}
function paintActivity() {
  area.replaceChildren();
  playtime({game,scene,view,area,make:object,position,sound:audio,pip,save,motion,usingKeys:()=>usingKeys,prompt,finish:tidy,change});
}
function change() {
  save();
  paintActivity();
  update();
  if (usingKeys) focusOn(primary());
}

function tidy() {
  game.playing = false;
  save();
  area.replaceChildren();
  area.hidden = true;
  get('things').hidden = false;
  if (scene.id === 'draw') room(get('room'),view.w,view.h,view,scene,decorations(house,scene),game.lines);
  if (scene.id === 'dress') pose(false);
  update();
  if (usingKeys) focusOn(primary());
  if (scene.id === 'stack') {
    const stack = view.homes[1];
    if (!motion.matches) things.forEach((button,i) => {
      const b = view.pieces[i];
      button.animate([{transform:'translate('+(stack.x-b.x)+'px,'+(stack.y-b.y)+'px) scale(.45) rotate(-40deg)'},{}],
        {duration:420+i*75,easing:'ease-out'});
    });
    audio.say('show','blocks','yourturn');
    // Demonstrate with a spare block. All three of the child's blocks still count.
    const sample = document.createElement('canvas');
    area.after(sample);
    sample.className = 'example';
    const size = view.pip.w*.39;
    const from = {x:view.pip.x-view.pip.w*.23,y:view.pip.y+view.pip.h*.31,w:size,h:size};
    const target = view.homes[0];
    piece(sample,from,'sunBlock');
    position(sample,from);
    sample.animate([{opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.4},
      {opacity:1,transform:'translate('+(target.x-from.x)+'px,'+(target.y-from.y-target.h*.21)+'px) scale(.9)',offset:.87},
      {opacity:0,transform:'translate('+(target.x-from.x)+'px,'+(target.y-from.y)+'px) scale(.6)'}],
      {duration:motion.matches?0:1750,delay:motion.matches?0:280}).onfinish=()=>sample.remove();
    prompt('Watch me!','show');
    exampleTimer = setTimeout(()=>{if (!paused && !stage.hidden) update();},2150);
  } else if (scene.id === 'toyplay') {
    choose(game,0);
    update();
    prompt('Does it go here?', 'oops');
    if (!motion.matches) {
      play.classList.add('thinking');
      hintTimer = setTimeout(()=>play.classList.remove('thinking'),1850);
    }
    audio.say('oops');
    const box = view.homes[0];
    const b = things[0];
    const pt = view.pieces[0];
    if (!motion.matches) b.animate([{transform:'translate('+(box.x-pt.x)+'px,'+(box.y-pt.y)+'px) scale(.65)'},{}],
      {duration:1850,easing:'cubic-bezier(1,0,.85,.15)'});
    if (usingKeys) focusOn(homes[1]);
  } else {
    if (!motion.matches && ['wind','dress','splash','spin'].includes(scene.id)) {
      things.forEach((b,i)=>{
        const pt=view.pieces[i], wind=scene.id==='wind';
        const x=wind ? (i%2?-1:1)*view.w*.55 : view.pip.x-pt.x;
        const y=wind ? -view.h*.55 : view.pip.y-pt.y;
        b.animate([{transform:'translate('+x+'px,'+y+'px) scale(.35) rotate(-65deg)'},{}],
          {duration:(wind?720:400)+65*i,easing:'ease-out'});
      });
    }
    audio.say(voice);
  }
}

function positionPip() {
  const box = view.pip;
  position(pip,finished(game) ? {...box,y: play.clientHeight * .75 - box.h * .4} : box);
}

function trail() {
  const to = destination(game);
  guide.style.display = to && !drag?.moving ? '' : 'none';
  if (!to || drag?.moving) return;
  const a = view.pieces[game.held];
  const b = view.homes[homes.findIndex(button => button.dataset.home === to)];
  const dot = Math.max(6,Math.min(a.w,b.w) * .06);
  const endX = b.x + (to === 'books' ? b.w * .21 : 0);
  const bend = b.y + b.h * .62;
  // Keep a long trail below Pip's face. From the bottom row in portrait,
  // steer between the two things closer to the furniture.
  const startX = view.portrait && a.y > view.rug.y ? view.rug.x : a.x;
  const curve = `M${a.x} ${a.y} C${startX} ${bend} ${endX} ${bend} ${endX} ${b.y}`;
  for (const path of guide.children) {
    path.setAttribute('d', curve);
    path.setAttribute('stroke-width',dot);
    path.setAttribute('stroke-dasharray','.1 '+(dot*1.86));
  }
}

function update(waitForChoice = false) {
  clearTimeout(hintTimer);
  clearTimeout(exampleTimer);
  const done = finished(game);
  if (!game.playing) {
    const home = destination(game);
    if (done) prompt('Room to dance!','cheer');
    else if (home) prompt(scene.homes[home][1],home);
    else if (game.away.length === game.count-1) prompt('Find the last one!','last');
    else if (scene.id === 'spin') prompt('Find a matching sock!', 'pair');
    else if (game.away.length) prompt('What’s next?', 'find');
    else prompt('Let’s tidy up!', 'ready');
  }
  syncIcons();
  count.hidden = game.playing || done;
  [...count.children].forEach((el,i)=>el.classList.toggle('full',i<game.away.length));
  things.forEach((b,i) => {
    b.classList.remove('hint');
    b.classList.toggle('held',i === game.held);
    b.setAttribute('aria-pressed',String(i === game.held));
  });
  homes.forEach(b => {
    b.classList.toggle('hint', b.dataset.home === destination(game));
    b.disabled = done || game.playing;
    b.hidden = game.playing && ((scene.id==='draw' && b.dataset.home==='brushes' && game.lines?.length) ||
      (scene.id==='picnic' && game.steps.length===game.count && b.dataset.home==='cups'));
  });
  pip.classList.toggle('dance',done);
  pip.setAttribute('aria-label',done ? 'Celebrate with Pip' : 'Ask Pip for help');
  next.hidden = get('finish').hidden = reward.hidden = !done;
  if (done) piece(reward.firstChild,{w:220,h:220},prizes[scene.id]);
  positionPip();
  trail();
  play.classList.toggle('thinking', waitForChoice);
  if (!album.hidden) voice = 'choose';
  if (!mission.hidden) voice = game.did?'helped':tasks[scene.id][0];
  if (paused || done || stage.hidden) return;
  if (waitForChoice) hintTimer = setTimeout(() => {
    play.classList.remove('thinking');
    if (scene.pieces[game.held]?.[0] !== 'bigBear') audio.say(destination(game));
  },2200);
  else if (game.held === null) hintTimer = setTimeout(() => primary()?.classList.add('hint'),3500);
}

function select(i) {
  if (paused || game.playing || finished(game) || game.away.includes(i)) return;
  const waitForChoice = house.skill >= 3 && game.away.length > 0 && game.held !== i && !usingKeys;
  stage.querySelector('.example')?.remove();
  for (const anim of things[i].getAnimations()) anim.cancel();
  choose(game,i);
  update(waitForChoice);
  audio.pop();
  if (scene.pieces[i][0] === 'bigBear') audio.say('together','big');
  else audio.say(waitForChoice ? 'find' : destination(game));
}

function help(home) {
  update();
  if (finished(game)) {
    sparkle(pip);
    audio.say('cheer');
    return;
  }
  clearTimeout(hintTimer);
  if (game.playing) {
    primary()?.classList.add('hint');
    return audio.say(voice);
  }
  helpNeeded(house,game);
  if (game.held === null) {
    const candidate = loose().find(b => scene.pieces[things.indexOf(b)][2] === home);
    (candidate || loose()[0])?.classList.add('hint');
    prompt('Tap a picture!', 'tap');
  }
  audio.say(voice);
}

function sparkle(button) {
  if (motion.matches) return;
  const count = finished(game) ? 16 : 8;
  const {offsetLeft, offsetTop, offsetWidth, offsetHeight} = button;
  for (let i = 0; i < count; i++) {
    const spark = document.createElement('i');
    spark.className = 'spark';
    spark.style.left = offsetLeft + offsetWidth/2 + 'px';
    spark.style.top = offsetTop + offsetHeight/2 + 'px';
    spark.style.backgroundColor = ['#fff9b0','#ffb82c','white','#ff8168'][i%4];
    play.append(spark);
    const angle = i * 2 * Math.PI / count;
    const fly = r => `translate(-50%,-50%) translate(${Math.cos(angle)*offsetWidth*r}px,${Math.sin(angle)*offsetHeight*r}px)`;
    spark.animate([{transform:fly(.24)+' scale(0)'},{transform:fly(.45)+' scale(1.25)',offset:.35},
      {transform:fly(.65)+' scale(0)'}], {duration:650 + i%3*93}).onfinish = () => spark.remove();
  }
}

function tryHome(button) {
  if (paused || game.playing || drag || finished(game)) return;
  const i = game.held;
  if (i === null || button.dataset.home !== destination(game)) {
    help(button.dataset.home);
    return;
  }
  const b = things[i];
  const from = b.getBoundingClientRect();
  const to = button.getBoundingClientRect();
  const dx = to.x + to.width/2 - (from.x + from.width/2);
  const dy = to.y + to.height*.4 - (from.y + from.height/2);
  b.classList.add('landing');
  b.classList.remove('held');
  b.style.transform = '';
  const start = view.pieces[i];
  const parent = play.getBoundingClientRect();
  const sx = from.x + from.width/2 - start.x - parent.x;
  const sy = from.y + from.height/2 - start.y - parent.y;
  const transform = (x,y,k) => 'translate('+x+'px,'+y+'px) scale('+k+')';
  const flight = b.animate([
    {transform:transform(sx,sy,1.05)},
    {transform:transform(sx+dx*.5,sy+dy*.5-from.height*.26,.9)},
    {transform:transform(sx+dx,sy+dy,.47)}
  ], {duration: motion.matches ? 0 : 340, easing: 'ease-in-out'});
  guide.style.display = 'none';
  // Commit once. The other objects remain playable during the landing.
  putAway(game,button.dataset.home);
  if (!game.helped) house.skill = Math.min(4,house.skill+1);
  game.helped = false;
  const done = finished(game);
  if (done) {
    praise(house,game);
    stage.dataset.dance = (game.room+house.wins[game.room])%3;
  }
  save();
  update();
  const n = game.away.length;
  const extra = scene.id === 'spin' ? ['matched'] : [];
  if (done) extra.push('cheer','mission');
  else if (n === game.count-1) extra.push('last');
  else if (scene.id === 'toyplay' && i === 0) extra.push('helped');
  audio.say(numbers[n-1], ...extra);
  audio.note(n-1);
  if (scene.pieces[i][0] === 'bigBear' && !motion.matches) {
    pip.animate([{},{transform:'translate(-24%, -12%) rotate(-9deg)'},{}],{duration:650});
  }
  flight.onfinish = () => {
    if (!things.includes(b)) return;
    b.hidden = true;
    drawHome(button);
    pose(true);
    if (!stage.hidden) sparkle(button);
  };
  if (usingKeys) focusOn(primary());
}

function pickUp(e,i) {
  if (paused || !e.isPrimary || e.button !== 0 || drag) return;
  const button = things[i];
  button.setPointerCapture(e.pointerId);
  drag = {id:e.pointerId, button, x:e.clientX, y:e.clientY, moving:false};
  select(i);
}

function move(e) {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moving && Math.hypot(dx,dy) < 12) return;
  drag.moving = true;
  drag.button.classList.add('dragging');
  drag.button.style.transform = 'translate('+dx+'px,'+dy+'px)';
  guide.style.display = 'none';
}

function cancelDrag() {
  if (!drag) return;
  drag.button.classList.remove('dragging');
  drag.button.style.transform = '';
  drag = null;
  trail();
}

function release(e) {
  if (drag?.id !== e.pointerId) return;
  move(e);
  const {button,moving} = drag;
  if (!moving) return cancelDrag();
  const target = homes.find(b => b.dataset.home === destination(game));
  const r = target.getBoundingClientRect();
  const pad = Math.min(32, r.width * .12);
  if (e.clientX >= r.left-pad && e.clientX <= r.right+pad &&
      e.clientY >= r.top-pad && e.clientY <= r.bottom+pad) {
    button.classList.remove('dragging');
    drag = null;
    tryHome(target);
  } else {
    cancelDrag();
    help();
  }
}

function primary() {
  if (!album.hidden) return album.querySelector('button');
  if (!mission.hidden) return mission.querySelector('.action:not([hidden])');
  if (finished(game)) return next;
  if (game.playing) return area.querySelector(".ready:enabled") || area.querySelector(".play-piece:enabled") || area.querySelector("button:enabled");
  return homes.find(b => b.dataset.home === destination(game)) || loose()[0];
}

function focusOn(button) {
  document.querySelector('.focus')?.classList.remove('focus');
  if (!button) return;
  button.focus({preventScroll:true});
  button.classList.add('focus');
}

function setPause(value) {
  if (paused === value) return;
  paused = value;
  cancelDrag();
  play.inert = paused;
  overlay.hidden = !paused;
  audio.sync(paused);
  for (const animation of play.getAnimations({subtree:true})) {
    if (paused) animation.pause();
    else animation.play();
  }
  if (usingKeys) focusOn(paused ? resume : primary());
  update();
}

pause.onclick = () => setPause(true);
resume.onclick = () => setPause(false);
document.addEventListener('visibilitychange',() => {
  if (document.hidden) setPause(true);
});
pip.onclick = () => help();
sound.onclick = () => {
  audio.muted = !audio.muted;
  audio.sync(paused);
  if (!audio.muted) audio.say(!mission.hidden && game.did ? 'helped' : voice);
  syncIcons();
  save();
};
music.onclick = () => {
  const on = !audio.music || audio.muted;
  if (on) audio.muted = false;
  audio.song(on);
  save();
};
function enter(index) {
  game = visit(house,index);
  start();
  save();
  audio.say(voice);
}
function openHouse() {
  cancelDrag();
  clearTimeout(exampleTimer);
  clearTimeout(hintTimer);
  stage.hidden = mission.hidden = true;
  album.hidden = false;
  get('house').setAttribute('aria-pressed','true');
  get('house').setAttribute('aria-label','Return to Pip');
  showHouse(album,house,enter);
  voice = 'choose';
  audio.say(voice);
  if (usingKeys) focusOn(primary());
}
function after() {
  const index = advance(house);
  if (index === undefined) openHouse();
  else enter(index);
}
next.onclick = after;
get('house').onclick = () => {
  if (album.hidden) return openHouse();
  start();
  audio.say(voice);
};
audio.tune.ontimeupdate = () => sing(mission,audio);
get('try').onclick = () => {
  stage.hidden = true;
  mission.hidden = false;
  voice = showMission({mission,scene,game,house,audio,save,after});
  audio.say('mission',voice);
  if (usingKeys) focusOn(primary());
};
document.addEventListener('pointerdown',e => {
  if (!e.isPrimary) return;
  usingKeys = false;
  document.querySelector('.focus')?.classList.remove('focus');
  if (!paused) audio.unlock();
},true);

start();
new ResizeObserver(() => {
  if (view?.w !== play.clientWidth || view?.h !== play.clientHeight) render();
}).observe(play);

// One button follows the next suggested choice. Arrows follow the visual rows.
controls(action => {
  if (drag && action !== 'pause') return;
  usingKeys = true;
  if (action === 'pause') return setPause(!paused);
  if (paused) return action === 'pick' ? setPause(false) : focusOn(resume);
  audio.unlock();
  if (action === 'mute') return sound.click();
  const current = document.activeElement;
  const buttons = [...play.querySelectorAll('button:enabled:not(.landing)')].filter(b=>b.offsetWidth);
  if (action === 'pick') {
    const button = buttons.includes(current) ? current : primary();
    button?.click();
    if (things.includes(button)) focusOn(primary());
    return;
  }
  if (!buttons.includes(current)) return focusOn(primary());
  const centers = buttons.map(b => {
    const r = b.getBoundingClientRect();
    return {b,x:r.x+r.width/2,y:r.y+r.height/2};
  });
  const origin = centers.find(t=>t.b===current);
  const horizontal = action === 'left' || action === 'right';
  const dir = action === 'left' || action === 'up' ? -1 : 1;
  function distance(t) {
    const along = dir * (horizontal ? t.x-origin.x : t.y-origin.y);
    const across = Math.abs(horizontal ? t.y-origin.y : t.x-origin.x);
    const extent = horizontal ? view.w : view.h;
    return (along>4 ? along : 2*extent+along) + across*2;
  }
  focusOn(centers.filter(t=>t!==origin).sort((a,b)=>distance(a)-distance(b))[0]?.b);
});
