// Town rhythms use active, saved play time: menus and time away never advance them.
export const HAPPENINGS=[
 {title:'The market is waking up',short:'Market morning',copy:'Flower stalls, fresh bread and neighbours out for a stroll.',icon:'flower',x:360,y:2440,color:'#b87772'},
 {title:'Lunch on the boardwalk',short:'Boardwalk lunch rush',copy:'Coffee on the waterfront. Music from the pier. A town on the move.',icon:'coffee',x:2000,y:2160,color:'#b47c44'},
 {title:'Live at Seabreeze Pier',short:'Music by the water',copy:'The stage is lit and the crowd is gathering for the evening set.',icon:'headphones',x:2000,y:2440,color:'#97698f'},
 {title:'Lanterns after the rain',short:'A passing coastal shower',copy:'Warm windows and lantern stalls brighten a little coastal drizzle.',icon:'market',x:1280,y:2280,color:'#4e8592'},
];
export function townPulse(s){const index=Math.floor(s.trafficClock/90)%HAPPENINGS.length;return {...HAPPENINGS[index],index,rain:index===3,night:Math.max(0,Math.sin((s.clock-190)/170*Math.PI))};}
export function boatsAt(t){return Array.from({length:5},(_,i)=>{const phase=(t*(12+i*2)+i*531)%5400,forward=phase<2700;return {id:i,x:2225+i*23,y:240+(forward?phase:5400-phase),angle:forward?Math.PI/2:-Math.PI/2,ferry:i===0};});}
export function gullsAt(t){return Array.from({length:12},(_,i)=>({id:i,x:2115+Math.sin(t*.035+i*2)*170+i%3*130,y:240+(i*271+t*9)%2880,wing:Math.sin(t*5+i)}));}
