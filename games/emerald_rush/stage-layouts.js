// Five different journeys, authored as chambers, islands, terraces and machinery.
// Coordinates are world units. The coast's long branching speed route stays in level.js.
const p=(id,x,y,w,extra={})=>({id,x,y,w,deck:true,...extra});
const moving=(id,x,y,w,motion,extra={})=>({...p(id,x,y,w),motion,...extra});
const o=(type,x,surface,extra={})=>({type,x,...(surface?{surface}:{}),...extra});
const power=(type,x,surface)=>({type,x,...(surface?{surface}:{})});
const point=(x,surface)=>({x,...(surface?{surface}:{})});
const route=(id,name,entry,end,rewardSurface)=>({id,name,entry,end,rewardSurface});
const defaults={FALL_LIMIT:1800,TIME_BONUS_LIMIT:240,LOOP:null,hills:[],SPRINGS:[],BOOSTS:[],SPIKES:[],MOVING_PLATFORMS:[],FIELDS:[],PADS:[]};

const hollow={...defaults,id:'crystal-hollow',name:'Crystal Hollow',act:'02',theme:'crystal',LEVEL_END:16200,
 tagline:'Cave descents · Crystal bounce pads · Rising lifts',intro:'Down into the glow. Back up through the crystals.<br>Ride the lifts and bounce out of the deep chambers.',finish:'HOLLOW CLEAR!',result:'Hollow conquered!',lowerName:'HOLLOW',
 mechanics:[['Crystal bounce pads','Land on a glowing crystal to launch upward. Steer toward the ring trail.'],['Prism lifts','Jump onto a lift, ride it upward, then jump to the next ledge.'],['Deep chambers','Drop into the cavern, then find the climbing route out.']],
 GROUND_PROFILE:[[0,540],[1800,540],[2600,900],[3550,900],[5150,540],[6200,540],[7000,1000],[7600,1000],[9300,540],[9600,540],[10400,780],[11150,780],[12800,540],[16200,540]],
 GAPS:[[3550,5150],[7600,9300],[11150,12800]],
 PLATFORMS:[p('prism-landing',4100,550,360),p('prism-balcony',4630,475,300),p('echo-low',7950,760,340),p('echo-shelf',8450,660,370),p('echo-exit',8940,560,260),p('crown-gallery',11800,510,540),p('crown-step',12500,430,230),p('lantern-alcove',5680,440,350)],
 MOVING_PLATFORMS:[moving('prism-lift',3690,850,240,'lift',{dy:-420,period:7}),moving('crown-lift',11240,730,320,'lift',{dy:-300,period:6.5})],
 PADS:[{id:'echo-bounce',kind:'bounce',x:7470,power:1120},{id:'crown-bounce',kind:'bounce',x:12180,surface:'crown-gallery',power:880}],
 CHECKPOINTS:[3000,5950,9700,13500],
 ROUTES:[route('prism','Prism Descent',1800,5150,'prism-balcony'),route('echo','Echo Stairwell',6200,9300,'echo-shelf'),route('crown','Crown Elevator',10100,12800,'crown-gallery')],
 EMERALD_SITES:{2:{base:'echo-shelf',x:8610,hint:'Bounce out of Echo Stairwell, then look above the middle crystal shelf.'}},
 SIGNS:[{x:360,text:'DESCEND INTO THE HOLLOW'},{x:1750,text:'FOLLOW THE RINGS DOWN ↘'},{x:3350,text:'RIDE THE PRISM LIFT ↑',subtext:'JUMP OFF NEAR THE TOP'},{x:7130,text:'LAND ON THE CRYSTAL ↑',subtext:'STEER TOWARD THE LEDGES'},{x:10800,text:'THE LAST CLIMB ↑'},{x:13900,text:'PRISM WARDEN AHEAD →'}],
 enemyPlacements:[... [1610,2750,5530,6370,7040,10050,10670,13300,14580,15300].map(x=>({x})),{x:4310,surface:'prism-landing'},{x:8150,surface:'echo-low'},{x:12050,surface:'crown-gallery'}],
 OBSTACLE_PLACEMENTS:[o('stalactite',2160),o('crystal',3240),o('stalactite',5720),o('crystal',6590),o('stalactite',10200),o('crystal',10890),o('stalactite',13980),o('crystal',14950)],
 POWERUP_SITES:[power('shield',4790,'prism-balcony'),power('cache',5850,'lantern-alcove'),power('magnet',8680,'echo-shelf'),power('feather',11930,'crown-gallery'),power('star',14300)],
 TRAIL:[point(3400),point(3800,'prism-lift'),point(4260,'prism-landing'),point(4780,'prism-balcony'),point(5350),point(7470),point(8100,'echo-low'),point(8610,'echo-shelf'),point(9040,'echo-exit'),point(9450),point(10980),point(11430,'crown-lift'),point(12020,'crown-gallery'),point(12610,'crown-step'),point(13000),point(16000)],
};

