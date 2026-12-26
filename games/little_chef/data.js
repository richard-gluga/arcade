import {NEW_DISTRICTS,DISTRICT_EVENTS} from './districts.js';
export const WORLD={w:8360,h:6240,cols:10,rows:8,xs:[180,980,1780,2580,3380,4180,4980,5780,6580,7380,8180],ys:[220,940,1660,2380,3100,3820,4540,5260,5980]};
export const SPOTS=[
 {name:'Clover Park',short:'The park',x:575,y:850,color:'#69965c',icon:'leaf',crowd:0.82,patience:1.3,price:1,rival:0,blurb:'Picnic blankets, long lunches, and a forgiving first crowd.',taste:'Mustard classics',kind:'park'},
 {name:'Financial Quarter',short:'Downtown',x:1375,y:850,color:'#789ea1',icon:'office',crowd:1.2,patience:.78,price:1.35,rival:.2,blurb:'Big tips. Tiny lunch breaks. Have a batch ready.',taste:'The works + drinks',kind:'office'},
 {name:'Old Town Market',short:'The market',x:2175,y:850,color:'#d4875f',icon:'market',crowd:1.1,patience:1,price:1.12,rival:.3,blurb:'A hungry crowd, but Rosie’s red cart knows this corner.',taste:'A little of everything',kind:'market'},
 {name:'Sunset Stadium',short:'The stadium',x:2975,y:850,color:'#78a28c',icon:'stadium',crowd:.65,patience:.85,price:1.3,rival:.15,blurb:'Quiet on off-days. A glorious, chaotic rush on game day.',taste:'Ketchup + burgers',kind:'stadium'},
 {name:'Maple Campus',short:'The campus',x:575,y:1570,color:'#c7a263',icon:'campus',crowd:1.1,patience:1.1,price:.95,rival:.1,blurb:'Students love a good deal and tell all their friends.',taste:'Ketchup classics',kind:'campus'},
 {name:'Central Station',short:'The station',x:1375,y:1570,color:'#8a98b0',icon:'station',crowd:1.35,patience:.7,price:1.18,rival:.18,blurb:'The trains never wait. Neither do the commuters.',taste:'Quick classics',kind:'station'},
 {name:'Harbour Walk',short:'The harbour',x:2175,y:2290,color:'#6ba7b0',icon:'harbor',crowd:.85,patience:1.22,price:1.22,rival:.1,blurb:'Sea air, slow evenings, and tourists with a sweet tooth.',taste:'Relish + lemonade',kind:'harbor'},
 {name:'Juniper Arts',short:'The arts district',x:2975,y:1570,color:'#b68698',icon:'arts',crowd:.95,patience:1.1,price:1.2,rival:.22,blurb:'Live bands, colourful murals, and adventurous appetites.',taste:'Loaded everything',kind:'arts'},
 {name:'Sunbeam Promenade',short:'The promenade',x:3775,y:850,color:'#dd9b58',icon:'star',crowd:1.12,patience:1.05,price:1.22,rival:.18,blurb:'A spinning Ferris wheel, boardwalk crowds and a bright seaside appetite.',taste:'Loaded dogs + lemonade',kind:'fair'},
 {name:'Willow Gardens',short:'The gardens',x:4575,y:850,color:'#83a260',icon:'leaf',crowd:.9,patience:1.35,price:1.05,rival:.05,blurb:'Glasshouses, butterflies and leisurely garden walks. Regulars love this stop.',taste:'Garden dogs + burgers',kind:'garden'},
 {name:'Copperworks',short:'The works',x:5375,y:1570,color:'#a97d63',icon:'office',crowd:1.3,patience:.8,price:1.12,rival:.15,blurb:'A working canal district. Hungry crews want their lunch on time.',taste:'Big burgers + ketchup',kind:'works'},
 {name:'Lantern Quarter',short:'Lantern quarter',x:3775,y:2290,color:'#bf7d83',icon:'arts',crowd:1.25,patience:1.08,price:1.2,rival:.3,blurb:'Lantern lanes and a night market full of adventurous eaters.',taste:'The works + drinks',kind:'lantern'},
 {name:'Seabreeze Pier',short:'The pier',x:4575,y:3010,color:'#69a4ad',icon:'harbor',crowd:1.04,patience:1.18,price:1.28,rival:.12,blurb:'Sailing boats, sea birds and sunset strollers with room for one more snack.',taste:'Relish + lemonade',kind:'pier'},
 {name:'Orchard Heights',short:'The orchard',x:575,y:3730,color:'#adac66',icon:'leaf',crowd:.88,patience:1.3,price:1,rival:0,blurb:'Apple trees, a windmill and a neighbourhood that remembers a friendly face.',taste:'Classic hot dogs',kind:'orchard'},
 {name:'Festival Green',short:'The festival',x:2175,y:3730,color:'#b896bd',icon:'stadium',crowd:.9,patience:.95,price:1.3,rival:.22,blurb:'A carousel and outdoor stage. Festival days can make your whole week.',taste:'Burgers + loaded dogs',kind:'festival'},
 {name:'Beacon Point',short:'The lighthouse',x:5375,y:3730,color:'#8caeb0',icon:'star',crowd:.84,patience:1.25,price:1.35,rival:.06,blurb:'A lighthouse lookout with sea views, photo stops and generous visitors.',taste:'Garden recipes + lemonade',kind:'beacon'},
 ...NEW_DISTRICTS,
];
export const EVENTS=[
 {name:'Picnic in the park',spot:0,icon:'☀',detail:'Clover Park is hosting a community picnic.',mult:1.55,weather:'Sunshine',hint:'A lovely day to find your first regulars.'},
 {name:'The home game',spot:3,icon:'⚑',detail:'The Foxes kick off at Sunset Stadium.',mult:2.35,weather:'Sunshine',hint:'The stadium crowd surges halfway through service.'},
 {name:'Makers & music',spot:7,icon:'♫',detail:'Juniper Arts comes alive with a street festival.',mult:1.8,weather:'Golden skies',hint:'Music fans linger. A good place to build a following.'},
 {name:'Payday lunch',spot:1,icon:'✦',detail:'Downtown offices are celebrating payday.',mult:1.6,weather:'Cloudy',hint:'Fast service earns generous office tips.'},
 {name:'Harbour lights',spot:6,icon:'☾',detail:'The waterfront lantern market opens today.',mult:1.85,weather:'Sea breeze',hint:'A sunset crowd with an appetite for something special.'},
 {name:'Freshers fair',spot:4,icon:'⚑',detail:'New students are exploring Maple Campus.',mult:1.65,weather:'Sunshine',hint:'Affordable prices make loyal student regulars.'},
 {name:'Rainy-day comfort',spot:5,icon:'☂',detail:'Rain sends hungry travellers to Central Station.',mult:1.6,weather:'Light rain',hint:'The station stays busy; the park is quieter.'},
 {name:'Sunday food trail',spot:2,icon:'✿',detail:'Old Town hosts its famous neighbourhood food trail.',mult:1.9,weather:'Sunshine',hint:'Win a few customers away from the rival carts.'},
 {name:'Boardwalk carnival',spot:8,icon:'✦',detail:'Sunbeam’s big wheel opens for a seaside celebration.',mult:1.9,weather:'Golden skies',hint:'Happy fairgoers will pay for something special.'},
 {name:'The garden show',spot:9,icon:'✿',detail:'Willow Gardens welcomes the annual flower show.',mult:1.8,weather:'Sunshine',hint:'Patient visitors make a good crowd for building regulars.'},
 {name:'Shift-change lunch',spot:10,icon:'▥',detail:'The Copperworks crews take their break together.',mult:1.85,weather:'Cloudy',hint:'Start a batch early. This crowd does not linger.'},
 {name:'Lantern night market',spot:11,icon:'☾',detail:'The quarter glows with lanterns and evening street food.',mult:2,weather:'Lantern dusk',hint:'Keep your grill hot: the market is fiercely competitive.'},
 {name:'Sails at sunset',spot:12,icon:'≈',detail:'The sailing club returns to Seabreeze Pier.',mult:1.9,weather:'Sea breeze',hint:'A premium menu works well with the sailing crowd.'},
 {name:'Orchard harvest',spot:13,icon:'♧',detail:'Neighbours gather among the apple trees for harvest day.',mult:1.8,weather:'Golden skies',hint:'Friendly prices and thoughtful service go a long way.'},
 {name:'Summer on the Green',spot:14,icon:'♫',detail:'A live band and carousel bring the whole town out.',mult:2.2,weather:'Golden skies',hint:'The festival gets very busy during the lunch rush.'},
 {name:'Beacon evening',spot:15,icon:'☾',detail:'Visitors gather as the lighthouse lights the bay.',mult:1.85,weather:'Lantern dusk',hint:'An unhurried evening crowd with a taste for the best.'},
];
export const RECIPES=[
 {name:'The Classic',short:'Classic',food:0,toppings:2,price:8,color:'#e3ac42'},
 {name:'Red Dog',short:'Red dog',food:0,toppings:1,price:8,color:'#d76b54'},
 {name:'Garden Dog',short:'Garden',food:0,toppings:6,price:10,color:'#79a367'},
 {name:'The Works',short:'Works',food:0,toppings:7,price:12,color:'#c78a54'},
 {name:'House Burger',short:'Burger',food:1,toppings:1,price:15,color:'#ad724b'},
 {name:'Garden Burger',short:'Garden burger',food:1,toppings:5,price:17,color:'#79a367'},
];
export const TOPPINGS=[{name:'Ketchup',short:'K',color:'#ce5e48',bit:1},{name:'Mustard',short:'M',color:'#d5a22e',bit:2},{name:'Relish',short:'R',color:'#658855',bit:4}];
export const PEOPLE=['Mia','Oliver','Jun','Ava','Leo','Zara','Noah','Luna','Theo','Ivy','Sam','Remy','Kai','Isla','Max','Nina'];
export const UPGRADES=[
 {id:'truck',name:'Your first food truck',cost:1250,max:1,icon:'truck',desc:'Four grill spaces, burgers, lemonade, and faster travel. Your next big chapter.'},
 {id:'grill',name:'Quick-fire grill',cost:110,max:3,icon:'grill',desc:'Cook 18% faster per level. More sizzle, less waiting.'},
 {id:'awning',name:'A little hospitality',cost:85,max:3,icon:'heart',desc:'Customers wait 15% longer per level. Rain cover included.'},
 {id:'brand',name:'Make a name',cost:140,max:3,icon:'star',desc:'A brighter brand brings 12% more customers and 8% better prices per level.'},
 {id:'cooler',name:'Room for seconds',cost:95,max:3,icon:'bag',desc:'Start each day with 10 more ingredients. Supplies cost less than emergency deliveries.'},
];
export const GOALS=[
 {name:'First impressions',desc:'Serve 10 happy customers',field:'served',target:10,reward:45},
 {name:'Your neighbourhood favourite',desc:'Earn 12 regulars across town',field:'fans',target:12,reward:80},
 {name:'Keep the line moving',desc:'Reach a 6-order streak',field:'bestStreak',target:6,reward:65},
 {name:'A kitchen on wheels',desc:'Buy your first food truck',field:'truck',target:1,reward:100},
 {name:'Around the block',desc:'Serve at 5 different locations',field:'visited',target:5,reward:100},
 {name:'A citywide name',desc:'Reach 75 reputation',field:'reputation',target:75,reward:150},
 {name:'The golden spatula',desc:'Earn $3,000 in food sales',field:'earnings',target:3000,reward:250},
];
export const eventFor=day=>EVENTS[(day-1)%EVENTS.length];
export const money=n=>'$'+Math.floor(n).toLocaleString('en-US');

export const cityEvents=day=>[eventFor(day),DISTRICT_EVENTS[(day-1)%DISTRICT_EVENTS.length]];
export const eventAt=(day,spot)=>cityEvents(day).find(e=>e.spot===spot);
