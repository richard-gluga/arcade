import {PLACES,route,dist,clamp} from './world.js';

const paths=new Map();
function course(from,to,air){
 const key=`${from}:${to}:${air}`;
 if(!paths.has(key)){
  const points=route(PLACES[from],PLACES[to],air),lengths=points.slice(1).map((p,i)=>dist(points[i],p));
  paths.set(key,{points,lengths,length:lengths.reduce((a,b)=>a+b,0)});
 }
 return paths.get(key);
}
export function pointOnCourse(course,distance){
 let left=clamp(distance,0,course.length);
 for(let i=0;i<course.lengths.length;i++){
  const length=course.lengths[i],a=course.points[i],b=course.points[i+1];
  if(left<=length||i===course.lengths.length-1){const t=length?clamp(left/length,0,1):1;return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,angle:Math.atan2(b.y-a.y,b.x-a.x)};}
  left-=length;
 }
 return {...course.points[0],angle:0};
}
// The saved delivery clock is the race clock. Restoring, pausing or opening a
// menu cannot give either courier a new start or create another reward.
export function challengeFor(s,baseSpeed){
 const j=s.job;
 if(!j?.loaded||s.delivered<1)return null;
 const air=j.type==='air',from=j.index?j.stops[j.index-1]:j.pickup,to=j.stops[j.index],track=course(from,to,air);
 const beginner=s.delivered<3,headStart=beginner?6:air?8:3;
 const pace=baseSpeed*(s.extras?.activity?.id==='championship'?1+s.extras.activity.tier*.12:1)*(beginner?.61:s.delivered<12?.73:.86);
 const elapsed=j.elapsed,duration=headStart+track.length/pace,progress=clamp((elapsed-headStart)*pace/Math.max(1,track.length),0,1);
 const rival=air?{name:'Skye',vehicle:'plane',color:'#7568ab',tag:'THE ISLAND EXPRESS'}:s.delivered<12?{name:'Juno',vehicle:'roadbike',color:'#a46cab',tag:'ZIPDASH COURIER'}:{name:'Rafi',vehicle:s.vehicle,color:'#a46cab',tag:'ZIPDASH EXPRESS'};
 return {...rival,track,progress,position:pointOnCourse(track,track.length*progress),duration,remaining:Math.max(0,duration-elapsed),headStart:Math.max(0,headStart-elapsed),finished:elapsed>=duration,bonus:Math.min(600,Math.max(18,Math.round(j.pay*.35))),clean:j.quality>=70};
}