const citadel={...defaults,id:'sunset-citadel',name:'Sunset Citadel',act:'03',theme:'citadel',LEVEL_END:14800,
 tagline:'Floating islands · Wind sails · Rooftop leaps',intro:'The road ends. The sky opens.<br>Jump into the wind and hop between the sunlit towers.',finish:'SKYWAY CLEAR!',result:'Citadel conquered!',lowerName:'SKYWAY',
 mechanics:[['Wind corridors','The rising air makes jumps higher and longer. Glowing ribbons show the current.'],['Sail ferry','Ride the moving sail deck across the open sky.'],['Rooftop chains','Land on each rooftop, release Jump, then leap again.']],
 GROUND_PROFILE:[[0,540],[14800,540]],GAPS:[[1850,4500],[5100,8000],[8750,11900],[12500,14000]],
 PLATFORMS:[p('sun-step',2120,430,300),p('sun-arch',2660,350,340),p('sun-balcony',3260,430,400),p('sun-exit',3930,500,280),p('wind-tower',6370,230,430),p('wind-roof',6990,300,370),p('wind-exit',7520,430,320),p('roof-1',9020,440,220),p('roof-2',9490,340,240),p('roof-3',9980,390,220),p('roof-4',10430,280,290),p('roof-5',10970,370,260),p('roof-6',11500,480,280),p('royal-arch',12800,430,340),p('royal-exit',13430,440,350)],
 MOVING_PLATFORMS:[moving('sail-ferry',5370,400,300,'shuttle',{dx:500,period:7})],
 FIELDS:[{id:'sun-wind',kind:'wind',x:1750,w:2700,top:-400,bottom:850,gravity:1100,force:100},{id:'tower-wind',kind:'wind',x:5000,w:2950,top:-500,bottom:850,gravity:850,force:100},{id:'roof-wind',kind:'wind',x:8650,w:3200,top:-400,bottom:850,gravity:1100,force:200,gust:true},{id:'royal-wind',kind:'wind',x:12400,w:1550,top:-300,bottom:850,gravity:1100,force:100}],
 CHECKPOINTS:[4590,8060,12010,14300],
 ROUTES:[route('sun','Sun Archipelago',1800,4500,'sun-balcony'),route('wind','Windmill Crossing',5100,8000,'wind-tower'),route('roofs','The Rooftop Chain',8750,11900,'roof-4')],
 EMERALD_SITES:{3:{base:'sun-balcony',x:3440,hint:'The Solar Emerald sits above the broad balcony in the first sky-island chain.'}},
 SIGNS:[{x:360,text:'THE SKY IS YOUR ROAD →'},{x:1630,text:'JUMP INTO THE WIND ↗'},{x:4830,text:'RIDE THE SAIL FERRY →'},{x:8350,text:'ONE ROOFTOP AT A TIME →'},{x:12180,text:'ONE LAST LEAP →'}],
 enemyPlacements:[{x:1400},{x:2860,surface:'sun-arch'},{x:4100,surface:'sun-exit'},{x:4890},{x:6600,surface:'wind-tower'},{x:7160,surface:'wind-roof'},{x:8450},{x:9600,surface:'roof-2'},{x:11100,surface:'roof-5'},{x:12330},{x:13620,surface:'royal-exit'},{x:14540}],
 OBSTACLE_PLACEMENTS:[o('pendulum',1480),o('gust',2810,'sun-arch'),o('pendulum',4820),o('gust',6580,'wind-tower'),o('pendulum',8340),o('gust',10570,'roof-4'),o('pendulum',12220),o('gust',12960,'royal-arch')],
 POWERUP_SITES:[power('shield',3410,'sun-balcony'),power('magnet',6720,'wind-tower'),power('cache',9100,'roof-1'),power('feather',10630,'roof-4'),power('star',13530,'royal-exit')],
 TRAIL:[point(1700),point(2260,'sun-step'),point(2820,'sun-arch'),point(3440,'sun-balcony'),point(4060,'sun-exit'),point(4700),point(4970),point(5510,'sail-ferry'),point(6580,'wind-tower'),point(7170,'wind-roof'),point(7680,'wind-exit'),point(8260),point(8610),point(9120,'roof-1'),point(9610,'roof-2'),point(10080,'roof-3'),point(10570,'roof-4'),point(11100,'roof-5'),point(11630,'roof-6'),point(12100),point(12360),point(12960,'royal-arch'),point(13600,'royal-exit'),point(14300),point(14600)],
};

