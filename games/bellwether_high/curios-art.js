import {CURIOS,curioSpots} from './curios-content.js';
import {weather} from './weather.js';
import {rect,ellipse,path,line,text,gradient,shadow} from './paint.js';
import {person} from './characters.js';

function cat(c,x,y,asleep=false){shadow(c,x,y+4,18,6,.16);path(c,`M${x+9} ${y} q30 1 21 -17`,null,'#b48462',5);ellipse(c,x,y-8,15,10,'#c49a70');path(c,`M${x-12} ${y-15} l-1 -17 9 7 10 -1 10 -7 -2 21Z`,'#c49a70','#8e755b',.8);ellipse(c,x,y-16,12,10,'#d2ab7c');for(const dx of [-5,5]){if(asleep)line(c,[[x+dx-2,y-17],[x+dx+2,y-17]],'#48685f',1);else ellipse(c,x+dx,y-17,2,2.4,'#557568');}path(c,`M${x-2} ${y-12} l4 0 -2 3Z`,'#a7736a');line(c,[[x-10,y-8],[x+10,y-8]],'#719a91',3);ellipse(c,x,y-6,2.4,3,'#e5c477');}
function glyph(c,id,x,y,time,s){const art=CURIOS[id].art;shadow(c,x,y+3,18,5,.13);
 if(art==='cat'){cat(c,x,y,s.minute<900||s.minute>1200);return;}
 if(art==='book'){rect(c,x-18,y-16,36,20,'#718a9b',3,'#d4d8c6',1);rect(c,x-15,y-14,30,15,'#efe5c9',2);line(c,[[x,y-13],[x,y]],'#b9b39e',1);if(weather(s)==='fog')for(let i=0;i<3;i++)line(c,[[x-11,y-10+i*4],[x-3,y-10+i*4]],'#88aaa8',1);return;}
 if(art==='frog'){ellipse(c,x,y-3,22,10,'#79a987');ellipse(c,x,y-12,11,8,'#90b374');for(const dx of [-7,7]){ellipse(c,x+dx,y-19,4,5,'#a7c38a');ellipse(c,x+dx,y-20,1.4,1.8,'#435c50');}path(c,`M${x-5} ${y-10} q5 4 10 0`,null,'#526f4d',1);for(const dx of [-19,19]){rect(c,x+dx-4,y-8,8,10,'#c99577',2);ellipse(c,x+dx,y-8,5,2,'#e6c09a');}return;}
 if(art==='mural'){rect(c,x-29,y-40,58,39,'#c9c4aa',3,'#8b9d88',1);for(let i=0;i<3;i++)line(c,[[x-26,y-31+i*11],[x+26,y-31+i*11]],'#9eab9366',1);const wet=['rain','storm'].includes(weather(s));path(c,`M${x-19} ${y-21} q19 -24 38 0Z`,wet?'#9aafb5':'#b9baa0');line(c,[[x,y-21],[x,y-5]],wet?'#7f9386':'#b9baa0',2);ellipse(c,x+10,y-7,3,5,wet?'#719b75':'#b9baa0');return;}
 if(art==='boat'){ellipse(c,x,y,26,10,'#83aaa399');path(c,`M${x-20} ${y-10} l38 0 -9 12 -17 0Z`,'#f0e0ba','#a9a98e',1);path(c,`M${x} ${y-11} l-1 -20 15 20Z`,'#f7edcf','#b4b69a',.7);return;}
 if(art==='pipes'){for(let i=0;i<3;i++){const xx=x-18+i*18;rect(c,xx-5,y-35-i*9,10,40+i*9,gradient(c,xx-5,y,10,0,'#b38a60','#e2c592'),4,'#7f8069',1);ellipse(c,xx,y-35-i*9,5,3,'#627d75','#d6b77e',1);}return;}
 if(art==='radio'){rect(c,x-22,y-24,44,28,'#a18367',5,'#6d7866',1);rect(c,x-17,y-19,20,18,'#61766f',3);for(let i=0;i<4;i++)line(c,[[x-14,y-16+i*4],[x,y-16+i*4]],'#c5c6a4',1);ellipse(c,x+12,y-7,5,5,'#d8be87');rect(c,x+7,y-20,11,6,'#cdd7b0',1);line(c,[[x+9,y-25],[x+20,y-48]],'#b8c1ad',1.5);return;}
 if(art==='lantern'){rect(c,x-9,y-31,18,29,'#d4be8e',4,'#6b8275',2);rect(c,x-6,y-27,12,17,s.minute>=1140?'#8da79e':'#e5d7ac',2);path(c,`M${x-5} ${y-32} q5 -15 10 0`,null,'#698274',1.5);if(s.minute>=1140)for(let i=0;i<7;i++){const a=i*2.4+time*.13,xx=x+Math.cos(a)*(20+i*3),yy=y-30+Math.sin(a)*20;ellipse(c,xx-2,yy,3.8,2,'#eee7be');ellipse(c,xx+2,yy,3.8,2,'#d5dbb3');}return;}
 if(art==='snowgoose'){const snow=weather(s)==='snow'||s.curios?.found.includes(id);ellipse(c,x,y-8,19,13,snow?'#edf2e4':'#b0bda0');ellipse(c,x+13,y-26,9,10,snow?'#f9f5e4':'#b0bda0');path(c,`M${x+20} ${y-27} l10 3 -10 3Z`,'#ccaa76');ellipse(c,x+15,y-28,1.5,1.5,'#5e776c');if(s.curios?.found.includes(id))path(c,`M${x+1} ${y-36} l12 -13 13 13Z`,'#71978e','#e0d4ae',1);return;}
 if(art==='trolley'){if(s.minute<1200||s.minute>1380){line(c,[[x-15,y],[x+16,y],[x+9,y-7]],'#eee3c0',2);text(c,'8 pm',x,y-12,7,'#e8dfbd');return;}rect(c,x-26,y-26,52,27,'#a88867',4,'#6c7c66',1);for(const dx of [-17,17])ellipse(c,x+dx,y+5,6,6,'#576e68','#cbb58b',2);line(c,[[x+27,y-21],[x+39,y-30],[x+39,y-43]],'#718579',3);rect(c,x-20,y-39,17,14,'#b6c8b0',3);ellipse(c,x+10,y-32,8,7,'#e0c583');person(c,x+57,y+1,{look:3},0,'left');return;}
 if(['receipt','ticket','prize'].includes(art)){rect(c,x-18,y-24,36,26,art==='prize'?'#b798b6':'#a78e70',4,'#718779',1);rect(c,x-10,y-31,20,25,'#f3e2bb',1);for(let i=0;i<3;i++)line(c,[[x-7,y-26+i*6],[x+7,y-26+i*6]],'#9b9b7a',1);ellipse(c,x,y-8,4,4,'#c59173');if(art==='prize')for(const dx of [-30,30]){line(c,[[x+dx,y],[x+dx,y-58]],'#b49b78',3);path(c,`M${x-34} ${y-59} q34 -22 68 0Z`,'#d1af86');for(let i=0;i<5;i++)rect(c,x-32+i*13,y-58,13,13,i%2?'#9b7792':'#f2dfb5',2);}return;}
 if(art==='cabinet'){rect(c,x-48,y-90,96,88,'#8da49a',8,'#5f8076',2);rect(c,x-40,y-80,80,28,'#c8d6bd',4);for(let i=0;i<2;i++){rect(c,x-40,y-44+i*21,80,17,'#b5c5ac',3);ellipse(c,x,y-36+i*21,3,2,'#e1c28a');}text(c,'LITTLE JOYS',x,y-65,9,'#5d7e6d');}
}
export function drawCurios(c,s,time=0){if(!s.curios)return;
 for(const p of curioSpots(s)){const id=p.curio;if(CURIOS[id]){glyph(c,id,p.x,p.y,time,s);if(s.curios.clues.includes(id)&&!s.curios.found.includes(id)){ellipse(c,p.x+21,p.y-35,3,3,'#e4c486','#fff3ce',.7);}}
  else if(id==='door'){rect(c,p.x-25,p.y-64,50,65,'#708b85',4,'#c4b68e',3);for(let i=0;i<3;i++)rect(c,p.x-14+i*10,p.y-24,7,12,s.curios.found.includes(['receipt','platform','canopy'][i])?'#ebca83':'#496a63',1);ellipse(c,p.x+17,p.y-33,2,2,'#dfc48e');}
  else if(id==='exit'){rect(c,p.x-27,p.y-54,54,54,'#eadcba',4,'#7d9482',2);text(c,'YESTERDAY',p.x,p.y-37,7);text(c,'↗',p.x,p.y-17,20);}
 }
 if(s.room==='home'){rect(c,278,336,106,12,'#b69a77',3,'#8c8164',1);for(const [i,id]of s.curios.found.slice(0,14).entries()){const x=288+i%7*14,y=324-Math.floor(i/7)*19;rect(c,x-5,y-6,10,14,['#a2b9aa','#d1b47f','#ba9caf'][i%3],2);text(c,'✦',x,y,7,'#f4e7c7');}if(s.curios.found.includes('cat'))cat(c,123,320,true);}
 if(s.room==='lostroom'){person(c,570,280,{look:3},0,'left');text(c,'The archivist',570,225,9,'#668779');if(s.curios.found.includes('cabinet')){rect(c,418,330,188,31,'#f1dfb7',5);text(c,s.curios.choices.cabinet===1?'BORROW A LITTLE COURAGE':'FOR THE NEXT NEW KID',512,346,10,'#617f70');}}
}
export function lostRoomDetails(c){
 for(const [i,b]of [{x:200,y:130,w:175,h:130},{x:650,y:130,w:175,h:130},{x:230,y:430,w:155,h:110},{x:650,y:430,w:155,h:110}].entries()){
  shadow(c,b.x+b.w/2,b.y+b.h+5,b.w*.65,15);rect(c,b.x,b.y,b.w,b.h,'#a68a70',5,'#7e8069',2);
  for(let row=0;row<3;row++){rect(c,b.x+7,b.y+8+row*36,b.w-14,28,'#cbb893',3);for(let j=0;j<5;j++){const x=b.x+15+j*29,y=b.y+14+row*36;rect(c,x,y,18,20,['#8faea1','#c99a87','#c8ba81','#aaa4bd'][(i+j+row)%4],2);line(c,[[x+4,y+4],[x+14,y+4]],'#f1e1bc',1);}}text(c,['UNFINISHED IDEAS','LOST AFTERNOONS','ODD SOCKS · EVEN HOPES','THINGS TO TRY AGAIN'][i],b.x+b.w/2,b.y-10,8,'#6d7f6b');
 }
 ellipse(c,510,397,110,60,'#b4c5a4','#e9dab8',3);for(let i=0;i<9;i++)text(c,'✦',440+i%5*34,380+Math.floor(i/5)*28,14,'#f2e3bc');rect(c,433,492,137,55,'#a7b9a3',13,'#7b9685',2);rect(c,442,489,119,25,'#c1cbaa',10);for(const x of [451,536])rect(c,x,494,27,23,'#dfc99e',6);
 for(const [x,y]of [[430,100],[510,115],[585,100]]){line(c,[[x,58],[x,y]],'#9c9f7d',1);path(c,`M${x-22} ${y} q22 -27 44 0Z`,'#c8ab8a','#e5d2ab',1);line(c,[[x,y],[x,y+18]],'#9c9f7d',1);}
 const glow=c.createRadialGradient(510,380,35,510,380,380);glow.addColorStop(0,'#ffeab822');glow.addColorStop(1,'#fff0c000');rect(c,20,54,984,694,glow);text(c,'NOTHING YOU LOVED WAS A WASTE OF TIME',512,716,12,'#6b7f6b');
}
