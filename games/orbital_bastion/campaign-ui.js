import {campaignCleared} from './orbital-endless.js';
import {LEVELS,EPILOGUE,CREW,levelState,campaignProgress} from './campaign.js';
import {ENEMIES} from './enemies.js';
import {enemyPortrait} from './render-art.js';

// Vector mission insignia remain crisp at every screen size and use no network assets.
export function insignia(level) {
  const legacy = level.id === 'cinder' ? '<path d="m38 46 10-6 7 11-11 6Zm98 63 13-5 5 12-13 5ZM53 137l8-4 4 8-8 4Z"/>' : level.id === 'meridian' ? '<path d="M100 57a43 43 0 0 0 0 86 39 39 0 0 1 0-86Z" fill="currentColor" opacity=".45"/><path d="M63 52v-9m74 9v-9M63 157v-9m74 9v-9"/>' : level.id === 'dawn' || level.id === 'epilogue' ? '<path d="M53 112h94M100 43v16m-41 7 11 11m60 0 11-11M70 110a30 30 0 0 1 60 0"/>' : '<path d="m100 59 30 17v35l-30 22-30-22V76Z M100 79v35m-12-23 12-12 12 12"/>';
  const extra=({aurora:'<path d="m58 126 20-62 22 58 22-58 20 62M52 87h96M63 100h74"/>',tempest:'<path d="m115 48-43 62h25l-13 43 45-65h-26Z"/>',rift:'<ellipse cx="100" cy="100" rx="40" ry="55"/><ellipse cx="100" cy="100" rx="24" ry="44"/><path d="m54 67-13-8m105 8 13-8M54 133l-13 8m105-8 13 8"/>',crown:'<path d="m54 76 14 53h64l14-53-29 20-17-42-17 42ZM69 142h62M100 62v64"/>'})[level.id]||legacy;
  return `<svg class="mission-insignia" viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="100" cy="100" r="83" opacity=".18"/><circle cx="100" cy="100" r="69" stroke-dasharray="3 9" opacity=".55"/><ellipse cx="100" cy="100" rx="96" ry="37" transform="rotate(-28 100 100)" opacity=".35"/><path d="M100 9v12m0 158v12M9 100h12m158 0h12"/>${extra}<circle cx="171" cy="58" r="4" fill="currentColor" stroke="none"/></svg>`;
}

function portrait(id) {
  const features = id === 'iona' ? '<path d="M24 40V26l12-12h24l14 15v12M29 30h40v12H29Z" fill="#314357"/><path d="M36 35h11m8 0h10" stroke="#f6cd85" stroke-width="4"/><path d="m22 90 9-20 15 12 12-12 18 20" fill="#99734e"/>' : id === 'mara' ? '<path d="M24 48V32a25 25 0 0 1 50 0v22l-9 4V27H33v30Z" fill="#465f6b"/><path d="M69 45h9v18H65" fill="none" stroke="#99ebd4" stroke-width="3"/><path d="m19 90 14-21 16 9 16-9 16 21" fill="#3d736a"/>' : '<path d="M25 32 35 12h29l11 20-26-5Z" fill="#49617f"/><path d="M30 22h39M45 18h9" stroke="#c7d8f2" stroke-width="2"/><path d="m19 90 14-23 16 14 16-14 16 23" fill="#48668c"/><path d="m32 74 8 5m18 0 8-5" stroke="#ecd3a3" stroke-width="3"/>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 94q0-30 33-30t34 30" fill="#25394b"/><path d="M40 56h18v20H40Z" fill="#a78068"/><path d="M29 31q0-18 20-18t20 18v15q-2 22-20 24Q31 66 29 46Z" fill="#caa184"/><path d="M29 39V27q3-22 29-16l12 14v16l-8-12-30 6Z" fill="#263541"/><path d="M35 44h9m11 0h9" stroke="#28313b" stroke-width="2"/><path d="m49 45-3 10 6 1m-10 6h14" fill="none" stroke="#866352" stroke-width="2"/>${features}</svg>`;
}

