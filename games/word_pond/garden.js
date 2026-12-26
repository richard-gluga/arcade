// Both the pond and the picture book are views of the existing saved score.
// Replaying a save, skipping a word and opening the book never grant anything.
export const flowers = ['lotus', 'daisy', 'violet', 'sunflower'];
export const friends = [
  'butterfly', 'bee', 'snail', 'ladybug', 'turtle', 'bird',
  'caterpillar', 'bunny', 'squirrel', 'dragonfly', 'hedgehog', 'otter',
];
export const rowSize = 5;

function collection(items, total) {
  const sets = Math.floor(total / items.length);
  return items.map((name, index) => ({name, count: sets + Number(index < total % items.length)}));
}

export function garden(stars, celebrating = false) {
  const total = Math.floor(stars / rowSize);
  const full = celebrating && stars > 0 && stars % rowSize === 0;
  const filled = full ? rowSize : stars % rowSize;
  return {
    filled, full, total,
    latest: total ? friends[(total - 1) % friends.length] : null,
    pads: Array.from({length: rowSize}, (_, i) =>
      i < filled ? flowers[(stars - filled + i) % flowers.length] : null),
    blooms: collection(flowers, stars),
    visitors: collection(friends, total),
  };
}

// Each illustration occupies one cell of a square 4 × 4 sprite sheet.
export function sticker(name) {
  const index = [...flowers, ...friends].indexOf(name);
  const el = document.createElement('span');
  el.className = 'sticker';
  el.style.backgroundPosition = (index % 4 * 100 / 3) + '% ' + (Math.floor(index / 4) * 100 / 3) + '%';
  el.setAttribute('aria-hidden', 'true');
  return el;
}

export function grow(patch, progress, celebrating) {
  patch.setAttribute('aria-label', progress.filled + ' of ' + rowSize + ' flowers for a pond friend');
  patch.replaceChildren(...progress.pads.map((flower, i) => {
    const pad = document.createElement('div');
    pad.className = 'pad';
    if (flower) {
      pad.append(sticker(flower));
      if (celebrating && i === progress.filled - 1) pad.classList.add('bloom');
    } else {
      if (i === progress.filled) pad.classList.add('next');
      if (i === rowSize - 1) pad.append(document.getElementById('present').content.cloneNode(true));
    }
    return pad;
  }));
}

export function fillBook(container, items) {
  container.replaceChildren(...items.map(({name, count}) => {
    const cell = document.createElement('li');
    cell.setAttribute('aria-label', name + (count ? ', ' + count : ', waiting to be found'));
    cell.className = !count ? 'waiting' : count > 1 ? 'gold' : 'found';
    cell.append(sticker(name));
    if (count) {
      const badge = document.createElement('span');
      badge.className = 'count';
      badge.textContent = count;
      cell.append(badge);
    }
    return cell;
  }));
}