const aurora={...defaults,id:'aurora-summit',name:'Aurora Summit',act:'04',theme:'aurora',LEVEL_END:13600,
 tagline:'A real summit climb · Fragile ice · Downhill escape',intro:'Climb above the clouds. Keep your footing.<br>The ice will not wait for you.',finish:'SUMMIT CLEAR!',result:'Summit conquered!',lowerName:'GLACIER',
 mechanics:[['Fragile ice ledges','Cracked ledges start breaking when you land. Jump again before they fall.'],['Frozen footing','Brake early on icy ledges. Jumping restores air control.'],['Summit and descent','Climb three terraces, cross the crest, then carve down the far side.']],
 GROUND_PROFILE:[[0,540],[1500,540],[2850,260],[3300,260],[4750,20],[5200,20],[6950,-220],[8100,-220],[9500,0],[10500,360],[11800,540],[13600,540]],
 GAPS:[[1650,2850],[3500,4750],[5500,6950],[8300,9500],[10350,11200]],
 PLATFORMS:[p('ice-1',1850,440,250,{material:'ice'}),p('ice-3',2550,260,240,{material:'ice'}),p('ice-4',3700,180,240,{material:'ice'}),p('ice-6',4380,20,290,{material:'ice'}),p('ice-7',5700,-60,240,{material:'ice'}),p('ice-9',6420,-220,260,{material:'ice'}),p('summit-rest',7470,-280,350,{material:'ice'}),p('descent-1',8520,-190,240,{material:'ice'}),p('descent-3',9270,0,210,{material:'ice'}),p('descent-4',10550,320,250,{material:'ice'})],
 MOVING_PLATFORMS:[moving('ice-2',2200,350,240,'crumble',{delay:.9,material:'ice'}),moving('ice-5',4040,90,240,'crumble',{delay:.85,material:'ice'}),moving('ice-8',6050,-140,250,'crumble',{delay:.8,material:'ice'}),moving('descent-2',8910,-100,250,'crumble',{delay:.85,material:'ice'}),moving('descent-5',10910,450,250,'crumble',{delay:.8,material:'ice'})],
 CHECKPOINTS:[3050,4950,7200,9800,11900],
 ROUTES:[route('frostpine','Frostpine Stair',1600,2850,'ice-3'),route('icefall','Icefall Steps',3500,4750,'ice-6'),route('aurora','Aurora Crest',5500,8300,'summit-rest'),route('starlight','The Downhill Run',8300,11800,'descent-3')],
 EMERALD_SITES:{4:{base:'summit-rest',x:7640,hint:'At the summit, jump onto the raised resting ledge and look above the snow.'}},
 SIGNS:[{x:360,text:'CLIMB TO THE AURORA ↑'},{x:1460,text:'JUMP FROM LEDGE TO LEDGE',subtext:'CRACKED ICE WILL FALL'},{x:3110,text:'KEEP CLIMBING ↗'},{x:5000,text:'THE LAST ICE STAIR ↑'},{x:7270,text:'THE SUMMIT!',subtext:'BRAKE BEFORE THE DESCENT'},{x:9910,text:'CARVE DOWN THE GLACIER →'}],
 enemyPlacements:[{x:1380},{x:2670,surface:'ice-3'},{x:3270},{x:4520,surface:'ice-6'},{x:5210},{x:6530,surface:'ice-9'},{x:7390},{x:7920},{x:10080},{x:11750},{x:12550},{x:13240}],
 OBSTACLE_PLACEMENTS:[o('ice',1150,undefined,{w:260}),o('boulder',3090,undefined,{w:240}),o('ice',5160,undefined,{w:250}),o('boulder',7520,undefined,{w:250}),o('ice',8000,undefined,{w:240}),o('boulder',9840,undefined,{w:240}),o('ice',12060,undefined,{w:320}),o('boulder',12800,undefined,{w:250})],
 POWERUP_SITES:[power('shield',2660,'ice-3'),power('feather',4500,'ice-6'),power('magnet',7670,'summit-rest'),power('star',9360,'descent-3'),power('cache',12350)],
 TRAIL:[point(1510),point(1970,'ice-1'),point(2320,'ice-2'),point(2670,'ice-3'),point(3080),point(3380),point(3820,'ice-4'),point(4160,'ice-5'),point(4510,'ice-6'),point(4950),point(5360),point(5820,'ice-7'),point(6170,'ice-8'),point(6550,'ice-9'),point(7200),point(8170),point(8640,'descent-1'),point(9030,'descent-2'),point(9370,'descent-3'),point(9770),point(10210),point(10670,'descent-4'),point(11030,'descent-5'),point(11400),point(13300)],
};