export function createCampaignMap(container, run, {onStory,onClose}) {
  const progress = campaignProgress(run);
  container.innerHTML = `<div class="campaign-map"><div class="campaign-overview"><div><span class="eyebrow">OPERATION FIRST LIGHT</span><p>One station. Eight fronts. Follow the invasion from first contact to its command fleet.</p></div><strong>${progress.completed}<small> / ${LEVELS.length} LEVELS SECURED</small></strong></div><div class="campaign-route">${LEVELS.map(level => {
    const state = levelState(level,run), cleared = Math.max(0,Math.min(5,campaignCleared(run)-level.first+1));
    return `<article class="mission-card ${state}" style="--mission:${level.color}" data-level="${level.id}"><div class="mission-visual">${insignia(level)}<span class="mission-number">0${level.number}</span><span class="mission-state">${state === 'complete' ? '✓ SECURED' : state === 'current' ? '● CURRENT FRONT' : '◇ LOCKED'}</span></div><div class="mission-copy"><span class="eyebrow">WAVES ${level.first}–${level.last}</span><h3>${level.name}</h3><p>${level.objective}</p><div class="mission-pips" aria-label="${cleared} of 5 waves cleared">${Array.from({length:5},(_,i)=>`<i class="${i<cleared?'secured':''}"></i>`).join('')}</div><div class="mission-capital">${enemyPortrait(level.boss)}<span><small>CAPITAL CONTACT</small>${ENEMIES[level.boss].name}</span></div><button data-story="${level.id}" ${state === 'locked' ? 'disabled' : ''}>${state === 'locked' ? 'CLEAR LEVEL 0'+(level.number-1) : 'READ TRANSMISSION'} <span>${state === 'locked' ? '◇' : '↗'}</span></button></div></article>`;
  }).join('')}</div><div class="campaign-map-foot"><p class="tiny">Your station, research and credits carry between levels. Transmissions can be replayed here; they never restart a battle.</p>${progress.completed === LEVELS.length ? '<button id="campaign-epilogue">REPLAY EPILOGUE ↗</button>' : ''}<button id="campaign-return" class="primary">${run ? 'RETURN TO STATION' : 'BACK'} <span>→</span></button></div></div>`;
  for (const button of container.querySelectorAll('[data-story]')) button.onclick = () => onStory(LEVELS.find(level=>level.id===button.dataset.story));
  container.querySelector('#campaign-epilogue')?.addEventListener('click',()=>onStory(EPILOGUE));
  container.querySelector('#campaign-return').onclick = onClose;
}

export function createStory(container, level, {onDone,onAdvance,replay=false}) {
  let page = 0;
  container.innerHTML = `<section class="story-scene" style="--mission:${level.color}" data-scene="${level.id}"><div class="story-art"><div class="story-stars"></div>${insignia(level)}<div class="story-coordinate"><span>AEGIS ORBITAL NETWORK</span><b>${level.location}</b></div><div class="story-heading"><span class="eyebrow">${level.id === 'epilogue' ? 'CAMPAIGN COMPLETE' : 'LEVEL 0'+level.number+' / '+String(LEVELS.length).padStart(2,'0')}</span><h3>${level.name}</h3></div></div><div class="story-transmission"><div class="story-channel"><span class="live-dot"></span>${level.signal}<span class="story-received">SIGNAL LOCKED</span></div><div class="story-dialogue" aria-live="polite" aria-atomic="true"></div><div class="story-objective"><span class="eyebrow">${level.id==='epilogue'?'MISSION STATUS':'NEXT OBJECTIVE'}</span><p>${level.objective}</p></div><div class="story-controls"><button id="story-back" aria-label="Previous transmission">←</button><span id="story-page" aria-label="Transmission progress"></span><button id="story-next" class="primary"></button></div><button id="story-skip">${replay ? 'RETURN TO CAMPAIGN MAP' : level.id==='epilogue' ? 'SKIP TO RESULTS' : 'SKIP TO SHIPYARD'}</button></div></section>`;
  const draw = (focus=false) => {
    const line=level.story[page],crew=CREW[line.speaker];
    container.querySelector('.story-dialogue').innerHTML=`<div class="crew-portrait" style="--crew:${crew.color}"><div class="crew-render" data-crew="${line.speaker}">${portrait(line.speaker)}</div><span>LIVE COMMS</span></div><div><span class="crew-role">${crew.role}</span><h4>${crew.name}</h4><p>${line.text}</p></div>`;
    const back=container.querySelector('#story-back'),next=container.querySelector('#story-next');
    back.disabled=page===0;
    container.querySelector('#story-page').textContent=`0${page+1} / 0${level.story.length}`;
    next.innerHTML=`${page<level.story.length-1 ? 'NEXT TRANSMISSION' : replay ? 'RETURN TO MAP' : level.id==='epilogue' ? 'VIEW RESULTS' : 'OPEN SHIPYARD'} <span>→</span>`;
    next.onclick=()=>{if(page===level.story.length-1)onDone();else{page++;onAdvance();draw(true);}};
    back.onclick=()=>{page--;onAdvance();draw(true);};
    if(focus)next.focus({preventScroll:true});
  };
  container.querySelector('#story-skip').onclick=onDone;
  draw();
}
