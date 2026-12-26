import {weather,rainbow,meteors,available} from './weather.js';
import {place} from './world.js';
import {ellipse,rect,line,gradient,text,path} from './paint.js';

export function drawSurprises(c,s,time){
 for(const e of available(s)){
  const p=place(e.place);if(!p)continue;const x=p.x+24,y=p.y-5;
  ellipse(c,x,y+7,13,4,'#3d5c4826');line(c,[[x-6,y+6],[x-6,y-19],[x+6,y-19],[x+6,y+6]],'#9d805b',2);
  rect(c,x-12,y-31,24,27,gradient(c,x,y-31,0,27,'#f8e9c2','#ddcba5'),3,'#b89768',.8);text(c,'!',x,y-17,14,'#b16c4f');
 }
}
export function drawUmbrella(c,s){if(!s.atmosphere.kit||!['rain','storm','snow'].includes(weather(s)))return;const x=s.x+12,y=s.y-43;line(c,[[x,y-5],[x,y+14],[x-3,y+17]],'#806a56',1.4);path(c,`M${x-21} ${y-3} Q${x} ${y-35} ${x+21} ${y-3} Q${x+13} ${y-8} ${x+7} ${y-2} Q${x} ${y-7} ${x-7} ${y-2} Q${x-15} ${y-8} ${x-21} ${y-3}Z`,gradient(c,x-20,y-22,40,25,'#d5a497','#ab7b7d'),'#84696b',.8);path(c,`M${x} ${y-20} Q${x-7} ${y-13} ${x-7} ${y-2} M${x} ${y-20} Q${x+7} ${y-13} ${x+7} ${y-2}`,null,'#e4c6b699',.7);}

export function drawWeather(c,s,time,w,h){
 const type=weather(s),reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const t=reduced?12:time;
 c.save();
 if(type==='overcast'||type==='storm')rect(c,0,0,w,h,type==='storm'?'#344e6939':'#72889618');
 if(['rain','storm','snow'].includes(type)){
  const snow=type==='snow',storm=type==='storm';if(!snow)rect(c,0,0,w,h,'#446c7c1d');
  const count=snow?90:storm?150:95;
  for(let i=0;i<count;i++){
   const x=((i*83+t*(snow?8:storm?-62:-32))%w+w)%w,y=(i*113+t*(snow?18:storm?270:220))%h;
   if(snow)ellipse(c,x+Math.sin(t+i)*5,y,1+i%3*.3,1+i%3*.3,'#fffdf1c0');
   else line(c,[[x,y],[x-(storm?4:1.5),y+(storm?12:8)]],'#e4f3ec80',.7);
  }
  if(!snow)for(let i=0;i<18;i++){const cycle=(t*.8+i*.31)%1,x=(i*151+37)%w,y=(i*97+45)%h;c.globalAlpha=(1-cycle)*.18;ellipse(c,x,y,2+cycle*7,.7+cycle*2,'#e5f5ea');}c.globalAlpha=1;
 }
 if(type==='fog'){
  rect(c,0,0,w,h,'#d6e2df19');
  for(let i=0;i<5;i++){const x=((i*w/4+t*(3+i))%(w*1.8))-w*.4,y=h*(.15+i*.19);const g=c.createRadialGradient(x,y,5,x,y,w*.65);g.addColorStop(0,'#e4ece44d');g.addColorStop(1,'#dde9e000');c.fillStyle=g;c.fillRect(0,0,w,h);}
 }
 if(type==='wind')for(let i=0;i<25;i++){
  const x=(i*113+t*(48+i%4*9))%(w+30)-15,y=(i*53+Math.sin(t*1.5+i)*18+h)%h;
  c.save();c.translate(x,y);c.rotate(t*2+i);ellipse(c,0,0,3.5,1.4,['#c6a168bb','#81985bbb','#c6be8bbb'][i%3]);if(i%7===0)rect(c,-3,-2,7,5,'#efe8d5bb',1);c.restore();
 }
 if(type==='heat')rect(c,0,0,w,h,gradient(c,0,0,0,h,'#ffda7324','#ffd89908'));
 if(rainbow(s)){
  c.save();c.globalAlpha=.17;c.lineWidth=5;['#eaa09b','#eed7a2','#b5cea1','#9fc5d4','#c2add2'].forEach((color,i)=>{c.strokeStyle=color;c.beginPath();c.arc(w*.6,h*.8,Math.min(w,h)*.7+i*5,Math.PI*1.1,Math.PI*1.85);c.stroke();});c.restore();
 }
 if(meteors(s)&&!reduced){const beat=t%18;if(beat<1.8){const x=w*.1+beat*100,y=20+beat*40;c.globalAlpha=Math.sin(beat/1.8*Math.PI)*.65;line(c,[[x-28,y-12],[x,y]],'#fff1c4',1.4);ellipse(c,x,y,1.5,1.5,'#fff6d6');}}
 c.restore();
}