const cinder={...defaults,id:'cinder-foundry',name:'Cinder Foundry',act:'05',theme:'cinder',LEVEL_END:15800,
 tagline:'Assembly lines · Cargo rides · Crusher timing',intro:'Read the machines. Find your opening.<br>Ride the cargo tram across the molten steelworks.',finish:'FORGE CLEAR!',result:'Foundry cooled!',lowerName:'FOUNDRY',
 mechanics:[['Cargo tram','Jump onto the tram and ride it over the lava. Leave when the next platform is close.'],['Freight elevator','Ride the lift to the high factory gantry.'],['Assembly line','Watch the press lights and conveyor arrows. Safe platforms give you room to wait.']],
 GROUND_PROFILE:[[0,540],[15800,540]],GAPS:[[2200,4000],[4750,7000],[7800,10400],[11200,13600]],
 PLATFORMS:[p('assembly-1',2450,490,370),p('assembly-2',3000,460,370),p('assembly-3',3560,500,300),p('cargo-dock',6580,420,330),p('piston-gantry',8470,200,730),p('slag-catwalk',9380,280,460),p('slag-exit',10000,420,320),p('core-1',11400,450,450),p('core-2',12100,400,500),p('core-3',12850,480,500),p('ember-alcove',9580,180,250)],
 MOVING_PLATFORMS:[moving('cargo-tram',4860,500,320,'shuttle',{dx:1280,period:12}),moving('freight-lift',7900,495,330,'lift',{dy:-300,period:6})],
 CHECKPOINTS:[4220,7270,10700,13900],
 ROUTES:[route('assembly','Assembly Line',2200,4000,'assembly-2'),route('cargo','Molten Cargo Run',4750,7000,'cargo-dock'),route('piston','Piston Works',7800,10400,'ember-alcove'),route('core','Core Conveyor Hall',11200,13600,'core-2')],
 EMERALD_SITES:{5:{base:'ember-alcove',x:9700,hint:'Ride the freight lift into Piston Works, then jump above the slag catwalk to the small alcove.'}},
 SIGNS:[{x:360,text:'WELCOME TO THE ASSEMBLY LINE'},{x:1960,text:'WATCH THE PRESS LIGHTS →'},{x:4440,text:'RIDE THE CARGO TRAM →',subtext:'JUMP OFF AT THE FAR DOCK'},{x:7470,text:'FREIGHT LIFT ↑'},{x:10840,text:'TIME YOUR CROSSING →',subtext:'AMBER LIGHT = GET READY'}],
 enemyPlacements:[{x:1490},{x:2700,surface:'assembly-1'},{x:3730,surface:'assembly-3'},{x:4390},{x:6780,surface:'cargo-dock'},{x:7460},{x:9080,surface:'piston-gantry'},{x:9610,surface:'slag-catwalk'},{x:10890},{x:12430,surface:'core-2'},{x:14100},{x:15180}],
 OBSTACLE_PLACEMENTS:[o('press',1780),o('conveyor',3170,'assembly-2'),o('press',4440),o('conveyor',6680,'cargo-dock',{w:170}),o('press',8820,'piston-gantry'),o('conveyor',9610,'slag-catwalk',{w:300}),o('press',11630,'core-1'),o('conveyor',12350,'core-2',{w:340})],
 POWERUP_SITES:[power('shield',3230,'assembly-2'),power('magnet',6810,'cargo-dock'),power('cache',8550,'piston-gantry'),power('feather',9700,'ember-alcove'),power('star',12480,'core-2')],
 TRAIL:[point(2060),point(2620,'assembly-1'),point(3180,'assembly-2'),point(3710,'assembly-3'),point(4240),point(4600),point(5090,'cargo-tram'),point(6740,'cargo-dock'),point(7240),point(7650),point(8150,'freight-lift'),point(8620,'piston-gantry'),point(9560,'slag-catwalk'),point(10150,'slag-exit'),point(10700),point(11050),point(11610,'core-1'),point(12330,'core-2'),point(13080,'core-3'),point(13900),point(15500)],
};

