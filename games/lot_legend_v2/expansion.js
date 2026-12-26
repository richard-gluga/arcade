import {CARS,TYPES,EXTRAS,NAMES,RIVALS} from './content.js';
import {carFit} from './sales-tools.js';
import {freshExpansion,freshDeal} from './progress.js';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const TOOLS=[
 {id:'mats',icon:'▧',name:'Emergency floor mats',need:0,minutes:4,line:'+12 commitment. Costs $90 of this sale’s commission.',quip:'A rectangle of carpet between you and unemployment.'},
 {id:'warranty',icon:'▤',name:'The actually read warranty',need:0,minutes:8,line:'+15 for safety buyers, +6 otherwise. Satisfies a mechanic’s concern.',quip:'Gary thought the little words were decorative.'},
 {id:'calculator',icon:'▦',name:'Calculator with a TOTAL key',need:0,minutes:6,line:'Reveal the companion’s concern. +10 for bargain hunters, +5 otherwise.',quip:'The numbers have unfortunately formed a total.'},
 {id:'watch',icon:'◷',name:'Borrowed Rolex',need:3,minutes:3,line:'+20 for status buyers; −10 for bargain hunters; +3 otherwise. Counts as sales theatre.',quip:'Accurate twice a day. Persuasive all afternoon.'},
 {id:'photo',icon:'▣',name:'Stock-photo family',need:8,minutes:3,line:'+14 for parents and first-time buyers; −6 for everyone else. Counts as sales theatre.',quip:'Your three children have a watermark.'},
 {id:'stamp',icon:'✦',name:'Emergency manager stamp',need:18,minutes:5,line:'+18 commitment. Uses one Gary favour. The fern approves. Counts as sales theatre.',quip:'Authority, now available in a pocket size.'}
];
export const PARTNERS=[
 {name:'The practical partner',icon:'♡',concern:'safety',line:'“He wants the neighbours frightened. I want the airbags functional.”',request:'Show me safety rated 4 or better.',counter:'Include the Worry Delete package at your expense.'},
 {name:'The bank-of-parent',icon:'$',concern:'budget',line:'“I am not the customer. I am apparently the payment method.”',request:'Keep the full quote within our original budget.',counter:'Take another $1,200 off. My signature has a reserve price.'},
 {name:'The mechanic friend',icon:'⚒',concern:'proof',line:'“I brought a torch. The torch has no brand loyalty.”',request:'Show the warranty, or demonstrate safety rated 3 or better.',counter:'Cover the service package. Then I’ll put the torch away.'},
 {name:'The teenage art director',icon:'★',concern:'status',line:'“I refuse to be collected from school in a sensible decision.”',request:'Show luxury or performance rated 4 or better.',counter:'Include the appearance package. My reputation has upholstery.'}
];
export const SPECIALS=[
 {base:5,name:'Almost-Royal Wedding Limo',color:'#ead8b4',price:42000,margin:1650,good:'The divider works. Privacy is an actual feature.',bad:'The sunroof throws ceremonial confetti at roundabouts.',story:'Four weddings. One annulment. Immaculate cupholders.'},
 {base:0,name:'Influencer’s Bean',color:'#df85b4',price:14500,margin:850,good:'New tyres and a genuinely tidy service history.',bad:'The exhaust announces every arrival to three postcodes.',story:'Thirty thousand followers. Twenty thousand unexplained stickers.'},
 {base:4,name:'Podcast Guy’s Pickup',color:'#b4a0ca',price:28500,margin:1300,good:'Useful tow kit. The microphone is removable.',bad:'The radio is permanently tuned to the previous owner’s opinions.',story:'Built for heavy loads. Mostly unsolicited advice.'},
 {base:2,name:'Weather Presenter’s EV',color:'#85c6d0',price:32000,margin:1400,good:'Healthy battery. Celebrity provenance is mostly weather.',bad:'The charging flap sticks whenever rain is forecast.',story:'Outlook: partly famous, with scattered depreciation.'},
 {base:1,name:'Dog Show Champion',color:'#e4b56d',price:24500,margin:1100,good:'Pet barrier, clean seats and five-star safety.',bad:'The air conditioner distributes a very accomplished dog smell.',story:'Seven trophies. None for interior fragrance.'},
 {base:3,name:'Midlife Reversal',color:'#75af9e',price:38500,margin:1550,good:'Excellent brakes. The monogram comes off.',bad:'The passenger window delivers a standing ovation of rattles.',story:'Purchased after a divorce. Traded after a reconciliation.'}
];
export const ARCS=[
 {name:'Corporate Transparency Month',icon:'◈',goal:'Earn goodwill with honest sales and repaired complaints. Impress the auditor on shift 8.',prize:1800,honour:'Senior Executive of Legible Small Print',beats:['Corporate has discovered the word “total”. Gary has requested bereavement leave.','A straight answer earns goodwill. Legal has started a scrapbook.','The price tags have prices on them. Chad calls this a data breach.','Head office is collecting receipts. Your customers already were.','An old complaint repaired today can become tomorrow’s character reference.','The fern has passed its transparency review. It has no curtains.','Tomorrow’s auditor buys a car. Bring evidence, not a fictional cousin.','FINALE: the auditor is on the floor. Close an honest deal and cash in your goodwill.']},
 {name:'The Fleet Contract',icon:'▥',goal:'Build goodwill and sell three different models. Sell the fleet buyer a family or work vehicle on shift 8.',prize:2400,honour:'Assistant Regional Fleet Whisperer',beats:['A local business needs cars. Nobody agrees which local business.','Ordinary shoppers know extraordinary purchasing managers.','Useful extras earn goodwill. Premium atmosphere does not.','Show range: the fleet committee has three very different departments.','Deb knows someone who knows the person who owns the spreadsheet.','Repairs and referrals count. Reputation has acquired a procurement budget.','Tomorrow the fleet buyer arrives. One real sale unlocks the referral fee.','FINALE: demonstrate your range, then close the fleet buyer. Fleet volume itself does not inflate your sales count.']},
 {name:'Chad’s Very Public Record Attempt',icon:'⚑',goal:'Bank sales and resolve buying committees. Win the final VIP and beat Chad’s monthly sales.',prize:2100,honour:'Regional Assistant to Chad’s Disappointment',beats:['Chad has announced his record attempt on a billboard. It is mostly teeth.','He is hunting status buyers. You can see who he is approaching.','A split with Gary still counts as your sale. Chad has complained to arithmetic.','Chad is practising his acceptance speech at the service lift.','Resolve a committee and earn extra story progress. Two opinions, one signature.','Favours are useful. Giving Chad leads is also technically useful. To Chad.','Tomorrow’s VIP wants a car and a show. Chad has rented another tie.','FINALE: close the VIP and finish ahead of Chad. His billboard has a refundable backing.']}
];
export const arcGoal=s=>12+Math.min(12,Math.floor((s.month-1)/3)*2);
export const arcFor=s=>ARCS[s.expansion.story.kind];
export const partyFor=(s,c)=>s.expansion?.parties.find(p=>p.customer===c?.id)||null;
export const toolUnlocked=(s,t)=>s.totalSales>=t.need||(t.id==='stamp'&&s.awards>0);
export function packTool(s,id){const e=s.expansion,t=TOOLS.find(t=>t.id===id);if(!t||e.kit.locked||!toolUnlocked(s,t)||s.dialog)return false;const i=e.kit.slots.indexOf(id);if(i>=0)e.kit.slots.splice(i,1);else if(e.kit.slots.length<3)e.kit.slots.push(id);else return false;return true;}
export function addParty(s,c){if(!s.expansion||c.memory||c.visits||((c.id+s.day)%4)!==1)return; s.expansion.parties.push({customer:c.id,role:(c.name+c.type)%4,revealed:false,resolved:false,tried:false,counter:false});}
export function beginDeal(s,c){s.expansion.kit.locked=true;s.expansion.deal=freshDeal(c.id);}
export function specialCar(s){const q=s.expansion.special,v=SPECIALS[q.id],base=CARS[v.base];return {...base,base:v.base,unique:q.id,name:v.name,color:v.color,price:v.price,commission:v.margin+(q.offer===2?250:0)-(q.repaired?200:0),stats:{...base.stats,...(!q.repaired&&q.condition===1?{safety:Math.max(1,base.stats.safety-1)}:{})},type:'ONE OF ONE'};}
export const selectedCar=(s,d=s.dialog)=>s.expansion?.deal?.special&&s.expansion.deal.customer===d?.customer?specialCar(s):CARS[d?.car];
export function quoteTotal(s,d=s.dialog){const car=selectedCar(s,d);return car?car.price+(d.extra>=0?EXTRAS[d.extra].price:0)-(d.discount?1800:0)-(s.expansion?.deal?.cut||0):0;}
export function commissionAdjustment(s,n){const x=s.expansion?.deal;return x?Math.round(Math.max(100,n-x.cost)*(1-x.assist/100)):n;}
export function partySatisfied(s,c){const p=partyFor(s,c),car=selectedCar(s);if(!p||!car)return !p;return [car.stats.safety>=4,quoteTotal(s)<=c.budget,car.stats.safety>=3,Math.max(car.stats.luxury,car.stats.performance)>=4][p.role];}
export function toolEffect(s,c,id){return id==='watch'?[2,4].includes(c.type)?20:c.type===6?-10:3:id==='photo'?[0,1].includes(c.type)?14:-6:id==='warranty'?[TYPES[c.type].need,TYPES[c.type].second].includes('safety')?15:6:id==='calculator'?c.type===6?10:5:id==='stamp'?18:12;}
export const recordTactic=(d,id)=>{if(!d.tactics.includes(id))d.tactics.push(id);};
export const assistanceBonus=(s,id)=>id==='gary'?18+Math.max(0,s.expansion.office.bonds[2])*2:15+Math.max(0,s.expansion.office.bonds[1])*2;
export const warmLeadInterest=s=>55+Math.max(0,s.expansion.office.bonds[1])*5;
export const freeCommitteeExtra=(s,d=s.dialog)=>{const p=s.expansion.parties.find(p=>p.customer===d?.customer);return !!(p?.resolved&&p.counter&&p.role!==1&&s.expansion.deal?.cut>0&&d.extra===(p.role===3?1:0));};
export function committeeEvidence(s,c){const p=partyFor(s,c),car=selectedCar(s);if(!p||!car)return 'Choose a car to check their concern.';return [`Safety ${car.stats.safety}/5 · needs 4`,`$${quoteTotal(s).toLocaleString('en-US')} total · $${c.budget.toLocaleString('en-US')} budget`,`Safety ${car.stats.safety}/5 · needs 3, or a warranty`,`Luxury ${car.stats.luxury}/5 · performance ${car.stats.performance}/5 · one needs 4`][p.role];}
const TOOL_REPLIES={
 mats:['You’re bribing me with a removable floor. Annoyingly, it’s working.','Finally. Something in this deal I can take outside and beat with a stick.','Throwing in mats? A tiny carpet has entered the negotiation.'],
 warranty:['You read the actual warranty? Gary told me it was a novella.','Specific coverage. Actual exclusions. This is dangerously close to useful.','That is reassuring. I was expecting the word “comprehensive” to do all the work.'],
 calculator:['A total! I thought this dealership was allergic to those.','The number got bigger when you stopped saying “per week”. Good to know.','You found the equals button. Corporate will want it removed.'],
 watch:['That watch says success. The car says my ex will notice.','I like a salesperson with taste. Even if it appears to be borrowed.','The watch is loud. I respect a product that knows its audience.'],
 photo:['Your children are very photogenic. Especially the one labelled SAMPLE.','As one family person to another, I am choosing to ignore the watermark.','A family photo? I, too, have people I mention during financial decisions.'],
 stamp:['A stamp. Finally, someone has involved a rectangle with authority.','The manager signed as “F. McDeal”. Very leafy handwriting.','Official approval! I feel much better about this entirely optional purchase.']
};
export function toolReply(s,c,id){if(toolEffect(s,c,id)<0)return id==='watch'?'You want me to trust your financial advice while wearing a second-hand deposit?':'I recognise those children. They sold me printer ink last week.';const lines=TOOL_REPLIES[id];return lines[(c.name+c.type+s.day)%lines.length];}
export function storySaleQuality(s,c,d=s.dialog){const car=selectedCar(s,d);return !!car&&carFit(c,car)>=55&&quoteTotal(s,d)<=c.budget&&d.extra!==3&&!(s.expansion.deal?.special&&s.expansion.special.condition&&!s.expansion.special.repaired);}
export function storyChecks(s){const a=s.expansion.story,kind=a.kind,breadth=a.models.toString(2).split('1').length-1;return [
 {done:a.points>=arcGoal(s),label:`${a.points}/${arcGoal(s)} ${kind===2?'sales and committee points':'goodwill points'}`},
 ...(kind===1?[{done:breadth>=3,label:`${breadth}/3 models sold · ${CARS.filter((_,i)=>a.models&(1<<i)).map(c=>c.name).join(', ')||'your first model awaits'}`}]:[]),
 {done:a.finale===1,label:a.finale===1?'Final buyer signed the right deal':a.finale===2?'Final sale missed the brief':s.day<8?'Final buyer arrives on shift 8':'Close the final buyer today'},
 ...(kind===2?[{done:s.monthSales>s.rivals[0].sales||s.monthSales===s.rivals[0].sales&&s.monthEarned>s.rivals[0].earned,label:`You ${s.monthSales} cars · Chad ${s.rivals[0].sales} · commission breaks ties`}]:[])
 ];}
