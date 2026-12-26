import {CARS} from './content.js';
import {SPECIALS} from './expansion.js';
import {talkHash,customerStory} from './conversation-depth.js';

// Fixed IDs and ordering: a complaint is derived from the remembered sale, never
// the new actor ID, current shift, player RNG or wording rotation. No extra save
// fields are needed. Keep ordinary complaints alongside the exaggerated disasters.
export const COMPLAINT_STORIES=[
 {id:'rent',reason:'budget',kind:'home',label:'Lost the apartment',quip:'My keys don’t work.',
  opening:['The {car} payment ate my rent. My landlord took back the apartment. You said it would open doors; apparently only four of them.', 'I lost my apartment paying for the {car}. The leasing agent called it downsizing. Are all of you trained by the same fern?'],
  pitch:'Think of it as consolidating your driveway and your living room.',
  repair:'I’ll take the $180. It is not an apartment, but at least this number is real.',
  deflected:'A mobile studio apartment? Fine. I’m leaving before you charge me for the view.',
  lost:'You have just called losing my home a SPACE-SAVING FEATURE. Say that louder for the showroom.',
  pass:'Does Gary have my apartment, or is he just the next person with a desk?'
 },
 {id:'mortgage',reason:'budget',kind:'home',label:'Lost the house',quip:'The bank has keys.',
  opening:['The {car} loan was the last straw. I lost the house. Your brochure says home is where the heart is. My bank says it is theirs.', 'Remember the {car}? The repayments finished off my mortgage. The bank got the house and I got your complimentary key ring. Very even trade.'],
  pitch:'You’ve unlocked our exclusive driveway-independent ownership tier.',
  repair:'Thank you for the $180. The bank still owns my house. Please don’t put this under success stories.',
  deflected:'Driveway-independent. I’m writing that down. My complaint needed a title.',
  lost:'You sold me a car I couldn’t afford and now you’re congratulating me on not owning a driveway?',
  pass:'Fine. Tell Gary I want a chair. Apparently those are the only properties I can occupy now.'
 },
 {id:'joint-account',reason:'budget',kind:'divorce',label:'Divorce paperwork',quip:'My lawyer says hi.',
  opening:['The {car} repayments emptied our joint account. My spouse filed for divorce. Congratulations: you closed two long-term agreements.', 'My spouse saw the {car} loan and hired a divorce lawyer. The lawyer also charges by the hour, but at least admits we have a problem.'],
  pitch:'On the upside, future purchases now require one fewer signature.',
  repair:'I’ll accept $180. My divorce lawyer calls that the first six minutes.',
  deflected:'One fewer signature. Yes. One fewer person willing to listen to this, too. Goodbye.',
  lost:'You’re describing my divorce as streamlined paperwork. Everyone here should hear this.',
  pass:'My lawyer can speak to Gary. Has he always hidden under furniture, or is that your complaints procedure?'
 },
 {id:'payment-calendar',reason:'budget',kind:'remorse',label:'Loan-shaped regret',quip:'I added the totals.',
  opening:['All the tiny payments on the {car} have assembled into one enormous problem. My calculator is asking for bereavement leave.', 'You called the {car} affordable per month. I have since discovered how many months there are. My calendar would like a word.'],
  pitch:'Have you tried thinking about the payment per lunar eclipse?',
  repair:'Actual money. Thank you. My calculator has stopped making that noise.',
  deflected:'I’m leaving. If I stay, you’ll start pricing it per geological era.',
  lost:'Dividing the number AGAIN is not after-sales support. It’s the original problem wearing a different tie.',
  pass:'Fine. I’ll bring Gary the calculator. Apparently it outranks everyone here.'
 },
 {id:'late-again',reason:'fault',kind:'job',label:'Lost the job',quip:'My boss fired me.',
  opening:['The {car} cost me my job. {fault} {work}', 'Remember the {car}? {work} {fault} Your reliable commuter has really freed up my commute.'],
  pitch:'No commute means a substantial saving on fuel. Shall I update the brochure?',
  repair:'The $180 helps with transport. It does not rehire me. Please leave that sentence on the receipt.',
  deflected:'Yes, the commute is cheaper when you have no job. I’m going before you put that on a balloon.',
  lost:'My car failed. My job ended. Your response is a fuel-economy statistic?',
  pass:'Tell Gary I’m available immediately. Apparently that is my new professional qualification.'
 },
 {id:'delivery-contract',reason:'fault',kind:'job',label:'Contract cancelled',quip:'No car. No wages.',
  opening:['The {car} cost me my contract. {fault} {contract}', 'Remember the {car}? {contract} {fault} The repayments still arrive on time.'],
  pitch:'We prefer to call it an unexpected career test drive.',
  repair:'I’ll put the $180 toward getting moving. My old contract is still cancelled.',
  deflected:'A career test drive. Right. I’ll be testing a dealership with a different address.',
  lost:'You don’t get to rename unemployment and put a ribbon on it.',
  pass:'Is Gary dispatch? Because I have a complaint that needs delivering directly to his face.'
 },
 {id:'anniversary',reason:'fault',kind:'breakup',label:'Partner walked out',quip:'My ex kept walking.',
  opening:['The {car} is now my longest relationship. {fault} {partner}', 'My partner dumped me after another trip in the {car}. {partner} {fault}'],
  pitch:'You’ve reduced passenger weight. That’s practically a performance upgrade.',
  repair:'Thanks for the $180. My ex still has me blocked. Different repair department.',
  deflected:'A performance upgrade. I’m walking away before you offer me a single-person warranty.',
  lost:'You are turning my breakup into a power-to-weight ratio. Are the balloons your only friends?',
  pass:'Gary can have the repair quote. He cannot have my ex’s number. Apparently we all need boundaries.'
 },
 {id:'dashboard',reason:'fault',kind:'remorse',label:'Fault, meet invoice',quip:'That fault is back.',
  opening:['You sold me the {car} with a fault. {fault} {nuisance}', 'Remember the {car}? {fault} {nuisance} My mechanic has started browsing holidays.'],
  pitch:'We classify that as a distinctive ownership experience.',
  repair:'Goodwill money helps. The mechanic still wants to discuss the actual car.',
  deflected:'Distinctive. Fine. I’ll leave before the car develops another unique selling point.',
  lost:'That is a fault, not a personality trait. Stop trying to make the brochure happen.',
  pass:'Tell Gary the car has retained every fault. Admirable commitment to the brand.'
 },
 {id:'work-kit',reason:'fit',kind:'job',label:'Lost the contract',quip:'My contract is gone.',
  opening:['The {car} couldn’t handle the work I needed it for. I lost the contract. You said I’d grow into it. My clients grew into hiring somebody else.', 'I needed a work car. You sold me the {car}. The job went to someone whose vehicle could actually do it. Very compelling testimonial.'],
  pitch:'You’re no longer tied to one employer. That’s executive-level flexibility.',
  repair:'The $180 is useful. My contract is still gone. Let’s not call this a career restoration package.',
  deflected:'Executive flexibility. Fine. I’ll flex all the way to the exit.',
  lost:'My work requirements were not a vision board. I needed the car to DO something.',
  pass:'Does Gary understand the phrase suitable for work, or should I bring diagrams?'
 },
 {id:'family-ultimatum',reason:'fit',kind:'divorce',label:'Divorce pending',quip:'Custody of the keys.',
  opening:['The {car} was wrong for our family. Buying it anyway broke the final promise. We’re divorcing. Apparently only the loan has a seven-year commitment.', 'My spouse said the unsuitable {car} was the last straw. Now we’re divorcing and arguing about who has to keep it. Your resale pitch was optimistic.'],
  pitch:'At least the car is bringing you together for regular negotiations.',
  repair:'I’ll accept $180. We’re still divorcing. You can stop looking for the undo button.',
  deflected:'Regular negotiations. Yes. They’re called hearings. I’m leaving.',
  lost:'The car failed our needs and now you’re selling my divorce back to me as quality time?',
  pass:'Gary can mediate who keeps the car. Both of us have nominated Gary.'
 },
 {id:'weekend-away',reason:'fit',kind:'breakup',label:'Dumped after delivery',quip:'The ex has a taxi.',
  opening:['The {car} couldn’t do our planned trip. My partner called it another terrible decision and dumped me. Turns out your lifestyle pitch included a lifestyle ending.', 'I brought home the wrong {car}. My partner took one look and left. They said I never listen. You and I have that in common.'],
  pitch:'The passenger seat is now available for someone with a more compatible budget.',
  repair:'Thanks for $180. I’m still single, but this conversation finally contains one sensible decision.',
  deflected:'Compatible budget. Sure. I’ll look for a partner outside your sales funnel.',
  lost:'Do not turn my ex into an optional accessory. The whole showroom can hear you.',
  pass:'I’ll talk to Gary. He might be the first person today who listens while hiding.'
 },
 {id:'wrong-purpose',reason:'fit',kind:'remorse',label:'Wrong car, same you',quip:'Still the wrong car.',
  opening:['The {car} is outstanding at being the wrong car. I have tested it thoroughly against the thing I actually needed.', 'Your {car} does not do the thing I asked for. Your business card says relationship manager. Is the relationship with my wallet?'],
  pitch:'It’s an aspirational fit. The specification is encouraging you to change.',
  repair:'Thank you for the goodwill. The car’s specification still hasn’t changed.',
  deflected:'I’m leaving. Apparently my next personal-growth exercise is writing a review.',
  lost:'I am not reorganising my life around your stock clearance problem.',
  pass:'Gary can read my original requirements. I’ve helpfully circled all of them.'
 },
 {id:'secret-purchase',reason:'pressure',kind:'breakup',label:'Partner dumped them',quip:'Single. Still paying.',
  opening:['You rushed me into the {car} before I could call my partner. They dumped me for another impulsive purchase. Is your imaginary other buyer single?', 'I bought the {car} in your invented emergency. My partner left in a real one. The other buyer still hasn’t shown up.'],
  pitch:'Your relationship has entered an exciting open-inventory phase.',
  repair:'I’ll take $180. My partner isn’t coming back with the change, though.',
  deflected:'Open inventory. Fine. I’m taking myself off your mailing list.',
  lost:'I lost my partner, not a stock allocation. Try being a person for one sentence.',
  pass:'Fine. Gary can explain the imaginary buyer to my very real empty passenger seat.'
 },
 {id:'final-straw',reason:'pressure',kind:'divorce',label:'Marriage traded in',quip:'Divorce. No discount.',
  opening:['The rushed {car} purchase was the last straw. We’re getting divorced. My spouse says you’re the first salesperson to offer negative family value.', 'I signed for the {car} under pressure. My spouse signed divorce papers with remarkable calm. You could learn something about closing.'],
  pitch:'Your marriage has simply reached the end of its introductory offer.',
  repair:'The $180 is a start. The divorce continues at full retail price.',
  deflected:'Introductory offer. I’m taking that phrase to a professional who charges for listening.',
  lost:'My marriage was not a promotional finance rate. Please stop talking before the fern files for custody.',
  pass:'Gary can take the paperwork. At this point he’s the only person who hasn’t signed anything.'
 },
 {id:'wedding-fund',reason:'pressure',kind:'breakup',label:'Wedding cancelled',quip:'No wedding. New car.',
  opening:['Your urgent {car} deal swallowed the wedding fund. My fiancé cancelled the wedding. Your limited-time offer was apparently my engagement.', 'I panic-bought the {car} with our wedding money. My fiancé left. The cake deposit is gone, but I still have your complimentary mint.'],
  pitch:'That’s a considerable saving on wedding catering. Another win for affordability.',
  repair:'I’ll take $180. It won’t restore the engagement, but it might cover the cancellation email.',
  deflected:'Yes, fewer guests. Starting with you. I’m leaving.',
  lost:'You helped turn a wedding fund into commission. Stop congratulating yourself on the buffet savings.',
  pass:'Can Gary explain the cancellation fees, or is his expertise entirely botanical?'
 },
 {id:'imaginary-buyer',reason:'pressure',kind:'remorse',label:'Urgency expired',quip:'Where’s that buyer?',
  opening:['I rushed to buy the {car} because someone else was coming. I’ve waited. Were they travelling here on a glacier?', 'The {car} emergency is over. The emergency appears to have been your commission. I would like to speak to its next of kin.'],
  pitch:'The other buyer is so exclusive they don’t technically exist.',
  repair:'Actual money and an admission. Your imaginary buyer could never.',
  deflected:'Fine. I’ll leave you two alone. All one of you.',
  lost:'You invented a customer and now you’re trying to sell me their absence as exclusivity.',
  pass:'Tell Gary I have an appointment. With reality. It’s overdue.'
 },
 {id:'air-breakup',reason:'air',kind:'breakup',label:'Dumped over tyre air',quip:'My ex read the bill.',
  opening:['My partner read the {car} invoice. $1,200 for air was the last straw. They dumped me. Apparently the only inflated thing covered here is a tyre.', 'The {car} is fine. My relationship isn’t. My partner saw the premium-air fee and left. The atmosphere at home is now included free.'],
  pitch:'Now there’s more premium atmosphere for you. That’s twice the value per person.',
  repair:'I’ll take $180. That is part of the fee, not a refund for the relationship.',
  deflected:'Twice the air. Right. I’m going outside, where nobody charges me for breathing.',
  lost:'You sold me air and now you’re upselling the space my partner left. Listen to yourself.',
  pass:'Gary can explain the air fee. Preferably using oxygen he hasn’t invoiced.'
 },
 {id:'air-divorce',reason:'air',kind:'divorce',label:'Air fee, divorce fee',quip:'Air cost a marriage.',
  opening:['That {car} invoice was the last straw in our money arguments. We’re divorcing over $1,200 of air. Your invisible product now has very visible paperwork.', 'My spouse found the premium-air charge on the {car}. Divorce papers followed. My lawyer asked if the air could be divided.'],
  pitch:'Our premium atmosphere is already conveniently divisible between households.',
  repair:'I’ll accept $180. It doesn’t settle the invoice or the divorce. Remarkable range of unfinished business.',
  deflected:'Divisible atmosphere. Fine. I’m leaving before you draft a custody schedule for the tyres.',
  lost:'Do not offer my lawyer a tyre-air settlement. There are witnesses.',
  pass:'Tell Gary the divorce lawyer has questions about the valuation of a gas.'
 },
 {id:'escaped-air',reason:'air',kind:'remorse',label:'Atmosphere escaped',quip:'Your air escaped.',
  opening:['The {car} is fine. Your premium air escaped. Do I call you or an exorcist?', 'I checked the {car} tyres. The expensive air has mingled with ordinary air. Can your premium department identify which molecules I own?'],
  pitch:'The air is not missing. It has entered our cloud-based ownership programme.',
  repair:'$180 is part of the fee back. The remaining atmosphere appears to be your profit margin.',
  deflected:'Cloud-based air. Fine. I’m going outside to check my account.',
  lost:'You cannot sell me the sky twice. I would like everyone browsing to hear this.',
  pass:'Tell Gary to bring a bag. We’re repossessing some atmosphere.'
 },
 {id:'air-spreadsheet',reason:'air',kind:'remorse',label:'Receipt went viral',quip:'I posted the invoice.',
  opening:['I posted the {car} air charge online. My invoice now has more followers than your dealership. They would like an unboxing video of the air.', 'My accountant saw $1,200 of air on the {car} bill and laughed so hard I was charged for another hour. Is that covered?'],
  pitch:'That online attention is part of our complimentary influencer package.',
  repair:'I’ll add the $180 goodwill to my review. The original invoice stays in the screenshots.',
  deflected:'Influencer package. Right. You’ve given me the caption. Goodbye.',
  lost:'You are not getting an advertising award for my complaint. I’m telling the people standing behind me.',
  pass:'Gary gets tagged in the update. Does he have a surname or just a hiding place?'
 }
];

