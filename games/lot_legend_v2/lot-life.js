import {displayCars,familyOf} from './inventory.js';
import {CARS,DISPLAYS,STAFF_BAY,cash} from './content.js';
import {specialCar} from './expansion.js';
import {lifestyleFor} from './lifestyle.js';
import {rankOf} from './rpg.js';
import {salesperson} from './characters.js';
import {freshLine,rememberSpeech} from './conversation-depth.js';

// Coordinates match the actual furniture. Approach points are outside collision boxes.
const props=[
 ['reception','Reception bell','bell',166,177,166,230,52,26],
 ['finance','Finance window','calculator',365,177,365,230,60,26],
 ['fern','The acting manager','fern',566,183,566,234,42,30],
 ['trophy','Employee of the Month','trophy',765,177,765,230,55,26],
 ['service','Service counter','wrench',1490,177,1490,230,65,26],
 ['coffee','The Coffee Clause','coffee',1145,830,1145,906,65,46],
 ['brochures','Brochure rack','paper',868,278,870,330,35,28],
 ['sign','Today Only sign','sign',130,615,130,681,35,34],
 ['billboard','The finance billboard','horn',518,926,600,950,58,34],
 ['cone','Senior traffic cone','cone',94,977,142,991,20,22]
];
export function lotThings(s){return [
 ...displayCars(s).map((d,i)=>({id:'car-'+i,kind:i===11?'tradein':'car',model:d.car,x:d.x,y:d.y,sx:d.x+88,sy:d.y+28,rx:68,ry:88,title:i===11?specialCar(s).name:CARS[d.car].name,icon:'car',visible:i===11?!s.expansion.special.sold&&s.expansion.special.offer!==3:s.daily.stock[d.car]>(i>=6?1:0)})),
 {id:'personal',kind:'personal',x:STAFF_BAY.x,y:STAFF_BAY.y,sx:STAFF_BAY.x+88,sy:STAFF_BAY.y+28,rx:54,ry:76,title:lifestyleFor(s).car,icon:'car',visible:true},
 ...props.map(([id,title,icon,x,y,sx,sy,rx,ry])=>({id,kind:'prop',title,icon,x,y,sx,sy,rx,ry,visible:true}))
];}
export const thingDistance=(p,o)=>Math.hypot(Math.max(0,Math.abs(p.x-o.x)-o.rx),Math.max(0,Math.abs(p.y-o.y)-o.ry));
export const thingAt=(s,p)=>lotThings(s).filter(o=>Math.abs(p.x-o.x)<=o.rx&&p.y>=o.y-o.ry&&p.y<=o.y+(o.kind==='car'||o.kind==='tradein'?129:o.ry)).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]||null;
export const nearbyThing=s=>lotThings(s).filter(o=>thingDistance(s.player,o)<=48).sort((a,b)=>thingDistance(s.player,a)-thingDistance(s.player,b)||Math.hypot(s.player.x-a.x,s.player.y-a.y)-Math.hypot(s.player.x-b.x,s.player.y-b.y))[0]||null;
const action=(id,label,you,speaker,...replies)=>({id,label,you,speaker,replies});
const CAR_LINES=[
 [
  action('tyres','Kick the tyres','Solid. Economical. Slightly more emotionally available than Gary.','Gary','It has four tyres. That is twice the bicycle for only twelve times the price.','Please stop testing the tyres with the shoes you bought on commission.'),
  action('pitch','Rehearse a luxury pitch','This is our boutique urban mobility suite.','Deb','It is a small car. You can say small. The word has not been banned.','The luxury package is being able to park at the supermarket.'),
  action('boot','Inspect the boot','Enough luggage space for a fresh start?','Service','One fresh start, folded. Emotional baggage goes on the roof.','You can fit a suitcase or your sales targets. The targets are mostly hot air.')
 ],[
  action('seats','Count the cupholders','Seven cupholders. Finally, a family that can stay together.','Deb','It seats five. Two cupholders are apparently for imaginary children.','Do not use cupholders as a substitute for relationship counselling again.'),
  action('pitch','Practise parental guilt','Can you really put a price on their safety?','Deb','You did. It is printed on the windscreen.','Yes. The manufacturer supplied a price, a rating and a perfectly usable brochure.'),
  action('boot','Test the family boot','A pram, a dog, two bags and a complete identity crisis.','Gary','Show the boot to the customer. Keep the identity crisis for lunch.','Our official luggage measurement is three airport arguments.')
 ],[
  action('listen','Listen to the engine','Hear that? That is the sound of moral superiority.','Service','The car is off. You have been praising the car being off.','It is quiet enough to hear the finance department clearing its throat.'),
  action('pitch','Rehearse the green pitch','Zero emissions from the exhaust. Infinite virtue from the driver.','Deb','There is no exhaust. You can leave the personality assessment out.','Please stop calling the charging cable an ethical umbilical cord.'),
  action('cable','Inspect the charger','Does this also recharge my enthusiasm?','Service','No. We tried the fast charger on Gary. He requested a longer lunch.','Enthusiasm uses a proprietary connector. Head office discontinued it.')
 ],[
  action('horn','Try the horn','A subtle little announcement that I am doing fine.','The horn','HONK. Three people look over. None asks if you are doing fine.','HONK. The sound is less Italian supercar, more goose with a loan.'),
  action('pitch','Rehearse a midlife pitch','Not a crisis. A limited-edition personal renaissance.','Gary','Does the renaissance include somewhere to put my knees?','The sports exhaust is so nobody can hear you explaining it to your partner.'),
  action('seats','Try the bucket seat','It hugs me. This could replace several relationships.','Deb','It also makes leaving difficult. Please stop ranking your relationships by lumbar support.','That is a seat bolster. It is not proud of you.')
 ],[
  action('bed','Measure the load bed','Room for all the work I will definitely start doing.','Service','Factory tested with tools. Customer tested with one supermarket bag.','Maximum payload: plenty. Maximum plausible excuse for owning it: still under review.'),
  action('pitch','Practise rugged authenticity','I can smell the mountains from here.','Deb','That is the pine air freshener. The nearest mountain is a multi-storey car park.','Your boots still have the tissue paper in them.'),
  action('step','Climb the running board','At last. A commanding view of my decisions.','Gary','You can now look down on a whole different set of parking restrictions.','Mind the step. Workers compensation does not cover aspirational mountaineering.')
 ],[
  action('seat','Try the executive seat','I feel successful. Is it supposed to last?','The seat','The massage cycle ends after ten minutes. The payments are more committed.','Warm leather. Soft music. Exactly the same unresolved personality.'),
  action('pitch','Practise tasteful superiority','For the customer who has everything except sufficient monthly outgoings.','Deb','Try mentioning the actual car before asking about their accountant.','You cannot list other people being jealous as a safety feature.'),
  action('clock','Admire the dashboard clock','A clock this expensive must tell a better time.','Gary','Still 9 to 5. The hands just judge you more quietly.','It says you are late. In a font you cannot afford.')
 ]
];
const PROP_LINES={
 reception:{opening:['A polished bell promises personal service. Someone has taped “ONCE” underneath.','The receptionist spots you approaching and hides the second bell.'],actions:[
  action('ring','Ring for assistance','I require a customer-service professional.','Reception','Excellent. Tell me when you find one.','If this is another imaginary buyer, make them take a number.'),
  action('message','Check your messages','Any important calls for the star closer?','Reception','Your dentist. Apparently “a confident smile” is not a payment method.','A supplier asked for accounts payable. I told them that was more of a concept here.'),
  action('announce','Request a grand entrance','Could you announce me over the speakers?','Reception','Attention customers: a person already in the building has arrived.','I can offer a normal entrance with a balloon attached.')
 ]},
 finance:{opening:['Behind the glass, a calculator displays a number nobody is saying out loud.','The finance window is spotless. Transparency ends at the glass.'],actions:[
  action('monthly','Ask for a smaller payment','Can we make the monthly number smaller?','Finance','Certainly. Have you considered a loan term that includes the heat death of the universe?','If we remove enough context, every number looks friendly.'),
  action('total','Ask for the total','What does the customer actually pay in the end?','Finance','A brave question. The printer has requested a second tray of paper.','I will need a wider monitor. And someone to sit with them.'),
  action('fee','Invent a new fee','What about a fee for explaining the fees?','Finance','Already on page four. There is a waiver fee if they waive the explanation.','Legal rejected “vibes surcharge.” They approved “customer atmosphere adjustment.”')
 ]},
 fern:{opening:['The acting manager rustles with executive authority. Nobody opened a window.','A fern occupies the manager’s desk. Staff morale has improved slightly.'],actions:[
  action('discount','Request authorisation','They want a discount. Give me a sign.','The fern','One leaf droops. You recognise the standard management response.','Silence. You record this as unanimous approval in principle.'),
  action('raise','Ask for a raise','I have been doing some excellent growing of my own.','The fern','It has received fresh soil. Your request has been forwarded to the compost.','The fern gets sunlight, water and a corner office. You get exposure.'),
  action('coach','Seek leadership advice','How do you stay so calm under pressure?','The fern','It continues to photosynthesise. Gary writes “synergy” in his notebook.','No targets. No mortgage. No LinkedIn. You begin to suspect a pattern.')
 ]},
 trophy:{opening:['A plastic trophy glitters under a bulb more expensive than the trophy.','EMPLOYEE OF THE MONTH. The engraving underneath still says “Insert Winner.”'],actions:[
  action('speech','Rehearse an acceptance speech','I could not have done this without me.','Deb','Strong opening. Perhaps mention someone who is not you before the fire alarm goes off.','Your humility has exceeded the allotted three minutes.'),
  action('chad','Inspect Chad’s photograph','Is that his real smile?','Reception','Third attempt. The first two tested positive for hostage video.','The photographer said “natural.” Chad asked what the commission was.'),
  action('value','Check the trophy’s value','A priceless recognition of professional excellence.','Gary','Eight dollars. Nine if you want the little man to have both arms.','I won one once. The bank refused it as collateral.')
 ]},
 service:{opening:['A mechanic holds a bolt and the expression of someone who knows where it should be.','The service counter offers free advice. Everyone keeps asking for cheaper repairs instead.'],actions:[
  action('noise','Describe a mysterious noise','It goes clunk whenever I say “fully inspected.”','Service','That is my clipboard hitting the desk. Try saying something true.','The noise stops if you actually bring the car in for inspection.'),
  action('air','Discuss premium tyre air','Can you detect the luxury in this air?','Service','Yes. It has been marked up three hundred percent. Very light molecules.','I checked the periodic table. “Premium” is still not on it.'),
  action('light','Ask about a warning light','Can we describe the dashboard light as ambient lighting?','Service','Only if you describe the tow truck as valet service.','You may describe it as a warning light. This is one of its key features.')
 ]},
 coffee:{opening:['The machine offers espresso, double espresso and an unlabelled button marked “Q4.”','A mug says WORLD’S BEST CLOSER. There are six identical mugs.'],actions:[
  action('q4','Press the Q4 button','I would like to exceed expectations.','The machine','It produces one drop of coffee and a noise like a quarterly review.','The display says STRETCH TARGET. Your cup remains conspicuously empty.'),
  action('foam','Practise a foam upsell','For a little extra, I can add air.','Gary','That is a cappuccino. You have accidentally invented a legitimate product.','Does the foam include roadside assistance or just emotional support?'),
  action('decaf','Request decaf','Perhaps I can have ambition without the shaking.','The machine','DECAF NOT FOUND. TRY ANOTHER INDUSTRY.','The decaf button dispenses hot water and a sympathetic blinking light.')
 ]},
 brochures:{opening:['Glossy families laugh beside stationary cars. Nobody appears to be comparing insurance quotes.','Every brochure opens to a photograph of somebody having more fun than the reader.'],actions:[
  action('small','Read the small print','I have brought my smallest eyes.','The brochure','Vehicle shown includes optional extras, optional weather and an optional sense of purpose.','Professional driver. Closed road. Fictional level of personal satisfaction.'),
  action('family','Study the smiling family','What is their secret?','Deb','They were paid for the afternoon and got to leave the car here.','Those are four actors who have never assembled a child seat together.'),
  action('write','Improve the slogan','What about “Drive your dreams. Refinance your reality”?','Reception','Too accurate. Marketing has asked for fewer nouns that can be subpoenaed.','Approved for internal use. Please stop saying it near the entrance.')
 ]},
 sign:{opening:['TODAY ONLY. AGAIN. The second line is noticeably more weathered.','The sale sign has survived three managers and a change of calendar.'],actions:[
  action('date','Check the expiry date','When does today actually finish?','Deb','When tomorrow’s sign arrives. It is the same sign.','We have been waiting for today to end since 2014.'),
  action('urgent','Rehearse urgent pointing','Look! A deadline with a sturdy wooden frame!','Gary','Point harder. The customer is developing a sense of perspective.','You are pointing at a sign older than your employment contract.'),
  action('turn','Inspect the reverse side','Perhaps the truth is on the back.','The sign','TOMORROW ONLY. Marketing believes in planning ahead.','FINAL FINAL ABSOLUTELY FINAL SALE. There is room for another “final.”')
 ]},
 billboard:{opening:['HONK IF YOU FINANCED LONGER THAN YOU PLANNED. The road is rarely quiet.','A brass plaque calls this billboard “community engagement.”'],actions:[
  action('wave','Wave at passing motorists','Another satisfied customer!','Deb','That is the same man doing laps because he cannot afford to park.','He is asking for directions. You can recognise a question by the question mark.'),
  action('listen','Listen for feedback','Public sentiment sounds encouraging.','The traffic','A horn sustains one long note. It does not sound like a five-star review.','Two honks, a pause, three honks. Gary calls it a referral code.'),
  action('slogan','Suggest a new campaign','“Your next car. Your next three prime ministers.”','Reception','The loan term is correct. The optimism needs work.','We tried “Till debt do us part.” Apparently the wedding industry complained.')
 ]},
 cone:{opening:['A traffic cone guards one square metre with the confidence of a regional director.','The cone has a STAFF badge. Somebody has drawn a tie on it.'],actions:[
  action('advice','Ask the cone for advice','How do I improve my conversion rate?','The cone','It directs you away from a puddle. Already the most useful advice you have had today.','No response. Gary mistakes this for active listening and takes notes.'),
  action('promote','Nominate it for promotion','Consistent attendance. Clear boundaries. Never steals leads.','Deb','Also genuinely stops people making bad decisions. Completely wrong for management.','It has better references than Chad. They are mostly roadworks.'),
  action('pitch','Sell the cone a car','How much are you comfortable spending per month?','The cone','Silence. You mark it as “considering finance.”','It remains orange. You mark it as “a warm lead.”')
 ]}
};
export function thingContent(s,o){
 if(o.kind==='tradein')return null;
 if(o.kind==='car'){
  const car=CARS[o.model],count=s.daily.stock[o.model];
  if(!o.visible)return {opening:count?`This display is empty. ${count} ${car.name} still available on the main lot. Even the empty space looks financed.`:`The ${car.name} is sold out. You are now admiring a very competitively priced patch of floor.`,speaker:'The display',detail:count?`${count} available elsewhere`:'SOLD OUT',actions:[action('plaque','Read the price plaque','Can I interest anyone in this premium negative space?','Deb','The car has sold. You can let the floor have a moment.','Please do not charge a delivery fee for an empty parking space.'),action('rehearse','Pitch the empty space','An open-plan motoring concept.','Gary','Finally, a model with no hidden defects. Or visible car.','Zero to imaginary in three easy payments.')]};
  const openings=[`The ${car.name} gleams under showroom lights. You can practically hear the monthly payments.`,`A ${car.name}, a price tag and a tiny laminated promise of a better personality.`];
  const actions=[...CAR_LINES[familyOf(o.model)]];
  if(car.deliveryNote)actions.unshift(action('delivery','Read the delivery memo',car.tag,'Deb',car.deliveryNote,'New badge. New paperwork. Gary has already described it as his personal favourite.'));
  if(s.persona===3||rankOf(s,'facts'))actions.push(action('spec','Use your Critical Fact voice',`Actual specification: ${Object.entries(car.stats).sort((a,b)=>b[1]-a[1])[0].join(' ')} out of 5. A fact!`,'Deb','That is a real rating. Say it again near a customer.','The brochure and you agree. I will inform Legal of this breakthrough.'));
  return {opening:freshLine(s,o.id+':intro',openings),speaker:'On the lot',detail:`${cash(car.price)} · ${count} available`,actions};
 }
 if(o.kind==='personal'){
  const l=lifestyleFor(s);return {opening:`Your ${l.car}. ${l.tier?'The badge has improved. Your happiness remains 42/100.':'It starts most mornings. So do you. Neither of you looks pleased about it.'}`,speaker:'Staff parking',detail:l.name,actions:[
   action('mirror','Check the reflection','Do I look successful yet?','Your reflection',l.tier?'More expensive jacket. Same person making eye contact with a car window.':'The window has added a racing stripe to your tie. It is a crack.','You practise a winning smile. The central locking does not applaud.'),
   action('home','Consider the drive home','At least you take me somewhere better.','Your inner voice',l.tier>=3?'The skyline apartment has three bathrooms and exactly one person avoiding their feelings.':'There is a dinner in the freezer with your name on it. Figuratively. It is a very small freezer.','A new route home still ends with you getting out of the car.'),
   action('trade','Pitch yourself an upgrade','What monthly payment would make me feel complete?','Your inner voice','You know this routine. You still find yourself considering the premium trim.','You promised yourself the last upgrade was the last upgrade. Excellent repeat business.')
  ]};
 }
 const copy=PROP_LINES[o.id],actions=[...copy.actions];
 if(o.id==='fern'&&rankOf(s,'fern'))actions.push(action('trained','Invoke Summon Middle Management','I invested skill points in your leadership.','The fern','A leaf falls off. Your talent tree has encountered autumn.','It appears marginally harder to expose as a plant. An excellent use of professional development.'));
 if(o.id==='sign'&&rankOf(s,'phantom'))actions.push(action('summon','Consult your imaginary buyer','Is our other buyer still on the way?','Gary','They are stuck in imaginary traffic. Behind an imaginary bus.','They called. They are now imagining buying from another dealership.'));
 if(o.id==='trophy'&&s.awards)actions.push(action('winner','Admire your own achievement',`${s.awards} award${s.awards===1?'':'s'}. Surely this fills the void.`,'Deb','The void has asked whether there is a cash alternative.','You won. Enjoy it. Then please let someone else use the stapler.'));
 if(o.id==='finance'&&(s.daily.antics.complaints||s.callbacks.some(c=>c.reason==='budget')))actions.push(action('regret','Mention the returned customers','Some of those monthly payments have become quite a life event.','Finance','The spreadsheet has no column for “sleeping at your brother’s.” I see the limitation.','We call them downstream impacts. Deb calls them people. Deb has requested a meeting.'));
 return {opening:freshLine(s,o.id+':intro',copy.opening),speaker:o.title,detail:'Sunset Motors · staff enrichment',actions};
}
export function beginLotExchange(s,id){
 const o=lotThings(s).find(o=>o.id===id);if(!o||s.status!=='playing'||s.dialog||thingDistance(s.player,o)>48)return null;
 const copy=thingContent(s,o);if(!copy)return null;rememberSpeech(s,copy.opening);return {thing:o,...copy,you:salesperson(s).short,reply:null};
}
export function answerLotExchange(s,exchange,id){
 if(!exchange||s.status!=='playing'||s.dialog||thingDistance(s.player,exchange.thing)>48)return null;
 const a=exchange.actions.find(a=>a.id===id);if(!a)return null;
 const text=freshLine(s,exchange.thing.id+':'+a.id,a.replies);rememberSpeech(s,a.you,text);return {you:a.you,speaker:a.speaker,text,action:id};
}
