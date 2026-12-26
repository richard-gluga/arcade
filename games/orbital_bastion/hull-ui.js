import {HULL_TYPES,hullType,hullSpec} from './orbital-hull.js';
import {expansionCost,hullRefitCost,hullSalvageValue,canSalvageHull} from './core.js';
import {hullIcon} from './render-hull.js';
export function hullPalette(container,run,selected,enabled,onChoose){
 container.innerHTML=Object.entries(HULL_TYPES).map(([id,s])=>`<button data-hull-type="${id}" class="hull-blueprint ${id===selected?'selected':''}" style="--section:${s.color}" aria-pressed="${id===selected}" ${enabled?'':'disabled'}>${hullIcon(id)}<span><b>${s.name}</b><small>+${s.hp} HULL · ${s.mount?'WEAPON MOUNT':'STRUCTURE ONLY'}</small></span><strong>◈ ${expansionCost(run,id)}</strong></button>`).join('');
 for(const b of container.querySelectorAll('[data-hull-type]'))b.onclick=()=>onChoose(b.dataset.hullType);
}
export function hullSelection(container,run,m,selected,onOrder){
 const spec=hullSpec(m),same=hullType(m)===selected,cost=hullRefitCost(run,m,selected);
 container.innerHTML=`<span class="eyebrow">SECTION ${m.x}, ${m.y} · +${spec.hp} MAX HULL</span><h3>${spec.name}</h3><p>${spec.description}</p><div class="hull-refit"><span class="eyebrow">CONVERT TO ${HULL_TYPES[selected].name.toUpperCase()}</span><button id="refit-hull" ${same||cost>run.credits?'disabled':''}>${same?'ALREADY INSTALLED':cost<0?'CONVERT · REFUND ◈ '+(-cost):'CONVERT · ◈ '+cost}</button><small>Empty sections only. Includes a 65% trade-in, capped by the original purchase cost.</small></div><button id="salvage-hull" ${canSalvageHull(run,m.x,m.y)?'':'disabled'}>SALVAGE SECTION · ◈ ${hullSalvageValue(run,m)}</button><p class="tiny">Keep five connected sections. Bridges supporting an outer wing cannot be removed.</p>`;
 container.querySelector('#refit-hull').onclick=()=>onOrder({kind:'hull-refit',x:m.x,y:m.y,hullType:selected});
 container.querySelector('#salvage-hull').onclick=()=>onOrder({kind:'hull-salvage',x:m.x,y:m.y});
}
