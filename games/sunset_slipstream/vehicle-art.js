import {CARS,PAINTS,RIMS,NUMBERS} from './sunset-slipstream-garage.js';
const profile={coupe:[69,37,118,38,155,62],hatch:[57,30,120,30,151,61],roadster:[72,49,113,49,141,63],rally:[62,32,123,32,157,62],muscle:[75,39,133,39,162,64],wedge:[67,43,118,43,162,65],gt:[64,35,124,35,158,62],sport:[65,35,114,35,151,64]};
export function carArt(b){
 const c=CARS[b.car],color=PAINTS[b.paint][1],rim=RIMS[b.rims][1],[x,y,x2,y2,x3,y3]=profile[c.body],wing=b.fitted.aero;
 return `<svg viewBox="0 0 240 115" class="car-art" role="img" aria-label="${PAINTS[b.paint][0]} ${c.name}, ${b.fitted.aero?'with upgraded aero':'stock body'}" shape-rendering="crispEdges"><path fill="#0005" d="M17 89h205v11H17z"/><path fill="#142332" d="M19 67h18l${x-37} ${y-67}h${x2-x}l${x3-x2} ${y3-y2} 55 5 9 16-4 9H16V76z"/><path fill="${color}" d="M23 69h17L${x+3} ${y+3}h${x2-x-6}l${x3-x2} ${y3-y2} 52 5 7 13-5 5H22z"/><path fill="#1c384b" d="M${x+5} ${y+7}h${x2-x-12}l${x3-x2-8} ${y3-y2-9}H${x-9}z"/><path fill="#7fadb6" opacity=".65" d="M${x+6} ${y+7}h${x2-x-12}l5 6H${x+1}z"/><path fill="#eee1bd77" d="M25 68h16l10-6h8l-9 9H25zM155 67l55 5v3h-55z"/><path fill="#1d3045" d="M25 83h190v5H25z"/>
 ${b.livery===1?'<path fill="#fff1ce" d="M28 75h183v3H28zM28 80h183v2H28z"/>':b.livery===2?'<path fill="#fff1ce" d="M99 63h14v25H99z"/>':b.livery===3?`<path fill="#fff1ce" d="M86 66h34v20H86zM163 74h46v5h-46z"/><text x="93" y="82" fill="#1b3245" font-size="14" font-family="monospace" font-weight="bold">${NUMBERS[b.number]}</text>`:''}
 ${b.livery===4?'<path fill="#70e0d1" d="M80 69h14l16 9-16 9H80l16-9zM112 69h14l16 9-16 9h-14l16-9z"/>':b.livery===5?'<path fill="#f8d779" d="M78 67h65v6H78zM78 82h65v6H78z"/><path fill="#fff4ce" d="M91 73h8v9h-8zM107 73h8v9h-8zM123 73h8v9h-8z"/>':''}
 <path fill="#ff7667" d="M22 71h10v6H22z"/><path fill="#fff0ba" d="M210 75h10v5h-10z"/>
 ${[58,184].map(x=>`<path fill="#101b29" d="M${x-16} 76h32v22h-32z"/><path fill="${rim}" d="M${x-10} 80h20v14h-20z"/><path fill="#344657" d="M${x-5} 83h10v8h-10z"/><path fill="#b3c0bd" d="M${x-2} 80h4v14h-4z"/>`).join('')}
 ${c.id>=8?'<path fill="#152c3f" d="M28 85h182v5H28zM145 69h16v7h-16zM36 67h12v4H36z"/>':''}
 ${wing?`<path fill="#152a3b" d="M27 ${64-wing*3}h4v13h-4zM18 ${62-wing*3}h40v5H18z"/><path fill="${color}" d="M18 ${61-wing*3}h40v2H18z"/>`:''}<path fill="#fff3ca33" d="M20 102h202v1H20z"/></svg>`;
}
export function vehicleSprite(b){
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=76;const c=canvas.getContext('2d'),car=CARS[b.car],color=PAINTS[b.paint][1],rim=RIMS[b.rims][1];
 const roof={coupe:17,hatch:9,roadster:28,rally:12,muscle:19,wedge:24,gt:16,sport:18}[car.body],wide=car.body==='muscle'||car.body==='gt'?4:car.body==='roadster'?-3:0;
 const poly=(fill,points)=>{c.fillStyle=fill;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();};
 poly('#142536',[[8-wide,65],[18-wide,36],[35,roof],[93,roof],[110+wide,36],[120+wide,65],[114,73],[14,73]]);
 c.fillStyle='#101b2b';c.fillRect(10-wide,52,18,24);c.fillRect(100+wide,52,18,24);c.fillStyle=rim;c.fillRect(12-wide,57,4,14);c.fillRect(112+wide,57,4,14);
 poly(color,[[14-wide,56],[22-wide,36],[38,roof+2],[90,roof+2],[106+wide,36],[114+wide,56],[114,67],[14,67]]);
 poly('#ead8b66b',[[25,33],[38,roof+3],[90,roof+3],[103,33],[99,36],[29,36]]);
 poly('#183444',[[32,35],[42,roof+7],[86,roof+7],[96,35],[97,41],[31,41]]);
 if(car.body==='roadster'){c.fillStyle='#13283b';c.fillRect(33,26,62,14);c.fillStyle='#617a87';c.fillRect(40,28,14,8);c.fillRect(74,28,14,8);}else poly('#608e9c',[[43,roof+8],[85,roof+8],[91,roof+14],[38,roof+14]]);
 poly(color,[[20-wide,43],[108+wide,43],[114+wide,58],[14-wide,58]]);c.fillStyle='#ffddba66';c.fillRect(22,44,84,3);
 if(b.livery){c.fillStyle='#f5e4bd';if(b.livery===1){c.fillRect(51,43,7,14);c.fillRect(70,43,7,14);}else if(b.livery===2)c.fillRect(57,43,14,14);else{c.fillRect(47,43,34,13);c.fillStyle='#203549';c.font='bold 10px monospace';c.textAlign='center';c.fillText(NUMBERS[b.number],64,53);}}
 if(b.livery>=4){c.fillStyle=b.livery===4?'#78e5d4':'#f4ce69';c.fillRect(41,43,46,13);c.fillStyle='#18384b';if(b.livery===4){for(const x of [46,59,72])poly('#18384b',[[x,44],[x+5,48],[x,54],[x+4,54],[x+9,48],[x+4,44]]);}else{for(let x=44;x<83;x+=10)c.fillRect(x,47,5,5);}}
 c.fillStyle='#28313e';c.fillRect(17-wide,57,94+wide*2,11);c.fillStyle='#ff625f';
 if(car.body==='sport'){for(const x of [23,34,87,98])c.fillRect(x,58,7,6);}else if(car.body==='hatch'||car.body==='rally'){c.fillRect(21,53,10,13);c.fillRect(97,53,10,13);}else{c.fillRect(20,58,26,5);c.fillRect(82,58,26,5);}
 c.fillStyle='#f3dfb5';c.fillRect(55,60,18,6);c.fillStyle='#383b4a';c.fillRect(58,62,12,2);c.fillStyle='#78818a';c.fillRect(17,69,94,3);c.fillStyle='#151f2b';c.fillRect(23,68,11,6);c.fillRect(95,68,11,6);
 if(b.fitted.aero||car.body==='rally'||car.body==='sport'){const level=b.fitted.aero||1;c.fillStyle='#172538';c.fillRect(24,49-level*2,5,10+level*2);c.fillRect(99,49-level*2,5,10+level*2);c.fillRect(10,47-level*2,108,5);c.fillStyle=color;c.fillRect(10,46-level*2,108,3);}
 return canvas;
}
