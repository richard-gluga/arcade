import { proof, essential, readyToAccuse } from './progress.js';

export const rooms = [
  { name: 'The Music Room', art: 'music', description: 'Sir Victor Vale lies across the keys of a grand piano.' },
  { name: 'The Study', art: 'study', description: 'A seascape swings away from the bookshelves to reveal a brass safe.' },
  { name: 'The Conservatory', art: 'garden', description: 'Muddy tracks cross the wet tiles between a potting bench and a fountain.' },
];

// Coordinates are percentages of the full painting, including in the panning phone view.
// The hit areas extend around the small visible sparkles.
export const spots = [
  ['The pianist', 50, 53, 30, 34],
  ['The last toast', 13, 77, 22, 23],
  ['The piano keys', 72, 57, 14, 26],
  ['The gramophone', 90, 42, 17, 36],
  ['The fireplace', 15, 48, 19, 25],
  ['The wall safe', 31, 33, 16, 27],
  ['The telephone', 31, 64, 18, 17],
  ['The ledger', 52, 70, 22, 17],
  ['The photographs', 73, 70, 15, 15],
  ['The grandfather clock', 83, 28, 12, 36],
  ['The potting bench', 13, 55, 24, 38],
  ['The footprints', 47, 75, 18, 28],
  ['The medical bag', 76, 58, 15, 17],
  ['The fountain', 63, 42, 17, 24],
  ['The tea service', 90, 76, 16, 17],
];
export const guests = [
  {
    name: 'Celia Vale', role: 'The widow', emblem: 'a crescent', motive: 'Keep the estate',
    opening: 'What an inconvenient place to die. Now every time I ask for a little music, someone will cry.',
    alibi: 'At ten I was in the hall with the other three. The old darling played the same passage twice. I thought he was showing off.',
    question: 'Were you getting divorced?',
    claim: 'Divorce? What a vulgar little word. I haven’t spoken to a solicitor in years.',
    rebuttal: 'A signed telephone chit. Really, the staff are getting terribly good at their jobs. Yes, I called London. One more day and I’d have lost this house.',
    threat: 'Tomorrow I file for divorce. She keeps the pearls. I keep Blackthorn. I shall enjoy the look on her face.',
    confession: 'I planted every tree here. He was going to give me a suitcase and a train ticket. Do you know what he said when I raised the glass? “To your new life.”',
  },
  {
    name: 'Felix Vale', role: 'The nephew', emblem: 'a crown', motive: 'Bury a forgery',
    opening: 'If this is about my uncle’s last words, they were “Get your feet off the damask.” History may omit them.',
    alibi: 'All four of us at the foot of the stairs. Ten o’clock. Piano through the door, then a queer little hiccup. Just like a needle jumping.',
    question: 'Did you ever sign for Victor?',
    claim: 'I’ve borrowed a bob or two. But I have never signed his name. Not once.',
    rebuttal: 'The bookkeeper kept my apology? Blast. I copied the old boy’s signature on a cheque to settle a card debt. He said he’d have me sent down.',
    threat: 'My nephew has my handwriting down to the last flourish. Scotland Yard gets the forged cheque at breakfast.',
    confession: 'I borrowed his name for a cheque. Then I borrowed his music for an alibi. A week ago I’d have sworn the first was the worst thing I could do.',
  },
  {
    name: 'Iris Bell', role: 'The violinist', emblem: 'a swallow', motive: 'Reclaim a stolen score',
    opening: 'They’ll want something slow at the funeral. He hated slow music. I’m considering a very long adagio.',
    alibi: 'We were together in the hall at ten. I heard his new nocturne through the door. Same wrong note twice, down to the click before it.',
    question: 'Who wrote the nocturne?',
    claim: 'Sir Victor, of course. I’ve never written a bar of music in my life.',
    rebuttal: 'My first draft. Look at the date. He paid for my lessons and took every tune I wrote. Tonight he promised I could have my name back.',
    threat: 'The nocturne goes to print tomorrow under my name alone. Let the girl try to prove she wrote it without her precious manuscript.',
    confession: 'I played him the first four notes and asked him one last time. He said, “A girl like you ought to be grateful.” So I poured. I wanted him to hear my name when he died.',
  },
  {
    name: 'Dr Arun Sen', role: 'The physician', emblem: 'a sun', motive: 'Protect a medical career',
    opening: 'The police want an hour of death. I’ve offered them a chair. It will be a long evening.',
    alibi: 'At ten, the four of us stood in the hall listening. At ten past, I opened the door. I knew at once that we’d been listening to a dead man.',
    question: 'Did the press ever pay you?',
    claim: 'I have never sold a patient’s confidence. You’ll find no newspaper money in my pocket.',
    rebuttal: 'That receipt was meant to burn. I sold one little story about his nerves. He found out, and threatened to see me struck off.',
    threat: 'First thing tomorrow I send the receipt to the Medical Council. Let him explain how my private diagnosis made the front page.',
    confession: 'I thought losing my practice would be the end of me. Then I watched his hand slip from the keys and my first instinct was to save him. Too late.',
  },
];