// The one-off cars have comic faults, not interchangeable broken engines.
// Their consequences must follow the actual flaw on the original sale record.
const FAULT_FALLOUT=[
 {work:'It showered my boss with confetti during a redundancy meeting. I got made redundant too.',contract:'A funeral delivery arrived under a shower of confetti. They cancelled my contract.',partner:'It fired confetti while my partner explained why we needed to talk. They left.',nuisance:'I have vacuumed out three royal weddings. The monarchy has not reimbursed me.'},
 {work:'The exhaust woke my boss when I arrived for the early shift. I was fired after the third encore.',contract:'My deliveries woke the whole street. The courier company cancelled my contract.',partner:'I tried a quiet romantic arrival. Three postcodes heard it. My partner dumped me.',nuisance:'Every arrival now requires a public apology.'},
 {work:'The radio interrupted my boss’s client call. HR called it a hostile work environment and fired me.',contract:'Clients complained about the radio rants. I lost my job over a podcast I didn’t record.',partner:'Our drive became an unsolicited political panel. My partner dumped me before the third opinion.',nuisance:'My dashboard has opinions. It refuses to have an off switch.'},
 {work:'I couldn’t charge before my shift. Another missed start and my boss fired me.',contract:'I couldn’t charge, missed the delivery window and lost my contract.',partner:'Charging trouble ruined our anniversary trip. My partner called it the last straw and left.',nuisance:'My car checks the forecast before accepting electricity.'},
 {work:'I drove the boss to a client meeting. We arrived smelling like a kennel. I was fired; the dog kept its title.',contract:'Every parcel arrived smelling of show dog. They cancelled my delivery contract.',partner:'My partner said the smell was the final straw and dumped me. The dog wasn’t even mine.',nuisance:'People keep congratulating me on a dog I do not own.'},
 {work:'The window rattled through a client’s entire pitch. My boss fired me for buying this thing.',contract:'The rattling scared every passenger. My driving contract was cancelled.',partner:'Our romantic drive sounded like a toolbox falling downstairs. My partner said it was the last straw and left.',nuisance:'The window applauds every pothole. I am exhausted by its enthusiasm.'}
];

