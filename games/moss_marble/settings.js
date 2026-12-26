import {themeFor} from './themes.js';
export function readSettings(raw,reduced=false){
 let value;try{value=JSON.parse(raw||'{}');}catch{value={};}
 if(!value||typeof value!=='object'||Array.isArray(value))value={};
 return{music:typeof value.music==='boolean'?value.music:true,effects:typeof value.effects==='boolean'?value.effects:true,volume:typeof value.volume==='number'&&Number.isFinite(value.volume)?Math.max(0,Math.min(1,value.volume)):.55,sound:typeof value.sound==='boolean'?value.sound:true,reduced:typeof value.reduced==='boolean'?value.reduced:reduced,battles:typeof value.battles==='boolean'?value.battles:true,symbols:typeof value.symbols==='boolean'?value.symbols:true,theme:themeFor(value.theme).id};
}
