import {RESEARCH} from './catalog.js';
import {artIcon} from './art-catalog.js';

// Positions express the actual catalog dependencies; costs and availability
// always come from the simulation's research contract.
export const RESEARCH_LAYOUT={
 arcana:[50,9],frost:[17,33],venom:[50,33],resonance:[83,33],
 permafrost:[8,57],tempest:[29,57],corrosion:[50,57],meteor:[71,57],singularity:[92,57],
 conductivity:[20,81],archmage:[51,81],chronostasis:[84,81],
 engineering:[50,9],artillery:[12,33],combustion:[38,33],optics:[65,33],salvage:[90,33],
 shrapnel:[8,57],railgun:[29,57],napalm:[50,57],overdrive:[71,57],relay:[92,57],
 automation:[43,81],capacitors:[82,81],
};
const UNLOCKS={frost:'frost',tempest:'storm',venom:'venom',singularity:'void',artillery:'mortar',railgun:'rail',combustion:'flame',relay:'relay'};
const RELICS=['arcana','resonance','meteor','archmage','corrosion','permafrost','conductivity','chronostasis','engineering','optics','overdrive','automation','napalm','capacitors','shrapnel','salvage'];
const BENEFITS={arcana:'+20% magic damage',frost:'Unlock frost tower',resonance:'+0.45 magic range',tempest:'Unlock storm tower',meteor:'Unlock Meteor',archmage:'+35% magic damage',engineering:'+15% attack speed',artillery:'Unlock mortar',optics:'+0.55 tech range',railgun:'Unlock railgun',overdrive:'Unlock Overdrive',automation:'+20% gold · +25% speed',venom:'Unlock poison tower',corrosion:'Corrosive poison',singularity:'Unlock gravity tower',permafrost:'+20% vs chilled foes',conductivity:'Lightning hits 6 foes',chronostasis:'Unlock Stasis',combustion:'Unlock flame tower',napalm:'+50% burn damage',relay:'Unlock support tower',capacitors:'Stronger relay aura',shrapnel:'Wider shell blasts',salvage:'85% sell refund'};
const SHORT={arcana:'Attunement',resonance:'Far-reaching runes',archmage:'Archmage',engineering:'Precision gears',automation:'Autonomous foundry',corrosion:'Caustic spores',singularity:'Event horizon',conductivity:'Forked heavens',chronostasis:'Stillness of time',combustion:'Solar combustion',napalm:'Lasting embers',capacitors:'Harmonic capacitors',shrapnel:'Fragmentation',salvage:'Modular construction'};
export function researchArt(id,className='research-art'){
 if(UNLOCKS[id])return artIcon(UNLOCKS[id],className);
 const n=RELICS.indexOf(id),xs=[0,325,633,940,1254],ys=[0,314,616,907,1254],col=n%4,row=Math.floor(n/4),x=xs[col],y=n===12?889:ys[row],w=xs[col+1]-x,h=n===8?270:ys[row+1]-y;
 return `<svg class="${className}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><svg width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden"><image href="./assets/research-v4.webp" width="1254" height="1254"/></svg></svg>`;
}
export function researchState(run,phase,id){
 const r=RESEARCH[id],missing=r.requires.filter(key=>!run?.research.includes(key)),owned=!!run?.research.includes(id);
 return{owned,missing,available:!!run&&phase==='build'&&!owned&&!missing.length&&run.insight>=r.cost,status:owned?'owned':missing.length?'locked':phase!=='build'?'battle':(run?.insight??0)<r.cost?'cost':'available'};
}
export function researchTree(run,phase,track,selected){
 return ['magic','tech'].map(path=>{
  const ids=Object.keys(RESEARCH).filter(id=>RESEARCH[id].track===path),nodes=ids.map(id=>{
   const r=RESEARCH[id],state=researchState(run,phase,id),[x,y]=RESEARCH_LAYOUT[id];
   return `<button type="button" class="research-node ${state.status} ${id===selected?'selected':''} ${['archmage','automation'].includes(id)?'capstone':''}" data-research="${id}" data-state="${state.status}" style="--node-x:${x}%;--node-y:${y}%" aria-pressed="${id===selected}" aria-label="${r.name}, ${state.owned?'researched':r.cost+' insight, '+(state.missing.length?'requires '+state.missing.map(k=>RESEARCH[k].name).join(' and '):state.available?'available':'not available yet')}"><span class="node-orb">${researchArt(id)}<span class="node-cost">${state.owned?'✓':'✧ '+r.cost}</span></span><strong>${SHORT[id]??r.name}</strong><span class="node-status">${state.owned?'DISCOVERED':state.status==='available'?'AVAILABLE':state.missing.length?'◆':'✧ '+r.cost+' insight'}</span></button>`;
  }).join('');
  const edges=ids.flatMap(id=>RESEARCH[id].requires.map(from=>{
   const [x,y]=RESEARCH_LAYOUT[from],[tx,ty]=RESEARCH_LAYOUT[id],active=run?.research.includes(from),owned=run?.research.includes(id),highlight=selected===id||selected===from;
   // Routes around intermediate tiers, so cross-branch requirements stay legible.
   const long=ty-y>30,side=from==='frost'?1:99;
   const d=long?`M ${x*10} ${y*6} C ${side*10} ${y*6+38}, ${side*10} ${ty*6-40}, ${tx*10} ${ty*6}`:`M ${x*10} ${y*6} C ${x*10} ${(y+ty)*3}, ${tx*10} ${(y+ty)*3}, ${tx*10} ${ty*6}`;
   return `<path class="research-link ${active?'energized':''} ${owned?'completed':''} ${highlight?'highlight':''}" data-from="${from}" data-to="${id}" d="${d}"/>`;
  })).join('');
  return `<section class="track ${path}" aria-label="${path==='magic'?'Magic':'Technology'} research tree" ${path===track?'':'hidden'}><div class="tree-board"><div class="tree-orbit orbit-one"></div><div class="tree-orbit orbit-two"></div><span class="tree-watermark">${path==='magic'?'✧':'⚙'}</span><svg class="research-connections" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">${edges}</svg>${nodes}<div class="tree-legend"><span class="legend-lit"></span>Ready to discover <span class="legend-owned"></span>Discovered</div></div></section>`;
 }).join('');
}
export function researchDetail(run,phase,id){
 const r=RESEARCH[id],state=researchState(run,phase,id),next=Object.keys(RESEARCH).filter(key=>RESEARCH[key].requires.includes(id));
 const reason=state.owned?'Discovery complete':state.missing.length?'Requires '+state.missing.map(k=>RESEARCH[k].name).join(' + '):phase!=='build'?'Available between waves':!state.available?'Need '+Math.max(0,r.cost-(run?.insight??0))+' more insight':'Ready to discover';
 return `<div class="research-detail-art">${researchArt(id,'research-hero-art')}<span>${UNLOCKS[id]?'NEW DEFENSE':['meteor','overdrive','chronostasis'].includes(id)?'ACTIVE ABILITY':['archmage','automation'].includes(id)?'MASTERY':'ENHANCEMENT'}</span></div><div class="research-detail-copy"><p class="eyebrow">${r.track==='magic'?'THE ARCANE ARTS':'THE IRON COVENANT'}</p><h3>${r.name}</h3><p class="research-benefit">${BENEFITS[id]}</p><p class="research-description">${r.text}</p><div class="research-prereqs">${r.requires.map(key=>`<button type="button" data-inspect="${key}" class="${run?.research.includes(key)?'met':''}">${run?.research.includes(key)?'✓':'◇'} ${SHORT[key]??RESEARCH[key].name}</button>`).join('')||'<span class="research-origin">Your path begins here</span>'}</div>${next.length?`<div class="research-next"><span>LEADS TO</span>${next.map(key=>`<button type="button" data-inspect="${key}" aria-label="Inspect ${RESEARCH[key].name}">${researchArt(key,'next-research-art')}</button>`).join('')}</div>`:''}</div><div class="research-purchase"><p id="research-reason">${reason}</p><button id="research-unlock" class="primary" data-unlock="${id}" ${state.available?'':'disabled'}>${state.owned?'✓ Discovered':'Discover'}<span>${state.owned?'':'✧ '+r.cost}</span></button></div>`;
}
