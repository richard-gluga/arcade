import {FESTIVALS} from './leisure-content.js';
import {place} from './world.js';
import {rect,ellipse,path,line,text,gradient,shadow} from './paint.js';
const titles={poetry:'POETRY TODAY',picnic:'WILDFLOWER PICNIC',film:'STUDENT FILM NIGHT',regatta:'CARDBOARD REGATTA',block:'OLD TOWN BLOCK PARTY',meteor:'WATCH THE SKY',harvest:'RADISH APPRECIATION',costume:'HAUNTED HOMEWORK',makers:'REPAIR & REMARKABLE',lantern:'LANTERN WALK',repair:'WARM HANDS CAFÉ',snowcup:'INDOOR SNOWBALL CUP'};
const event=s=>FESTIVALS.find(e=>e.season===Math.floor((s.day-1)/28)%4&&e.day===(s.day-1)%28+1);
function bunting(c,x,y,time){
 line(c,[[x-84,y],[x,y+9],[x+84,y]],'#647765',.8);
 for(let i=0;i<9;i++){const xx=x-72+i*18,yy=y+8-Math.abs(i-4)*1.7,wave=Math.sin(time*1.5+i)*1.5;path(c,`M${xx-5} ${yy} l10 0 l${-5+wave} 12 Z`,['#c88d7f','#e7ca8a','#88b2a1','#9eabc0'][i%4],'#fff0ce88',.4);}
}
function sign(c,x,y,label){shadow(c,x,y+8,31,7);line(c,[[x-19,y-13],[x-25,y+12]],'#796e58',3);line(c,[[x+19,y-13],[x+25,y+12]],'#796e58',3);rect(c,x-37,y-31,74,35,'#e8d6ae',3,'#9d9274',1);text(c,'TODAY',x,y-22,6,'#8c7154');text(c,label,x,y-10,5.4,'#526e60');}
export function drawCity(c,s,time){
 const e=event(s);if(e){const p=place(e.place);bunting(c,p.x,p.y-65,time);sign(c,p.x+74,p.y+15,titles[e.id]);
  if(['park','garden','canal'].includes(e.place))for(let i=0;i<3;i++){const x=p.x-77+i*77,y=p.y-63;line(c,[[x,y-15],[x,y+4]],'#8a8f71',.6);ellipse(c,x,y+9,4,6,gradient(c,x-4,y+3,8,12,'#f3dba0','#d4ae76'),'#ad916b',.5);}
 }
 const jobs=s.leisure?.jobs;if(!jobs)return;
 if(jobs.books.step===3){const x=1614,y=656;shadow(c,x,y+8,25,8);rect(c,x-4,y-20,8,28,'#a28b6a',1);rect(c,x-25,y-60,50,44,'#cbb491',3,'#8e9477',1);path(c,`M${x-31} ${y-60} L${x} ${y-77} L${x+31} ${y-60} Z`,'#7d9f89');rect(c,x-20,y-54,40,29,'#536e61',1);for(let i=0;i<6;i++)rect(c,x-17+i*6,y-48+i%2*4,5,22-i%2*4,['#bc8d7d','#8facae','#dbc48f'][i%3],1);text(c,'TAKE ONE · LEAVE ONE',x,y-20,4.2,'#526a59');}
 if(jobs.repairs.step===3){const x=1744,y=1304;shadow(c,x,y+7,16,5);rect(c,x-3,y-39,6,45,'#8b9380',1);if(jobs.repairs.choice===1){rect(c,x-14,y-48,28,22,'#ba9e78',3,'#7e8b72',.8);ellipse(c,x-6,y-37,5,5,'#596f63');for(let i=0;i<4;i++)line(c,[[x+3,y-42+i*3],[x+9,y-42+i*3]],'#6c7f68',.7);}else{rect(c,x-10,y-53,20,16,'#e6cb8a',3,'#8b9476',1);rect(c,x-15,y-59,30,5,'#6e9298',1);if(s.minute>1080){ellipse(c,x,y-44,20,24,'#f1d98b22');ellipse(c,x,y-44,12,16,'#f1d98b33');}}}
}
export function drawCityRoom(c,s,time){const e=event(s);if(e?.place===s.room){bunting(c,320,82,time);rect(c,249,54,142,21,'#e6d5ac',3,'#c4b68d',.6);text(c,titles[e.id],320,65,8,'#5b7561');}
 if(s.room==='studio'&&s.leisure?.jobs.radio.step===3){rect(c,463,107,62,24,'#b89879',3,'#7f8873',1);rect(c,469,112,26,13,'#607f79',2);for(let i=0;i<3;i++)line(c,[[473,115+i*3],[491,115+i*3]],'#d9c599',.5);ellipse(c,512,119,6,6,'#e2ce9e','#8d9479',1);line(c,[[507,107],[520,93]],'#7f8d7b',1);text(c,'MIDNIGHT-ISH FM',494,139,5.5,'#637a65');}
 if(s.room==='gym'&&s.leisure?.jobs.sports.step===3){rect(c,256,59,128,25,'#e3d7ad',3);text(c,s.leisure.jobs.sports.choice===1?'EVERYONE GETS A TURN':'NOBODY LEFT BEHIND',320,72,7.7,'#5a7b65');}
}
