import {survey} from './land.js';
// Weather has its own saved RNG. Forecasts, damage and crews advance only in simulation time.
const random=w=>{w.rng=(Math.imul(w.rng,1664525)+1013904223)>>>0;return w.rng/4294967296;};
export const closedTrack=(s,id)=>s.weather?.damage.some(d=>d.edge===id)??false;
export const trackCenter=e=>e.points[Math.floor(e.points.length/2)];
export const repairPrice=e=>Math.min(30,8+e.cost*3);
export function forgetTrack(s,id){if(!s.weather)return;s.weather.damage=s.weather.damage.filter(d=>d.edge!==id);if(s.weather.event)s.weather.event.targets=s.weather.event.targets.filter(e=>e!==id);}
export function repairTrack(s,id){
  const edge=s.tracks.find(e=>e.id===id);if(!edge||!closedTrack(s,id))return {ok:false,message:'Choose a damaged railway.'};
  if(s.phase!=='running')return {ok:false,message:'Resume your railway before repairing.'};const cashCost=repairPrice(edge);
  if(s.coins<cashCost)return {ok:false,message:`Repair costs ${cashCost} coins. Free crews will reopen this track automatically.`};
  s.coins-=cashCost;s.weather.damage=s.weather.damage.filter(d=>d.edge!==id);return {ok:true,cashCost,message:'Railway repaired and reopened. Your trains can use it again.'};
}
export function forecast(s,kind=null){
  const w=s.weather;if(!w||w.event||w.damage.length||s.tracks.length<2)return null;
  const crossings=s.tracks.filter(e=>!['overpass','tunnel'].includes(e.structure)&&(e.bridge||survey(e).marsh>.25));kind??=(w.serial%2===0&&crossings.length?'flood':'storm');
  let candidates=kind==='flood'?crossings:s.tracks.filter(e=>e.structure!=='tunnel'&&!e.bridge);if(!candidates.length){kind=kind==='flood'?'storm':'flood';candidates=kind==='flood'?crossings:s.tracks.filter(e=>e.structure!=='tunnel'&&!e.bridge);}if(!candidates.length)return null;
  const anchor=candidates[Math.floor(random(w)*candidates.length)],center=trackCenter(anchor);
  const nearby=candidates.filter(e=>Math.hypot(trackCenter(e).x-center.x,trackCenter(e).y-center.y)<600).sort((a,b)=>Math.hypot(trackCenter(a).x-center.x,trackCenter(a).y-center.y)-Math.hypot(trackCenter(b).x-center.x,trackCenter(b).y-center.y));
  w.serial++;w.event={kind,stage:'warning',remaining:15,targets:nearby.slice(0,s.towns.length<12?1:s.towns.length<32?2:3).map(e=>e.id),region:anchor.b};return w.event;
}
export function stepWeather(s,dt){
  const w=s.weather,events=[];if(!w)return events;
  for(const damage of w.damage)damage.remaining=Math.max(0,damage.remaining-dt);
  const repaired=w.damage.filter(d=>d.remaining===0);w.damage=w.damage.filter(d=>d.remaining>0);if(repaired.length)events.push({type:'weather_repaired',count:repaired.length});
  const event=w.event;
  if(event){event.remaining=Math.max(0,event.remaining-dt);if(event.remaining===0){
    if(event.stage==='warning'){
      event.stage='active';event.remaining=event.kind==='flood'?35:25;
      for(const id of event.targets){if(!s.tracks.some(e=>e.id===id))continue;w.damage.push({edge:id,kind:event.kind,remaining:s.mode==='calm'?35:event.kind==='flood'?65:75});
        // Rescue to the nearest station preserves every train and parcel, including mid-route saves.
        for(const train of s.trains.filter(t=>t.edge===id||t.plan?.some(p=>p.e===id))){const e=s.tracks.find(e=>e.id===train.edge),p=train.plan?.[0],q=p?(p.a+(p.b-p.a)*train.progress)/1000000:null;if(e)train.at=q===null?(train.progress<.5?train.from:train.to):(q<.5?e.a:e.b);train.from=train.to=train.at;train.edge=null;train.progress=0;train.wait=1;if(train.plan){train.plan=[];train.target=null;train.queue=0;s.signals=s.signals.filter(x=>x.owner!==train.id);}}
      }
      events.push({type:'weather_hit',kind:event.kind,count:event.targets.length});
    }else{w.event=null;w.nextAt=Math.min(6999,s.elapsed+170+Math.floor(random(w)*80));events.push({type:'weather_clear'});}
  }}else if(s.elapsed>=w.nextAt&&s.towns.length>=5&&!w.damage.length){const warning=forecast(s);if(warning)events.push({type:'weather_warning',kind:warning.kind});else w.nextAt=Math.min(6999,s.elapsed+30);}
  return events;
}
