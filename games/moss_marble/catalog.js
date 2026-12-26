export const TITLE='Moss & Marble';
export const FILES='abcdefgh';
export const SIDES={w:{name:'The Mossguard',short:'Mossguard',color:0x76ba69,ink:'#aad78b',crest:'✦'},b:{name:'The Moonstone Court',short:'Moonstone',color:0xb391e6,ink:'#c1a7f2',crest:'☾'}};
export const PIECES={
 p:{name:'Sprout Scout',role:'Pawn',glyph:'♟',move:'One step forward; two from home. Captures diagonally.',battle:'A brave little spear jab.',motion:'march'},
 n:{name:'Bramble Rider',role:'Knight',glyph:'♞',move:'Leaps in an L: two squares, then one. Can jump over allies.',battle:'A bounding charge with its woodland mount.',motion:'leap'},
 b:{name:'Grove Sage',role:'Bishop',glyph:'♝',move:'Travels any distance diagonally.',battle:'A spell of swirling forest magic.',motion:'float'},
 r:{name:'Stone Warden',role:'Rook',glyph:'♜',move:'Travels along ranks and files.',battle:'A mighty stomp that shakes the stones.',motion:'stomp'},
 q:{name:'Bloom Queen',role:'Queen',glyph:'♛',move:'Travels along ranks, files, and diagonals.',battle:'A radiant burst of petal magic.',motion:'glide'},
 k:{name:'Elder King',role:'King',glyph:'♚',move:'One square in any direction. Keep your king out of check.',battle:'A royal sword flourish.',motion:'stride'}
};
export const DIFFICULTIES={sprout:{label:'Sprout',level:1,description:'A gentle first adventure'},warden:{label:'Warden',level:2,description:'A thoughtful sparring partner'},sage:{label:'Sage',level:3,description:'A challenge worth a crown'}};
export const squarePosition=square=>({x:(FILES.indexOf(square[0])-3.5)*1.15,z:(3.5-(Number(square[1])-1))*1.15});
export const squareFromPosition=(x,z)=>{const file=Math.floor(x/1.15+4),rank=7-Math.floor(z/1.15+4);return file>=0&&file<8&&rank>=0&&rank<8?FILES[file]+(rank+1):null;};
export function resultOf(chess){if(chess.isCheckmate())return{winner:chess.turn()==='w'?'b':'w',reason:'checkmate'};if(chess.isStalemate())return{winner:null,reason:'stalemate'};if(chess.isThreefoldRepetition())return{winner:null,reason:'repetition'};if(chess.isInsufficientMaterial())return{winner:null,reason:'material'};if(chess.isDrawByFiftyMoves())return{winner:null,reason:'fifty-move'};return null;}
