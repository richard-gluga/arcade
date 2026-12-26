// The same painted character atlas supplies both the selector and the arena.
export function portrait(c){return `<span class="portrait" style="--portrait:url('./assets/art/${c.id}.webp')" aria-hidden="true"></span>`;}
export function powerupIcon(index){return `<span class="item-art" style="--item-x:${index%4*100/3}%;--item-y:${index<4?0:100}%" aria-hidden="true"></span>`;}
