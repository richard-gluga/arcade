import {ENEMIES} from './enemies.js';
import {enemyPortrait} from './render-art.js';
import {forecast} from './core.js';

export function createThreatArchive(container,input,initial='incoming',plan=null){
 const wave=typeof input==='number'?input:input.wave;
 let filter=initial;
 const incoming=forecast(plan||input);
 function render(){
  const types=Object.keys(ENEMIES).filter(id=>filter==='all'||filter==='incoming'&&incoming[id]||filter==='capital'&&ENEMIES[id].boss||filter===id);
  container.innerHTML=`<div class="threat-archive"><p class="threat-intro">Know the silhouette. Choose the counter. Capital ships change tactics below half hull; marked attacks can be interrupted with EMP Surge.</p><div class="threat-filters" aria-label="Threat filters">${[['incoming','Wave '+String(wave).padStart(2,'0')],['capital','Capital ships'],['all','All signatures']].map(([id,label])=>`<button data-threat-filter="${id}" aria-pressed="${filter===id}">${label}</button>`).join('')}</div><div class="threat-grid">${types.map(id=>{
   const e=ENEMIES[id];return `<article class="threat-card ${e.boss?'capital':''}" data-threat="${id}" style="--threat:${e.color}"><div class="threat-visual">${enemyPortrait(id)}<span>${e.boss?'CAPITAL CLASS':e.spawnOnly?'SPAWNED ESCORT':'HOSTILE VESSEL'}</span>${incoming[id]?`<b>×${incoming[id]} INBOUND</b>`:''}</div><div class="threat-copy"><span class="eyebrow">${e.role} · ${e.spawnOnly?'SPLITTER BROOD':'FROM WAVE '+e.wave}</span><h3>${e.name}</h3><p>${e.description}</p><div class="threat-counter"><span>COUNTERMEASURES</span><p>${e.counter}</p></div></div></article>`;
  }).join('')}</div><p class="tiny">The wave preview counts the initial fleet. Carriers, brood and command capitals, and Splitters can launch additional escorts during combat. Capital ships rotate every five waves after wave 40.</p></div>`;
  for(const button of container.querySelectorAll('[data-threat-filter]'))button.onclick=()=>{filter=button.dataset.threatFilter;render();container.querySelector(`[data-threat-filter="${filter}"]`).focus();};
 }
 render();
}
