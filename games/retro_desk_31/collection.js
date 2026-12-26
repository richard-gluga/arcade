// Reference titles also work as aliases in File > Run.
export const volumes = [
  [
    ['suits', 'Suit Parade', 'Cruel', '♠', 'Build four suits with unlimited redeals'],
    ['fairway', 'Fairway Cards', 'Golf', '♣', 'Clear the seven fairways'],
    ['mines', 'Minesweeper', 'Minesweeper', '', 'Survey the field and flag every mine'],
    ['marbles', 'Last Marble', 'Pegged', '•', 'Jump the marbles down to one'],
    ['lantern', 'Lantern Tiles', 'Taipei', '◆', 'Find pairs at the exposed edges'],
    ['kiln', 'Glassworks', 'Block Stack', '▟', 'Stack falling glass and fuse rows'],
    ['cube', 'Triple Decker', 'TicTactics', 'X', 'Line up three marks through layers'],
  ],
  [
    ['freecell', 'FreeCell', 'FreeCell', '', 'Sort a deck using four open cells'],
    ['postcard', 'Postcards', 'Jigsawed', '☀', 'Piece together a coastal scene'],
    ['pipes', 'Water Works', 'Pipe Dream', '╬', 'Turn pipes to connect the reservoirs'],
    ['ribbon', 'Ribbon Dash', 'Rattler Race', 'S', 'Race a rival to the fruit'],
    ['crates', 'Crate Escape', 'Rodent’s Revenge', '▦', 'Box in the patrol drones'],
    ['mosaic', 'Mosaic', 'Stones', '✦', 'Match two traits at each edge'],
    ['thirteen', 'Lucky 13', 'Tut’s Tomb', '13', 'Pair cards to clear the pyramid'],
  ],
  [
    ['links', 'Island Links', 'Fuji Golf', '⚑', 'Play a nine-hole island course'],
    ['freight', 'Heavy Freight', 'Klotski', '▥', 'Slide the red crate to the dock'],
    ['bloom', 'Bloom', 'Life Genesis', '✿', 'Grow a colony in a living garden'],
    ['slalom', 'Snowline', 'SkiFree', '▲', 'Ski through gates and over jumps'],
    ['edges', 'Four Corners', 'TetraVex', '4', 'Align the numbers on every seam'],
    ['summit', 'Sunset Peaks', 'TriPeaks', '♥', 'Climb all three peaks of cards'],
    ['anagram', 'Letter Sprint', 'WordZap', 'A', 'Outspell the clock with seven letters'],
  ],
  [
    ['chess', 'Parlor Chess', 'Chess', '♞', 'Play White against the computer'],
    ['vault', 'Key Courier', 'Chip’s Challenge', '⚿', 'Collect keys and open the airlock'],
    ['twentyone', 'Club 21', 'Dr. Black Jack', '21', 'Beat the dealer without going bust'],
    ['totals', 'Target Sums', 'Go Figure!', '+', 'Use four numbers to make the target'],
    ['divide', 'Ball Corral', 'JezzBall', '◒', 'Build walls to trap bouncing balls'],
    ['valve', 'Split Current', 'Maxwell’s Maniac', '⇄', 'Sort hot and cold particles'],
    ['drop', 'Token Drop', 'Tic Tac Drop', '●', 'Drop four in a row before your rival'],
  ],
];
export const entries = volumes.flat();
export const packNames = Object.fromEntries(entries.map(([id, name]) => [id, name]));
export const packCommands = Object.fromEntries(
  entries.map(([id, , ref]) => [ref.toLowerCase().replace(/[^a-z0-9]/g, ''), id]),
);
