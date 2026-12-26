const KEY='orbital-bastion:graphics:v1';
export class Graphics {
 constructor(){
  this.settings={quality:'auto',motion:true};
  try{const saved=JSON.parse(localStorage.getItem(KEY));if(['auto','high','performance'].includes(saved?.quality))this.settings.quality=saved.quality;if(typeof saved?.motion==='boolean')this.settings.motion=saved.motion;}catch{}
  this.reduced=matchMedia('(prefers-reduced-motion: reduce)');
 }
 set(key,value){if(key==='quality'&&['auto','high','performance'].includes(value)||key==='motion'&&typeof value==='boolean'){this.settings[key]=value;try{localStorage.setItem(KEY,JSON.stringify(this.settings));}catch{}}}
 get motion(){return this.settings.motion&&!this.reduced.matches;}
 get compact(){return this.settings.quality==='performance'||this.settings.quality==='auto'&&(innerWidth<760||innerHeight<480);}
 get particles(){return this.compact?220:this.settings.quality==='high'?850:600;}
 get density(){return Math.min(devicePixelRatio||1,this.settings.quality==='performance'?1:this.compact?1.5:2);}
}
