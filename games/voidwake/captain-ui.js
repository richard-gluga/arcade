import {CAPTAINS,captainPortrait,captainOf} from './captains.js';
import {captainReason} from './core.js';
import {guided} from './tutorial.js';

export function captainPicker(selected,hasVoyage=false){
 const c=CAPTAINS[selected];
 return `<section class="captain-picker" aria-label="Choose your captain"><div class="captain-label">${hasVoyage?'CAPTAIN FOR YOUR NEXT EXPEDITION':'CHOOSE YOUR CAPTAIN'} <span>A different ship. A different way to survive.</span></div><div class="captain-cards">${Object.values(CAPTAINS).map(v=>`<button type="button" data-captain="${v.id}" aria-pressed="${v.id===selected}" aria-label="${v.name}, ${v.role}" style="--captain:${v.color}" class="captain-card ${v.id===selected?'selected':''}">${captainPortrait(v.id)}<span class="captain-check" aria-hidden="true">${v.id===selected?'✓':'○'}</span><span class="captain-caption"><small>${v.role}</small><strong>${v.name}</strong></span></button>`).join('')}</div><div class="captain-brief" style="--captain:${c.color}" aria-live="polite"><div class="captain-ship"><strong>${c.ship}</strong><span>${c.style}</span></div><div class="captain-bonuses">${c.bonuses.map(b=>`<span>${b}</span>`).join('')}</div><div class="captain-signature"><b>${c.glyph}</b><div><strong>${c.power}</strong><span>${c.detail}</span><small>${c.hint}</small></div></div></div></section>`;
}
export function captainButton(s){
 const c=captainOf(s);if(!c||guided(s))return '';
 const reason=captainReason(s),active=s.captain.active>0,clock=s.captain.cooldown;
 return `<button data-captain-power class="captain-power ${active?'engaged':''}" style="--captain:${c.color}" ${reason?'disabled':''} title="C · ${c.name}: ${c.detail}${reason?' · '+reason:''}" aria-label="${c.power}${reason?': '+reason:''}">${captainPortrait(c.id)}<span>${c.power}<small>${active?'ACTIVE · '+Math.ceil(s.captain.active)+'s':clock>0?Math.ceil(clock)+'s':reason?c.id==='voss'?'In combat':c.id==='vale'?'In flight':'When damaged':'Ready · C'}</small></span></button>`;
}