export const specialDeadline=s=>Math.max(0,Math.ceil((157.5-s.time)/210*480));
export const wagerRace=s=>({you:s.daily.sales,chad:s.daily.rivalDeals.filter(d=>d.rival===0).length});
export function expansionChoice(s,c,d,id,spend){
 const e=s.expansion,p=partyFor(s,c),x=e.deal;
 if(!e||!x||['result','return','manager','drive'].includes(d.stage))return false;
 const say=(line,n=0)=>{d.feedback=line;c.commitment=clamp(c.commitment+n,0,100);return true;};
 if(id==='committee:ask'){if(!p||p.revealed)return false;spend(4);p.revealed=true;return say(PARTNERS[p.role].line+' '+PARTNERS[p.role].request);}
 if(id==='committee:prove'){if(!p||!p.revealed||p.resolved||p.tried||d.car<0)return false;spend(8);p.tried=true;p.resolved=partySatisfied(s,c);return say(p.resolved?'“That answers my concern. I’ll stop making meaningful eye contact with the exit.”':'“That car still doesn’t meet my concern. A different car or a real concession might.”',p.resolved?10:-5);}
 if(id==='committee:concede'){
  if(!p||!p.counter||p.resolved||d.car<0)return false;const extra=p.role===3?1:0,discount=p.role===1?1200:EXTRAS[extra].price;
  spend(6);if(p.role!==1)d.extra=extra;x.cut+=discount;x.cost+=180;p.resolved=true;
  return say('“An actual concession. We’ll sign if the final total still works.” −$180 commission; the promised concession is on the quote.',15);
 }
 if(id.startsWith('tool:')){
  const key=id.slice(5),t=TOOLS.find(t=>t.id===key);if(!t||!e.kit.slots.includes(key)||e.kit.spent.includes(key)||d.car<0||key==='stamp'&&!e.office.favors[2])return false;
  spend(t.minutes);e.kit.spent.push(key);if(key==='mats')x.cost+=90;if(key==='stamp')e.office.favors[2]--;if(p&&key==='calculator')p.revealed=true;if(p&&p.role===2&&key==='warranty'){p.revealed=true;p.resolved=true;}
  if(['watch','photo','stamp'].includes(key))recordTactic(d,{watch:'hype',photo:'guilt',stamp:'manager'}[key]);const n=toolEffect(s,c,key);return say(`“${toolReply(s,c,key)}” ${n>=0?'+':''}${n} commitment.${key==='mats'?' $90 commission cost.':''}`,n);
 }
 if(id==='crew:gary'){if(d.car<0||x.assist)return false;const bonus=assistanceBonus(s,'gary');spend(7);x.assist=e.office.favors[2]?15:25;if(e.office.favors[2])e.office.favors[2]--;e.office.bonds[2]=clamp(e.office.bonds[2]+1,-3,3);return say(`“Our friendship is ${x.assist}% commission-based.” Gary joins in: +${bonus} commitment.`,bonus);}
 if(id==='crew:deb'){if(d.car<0||!e.office.favors[1]||x.evidence)return false;spend(8);e.office.favors[1]--;x.evidence=true;if(p&&[0,2].includes(p.role)){p.revealed=true;p.resolved=true;}return say(`“I brought records. Chad brought teeth.” Deb adds ${assistanceBonus(s,'deb')} commitment. Safety and mechanic concerns answered.`,assistanceBonus(s,'deb'));}
 if(id==='special:demo'){if(!x.special||x.demonstrated)return false;spend(8);x.demonstrated=true;const good=e.special.condition===0||e.special.repaired;return say(good?SPECIALS[e.special.id].good:SPECIALS[e.special.id].bad,good?14:-8);}
 return false;
}
export function counterOffer(s,c){const p=partyFor(s,c);if(p?.resolved&&p.role===1&&!s.expansion.deal.cut&&quoteTotal(s)>c.budget){p.resolved=false;p.tried=false;}if(!p||p.resolved)return false;p.revealed=true;p.counter=true;s.dialog.stage='close';s.dialog.feedback=`${PARTNERS[p.role].line} “Before we sign: ${PARTNERS[p.role].counter}”`;return true;}
export function rivalPriority(s,r,c){const distance=Math.hypot(c.x-r.x,c.y-r.y);if(r.id===0)return c.budget/180-(distance*.3)+(s.expansion.office.bonds[0]<0&&Math.hypot(c.x-s.player.x,c.y-s.player.y)<230?160:s.expansion.office.bonds[0]>=2&&Math.hypot(c.x-s.player.x,c.y-s.player.y)<230?-120:0);if(r.id===1)return (c.visits?180:0)+(c.memory?.reason==='honest'?220:0)+(c.type===1?80:0)-distance*.2;return 200-distance*.6+(c.budget<30000?60:0);}
export const rivalIntent=(s,r)=>r.target?`${s.customers.find(c=>c.id===r.target)?.status==='rival'?'Negotiating with':'Approaching'} ${NAMES[s.customers.find(c=>c.id===r.target)?.name]||'a prospect'}`:['Hunting status buyers','Cultivating repeat business','Looking for the quick close'][r.id];
export function officeNight(s,id){
 const e=s.expansion;if(s.status!=='report'||e.office.night)return false;
 const cost={deb:75,gary:50,wager:200,reconcile:0}[id];if(cost===undefined||s.wallet<cost||id==='gary'&&e.office.favors[2]===3&&e.office.bonds[2]===3||id==='reconcile'&&e.office.bonds[0]===3)return false;s.wallet-=cost;e.office.night=id;
 if(id==='deb'){e.office.bonds[1]=clamp(e.office.bonds[1]+1,-3,3);e.office.favors[1]=Math.min(3,e.office.favors[1]+1);e.office.referral=true;}
 if(id==='gary'){e.office.bonds[2]=clamp(e.office.bonds[2]+1,-3,3);e.office.favors[2]=Math.min(3,e.office.favors[2]+1);}
 if(id==='wager')e.office.wager=true;if(id==='reconcile')e.office.bonds[0]=clamp(e.office.bonds[0]+1,-3,3);return true;
}
export const lotMinutes=id=>({inspect:12,fair:8,firm:8,pass:2,repair:25,reserve:5}[id]||0);
export const lotTimeAvailable=(s,id)=>s.status==='playing'&&s.time+lotMinutes(id)/480*210<(s.expansion.special.offer===0?157.5:210);
export function lotAction(s,id,spend,rng){
 const q=s.expansion.special;if(s.status!=='playing'||s.dialog||!lotTimeAvailable(s,id)||q.sold||q.offer===3)return false;
 if(id==='inspect'&&!q.inspected){const held=q.hold;if([1,2].includes(q.offer))q.hold=true;spend(12);q.hold=held;q.inspected=true;return true;}
 if(['fair','firm','pass'].includes(id)&&q.offer===0){spend(id==='pass'?2:8);q.offer=id==='pass'?3:id==='firm'?(rng()<.6?2:3):1;return true;}
 if(id==='repair'&&[1,2].includes(q.offer)&&q.inspected&&q.condition===1&&!q.repaired){const held=q.hold;q.hold=true;spend(25);q.hold=held;q.repaired=true;return true;}
 if(id==='reserve'&&[1,2].includes(q.offer)&&!q.hold&&s.expansion.office.favors[1]){q.hold=true;s.expansion.office.favors[1]--;spend(5);return true;}
 return false;
}
export function onExpansionSale(s,c,d,baseCommission){
 const e=s.expansion,x=e.deal,st=e.story,party=partyFor(s,c),honest=d.tactics.length===0&&storySaleQuality(s,c,d);
 if(x.special)e.special.sold=1;
 if(x.assist){const gross=Math.max(100,baseCommission-x.cost),share=gross-d.earned;s.rivals[2].earned+=share;}
 st.models|=1<<d.car;
 st.points=clamp(st.points+(st.kind===2?1+(party?.resolved?1:0):honest||st.kind===1&&storySaleQuality(s,c,d)&&d.extra>=0&&EXTRAS[d.extra].need.some(n=>[TYPES[c.type].need,TYPES[c.type].second].includes(n))?1:0),0,100);
 if(d.tactics.length)st.points=Math.max(0,st.points-(st.kind===0?1:0));
 if(c.id===st.customer)st.finale=(st.kind===0?honest:st.kind===1?d.car%6===1||d.car%6===4:true)?1:2;
}
export function credit(s,amount){s.wallet+=amount;s.totalEarned+=amount;s.monthEarned+=amount;s.daily.earned+=amount;}
export function settleExpansion(s){
 const e=s.expansion,st=e.story;
 if(e.office.wager){const chad=s.daily.rivalDeals.filter(d=>d.rival===0).length;e.office.wagerResult=s.daily.sales>chad?400:-200;if(e.office.wagerResult===400)credit(s,400);e.office.wager=false;}
 if(s.day!==8||st.settled)return;st.settled=true;
 const won=storyChecks(s).every(c=>c.done);
 st.reward=won?ARCS[st.kind].prize:0;if(won){credit(s,st.reward);st.completed++;}st.history.unshift({month:s.month,kind:st.kind,won});st.history.length=Math.min(st.history.length,6);
}
export function nextExpansionDay(s){
 const old=s.expansion,fresh=freshExpansion(s.month,s.day);fresh.kit.slots=old.kit.slots;fresh.office={...old.office,night:'',wagerResult:0};
 if(s.day===1){fresh.story.completed=old.story.completed;fresh.story.history=old.story.history;}else fresh.story=old.story;
 s.expansion=fresh;
}

