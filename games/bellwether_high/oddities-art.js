import {dressed} from './clothing-content.js';
import {rect,ellipse,path,line,text,gradient,shadow,pot} from './paint.js';
import {person} from './characters.js';
import {route} from './world.js';
import {EVIDENCE,RELAYS,copyDestination,errand} from './oddities-content.js';
const cream='#fff0cf',ink='#365b60';
function plaque(c,label,x,y,w=100){rect(c,x-w/2,y-10,w,20,cream,5,'#ad9776',1);text(c,label,x,y,8,ink);}
function bird(c,x,y,judge=false){shadow(c,x,y+3,14,5);ellipse(c,x,y-8,13,10,judge?'#fff7df':'#96aeb1', '#657f80',.8);path(c,`M${x+5} ${y-10} q-2 -26 8 -25 q9 0 5 11 l-4 19`,judge?'#fff7df':'#afc3c0','#657f80',.8);path(c,`M${x+16} ${y-29} l10 3 -10 3Z`,'#daac67');ellipse(c,x+13,y-30,1.4,1.4,ink);if(judge){rect(c,x+4,y-43,19,10,'#eee4d7',4);for(let i=0;i<4;i++)ellipse(c,x+4+i*5,y-34,3,4,'#eee4d7');}line(c,[[x-4,y],[x-4,y+7],[x+1,y+7]],'#c49960',1.5);}
function paperBird(c,x,y,size=1){c.save();c.translate(x,y);c.scale(size,size);path(c,'M-16 5 L-3 -8 L5 1 L20 -12 L11 9 L0 14 Z',cream,'#859a9a',1);line(c,[[-3,-8],[0,14],[11,9],[5,1]],'#c1c6b3',1);ellipse(c,8,3,1,1,ink);c.restore();}
const copyRoutes=new Map();
function double(c,s,time,x,y){c.save();c.globalAlpha=.88;person(c,x,y,dressed(s),Math.sin(time*3)*.25,'down');rect(c,x-10,y-33,20,19,'#f7f0d3cc',2);for(let n=0;n<3;n++)line(c,[[x-7,y-28+n*4],[x+7,y-28+n*4]],'#889cb2',.7);text(c,'COPY',x,y-40,6);c.restore();}
export function drawOddities(c,s,time){const o=s.oddities;if(!o)return;
 if(!s.room){const x=1080,y=672;shadow(c,x,y,49,12);rect(c,x-44,y-38,88,33,gradient(c,x,y-38,0,33,'#b79771','#806c58'),6,'#685d4e',1);rect(c,x-49,y-42,98,8,'#d8ba85',3);plaque(c,o.court.verdict===1?'HONK CROSSING':o.court.verdict===2?'PICNIC MEDIATION':'TRAFFIC COURT',x,y-23,82);bird(c,x-8,y-44,true);for(let i=0;i<3;i++)bird(c,x-66+i*22,y-61+i%2*9);rect(c,x+20,y-52,15,5,'#836a4e',2);line(c,[[x+27,y-51],[x+29,y-40]],'#836a4e',3);
  if(o.court.verdict===1){for(let i=0;i<5;i++)rect(c,1038+i*18,707,11,24,'#f5e6bd',2);rect(c,x-18,y-64,20,13,'#e4b868',3);}else if(o.court.verdict===2){rect(c,1043,705,77,40,'#cf9d92',4);for(let i=0;i<4;i++)line(c,[[1043+i*20,705],[1043+i*20,745]],'#f1dbc3',2);ellipse(c,1080,724,18,9,cream);}
  for(const [i,p]of EVIDENCE.entries()){if(i===0)for(let j=0;j<3;j++)path(c,`M${p.x+j*9-12} ${p.y-4+j*4} l-4 -5 4 1 2 -5 2 5 4 0 -4 5Z`,'#7b8b78');if(i===1){rect(c,p.x-9,p.y-17,18,23,cream,2,'#ac9c80',.8);for(let j=0;j<4;j++)line(c,[[p.x-6,p.y-13+j*4],[p.x+5,p.y-13+j*4]],'#9ba28a',.7);}if(i===2){line(c,[[p.x,p.y],[p.x,p.y-40]],'#8a8e80',4);rect(c,p.x-22,p.y-56,44,30,cream,4,ink,1);text(c,'NO PARKING',p.x,p.y-46,5.5);text(c,'(even geese)',p.x,p.y-35,5.2);}if(o.court.evidence&(1<<i))text(c,'✓',p.x+16,p.y-15,12,'#3b8064');}
  const xh=1528,yh=856;rect(c,xh-16,yh-38,32,38,'#748e94',6,cream,1);rect(c,xh-11,yh-30,21,22,'#304d5b',8);ellipse(c,xh+13,yh-19,2,2,'#e8c372');path(c,`M${xh-12} ${yh} l-12 14 h48 l-12 -14Z`,'#b8c2ae');plaque(c,'PLEASE DO NOT SHAKE',xh,yh-49,105);
  const q=o.copy;if(q.phase===1&&q.day===s.day){if(!copyRoutes.has(q.task))copyRoutes.set(q.task,route({x:1296,y:414},copyDestination(s)));const points=copyRoutes.get(q.task),t=Math.max(0,Math.min(1,(s.minute-q.minute)/30)),p=t>=1?copyDestination(s):points[Math.min(points.length-1,Math.floor(points.length*t))];if(p){double(c,s,time,p.x,p.y);plaque(c,'A PERSON IN PROGRESS',p.x,p.y-65,116);}}
 }
 if(s.room==='lab'){const x=530,y=210;shadow(c,x,y,31,9);rect(c,x-28,y-45,56,42,'#dce1cf',5,'#7d9494',1.4);rect(c,x-32,y-52,64,11,'#92b5ac',3,'#658980',1);rect(c,x-20,y-27,30,7,'#637d83',2);rect(c,x-14,y-22,23,15,cream,1);ellipse(c,x+17,y-38,4,4,'#e9b970');text(c,'DO NOT PRESS',x,y-63,6.5);if(o.copy.phase===2)double(c,s,time,566,248);if(o.copy.phase===1&&o.copy.day!==s.day)paperBird(c,530,230,.7);}
 if(s.room==='home'&&o.copy.phase===3){if(o.copy.ending===1){paperBird(c,410,321+Math.sin(time)*3,1.1);line(c,[[410,289],[410,309]],'#b4b798',.7);}else double(c,s,time,410,340);plaque(c,o.copy.ending===1?'PAPER POST':'STUDY BUDDY',410,363,76);}
 if(s.room==='crumborough'){const q=o.city;for(const [i,p]of RELAYS.entries()){rect(c,p.x-20,p.y-30,40,26,'#748f89',5,cream,1);line(c,[[p.x,p.y-20],[p.x+(q.relays&(1<<i)?9:-9),p.y-43]],'#d5b982',4);ellipse(c,p.x+(q.relays&(1<<i)?9:-9),p.y-43,5,5,'#cf8b73');plaque(c,p.name,p.x,p.y+16,140);if(q.charter&&errand(s)===i&&q.parcelDay!==s.day){rect(c,p.x+34,p.y-13,22,17,'#dbb77e',3);line(c,[[p.x+45,p.y-13],[p.x+45,p.y+4]],cream,2);}}
  for(let i=0;i<3;i++){const on=q.relays&(1<<i);ellipse(c,466+i*34,308,10,10,on?'#f5d783':'#476268',cream,1.5);text(c,''+(i+1),466+i*34,331,9,cream);}
  bottlecap(c,500,370,'#d3ae6d');plaque(c,'MAYOR BOTTLECAP',500,403,135);plaque(c,'RETURN CHUTE ↙',120,631,128);path(c,'M84 675 l0 34 74 0 0 -34Z','#b1c4b9',cream,2);line(c,[[92,682],[120,699],[149,682]],'#667e84',3);
 }
}
function bottlecap(c,x,y,color){shadow(c,x,y+5,15,5);ellipse(c,x,y-12,13,18,color,cream,1.5);for(const dx of [-5,5]){ellipse(c,x+dx,y-17,1.7,2,ink);line(c,[[x+dx,y+3],[x+dx,y+9]],ink,2);}line(c,[[x-9,y-24],[x+10,y-3]],cream,4);path(c,`M${x-4} ${y-9} q4 4 8 0`,null,ink,1);}
export function drawCrumborough(c,s,time){const q=s.oddities.city;
 rect(c,0,0,1024,768,gradient(c,0,0,1024,768,'#375e68','#183e50'));rect(c,24,62,976,680,gradient(c,0,62,0,680,'#a6b4a0','#6c9189'),28,'#e4d5ac',4);
 for(let i=0;i<15;i++){line(c,[[48+i*66,70],[48+i*66,731]],'#d4dec414',2);ellipse(c,40+i*67,79,3,3,'#e7d7a8');}
 for(const y of [120,360,664])rect(c,75,y-25,867,50,'#d9c9a0',22);for(const x of [120,500,904])rect(c,x-23,110,46,567,'#d9c9a0',18);
 // A copper-wire tram loops around the central square.
 for(const offset of [-5,5]){path(c,`M${120+offset} 120 H${904+offset} V664 H${120+offset} Z`,null,'#8b7454',2);}
 for(let x=140;x<900;x+=28)for(const y of [120,664])line(c,[[x,y-9],[x,y+9]],'#aa9269',2);
 const can=(x,y,w,h,color,label)=>{shadow(c,x+w/2,y+h,w*.6,15);rect(c,x,y,w,h,gradient(c,x,y,w,0,color,'#afc8b2'),18,cream,2);ellipse(c,x+w/2,y,w/2,17,'#c6d5c0',cream,2);ellipse(c,x+w/2,y,w/2-10,10,'#879d98');rect(c,x+18,y+30,w-36,h-45,color,6);for(let i=0;i<3;i++){rect(c,x+24+i*45,y+44,23,27,q.powered?'#f8de99':'#789e99',6,cream,1);line(c,[[x+35+i*45,y+44],[x+35+i*45,y+71]],'#91a69d',1);}plaque(c,label,x+w/2,y+h-20,w-12);};
 can(165,150,180,130,'#ba8674','BISCUIT BAKERY');can(678,150,180,130,'#6b9e9b','TEA MUSEUM');can(678,446,180,110,'#9d91ad','PAPERCLIP WORKS');
 // Ordinary desk-drawer objects become architecture at this scale.
 for(const [x,y,w]of [[165,150,180],[678,150,180],[678,446,180]]){for(const side of [x+7,x+w-7])line(c,[[side,y+20],[side,y+80]],'#f7e5c455',2);for(let i=0;i<5;i++)ellipse(c,x+20+i*35,y-1,3,2,'#e7e7cb');}
 rect(c,190,117,25,34,'#877565',4,cream,1);for(let i=0;i<3;i++)ellipse(c,202+Math.sin(time*.4+i)*6,106-i*12,6+i*3,4+i*2,'#e9e3cb55');
 for(let i=0;i<3;i++){ellipse(c,203+i*43,218,12,6,'#ddbb83');line(c,[[199+i*43,213],[203+i*43,218]],'#f7e1ae',1.3);}
 path(c,'M803 133 Q849 112 875 167 L875 230',null,cream,2);path(c,'M862 229 h26 v25 l-13 6 -13 -6Z','#d5bca0',ink,1);text(c,'TEA',875,242,7,ink);
 for(const [x,y]of [[720,478],[773,486],[815,477]]){path(c,`M${x} ${y} v21 q0 12 10 12 q10 0 10 -12 v-28 q0 -8 -6 -8 q-6 0 -6 8 v23`,null,'#e4dfbe',3);}
 path(c,'M354 150 Q507 195 664 150',null,'#5e7977',1.5);for(let i=0;i<10;i++){const x=365+i*31,y=151+Math.sin(i/9*Math.PI)*20;path(c,`M${x} ${y} l10 3 -4 15Z`,['#dbb77e','#b68d99','#8dbcb0'][i%3],cream,.5);}
 for(const [x,y]of [[76,540],[932,210],[387,453]]){rect(c,x-10,y-17,20,24,'#b4c6ac',5,cream,1);ellipse(c,x,y-17,10,4,'#6e938a');pot(c,x,y-18,.65);}

 rect(c,190,445,160,110,'#a67b65',10,cream,2);for(let i=0;i<6;i++)line(c,[[199+i*26,451],[199+i*26,548]],'#d8b18a',2);plaque(c,q.charter===1?'THE SARDINE GARDENS':q.charter===2?'MATCHBOX LIVE':'A PLACE FOR SOMETHING',270,574,174);
 if(q.charter===1){rect(c,202,460,136,80,'#7a9d81',12,cream,2);for(let i=0;i<6;i++)pot(c,220+i%3*45,487+Math.floor(i/3)*35,1.1);}else if(q.charter===2){rect(c,204,460,132,80,'#635b7c',8);for(let i=0;i<3;i++){bottlecap(c,229+i*40,516,['#bba078','#83b6ab','#c69c98'][i]);text(c,'♪',223+i*40,470+Math.sin(time*2+i)*7,20,cream);}}else{text(c,'COMING SOON',270,490,13,cream);paperBird(c,270,520,1.2);}
 rect(c,426,252,148,93,'#476e71',13,cream,2);rect(c,418,245,164,18,'#c8ae79',6);text(c,'PAPERCLIP TRANSIT',500,274,12,cream);
 for(let i=0;i<7;i++){const x=382+(i%2)*226,y=170+i*68;bottlecap(c,x+Math.sin(time*.5+i)*6,y,['#ba9d79','#78a5a2','#b28d9f'][i%3]);}
 const d=q.powered?(time*52)%2656:155;let x,y;if(d<784){x=120+d;y=120;}else if(d<1328){x=904;y=120+d-784;}else if(d<2112){x=904-(d-1328);y=664;}else{x=120;y=664-(d-2112);}shadow(c,x,y,33,10);rect(c,x-30,y-24,60,31,'#d0a675',8,cream,2);for(let i=0;i<3;i++)rect(c,x-23+i*17,y-19,13,15,'#a3c3b4',3,cream,1);for(const dx of [-20,20])ellipse(c,x+dx,y+7,5,5,ink);text(c,'01',x,y+1,6,ink);
 for(const [x,y]of [[80,320],[925,475],[370,620]]){line(c,[[x,y],[x,y-50]],'#596f64',3);ellipse(c,x,y-52,11,7,q.powered?'#f9df9e':'#afc1a9',cream,1);if(q.powered){const g=c.createRadialGradient(x,y-50,0,x,y-50,60);g.addColorStop(0,'#ffe6a044');g.addColorStop(1,'#ffe6a000');ellipse(c,x,y-50,60,60,g);}}
 text(c,'CRUMBOROUGH',512,29,24,cream);text(c,'Please mind the gap. It is three millimetres.',512,52,11,'#d2ddc7');
}
