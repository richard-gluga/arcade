// Cosmetic rewards derive from existing saved totals: no extra save keys or replayable grants.
const svg=body=>`<svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="46" fill="#fff9df"/>${body}</svg>`;
const eyes='<circle cx="42" cy="48" r="3" fill="#334e45"/><circle cx="58" cy="48" r="3" fill="#334e45"/><path d="M44 58q6 6 12 0" fill="none" stroke="#334e45" stroke-width="3" stroke-linecap="round"/>';
export const STICKERS=[
 ['Sunny','<g fill="#efb33b"><path d="M50 5l5 15H45zM50 95l5-15H45zM5 50l15-5v10zM95 50l-15-5v10zM17 17l15 7-8 8zM83 17l-7 15-8-8zM17 83l7-15 8 8zM83 83l-15-7 8-8z"/><circle cx="50" cy="50" r="27"/></g>'+eyes],
 ['Daisy','<path d="M50 55v35m0-15q-25 0-23-16 18-3 23 16" fill="#7dba79" stroke="#5b9163" stroke-width="4"/><g fill="#f7b0ba"><ellipse cx="50" cy="26" rx="13" ry="19"/><ellipse cx="69" cy="40" rx="19" ry="13"/><ellipse cx="62" cy="59" rx="13" ry="18"/><ellipse cx="38" cy="59" rx="13" ry="18"/><ellipse cx="31" cy="40" rx="19" ry="13"/></g><circle cx="50" cy="44" r="16" fill="#f4cb50"/>'],
 ['Flutter','<path d="M48 45C6 0 6 64 41 57 10 99 56 91 50 54M52 45C94 0 94 64 59 57 90 99 44 91 50 54" fill="#b8a0df" stroke="#9579c2" stroke-width="3"/><path d="M50 40v30m0-30-8-13m8 13 8-13" stroke="#655075" stroke-width="5" stroke-linecap="round"/>'],
 ['Berry','<path d="M25 37Q50 20 75 37C83 60 60 86 50 90 40 86 17 60 25 37" fill="#ee8190"/><path d="m50 38-22-13 15 1 7-16 7 16 15-1z" fill="#7fa76a"/><g fill="#fff2c7"><ellipse cx="35" cy="48" rx="2" ry="4"/><ellipse cx="51" cy="54" rx="2" ry="4"/><ellipse cx="65" cy="48" rx="2" ry="4"/><ellipse cx="42" cy="69" rx="2" ry="4"/><ellipse cx="58" cy="69" rx="2" ry="4"/></g>'],
 ['Rainbow','<path d="M16 67a34 34 0 0 1 68 0" fill="none" stroke="#e99b9e" stroke-width="13"/><path d="M25 67a25 25 0 0 1 50 0" fill="none" stroke="#f0ce66" stroke-width="9"/><path d="M33 67a17 17 0 0 1 34 0" fill="none" stroke="#8fbaa0" stroke-width="8"/><g fill="#fff"><ellipse cx="19" cy="69" rx="16" ry="9"/><ellipse cx="81" cy="69" rx="16" ry="9"/></g>'],
 ['Buzzy','<ellipse cx="38" cy="30" rx="12" ry="18" fill="#c6e6e7" transform="rotate(-25 38 30)"/><ellipse cx="62" cy="30" rx="12" ry="18" fill="#c6e6e7" transform="rotate(25 62 30)"/><ellipse cx="50" cy="55" rx="26" ry="30" fill="#f4ca57"/><path d="M26 60h48M32 73h36" stroke="#806142" stroke-width="9"/>'+eyes],
 ['Toadstool','<path d="m39 49-5 36q16 11 32 0l-5-36" fill="#f4dfb8"/><path d="M13 52C15 0 85 0 87 52q-37 17-74 0" fill="#dc8b71"/><g fill="#fff4db"><circle cx="31" cy="37" r="6"/><circle cx="53" cy="24" r="7"/><circle cx="71" cy="43" r="5"/></g>'],
 ['Little cloud','<path d="M23 72c-25-4-21-36 3-37 1-23 33-27 42-6 31-5 38 39 12 43z" fill="#b8dfe5"/>'+eyes],
 ['Ladybird','<ellipse cx="50" cy="55" rx="30" ry="33" fill="#e38379"/><circle cx="50" cy="25" r="14" fill="#596557"/><path d="M50 40v46" stroke="#596557" stroke-width="3"/><g fill="#596557"><circle cx="35" cy="48" r="6"/><circle cx="65" cy="48" r="6"/><circle cx="34" cy="68" r="5"/><circle cx="66" cy="68" r="5"/></g>'],
 ['Acorn','<path d="M26 44c0 39 15 45 24 48 9-3 24-9 24-48" fill="#cc9a63"/><path d="M21 45c-2-28 60-28 58 0z" fill="#8b6c47"/><path d="M50 23V12q0-7 8-7" stroke="#8b6c47" stroke-width="7" fill="none"/>'+eyes],
 ['Moonbeam','<path d="M64 12C9 2 4 83 55 88q29 0 34-29C48 77 32 34 64 12" fill="#f1ce6c"/><path d="m74 17 4 10 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1z" fill="#a899cf"/>'],
 ['Star friend','<path d="m50 9 12 25 28 4-20 20 5 29-25-14-25 14 5-29-20-20 28-4z" fill="#efc24f" stroke="#daa538" stroke-width="3"/>'+eyes],
].map(([name,body])=>({name,art:svg(body)}));
export function collection(records){
 const picnics=['tiny','stroll','tricky','expert','night'].reduce((n,m)=>n+(records[m]||0),0),points=records.points||0;
 return {picnics,stickers:STICKERS.map((sticker,i)=>({...sticker,count:Math.max(0,Math.floor((picnics+11-i)/12))})),latest:picnics?STICKERS[(picnics-1)%12]:null,ribbons:Math.floor(points/250),ribbonProgress:points%250};
}
export const continuousPlay=(run,prefs)=>!!run&&prefs.continuous&&['tiny','stroll'].includes(run.mode);
export const nextLevel=(run,prefs)=>Math.min(run.mode==='tiny'&&prefs.continuous?17:999999,run.level+1);
// An inactive frame resets the baseline: a suspended tab can never skip a celebration.
export class CelebrationClock{
 constructor(){this.clear();}
 clear(){this.remaining=0;this.last=null;this.run=null;}
 start(run){this.run=run;this.remaining=3800;this.last=null;}
 tick(time,active){if(!active||!this.run){this.last=null;return false;}const dt=this.last===null?0:Math.max(0,Math.min(100,time-this.last));this.last=time;this.remaining=Math.max(0,this.remaining-dt);return this.remaining===0;}
}
