import {FILES,PIECES} from './catalog.js';

// Fixed SVG silhouettes keep piece recognition independent of fonts and world skins.
const shapes={
 p:'<circle cx="24" cy="12" r="6"/><path d="M20 18h8l-2 5c0 7 3 9 6 12H16c3-3 6-5 6-12z"/><path d="M15 35h18v4H15zM12 39h24v4H12z"/>',
 r:'<path d="M13 5h6v6h4V5h3v6h4V5h6v13l-5 4v12H18V22l-5-4z"/><path d="M16 18h17M17 34h15v5H17zM12 39h25v4H12z"/>',
 n:'<path d="M13 35c0-8 4-11 10-14l-5-1-7 4-4-6 8-10 4-1 1-5 6 5c10 2 14 10 12 28z"/><path d="m15 10 6 3-4 6M28 12c4 7 4 15-2 22" fill="none"/><circle cx="19" cy="13" r="1.5" class="piece-detail" stroke="none"/><path d="M12 35h26v4H12zM10 39h30v4H10z"/>',
 b:'<path d="M24 4c-4 5-10 9-10 15 0 5 5 7 10 7s10-2 10-7c0-6-6-10-10-15z"/><path d="m26 11-6 9" fill="none" stroke-width="3"/><path d="M19 26h10l-2 4 5 5H16l5-5zM15 35h18v4H15zM11 39h26v4H11z"/>',
 q:'<path d="m11 13 7 9 6-13 6 13 7-9-5 19H16z"/><circle cx="10" cy="10" r="3"/><circle cx="24" cy="6" r="3"/><circle cx="38" cy="10" r="3"/><path d="M16 29h16v5H16zM15 34h18v5H15zM11 39h26v4H11z"/>',
 k:'<path d="M22 3h4v5h5v4h-5v5h-4v-5h-5V8h5z"/><path d="M24 20c-7-10-17-4-13 4l6 9h14l6-9c4-8-6-14-13-4z"/><path d="M24 19v12M16 33h16v6H16zM12 39h24v4H12z"/>',
};
export const squareOrder=(orientation='w')=>Array.from({length:64},(_,i)=>orientation==='b'?FILES[7-i%8]+(Math.floor(i/8)+1):FILES[i%8]+(8-Math.floor(i/8)));
export const pieceSVG=(type,color)=>`<svg class="standard-piece ${color==='w'?'white-piece':'black-piece'}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${shapes[type]||''}</g></svg>`;

export class ClassicBoard{
 constructor(element,{onSquare=()=>{},onInspect=()=>{},onCancel=()=>{}}={}){
  this.element=element;this.onSquare=onSquare;this.onInspect=onInspect;this.onCancel=onCancel;this.orientation='w';this.focusSquare='e2';this.disabled=true;this.cells=new Map();
  element.setAttribute('role','grid');element.setAttribute('aria-label','Standard 2D chessboard');element.setAttribute('aria-rowcount','8');element.setAttribute('aria-colcount','8');
  for(const square of squareOrder()){
   const cell=document.createElement('button');cell.type='button';cell.dataset.square=square;cell.className='classic-square '+((FILES.indexOf(square[0])+Number(square[1]))%2?'dark-square':'light-square');cell.setAttribute('role','gridcell');cell.tabIndex=square===this.focusSquare?0:-1;
   const icon=document.createElement('span');icon.className='classic-piece';cell.append(icon);
   const coord=document.createElement('span');coord.className='classic-coordinate';coord.setAttribute('aria-hidden','true');cell.append(coord);
   cell.addEventListener('click',()=>{this.focus(square);if(!this.disabled)this.onSquare(square);});
   cell.addEventListener('focus',()=>{this.focusSquare=square;for(const [sq,b]of this.cells)b.tabIndex=sq===square?0:-1;this.onInspect(square);});
   cell.addEventListener('keydown',event=>this.key(event,square));
   this.cells.set(square,cell);
  }
  this.arrange();
 }
 arrange(){
  const hadFocus=this.element.contains(document.activeElement),order=squareOrder(this.orientation),rows=[];
  for(let i=0;i<8;i++){
   const row=document.createElement('div');row.className='classic-row';row.setAttribute('role','row');row.setAttribute('aria-rowindex',String(i+1));
   for(let j=0;j<8;j++){const sq=order[i*8+j],cell=this.cells.get(sq);cell.setAttribute('aria-colindex',String(j+1));cell.querySelector('.classic-coordinate').textContent=j===0||i===7?sq:'';row.append(cell);}rows.push(row);
  }
  this.element.replaceChildren(...rows);this.element.dataset.orientation=this.orientation;if(hadFocus)this.focus(this.focusSquare);
 }
 setOrientation(value){if(this.orientation===value)return;this.orientation=value;this.arrange();}
 focus(square){this.cells.get(square)?.focus({preventScroll:true});}
 key(event,square){
  const directions={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]},direction=directions[event.key];
  if(direction){event.preventDefault();const order=squareOrder(this.orientation),index=order.indexOf(square),row=Math.max(0,Math.min(7,Math.floor(index/8)+direction[0])),col=Math.max(0,Math.min(7,index%8+direction[1]));this.focus(order[row*8+col]);}
  else if(event.key==='Enter'||event.code==='Space'){event.preventDefault();if(!this.disabled)this.onSquare(square);}
  else if(event.key==='Escape'){event.preventDefault();this.onCancel();}
 }
 render({board,selected,moves=[],check,lastMove,disabled,busy=false}){
  this.disabled=disabled;this.element.setAttribute('aria-busy',String(busy));this.element.dataset.disabled=String(disabled);
  const pieces=new Map(board.map(p=>[p.square,p])),targets=new Set(moves.map(m=>m.to)),captures=new Set(moves.filter(m=>m.captured).map(m=>m.to));
  for(const [square,cell]of this.cells){
   const piece=pieces.get(square),identity=piece?piece.color+piece.type:'',legal=targets.has(square);
   if(cell.dataset.piece!==identity){cell.dataset.piece=identity;cell.querySelector('.classic-piece').innerHTML=piece?pieceSVG(piece.type,piece.color):'';}
   cell.classList.toggle('selected',square===selected);cell.classList.toggle('legal-move',legal);cell.classList.toggle('capture-target',captures.has(square));cell.classList.toggle('in-check',square===check);cell.classList.toggle('last-move',square===lastMove?.from||square===lastMove?.to);
   cell.setAttribute('aria-selected',String(square===selected));cell.setAttribute('aria-disabled',String(disabled));
   cell.setAttribute('aria-label',`${square}, ${piece?(piece.color==='w'?'White':'Black')+' '+PIECES[piece.type].role.toLowerCase():'empty'}${square===check?', in check':''}${legal?', legal destination':''}`);
  }
 }
}
