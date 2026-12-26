import * as THREE from './vendor/three.module.min.js';
import {MAPS} from './catalog.js';

export const ISLAND_OUTLINE = [[-6.65,-3.65],[-5.95,-4.48],[-4.4,-4.58],[-3.2,-4.44],[-1.3,-4.57],[.2,-4.49],[2.5,-4.57],[4.3,-4.42],[5.85,-4.5],[6.63,-3.63],[6.52,-1.8],[6.67,-.4],[6.52,1.2],[6.62,3.62],[5.8,4.47],[4.1,4.58],[2.7,4.46],[1,4.57],[-.9,4.48],[-2.7,4.58],[-4.7,4.47],[-5.85,4.51],[-6.62,3.62],[-6.5,1.7],[-6.64,-.5]];
export function cliffGeometry() {
  const positions=[],uvs=[],indices=[],n=ISLAND_OUTLINE.length;
  const layers=[[-.26,1.006],[-1.10,1.01],[-1.85,.96],[-2.45,.72],[-2.85,.38]];
  const lengths=[0];for(let i=1;i<=n;i++){const a=ISLAND_OUTLINE[i-1],b=ISLAND_OUTLINE[i%n];lengths.push(lengths[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1]));}
  for(let layer=0;layer<layers.length;layer++)for(let i=0;i<=n;i++){
    const[x,z]=ISLAND_OUTLINE[i%n],[y,scale]=layers[layer],jag=layer?Math.sin(i*7.31+layer)*.11:0;
    positions.push(x*scale,y+jag,z*scale);uvs.push(lengths[i]/lengths[n]*5,1-layer/(layers.length-1));
    if(layer<layers.length-1&&i<n){const a=layer*(n+1)+i,b=a+n+1;indices.push(a,b,a+1,a+1,b,b+1);}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();return g;
}

export function waterfallTexture() {
  const canvas=document.createElement('canvas');canvas.width=128;canvas.height=256;const c=canvas.getContext('2d');
  const gradient=c.createLinearGradient(0,0,128,0);gradient.addColorStop(0,'#64b9c000');gradient.addColorStop(.2,'#71cbd488');gradient.addColorStop(.48,'#ddf5eecc');gradient.addColorStop(.7,'#7dd6dfaa');gradient.addColorStop(1,'#64b9c000');c.fillStyle=gradient;c.fillRect(0,0,128,256);
  for(let i=0;i<35;i++){const x=(i*43)%128,y=(i*73)%256;c.fillStyle=i%3?'#deffff45':'#3b939933';c.fillRect(x,y,1+i%3,22+i%31);}
  const texture=new THREE.CanvasTexture(canvas);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.colorSpace=THREE.SRGBColorSpace;return texture;
}

// Seeded pigment, moss and route wear are visual only. Painting once per biome
// avoids hundreds of terrain meshes and keeps the surface sharp when zooming.
export function terrainTexture(id, renderer) {
  const palettes = {
    verdant: ['#3f6243', '#789750', '#a5a471', '#273f37'],
    ember: ['#51413c', '#75513e', '#a07148', '#2c2b35'],
    glacier: ['#9cbcc7', '#d1e2de', '#e4e9df', '#678eaa'],
    tempest: ['#34645b', '#638b64', '#99a594', '#203f47'],
    dunes: ['#bb965e', '#d6b575', '#e1c691', '#8d6946'],
    hollow: ['#493b59', '#71617d', '#968896', '#29283d'],
    coral: ['#598e7b', '#93b992', '#c7c6a1', '#326469'],
    clockwork: ['#5b6259', '#8e8866', '#afa07c', '#3d4550'],
    astral: ['#454763', '#6a6986', '#a2a0b5', '#272f4b'],
  };
  const p = palettes[id], canvas = document.createElement('canvas');
  canvas.width = 1040; canvas.height = 720;
  const c = canvas.getContext('2d'); let seed = 861;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  c.fillStyle = p[0]; c.fillRect(0, 0, 1040, 720);
  for (let i = 0; i < 440; i++) {
    const x = random() * 1040, y = random() * 720, radius = 12 + random() * 80;
    const glow = c.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, p[i % 3 === 0 ? 3 : 1] + '70'); glow.addColorStop(1, p[0] + '00');
    c.fillStyle = glow; c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  c.lineJoin = 'round'; c.lineCap = 'round';
  const path = () => {c.beginPath(); MAPS[id].path.forEach(([x, z], i) => c[i ? 'lineTo' : 'moveTo']((x + 6.5) * 80, (4.5 - z) * 80));};
  path(); c.strokeStyle = p[3] + '88'; c.lineWidth = 85; c.stroke();
  path(); c.strokeStyle = p[2] + '77'; c.lineWidth = 70; c.stroke();
  for (let i = 0; i < 24000; i++) {
    const x = random() * 1040, y = random() * 720;
    c.fillStyle = p[i % 4] + (i % 3 === 0 ? '65' : '30');
    c.fillRect(x, y, .6 + random() * 3, .6 + random() * 2);
  }
  // Exposed irregular stone seams, tiny leaf litter and clustered wildflowers.
  for (let i = 0; i < 250; i++) {
    const x = random() * 1040, y = random() * 720;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6, y - 3); c.lineTo(x + 15, y + 1);
    c.strokeStyle = p[3] + '80'; c.lineWidth = .7; c.stroke();
    if (i % 3) { c.fillStyle = p[2] + 'b0'; c.fillRect(x + 3, y + 3, 1.6, 1.6); }
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.repeat.set(1 / 13, 1 / 9); texture.offset.set(.5, .5);
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return texture;
}

export function softTexture(kind) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  if (kind === 'shadow') {g.addColorStop(0, '#06110df0'); g.addColorStop(.35, '#06110da0'); g.addColorStop(1, '#06110d00');}
  else if (kind === 'smoke') {g.addColorStop(0, '#ffffff90'); g.addColorStop(.45, '#ffffff60'); g.addColorStop(1, '#ffffff00');}
  else {g.addColorStop(0, '#ffffff'); g.addColorStop(.08, '#ffffff'); g.addColorStop(.28, '#ffffff90'); g.addColorStop(1, '#ffffff00');}
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  if (kind === 'spark') {
    c.translate(64, 64); c.fillStyle = '#ffffff'; c.beginPath();
    for (let i = 0; i < 8; i++) {const a = i * Math.PI / 4, r = i % 2 ? 5 : 50; c.lineTo(Math.cos(a) * r, Math.sin(a) * r);}
    c.closePath(); c.fill();
  }
  return new THREE.CanvasTexture(canvas);
}
