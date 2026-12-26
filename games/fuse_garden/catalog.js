export const SIZE={w:13,h:11};
export const CHARACTERS=[
  {id:'sprout',name:'Sprout',tag:'A little wild.',color:'#80d6a3',dark:'#276b56',accent:'#e9f1ba',ears:'leaf'},
  {id:'ember',name:'Ember',tag:'Big spark energy.',color:'#ff9671',dark:'#a54a44',accent:'#ffdf90',ears:'cat'},
  {id:'miso',name:'Miso',tag:'Small. Unstoppable.',color:'#f4d08a',dark:'#a5754f',accent:'#fff4d7',ears:'bear'},
  {id:'nova',name:'Nova',tag:'Out of this world.',color:'#ad9be8',dark:'#655596',accent:'#e6d9ff',ears:'star'},
  {id:'puddle',name:'Puddle',tag:'Cool under pressure.',color:'#7bcbe4',dark:'#377e99',accent:'#d8f7ff',ears:'bunny'},
  {id:'poppy',name:'Poppy',tag:'Born to bloom.',color:'#ef9bbb',dark:'#aa5477',accent:'#ffe0d9',ears:'flower'},
];
export const WORLDS=[
  {id:'garden',name:'The Overgrowth',subtitle:'The forest remembers every spark.',sky:'#102b28',accent:'#b9ed9e',music:0,weather:'pollen',weatherName:'Pollen shower',weatherHint:'Golden blooms leave a gift in the lanes.',boss:'The Rootbound King',bossHint:'His roots strike in a cross. Leave the marked lanes.',enemies:['slime','hunter'],bossHp:5},
  {id:'dunes',name:'Sunlit Sands',subtitle:'Buried palaces beneath a restless sun.',sky:'#30241d',accent:'#ffd397',music:1,weather:'sandstorm',weatherName:'Glass-sand storm',weatherHint:'Marked sandbursts erupt after the warning.',boss:'The Sunscar Sovereign',bossHint:'A ring of sunfire forms around you. Find its opening.',enemies:['hunter','ghost'],bossHp:6},
  {id:'moon',name:'Midnight Bloom',subtitle:'A garden growing between the stars.',sky:'#191c33',accent:'#cec1ff',music:2,weather:'starfall',weatherName:'Falling stars',weatherHint:'Starlight marks each impact before it lands.',boss:'The Moonflower Regent',bossHint:'Three stars follow your position. Keep moving.',enemies:['ghost','bomber'],bossHp:6},
  {id:'frost',name:'Borealis Reach',subtitle:'Follow the aurora into the frozen wild.',sky:'#0b2237',accent:'#a4f4ef',music:3,weather:'blizzard',weatherName:'Aurora blizzard',weatherHint:'Frost slows marked lanes. Avoid the ice eruptions.',boss:'Aurora Wyrm',bossHint:'Its freezing breath sweeps straight lanes. Step into a neighboring corridor.',enemies:['frostling','warden'],bossHp:7},
  {id:'forge',name:'Cinderforge',subtitle:'An ancient heart still burns beneath the iron.',sky:'#281915',accent:'#ffc18a',music:4,weather:'eruption',weatherName:'Emberfall',weatherHint:'Lava vents flare after a long orange warning.',boss:'The Crucible',bossHint:'The furnace pounds the ground. Escape the marked blast zone.',enemies:['cinder','beetle'],bossHp:8},
  {id:'reef',name:'Pelagic Dream',subtitle:'Lost kingdoms beneath a luminous sea.',sky:'#092c37',accent:'#9aece3',music:5,weather:'tide',weatherName:'Turning tide',weatherHint:'Foaming currents move you one tile. Swim clear of whirlpools.',boss:'Empress Nautila',bossHint:'Tidal bands sweep the arena. Watch the gaps between tentacles.',enemies:['dancer','crab'],bossHp:8},
  {id:'tempest',name:'Tempest Citadel',subtitle:'A clockwork crown above the clouds.',sky:'#17263c',accent:'#e8d8a0',music:6,weather:'lightning',weatherName:'Thunderfront',weatherHint:'Blue circles warn of lightning. Find the safe lanes between the Regent’s rays.',boss:'Tempest Regent',bossHint:'Its lightning lattice has safe lanes. The second phase strikes faster.',enemies:['wisp','falcon'],bossHp:9},
];
export const ENEMIES={
  slime:{name:'Moss slime',speed:.64,hp:1},hunter:{name:'Copper hunter',speed:.38,hp:1},ghost:{name:'Moon moth',speed:.48,hp:1,phase:true},bomber:{name:'Bomb imp',speed:.64,hp:1},
  frostling:{name:'Frostling',speed:.32,hp:1,behavior:'skitter'},warden:{name:'Ice warden',speed:.73,hp:2,behavior:'ice'},
  cinder:{name:'Cinder sprite',speed:.38,hp:1,behavior:'trail'},beetle:{name:'Forge beetle',speed:.65,hp:2,behavior:'bomb'},
  dancer:{name:'Tide dancer',speed:.4,hp:1,phase:true,behavior:'current'},crab:{name:'Reef crawler',speed:.72,hp:2,behavior:'guard'},
  wisp:{name:'Spark wisp',speed:.45,hp:1,phase:true,behavior:'spark'},falcon:{name:'Gear falcon',speed:.34,hp:1,behavior:'dash'},
};
const stageNames=[
  ['First sparks','Hedge trouble','The root of it'],['Golden hour','Cactus crossing','Sun king’s court'],['Afterglow','Starfall maze','The last bloom'],
  ['Crystal trail','Whiteout passage','Heart of the aurora'],['The iron road','Molten crossroads','The living furnace'],['Pearl promenade','The turning deep','Court of the tides'],['Cloudbreak docks','Eye of the storm','Crown of thunder'],
];
export const STAGES=stageNames.flatMap((names,world)=>names.map((name,local)=>({id:world*3+local,name,world,local,boss:local===2,enemies:local===2?3:3+Math.min(2,Math.floor(world/2))+local,time:local===2?300:200+world*10,density:local===2?.19:.36+local*.06,seed:741+(world*3+local)*911,description:local===2?`${WORLDS[world].boss} awaits. ${WORLDS[world].bossHint}`:`${WORLDS[world].weatherHint} Clear the creatures and find the flower gate.`})));
export const STAGE_COUNT=STAGES.length;
export const worldUnlocked=(profile,world)=>world===0||Math.max(profile.stars.solo[world*3-1]||0,profile.stars.coop[world*3-1]||0)>0;
export const stageUnlocked=(profile,stage)=>Number.isInteger(stage)&&stage>=0&&stage<STAGE_COUNT&&worldUnlocked(profile,STAGES[stage].world)&&(stage%3===0||Math.max(profile.stars.solo[stage-1]||0,profile.stars.coop[stage-1]||0)>0);
export const POWERUPS={
  bomb:{name:'Bomb pocket',icon:'●',color:'#94e6bf',text:'Place one extra bomb. Up to five.'},
  flame:{name:'Long blast',icon:'✦',color:'#ffc779',text:'Blasts reach one tile farther. Up to six.'},
  speed:{name:'Quick boots',icon:'»',color:'#87d9f0',text:'Move faster. Stacks three times.'},
  shield:{name:'Bubble shield',icon:'◈',color:'#a9bfff',text:'Absorbs one hit. Look for the blue bubble.'},
  kick:{name:'Kick boots',icon:'➜',color:'#e8ef9c',text:'Walk into a bomb to send it sliding.'},
  remote:{name:'Remote spark',icon:'⌁',color:'#ddb1ff',text:'Q / Enter detonates your bombs early. Safety fuse: 7 seconds.'},
  pierce:{name:'Wild fire',icon:'✳',color:'#ff9ba9',text:'Your flames burn through soft blocks.'},
  heart:{name:'Garden heart',icon:'♥',color:'#fa9db5',text:'Restore one heart. Up to three.'},
};
export const DIRECTIONS=[[0,-1],[1,0],[0,1],[-1,0]];
export const MODES={solo:'Solo adventure',coop:'Together',versus:'Friendly rivalry'};
