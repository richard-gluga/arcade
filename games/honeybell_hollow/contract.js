import {freshColonies,validColonies} from './honeybell-colonies.js';
import {freshLife,validLife} from './honeybell-life.js';
export const ROLES = ['worker', 'scout', 'fighter'];
export const LIMIT = 999999;
export const LEVEL_XP=[0,60,150,280,450,650,900,1200,1550,1950];
export const CLASS_LEVEL=4;
export const SKILLS={
  baskets:{name:'Pollen pockets',branch:'worker',description:'Carry 2 more nectar per rank.',max:3},
  nectar:{name:'Nectar knack',branch:'worker',description:'Gather 1 extra nectar per flower per rank. Rank 2 unlocks Nectar song.',max:3},
  agility:{name:'Dancing wings',branch:'scout',description:'Fly 6% faster per rank. Rank 2 unlocks Tailwind.',max:3},
  weather:{name:'Weather wisdom',branch:'scout',description:'Reduce weather penalties, wind drift and distant wing fatigue by 20% per rank.',max:3},
  burst:{name:'Brave wingbeats',branch:'fighter',description:'Add 0.4 m burst range and reduce burst cooldown by 10% per rank. Rank 2 unlocks Honey shield.',max:3},
  vitality:{name:'Honey heart',branch:'fighter',description:'Gain 1 extra heart per rank.',max:3},
};
export const levelForXP=xp=>1+LEVEL_XP.slice(1).filter(n=>xp>=n).length;
export const freshTraining=()=>({xp:0,role:null,legacyClasses:false,skills:Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0]))});
export const freshAbility=()=>({cooldown:0,remaining:0,shield:false});
export const WORLD_EDGE=240;
export const EXPEDITIONS=[
  {id:'lavender',name:'Lavender Rise',flower:'Wild lavender',x:32,z:-21,color:0xb29de0,bloom:'day',honey:60,growth:4,description:'Beyond the eastern trees, find wild lavender while the sun is up.'},
  {id:'glassbell',name:'Silverbrook Glade',flower:'Glassbells',x:-38,z:-36,color:0x9cdbdc,bloom:'any',honey:90,growth:6,description:'Cross the windy western trail to find glassbells beside the silver stream.'},
  {id:'moonflower',name:'Moonpetal Wilds',flower:'Moonflowers',x:47,z:-55,color:0xf0e8ff,bloom:'night',honey:140,growth:9,description:'Deep in the wilds, find the moonflowers that only open from 19:00 to 05:00.'},
  {id:'sunrose',name:'Honeycrisp Orchard',flower:'Sunroses',x:82,z:-15,color:0xffbd82,bloom:'day',honey:110,growth:6,description:'Follow the windmill to a little sunrose garden beneath giant apple trees.'},
  {id:'lotus',name:'Lilyglass Lagoon',flower:'Pink lotus',x:96,z:59,color:0xf7b1d3,bloom:'day',honey:130,growth:7,description:'Beyond the paper boat, pink lotus flowers float on a quiet pool.'},
  {id:'strawberry',name:'Strawberry Downs',flower:'Strawberry blossoms',x:46,z:103,color:0xffe2cf,bloom:'any',honey:120,growth:7,description:'Tiny white flowers hide between berries as big as your hive.'},
  {id:'snapdragon',name:'Ribbon Meadow',flower:'Snapdragons',x:-17,z:113,color:0xfa97ad,bloom:'day',honey:140,growth:8,description:'Past the lost picnic kite, discover a meadow full of rosy dragon-shaped blooms.'},
  {id:'foxglove',name:'Fernwood Hollow',flower:'Foxgloves',x:-85,z:71,color:0xc99ce7,bloom:'any',honey:140,growth:8,description:'Meet the snail postmaster, then follow the fallen log to towering foxgloves.'},
  {id:'glowcap',name:'Glowcap Grotto',flower:'Glowcap flowers',x:-115,z:14,color:0x9be7d7,bloom:'night',honey:160,growth:9,description:'When the sun sets, mint-green flowers shine among sleepy mushrooms.'},
  {id:'frostbell',name:'Dewdrop Ruins',flower:'Frostbells',x:-99,z:-79,color:0xb7dcff,bloom:'any',honey:150,growth:9,description:'An abandoned garden arch shelters pale blue bells and forgotten bee stories.'},
  {id:'starflower',name:'Stargazer Ridge',flower:'Starflowers',x:-15,z:-123,color:0xf6dcff,bloom:'night',honey:180,growth:10,description:'Follow the seed lanterns to a high ridge where starlight wakes the petals.'},
  {id:'ambercup',name:'Amberwind Heights',flower:'Ambercups',x:93,z:-108,color:0xffcd63,bloom:'day',honey:180,growth:10,description:'Beyond the northern lookout, golden cups sway in the farthest sunny hills.'},
  {'id': 'hibiscus', 'name': 'Glasshouse Gardens', 'flower': 'Hibiscus', 'x': 160, 'z': -132, 'color': 15965108, 'bloom': 'day', 'honey': 200, 'growth': 11, 'description': 'Slip through an abandoned glasshouse to find rosy cups beneath its fern roof.'},
  {'id': 'orchid', 'name': 'Orchid Conservatory', 'flower': 'Jewel orchids', 'x': 207, 'z': -174, 'color': 13477877, 'bloom': 'any', 'honey': 220, 'growth': 12, 'description': 'Follow the cracked window frames to orchids bright as tiny stained-glass jewels.'},
  {'id': 'marigold', 'name': 'Dragonfly Delta', 'flower': 'Marsh marigolds', 'x': 158, 'z': 145, 'color': 16763490, 'bloom': 'day', 'honey': 200, 'growth': 11, 'description': 'Golden flowers grow beside frog pools. Watch the striped tongue warnings.'},
  {'id': 'firelily', 'name': 'Firefly Fen', 'flower': 'Fire lilies', 'x': 207, 'z': 194, 'color': 16759194, 'bloom': 'night', 'honey': 240, 'growth': 13, 'description': 'At night the far marsh glitters. Follow the fireflies between the reeds.'},
  {'id': 'blackberry', 'name': 'Bramble Bay', 'flower': 'Blackberry blossoms', 'x': -156, 'z': 146, 'color': 16373991, 'bloom': 'any', 'honey': 210, 'growth': 11, 'description': 'Berries tower over this quiet bay. Fly around the prickly purple thickets.'},
  {'id': 'seathrift', 'name': 'Seashell Strand', 'flower': 'Sea thrift', 'x': -212, 'z': 193, 'color': 15314383, 'bloom': 'day', 'honey': 230, 'growth': 12, 'description': 'The garden ends at a shore of smooth pebbles and soft pink flower pillows.'},
  {'id': 'bluepoppy', 'name': 'Cloudstep Cliffs', 'flower': 'Blue poppies', 'x': -154, 'z': -156, 'color': 9685493, 'bloom': 'day', 'honey': 220, 'growth': 12, 'description': 'Ribbon winds sweep the high meadow. Wait for a lull or dash across.'},
  {'id': 'lanternbell', 'name': 'Lantern Highlands', 'flower': 'Lantern bells', 'x': -210, 'z': -207, 'color': 16768418, 'bloom': 'night', 'honey': 260, 'growth': 14, 'description': 'The farthest bells open after sunset, lighting an old colony’s mountain path.'},
];
// Stable numeric IDs are append-only: old discoveries keep their meaning.
export const LANDMARKS=[
  {id:'teacup',name:'The Forgotten Teacup',x:51,z:-6,kind:'cache',art:'teacup',description:'A porcelain cup holds a stash of honey for passing bees.',story:'A picnic guest left a whole teaspoon of sweetness. Plenty for a tiny traveller!',honey:25},
  {id:'windmill',name:'Petalwind Mill',x:77,z:-34,kind:'rescue',art:'windmill',description:'Help Tansy untangle the windmill ribbon.',story:'Tansy is free! The spinning petals point the way to the orchard.',honey:30},
  {id:'orchard_camp',name:'Appleblossom Rest',x:108,z:-7,kind:'camp',art:'camp',description:'Find a lantern camp beneath the apple trees.',story:'A warm sip of honey tea. This camp restores hearts and wing energy.',honey:20},
  {id:'paper_boat',name:'Captain Puddle’s Boat',x:57,z:35,kind:'rescue',art:'boat',description:'Guide a stranded little sailor back to dry leaves.',story:'Captain Puddle waves goodbye from the bow. The lagoon is just ahead!',honey:30},
  {id:'shell',name:'Whispering Shell',x:87,z:80,kind:'observe',art:'shell',description:'Listen for the lagoon’s song in a giant spiral shell.',story:'Inside the shell, every tiny buzz sounds like an entire choir.',honey:25},
  {id:'lagoon_camp',name:'Reed Lantern Camp',x:64,z:66,kind:'camp',art:'camp',description:'Rest beneath a canopy of water reeds.',story:'The reeds hush the breeze. Hearts and wings feel bright again.',honey:20},
  {id:'picnic',name:'The Enormous Picnic',x:28,z:57,kind:'cache',art:'picnic',description:'Find a crumb-sized treasure on the gingham blanket.',story:'One strawberry crumb could feed a hundred bee picnics!',honey:35},
  {id:'kite',name:'The Lost Rainbow Kite',x:4,z:88,kind:'rescue',art:'kite',description:'Help Dot escape a tangle of colourful kite string.',story:'Dot is heading home. The kite’s ribbons flutter a happy thank-you.',honey:30},
  {id:'picnic_camp',name:'Clover Quilt Camp',x:-34,z:88,kind:'camp',art:'camp',description:'A patchwork leaf bed for weary travellers.',story:'Clover tea and a soft quilt restore your hearts and energy.',honey:20},
  {id:'snail',name:'Snail Mail Station',x:-45,z:33,kind:'observe',art:'snail',description:'Meet Moss, the slowest and kindest postmaster.',story:'Moss stamps your field guide with a little leaf. Good adventures take their time.',honey:25},
  {id:'log',name:'The Hollow Log',x:-73,z:52,kind:'cache',art:'log',description:'Peek inside a fallen branch for a forgotten pollen parcel.',story:'A neatly wrapped parcel waits inside the log. The colony will love it.',honey:35},
  {id:'fern_camp',name:'Mushroom Hearth',x:-104,z:39,kind:'camp',art:'camp',description:'Find a cosy camp at the edge of the glowing woods.',story:'The mushroom hearth warms tired wings and restores your hearts.',honey:20},
  {id:'watering_can',name:'The Rainmaker',x:-62,z:-33,kind:'rescue',art:'watering_can',description:'Show Pipkin the way out of an enormous watering can.',story:'Pipkin follows your buzz to safety. The old garden is full of secret paths.',honey:30},
  {id:'arch',name:'The Mossy Garden Gate',x:-83,z:-56,kind:'observe',art:'arch',description:'Read the old bee carvings on a moss-covered arch.',story:'The carvings show bees sharing flowers: a little kindness, remembered forever.',honey:25},
  {id:'ruins_camp',name:'Bluebell Bothy',x:-113,z:-102,kind:'camp',art:'camp',description:'Rest in a shelter made from a broken flowerpot.',story:'Someone kept a pot of honey warm. Your hearts and energy are restored.',honey:20},
  {id:'seed',name:'The Giant Dandelion',x:-5,z:-72,kind:'observe',art:'seed',description:'Watch a hundred tiny parachutes waiting for a breeze.',story:'A seed drifts away. Perhaps it will become the colony’s next flower garden.',honey:25},
  {id:'observatory',name:'Acorn Observatory',x:17,z:-103,kind:'cache',art:'observatory',description:'Find a star chart tucked inside an acorn lookout.',story:'A hand-drawn map connects the brightest stars to the flowers below.',honey:40},
  {id:'ridge_camp',name:'Starlight Waystation',x:54,z:-108,kind:'camp',art:'camp',description:'Refill your wings before the final flight to Amberwind.',story:'Lanterns shine for every returning explorer. Hearts and wings restored.',honey:20},
  {'id': 'glasshouse', 'name': 'The Sleeping Glasshouse', 'x': 145, 'z': -100, 'kind': 'observe', 'art': 'glasshouse', 'description': 'Peer through green glass at a forgotten indoor jungle.', 'story': 'The gardener has gone, but the flowers kept growing. A whole little jungle!', 'honey': 45},
  {'id': 'spool', 'name': 'The Tangled Thread', 'x': 181, 'z': -145, 'kind': 'rescue', 'art': 'spool', 'description': 'Free Thimble from a spool of colourful garden twine.', 'story': 'Thimble follows your buzz out. She leaves a ribbon to guide the next explorer.', 'honey': 45},
  {'id': 'glass_camp', 'name': 'Windowbox Haven', 'x': 189, 'z': -111, 'kind': 'camp', 'art': 'camp', 'description': 'Recover beneath a sheltered windowbox.', 'story': 'Warm windowlight and honey tea restore your hearts and wings.', 'honey': 30},
  {'id': 'bottle', 'name': 'Message in a Bottle', 'x': 134, 'z': 107, 'kind': 'cache', 'art': 'bottle', 'description': 'Find a rolled-up map inside a giant green bottle.', 'story': 'A bee explorer drew a frog-free path through the reeds. The honey parcel is yours!', 'honey': 45},
  {'id': 'bridge', 'name': 'The Button Bridge', 'x': 179, 'z': 169, 'kind': 'rescue', 'art': 'bridge', 'description': 'Guide Reed across a trail of buttons above the water.', 'story': 'Reed reaches dry leaves and promises to tell the nursery about your brave wings.', 'honey': 45},
  {'id': 'fen_camp', 'name': 'Firefly Lantern Camp', 'x': 191, 'z': 133, 'kind': 'camp', 'art': 'camp', 'description': 'A reed canopy keeps rain off tired wings.', 'story': 'Fireflies blink a welcome. Hearts and wings restored, adventure can wait.', 'honey': 30},
  {'id': 'boot', 'name': 'The Strawberry Boot', 'x': -125, 'z': 111, 'kind': 'cache', 'art': 'boot', 'description': 'Search a lost gardening boot full of berry leaves.', 'story': 'A tiny pantry hides in the toe. A delicious surprise for the colony!', 'honey': 45},
  {'id': 'fossil', 'name': 'The Spiral Stone', 'x': -184, 'z': 170, 'kind': 'observe', 'art': 'fossil', 'description': 'Trace an ancient shell etched into a seaside stone.', 'story': 'Long before this meadow, a little shell rested here. Your field guide gains a story.', 'honey': 45},
  {'id': 'bay_camp', 'name': 'Driftwood Nook', 'x': -182, 'z': 123, 'kind': 'camp', 'art': 'camp', 'description': 'Rest behind a driftwood windbreak.', 'story': 'The sea breeze sings softly. Your hearts and wings are restored.', 'honey': 30},
  {'id': 'chimes', 'name': 'The Windchime Gate', 'x': -125, 'z': -122, 'kind': 'observe', 'art': 'chimes', 'description': 'Listen to a gate made from tinkling seed shells.', 'story': 'Every breeze plays a different tune. The old trail is still singing.', 'honey': 45},
  {'id': 'bell', 'name': 'The Lost Colony Bell', 'x': -181, 'z': -190, 'kind': 'cache', 'art': 'bell', 'description': 'Find the honey cache beneath an old brass bell.', 'story': 'A carved message reads: leave a light for the next bee. You ring it once for home.', 'honey': 45},
  {'id': 'cloud_camp', 'name': 'Cloudberry Refuge', 'x': -190, 'z': -146, 'kind': 'camp', 'art': 'camp', 'description': 'Warm your wings beside the highland lanterns.', 'story': 'A blanket of moss and sweet cloudberry tea restore your hearts and energy.', 'honey': 30},
];
export const TRAILS=[
  {id:'orchard',name:'The Appleblossom Ramble',sites:[0,1,2],flowers:[3],honey:80,growth:5},
  {id:'lagoon',name:'A Little Waterside Wonder',sites:[3,4,5],flowers:[4],honey:90,growth:5},
  {id:'picnic',name:'The Great Picnic Adventure',sites:[6,7,8],flowers:[5,6],honey:110,growth:6},
  {id:'fernwood',name:'Letters from Fernwood',sites:[9,10,11],flowers:[7,8],honey:120,growth:6},
  {id:'ruins',name:'Secrets of the Old Garden',sites:[12,13,14],flowers:[9],honey:100,growth:5},
  {id:'ridge',name:'A Pocketful of Stars',sites:[15,16,17],flowers:[10,11],honey:140,growth:8},
  {'id': 'glass', 'name': 'Through the Looking Glass', 'sites': [18, 19, 20], 'flowers': [12, 13], 'honey': 180, 'growth': 9},
  {'id': 'fen', 'name': 'Lights over the Water', 'sites': [21, 22, 23], 'flowers': [14, 15], 'honey': 190, 'growth': 10},
  {'id': 'bay', 'name': 'Beyond the Brambles', 'sites': [24, 25, 26], 'flowers': [16, 17], 'honey': 190, 'growth': 10},
  {'id': 'cloud', 'name': 'A Light for Every Bee', 'sites': [27, 28, 29], 'flowers': [18, 19], 'honey': 210, 'growth': 12},
];
export const freshWorld=()=>({elapsed:0,found:[],returned:[],selected:-1,visited:[],trails:[],landmark:-1});
// Bounded, authored requests. Saves contain IDs and settlement flags, never quest text.
export const QUESTS = {
  daisy_pantry:{role:'worker',title:'Daisy breakfast',from:'Pip, the hive cook',description:'Gather 4 drops from Daisy Commons for the little ones.',kind:'harvest',patch:0,goal:4,honey:25,growth:2},
  rainbow_pantry:{role:'worker',title:'A rainbow in a jar',from:'Pip, the hive cook',description:'Gather nectar from 3 different flower patches.',kind:'variety',goal:3,honey:35,growth:3},
  clover_cakes:{role:'worker',title:'Clover cakes',from:'Pip, the hive cook',description:'Gather 4 drops from Clover Corner for a colony picnic.',kind:'harvest',patch:4,goal:4,honey:30,growth:2},
  flower_trail:{role:'scout',title:'The scenic route',from:'Fern, the pathfinder',description:'Survey Bluebell Grove and Clover Corner to open a new trail.',kind:'survey',patches:[1,4],goal:2,honey:30,growth:2},
  meadow_atlas:{role:'scout',title:'Our first meadow atlas',from:'Fern, the pathfinder',description:'Survey all 5 flower patches so every bee can find a meal.',kind:'survey',patches:[0,1,2,3,4],goal:5,honey:45,growth:3},
  sunflower_map:{role:'scout',title:'A pocketful of sunshine',from:'Fern, the pathfinder',description:'Chart Sunflower Hill for the next foraging party.',kind:'survey',patches:[3],goal:1,honey:25,growth:2},
  gentle_guard:{role:'fighter',title:'A peaceful picnic',from:'Bramble, the hive guard',description:'Shoo away 3 wasps or hornets so the colony can picnic in peace.',kind:'protect',goal:3,honey:30,growth:2},
  sunflower_guard:{role:'fighter',title:'Sunflower watch',from:'Bramble, the hive guard',description:'Shoo away 2 wasps or hornets within 8 m of Sunflower Hill.',kind:'guard',goal:2,honey:40,growth:3},
  meadow_guard:{role:'fighter',title:'Brave little wings',from:'Bramble, the hive guard',description:'Shoo away 6 wasps or hornets on a full meadow patrol.',kind:'protect',goal:6,honey:45,growth:3},
  help_one:{title:'A friend needs a lift',from:'Clover, the nursery keeper',description:'Help 1 tired bee find the way home.',kind:'help',goal:1,honey:20,growth:2},
  help_two:{title:'Bring our friends home',from:'Clover, the nursery keeper',description:'Help 2 tired bees find the way home.',kind:'help',goal:2,honey:30,growth:3},
  help_three:{title:'No bee left behind',from:'Clover, the nursery keeper',description:'Help all 3 tired bees find the way home.',kind:'help',goal:3,honey:45,growth:4},
  clear_one:{title:'A tangle on the trail',from:'Bramble, the hive guard',description:'Clear 1 sticky web with a wing flick.',kind:'clear',goal:1,honey:20,growth:2},
  clear_two:{title:'Safe passage',from:'Bramble, the hive guard',description:'Clear 2 sticky webs from the colony’s flight paths.',kind:'clear',goal:2,honey:30,growth:3},
  clear_three:{title:'Room to roam',from:'Bramble, the hive guard',description:'Clear all 3 webs so small wings can fly freely.',kind:'clear',goal:3,honey:40,growth:4},
};
export const COLONY_STAGES = [
  {at:0,name:'A little hive',bees:5,description:'A handful of friends with big dreams.'},
  {at:4,name:'The cozy nursery',bees:8,description:'A warm new nursery welcomes three little bees.'},
  {at:10,name:'The bee garden',bees:12,description:'A flower garden keeps tiny wings close to home.'},
  {at:18,name:'The honey loft',bees:18,description:'A new honeycomb cottage makes room for more neighbours.'},
  {at:28,name:'Lantern evenings',bees:25,description:'Lanterns light the hive for evening waggle parties.'},
  {at:42,name:'A flourishing colony',bees:32,description:'A second cottage and a whole meadow of friends.'},
];
export const SHELTERS=[
  {x:-4,z:-9,name:'Fern umbrella'}, {x:16,z:2,name:'Toadstool hideaway'},
  {x:-15,z:3,name:'Clover canopy'}, {x:4,z:10,name:'Daisy leaf'}, {x:3,z:-17,name:'Sunflower shelter'},
  {x:23,z:-17,name:'Lavender trail shelter'}, {x:29,z:-24,name:'Lavender leaf'},
  {x:-25,z:-22,name:'Silverbrook trail shelter'}, {x:-35,z:-40,name:'Streamside leaf'},
  {x:25,z:-34,name:'Moonpetal trail shelter'}, {x:39,z:-45,name:'Moonpetal waystation'},
  {x:44,z:-59,name:'Moonflower leaf'},
  // A string of leaf waystations makes every long route survivable in bad weather.
  ...EXPEDITIONS.slice(3,12).map(p=>({x:p.x-4,z:p.z-4,name:p.name+' leaf'})),
  ...LANDMARKS.slice(0,18).map(p=>({x:p.x+4,z:p.z+4,name:p.name+' shelter'})),
  ...[{x:28,z:22},{x:38,z:3},{x:12,z:36},{x:-27,z:23},{x:-43,z:-25},{x:-9,z:-45},{x:29,z:-79},{x:75,z:-103},{x:-14,z:-105},{x:-90,z:9}].map(p=>({...p,name:'Trailside leaf'})),
  ...EXPEDITIONS.slice(12).map(p=>({x:p.x-4,z:p.z-4,name:p.name+' leaf'})),
  ...LANDMARKS.slice(18).map(p=>({x:p.x+4,z:p.z+4,name:p.name+' shelter'})),
  ...[{x:122,z:-91},{x:166,z:-157},{x:198,z:-145},{x:116,z:90},{x:149,z:124},{x:194,z:179},{x:-112,z:97},{x:-142,z:130},{x:-201,z:154},{x:-116,z:-118},{x:-138,z:-139},{x:-177,z:-170}].map(p=>({...p,name:'Frontier waystation'})),
];
export const WASP_NESTS=[{x:17,z:-7},{x:-15,z:-10},{x:31,z:-18},{x:-35,z:-32},{x:44,z:-51},{x:51,z:-58},...EXPEDITIONS.slice(3).map(p=>({x:p.x+5,z:p.z+3}))];
export const BIRD_ROOSTS=[{x:21,z:-3,range:16},{x:-22,z:0,range:15},{x:-33,z:-31,range:18},{x:48,z:-52,range:20},...[{x:84,z:-28},{x:99,z:44},{x:18,z:106},{x:-87,z:63},{x:-96,z:-63},{x:26,z:-113}].map(p=>({...p,range:19})),...[{x:163,z:-151},{x:209,z:-157},{x:150,z:157},{x:208,z:179},{x:-160,z:161},{x:-206,z:179},{x:-155,z:-173},{x:-211,z:-189}].map(p=>({...p,range:21}))];
export const TODDLER_ROUTE=[{x:19,z:13},{x:20,z:0},{x:12,z:4},{x:18,z:18}];
export const freshThreats=()=>({hidden:-1,
  wasps:WASP_NESTS.map(p=>({...p,tx:p.x,tz:p.z,hp:2,hit:0,phase:'patrol',timer:3})),
  birds:BIRD_ROOSTS.map((p,i)=>({x:p.x,z:p.z,tx:p.x,tz:p.z,phase:'perch',timer:Math.min(30,12+i*6)})),
  toddler:{x:19,z:13,tx:19,tz:13,phase:'wander',kind:'stomp',timer:12,step:0,route:0},
});
const exact = (v, keys) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every(k => Object.hasOwn(v, k));
const int = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const num = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;
const ids = (a,max)=>Array.isArray(a)&&a.length<=max+1&&new Set(a).size===a.length&&a.every(n=>int(n,max));
export function requestsFor(role,day=1,mastery=0){const n=(day-1+mastery)%3,own=Object.keys(QUESTS).filter(k=>QUESTS[k].role===role);return [own[n],['help_one','help_two','help_three'][n],['clear_one','clear_two','clear_three'][n]].map(id=>({id,claimed:false}));}
export const emptyState = () => ({version:9,colonies:freshColonies(),life:freshLife(),training:freshTraining(),world:freshWorld(),honey:0,merit:0,jobs:0,day:1,mastery:{worker:0,scout:0,fighter:0},upgrades:{basket:0,wings:0,heart:0},colony:{growth:0,quests:0},run:null});
const oldRunKeys=['role','x','z','bag','delivered','surveyed','repelled','health','energy','elapsed','flowers','enemies','cooldown','hurt','phase'];
export function validRun(r,version=8) {
  return exact(r,version===1?oldRunKeys:[...oldRunKeys,'harvest','helped','cleared','guarded','requests',...(version>=3?['threats']:[]),...(version>=5?['ability']:[])]) && ROLES.includes(r.role)
    && num(r.x,version>=8?-WORLD_EDGE:version>=6?-144:version>=4?-72:-25,version>=8?WORLD_EDGE:version>=6?144:version>=4?72:25) && num(r.z,version>=8?-WORLD_EDGE:version>=6?-144:version>=4?-72:-25,version>=8?WORLD_EDGE:version>=6?144:version>=4?72:25) && int(r.bag,version>=5?20:14) && int(r.delivered,30) && int(r.repelled,20)
    && int(r.health,version>=5?9:6) && num(r.energy,0,100) && num(r.elapsed,0,1e7) && num(r.cooldown,0,10) && num(r.hurt,0,3)
    && ['active','complete'].includes(r.phase) && ids(r.surveyed,4)
    && Array.isArray(r.flowers) && r.flowers.length===30 && r.flowers.every(x=>num(x,0,40))
    && Array.isArray(r.enemies) && r.enemies.length===6 && r.enemies.every(e=>exact(e,['x','z','hp','rest','hit']) && num(e.x,version>=8?-WORLD_EDGE:version>=6?-144:version>=4?-72:-25,version>=8?WORLD_EDGE:version>=6?144:version>=4?72:25) && num(e.z,version>=8?-WORLD_EDGE:version>=6?-144:version>=4?-72:-25,version>=8?WORLD_EDGE:version>=6?144:version>=4?72:25) && int(e.hp,2) && num(e.rest,0,25) && num(e.hit,0,1))
    && (version===1 || (Array.isArray(r.harvest)&&r.harvest.length===5&&r.harvest.every(n=>int(n,999))&&ids(r.helped,2)&&ids(r.cleared,2)&&int(r.guarded,20)
      && Array.isArray(r.requests)&&r.requests.length===3&&new Set(r.requests.map(q=>q?.id)).size===3&&r.requests.every(q=>exact(q,['id','claimed'])&&Object.hasOwn(QUESTS,q.id)&&(!QUESTS[q.id].role||QUESTS[q.id].role===r.role)&&typeof q.claimed==='boolean'))) && (version<3 || validThreats(r.threats,version))
    && (version<5 || exact(r.ability,['cooldown','remaining','shield'])&&num(r.ability.cooldown,0,24)&&num(r.ability.remaining,0,5)&&typeof r.ability.shield==='boolean'&&(!r.ability.shield||r.role==='fighter'&&r.ability.remaining>0));
}
export function validThreats(t,version=8){
  const edge=version>=8?WORLD_EDGE:version>=6?144:version>=4?72:25;
  const point=p=>num(p.x,-edge,edge)&&num(p.z,-edge,edge)&&num(p.tx,-edge,edge)&&num(p.tz,-edge,edge)&&num(p.timer,0,30);
  return exact(t,['hidden','wasps','birds','toddler'])&&Number.isInteger(t.hidden)&&t.hidden>=-1&&t.hidden<(version>=8?SHELTERS.length:version>=6?49:version>=4?12:5)
    &&Array.isArray(t.wasps)&&t.wasps.length===(version>=8?WASP_NESTS.length:version>=6?15:version>=4?6:2)&&t.wasps.every(w=>exact(w,['x','z','tx','tz','hp','hit','phase','timer'])&&point(w)&&int(w.hp,2)&&num(w.hit,0,1)&&['patrol','chase','warn','lunge','cool','rest'].includes(w.phase))
    &&Array.isArray(t.birds)&&t.birds.length===(version>=8?BIRD_ROOSTS.length:version>=6?10:version>=4?4:2)&&t.birds.every(b=>exact(b,['x','z','tx','tz','phase','timer'])&&point(b)&&['perch','watch','dive','recover'].includes(b.phase))
    &&exact(t.toddler,['x','z','tx','tz','phase','kind','timer','step','route'])&&point(t.toddler)&&['wander','stalk','warn','strike','recover'].includes(t.toddler.phase)&&['stomp','swat'].includes(t.toddler.kind)&&int(t.toddler.step,9999)&&int(t.toddler.route,3);
}
export const validState = s => !!s && [1,2,3,4,5,6,7,8,9].includes(s.version) && exact(s,s.version===1?['version','honey','merit','jobs','day','mastery','upgrades','run']:['version','honey','merit','jobs','day','mastery','upgrades','colony','run',...(s.version>=4?['world']:[]),...(s.version>=5?['training']:[]),...(s.version>=7?['life']:[]),...(s.version>=9?['colonies']:[])])
  && (s.version<9 || validColonies(s.colonies)&&Array.isArray(s.world?.returned)&&s.colonies.sites.every((p,i)=>p.phase==='empty'||s.world.returned.includes([12,14,16,18][i])))
  && (s.version<7 || validLife(s.life)&&(!s.life.trip||s.run?.phase==='active'))
  && int(s.honey,LIMIT) && int(s.merit,LIMIT) && int(s.jobs,9999) && int(s.day,10000) && s.day>=1
  && exact(s.mastery,ROLES) && ROLES.every(k=>int(s.mastery[k],9999))
  && exact(s.upgrades,['basket','wings','heart']) && Object.values(s.upgrades).every(v=>int(v,3)) && (s.run===null || validRun(s.run,s.version))
  && (s.version===1 || exact(s.colony,['growth','quests'])&&int(s.colony.growth,LIMIT)&&int(s.colony.quests,99999))
  && (s.version<4 || exact(s.world,['elapsed','found','returned','selected',...(s.version>=6?['visited','trails','landmark']:[])])&&num(s.world.elapsed,0,1e9)&&ids(s.world.found,s.version>=8?EXPEDITIONS.length-1:s.version>=6?11:2)&&ids(s.world.returned,s.version>=8?EXPEDITIONS.length-1:s.version>=6?11:2)&&s.world.returned.every(i=>s.world.found.includes(i))&&Number.isInteger(s.world.selected)&&s.world.selected>=-1&&s.world.selected<(s.version>=8?EXPEDITIONS.length:s.version>=6?12:3))
  && (s.version<6 || ids(s.world.visited,s.version>=8?LANDMARKS.length-1:17)&&ids(s.world.trails,s.version>=8?TRAILS.length-1:5)&&s.world.trails.every(i=>TRAILS[i].sites.every(k=>s.world.visited.includes(k))&&TRAILS[i].flowers.every(k=>s.world.returned.includes(k)))&&Number.isInteger(s.world.landmark)&&s.world.landmark>=-1&&s.world.landmark<(s.version>=8?LANDMARKS.length:18)&&!(s.world.selected>=0&&s.world.landmark>=0))
  && (s.version<5 || validTraining(s.training)&&(!s.run||s.training.role!==null&&(s.run.phase==='complete'||s.run.role===s.training.role)));
