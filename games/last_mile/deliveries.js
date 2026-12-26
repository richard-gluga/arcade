// Delivery character and rewards derive from the existing saved route/clock.
// No extra progress fields, random rerolls or wall-clock deadlines.
export const DELIVERY_TYPES={
 newspaper:{accent:'#ad613e',tint:'#f7dfb0',icon:'paper',label:'THE MORNING EDITION',cargo:[['The Morrow Bay Post','paper'],['Weekend crossword special','paper'],['Neighbourhood good news','paper']]},
 food:{accent:'#ae563b',tint:'#ffe1bc',icon:'food',label:'FRESH FROM THE KITCHEN',cargo:[['Wood-fired margherita','pizza'],['A very good noodle lunch','noodles'],['Warm cinnamon buns','bread'],['A birthday treat','cake']]},
 parcel:{accent:'#387d72',tint:'#d9edcd',icon:'box',label:'A LITTLE SOMETHING GOOD',cargo:[['A carefully wrapped surprise','gift'],['Someone’s next favourite book','book'],['New headphones, big plans','headphones'],['A little green housemate','flower']]},
 fragile:{accent:'#86608e',tint:'#efdded',icon:'fragile',label:'HANDLE WITH A LITTLE LOVE',cargo:[['Hand-thrown seaside pottery','vase'],['Fresh flowers for a friend','flower'],['The celebration cake','cake'],['A gallery’s newest treasure','palette']]},
 freight:{accent:'#4f7389',tint:'#dce8e8',icon:'crate',label:'KEEP THE CITY MOVING',cargo:[['The market’s morning stock','crate'],['Cold-store essentials','snowflake'],['Harbour supply crates','anchor']]},
 air:{accent:'#3f8291',tint:'#d9eff0',icon:'plane',label:'A LITTLE CLOSER, BY AIR',cargo:[['Island medical supplies','medical'],['Letters from the mainland','paper'],['Fresh island provisions','crate']]},
};
export const DESTINATIONS=[
 ['company','THE DISPATCH HOUSE','#866947','#f2dfb7','Mara has your next little adventure ready.'],
 ['home','ROSEWOOD · No. 8','#aa674a','#f4dfbc','The blue mailbox by the roses.'],
 ['book','THE CORNER BOOKSHOP','#5d8162','#e3e9c7','A new chapter, just around the corner.'],
 ['home','JUNIPER APARTMENTS','#8b7293','#e9dced','Leave a little happiness at the front steps.'],
 ['flower','ASTER ROW','#a66f82','#f1dce2','Follow the flowers to the garden gate.'],
 ['bread','HONEY & OAT','#a97935','#f5e2aa','Warm windows. Fresh bread. Happy neighbours.'],
 ['coffee','JUNIPER COFFEE','#8f6047','#edd7bd','The kettle’s on and the city’s waking up.'],
 ['market','MARKET SQUARE','#8f7850','#eee4bb','A busy little corner of everyone’s day.'],
 ['company','HARBOUR OFFICES','#547d88','#dcebee','Another parcel for the people behind the desks.'],
 ['lighthouse','THE LIGHTHOUSE INN','#b26f44','#f6e2b8','A warm welcome at the edge of the bay.'],
 ['palette','FERNHILL STUDIO','#8d6588','#efdeeb','Something colourful is always happening here.'],
 ['medical','HILLCREST HOSPITAL','#477f77','#dceee3','A small delivery that makes a big difference.'],
 ['home','SEABREEZE APARTMENTS','#668b99','#e1eced','Sea air, open windows and a familiar face.'],
 ['flower','WESTSIDE FLORIST','#9a6679','#f2dfe5','A whole shop full of reasons to smile.'],
 ['book','COMMUNITY LIBRARY','#668563','#e6ebce','Good things come to those who read.'],
 ['crate','FREIGHT EXCHANGE','#647f8b','#e1e8e8','Big loads. Bigger possibilities.'],
 ['snowflake','COLD STORAGE','#538d9d','#dfedf1','Keep the cool stuff coming.'],
 ['anchor','DOCK 04','#547f87','#dbe9e7','A fresh arrival for the waterfront crew.'],
 ['box','THE SORTING YARD','#a47d43','#f0e2bd','Every box is going somewhere.'],
 ['plane','SALTWIND AIRFIELD','#5d8590','#deebea','Your next stop is beyond the shoreline.'],
 ['sun','GULL ISLAND','#9b7c3d','#f7e8b6','Mainland kindness, delivered over the sea.'],
 ['flower','CORAL KEY','#a47583','#f3dfe5','A little paradise with a parcel on the way.'],
 ['hotel','SUNSET HOTEL','#ab7654','#f4dfc5','Somebody’s holiday just got a little better.'],
 ['bread','RIVERSIDE BAKERY','#a47c3c','#f4e4bb','Follow the smell of something wonderful.'],
 ['headphones','THE LANTERN CINEMA','#936d91','#f0deec','Tonight’s premiere starts with your delivery.'],
 ['market','CANAL NIGHT MARKET','#b47745','#f5e3be','Lanterns, little stalls and a whole lot of life.'],
 ['headphones','SEABREEZE MUSIC PIER','#9e6783','#f4dce9','Sound check. Sea breeze. One very happy crew.'],
 ['snowflake','BAY AQUARIUM','#428f99','#d8eff0','Something good for the neighbours with fins.'],
 ['flower','BOTANICAL GARDENS','#60865c','#e4edcc','Take a breath. The gardens are blooming.'],
 ['home','WILLOW CRESCENT','#a87756','#f3e2c8','New neighbours on a leafy little street.'],
 ['sun','MORROW BAY STADIUM','#6b8a4c','#e5edc8','The whole town is cheering you on.'],
 ['box','DAYBREAK TECH CAMPUS','#567f9b','#deebf3','Big ideas start with a small delivery.'],
 ['sun','SUNFARM CO-OPERATIVE','#a1823c','#f6e8ba','Fresh supplies for a brighter tomorrow.'],
 ['crate','SOUTHSIDE LOGISTICS','#527d89','#dfedef','A new district. A bigger kind of business.'],
 ['coffee','BOARDWALK COFFEE','#b0734b','#f7e1c1','A flat white with a sea view.'],
 ['flower','CANAL FLOWER MARKET','#a1687d','#f2dfe7','The prettiest cargo in the quarter.'],
 ['company','SOUTHSIDE DISPATCH','#547e69','#dfebce','Your southern neighbours have places to be.'],
 ['anchor','PELICAN CAY','#538f95','#dceff0','A new horizon and a friendly island welcome.'],
].map(([icon,sign,accent,tint,copy],id)=>({id,icon,sign,accent,tint,copy}));
export function deliveryDetails(s,j=s.job){if(!j)return null;const type=DELIVERY_TYPES[j.type],id=j.loaded?j.stops[j.index]:j.pickup,destination=DESTINATIONS[id];
 const seed=Math.max(0,s.delivered-j.index)+j.pickup+j.stops.reduce((a,b)=>a+b,0)+j.index*7;
 const [cargo,icon]=s.extras?.cargo.kind==='medicine'?['Urgent clinic supplies','medical']:type.cargo[seed%type.cargo.length];return {...type,icon,cargo,destination};}
export function deliveryReward(j,combo=0,rivalBonus=0,extras=null){
 const base=j.pay,quality=Math.max(0,Math.min(1,j.quality/100)),lateSeconds=Math.max(0,j.elapsed-j.limit),onTime=lateSeconds===0;
 const tip=onTime?Math.round(base*.3*quality):0;
 const streak=onTime?Math.round(base*.3*quality*Math.min(10,combo)*.05):0;
 const early=onTime?Math.round(base*.2*quality*Math.max(0,Math.min(1,(j.limit-j.elapsed)/(j.limit*.4)))):0;
 const penalty=Math.min(Math.floor(base*.3),Math.ceil(base*.02*Math.ceil(lateSeconds/10)));
 const bonus=Math.max(0,Math.round(rivalBonus)),style=extras?.skill.bank||0,cargoBonus=extras?.cargo.kind==='medicine'&&onTime&&quality>=.8?Math.round(base*.75):0,gross=base+tip+streak+early+bonus-penalty+style+cargoBonus;
 return {...(extras?{style,cargoBonus}:{}),base,tip,streak,early,bonus,penalty,gross,onTime,lateSeconds,quality:Math.round(j.quality),grade:!onTime?'late':quality<.7?'handled':early>0?'express':'on-time'};
}
