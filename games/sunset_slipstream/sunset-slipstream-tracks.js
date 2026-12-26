// Versioned career rules. Mirrored byte-for-byte into the server save contract.
export const TRACKS = Object.freeze([
  {id:0,name:'Palm Coast Circuit',subtitle:'Fast sweepers by the sea',length:180000,zone:0,curves:[3,5,.62,.25],hills:[2,1,650,220],accent:'#f2c882'},
  {id:1,name:'Copper Canyon',subtitle:'Red rock and tightening bends',length:200000,zone:1,curves:[4,7,.85,.32],hills:[3,2,900,300],accent:'#e69b78'},
  {id:2,name:'Harbor Lights',subtitle:'A waterfront night race',length:190000,zone:5,curves:[3,8,.72,.38],hills:[1,3,450,160],accent:'#bbaceb'},
  {id:3,name:'Pinecrest Rally',subtitle:'Forest curves and rolling crests',length:210000,zone:3,curves:[5,3,.86,.46],hills:[3,2,1000,380],accent:'#b8d69f'},
  {id:4,name:'Alpine Skyline',subtitle:'Climb high above the clouds',length:230000,zone:4,curves:[4,9,1.02,.32],hills:[4,1,1300,450],accent:'#bcddf1'},
  {id:5,name:'Golden Bay',subtitle:'Long curves in the evening sun',length:220000,zone:2,curves:[3,7,.98,.48],hills:[2,3,950,300],accent:'#f8b78a'},
  {id:6,name:'Mirage Speedway',subtitle:'Desert straights and quick chicanes',length:240000,zone:1,curves:[2,11,.62,.7],hills:[2,5,550,200],accent:'#e8b282'},
  {id:7,name:'Midnight Express',subtitle:'Neon streets at full throttle',length:230000,zone:5,curves:[5,8,1.08,.44],hills:[2,4,600,220],accent:'#bfa4f3'},
  {id:8,name:'Sunset Crown',subtitle:'One final coastal mountain run',length:260000,zone:2,curves:[6,3,1.12,.52],hills:[4,3,1300,420],accent:'#ffc987'},
  {"id":9,"name":"Verdant Valley","subtitle":"Flowing lanes through harvest fields","length":210000,"zone":6,"curves":[3,7,0.52,0.24],"hills":[2,3,500,180],"accent":"#ddd684","rough":0.18,"wet":false},
  {"id":10,"name":"Stormbreak Docks","subtitle":"Rain-slick docks and industrial chicanes","length":220000,"zone":7,"curves":[4,9,0.76,0.34],"hills":[1,3,300,170],"accent":"#83c4d3","rough":0.38,"wet":true},
  {"id":11,"name":"Cedar Switchbacks","subtitle":"A technical climb beneath the cedars","length":245000,"zone":3,"curves":[7,4,1.1,0.48],"hills":[4,3,1100,310],"accent":"#aad29a","rough":0.82,"wet":false},
  {"id":12,"name":"Glacier Run","subtitle":"Glacial lakes and sweeping mountain passes","length":260000,"zone":4,"curves":[3,8,0.86,0.42],"hills":[3,5,1200,240],"accent":"#c4edff","rough":0.42,"wet":false},
  {"id":13,"name":"Cinder Peak","subtitle":"Volcanic ridges and sweeping lava fields","length":280000,"zone":8,"curves":[5,9,1.08,0.5],"hills":[4,2,1400,400],"accent":"#fa9c69","rough":0.7,"wet":false},
  {"id":14,"name":"Starlight Ring","subtitle":"Long banked sweepers under stadium lights","length":340000,"zone":5,"curves":[2,6,0.42,0.18],"hills":[1,2,140,80],"accent":"#d5b4ff","rough":0.05,"wet":false},
  {"id":15,"name":"Windmill Plains","subtitle":"Open skies, fast straights and cross-country bends","length":260000,"zone":6,"curves":[2,9,0.58,0.36],"hills":[2,4,500,160],"accent":"#e6dda0","rough":0.24,"wet":false},
  {"id":16,"name":"Tempest Coast","subtitle":"Wet coastal bends beneath a stormy sky","length":310000,"zone":7,"curves":[5,7,1,0.5],"hills":[3,2,900,360],"accent":"#9bcbd2","rough":0.54,"wet":true},
  {"id":17,"name":"Aurora Summit","subtitle":"The final climb beneath the northern lights","length":330000,"zone":9,"curves":[6,11,1.1,0.46],"hills":[5,2,1400,420],"accent":"#96e4cd","rough":0.58,"wet":false},
]);
export const CUPS = Object.freeze([
  {id:0,name:'Coastal Club',subtitle:'Your first place on the grid',tracks:[0,1,2],multiplier:1,laps:2,pace:7600,recommended:330,color:'#f4c082'},
  {id:1,name:'Highland Tour',subtitle:'Bigger hills. Faster rivals.',tracks:[3,4,5],multiplier:2,laps:2,pace:8900,recommended:370,color:'#b9d9b0'},
  {id:2,name:'Sunset Masters',subtitle:'The coast belongs to the champion',tracks:[6,7,8],multiplier:3,laps:2,pace:10300,recommended:410,color:'#cbb6f1'},
  {"id":3,"name":"Valley Invitational","subtitle":"Four circuits. Build your all-rounder.","tracks":[9,15,0,11],"multiplier":4,"laps":2,"pace":11900,"recommended":450,"color":"#d8d58e"},
  {"id":4,"name":"All Weather Cup","subtitle":"Find grip when the skies turn.","tracks":[10,4,16,12],"multiplier":5,"laps":2,"pace":13800,"recommended":500,"color":"#98cad8"},
  {"id":5,"name":"International GT","subtitle":"Three-lap battles on the world stage.","tracks":[2,14,9,7,13],"multiplier":7,"laps":3,"pace":15000,"recommended":570,"color":"#deb4da"},
  {"id":6,"name":"Peak Endurance","subtitle":"Long climbs reward a complete build.","tracks":[11,12,13,17,8],"multiplier":9,"laps":3,"pace":17300,"recommended":670,"color":"#b3dcce"},
  {"id":7,"name":"World Tour Finals","subtitle":"Six races. Four laps. One champion.","tracks":[15,10,14,13,16,17],"multiplier":12,"laps":4,"pace":19000,"recommended":760,"color":"#f3cf80"},
]);
export const DIFFICULTIES=Object.freeze({rookie:{name:'Rookie',pace:.88,description:'More time to learn lines and catch the pack.'},sport:{name:'Sport',pace:1,description:'A steady climb from club racing to the world title.'},pro:{name:'Pro',pace:1.1,description:'Faster rivals demand a tuned car and clean laps.'}});
export const raceLaps=r=>r.season===2?CUPS[r.cup].laps:2;
export const careerPrize=(r,place)=>r.season===2&&place>3?([0,0,0,180,120,80][place-1]||0)*CUPS[r.cup].multiplier:racePrize(r.cup,place);
export const DRIVERS = ['YOU','JUNO','REX','NOVA','ASH','KAI'];
export const DRIVER_COLORS = ['#f57878','#f6d08a','#8bcbd2','#b0b0da','#ef8265','#a8c4a6'];
export const POINTS = [10,7,5,3,2,1];
export const MONEY_LIMIT = 100000000;
export const UPGRADES = Object.freeze({
  engine:{name:'Engine tune',description:'+10% acceleration per level',prices:[900,1800,3600],icon:'↗'},
  gearbox:{name:'Race gearbox',description:'+3% top speed per level',prices:[1100,2200,4400],icon:'⚙'},
  nitro:{name:'Nitro recovery',description:'+20% nitro recharge per level',prices:[700,1400,2800],icon:'N₂O'},
});
export const racePrize = (cup,place) => ([1200,700,350][place-1]||0)*CUPS[cup].multiplier;
export const cupPrize = (cup,place) => ([3000,1800,900][place-1]||0)*CUPS[cup].multiplier;
export function standings(results){
  const rows=DRIVERS.map((name,id)=>({id,name,points:0,wins:0,places:0}));
  for(const result of results)result.order.forEach((id,index)=>{rows[id].points+=POINTS[index];rows[id].places+=index+1;if(index===0)rows[id].wins++;});
  // Ties: wins, lower summed finishing positions, latest round, then grid number.
  const latest=results.at(-1)?.order||[0,1,2,3,4,5];
  return rows.sort((a,b)=>b.points-a.points||b.wins-a.wins||a.places-b.places||latest.indexOf(a.id)-latest.indexOf(b.id)||a.id-b.id);
}
export const emptyCareer=()=>({wallet:0,earnings:0,titles:0,unlocked:0,medals:CUPS.map(()=>0),upgrades:{engine:0,gearbox:0,nitro:0},cup:null});
