import { rooms, spots } from './case.js';
import { places, objects, chapters, chapterStart } from './story.js';
import { icon } from './icons.js';
const $ = id => document.getElementById(id);
const pan = $('pan'), scene = $('scene'), edges = $('edges');
let room = -1, width, height, viewWidth, lastPaint=0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const scroll = () => reduced.matches ? 'instant' : 'smooth';
const canvas = $('dust'), ctx = canvas.getContext('2d');
const motes = Array.from({ length: 48 }, () => [Math.random(), Math.random(), Math.random()]);
function paint(t) {
  requestAnimationFrame(paint);
  if (t-lastPaint < 33 || document.hidden || reduced.matches || $('panel').open || !document.hasFocus() || !width) return;
  lastPaint=t;
  ctx.clearRect(0, 0, width, height);
  const windowBox=[[.39,.04,.33,.39],[.59,.08,.16,.38],[.52,.28,.10,.31],null,[.40,.02,.21,.5],[.34,.05,.34,.41],null,[.3,.06,.69,.8],[.25,.05,.32,.49]][room];
  if (windowBox) {
    const [x,y,w,h]=windowBox;
    ctx.strokeStyle='#c4eeff';
    for(const [a,b,v] of motes) {
      const life=(b+t*(.001+v*.0011))%1;
      ctx.globalAlpha=.39*Math.sin(life*Math.PI);
      ctx.beginPath();
      const px=width*(x+a*w),py=height*(y+life*h);
      ctx.moveTo(px,py);
      ctx.lineTo(px-(room===8?22:1.3),py+height*(.008+v*.021));
      ctx.stroke();
    }
  }
  // Motes rising out of the fire, dust caught in the light.
  for (const [x, y, r] of motes) {
    const ember = (room < 2 || room === 3) && r < .36;
    const f = (y + t * (ember ? .00042 : .000028) * (r + .5)) % 1;
    const px = ember ? (room===1 ? .015 : .133) + (x - .5) * .07 : x;
    const py = ember ? (room ? .72 : .56) - f * .23 : 1 - f;
    ctx.globalAlpha = Math.sin(f * Math.PI) * (ember ? .93 : .42);
    ctx.fillStyle = ember ? '#ffd05c' : '#ffdf92';
    ctx.beginPath();
    ctx.arc(px * width + 10 * Math.sin(t * .001 + x * 40), py * height, 1 + r, 0, 2*Math.PI);
    ctx.fill();
  }
}
requestAnimationFrame(paint);
function updateEdges() {
  edges.firstElementChild.hidden = pan.scrollLeft < 3;
  edges.lastElementChild.hidden = pan.scrollLeft + pan.clientWidth >= width - 3;
}
pan.addEventListener('scroll', updateEdges);
export function move(dir) {
  pan.scrollBy({ left: dir * pan.clientWidth * .7, behavior: scroll() });
}
export function guide(id) {
  const target = $('spot' + id);
  pan.scrollTo({ left: target.offsetLeft - pan.clientWidth / 2, behavior: scroll() });
  target.classList.add('guided');
  target.focus({preventScroll:true});
  setTimeout(() => target.classList.remove('guided'), 3500);
}
function fit(center = true) {
  const w = pan.clientWidth, h = pan.clientHeight;
  const fraction = center || !width || width === viewWidth ? .53 : (pan.scrollLeft + viewWidth/2) / width;
  viewWidth = w;
  width = Math.max(w, Math.round(h * 1.58));
  height = Math.min(h * 1.38, Math.max(h, width / 1.79));
  scene.style.width = width + 'px';
  scene.style.height = height + 'px';
  scene.style.top = -(height - h)*.47 + 'px';
  canvas.width = width;
  canvas.height = height;
  pan.scrollLeft = fraction * width - w/2;
  edges.style.display = width > w ? 'flex' : 'none';
  updateEdges();
}
new ResizeObserver(() => fit(false)).observe(pan);
export function renderScene(s, task) {
  const id=s.chapter ? 3+(s.chapter-1)*2+s.room : s.room;
  const changed=room!==id;
  room=id;
  const later=room>=3;
  const collection=later?objects:spots;
  const foundIds=later?s.trail:s.clues;
  if (changed) {
    const r = later ? {name:places[room-3][0],art:places[room-3][1],description:places[room-3][0]} : rooms[room];
    $('painting').style.height=later?'201%':'100%';
    $('painting').style.top=later && s.room ? '-101%':'0';
    document.querySelector('.brand small').textContent=s.chapter?'Chapter '+chapters[s.chapter][0]+' · '+chapters[s.chapter][2]:'Blackthorn Manor · 1934';
    document.querySelector('nav [data-act="suspects"]').lastChild.textContent=later?'Witnesses':'Suspects';
    $('painting').src = './assets/' + r.art + '.webp';
    $('painting').alt = r.description;
    $('fire').hidden = room >= 2 && room!==3;
    $('fire').style.left = room===1 ? '1%' : '14%';
    $('fire').style.top = room ? '70%' : '54%';
    $('room').textContent = r.name;
    $('pips').innerHTML = (later?[0,1]:rooms).map((_, i) => '<i class="' + (s.room === i ? 'current' : '') + '"></i>').join('');
    $('spots').replaceChildren();
    collection.forEach(([title,x,y,w,h], i) => {
      if (later ? Math.floor((i-chapterStart(s))/4)!==s.room : Math.floor(i/5)!==room) return;
      const b = document.createElement('button');
      b.className = 'spot';
      b.id = 'spot' + i;
      b.dataset.act = (later?'trail:':'spot:')+i;
      b.style.cssText = 'left:'+ x +'%;top:'+ y +'%;width:'+ w +'%;height:'+ h +'%';
      b.innerHTML = '<span class="glint" style="animation-delay:-' + i*.54 + 's"></span><span class="tip">' + title + '</span>';
      $('spots').append(b);
    });
    fit();
    if (!reduced.matches) scene.animate([{opacity:.25}, {opacity:1}], {duration:420});
  }
  for (const b of $('spots').children) {
    const i = Number(b.id.slice(4));
    const found = foundIds.includes(i);
    b.classList.toggle('found', found);
    b.firstChild.innerHTML = icon(found ? 'done' : 'spark');
    b.setAttribute('aria-label', collection[i][0] + (found ? ', examined' : ''));
  }
  $('count').textContent = s.clues.length+s.trail.length;
  $('objective').textContent = task;
  $('task').dataset.act = later ? 'lead' : 'brief';
  $('accuseLabel').textContent = s.phase==='solved' ? 'Solved' : s.phase==='interlude'?'Next':later && s.chapter!==5?'Deduce':'Accuse';
}
