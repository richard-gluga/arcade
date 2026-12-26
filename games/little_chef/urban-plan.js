// Architecture only: saved coordinates, venue footprints and street routes stay fixed.
import {NEW_DISTRICTS} from './districts.js';
const reserved=new Set(['0,0','2,0','3,0','4,0','5,0','1,1','6,1','2,2','3,2','4,2','5,3','0,4','2,4','6,4']);
for(const p of NEW_DISTRICTS)reserved.add(`${Math.floor((p.x-300)/800)},${Math.floor((p.y-850)/720)}`);
// A central business spine, station clusters and a gradual transition to the coast.
const zones=['.D.....TTM','MMTMTTTTTM','MT..MTT.MT','MMMTMTMMTM','.M.MMM.MTM','...MMMM...','..........','..........'];
const lots=[[135,97,205,148],[421,82,210,128],[128,357,190,136],[422,353,218,145]];
const districtShops={'1,0':['NORTH & CO.','THE DAILY','COFFEE CLUB','MORROW BANK'],'0,1':['MAPLE COLLEGE','BOOK NOOK','CAMPUS CAFE','THE LIBRARY'],'3,1':['JUNIPER STUDIO','RECORD SHOP','THEATRE','ART SUPPLY']};
export function urbanBlock(col,row){
 const zone=zones[row]?.[col];if(!zone||zone==='.'||reserved.has(`${col},${row}`))return null;
 const seed=row*10+col,high=zone==='D'||zone==='T';
 const footprints=col===1&&row===0?[[135,97,205,148],[421,82,210,128],[276,70,65,95],[276,190,65,105]]:lots;
 const buildings=footprints.map(([x,z,w,d],i)=>{
  const floors=zone==='D'?[23,18,7,10][i]:high?(i<2?12+(seed+i*5)%8:6+(seed+i*3)%6):4+(seed+i*2)%4;
  const style=high&&i<2?(seed+i)%2?'glass':'crown':(seed+i)%3===0?'terrace':'brick';
  return {x:300+col*800+x,z:340+row*720+z,w,d,floors,height:58+floors*34,style,seed:seed*4+i,name:districtShops[`${col},${row}`]?.[i]};
 });
 return {col,row,zone,buildings};
}
export const URBAN_BLOCKS=Array.from({length:80},(_,i)=>urbanBlock(i%10,Math.floor(i/10))).filter(Boolean);
export const CITY_BUILDINGS=URBAN_BLOCKS.flatMap(b=>b.buildings);
export function drawUrbanPlan(c,col,row){
 const block=urbanBlock(col,row);if(!block)return false;
 c.save();c.fillStyle='#c9c7b5';c.fillRect(300+col*800,340+row*720,560,480);
 for(const b of block.buildings){const x=b.x-b.w/2,z=b.z-b.d/2,lift=Math.min(36,b.floors*2);
  c.fillStyle='#364c5338';c.fillRect(x+12,z+12,b.w+lift,b.d+lift);
  c.fillStyle=b.style==='glass'?'#507d8d':b.style==='crown'?'#acb7ac':b.style==='brick'?'#aa7964':'#d2bf98';c.fillRect(x,z,b.w,b.d);
  c.fillStyle='#dfd9c5';c.fillRect(x+7,z+7,b.w-14,b.d-14);c.fillStyle='#718984';c.fillRect(x+15,z+15,b.w-30,b.d-30);
  c.fillStyle='#b7c1b5';for(let j=0;j<3;j++)c.fillRect(x+25+j*34,z+24,23,16);
  c.fillStyle='#4d7759';c.fillRect(x+18,z+b.d-32,b.w-36,13);
  c.textAlign='center';c.textBaseline='middle';c.font='bold 18px sans-serif';c.fillStyle='#f5e6c3';c.fillText(`${b.floors}F`,b.x,b.z+12);
 }c.restore();return true;
}
