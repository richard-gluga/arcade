import {SPECIALS} from './expansion.js';
import {featuredCar} from './inventory.js';
import {CARS,EVENTS,DAY_SECONDS,cash} from './content.js';
import {complaintStory,complaintLines} from './customer-fallout.js';

export const CHAOS_STARTS=[120,300],CHAOS_MINUTES=70;
export const CHAOS=[
 {title:'The Golden Key panic',icon:'✦',line:'Corporate found $300 in the balloon budget. Close the featured car before they remember.',effect:'Featured car: +$300 commission. Choice minutes count!'},
 {title:'The sausage-based economy',icon:'♨',line:'Free sausages. No onions. Several strings attached.',effect:'Browsing patience lasts twice as long. New greetings gain +8 commitment.'},
 {title:'The inflatable coup',icon:'〰',line:'The tube man has declared himself regional manager. Your rivals are attending his seminar.',effect:'Rivals work and walk at 40% speed. Make your move.'},
 {title:'Price-check livestream',icon:'●',line:'A customer is livestreaming the small print. Chad has asked whether reality can sign an NDA.',effect:'Honest answers: +6 commitment. Slippery tactics: −10 commitment.'}
];
export const emptyAntics=()=>({events:0,bluffs:0,busts:0,complaints:0,referrals:0});
export const currentChaos=s=>s?.status==='playing'&&s.chaos?.id>=0&&s.time<s.chaos.until?CHAOS[s.chaos.id]:null;
export const chaosIs=(s,id)=>!!currentChaos(s)&&s.chaos.id===id;
export const chaosCar=s=>featuredCar(s);
export const chaosBonus=(s,car)=>chaosIs(s,0)&&car===chaosCar(s)?300:0;
export const chaosLeft=s=>Math.max(0,Math.ceil((s.chaos.until-s.time)/DAY_SECONDS*480));
export const complaint=c=>!!c?.memory&&c.memory.reason!=='honest';
export const memoryLabel=c=>c?.memory?(complaint(c)?'COMPLAINT · '+(complaintStory(c)?.label||'remembers you'):'REFERRAL · brought a cousin'):'';
export function memoryQuote(c){const lines=complaintLines(c,'opening');if(lines)return `“${lines[0]}”`;const car=SPECIALS[c.memory.special]?.name||CARS[c.memory.car].name;return ({
 fault:`“Remember the ${car}? ${SPECIALS[c.memory.special]?.bad||'There’s a fault.'}”`,
 air:`“The ${car} is fine. The premium air escaped. Do I call you or an exorcist?”`,
 budget:`“Remember my ${car}? All those adorable monthly numbers have formed a gang.”`,
 fit:`“My ${car} expresses my personality. Unfortunately my personality needs a bigger boot.”`,
 pressure:`“I bought the ${car} in a panic. The emergency appears to have been your commission.”`,
 honest:`“You sold me the ${car}. I brought my cousin. They have questions and my phone number.”`
 })[c.memory.reason];}
export const bluffRisk=(d,id)=>Math.min(95,d.bluff.heat+(id==='phone'?25:0));
export function chaosCopy(s){const e=currentChaos(s);return e?`${e.effect}${s.chaos.id===0?' '+CARS[chaosCar(s)].name+' pays '+cash(CARS[chaosCar(s)].commission+500)+' before extras.':''}`:'';}
export function anticsRecap(s){const a=s.daily.antics,lines=[];
 if(a?.busts)lines.push(`${a.busts} manager bluff${a.busts===1?'':'s'} exposed. The fern has requested witness protection.`);
 else if(a?.bluffs)lines.push(`${a.bluffs} manager performance${a.bluffs===1?'':'s'} banked. The fern wants an agent.`);
 if(a?.complaints)lines.push(`${a.complaints} complaint${a.complaints===1?'':'s'} handled. “After-sales” turned out to mean “consequences.”`);
 if(a?.referrals)lines.push(`${a.referrals} referral${a.referrals===1?'':'s'} greeted. Apparently doing your job is a marketing strategy.`);
 return lines.join(' ');
}
// Original inline art: the dealership's most senior (and least talkative) manager.
export function managerArt(){return `<svg class="manager-art" viewBox="0 0 440 150" role="img" aria-label="An empty manager's chair behind a fern, beside a phone and Employee of the Month mug"><rect width="440" height="150" rx="12" fill="#263f3b"/><path d="M0 20h440M0 55h440M0 90h440" stroke="#577563" opacity=".25"/><rect x="275" y="13" width="144" height="53" rx="4" fill="#bba775"/><text x="347" y="34" text-anchor="middle" fill="#263f3b" font-size="11" font-family="sans-serif">MANAGER OF THE MONTH</text><text x="347" y="53" text-anchor="middle" fill="#263f3b" font-size="15" font-family="Georgia">Ficus McDeal</text><rect x="183" y="33" width="72" height="87" rx="22" fill="#9d7959"/><rect x="189" y="39" width="60" height="65" rx="18" fill="#b28f69"/><path d="M215 105v29m-24 0h48" stroke="#a8b3a0" stroke-width="8"/><path d="M24 112h389v20H24z" fill="#cba57b"/><path d="M42 132v18m352-18v18" stroke="#987653" stroke-width="12"/><rect x="290" y="95" width="55" height="18" rx="6" fill="#1b302f"/><path d="M295 95q20-15 45 0" stroke="#8faaa0" fill="none" stroke-width="7"/><rect x="365" y="87" width="24" height="25" rx="4" fill="#eeddb4"/><text x="377" y="103" text-anchor="middle" fill="#537359" font-size="10">#1</text><path d="M86 76h43l-7 36H93Z" fill="#cf9068"/><g class="fern-fronds" fill="none" stroke-linecap="round"><path d="M107 85V24" stroke="#88b487" stroke-width="5"/><path d="M107 62Q62 12 59 58m48-4q40-51 53-12m-53-4Q79-6 79 24m28 4q20-37 34-8m-34 56Q62 45 65 79m42-9q43-27 45 6" stroke="#78a779" stroke-width="9"/></g><text x="26" y="18" fill="#b9cbb3" font-family="sans-serif" font-size="9" letter-spacing="2">BEHIND THE FERN</text></svg>`;}
