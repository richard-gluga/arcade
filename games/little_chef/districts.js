// New districts append to the original sixteen. Saved pitch IDs never move.
export const NEW_DISTRICTS = [
 {name:'Crescendo Concert Hall',short:'The concert hall',x:5375,y:850,color:'#b57b84',icon:'arts',crowd:.82,patience:1.05,price:1.35,rival:.18,blurb:'Copper sails, a live quartet and a sold-out evening. Prepare for the interval.',taste:'Loaded dogs + signature dishes',kind:'concert',preference:3},
 {name:'Eastgate Terminus',short:'Eastgate',x:6975,y:850,color:'#729aa6',icon:'station',crowd:1.25,patience:.76,price:1.2,rival:.16,blurb:'An arched train shed and busy express platforms. Arrivals bring waves of hungry passengers.',taste:'Quick classics + lemonade',kind:'terminal',preference:0},
 {name:'Morrow Arena',short:'The arena',x:7775,y:1570,color:'#c18062',icon:'stadium',crowd:.8,patience:.9,price:1.32,rival:.2,blurb:'Basketball, bright team banners and cheering stands. Time your stock for the quarter break.',taste:'Burgers + ketchup',kind:'arena',preference:1},
 {name:'Discovery Museum',short:'The museum',x:6175,y:2290,color:'#c3a376',icon:'campus',crowd:.88,patience:1.25,price:1.18,rival:.06,blurb:'A great dinosaur skeleton and a sculpture court. School groups spill out after their tours.',taste:'Classics + garden recipes',kind:'museum',preference:0},
 {name:'Bluewater Aquarium',short:'The aquarium',x:6975,y:3010,color:'#68a9b4',icon:'harbor',crowd:1.04,patience:1.18,price:1.25,rival:.12,blurb:'A glass ocean gallery, circling fish and a penguin pool. Families stay for the feeding show.',taste:'Garden dogs + lemonade',kind:'aquarium',preference:2},
 {name:'Civic Square',short:'City hall',x:6175,y:850,color:'#b79c6d',icon:'office',crowd:1.08,patience:.98,price:1.22,rival:.18,blurb:'The clock tower overlooks fountains and civic steps. Office lunches fill the square.',taste:'The works + drinks',kind:'civic',preference:3},
 {name:'Starlight Observatory',short:'The observatory',x:7775,y:3730,color:'#8e88ad',icon:'star',crowd:.68,patience:1.38,price:1.38,rival:0,blurb:'A turning copper dome, telescope and star garden. Stargazers linger over a late snack.',taste:'Garden recipes + desserts',kind:'observatory',preference:2},
 {name:'Palm Beach',short:'The beach',x:7775,y:5170,color:'#d4b56c',icon:'harbor',crowd:1.05,patience:1.2,price:1.16,rival:.1,blurb:'Rolling surf, volleyball and bright parasols. Beachgoers come ashore thirsty.',taste:'Classics + lemonade',kind:'beach',preference:0},
 {name:'Riverside Sports Park',short:'The sports park',x:3775,y:4450,color:'#7baf80',icon:'stadium',crowd:1.12,patience:.96,price:1.08,rival:.12,blurb:'Tennis courts, a running circuit and weekend leagues. Post-match appetites are serious.',taste:'Ketchup + burgers',kind:'sports',preference:1},
 {name:'The Grand Morrow Hotel',short:'The Grand',x:5375,y:4450,color:'#b5a5bf',icon:'office',crowd:.84,patience:1.15,price:1.48,rival:.25,blurb:'A grand entrance, luggage trolleys and a rooftop pool. Guests pay well for memorable food.',taste:'Signature recipes + desserts',kind:'hotel',preference:3},
 {name:'Meadow Farm',short:'The farm',x:1375,y:5170,color:'#a6aa63',icon:'leaf',crowd:.78,patience:1.4,price:.98,rival:0,blurb:'A red barn, turning wind pump, grazing sheep and produce stalls. Make friends at the farm gate.',taste:'Garden dogs + pancakes',kind:'farm',preference:2},
 {name:'Seaplane Harbour',short:'The seaplane dock',x:6175,y:5890,color:'#73a7b3',icon:'harbor',crowd:.95,patience:.88,price:1.38,rival:.1,blurb:'Floatplanes taxi past the docks. Passengers want one last bite before boarding.',taste:'Quick classics + drinks',kind:'seaplane',preference:0},
 {name:'Lotus Water Gardens',short:'Lotus gardens',x:2975,y:5890,color:'#8da77a',icon:'leaf',crowd:.8,patience:1.42,price:1.16,rival:.04,blurb:'Red bridges, a tea pavilion and koi ponds. An unhurried place to grow a loyal following.',taste:'Garden recipes + noodles',kind:'lotus',preference:2},
 {name:'Mercy Hospital',short:'The hospital',x:1375,y:3010,color:'#90b4ac',icon:'heart',crowd:1.16,patience:.92,price:1.06,rival:.04,blurb:'A healing garden and a busy ambulance bay. Feed the staff between changing shifts.',taste:'Comforting classics',kind:'hospital',preference:0},
 {name:'Silver Screen Studios',short:'The studios',x:6175,y:4450,color:'#af8c77',icon:'arts',crowd:.98,patience:.86,price:1.3,rival:.18,blurb:'A backlot street, moving camera crane and a working film crew. Lunch means everybody at once.',taste:'Loaded everything',kind:'studio',preference:3},
 {name:'Cedar Lake Campground',short:'The campground',x:575,y:5890,color:'#729e81',icon:'leaf',crowd:.74,patience:1.4,price:1.05,rival:0,blurb:'Tents, a canoe lake, pine trails and a flickering campfire. A welcoming crowd after the hike.',taste:'Classics + pancakes',kind:'camp',preference:0}
];

