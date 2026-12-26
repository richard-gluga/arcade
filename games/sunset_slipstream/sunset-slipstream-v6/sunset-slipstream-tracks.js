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
]);
export const CUPS = Object.freeze([
  {id:0,name:'Coastal Club',subtitle:'Your first place on the grid',tracks:[0,1,2],multiplier:1,color:'#f4c082'},
  {id:1,name:'Highland Tour',subtitle:'Bigger hills. Faster rivals.',tracks:[3,4,5],multiplier:2,color:'#b9d9b0'},
  {id:2,name:'Sunset Masters',subtitle:'The coast belongs to the champion',tracks:[6,7,8],multiplier:3,color:'#cbb6f1'},
]);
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
export const emptyCareer=()=>({wallet:0,earnings:0,titles:0,unlocked:0,medals:[0,0,0],upgrades:{engine:0,gearbox:0,nitro:0},cup:null});
