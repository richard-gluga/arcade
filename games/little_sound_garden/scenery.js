// Illustrated margins leave the centre free for pictures and the replay tile.
const places={
  farm:['#f7e3b8','#b5ce91',
    '<path d="M22 154V72L89 30l68 42v82" fill="#d98973"/><path d="M10 77l79-54 80 54" fill="none" stroke="#98654e" stroke-width="12"/><path d="M61 154v-53h56v53M61 101l56 53m0-53-56 53" fill="#bd7062" stroke="#fff5d8" stroke-width="6"/><circle cx="89" cy="66" r="13" fill="#ffdf9d"/>',
    '<path d="M84 158l12-97h20l12 97" fill="#c19572"/><g class="windmill" fill="#fef9e7"><path d="M106 66L28 48l6-21 72 39 18-65 21 8-39 57 77 19-9 21-68-40-21 73-18-8Z"/><circle cx="106" cy="66" r="9" fill="#af7854"/></g>'],
  sea:['#bde4ee','#95d3cf',
    '<path d="M80 161Q97 104 74 37M85 97Q51 103 36 66M89 121q45-3 48-51M126 104q32 0 37-38" fill="none" stroke="#ec9c89" stroke-width="20" stroke-linecap="round"/>',
    '<path d="M50 156C5 68 84 75 61 19q80 50-11 137M86 159q-1-86 70-111-16 79-70 111" fill="#61b6a6"/><g class="floating" fill="#e9fcff" stroke="#77c7d6" stroke-width="3"><circle cx="98" cy="28" r="12"/><circle cx="130" cy="8" r="6"/><circle cx="122" cy="55" r="7"/></g>'],
  safari:['#ffe2ae','#e7be75',
    '<path d="M66 163L81 90 41 58l51 19 49-42-36 57 1 71" fill="#a17857"/><path d="M18 69C-7 39 37 18 63 29c22-39 99-23 91 5 57-7 48 50-12 35-33 10-86 13-124 0" fill="#92aa70"/>',
    '<circle class="floating" cx="105" cy="74" r="58" fill="#f4ae59"/><path d="M0 160Q63 74 128 119q26-28 72-29v70" fill="#c29965"/>'],
  space:['#dcdaf6','#a8b0dd',
    '<g class="floating"><circle cx="90" cy="84" r="54" fill="#b5a4d4"/><ellipse cx="90" cy="84" rx="88" ry="17" fill="none" stroke="#f3bc7b" stroke-width="12" transform="rotate(-23 90 84)"/></g>',
    '<path class="floating" d="M49 26l8 29 30 8-30 7-8 30-8-30-31-7 31-8ZM143 79l10 33 33 7-33 9-10 32-7-32-34-9 34-7Z" fill="#efb95c"/><circle cx="144" cy="41" r="14" fill="#b4a0d1"/>'],
  beach:['#ccecf4','#efd29e',
    '<path d="M98 50L76 159" stroke="#a38561" stroke-width="9"/><path d="M8 63Q96-54 188 96Z" fill="#ea8e7b"/><path d="M54 71Q89 13 110 23q26 3 31 64Z" fill="#fff6dd"/>',
    '<g class="floating"><path d="M85 15v93H20ZM97 31v77h64Z" fill="#fff6de"/><path d="M4 114h179l-36 37H38Z" fill="#cf8369"/></g><path d="M0 146q26-14 52 0t52 0t52 0t52 0v25H0" fill="#80c6d2"/>'],
  home:['#f2d9cb','#dabb97',
    '<rect x="21" y="10" width="135" height="131" rx="18" fill="#bee1ee" stroke="#fff" stroke-width="10"/><circle cx="125" cy="45" r="16" fill="#f5cb77"/><path d="M88 9v130M20 79h136" stroke="#fff" stroke-width="9"/>',
    '<g class="floating" fill="#8fb686"><path d="M112 111Q32 115 29 49q73 4 83 62M105 102Q71 47 114 4q41 57-9 98M110 109q12-57 73-56-21 50-73 56"/></g><path d="M56 102h102l-21 58H74Z" fill="#cf8b72"/>'],
};
export function scenery(world){
  const [sky,land,left,right]=places[world];
  const side=art=>`<svg viewBox="0 0 200 174">${art}</svg>`;
  return `<div class="horizon" style="--sky:${sky};--land:${land}">${side(left)}${side(right)}</div>`;
}