export const FALLOUT_KINDS={home:{icon:'⌂',title:'Housing disaster'},job:{icon:'▧',title:'Career disaster'},breakup:{icon:'♡',title:'Relationship disaster'},divorce:{icon:'⚖',title:'Marriage disaster'},remorse:{icon:'!',title:'Buyer’s remorse'}};
const reasons={budget:'The deal exceeded their budget',fault:'An unrepaired trade-in fault',fit:'The car did not meet their needs',pressure:'A sale driven by pressure',air:'The $1,200 premium-air charge'};
export function complaintStory(c){
 const memory=c?.memory;if(!memory||memory.reason==='honest')return null;
 const pool=COMPLAINT_STORIES.filter(q=>q.reason===memory.reason);if(!pool.length)return null;
 const key=`${c.name}/${c.type}/${c.budget}/${memory.car}/${memory.special??-1}/${c.dossier?.case??-1}/${memory.reason}`;
 return pool[talkHash(key)%pool.length];
}
export const rememberedCar=c=>SPECIALS[c?.memory?.special]?.name||CARS[c?.memory?.car]?.name||'car';
export const complaintCause=c=>reasons[c?.memory?.reason]||'';
const repairPitches={
 home:['I can offer $180 goodwill. I cannot honestly call that a house.', 'Here is $180 toward the fallout. The complimentary key ring was not adequate housing.'],
 job:['I can contribute $180. I cannot hire you back by underlining reliable.', 'Let me pay $180 toward the mess. Calling unemployment a feature would be a new low, even here.'],
 breakup:['I can offer $180. Relationship restoration is not something I can put on the invoice.', 'I owe you $180 goodwill and an apology without an upsell attached.'],
 divorce:['Here is $180 goodwill. It does not undo a divorce. I checked with common sense.', 'I can contribute $180. I should stop treating your life like a sales target.'],
 remorse:['I can put $180 toward this. It is goodwill, not a magic undo button.', 'Let me contribute $180 without breaking it into imaginary monthly apologies.']
};
const passPitches=['Gary heads our Department of Things I Already Got Paid For.', 'Let me transfer you to Gary. His desk has excellent complaint-avoidance clearance.', 'Gary handles consequences. I’m still very much in opportunities.'];
export function complaintLines(c,part){
 const q=complaintStory(c);if(!q)return null;
 let lines=part==='repairPitch'?repairPitches[q.kind]:part==='spinPitch'?[q.pitch]:part==='passPitch'?passPitches:part==='opening'?q.opening:q[part]?[q[part]]:null;
 if(!lines)return null;
 const need=customerStory(c),known=c.memory.reason==='fit'&&need&&(c.dossier.known&2),car=CARS[SPECIALS[c.memory.special]?.base??c.memory.car],unmet=known&&car.stats[need.stat]<need.min;
 const requirement=known?` I asked for ${need.stat} ${need.min}/5.${unmet?' '+need.no:''}`:'';
 const impact=FAULT_FALLOUT[c.memory.special];
 return lines.map(line=>{
  let text=line.replaceAll('{car}',rememberedCar(c)).replaceAll('{fault}',SPECIALS[c.memory.special]?.bad||'The fault was never repaired.');
  for(const key of ['work','contract','partner','nuisance'])text=text.replaceAll('{'+key+'}',impact?.[key]||'Your after-sales department has questions to answer.');
  return text+(part==='opening'?requirement:part==='repair'&&unmet?` The ${need.stat} rating is still wrong for my needs.`:'');
 });
}
