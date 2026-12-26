// A lock is a sequence, a set of coupled switches, a route through a grid,
// a mixed-up set of strips, or a cipher wheel. Puzzles remain playable without sound.
export const puzzles = {
  1:['circuit','Crossed wires','Light all five brass contacts. Each bell also changes its immediate neighbours.','01010','Press the two outside bells and the centre bell.'],
  5:['keys','A four-digit lock','The cook left the combination in her recipe book. The room was sealed in 1928.','8291','Read 1928 from right to left.',2],
  6:['wheel','Breath on glass','The letters have slipped round the alphabet. A scratched key reads D = A. Restore the word to read the rest.','PDUFK','Turn three steps back to make MARCH.'],
  7:['order','The sisters','The plaque has come apart at the seams. Arrange these pieces into a dedication.','To Ada|who sang|and Nell|who wrote','Begin with the singer. End with the writer.'],
  9:['route','Slip the moorings','Guide the boat from the diamond to the flag. Pass through every open channel exactly once.','...###..........','Go right twice, down, right, down. Then sweep left across the third row.'],
  12:['keys','The sisters’ call','The organ has a missing stop. Find it in the boat, then play the sisters’ call.','EGDA','The younger sister plays E G. Follow with D A.',9],
  14:['circuit','The coffin bolts','Free all five bolts. The two neighbours of each bolt turn with it.','10001','Turn the middle bolt.'],
  15:['order','The torn register','Rebuild the entry in chronological order.','11 June • last rehearsal|12 June • search of lake|13 June • inquest|14 June • burial','Start on 11 June and end on the 14th.'],
  16:['keys','The telegraph','The station code is • –   – • •   • – . Decode the three letters, using the brass chart. A = • –  /  D = – • •  /  E = •  /  G = – – •','ADA','The telegram is addressed to the singer.'],
  18:['order','Tickets, please','Sort the luggage labels by departure time. Midnight comes after the evening departure.','London 11:49 pm|Harrow 12:03 am|Vale 12:12 am|Orpheum 12:18 am','Take London first, then Harrow.'],
  20:['keys','The luggage punches','Slide the hatbox key into the lock. Copy the three letters punched into the tickets.','BAG','Punch B, then A, then G.',18],
  23:['circuit','The runaway coach','Raise every coupling before pulling the brake. Each lever changes its neighbours too.','00100','Start with the outermost lever at each end.'],
  24:['keys','The signal harp','Number the strings from the left. Pluck the third, then the first, then the fourth.','314','Play 3, 1, 4.'],
  25:['order','The stage manager’s cues','Restore the cue sheet. The instructions are behind the painted moon.','Raise moon|Strike bell|Drop curtain|Kill lights','Moon, bell, curtain, lights.',27],
  28:['wheel','A private pressing','The cylinder is labelled in code. The maker’s name is hidden beneath it. Each G on the label means B.','SJQQ','Shift back five letters to reveal NELL.'],
  29:['order','The last rehearsal','Sort the surviving frames by film edge number, earliest first.','Frame 093 • Ada enters|Frame 107 • Nell recoils|Frame 118 • White sleeve|Frame 121 • Floor gives way','Read the frame numbers from low to high.'],
  30:['circuit','The patch bay','Light every valve. The switches on either side of the one you touch will change too.','01110','Press the first, third and fourth valves once each.'],
  32:['wheel','Printer’s cipher','The type is shifted. A test block marked F prints as B. Find the word for what was stolen.','VMKLXW','Shift back four letters to read RIGHTS.'],
  34:['route','Trace the cable','Follow every stretch of live cable once. Finish at the transmitter.','..##.....#......','Go right, down, left, then down twice. Work along the bottom before visiting the centre.'],
  36:['keys','The lark’s key','Follow the three coloured routes on the map. Use amber, then green, then blue.','814','The three routes read 8, 1, 4.',34,35],
  38:['circuit','On the air','Tune all five valves to the live channel. Neighbouring valves switch together.','10101','Turn the first three valves once each.'],
  39:['order','Before he gets away','Put the events from Nell’s last night in order.','Boat signalled|Demand for signature|Catch released|Crate lowered','Reed received the signal before rehearsal began.'],
};
export function flip(pattern,index) {
  return [...pattern].map((x,i)=>Math.abs(i-index)<=1 ? (x==='1'?'0':'1'):x).join('');
}
export const shift = (text,n) => [...text].map(c=>String.fromCharCode(65+(c.charCodeAt(0)-65+n+26)%26)).join('');
export const adjacent = (i,j) => Math.abs(i-j)===4 || (Math.floor(i/4)===Math.floor(j/4) && Math.abs(i-j)===1);
export function routeValid(path,grid) {
  return path[0]===0 && path.at(-1)===15 && new Set(path).size===path.length &&
    path.length===grid.replaceAll('#','').length && path.every((n,i)=>grid[n]==='.' && (!i || adjacent(path[i-1],n)));
}