export function validTraining(t){return exact(t,['xp','role','legacyClasses','skills'])&&int(t.xp,LIMIT)&&(t.role===null||ROLES.includes(t.role))&&typeof t.legacyClasses==='boolean'&&exact(t.skills,Object.keys(SKILLS))&&Object.entries(SKILLS).every(([k,v])=>int(t.skills[k],v.max))&&Object.values(t.skills).reduce((sum,n)=>sum+n,0)<=levelForXP(t.xp)-1;}
// Upgrade a copy once. Existing jobs contribute growth; restoration never grants rewards.
export function normalizeState(value){if(!validState(value))return null;const s=structuredClone(value);if(s.version===1){s.version=2;s.colony={growth:Math.min(LIMIT,s.jobs*2),quests:0};if(s.run)Object.assign(s.run,{harvest:Array(5).fill(0),helped:[],cleared:[],guarded:0,requests:requestsFor(s.run.role,s.day,s.mastery[s.run.role])});}if(s.version===2){s.version=3;if(s.run){s.run.threats=freshThreats();s.run.threats.wasps.length=2;s.run.threats.birds.length=2;}}if(s.version===3){s.version=4;s.world={elapsed:0,found:[],returned:[],selected:-1};if(s.run){const t=freshThreats();s.run.threats.wasps.push(...t.wasps.slice(2,6));s.run.threats.birds.push(...t.birds.slice(2,4));}}if(s.version===4){s.version=5;s.training=freshTraining();s.training.xp=s.merit;s.training.role=s.run?.role||(s.jobs?ROLES.slice().sort((a,b)=>s.mastery[b]-s.mastery[a])[0]:null);s.training.legacyClasses=!!s.run||s.jobs>0||s.merit>0;if(s.run)s.run.ability=freshAbility();}if(s.version===5){s.version=6;Object.assign(s.world,{visited:[],trails:[],landmark:-1});if(s.run){const t=freshThreats();s.run.threats.wasps.push(...t.wasps.slice(6,15));s.run.threats.birds.push(...t.birds.slice(4,10));}}if(s.version===6){s.version=7;s.life=freshLife();}if(s.version===7){s.version=8;if(s.run){const t=freshThreats();s.run.threats.wasps.push(...t.wasps.slice(15));s.run.threats.birds.push(...t.birds.slice(10));}}if(s.version===8){s.version=9;s.colonies=freshColonies();}return s;}
export const recordsFromState = s => ({merit:s.merit,jobs:s.jobs});
export const mergeAllTime = (a={},b={}) => ({merit:Math.max(a.merit||0,b.merit||0),jobs:Math.max(a.jobs||0,b.jobs||0)});
export const mergeRecords = chosen => normalizeState(chosen);
export const canReplace = (previous,next) => !previous || previous.version<=next.version;