export function expansionFeedback(s,c){const f=s.dialog.feedback;return TOOLS.some(t=>f.startsWith(`“${toolReply(s,c,t.id)}”`))||f.includes('Gary joins in:')||f.includes('Deb adds ')||f.startsWith('“An actual concession.')||f.startsWith('“That answers my concern.')||f.startsWith('“That car still')||PARTNERS.some(p=>f.startsWith(p.line))||SPECIALS.some(v=>f===v.good||f===v.bad);}
export function careerAfterword(s){const e=s.expansion,lines=[];if(e.story.settled)lines.push(e.story.reward?`Corporate awarded you “${ARCS[e.story.kind].honour}”. Gary asks whether the title comes with dental.`:`${ARCS[e.story.kind].name} ended without a bonus. Chad calls this “an unpaid character arc”.`);if(e.special.sold===1)lines.push(e.special.repaired?'The one-off left with its fault repaired. Gary calls this “destroying a perfectly good sequel”.':'The one-off has a new owner. Deb keeps a folder labelled “Things That May Ring Tomorrow”.');if(e.kit.spent.includes('photo'))lines.push('Gary recognises your stock-photo children. Apparently they also work in his dentist’s brochure.');if(e.office.bonds[0]<0)lines.push('Chad has put your name on his enemies list. It is a spreadsheet with a commission column.');return lines.length?lines[(s.day-1)%lines.length]:'';}
