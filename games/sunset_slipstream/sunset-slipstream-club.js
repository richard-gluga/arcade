import {TRACKS} from './sunset-slipstream-tracks.js';
// Bounded Motorsport Club rules shared with the cloud-save contract.
import {CARS,PARTS,newBuild,vehicleSpec,presetTune} from './sunset-slipstream-garage.js';
export const GHOST_STEPS=128;
export const MEDALS=['No medal','Bronze','Silver','Gold'];
export const LICENSES=Object.freeze([
 {id:0,name:'Launch & brake',track:0,kind:'brake',length:65000,limit:30,targets:[20,13,10],car:0,tip:'Accelerate down the straight, then stop inside the blue box. Release GAS and hold BRAKE.',goal:'Come to a complete stop inside the blue braking box',unit:'seconds'},
 {id:1,name:'Canyon lines',track:1,kind:'corner',length:110000,limit:40,targets:[29,23,18],car:0,tip:'Brake before the canyon bends and keep all four wheels on the road. Off-road time adds a 5× time penalty.',goal:'Finish quickly and cleanly',unit:'seconds'},
 {id:2,name:'Slalom rhythm',track:0,kind:'slalom',length:100000,limit:40,targets:[29,23,18],car:1,tip:'Drive through all five cyan gates. Look ahead and begin changing lanes early.',goal:'Pass all 5 gates',unit:'seconds'},
 {id:3,name:'Clean overtake',track:5,kind:'overtake',length:165000,limit:45,targets:[34,28,23],car:2,tip:'Pass at least three training cars without contact. Drafting and a well-timed nitro burst help.',goal:'3 clean passes, zero contacts',unit:'seconds'},
 {id:4,name:'Catch the slide',track:3,kind:'drift',length:240000,limit:40,targets:[2,4,6],car:7,tip:'This loaner has a playful rear setup. Carry speed into a bend, rotate with steering/brakes, and keep the slide on the asphalt.',goal:'Bank controlled slide time above 105 km/h',unit:'slide seconds'},
 {id:5,name:'Slingshot academy',track:0,kind:'draft',length:190000,limit:45,targets:[1,2,3],car:0,tip:'Stay close behind a car until DRAFT reaches 100%, then pull into the next lane for a free slingshot boost.',goal:'Earn slingshot boosts',unit:'slingshots'},
]);
export const GATES=Object.freeze([15000,32000,49000,66000,83000].map((distance,i)=>({distance,x:i%2?.6:-.6})));
export const EVENTS=Object.freeze([
 {id:0,name:'Featherweight Trophy',subtitle:'Agility beats horsepower',rule:'1150 kg maximum',tracks:[0,3,5],laps:2,prize:1000,bonus:2500},
 {id:1,name:'Rear-Drive Revival',subtitle:'Balance it on the throttle',rule:'FR, MR or RR drivetrain',tracks:[1,2,7],laps:2,prize:1400,bonus:3500},
 {id:2,name:'Six-Grand Showdown',subtitle:'Spend smart, drive smarter',rule:'Fitted build costs $6,000 or less',tracks:[0,6,3],laps:2,prize:1100,bonus:2800},
 {id:3,name:'Long Run Championship',subtitle:'Four laps. Keep your rhythm.',rule:'Any owned car · four-lap races',tracks:[4,8,5],laps:4,prize:2500,bonus:6000},
]);
export const RIVALS=Object.freeze([
 {id:1,name:'Juno',style:'Late braker',track:1,challenge:'Beat Juno with no contact',quote:'The braking zone is where I make my move.',win:'Clean work. Next time I brake even later.',lose:'You left the door open at the apex.',prize:550,pace:80,bend:.15,look:250,accel:4100},
 {id:2,name:'Rex',style:'Defensive racer',track:2,challenge:'Beat Rex after a clean overtake',quote:'You will have to earn a way past me.',win:'Found the gap, did you? Let’s go again.',lose:'A fast car still needs an open road.',prize:650,pace:-70,bend:.17,look:1000,accel:4400},
 {id:3,name:'Nova',style:'Corner specialist',track:4,challenge:'Beat Nova with under 1 second off road',quote:'Keep it smooth. Every corner connects to the next.',win:'That was a beautiful line through the last bend.',lose:'Straight-line speed only gets you so far.',prize:800,pace:-180,bend:.07,look:1600,accel:4200},
 {id:4,name:'Ash',style:'Straight-line sprinter',track:6,challenge:'Beat Ash using a slingshot boost',quote:'Catch my wake if you can.',win:'You used my own speed against me. Nice.',lose:'See those tail lights? Remember them.',prize:900,pace:650,bend:.24,look:1800,accel:4600},
 {id:5,name:'Kai',style:'Opportunist',track:8,challenge:'Beat Kai with no contact',quote:'One mistake. That is all I need.',win:'No opening this time. I’ll find one in the rematch.',lose:'Patience wins races.',prize:1100,pace:0,bend:.12,look:1200,accel:4300},
]);
export const newClub=()=>({licenses:LICENSES.map(()=>({medal:0,best:null})),ghosts:Array(TRACKS.length).fill(null),rivals:RIVALS.map(()=>({wins:0,losses:0,streak:0,best:0})),eventBests:[0,0,0,0],eventTitles:0,event:null,run:null,prizeCars:[]});
export const freshSkill=()=>({charge:0,burst:0,target:-1,chain:0,chainTime:0,bestChain:0,cleanPasses:0,slings:0,hits:0,offroad:0,drift:0,gates:0,gatesHit:0});
export function loanerBuild(id){
 const b=newBuild(LICENSES[id].car);
 if(id===4){for(const [k,level]of Object.entries({engine:3,turbo:2,brakes:1,suspension:1,gearbox:1,weight:3}))b.parts[k]=b.fitted[k]=level;b.tune=presetTune(b,'drift');b.tune.abs=1;}
 return b;
}
export const fittedCost=b=>CARS[b.car].price+Object.entries(b.fitted).reduce((n,[key,level])=>n+PARTS[key].prices.slice(0,level).reduce((a,v)=>a+v,0),0);
export function entryReason(event,build){const s=vehicleSpec(build);return event===0&&s.mass>1150?`${s.mass} kg · reduce weight to 1150 kg`:event===1&&CARS[build.car].drive==='FF'||event===1&&CARS[build.car].drive==='AWD'?'Choose a rear-wheel-drive car':event===2&&fittedCost(build)>6000?`$${Math.round(fittedCost(build)).toLocaleString('en')} fitted · limit $6,000`:'';}
export function licenseMedal(id,r){
 const l=LICENSES[id],s=r.skill;
 if(r.status!=='won'||id===0&&(r.distance<56000||r.distance>65000||r.speed>200)||id===2&&s.gatesHit!==5||id===3&&(s.cleanPasses<3||s.hits>0))return 0;
 const value=licenseValue(id,r),higher=id>=4;
 return l.targets.reduce((medal,target,i)=>(higher?value>=target:value<=target)?i+1:medal,0);
}
export const licenseValue=(id,r)=>id===4?r.skill.drift:id===5?r.skill.slings:r.elapsed+(id===1?r.skill.offroad*5+r.skill.hits*5:0);
export const licenseReward=medal=>[0,300,850,1800][medal];
export const trialTargets=track=>[track.length/7000+7,track.length/9000+5,track.length/11000+4];
export const trialMedal=(track,time)=>trialTargets(track).reduce((medal,seconds,i)=>time<=Math.round(seconds*1000)?i+1:medal,0);
export function duelPassed(r){const s=r.skill,goal=[s.hits===0,s.cleanPasses>0,s.offroad<1,s.slings>0,s.hits===0][r.activity.id];return r.status==='won'&&r.order[0]===0&&goal;}
