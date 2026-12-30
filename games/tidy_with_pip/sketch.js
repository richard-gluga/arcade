// The drawing uses a 400 by 200 page in both orientations.
export function stroke(a,[id,x,y,...more]) {
  const colors=['#287fe8','#a55bd7','#37b663','#ed3c53'];
  const c=a.c;
  c.strokeStyle=c.fillStyle=colors[id];
  c.lineWidth=id===1||id===2 ? 15:8;
  c.beginPath();
  c.moveTo(x,y);
  if (!more.length) return a.oval(x,y,c.lineWidth/2,c.lineWidth/2,c.fillStyle);
  for(let i=0;i<more.length;i+=2) c.lineTo(more[i],more[i+1]);
  c.stroke();
}
