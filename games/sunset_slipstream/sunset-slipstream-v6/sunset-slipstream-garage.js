// Pure vehicle catalogue and build rules, mirrored into the server save contract.
export const CARS = Object.freeze([
 {id:0,name:'Kestrel S1',maker:'Kestrel',class:'SPORT COUPE',drive:'FR',body:'coupe',price:0,power:215,mass:1220,top:9800,accel:4400,grip:1,response:6,rear:.18,traction:6000,offroad:1,paint:0,voice:1,description:'Your original rear-drive coupe. Predictable, balanced and a good foundation for a custom build.'},
 {id:1,name:'Mica GTi',maker:'Mica',class:'HOT HATCH',drive:'FF',body:'hatch',price:2800,power:190,mass:1020,top:9200,accel:4550,grip:1.08,response:7.3,rear:.05,traction:5500,offroad:1,paint:3,voice:1.18,description:'Light and eager to change direction. Front-wheel drive pushes wide if you apply too much power in a bend.'},
 {id:2,name:'Zephyr R',maker:'Zephyr',class:'ROADSTER',drive:'FR',body:'roadster',price:4800,power:205,mass:940,top:9500,accel:4900,grip:1.16,response:8.2,rear:.29,traction:5900,offroad:1.08,paint:5,voice:1.22,description:'Low weight and quick steering reward a flowing line. A lively rear axle needs care under boost.'},
 {id:3,name:'Boreal RS',maker:'Boreal',class:'RALLY SEDAN',drive:'AWD',body:'rally',price:7600,power:285,mass:1390,top:10300,accel:4950,grip:1.12,response:6.6,rear:.06,traction:8300,offroad:.64,paint:2,voice:.86,description:'Four driven wheels put power down early. Forgiving over rough roads and grass, with a little extra weight.'},
 {id:4,name:'Vandal V8',maker:'Vandal',class:'MUSCLE GT',drive:'FR',body:'muscle',price:10500,power:390,mass:1540,top:11600,accel:5500,grip:.88,response:4.8,rear:.52,traction:5200,offroad:1.12,paint:4,voice:.65,description:'Big power, long gears and a heavy nose. Tire and brake upgrades tame its power oversteer and stopping distance.'},
 {id:5,name:'Vesper MR',maker:'Vesper',class:'MID-ENGINE SPORT',drive:'MR',body:'wedge',price:14000,power:330,mass:1120,top:11400,accel:5450,grip:1.25,response:8.7,rear:.36,traction:6600,offroad:1.16,paint:6,voice:1.1,description:'Mid-engine balance, fast rotation and high corner grip. Sudden lift-off can move the rear at speed.'},
 {id:6,name:'Aurora GT',maker:'Aurora',class:'GRAND TOURER',drive:'AWD',body:'gt',price:19500,power:430,mass:1540,top:12600,accel:5600,grip:1.17,response:6.2,rear:.09,traction:8700,offroad:.82,paint:7,voice:.8,description:'A planted all-wheel-drive grand tourer. Strong launches and high-speed stability, but weight slows its response.'},
 {id:7,name:'Solstice R',maker:'Solstice',class:'REAR-ENGINE SPECIAL',drive:'RR',body:'sport',price:26500,power:475,mass:1250,top:13200,accel:6000,grip:1.23,response:8,rear:.48,traction:7400,offroad:1.2,paint:1,voice:.93,description:'Rear-engine traction and serious straight-line pace. Smooth braking and throttle matter when the tail starts to rotate.'},
]);
export const PARTS = Object.freeze({
 engine:{name:'Engine internals',short:'Engine',icon:'↗',prices:[900,1800,3600],stages:['Stock','Fast road','Forged','Race'],description:'More power across the rev range. Stronger acceleration also asks more of the driven tires.'},
 turbo:{name:'Turbo system',short:'Turbo',icon:'◎',prices:[1400,2600,4800],stages:['Natural','Low boost','Sport turbo','Big turbo'],description:'A large power and speed gain, with boost lag and extra wheelspin as pressure builds.'},
 gearbox:{name:'Transmission',short:'Gearbox',icon:'⚙',prices:[1100,2200,4400],stages:['Stock','Close ratio','Sport box','Race box'],description:'Raises the speed ceiling and unlocks final-drive tuning. Short ratios pull harder; long ratios stretch top speed.'},
 tires:{name:'Tire compound',short:'Tires',icon:'◉',prices:[650,1300,2400],stages:['Road','Sport','Semi-slick','Slick'],description:'More cornering, launch and braking grip. Slicks lose more speed and traction if you leave the asphalt.'},
 brakes:{name:'Brake package',short:'Brakes',icon:'⊕',prices:[550,1050,2000],stages:['Stock','Sport pads','Big brake','Carbon race'],description:'Shorter stopping distances and adjustable brake bias. Rearward bias helps rotation but can unsettle the tail.'},
 suspension:{name:'Suspension',short:'Suspension',icon:'≋',prices:[700,1500,2800],stages:['Stock','Sport springs','Coilovers','Race dampers'],description:'Improves grip and steering response. Stiff settings excel on smooth roads; softer settings suit rough tracks.'},
 differential:{name:'Limited-slip diff',short:'Differential',icon:'⋈',prices:[600,1200,2300],stages:['Open','Road LSD','Sport LSD','Race LSD'],description:'Puts power down more effectively. More locking improves launch traction but resists turning under throttle.'},
 weight:{name:'Weight reduction',short:'Weight',icon:'◇',prices:[800,1600,3000],stages:['Standard','Light panels','Stripped','Carbon shell'],description:'Less mass improves acceleration, braking and response. The lighter car also reacts more quickly to a slide.'},
 aero:{name:'Aero package',short:'Aero',icon:'⌁',prices:[900,1800,3300],stages:['Stock','Lip kit','Sport wing','Race wing'],description:'Adds high-speed corner grip and stability. More wing angle adds drag and reduces maximum speed.'},
 nitro:{name:'Nitro recovery',short:'Nitro',icon:'N₂O',prices:[700,1400,2800],stages:['Stock','Road kit','Sport kit','Race kit'],description:'Recharges nitro faster between bursts. Boost still needs enough tire grip to reach the road.'},
});
export const PAINTS=[['Canyon red','#d84a56'],['Pearl white','#e5e9df'],['Pacific blue','#488dca'],['Sunburst yellow','#ecc262'],['Obsidian','#454a61'],['Lagoon teal','#5db9ac'],['Orchid purple','#a889d2'],['Ice silver','#a7bbc9']];
export const LIVERIES=['Clean paint','Twin stripes','Center stripe','Club racing','Academy chevrons','Gold license'];
export const RIMS=[['Alloy','#c7d1d7'],['Gold','#e3b860'],['Graphite','#414959'],['White','#f2eddf']];
export const NUMBERS=['01','07','13','27','48','77','88','99'];
export const TUNING=Object.freeze({
 gearing:{name:'Final drive',part:'gearbox',min:-2,max:2,labels:['Long','Tall','Balanced','Short','Sprint'],help:'Short gearing accelerates harder but lowers top speed. Long gearing does the reverse.'},
 brakeBias:{name:'Brake balance',part:'brakes',min:-2,max:2,labels:['Rearward','Slight rear','Balanced','Slight front','Frontward'],help:'Front bias is stable under braking. Rear bias helps turn-in, with more rotation and less stability.'},
 suspension:{name:'Spring stiffness',part:'suspension',min:-2,max:2,labels:['Soft','Compliant','Balanced','Firm','Stiff'],help:'Stiff springs sharpen smooth-road response. Soft springs keep more grip over canyon and forest bumps.'},
 differential:{name:'Differential lock',part:'differential',min:-2,max:2,labels:['Open','Loose','Balanced','Firm','Locked'],help:'More lock improves power delivery but makes the car push wide when accelerating through a corner.'},
 downforce:{name:'Wing angle',part:'aero',min:-2,max:2,labels:['Low drag','Low','Balanced','High','Maximum'],help:'More wing angle increases high-speed grip and steadies the rear, at the cost of straight-line speed.'},
 steering:{name:'Steering ratio',min:-2,max:2,labels:['Relaxed','Gentle','Balanced','Quick','Direct'],help:'Quick ratios turn and countersteer faster. Relaxed steering makes small corrections easier.'},
 traction:{name:'Traction control',min:0,max:2,labels:['Off','Sport','Full'],help:'Cuts excess power when the driven tires spin. Full control is stable; off permits power oversteer.'},
 abs:{name:'Anti-lock brakes',min:0,max:1,labels:['Off','On'],help:'ABS preserves steering under hard braking. Without it, locked wheels slide and take longer to stop.'},
});
export const PRESETS=Object.freeze({
 balanced:{name:'Balanced',description:'An approachable starting point for any circuit.',tune:{gearing:0,brakeBias:0,suspension:0,differential:0,downforce:0,steering:0,traction:1,abs:1}},
 grip:{name:'Grip & control',description:'Stable braking and aero grip for winding or rough roads.',tune:{gearing:1,brakeBias:1,suspension:-1,differential:-1,downforce:2,steering:0,traction:2,abs:1}},
 speed:{name:'High speed',description:'Long gears and low drag for straights. Brake earlier for bends.',tune:{gearing:-2,brakeBias:1,suspension:1,differential:1,downforce:-2,steering:-1,traction:1,abs:1}},
 drift:{name:'Playful rear',description:'Quick steering, rearward brakes and no traction control. Countersteer and manage the throttle.',tune:{gearing:1,brakeBias:-1,suspension:2,differential:2,downforce:-1,steering:1,traction:0,abs:1}},
});
export const defaultTune=()=>({...PRESETS.balanced.tune});
export const emptyParts=()=>Object.fromEntries(Object.keys(PARTS).map(k=>[k,0]));
export const newBuild=(car=0)=>({car,parts:emptyParts(),fitted:emptyParts(),tune:defaultTune(),paint:CARS[car].paint,livery:0,rims:0,number:0});
export const newGarage=()=>({selected:0,cars:CARS.map(c=>c.id===0?newBuild(0):null)});
export const selectedBuild=career=>career.garage.cars[career.garage.selected];
export const buildCost=b=>CARS[b.car].price+Object.entries(b.parts).reduce((n,[key,level])=>n+PARTS[key].prices.slice(0,level).reduce((a,v)=>a+v,0),0);
export const garageCost=g=>g.cars.reduce((n,b)=>n+(b?buildCost(b):0),0);
export const buildLocked=c=>(!!c.cup?.run&&!c.cup.run.settled)||(!!c.club?.run&&!c.club.run.activity.settled);
export const liveryUnlocked=(c,id)=>id<4||!!c.club?.licenses.every(l=>l.medal>=(id===4?1:3));
export function presetTune(build,name){const tune={...PRESETS[name].tune};for(const[k,v]of Object.entries(TUNING))if(v.part&&!build.fitted[v.part])tune[k]=0;return tune;}
export function vehicleSpec(build){
 const c=CARS[build.car],p=build.fitted,t=build.tune,mass=c.mass*(1-p.weight*.06),power=c.power*(1+p.engine*.1+p.turbo*.14),wing=p.aero*(1+t.downforce*.22);
 return {power:Math.round(power),mass:Math.round(mass),top:c.top*(1+p.engine*.018+p.turbo*.045+p.gearbox*.03)*(1-t.gearing*.055)/(1+wing*.018),acceleration:c.accel*(power/c.power)*(c.mass/mass)*(1+t.gearing*.09),grip:c.grip*(1+p.tires*.1+p.suspension*.035),response:c.response*(1+p.suspension*.08+t.steering*.07+t.suspension*.025)*Math.sqrt(c.mass/mass),braking:13500*(1+p.brakes*.12)*(c.mass/mass),traction:c.traction*(1+p.tires*.1+p.differential*.055+t.differential*.025),wing,recharge:9*(1+p.nitro*.2),offroad:c.offroad*(1+p.tires*.13),rear:c.rear*(1+p.weight*.06),voice:c.voice};
}
export const sameBuild=(a,b)=>!!a&&!!b&&a.car===b.car&&['parts','fitted','tune'].every(group=>Object.keys(a[group]).every(k=>a[group][k]===b[group][k]))&&['paint','livery','rims','number'].every(k=>a[k]===b[k]);
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const integer=(n,lo,hi)=>Number.isSafeInteger(n)&&n>=lo&&n<=hi;
export function validBuild(b){
 if(!exact(b,['car','parts','fitted','tune','paint','livery','rims','number'])||!integer(b.car,0,CARS.length-1)||!exact(b.parts,Object.keys(PARTS))||!exact(b.fitted,Object.keys(PARTS))||!exact(b.tune,Object.keys(TUNING)))return false;
 return Object.keys(PARTS).every(k=>integer(b.parts[k],0,3)&&integer(b.fitted[k],0,b.parts[k]))&&Object.entries(TUNING).every(([k,v])=>integer(b.tune[k],v.min,v.max)&&(!v.part||b.fitted[v.part]>0||b.tune[k]===0))&&integer(b.paint,0,PAINTS.length-1)&&integer(b.livery,0,LIVERIES.length-1)&&integer(b.rims,0,RIMS.length-1)&&integer(b.number,0,NUMBERS.length-1);
}
export function validGarage(g){return exact(g,['selected','cars'])&&integer(g.selected,0,CARS.length-1)&&Array.isArray(g.cars)&&g.cars.length===CARS.length&&!!g.cars[0]&&!!g.cars[g.selected]&&CARS.every((car,id)=>g.cars[id]===null||validBuild(g.cars[id])&&g.cars[id].car===id);}
export function buyCar(c,id){if(buildLocked(c)||!integer(id,0,CARS.length-1)||c.garage.cars[id]||c.wallet<CARS[id].price)return false;c.wallet-=CARS[id].price;c.garage.cars[id]=newBuild(id);c.garage.selected=id;return true;}
export function selectCar(c,id){if(buildLocked(c)||!integer(id,0,CARS.length-1)||!c.garage.cars[id]||c.garage.selected===id)return false;c.garage.selected=id;return true;}
export function buyPart(c,key){if(buildLocked(c)||!Object.hasOwn(PARTS,key))return false;const b=selectedBuild(c),level=b.parts[key],price=PARTS[key].prices[level];if(price===undefined||c.wallet<price)return false;c.wallet-=price;b.parts[key]++;b.fitted[key]=b.parts[key];return true;}
export function fitPart(c,key,level){if(buildLocked(c)||!Object.hasOwn(PARTS,key))return false;const b=selectedBuild(c);if(!integer(level,0,b.parts[key])||level===b.fitted[key])return false;b.fitted[key]=level;for(const[k,t]of Object.entries(TUNING))if(t.part===key&&level===0)b.tune[k]=0;return true;}
export function applyTune(c,tune){if(buildLocked(c))return false;const b=selectedBuild(c),candidate={...b,tune};if(!validBuild(candidate)||Object.keys(tune).every(k=>tune[k]===b.tune[k]))return false;b.tune={...tune};return true;}
export function customize(c,key,value){if(buildLocked(c)||!['paint','livery','rims','number'].includes(key)||key==='livery'&&!liveryUnlocked(c,value))return false;const b=selectedBuild(c);if(b[key]===value||!validBuild({...b,[key]:value}))return false;b[key]=value;return true;}
