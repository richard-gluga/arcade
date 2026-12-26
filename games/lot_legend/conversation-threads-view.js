import {conversationBranches,concernStatus,customerStory} from './conversation-depth.js';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function carRequirementMarkup(c,car){
 const q=customerStory(c);if(!q||!(c.dossier.known&2))return '';
 const value=car.stats[q.stat],fits=value>=q.min;
 return `<span class="car-requirement ${fits?'met':'unmet'}">${fits?'✓':'!'} ${esc(q.stat)} ${value}/5 · ${fits?'meets':'below'} their ${q.min}/5 minimum</span>`;
}
export function threadsMarkup(s,c){
 const options=conversationBranches(s,c);if(!options.length)return '';
 const priority=o=>o.kind==='recovery'?0:o.kind==='ability'||o.kind==='skill'?1:o.key==='verify'?2:o.key==='constraint'?3:o.key==='trigger'?4:5;
 options.sort((a,b)=>priority(a)-priority(b));
 const card=o=>`<article class="thread-card ${o.kind}"><button data-talk="${o.id}" aria-describedby="thread-${o.key}"><span>${esc(o.label)} <em>◷ ${o.cost} min · ${o.bonus>=0?'+':''}${o.bonus}</em></span><strong>${esc(o.title)}</strong></button><details><summary>What this does</summary><p id="thread-${o.key}">${esc(o.why)}</p></details></article>`;
 return `<section class="conversation-threads" aria-label="Follow a conversation thread"><div class="thread-heading">FOLLOW THE THREAD <small>Optional · keeps this sales stage</small></div>${card(options[0])}${options.length>1?`<details class="more-threads"><summary>${options.length-1} more ${options.length===2?'angle':'angles'} · questions, skills & risks <span>▾</span></summary><div>${options.slice(1).map(card).join('')}</div></details>`:''}</section>`;
}
export function concernMarkup(s,c){
 const q=customerStory(c),m=c.dossier;if(!q)return '';
 const concern=concernStatus(s,c),label=m.known&1?q.label:'Their real situation?',status=concern?.stance===1?'✓ Checked':concern?.stance===2?'⚑ Your promise':concern?.stance>=3?'! Still unmet':concern?.fits===false?'! Wrong rating':concern?.fits?'Rating fits':'Ask what matters';
 return `<div class="concern-strip ${concern?.fits===false?'unmet':''}" aria-label="Customer requirements"><strong>${esc(label)}</strong><span>${concern?esc(concern.requirement):'Deal-breaker undiscovered'}</span><b>${status}</b></div>`;
}
