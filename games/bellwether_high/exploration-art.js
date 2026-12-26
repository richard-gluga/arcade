import {BLEACHERS} from './objects.js';
import {EXTENDED_PATHS,EXTENDED_BLOCKS,AREAS,SECRETS,SHORTCUTS} from './exploration-content.js';
import {rect,ellipse,path,line,text,gradient,shadow,pot,flower,rng,leaf} from './paint.js';
import {person} from './characters.js';
const stone=(c,x,y,w,h)=>{rect(c,x+3,y+4,w,h,'#34534822',3);rect(c,x,y,w,h,gradient(c,x,y,0,h,'#d8cfb0','#aaa98d'),3,'#929a7e',.8);for(let yy=y+7;yy<y+h;yy+=10)for(let xx=x+(Math.floor(yy/10)%2)*12;xx<x+w-4;xx+=24)line(c,[[xx,yy],[Math.min(x+w-2,xx+20),yy]],'#8d967a66',.6);rect(c,x-2,y-3,w+4,5,'#e3d9b9',2);};
function sign(c,x,y,title,subtitle){for(const dx of [-40,40])rect(c,x+dx,y-2,4,31,'#897b5e',1);rect(c,x-55,y-23,114,30,'#f0dfb9',4,'#ab9e7d',1);text(c,title,x+2,y-12,6.5,'#526f5c');if(subtitle)text(c,subtitle,x+2,y,5.4,'#7a8366','center',400);}
function water(c,x,y,w,h){rect(c,x-9,y-9,w+18,h+18,'#a8b49a',30);rect(c,x,y,w,h,gradient(c,x,y,w,h,'#a2cbc1','#548f9b'),25);const r=rng(712);for(let i=0;i<100;i++){const xx=x+15+r()*(w-30),yy=y+15+r()*(h-30);path(c,`M${xx} ${yy} q12 -3 24 0`,null,i%2?'#d7ecda66':'#577f8a44',.8);}}
export function extendedGround(c,season,bench){
 const r=rng(491),winter=season==='Winter';
 for(const[x,y,w,h]of EXTENDED_PATHS){rect(c,x-3,y-3,w+6,h+6,'#9b9f7f',12);rect(c,x,y,w,h,gradient(c,x,y,0,h,'#e5d8b6','#cfc3a2'),10);for(let yy=y+8;yy<y+h-4;yy+=19)line(c,[[x+6,yy],[x+w-6,yy]],'#a5a48735',.7);}
 // An ivy quadrangle, ruined cloisters and a small teaching garden.
 rect(c,2072,272,248,288,'#cad0ae',28);rect(c,2096,294,200,246,'#e4d8b9',16,'#b8b497',1);for(const b of EXTENDED_BLOCKS.slice(1))stone(c,b.x,b.y,b.w,b.h);
 for(let i=0;i<15;i++){const x=2036+Math.sin(i)*6,y=240+i*9;leaf(c,x,y,4,'#719269',i%2?.6:-.7);}for(let x=2074;x<2340;x+=64){stone(c,x,270,13,100);path(c,`M${x+10} 283 Q${x+34} 245 ${x+65} 283`,null,'#c8c3a3',10);path(c,`M${x+10} 283 Q${x+34} 245 ${x+65} 283`,null,'#e1d5b3',2);}
 for(const[x,y]of [[2128,396],[2240,396],[2128,516]]){rect(c,x-22,y-17,44,34,'#a8b692',5,'#8f9977',1);for(let i=0;i<7;i++)flower(c,x-16+i*5,y+Math.sin(i)*9,['#ebd5a5','#c597b1','#e7bdb1'][i%3],1);}
 bench(c,2216,548);sign(c,1984,464,'FOUNDERS’ QUADRANGLE','Est. before your homework');
 // Curving approach paths give the new buildings breathing room.
 path(c,'M2216 440 C2270 358 2390 352 2480 378',null,'#e0d3b0',38);path(c,'M2400 840 Q2470 925 2664 884',null,'#ddd0ab',30);
 for(let i=0;i<8;i++){const x=2440+i*46,y=912+Math.sin(i)*11;pot(c,x,y,1.2,['#b88c73','#b2a07d','#99a58a'][i%3]);}
 bench(c,2696,852);sign(c,2424,822,'GLASSHOUSE GARDENS','Please compliment the plants');
 // Athletics oval with painted lanes, football markings and timber bleachers.
 ellipse(c,2192,1176,174,112,'#b88c72','#d8c7a4',2);for(let i=0;i<4;i++)ellipse(c,2192,1176,168-i*10,106-i*10,null,'#ecd5b488',1);ellipse(c,2192,1176,125,65,winter?'#c9d7bc':'#8eaf83','#e9dfb9',1.5);rect(c,2120,1130,144,90,null,0,'#e6e1bb',1.2);line(c,[[2192,1130],[2192,1220]],'#e6e1bb',1);ellipse(c,2192,1176,19,19,null,'#e6e1bb',1.2);for(const x of [2114,2268]){line(c,[[x,1158],[x,1192]],'#f3e7cb',3);line(c,[[x,1158],[x+9,1151],[x+9,1185],[x,1192]],'#b0bba2',1);}
 for(const [x,y]of BLEACHERS)bench(c,x,y);sign(c,2344,1176,'EAST ATHLETICS','Every pace belongs here');
 // A true water obstacle, with one continuous raised footbridge across it.
 water(c,2500,1260,280,290);rect(c,2480,1392,336,48,'#937f5f',3);for(let x=2484;x<2814;x+=14){rect(c,x,1395,12,42,gradient(c,x,1395,0,42,'#c4aa7c','#ae9269'),1);ellipse(c,x+5,1399,1,1,'#75694e');}
 for(let x=2484;x<2820;x+=40){line(c,[[x,1380],[x,1448]],'#7a795c',3);ellipse(c,x,1380,3,2,'#c9b58a');}line(c,[[2480,1383],[2816,1383]],'#d5c49a',2);
 for(let i=0;i<80;i++){const x=i<40?2486+r()*16:2788+r()*18,y=1250+r()*320;line(c,[[x,y+8],[x-3,y-16]],'#6c946d',1);line(c,[[x,y+8],[x+5,y-11]],'#8caa77',1);ellipse(c,x-3,y-16,1.8,5,'#a28a62');}
 for(let i=0;i<10;i++){const x=2524+r()*230,y=1284+r()*220;ellipse(c,x,y,7,3,'#719b7c');if(i%3===0)flower(c,x,y,'#eed7b1',.7);}
 sign(c,2392,1504,'REEDWATER BOARDWALK','Quiet feet, curious eyes');bench(c,2392,1576);
 // South of the original apartment district: community beds and an old orchard.
 rect(c,1032,1800,320,120,'#c0b58f',8);for(let j=0;j<2;j++)for(let i=0;i<5;i++){rect(c,1044+i*62,1812+j*48,50,35,'#988264',3,'#ad9874',2);for(let k=0;k<6;k++)flower(c,1052+i*62+k%3*15,1820+j*48+Math.floor(k/3)*16,j?'#d9c99b':'#e1b4b5',.8);}
 sign(c,1168,1664,'THE FORGOTTEN ORCHARD','Remembered by the neighbours');bench(c,1384,1792);
 for(let i=0;i<14;i++){const x=492+i*19,y=1780+i*7+Math.sin(i)*7;ellipse(c,x,y,8,5,'#ceccb0','#a0ac8b',.7);}for(let i=0;i<18;i++){const x=2430+i*15,y=1800+i*5+Math.sin(i)*10;ellipse(c,x,y,7,5,'#c9c5a6','#9fac8a',.6);}
 // A sunken amphitheatre, timber stage and climbing roses.
 ellipse(c,1976,1808,182,138,'#9cac87');for(let i=0;i<4;i++){path(c,`M${1804+i*23} 1758 Q${1976} ${2016-i*36} ${2148-i*23} 1758`,null,'#d2c4a3',12);path(c,`M${1804+i*23} 1757 Q${1976} ${2012-i*36} ${2148-i*23} 1757`,null,'#eee0bb',2);}
 rect(c,1896,1738,160,76,'#a88a67',9,'#d1ba92',2);for(let x=1904;x<2054;x+=12)line(c,[[x,1742],[x,1810]],'#806e5555',.7);for(const x of [1888,2064]){stone(c,x,1690,12,110);for(let i=0;i<7;i++)flower(c,x+5+Math.sin(i)*6,1696+i*12,'#d9a69f',.9);}path(c,'M1894 1700 Q1974 1670 2070 1700',null,'#8a9a78',3);sign(c,1840,1688,'SUNKEN GARDEN THEATRE','Even the understudy gets sunlight');
 for(let i=0;i<220;i++){const x=1930+r()*900,y=110+r()*1850;if(!EXTENDED_PATHS.some(([px,py,w,h])=>x>px&&x<px+w&&y>py&&y<py+h)&&!(x>2450&&y>1200&&y<1580)&&!(x>2020&&x<2370&&y<615)&&!(x>2000&&x<2380&&y>1030&&y<1300)&&!(x>1780&&x<2170&&y>1650))flower(c,x,y,i%3?'#e9d29b':'#d6b2b7',.6+r()*.3);}
}
export function explorationRoom(c,id){
 if(id==='observatory'){rect(c,235,77,170,46,'#435d67',5,'#b4a98b',2);for(const[x,y]of [[260,105],[286,88],[305,111],[339,90],[372,106]])ellipse(c,x,y,1.8,1.8,'#f0dfb7');line(c,[[286,88],[305,111],[339,90],[286,88]],'#dac798',.8);text(c,'THREE STARS · THREE CORNERS',320,118,5.5,'#d9d4b6');ellipse(c,147,230,45,25,'#7c8f8c33');line(c,[[145,218],[125,252]],'#7a8372',3);line(c,[[145,218],[169,250]],'#7a8372',3);line(c,[[145,218],[147,256]],'#7a8372',3);c.save();c.translate(147,215);c.rotate(-.5);rect(c,-31,-10,68,20,gradient(c,-31,-10,0,20,'#c7d8cc','#7e9e99'),6,'#5c7d7b',1);ellipse(c,37,0,5,10,'#567c87','#d7e4ce',2);rect(c,-37,-5,10,10,'#647e7b',2);c.restore();}
 if(id==='conservatory'){text(c,'THE GLASSHOUSE',320,91,10,'#55775e');text(c,'Every cutting is a beginning.',320,109,7,'#6c8c6e');for(const[x,y]of [[118,278],[145,278],[173,278],[278,151],[310,151],[342,151],[374,151]])pot(c,x,y,.8);for(const x of [70,566]){line(c,[[x,74],[x,160]],'#9da583',.8);pot(c,x,159,1.4);}rect(c,468,179,77,15,'#e6d5a9',2);text(c,'DEFINITELY JUST SOIL',506,187,5.2,'#667956');}
}
export function drawExploration(c,s,time=0){
 if(s.room)return;
 const found=s.exploration?.found||[];
 // Small objects are visible in the world, but are only labelled after inspection.
 shadow(c,2296,209,18,7);ellipse(c,2296,202,16,9,'#d5caa5','#9da181',1);path(c,'M2296 200 l0 -17 l11 17 Z','#9aab95');line(c,[[2296,202],[2281,205]],'#7b876c',1.5);
 rect(c,2315,539,27,18,'#bac2a0',2,'#839779',.6);for(let i=0;i<8;i++)leaf(c,2314+i*4,544+Math.sin(i)*8,3.4,'#6a906b',i*.4);
 rect(c,2126,1306,36,18,'#6c8277',3,'#adbca0',2);for(let i=0;i<5;i++)line(c,[[2132+i*5,1310],[2132+i*5,1320]],'#a7b3a0',1);
 ellipse(c,752,1878,23,18,'#947c59','#b8a07b',3);ellipse(c,752,1878,14,12,'#4b6252');rect(c,733,1890,39,5,'#c1ac83',2);if(found.includes('hollow'))person(c,789,1890,{look:3},0,'left',.8);
 ellipse(c,2704,1895,22,11,'#a6b49c');rect(c,2689,1884,30,15,gradient(c,2689,1884,30,15,'#d2c39e','#a7a688'),4,'#85977d',1);line(c,[[2694,1892],[2714,1892]],'#738a73',.8);for(let i=0;i<5;i++)leaf(c,2685+i*9,1903,3,'#83a67c',i*.6-1);
 if(s.minute>=1140)for(let i=0;i<24;i++){const x=2760+Math.sin(i*4+time*.3)*64,y=1610+Math.cos(i*2+time*.45)*29,alpha=.25+(Math.sin(time*2+i)+1)*.3;ellipse(c,x,y,5,5,`rgba(237,230,136,${alpha*.16})`);ellipse(c,x,y,1.3,1.3,`rgba(249,244,170,${alpha})`);}
 for(const t of Object.values(SHORTCUTS))if(found.includes(t.secret)){rect(c,t.b.x-14,t.b.y-19,28,19,'#bba981',3,'#748b73',1);text(c,'↗',t.b.x,t.b.y-9,12,'#4e715f');}
 if(s.exploration?.rewarded){stone(c,2152,392,54,28);text(c,'KEEP EXPLORING',2179,405,5,'#59735e');}
}
