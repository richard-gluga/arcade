import {REGIONAL_RULES,INGREDIENT_RULES} from './progress.js';
export const MODULES=[
 {name:'Turbo press',cost:160,level:2,icon:'↯',description:'Hot dogs and burgers cook 22% faster. Pair with the Pickup hatch for Street Express.'},
 {name:'Pickup hatch',cost:180,level:2,icon:'⇥',description:'Quick orders tip $1 extra; every guest gets 3 more seconds. Street Express adds another $2 and 20% more customers.'},
 {name:'Copper pans',cost:260,level:4,icon:'♨',description:'Advanced dishes cook 10% faster; the perfect window grows by 0.8s. Pair with the Chef’s pass for Golden Table.'},
 {name:'Chef’s pass',cost:280,level:4,icon:'✦',description:'Food prices rise 15%, but cooking takes 15% longer. Golden Table adds $6 to every perfect plate.'},
 {name:'Lemonade tap',cost:220,level:4,icon:'◈',description:'More guests order drinks, and each lemonade sells for $3 extra. Pair with the Picnic cooler for Seaside Social.'},
 {name:'Picnic cooler',cost:240,level:4,icon:'❄',description:'12 extra ingredients at first opening; deliveries bring 4 extra. Seaside Social adds another $3 per drink and faster deliveries.'},
 {name:'Victory burner',cost:0,level:1,icon:'♛',description:'Bronze Grand Prix prize. Every food cooks 10% faster.'},
 {name:'Critic’s bell',cost:0,level:1,icon:'♜',description:'Silver Grand Prix prize. Perfect plates receive a $4 tip.'},
 {name:'Festival canopy',cost:0,level:1,icon:'♔',description:'Gold Grand Prix prize. 8 extra seconds of patience and 8% higher food prices.'}
];
export const BUILD_NAMES=['Street Express','Golden Table','Seaside Social'];
export const INGREDIENTS=INGREDIENT_RULES.map((r,i)=>({...r,...[
 {name:'Smoked peppers',symbol:'♨',colour:'#bf6850',hint:'Serve six quick meals to the stadium crowd.'},
 {name:'Meadow cheese',symbol:'▱',colour:'#d7b966',hint:'Serve three perfect plates at Meadow Farm.'},
 {name:'Sunshine citrus',symbol:'☀',colour:'#d9a344',hint:'Serve six quick meals at Palm Beach.'},
 {name:'Lotus herbs',symbol:'❧',colour:'#76905c',hint:'Serve eight guests at Lotus Water Gardens.'},
 {name:'Lantern sesame',symbol:'✧',colour:'#b7986c',hint:'Serve three perfect plates in Lantern Quarter.'},
 {name:'Railway honey',symbol:'⬡',colour:'#d29c4c',hint:'Serve eight commuters at Central Station.'}
 ][i]}));
export const REGIONAL_RECIPES=REGIONAL_RULES.map((r,i)=>({...r,...[
 {name:'Foxfire Dog',hint:'Stadium smoke meets the dairy meadow.',favourites:[3,18,26]},
 {name:'Coastline Dog',hint:'Sunshine from the coast, leaves from a quiet garden.',favourites:[6,23,28]},
 {name:'Lantern Smoke Noodles',hint:'The stadium’s heat finds a lantern-lit crunch.',favourites:[3,11,16]},
 {name:'Meadow Morning',hint:'A soft meadow breakfast, sweetened at the station.',favourites:[4,5,26]},
 {name:'Sunshine Cloud',hint:'A golden cloud of citrus and commuter sweetness.',favourites:[17,23,25]},
 {name:'Garden Melt',hint:'Dairy richness with the tea garden’s greenest leaves.',favourites:[0,9,28]},
 {name:'Moonlit Garden Noodles',hint:'Garden leaves and lantern seeds share a bowl.',favourites:[7,11,28]},
 {name:'Festival Fire Burger',hint:'Stadium embers with a flash of coastal sunshine.',favourites:[3,14,16]},
 {name:'Honeyrail Dog',hint:'A lantern’s crunch on a sweet station lunch.',favourites:[5,11,17]}
 ][i]}));
export const DISTRICT_NAMES=['A familiar corner','A welcoming square','A neighbourhood market','A street worth celebrating'];
export const DISTRICT_DESCRIPTIONS=['Serve the locals and make this corner yours.','Planters and a welcoming bench appear. Local demand rises 4%.','A permanent market stall opens beside your pitch. Local demand rises 8%.','Your kitchen gets a festival banner and a weekly street party. Local demand rises 12%, with a further 25% during the party.'];
