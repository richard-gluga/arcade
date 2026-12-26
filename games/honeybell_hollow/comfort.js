const KEY='honeybell:comfort:v1';
export class Comfort {
  constructor(){
    this.prefs={motion:'system',shake:true,vibration:false};
    try{const saved=JSON.parse(localStorage.getItem(KEY));if(['system','reduced','full'].includes(saved?.motion))this.prefs.motion=saved.motion;for(const key of ['shake','vibration'])if(typeof saved?.[key]==='boolean')this.prefs[key]=saved[key];}catch{}
  }
  get reduced(){return this.prefs.motion==='reduced'||this.prefs.motion==='system'&&matchMedia('(prefers-reduced-motion: reduce)').matches;}
  set(key,value){if(key==='motion'&&!['system','reduced','full'].includes(value)||key!=='motion'&&!['shake','vibration'].includes(key))return;this.prefs[key]=key==='motion'?value:!!value;try{localStorage.setItem(KEY,JSON.stringify(this.prefs));}catch{}}
}
