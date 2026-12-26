import {concernMarkup} from './conversation-threads-view.js';
import {salespersonPortrait} from './character-art.js';
import {selectedCar,quoteTotal,SPECIALS,partyFor,PARTNERS,expansionFeedback} from './expansion.js';
import {committeeMarkup} from './expansion-view.js';
import {CARS,TYPES,NAMES,EXTRAS,TACTICS,cash} from './content.js';
import {fit,estimatedCommission,dealRisk,reputationChange,spendingLimit} from './core.js';
import {portraitSVG,carSVG} from './renderer.js';
import {temperament,conversationNotes,objectionLine} from './dialogue.js';
import {currentChaos,chaosCopy,complaint,memoryLabel} from './shenanigans.js';
import {lifestyleFor} from './lifestyle.js';
import {complaintStory,complaintCause,rememberedCar,FALLOUT_KINDS} from './customer-fallout.js';
const esc=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const unquote=text=>text.replace(/^[“\[]|[”\]]$/g,'');
function splitFeedback(text){
 if(!text.startsWith('“'))return null;
 let depth=0;for(let i=0;i<text.length;i++){if(text[i]==='“')depth++;else if(text[i]==='”'&&--depth===0)return [text.slice(1,i),text.slice(i+1).trim()];}
 return null;
}