const orbit={...defaults,id:'orbit-gardens',name:'Orbit Gardens',act:'06',theme:'orbit',LEVEL_END:17100,
 tagline:'Moon leaps · Orbiting platforms · Star slingshots',intro:'Leave the ground behind.<br>Float through gravity gardens and sling yourself between the stars.',finish:'ORBIT CLEAR!',result:'Across the stars!',lowerName:'ORBIT',
 mechanics:[['Gravity gardens','Inside the luminous domes, held jumps travel much farther. Brake in the air to land.'],['Orbiting platforms','The floating petals follow an orbit. Time your jump to meet them.'],['Star slingshot','Land on the gold launcher and steer toward the distant garden.']],
 GROUND_PROFILE:[[0,540],[17100,540]],GAPS:[[1750,5650],[6350,10200],[11000,15300]],
 PLATFORMS:[p('moonbloom',2300,440,340),p('moon-arch',4300,420,380),p('moon-exit',5130,500,340),p('satellite-dock',6830,450,350),p('nebula-dock',9050,460,380),p('sling-garden',11280,470,380),p('apogee-garden',12600,160,440),p('star-garden',13800,350,400)],
 MOVING_PLATFORMS:[moving('moon-orbit',3250,310,340,'orbit',{dx:100,dy:65,period:7}),moving('nebula-orbit',7900,370,360,'orbit',{dx:160,dy:85,period:8}),moving('star-orbit',14600,450,290,'orbit',{dx:90,dy:55,period:6})],
 FIELDS:[{id:'moon-dome',kind:'gravity',x:1650,w:3950,top:-650,bottom:880,gravity:700},{id:'nebula-dome',kind:'gravity',x:6250,w:3900,top:-650,bottom:880,gravity:700},{id:'apogee-dome',kind:'gravity',x:10900,w:4350,top:-800,bottom:880,gravity:750}],
 PADS:[{id:'star-sling',kind:'sling',x:11510,surface:'sling-garden',power:900,speed:720}],
 CHECKPOINTS:[5900,10500,15600],
 ROUTES:[route('moon','Moonbloom Islands',1750,5650,'moon-arch'),route('nebula','Nebula Orbits',6350,10200,'nebula-dock'),route('apogee','Apogee Slingshot',11000,15300,'apogee-garden')],
 EMERALD_SITES:{6:{base:'apogee-garden',x:12780,hint:'Take the star slingshot to the high Apogee garden, then look above its petals.'},7:{base:'moonbloom',x:2460,hint:'The first floating Moonbloom island hides a small ledge above its flowering branches.'}},
 SIGNS:[{x:360,text:'WELCOME TO LOW GRAVITY'},{x:1510,text:'HOLD JUMP • FLOAT FARTHER ↗',subtext:'BRAKE IN THE AIR TO LAND'},{x:6030,text:'TIME THE ORBITING PETALS →'},{x:10600,text:'LAND ON THE STAR SLINGSHOT ↗'},{x:15900,text:'THE CELESTIAL GARDENER →'}],
 enemyPlacements:[{x:1380},{x:2500,surface:'moonbloom'},{x:4510,surface:'moon-arch'},{x:5350,surface:'moon-exit'},{x:6090},{x:7070,surface:'satellite-dock'},{x:9300,surface:'nebula-dock'},{x:10740},{x:12900,surface:'apogee-garden'},{x:14060,surface:'star-garden'},{x:15930},{x:16600}],
 OBSTACLE_PLACEMENTS:[o('laser',1350),o('gravity',2440,'moonbloom',{w:170}),o('laser',4450,'moon-arch'),o('gravity',5990,undefined,{w:240}),o('laser',6990,'satellite-dock'),o('gravity',9240,'nebula-dock',{w:220}),o('laser',10650),o('gravity',13980,'star-garden',{w:230})],
 POWERUP_SITES:[power('shield',4550,'moon-arch'),power('magnet',7090,'satellite-dock'),power('cache',9190,'nebula-dock'),power('star',12800,'apogee-garden'),power('feather',14040,'star-garden')],
 TRAIL:[point(1600),point(2460,'moonbloom'),point(3410,'moon-orbit'),point(4480,'moon-arch'),point(5290,'moon-exit'),point(5900),point(6200),point(6990,'satellite-dock'),point(8070,'nebula-orbit'),point(9230,'nebula-dock'),point(10400),point(10850),point(11510,'sling-garden'),point(12800,'apogee-garden'),point(13990,'star-garden'),point(14740,'star-orbit'),point(15600),point(16800)],
};

export const STAGE_SPECS=[hollow,citadel,aurora,cinder,orbit];