export const keys = 'CDEFGAB';
export function caseFile(variant) {
  const culprit = [2, 0, 3, 1][variant];
  const notes = ['CAGE', 'FACE', 'DEAF', 'BEAD'][variant];
  const code = [...notes].map(n => keys.indexOf(n) + 1).join('');
  const guest = guests[culprit];
  const evidence = [
    ['A shattered watch', 'Sir Victor’s pocket watch caught between his chest and the piano as he fell. The hands are jammed at 9:42. Four people swear he played an encore at ten.'],
    ['The wine glass', 'An invitation in Victor’s hand reads “One last toast. Music room, 9:40. Come alone.” A trace of blue syrup clings to the wine glass. It smells of burnt sugar.'],
    ['A hidden manuscript', 'A panel beneath the keys springs open. Inside, the original nocturne in Iris Bell’s hand, signed and dated six years ago. A slip reads “Safe • number the white keys from C, starting at 1. Play the same four.”'],
    ['The skipping record', 'A clockwork trip set for 10:00 lowers the needle. Victor’s nocturne begins ' + [...notes].join(' · ') + '. A scratch repeats the same wrong note twice. A brass plate on the piano reads “Echo the opening.”'],
    ['A singed receipt', 'Caught in the grate, a receipt for £50 from the Daily Trumpet. “Exclusive rights to Sir Victor’s medical history.” Signed by Dr Arun Sen.'],
    ['Tomorrow’s announcement', 'Victor rehearsed his toasts in writing. Under “Tonight, 10:15” he has written, “' + guest.threat + '”'],
    ['The London call', 'The switchboard operator kept a chit from this afternoon. “Divorce solicitor, London. Six minutes. Charge to Lady Vale.” Celia signed it herself.'],
    ['The forged cheque', 'A cheque for £800 is pinned to the page. In the margin, “Uncle, forgive me for signing your name. I can win it all back. Felix.”'],
    ['The midnight club', 'In a dinner photograph each guest wears a unique gold pin. Victor has labelled them on the back. Celia wears a crescent, Felix a crown, Iris a swallow and Dr Sen a sun.'],
    ['An empty fitting', 'The clock keeps perfect time, but its detachable alarm is gone. Two fresh screw marks. The brass fitting is just the size of the trip on the gramophone.'],
    ['A tempting poison', 'Foxgloves in full bloom. Every stem is intact. The red smears on the gardener’s shears are sealing wax from yesterday’s seed packets.'],
    ['Borrowed boots', 'A single set of tracks leads from the house to the fountain. The matching rubber boots, still wet, are stuffed with newspaper to fit smaller feet. Anyone could have worn them.'],
    ['The missing vial', 'One empty loop in the doctor’s bag. The label says “Midnight Blue • burnt sugar scent • collapse in two minutes.” A sliver of blue glass is caught in the lining.'],
    ['A pin in the stopper', 'An empty vial of Midnight Blue. Somebody used a gold lapel pin to lever out the cork. The pin snapped off in it. The little emblem is unmistakable — ' + guest.emblem + '.'],
    ['Cold tea for two', 'Two cups of untouched tea, a third saucer full of rain. The sugar bowl is hiding a note. “Meet me here after the announcement. If we’re still speaking.”'],
  ];
  return { culprit, notes, code, evidence };
}

export function objective(s) {
  if (s.phase === 'solved') return ['Read the confession', 'ending'];
  if (readyToAccuse(s)) return ['Name the murderer', 'accuse'];
  if (!s.clues.includes(0)) return ['Examine the body', 'spot:0'];
  if (!s.clues.includes(1)) return ['Inspect the last toast', 'spot:1'];
  if (!s.clues.includes(3)) return ['Play the gramophone', 'spot:3'];
  if (!s.clues.includes(2)) return ['Unlock the piano', 'spot:2'];
  if (!s.exposed.length) return ['Challenge Iris’s story', 'interview:2'];
  const missing = essential.find(id => !s.clues.includes(id));
  if (missing !== undefined) return ['Search ' + rooms[Math.floor(missing / 5)].name.toLowerCase(), 'spot:' + missing];
  const i = guests.findIndex((_, i) => !s.exposed.includes(i));
  return ['Question ' + guests[i].name, 'interview:' + i];
}

export const prompts = [
  'Who killed Sir Victor?',
  'What was the motive?',
  'How did the poison reach him?',
  'How did he “play” at ten?',
];
export const choices = [
  guests.map(g => g.name),
  ['Protect a medical career', 'Reclaim a stolen score', 'Bury a forgery', 'Keep the estate'],
  ['A pricked piano key', 'His evening tea', 'The wine at 9:40', 'His usual medicine'],
  ['A timed record', 'An accomplice played', 'A slow clock', 'A wireless broadcast'],
];
export function verdict(variant, answers) {
  const { culprit } = caseFile(variant);
  const truth = [culprit, choices[1].indexOf(guests[culprit].motive), 2, 0];
  return truth.findIndex((v, i) => answers[i] !== v);
}

export function addEvidence(s, id) {
  if (s.clues.includes(id) || (id === 2 && !s.clues.includes(3)) ||
    (id === 5 && !s.clues.includes(2))) return false;
  s.clues.push(id);
  return true;
}
export function challenge(s, guest, clue) {
  if (s.exposed.includes(guest) || !s.asked.includes(2 * guest) ||
    !s.clues.includes(clue) || proof[guest] !== clue) return false;
  s.exposed.push(guest);
  return true;
}

// The player must establish both halves of each inference in the drawing room.
export const objections = [
  {
    quote:'“At ten, I was standing in the hall with three witnesses. We all heard him playing. How could he already be dead?”',
    prompt:'Prove the encore came after his collapse.',
    pair:[0,3],
    pool:[3,5,0,8],
    explanation:'The watch broke at 9:42. The needle dropped at ten. Four witnesses heard the same scratch.',
    hint:'You need the moment he fell and the source of the music.',
  },{
    quote:'“You’ve proved he was dead. Very clever. Now prove I touched that bottle.”',
    prompt:'Tie the accused to the poison.',
    pair:[13,8],
    pool:[1,8,12,13],
    hint:'Match the piece left in the cork to something the guests wore.',
  }
];
export function connects(round, selection) {
  return selection.length === 2 && objections[round].pair.every(id=>selection.includes(id));
}
