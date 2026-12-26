import engine from './vendor/engine.js';
const {ai}=engine;
self.onmessage=({data})=>{
  const {id,fen,level}=data;
  try{const result=ai(fen,{level});const [from,to]=Object.entries(result.move)[0]||[];self.postMessage({id,fen,move:from&&to?{from:from.toLowerCase(),to:to.toLowerCase(),promotion:'q'}:null});}
  catch(error){self.postMessage({id,fen,error:String(error.message||error)});}
};
