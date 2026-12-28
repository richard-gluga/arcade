// Each row is one playable scene. The second line of dialogue arrives on a
// gameplay event, so a clue can never scroll away while the player is thinking.
export const newStory = () => ({ chapter: 0, scene: 0, plates: 0, trust: 0, edition: 0, bonus: 0 });
const seal = (n) => (s) => s.stamps.includes(n);
const arm = (condition, yes, no) => (c) => (condition(c) ? yes : no);
export const chapters = [
  {
    title: 'The paper bird',
    loc: 'montmartre',
    ready: (s) => !!(s.intel.clues & 1),
    scenes: [
      [
        'flight',
        'Dead letters',
        0,
        'Nell|I bound that book for Valmont. Catch the letters she threw from the roof!',
        'You|Every sheet has a name torn out. One still has a return address.',
      ],
      [
        'sneak',
        'The darkroom',
        0,
        'Nell|Mum taught me to bind books here. Get her glass negatives before the night watch does.',
        'You|A photo of your mother stitching the Folio. Why is the date scratched out?',
      ],
      [
        'relay',
        'Under the lamp',
        0,
        'Nell|Feed power to the enlarger. Look at the date in the mirror.',
        'Nell|Last Tuesday? They’re making another Folio. Mother died eleven years ago.',
      ],
      [
        'exposure',
        'The binder’s daughter',
        0,
        'Nell|It’s a glass plate. Look through the lens and photograph the details with a tap.',
      ],
    ],
    note: 'A darkroom in Montmartre is turning old workshop photographs into evidence of a new Folio.',
  },
  {
    title: 'Under glass',
    loc: 'passages',
    ready: seal(0),
    scenes: [
      [
        'sneak',
        'The blind arcade',
        1,
        'You|The chapel seal fits the tradesman’s door. Two sentries inside.',
        'Fox|Wrong thief, detective. Check the cages behind the mirrors.',
      ],
      [
        'pair',
        'The freight lift',
        0,
        'Nell|It’s me behind the grille! Hold the brass switch while I slip through.',
        'Nell|Now my turn. Get us both to the green doors.',
      ],
      [
        'duel',
        'The silver cane',
        0,
        'Warden|Your friend has a loose tongue. My cane will have to teach you both some manners.',
        'You|That’s the museum Warden. He signed the new Folio into the collection.',
      ],
    ],
    note: 'The Warden locked Nell up. The Fox risked being seen to show us where.',
  },
  {
    title: 'The last aria',
    loc: 'opera',
    ready: seal(1),
    scenes: [
      [
        'flight',
        'Over the footlights',
        1,
        'Fox|That Louvre guard gave me the key to the royal box. Follow my paper trail.',
        'Nell|The Warden is selling the Folio tonight. The buyers are in the audience.',
      ],
      [
        'relay',
        'House lights',
        1,
        'You|Get those lamps on the auctioneer. We need a photograph of his face.',
        'Warden|Enjoy the performance. I’ve taken the liberty of cutting the fly ropes.',
      ],
      [
        'duel',
        'A storm of velvet',
        1,
        'Nell|He’s bringing the scenery down on the orchestra! Get past him!',
        'Fox|Two ropes left. One lifts the curtain, one pulls his printing plates to safety.',
      ],
      [
        'fork',
        'The falling curtain',
        0,
        'Nell|Save the crew and they’ll reinforce our balloon. The plates would reveal machine layouts.',
      ],
    ],
    note: 'The auction was a trap. Two ropes hung above the stage.',
  },
  {
    title: 'Midnight post',
    loc: 'orsay',
    ready: (s) => !!s.intel.route,
    scenes: [
      arm(
        (c) => c.story.plates === 1,
        [
          'pair',
          'Hands on deck',
          1,
          'Nell|The stage crew patched the balloon. They found a tunnel under the old station, too.',
          'You|Those crates have London labels. The auction moved to the train.',
        ],
        [
          'sneak',
          'The negative vault',
          2,
          'You|The stolen plates show a service entrance under the old station clock.',
          'Nell|The fire brigade got everyone out. The Warden escaped with the crates.',
        ],
      ),
      [
        'relay',
        'The station clock',
        2,
        'Nell|This clock punches the dates onto the sale papers. Make it strike midnight.',
        'You|There’s a voice coming from the cylinder inside. It’s Valmont.',
      ],
      [
        'duel',
        'Midnight special',
        2,
        'Valmont|If you find this, take the midnight train. The Warden has my daughter’s address.',
        'Nell|She means me. The binder raised me, but Valmont is my birth mother.',
      ],
    ],
    note: 'Valmont’s warning was for her daughter Nell. Nell had been raised by the binder who taught her the trade.',
  },
  {
    title: 'Runaway express',
    loc: 'eurostar',
    ready: seal(2),
    scenes: [
      [
        'pair',
        'Uncoupled',
        2,
        'Nell|The case was a decoy! The Warden cut the brake line. Help me reach the engine.',
        'Fox|Look under the floor. The emergency circuit runs beneath your feet.',
      ],
      [
        'relay',
        'The last brake',
        3,
        'You|Feed both brake coils. The passengers are still on board.',
        'Nell|The train’s slowing. Someone’s trying to open the rear carriage.',
      ],
      [
        'duel',
        'A knife in the dark',
        3,
        'Warden|I only need one seat in London. You can get off here.',
        'Fox|I’ve got the passengers. Put him on the floor!',
      ],
      [
        'exposure',
        'Two tickets',
        1,
        'You|The suitcase has a roll of film tucked under the lining. Let’s see who was on the platform.',
      ],
    ],
    note: 'The Fox helped us save the train. The Warden slipped out on the approach to London.',
  },
  {
    title: 'A thief’s bargain',
    loc: 'mayfair',
    ready: (s) => s.intel.resolved,
    scenes: [
      arm(
        (c) => c.route === 'trap',
        [
          'sneak',
          'A prisoner’s note',
          3,
          'You|The Fox left an address inside the handcuffs. Slip into the Warden’s club.',
          'Nell|That’s Valmont’s coat. It’s hanging outside a soundproof room.',
        ],
        [
          'pair',
          'Behind the hedge',
          3,
          'Fox|You followed me for miles. Help me get through the club and see why.',
          'Nell|The ledger names the families who owned the missing books. Including mine.',
        ],
      ),
      arm(
        (c) => c.route === 'trap',
        [
          'duel',
          'The locked suite',
          4,
          'Fox|He’s got the only key. I can hear Valmont on the other side.',
          'Valmont|Listen to the water in the pipes. I’m miles away. It’s a telephone!',
        ],
        [
          'relay',
          'The wiretap',
          4,
          'You|There’s a live call on the club switchboard. Patch me through.',
          'Valmont|Nell? He’s moving me to Oxford. Your mother hid the names inside the spine.',
        ],
      ),
      [
        'fork',
        'The spare key',
        1,
        'Fox|My sister’s name is in that book. Give me a key or tell Nell to take my place.',
      ],
    ],
    note: 'The missing page is sewn into the binding. Valmont is being taken to Oxford.',
  },
  {
    title: 'Flood tide',
    loc: 'tower',
    ready: seal(3),
    scenes: [
      [
        'duel',
        'Below the waterline',
        5,
        'Warden|By morning your precious list of owners will be pulp.',
        'You|He’s opened the sluices. Get the bookbinders out of the cellar.',
      ],
      [
        'pair',
        'Two feet of water',
        4,
        'Nell|The river’s coming through the doors. We’ll have to work both locks together.',
        'You|One more gate to the pumps. Stay close.',
      ],
      [
        'relay',
        'Reverse the pumps',
        5,
        'Nell|Route the water back to the river. Keep it away from the drying racks.',
        'You|Look what floated out. A playbill for a midnight show.',
      ],
    ],
    note: 'The rescued binders had been making copies for a theatre in the West End.',
  },
  {
    title: 'Blackout',
    loc: 'west-end',
    ready: seal(3),
    scenes: [
      [
        'flight',
        'The red barrage',
        2,
        'Nell|The Warden has our flight plan. Block the red bolts just before they hit!',
        'You|Every theatre on the street has gone dark except one.',
      ],
      [
        'sneak',
        'In the wings',
        4,
        'Nell|He’s using the theatre to film fake sales. Find the uncut reels.',
        'Fox|Freeze the frame at the signature. See the string tied to his pen?',
      ],
      [
        'relay',
        'A trick of the light',
        6,
        'You|Join the projector lamps. Let the audience see who’s pulling the strings.',
        'Nell|The pen moves before the hand. Can you see how he did it?',
      ],
      ['exposure', 'The signing', 2, 'You|Hold the film there. The Warden’s hand is nowhere near the pen.'],
    ],
    note: 'The uncut reel shows the Warden signing a sale with a tailor’s dummy.',
  },
  {
    title: 'Hostile witness',
    loc: 'legal',
    ready: seal(4),
    scenes: [
      arm(
        (c) => c.story.trust === 1,
        [
          'pair',
          'Partners in crime',
          5,
          'Fox|They know your face. I’ll take the back stairs with your spare key.',
          'You|I should have trusted you in Paris. Now get that testimony upstairs.',
        ],
        [
          'sneak',
          'The long way round',
          5,
          'Nell|The Fox went alone. I’ll call out the patrols. Bring the witnesses’ statements.',
          'You|They all say the same thing. The Warden has done this before.',
        ],
      ),
      [
        'duel',
        'A close hearing',
        6,
        'Warden|A reel of film can burn. So can the courthouse.',
        'Nell|He’s running for the railway. I’ve seen the tickets. Oxford, one way.',
      ],
      [
        'flight',
        'The Oxford mail',
        3,
        'Valmont|The library doors are rigged. Fly the archive plans over the barricade.',
        'You|The dome is a decoy. We need the foundry beneath it.',
      ],
    ],
    note: 'The Warden set a trap at the library. Valmont sent us a diagram of the bell foundry.',
  },
  {
    title: 'The bell foundry',
    loc: 'christ-church',
    ready: seal(4),
    scenes: [
      [
        'sneak',
        'Cast in bronze',
        6,
        'You|The bells are hollow. Hide in the shadows and recover their missing clappers.',
        'Nell|They’re engraved with the names of books he sold. Mother left us a map.',
      ],
      [
        'flight',
        'The bell tower',
        4,
        'Nell|Drop the new map to the bell-ringers. Watch for mines!',
        'You|A hatch just opened beneath the belfry. We’re going in.',
      ],
      [
        'pair',
        'Counterweights',
        6,
        'Valmont|Each bell is a counterweight. Open the gates together and the floor will rise.',
        'You|The professor’s cell! I can see light under the door.',
      ],
      [
        'duel',
        'At the cell door',
        7,
        'Warden|She had eleven years to tell you the truth, Nell. Now she has eleven seconds.',
        'Valmont|Nell, I gave you up to keep you safe. That choice was mine. The next is yours.',
      ],
    ],
    note: 'We freed Valmont beneath the foundry. The Warden still has the forged Folio.',
  },
  {
    title: 'The false spine',
    loc: 'oxford-science',
    ready: seal(5),
    scenes: [
      [
        'relay',
        'The binding press',
        7,
        'Nell|We can open the spine without cutting the original thread. Feed every arm of the press.',
        'Valmont|I hired the Fox to steal the forgery. I never meant for you to get involved.',
      ],
      [
        'sneak',
        'Cabinet of wonders',
        7,
        'You|Match the thread to the tools in the museum. Find the binder’s needles.',
        'Nell|A thread for every family. My mother hid their names in plain sight.',
      ],
      [
        'pair',
        'The printing room',
        7,
        'Valmont|Carry the type to the service lift. The six seals will open the vault below the library.',
        'Nell|If he burns the original, we’ll print a thousand copies.',
      ],
    ],
    note: 'Valmont hired the Fox. The real register of owners is hidden in the Folio’s stitching.',
  },
  {
    title: 'The night edition',
    loc: 'bodleian',
    ready: seal(5),
    scenes: [
      ['vault', 'Meridian Vault'],
      [
        'duel',
        'The last word',
        8,
        'Warden|One book, one surviving witness. It would be a shame to lose them both.',
        'Nell|His cane is cracked. One good counter and it’s over.',
      ],
      [
        'relay',
        'Stop the presses',
        8,
        'You|His false sale is already on the rollers. Cross the feeds to replace it with our proof.',
        'Nell|He’s taken the delivery ship. We have to get our edition out first.',
      ],
      [
        'flight',
        'Above the spires',
        5,
        'Nell|Catch the proofs and deflect his bolts. Every page we send takes away another buyer.',
        'Warden|Turn that press off! Those books belong to me!',
      ],
      [
        'fork',
        'The first copy',
        2,
        'Nell|Print the stolen names for the world to see, or seal the register for the families alone?',
      ],
    ],
    note: 'The Warden lost his buyers. We had just enough ink for one edition.',
  },
];
export const decisions = ['plates', 'trust', 'edition'];
export const options = [
  ['Lift the curtain', 'Take the plates'],
  ['Trust the Fox', 'Back Nell'],
  ['Print the names', 'Seal the names'],
];
export function currentScene(c) {
  const p = c.story,
    row = chapters[p.chapter]?.scenes[p.scene];
  return typeof row === 'function' ? row(c) : row;
}
export function storyLead(s) {
  const c = s.intel,
    p = c?.story,
    ch = p && chapters[p.chapter];
  if (!ch || s.phase !== 'active' || !ch.ready(s) || currentScene(c)[0] === 'vault') return;
  return { loc: ch.loc, title: ch.title, action: 'episode', body: currentScene(c)[1] + ' · ' + ch.title };
}
export function validStory(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p) || Object.keys(p).length !== 6) return false;
  const { chapter: a, scene: b } = p;
  if (
    !Number.isInteger(a) ||
    a < 0 ||
    a > chapters.length ||
    !Number.isInteger(b) ||
    b < 0 ||
    b >= (chapters[a]?.scenes.length ?? 1)
  )
    return false;
  if (!Number.isSafeInteger(p.bonus) || p.bonus < 0 || p.bonus > progress(p) * 1200) return false;
  return decisions.every((k, i) => (a > [2, 5, 11][i] ? [1, 2].includes(p[k]) : p[k] === 0));
}
export function advanceStory(c, answer, points = 0) {
  const p = c.story,
    [type, , id] = currentScene(c);
  if (type === 'fork') {
    if (answer !== 1 && answer !== 2) throw new Error('Choose a route');
    p[decisions[id]] = answer;
  }
  p.bonus += Math.min(1200, points);
  if (++p.scene === chapters[p.chapter].scenes.length) {
    p.scene = 0;
    p.chapter++;
  }
}
export function progress(p) {
  return chapters.slice(0, p.chapter).reduce((n, c) => n + c.scenes.length, 0) + p.scene;
}
export function epilogue(c) {
  const p = c.story;
  const headline = p.edition === 1 ? 'A thousand witnesses' : 'The book of missing names';
  const proof = c.proof
    ? 'The ledger sends the Warden to trial.'
    : 'The buyers abandon the Warden, but he slips away.';
  const ally =
    p.trust === 1
      ? 'The Fox signs for the first returned book.'
      : 'Nell and Valmont reopen the bindery together.';
  const press =
    p.plates === 1
      ? 'The stage crew flies the first copies over Paris.'
      : 'The stolen plates print the Warden’s signature on every copy.';
  const result =
    p.edition === 1
      ? 'By noon, families are queuing to claim their books.'
      : 'At dawn, a sealed letter arrives at every family’s door.';
  return [headline, [press, result, proof, ally].join(' ')];
}
