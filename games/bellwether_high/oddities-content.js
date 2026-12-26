// Three optional adventures. Everything needed to solve them is in the world.
export const EVIDENCE=[
 {id:'tracks',name:'Suspiciously webbed footprints',x:1136,y:520,text:'The parking-space footprints have three webbed toes. Your shoes have zero webbed toes. This seems relevant.'},
 {id:'receipt',name:'A bakery receipt with bite marks',x:960,y:792,text:'The receipt says “48 bread rolls. Paid by: THE GOOSE.” The alleged traffic obstruction was a bread delivery.'},
 {id:'sign',name:'A parking sign with small print',x:1072,y:856,text:'The small print says “Public footpath. No vehicle parking.” Somebody added “unless goose” in crayon. Crayon is not a bylaw.'}
];
export const HEARING=[
 {question:'“WHO occupied my future parking space?” demands Judge Honk.',options:['Blame a suspicious cloud','Present the webbed footprints','Apologise for having feet'],answer:1,reply:'The bailiff measures your shoes. The goose quietly puts its feet under the bench.'},
 {question:'The prosecution claims that you blocked traffic with an enormous lunch.',options:['Call the sandwich as a witness','Claim diplomatic sandwich immunity','Present the goose’s bakery receipt'],answer:2,reply:'Forty-eight bread rolls are wheeled into evidence. The jury immediately becomes less impartial.'},
 {question:'“A goose may park anywhere,” declares the goose. Is this actually a parking space?',options:['Read the public-footpath sign','Request a larger parking space','Cross-examine the bread'],answer:0,reply:'The clerk erases “unless goose”. Case dismissed. The court now has a much more useful problem: sharing the path.'}
];
export const RELAYS=[
 {id:'relay0',name:'Biscuit Bakery relay',x:240,y:344,mask:3,hint:'This lever flips lamps 1 and 2.',parcel:'a birthday crumb'},
 {id:'relay1',name:'Tea Museum relay',x:768,y:344,mask:6,hint:'This lever flips lamps 2 and 3.',parcel:'a teabag tapestry'},
 {id:'relay2',name:'Paperclip Works relay',x:768,y:620,mask:4,hint:'This lever flips lamp 3.',parcel:'a paperclip bicycle'}
];
export const CRUMBOROUGH={name:'Crumborough',subtitle:'Population: small · ambitions: unreasonable',icon:'tea',theme:'crumb',outdoor:false,spawn:{x:120,y:664},blocks:[{x:165,y:150,w:180,h:130},{x:678,y:150,w:180,h:130},{x:678,y:446,w:180,h:110},{x:190,y:445,w:160,h:110}],spots:[]};
const spot=(id,name,room,x,y)=>({id:'odd-'+id,odd:id,type:'oddity',icon:'map',name,room,x,y});
export const copyReady=s=>s.oddities.copy.phase===1&&s.oddities.copy.day===s.day&&s.minute>=s.oddities.copy.minute+30;
export const copyDestination=s=>s.oddities.copy.task===1?{x:456,y:440,name:'outside the library'}:{x:496,y:872,name:'outside the Arts & Clubhouse'};
export function oddSpots(s){const o=s.oddities;if(!o)return [];const all=[spot('court','A very small traffic court',null,1080,672),...EVIDENCE.map(p=>spot(p.id,p.name,null,p.x,p.y)),spot('copier','The copier’s forbidden button','lab',530,210),spot('hatch','A tiny service hatch',null,1528,856),spot('exit','Return to normal size','crumborough',120,664),spot('mayor','Mayor Bottlecap & the tram','crumborough',500,380),...RELAYS.map(p=>spot(p.id,p.name,'crumborough',p.x,p.y))];
 if(copyReady(s)){const p=copyDestination(s);all.push(spot('double','You, but slightly more papery',null,p.x,p.y));}
 if(o.copy.phase===3)all.push(spot('paperhome',o.copy.ending===1?'Your origami pen pal':'Your paper study buddy','home',410,350));
 return all.filter(p=>p.room===s.room);
}
export const errand=s=>((s.atmosphere.seed>>>0)+s.day)%3;