// A single current exchange, not a transcript. All saved facts remain available in the notebook.
export function conversationMarkup(s,c,{choices,threads='',stage,echo=null,delta=0,expandedEcho=false}){
 const d=s.dialog,t=TYPES[c.type],p=temperament(c),notes=conversationNotes(c,d),angry=complaint(c),car=selectedCar(s,d),risk=dealRisk(c,d,s),rep=reputationChange(c,d,s);
 const total=quoteTotal(s,d),fallout=complaintStory(c),consequence=fallout?FALLOUT_KINDS[fallout.kind]:null;
 const complaintStatus=d.result==='resolved'?'Goodwill paid':d.result==='lost'?'Escalated':d.result==='deflected'?'Deflected':'Open complaint';
 const party=partyFor(s,c),counterSpoken=party?.counter&&!party.resolved&&d.feedback.includes('Before we sign:');
 const sideAction=expansionFeedback(s,c),match=splitFeedback(d.feedback),said=counterSpoken?PARTNERS[party.role].counter:match?match[0]:d.feedback;
 const aside=counterSpoken?'':match?.[1]||'',mood=d.result==='sold'?'sold':angry||c.commitment<30?'wary':c.commitment>=75?'keen':c.commitment>=50?'warming':'curious';
 const moodName={sold:'Keys, please!',wary:'Not buying it…',keen:'Very tempted',warming:'Warming up',curious:'Just looking…'}[mood],count=(choices.match(/data-choice=/g)||[]).length;
 const notebook=`<details class="buyer-notebook"><summary>Buyer & deal notes <span>▾</span></summary><div class="notebook-content"><p>${esc(t.clue)}</p><p>${esc(p.cue)}</p>${d.stage==='greet'&&aside?`<p>${esc(aside)}</p>`:''}${notes.length?`<ul>${notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}${c.memory?`<div class="memory-card ${angry?'complaint':'referral'}"><strong>${esc(memoryLabel(c))}</strong><span>Previously sold: ${SPECIALS[c.memory.special]?.name||CARS[c.memory.car].name}</span></div>`:''}${car&&!angry?`<div class="deal-receipt"><div><span>${car.name}</span><strong>${cash(total)}</strong></div><div><span>Actual customer fit</span><strong>${fit(c,car)}%</strong></div><div><span>Your commission</span><strong>${cash(estimatedCommission(s,d))}</strong></div><div class="remorse ${risk>=5?'risky':''}"><span>Buyer’s remorse · ${risk>=10?'HIGH':risk>=5?'RISING':'LOW'}</span><strong>Rep ${rep>0?'+':''}${rep}</strong></div></div>`:''}${d.tactics.length?`<div class="tactic-tags">${d.tactics.map(id=>`<span>${TACTICS[id].name}</span>`).join('')}</div>`:''}</div></details>`;
 return `<header class="conversation-head"><div class="conversation-name"><span class="eyebrow">ON THE LOT · ${esc(t.label)}</span><h2>${NAMES[c.name]}${c.visits?' <span>↩ back again</span>':''}</h2></div>${angry?`<div class="complaint-hud"><span>AFTER-SALES</span><strong>${complaintStatus}</strong></div>`:`<div class="commitment-hud"><div class="commit-label"><span>COMMITMENT</span><strong>${Math.round(c.commitment)}%${delta?`<em class="commit-delta ${delta<0?'negative':''}">${delta>0?'+':''}${delta}</em>`:''}</strong></div><div class="commit-track" role="progressbar" aria-label="Customer commitment" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(c.commitment)}"><i style="width:${c.commitment}%"></i></div></div>`}<button id="conversation-pause" class="text-button" aria-label="Pause conversation">Ⅱ</button></header>
 <div class="conversation-body"><div class="conversation-summary">
 ${committeeMarkup(s,c,expandedEcho)}<div class="comic-exchange" data-mood="${mood}">${echo?`<div class="player-turn"><details class="previous-pitch" ${expandedEcho?'open':''}><summary>Your last pitch <span>↗</span></summary><div class="speech-bubble player-bubble">${esc(unquote(echo))}</div></details><span class="speaker-portrait player-portrait">${s.persona>=0?salespersonPortrait(s.persona,{compact:true,jacket:lifestyleFor(s).jacket,tie:lifestyleFor(s).tie}):portraitSVG({type:0,name:1,skin:1},'sales',lifestyleFor(s))}</span></div>`:''}
 <div class="customer-turn"><div class="speaker"><span class="speaker-portrait customer-portrait">${portraitSVG(counterSpoken?{type:[1,6,5,4][party.role],name:c.name+1,skin:(c.skin+1)%5}:c,mood)}</span><span class="mood-sticker">${angry?'Has receipts!':moodName}</span></div><div class="quote" role="status" aria-live="polite" aria-atomic="true"><span class="bubble-speaker">${counterSpoken?PARTNERS[party.role].name:match||d.stage==='objection'?NAMES[c.name]:'ON THE LOT'}</span><p class="speech-bubble customer-bubble">${esc(said)}</p>${aside&&d.stage!=='greet'?`<details class="exchange-result"><summary>What just happened <span>▾</span></summary><p>${esc(aside)}</p></details>`:''}</div></div>
 <div class="customer-read"><strong>✦ ${p.name}</strong>${notes.length?`<small>${esc(notes.at(-1))}</small>`:''}</div></div>
 ${fallout?`<div class="fallout-strip" data-fallout="${fallout.id}"><span class="fallout-icon" aria-hidden="true">${consequence.icon}</span><div><strong>${esc(fallout.label)}</strong><small>${esc(complaintCause(c))} · ${esc(rememberedCar(c))}</small></div></div>`:``}
 ${!angry?`<div class="deal-glance">${car?`<span class="glance-car">${carSVG(car)}<b>${car.name}</b></span>`:''}<span>Budget<b>${d.stage==='greet'?'Ask first':cash(c.budget)}</b></span>${car?`<span>Total<b>${cash(total)}</b></span><span class="commission-glance">You earn<b>${cash(estimatedCommission(s,d))}</b></span>`:`<span>Needs<b>${t.need} + ${t.second}</b></span>`}</div>`:''}
 ${d.tactics.includes('payment')&&!c.dossier?.used.includes('receipt')?`<p class="finance-fog">Bigger loan · limit ${cash(spendingLimit(c,d))}. Same original budget.</p>`:''}${!angry&&car&&total>spendingLimit(c,d)&&d.stage!=='result'?'<p class="finance-fog warning">Over their limit. Commitment alone cannot close this deal.</p>':''}
 ${!angry?concernMarkup(s,c):''}${currentChaos(s)?`<details class="chaos-inline"><summary>${currentChaos(s).icon} ${currentChaos(s).title}</summary><p>${esc(chaosCopy(s))}</p></details>`:''}
 </div><div class="conversation-decisions"><div class="reply-heading"><span class="step-label">${stage||'THE HANDOVER'}</span><strong>${angry?(d.stage==='result'?'Complaint filed. Feelings pending.':'Handle the fallout…'):d.stage==='result'?'Deal done. Feelings pending.':d.stage==='car'?'Which set of keys?':'Your move…'}</strong></div>${threads}<div class="choices ${d.stage==='car'?'car-choices':''}">${choices}</div></div><div class="conversation-notebook">${notebook}</div></div>
 <footer class="conversation-footer"><span>${d.stage==='result'?'TAKE A BREATH.':'CLOCK AT 22% · CHOICES COST TIME'}</span><span>${d.stage==='result'?'READY WHEN YOU ARE':`<span class="keyboard-hint">1–${count} to choose</span><span class="touch-hint">Tap a reply · scroll for more</span>`}</span></footer>`;
}