// A second event circuit gives the new half of town a daily destination while
// preserving every original day's event/weather, including resumed careers.
export const DISTRICT_EVENTS = [
 ['Opening-night orchestra',1.95,'The Crescendo quartet takes the stage.','Have a batch ready before the interval.','♫'],
 ['The coast express',1.8,'Extra holiday trains arrive at Eastgate.','Passenger waves reward fast preparation.','▣'],
 ['Championship basketball',2.15,'Morrow Arena hosts the championship game.','Quarter breaks are short and very busy.','⚑'],
 ['Dinosaurs after dark',1.75,'Discovery Museum opens its fossil gallery late.','Patient family groups make good regulars.','◇'],
 ['Ocean discovery day',1.85,'The aquarium opens its newest ocean gallery.','Families gather after the feeding show.','≈'],
 ['The civic street fair',1.8,'The town square fills with community stalls.','Loaded recipes suit the office crowd.','✦'],
 ['Meteor-watch evening',1.95,'The observatory welcomes a meteor shower watch.','A small premium menu suits the patient crowd.','✧'],
 ['Beach volleyball finals',1.95,'Palm Beach hosts a seaside tournament.','Keep drinks ready after the final whistle.','☀'],
 ['Riverside league day',1.8,'The tennis club and runners finish together.','Players arrive hungry after their matches.','⚑'],
 ['Grand Hotel gala',1.9,'A charity gala brings visitors to the Grand.','Signature dishes can make your reputation.','✦'],
 ['Farm-gate harvest fair',1.85,'Meadow Farm opens its barn and produce stalls.','Friendly prices turn neighbours into regulars.','♧'],
 ['The island air show',1.9,'Floatplanes gather at the harbour for flying displays.','Passengers cannot miss their departure.','≈'],
 ['Lotus lantern walk',1.85,'Lanterns line the water garden paths.','Slow service is welcome; wrong orders are not.','☾'],
 ['Hospital appreciation day',1.65,'Neighbours celebrate the Mercy care teams.','Prepare comfort food for the shift change.','♡'],
 ['Backlot open day',1.95,'Silver Screen opens its sets to the public.','Crew lunch creates a sharp burst of orders.','♫'],
 ['Cedar walking festival',1.8,'Hikers return to the lakeside campground.','A calm place to practise perfect cooking.','♧']
].map(([name,mult,detail,hint,icon],i)=>({name,mult,detail,hint,icon,spot:16+i}));

export const REGIONS=['All of Morrow Bay','Old town','Coast & gardens','Eastside','South bay'];
export function regionFor(p){return p.y>=4100?4:p.x>=5900?3:p.x>=3500||p.y>=3500?2:1;}
export const VENUE_RUSHES={
 stadium:{name:'Half-time crowd',windows:[[45,70],[120,145]],factor:1.6},
 station:{name:'Train arriving',windows:[[15,29],[55,69],[95,109],[135,149]],factor:1.4},
 concert:{name:'Concert interval',windows:[[65,95]],factor:1.9},
 terminal:{name:'Express arrival',windows:[[18,34],[63,79],[108,124]],factor:1.65},
 arena:{name:'Quarter break',windows:[[30,45],[72,87],[114,129]],factor:1.7},
 museum:{name:'Tour finishing',windows:[[42,62],[102,122]],factor:1.45},
 aquarium:{name:'Feeding show ends',windows:[[55,82],[125,148]],factor:1.5},
 civic:{name:'Office lunch break',windows:[[50,95]],factor:1.5},
 observatory:{name:'Telescope session ends',windows:[[80,112]],factor:1.55},
 beach:{name:'Volleyball break',windows:[[55,85],[120,145]],factor:1.5},
 sports:{name:'Players leaving court',windows:[[40,65],[105,130]],factor:1.55},
 hotel:{name:'Gala arrivals',windows:[[75,110]],factor:1.65},
 farm:{name:'Farm tour returns',windows:[[55,80]],factor:1.45},
 seaplane:{name:'Boarding call',windows:[[25,44],[85,104],[135,153]],factor:1.6},
 lotus:{name:'Lantern walkers',windows:[[90,125]],factor:1.5},
 hospital:{name:'Staff shift change',windows:[[35,60],[105,130]],factor:1.55},
 studio:{name:'Film crew lunch',windows:[[65,100]],factor:1.8},
 camp:{name:'Hikers returning',windows:[[85,120]],factor:1.5}
};
export function venueRush(kind,clock=0){const rule=VENUE_RUSHES[kind];if(!rule)return null;const active=rule.windows.find(([a,b])=>clock>=a&&clock<b),next=rule.windows.find(([a])=>a>clock);return{name:rule.name,active:!!active,factor:active?rule.factor:1,seconds:Math.max(0,Math.ceil((active?.[1]??next?.[0]??clock)-clock)),finished:!active&&!next,windows:rule.windows};}

export const coveredVenue=p=>['office','market','station','works','lantern','terminal','concert','arena','museum','aquarium','hotel','hospital','studio'].includes(p.kind);
