import {art,metal,cut,light,vent} from './render-art.js';
import {HULL_TYPES} from './orbital-hull.js';

// Sixteen connection masks, shared by every truss. Transparent space between
// beams stays transparent; no hidden full deck or engine underneath it.
export function scaffoldArt(mask){return art.get('scaffold:'+mask,76,c=>{
 for(const [bit,angle]of [[1,0],[2,Math.PI/2],[4,Math.PI],[8,-Math.PI/2]])if(mask&bit){
  c.save();c.rotate(angle);
  for(const x of [-10,7]){metal(c,cut(x,-29,3,29,1),{top:'#d3b681',mid:'#766c57',bottom:'#293746',depth:2});c.fillStyle='#f2d59c';c.fillRect(x+.4,-28,.6,26);}
  c.strokeStyle='#171f2b';c.lineWidth=4;c.beginPath();c.moveTo(-7,-27);c.lineTo(7,-15);c.lineTo(-7,-3);c.moveTo(7,-27);c.lineTo(-7,-15);c.lineTo(7,-3);c.stroke();
  c.strokeStyle='#9d937a';c.lineWidth=1.5;c.stroke();
  for(const y of [-26,-14,-2]){c.fillStyle='#56616a';c.fillRect(-11,y,22,2);for(const x of [-9,8]){c.fillStyle='#d4d2bb';c.fillRect(x,y,1,1);}}
  c.strokeStyle='#73c6d888';c.lineWidth=1;c.beginPath();c.moveTo(3,0);c.bezierCurveTo(5,-8,-2,-20,3,-29);c.stroke();c.restore();
 }
 metal(c,cut(-9,-9,18,18,4),{top:'#d7c39c',mid:'#65747d',bottom:'#223441',depth:3});vent(c,-5,-4,10,7);light(c,-2,6,4,1,'#f1bd6e');
});}
export function armoredArt(){return art.get('armored-deck',76,c=>{
 metal(c,cut(-25,-25,50,50,8),{top:'#c2c9de',mid:'#788aa6',bottom:'#293e5b',depth:5,edge:'#e1e6fa'});
 metal(c,cut(-18,-19,36,38,5),{top:'#849ab4',mid:'#3d5672',bottom:'#1c314b',depth:2});
 for(const angle of [0,Math.PI/2,Math.PI,Math.PI*1.5]){c.save();c.rotate(angle);metal(c,[[-18,-23],[18,-23],[14,-18],[-14,-18]],{top:'#d2dae7',mid:'#8a9bb1',bottom:'#465970',depth:1});
  for(const x of [-20,18]){c.fillStyle='#0d1b2a';c.fillRect(x,-17,3,5);c.fillStyle='#c5d3df';c.fillRect(x+.5,-16,1,2);}
  light(c,-5,-22,10,1,'#a8c6ff');c.restore();
 }
 c.strokeStyle='#afc8e855';c.lineWidth=.7;c.strokeRect(-11,-11,22,22);
});}
export function hullIcon(type){const shapes={
 deck:'<path d="M14 10h36l8 8v28l-8 8H14l-8-8V18Z" fill="#63889944"/><path d="M19 16h26l7 7v18l-7 7H19l-7-7V23Z"/><circle cx="32" cy="32" r="10"/><path d="M32 18v8m0 12v8M18 32h8m12 0h8"/>',
 scaffold:'<path d="M15 5v54M49 5v54M10 6h44M10 58h44M12 32h40M17 8l30 24-30 24m30-48L17 32l30 24"/><path d="M27 27h10v10H27Z" fill="currentColor"/>',
 armor:'<path d="m32 4 25 10v22L47 52l-15 9-15-9L7 36V14Z" fill="#aebee333"/><path d="m32 12 17 7v16l-7 11-10 7-10-7-7-11V19Z M22 24h20m-20 8h20m-16 8h12"/>'
 };return `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="${HULL_TYPES[type].color}" stroke-width="2" stroke-linejoin="round">${shapes[type]}</svg>`;}
