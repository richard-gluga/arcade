// 108 handcrafted point-and-click scene hotspots (4 per destination × 27 destinations).
// Coordinates (x, y in %) are mapped directly onto the painted elements in dist/assets/<loc>.webp.
// Global spot ID = destIndex * 4 + localIndex (0..107), validated by contract.js.

import { LOCATIONS } from './contract.js';

const RAW_SPOTS = {
  eiffel: [
    {
      title: 'Rue Cler Boulangerie & Fromagerie',
      x: 18, y: 60,
      tag: 'Market Street',
      body: 'Warm butter scent drifts from the timber display of golden croissants, crusty country baguettes, and aged Comté. The baker remembers Professor Valmont stopping here at dawn with a brass compass and asking for the quickest RER C link to Versailles.',
      clue: 'Baker’s receipt mentions Henriette checked Sainte-Chapelle’s morning light angle first.',
    },
    {
      title: 'Eiffel Tower Twilight Viewing Deck',
      x: 55, y: 36,
      tag: 'Iconic Landmark',
      body: 'As cobalt evening deepens across the Champ de Mars, 20,000 synchronized lights begin to twinkle up all 330 meters of Gustave Eiffel’s wrought-iron lattice. From the second and summit decks, Paris’s grand avenues unfold like an illuminated blueprint.',
      clue: 'Gustave Eiffel’s private summit wind-gauge inspired Henriette’s triangulation bearings.',
    },
    {
      title: 'Champ de Mars Brass Telescope',
      x: 68, y: 60,
      tag: 'Interactive Puzzle',
      body: 'Someone has etched three tiny directional ticks around the brass collar of this coin-operated balustrade telescope. Focusing on distant silhouettes reveals an alignment lock left for a fellow cartographer.',
      puzzle: 'eiffel-dial',
    },
    {
      title: 'Bronze Meridian Plaque',
      x: 83, y: 41,
      tag: 'Hidden Detail',
      body: 'Bolted to the cast-iron streetlamp is a weathered bronze survey marker recording the old Paris Meridian—2°20′14″ east of Greenwich. Scratched cleanly beside it in pencil: "I → Sainte-Chapelle · II → Louvre."',
      clue: 'Paris Meridian lead: seek Cipher Stamp I on Île de la Cité and Stamp II at the Louvre.',
    },
  ],
  arc: [
    {
      title: 'Twelve Radiating Étoile Avenues',
      x: 18, y: 56,
      tag: 'Rooftop View',
      body: 'From 50 meters up, Haussmann’s limestone avenues burst outward in twelve straight corridors—traffic circling the Place Charles de Gaulle roundabout below like clockwork gears around a golden pivot.',
    },
    {
      title: 'Bronze Orientation Compass Dial',
      x: 40, y: 74,
      tag: 'Cartographer’s Mark',
      body: 'A flat bronze panorama table mounted on the limestone parapet points toward Montmartre, the Eiffel Tower, the Louvre, and La Défense. Someone has rubbed wax gently onto the bearing pointing straight toward the Louvre Pyramid.',
      clue: 'The Historical Axis (Axe Historique) runs arrow-straight from the Louvre through the Arc de Triomphe.',
    },
    {
      title: 'Grand Axis Brass Spyglass',
      x: 54, y: 62,
      tag: 'Vista',
      body: 'Peer down the leafy Champs-Élysées toward Place de la Concorde’s Luxor Obelisk and the Tuileries Gardens. At sunset, the sun drops directly through the archway twice each year.',
    },
    {
      title: 'Carved Reliefs & Eternal Flame',
      x: 82, y: 54,
      tag: 'Historic Monument',
      body: 'Far below the terrace burns the Eternal Flame at the Tomb of the Unknown Soldier, rekindled every evening at 6:30 pm beneath Rude’s soaring stone sculpture, La Marseillaise.',
    },
  ],
  seine: [
    {
      title: 'Riverside Bouquinistes Bookstalls',
      x: 34, y: 66,
      tag: 'UNESCO Heritage',
      body: 'Over 200 dark-green wooden boxes clamp onto the Seine’s stone parapets—the world’s largest open-air bookshop. Tucked between antique Paris engravings sits a clipped postcard of London’s St Pancras roof.',
      clue: 'A bouquiniste sold Henriette an 1894 Channel engineering map before she headed toward Gare du Nord.',
    },
    {
      title: 'Illuminated Pont Alexandre III & Pont Neuf',
      x: 51, y: 46,
      tag: 'Historic Bridges',
      body: 'Gilded winged Pegasi and Art Nouveau candelabra shimmer across Pont Alexandre III while upstream Pont Neuf’s twelve stone arches frame the prow of Île de la Cité.',
    },
    {
      title: 'Twilight Sightseeing Riverboat',
      x: 72, y: 65,
      tag: 'Seine Cruise',
      body: 'An open-deck bateau glides past the Conciergerie, the Louvre, Musée d’Orsay, and the Eiffel Tower, sweeping warm searchlights across sculpted stone embankments.',
    },
    {
      title: 'Restored Samaritaine Facade',
      x: 88, y: 38,
      tag: 'Grand Department Store',
      body: 'Glowing beside Pont Neuf, the landmark Art Nouveau and Art Deco department store Samaritaine sparkles with peacock frescoes, ironwork balconies, and rippled glass overlooking the river.',
    },
  ],
  cite: [
    {
      title: 'Sainte-Chapelle Stained-Glass Lancets',
      x: 20, y: 32,
      tag: 'Gothic Masterpiece',
      body: 'Fifteen colossal stained-glass windows rise 15 meters high, dissolving stone walls into pure sapphire, ruby, and emerald light depicting 1,113 stories from Genesis to the Apocalypse.',
      clue: 'The upper chapel’s three concentric rose motifs form the key to Cipher Stamp I.',
    },
    {
      title: 'Carved Gothic Reliquary Lectern',
      x: 25, y: 76,
      tag: 'Cipher Puzzle I',
      body: 'Resting on the carved oak lectern is a brass-rimmed miniature stained-glass rose with three rotating rings—a puzzle box left by Professor Valmont for anyone who reads the chapel’s light!',
      puzzle: 'cite-rose',
    },
    {
      title: 'Restored Notre-Dame Nave & Rose Window',
      x: 66, y: 34,
      tag: 'Restored Cathedral',
      body: 'Blonde limestone ribs gleam cleanly after years of master-artisan restoration, framing Notre-Dame’s soaring vaulted nave and radiant 13th-century rose windows in luminous calm.',
    },
    {
      title: 'Point Zéro Medallion & Stone Gargoyles',
      x: 53, y: 84,
      tag: 'Kilometer Zero',
      body: 'Outside on the cathedral parvis lies the octagonal bronze compass star of Point Zéro—the official point from which every highway distance in France is measured, watched over by carved limestone chimeras above.',
    },
  ],
  louvre: [
    {
      title: 'Winged Victory of Samothrace',
      x: 14, y: 46,
      tag: 'Daru Staircase',
      body: 'Carved from glowing Parian marble around 190 BC, Nike alights on the prow of a stone warship atop the monumental Daru Staircase, wind-billowed drapery frozen mid-flight.',
      clue: 'Provenance tag: Winged Victory stands in the Denon Wing atop the Daru Staircase.',
    },
    {
      title: 'Mona Lisa & Salle des États',
      x: 48, y: 58,
      tag: 'Renaissance Gallery',
      body: 'Leonardo da Vinci’s enigmatic sfumato portrait on poplar panel draws hushed gasps across from Veronese’s monumental Wedding Feast at Cana. Notice how the smoky landscape recedes behind her shoulders.',
      clue: 'Provenance tag: Mona Lisa hangs in the Denon Wing’s Salle des États (c. 1503–1519).',
    },
    {
      title: 'French Crown Jewels & Curator’s Case',
      x: 65, y: 68,
      tag: 'Cipher Puzzle II',
      body: 'Beside the dazzling 140-carat Regent Diamond and royal diadems of Galerie d’Apollon sits Henriette’s locked velvet curator’s portfolio—sealed with a 4-masterpiece provenance lock.',
      puzzle: 'louvre-ledger',
    },
    {
      title: 'Napoleon III Apartments',
      x: 87, y: 36,
      tag: 'Richelieu Wing',
      body: 'Deep in the Richelieu Wing, crimson velvet drapes, gilded moldings, and crystal chandeliers preserve the opulent Second Empire state dining room and grand salon of 1861.',
      clue: 'Provenance tag: Napoleon III Apartments lie in the Richelieu Wing (1861).',
    },
  ],
  orsay: [
    {
      title: 'Impressionist Gallery (Monet & Renoir)',
      x: 16, y: 62,
      tag: 'Fifth Floor',
      body: 'Luminous canvases by Monet, Renoir, Degas, and Manet glow with dappled Parisian sunlight—capturing Gare Saint-Lazare’s steam, Bal du Moulin de la Galette, and tranquil water lilies.',
    },
    {
      title: 'Giant Beaux-Arts Station Clock Window',
      x: 61, y: 42,
      tag: 'Iconic Viewpoint',
      body: 'Through the translucent glass face of the colossal 1900 railway clock, silhouette views sweep across the Seine straight toward the Tuileries and the hilltop dome of Sacré-Cœur.',
      clue: 'Henriette noted: "Every great railway hall—Orsay, Gare du Nord, St Pancras—keeps the rhythm of Europe."',
    },
    {
      title: 'Sculpture Nave of the 1900 Terminus',
      x: 56, y: 76,
      tag: 'Former Railway Hall',
      body: 'Where electric express trains once arrived from Orléans beneath soaring vaulted iron ribs, marble masterpieces by Rodin, Carpeaux, and Claudel line the sunlit central concourse.',
    },
    {
      title: 'Van Gogh Alcove & Le Bon Marché Note',
      x: 92, y: 66,
      tag: 'Left Bank Stroll',
      body: 'Past swirling Starry Night Over the Rhône and Van Gogh’s self-portrait sits a crisp parcel ribbon from nearby Le Bon Marché—the 1852 Left Bank pioneer of modern department stores and La Grande Épicerie.',
    },
  ],
  opera: [
    {
      title: 'Palais Garnier Marble Grand Staircase',
      x: 24, y: 72,
      tag: 'Grand Escalier',
      body: 'Polychrome marbles from across Europe sweep upward in two theatrical cascades—designed by Charles Garnier so arriving opera-goers became part of the performance themselves.',
    },
    {
      title: 'Gilded Grand Foyer & Chagall Ceiling',
      x: 36, y: 36,
      tag: 'Opera House',
      body: 'Gold-leaf mosaics gleam down the 54-meter Grand Foyer, while inside the crimson-velvet horseshoe auditorium Marc Chagall’s exuberant 1964 painted ceiling celebrates Mozart, Bizet, and Debussy.',
    },
    {
      title: 'Galeries Lafayette Stained-Glass Dome',
      x: 78, y: 22,
      tag: 'Art Nouveau Cupola',
      body: 'Just behind the Opera House rises Jacques Gruber’s breathtaking 1912 neo-Byzantine stained-glass cupola—43 meters high, bathing ten curved ironwork balconies in jewel-box light.',
    },
    {
      title: 'Suspended Glass Skywalk',
      x: 82, y: 56,
      tag: 'Skywalk View',
      body: 'Step nine meters out into mid-air along the transparent glass walkway suspended 28 meters above the perfume hall, staring straight up into the luminous dome and out toward the rooftop terrace.',
    },
  ],
  passages: [
    {
      title: 'Galerie Vivienne Glass Arcade',
      x: 16, y: 66,
      tag: '1823 Passage Couvert',
      body: 'Sunlight filters through soaring iron-and-glass canopies onto Giandomenico Facchina’s pastel mosaic floor tiles, flanked by vintage wine cellars, tea salons, and rare-book boutiques.',
    },
    {
      title: 'Galignani Historic English Bookshop',
      x: 36, y: 56,
      tag: 'Est. 1801 · Rue de Rivoli',
      body: 'Beneath dark wood wainscoting on Rue de Rivoli, Galignani pairs fine art monographs with crisp English fiction—a favorite literary bridge between Paris and London for over two centuries.',
    },
    {
      title: 'BnF Richelieu — Salle Ovale',
      x: 56, y: 48,
      tag: 'Oval Reading Room',
      body: 'A serene architectural triumph: 16 towering cast-iron columns support a sweeping oval glass skylight above tiered mahogany book galleries, glowing green lamps, and open public reading desks.',
      clue: 'The BnF archivist confirms Henriette cross-referenced a folio shared with Oxford’s Bodleian Library.',
    },
    {
      title: 'Le Marais & Place des Vosges',
      x: 88, y: 56,
      tag: 'Historic Square',
      body: 'Thirty-six symmetrical rose-brick and limestone pavilions frame Paris’s oldest planned square (1612), where Victor Hugo wrote Les Misérables above quiet galleries and chestnut walks.',
    },
  ],
  latin: [
    {
      title: 'Shakespeare and Company Bookshop',
      x: 24, y: 62,
      tag: 'Kilometer Zero Bookshop',
      body: 'Green timber shelves overflow onto the Rue de la Bûcherie pavement facing Notre-Dame. Inside, narrow wooden stairs climb to the hushed reading room, an upright piano, and handwritten wishes pinned to the mirror.',
      clue: 'Pinned to the Wishing Wall: a fountain-pen note in Henriette’s hand—"Next ink waits on Piccadilly."',
    },
    {
      title: 'Panthéon Dome & Latin Quarter Lanes',
      x: 72, y: 28,
      tag: 'Left Bank Heritage',
      body: 'From the medieval lanes around the Sorbonne rises the neoclassical colonnade of the Panthéon, where Léon Foucault’s brass pendulum famously proved the rotation of the Earth in 1851.',
    },
    {
      title: 'Medici Fountain & Toy Sailboats',
      x: 85, y: 68,
      tag: 'Luxembourg Gardens',
      body: 'Built in 1630 for Marie de’ Medici, the ivy-draped stone grotto reflects quietly in its long canal pool, while across the chestnut-shaded Grand Bassin children push wooden sailboats with bamboo poles.',
    },
    {
      title: 'Iconic Green Luxembourg Chairs',
      x: 64, y: 76,
      tag: 'Parisian Pause',
      body: 'Pull a classic curved sage-green metal chair into a patch of golden afternoon sun beside the clipped orchard and beehive corner—watching Paris slow down to a gentle hum.',
    },
  ],
  montmartre: [
    {
      title: 'Cobblestone Steps & Village Bistros',
      x: 18, y: 66,
      tag: 'Butte Montmartre',
      body: 'Steep granite lanes wind past ivy-draped cafés, hidden hillside vineyards (Clos Montmartre), and the historic studios where Picasso, Toulouse-Lautrec, and Suzanne Valadon once painted.',
    },
    {
      title: 'Place du Tertre Artists’ Square',
      x: 58, y: 72,
      tag: 'Painters’ Easels',
      body: 'Licensed portraitists and oil painters cluster beneath striped awnings with wooden easels and palette knives, sketching twilight rooftops and travelers just steps from the basilica.',
    },
    {
      title: 'Montmartre Hillside Funicular',
      x: 74, y: 44,
      tag: 'RATP Funicular',
      body: 'Operating on a single standard Métro ticket, the sleek glass-walled funicular glides 36 vertical meters up the steep hill in 90 seconds—sparing tired legs 222 stone steps!',
    },
    {
      title: 'Sacré-Cœur Basilica Domes',
      x: 68, y: 24,
      tag: 'Panoramic Summit',
      body: 'Crowning the highest natural point in Paris at 130 meters, Sacré-Cœur’s white travertine domes glow pale rose at dusk above one of the widest unobstructed panoramas of the city.',
    },
  ],
  versailles: [
    {
      title: 'Arched Views of the Formal Gardens',
      x: 14, y: 56,
      tag: 'André Le Nôtre’s Park',
      body: 'Seventeen soaring arched windows frame geometric boxwood parterres, the Latona Fountain, and the shimmering mile-long Grand Canal stretching straight to the horizon.',
    },
    {
      title: 'Gilded Torchères & Parquet Marquetry',
      x: 32, y: 68,
      tag: 'State Craftsmanship',
      body: 'Hand-fitted oak Versailles parquet gleams beneath sculpted gilded bronze candelabra—a room built not merely for grandeur, but as a daily promenade for courtiers awaiting the Sun King.',
    },
    {
      title: 'Crystal Chandeliers & Vaulted Frescoes',
      x: 50, y: 32,
      tag: 'Hall of Mirrors',
      body: 'Charles Le Brun’s thirty painted ceiling compositions soar overhead while crystal chandeliers multiply endlessly across the 357 mirrors, catching every flicker of afternoon gold.',
    },
    {
      title: 'Mirrored Arches & State Apartments',
      x: 82, y: 56,
      tag: 'Royal Salons',
      body: 'Beyond the mirrored doors lie the Salon of Peace, the Salon of War, and the King’s and Queen’s Grand Apartments—where the Treaty of Versailles was famously signed in 1919.',
    },
  ],
  disneyland: [
    {
      title: 'Sleeping Beauty Castle & Fireworks Finale',
      x: 50, y: 38,
      tag: 'Nighttime Spectacular',
      body: 'Sixteen fairytale spires inspired by French illuminated manuscripts and Mont-Saint-Michel burst into synchronized fountains, laser projections, and golden-sapphire fireworks across the midnight sky!',
    },
    {
      title: 'Main Street Lamps & Storybook Drawbridge',
      x: 54, y: 72,
      tag: 'Disneyland Park',
      body: 'Gas-style Victorian lamps warm the promenade leading across the stone moat—with hidden arcades on either side sheltering cozy patisseries and classic themed bistros.',
    },
    {
      title: 'Big Thunder Mountain & Frontier Riverboat',
      x: 82, y: 68,
      tag: 'Classic Rides',
      body: 'Unique to Paris, the runaway mine train tunnels directly beneath Rivers of the Far West to roar around its own red-rock island while the glowing paddle-wheeler glides past Phantom Manor.',
    },
    {
      title: 'Second Park & Themed Dining Promenade',
      x: 18, y: 74,
      tag: 'Both Parks Excursion',
      body: 'Across the plaza awaits the neighboring studio adventure park—featuring Bistrot Chez Rémy’s oversized ratatouille dining room, theatrical worlds, and high-speed coaster thrills.',
    },
  ],
  eurostar: [
    {
      title: 'Henriette’s Brass Compass & Leather Dossier',
      x: 22, y: 82,
      tag: 'Cipher Puzzle III',
      body: 'Tucked into the seat pocket of Coach 12 is Professor Valmont’s leather railway folio—locked by a 4-digit Franco-British Channel Tunnel telegraph cipher!',
      puzzle: 'eurostar-signal',
    },
    {
      title: 'Café Métropole Espresso & Table Lamp',
      x: 32, y: 64,
      tag: 'On-Board Bistro',
      body: 'Warm brass table light pools over an espresso and warm pain au chocolat from the Café Métropole bar car. The conductor stamps your ticket with a cheerful "Bienvenue aboard!"',
    },
    {
      title: 'High-Speed Tunnel Portal (300 km/h)',
      x: 69, y: 48,
      tag: 'Channel Crossing',
      body: 'Outside the panoramic glass, overhead catenary masts blur past at 300 km/h before the train plunges cleanly into the 50.45 km Channel Tunnel—37.9 km of it gliding beneath the seabed!',
      clue: 'Telegraph hint: Tunnel total = 50 km, subsea = 38 km, top speed = 300 km/h, crossing = 2h 16m.',
    },
    {
      title: 'St Pancras International Horizon',
      x: 38, y: 38,
      tag: 'London Arrival',
      body: 'Emerging through Kent’s white-chalk downs, the train slows beneath William Henry Barlow’s soaring 1868 single-span iron-and-glass train shed at St Pancras International—stepping straight into London!',
    },
  ],
  westminster: [
    {
      title: 'The London Eye & Westminster Bridge',
      x: 22, y: 52,
      tag: 'Thames Panorama',
      body: 'Slowly revolving 135 meters over the South Bank, the 32 glass capsules reveal a 40-kilometer sweep across the Thames, framed by the cast-iron green arches of Westminster Bridge.',
    },
    {
      title: 'St James’s Park Pelicans & Lake',
      x: 46, y: 82,
      tag: 'Royal Park Walk',
      body: 'Weeping willows dip into the tranquil lake where resident white pelicans—descendants of birds gifted to King Charles II in 1664—glide past views of Horse Guards Parade and Buckingham Palace.',
    },
    {
      title: 'Big Ben & Houses of Parliament',
      x: 57, y: 36,
      tag: 'Elizabeth Tower',
      body: 'Golden clock faces illuminate the Palace of Westminster as the 13.7-tonne Great Bell ("Big Ben") chimes the quarter-hour across the river mist.',
    },
    {
      title: 'Westminster Abbey & Changing of the Guard',
      x: 78, y: 42,
      tag: 'Cipher Puzzle IV',
      body: 'Inside the Gothic Abbey stand the 1300 Coronation Chair, royal tombs, and Poets’ Corner—where a brass rubbing plate hides Cipher Stamp IV—while crimson King’s Guard march toward Buckingham Palace beyond.',
      puzzle: 'westminster-poets',
    },
  ],
  tower: [
    {
      title: 'Tower Raven & Yeoman Warder Gate',
      x: 11, y: 52,
      tag: 'Beefeater Lore',
      body: 'A gleaming black raven cocks its head from the lantern iron as a Yeoman Warder—each a decorated 22-year veteran—shares dramatic tales of Traitors’ Gate and Tudor intrigue.',
    },
    {
      title: 'Norman White Tower & Crown Jewels',
      x: 28, y: 36,
      tag: 'Royal Fortress',
      body: 'Built by William the Conqueror in 1078, the White Tower houses royal armor beside the Jewel House’s blazing Imperial State Crown, Sovereign’s Sceptre, and Cullinan I diamond.',
    },
    {
      title: 'Tower Bridge & Distant St Paul’s Dome',
      x: 72, y: 40,
      tag: 'Thames Landmarks',
      body: 'Twin Victorian Neo-Gothic bascule towers lift their pale-blue roadways for tall vessels while Sir Christopher Wren’s great Baroque dome of St Paul’s rises further upriver.',
    },
    {
      title: 'Uber Boat by Thames Clippers',
      x: 83, y: 72,
      tag: 'Commuter Riverboat',
      body: 'Step onto the sleek catamaran commuter boat at Tower Pier—gliding smoothly west past HMS Belfast, Shakespeare’s Globe, Millennium Bridge, and Somerset House.',
    },
  ],
  city: [
    {
      title: 'Leadenhall Market Victorian Arcade',
      x: 26, y: 48,
      tag: '1881 Glass-Roofed Market',
      body: 'Ornate cream, deep maroon, and forest-green wrought-iron arches vault above 14th-century cobbled trading ground—its atmospheric lanes famously doubled for wizarding London on film!',
    },
    {
      title: 'Cast-Iron Lantern & Roman Forum Site',
      x: 48, y: 56,
      tag: 'Ancient Londinium',
      body: 'Beneath Leadenhall’s cobbles once stood the vast basilica and forum of Roman Londinium—nearly two thousand years of commerce layered right beneath your boots.',
    },
    {
      title: 'Sky Garden Botanical Conservatory',
      x: 76, y: 62,
      tag: '35th-Floor Garden',
      body: 'Three stories of Mediterranean palms, ferns, and aromatic lavender cascade inside the curved glass crown of 20 Fenchurch Street, turning London’s skyline into an indoor botanical deck.',
    },
    {
      title: 'Horizon 22 Observation Panorama',
      x: 88, y: 32,
      tag: '254m Sky View',
      body: 'Across the lane at 22 Bishopsgate, floor-to-ceiling windows 254 meters up let you trace St Paul’s, Tower Bridge, the Shard, and the winding ribbon of the Thames from west to east.',
    },
  ],
  'british-museum': [
    {
      title: 'Rosetta Stone & Parthenon Sculptures',
      x: 14, y: 72,
      tag: 'World Antiquities',
      body: 'The dark granodiorite Rosetta Stone stands in Room 4 beside the sweeping classical friezes of the Parthenon Sculptures—a masterclass in how patient decoding unlocks lost worlds.',
      clue: 'The Rosetta Stone was decreed in 196 BC; Champollion cracked it in 1822.',
    },
    {
      title: 'Egyptian Mummies & Great Court Canopy',
      x: 36, y: 72,
      tag: 'Great Court',
      body: 'Over 3,300 unique triangular glass panes arch across Foster + Partners’ sunlit Great Court, leading upstairs to gilded coffins, the Book of the Dead, and ancient Nubian and Egyptian galleries.',
    },
    {
      title: 'British Library Treasures Gallery',
      x: 70, y: 74,
      tag: 'Magna Carta · First Folio · Austen',
      body: 'In hushed conservation lighting rest a 1215 Magna Carta sealed at Runnymede, Shakespeare’s 1623 First Folio, da Vinci’s mirror-written notebooks, and Jane Austen’s portable mahogany writing desk.',
      clue: 'Key dates on display: Magna Carta (1215), Shakespeare First Folio (1623).',
    },
    {
      title: 'Agatha Christie Exhibition & Cipher Box',
      x: 88, y: 76,
      tag: 'Cipher Puzzle V',
      body: 'Beside Agatha Christie’s vintage Remington typewriter and original detective notebooks sits Henriette’s Bloomsbury dispatch box—keyed to four landmark literary & artifact digits!',
      puzzle: 'british-cipher',
    },
  ],
  legal: [
    {
      title: 'Historic Lincoln’s Inn Courtyard',
      x: 14, y: 58,
      tag: 'Inns of Court',
      body: 'Tudor red brickwork, clipped lawns, and gas-style lamps shelter one of London’s four historic Inns of Court—where barristers have trained since at least 1422 and Charles Dickens set Bleak House.',
    },
    {
      title: 'Royal Courts of Justice Great Hall',
      x: 52, y: 46,
      tag: 'Victorian Gothic',
      body: 'Opened by Queen Victoria in 1882 on the Strand, George Edmund Street’s soaring vaulted limestone Great Hall feels more like a medieval cathedral than a bustling court of law.',
    },
    {
      title: 'Mosaic Floor & Barrister Walk',
      x: 48, y: 84,
      tag: 'Legal Heritage',
      body: 'Intricate geometric stone mosaics echo beneath footsteps as wigged barristers stride past carved legal shields—linking centuries of common-law precedent right across from Temple Bar.',
    },
    {
      title: 'Hunterian Museum of Surgical History',
      x: 88, y: 56,
      tag: 'Royal College of Surgeons',
      body: 'Glowing glass galleries at Lincoln’s Inn Fields preserve John Hunter’s historic specimens, Joseph Lister’s antiseptic carbolic sprayer, and centuries of pioneering anatomical breakthroughs.',
    },
  ],
  'south-ken': [
    {
      title: 'Hintze Hall Terracotta Cathedral',
      x: 26, y: 66,
      tag: 'Natural History Museum',
      body: 'Alfred Waterhouse’s 1881 cathedral of nature is carved from golden-and-slate terracotta covered in climbing monkeys, fossil pterosaurs, and botanical ceiling panels.',
    },
    {
      title: 'Hope the Blue Whale & Dinosaur Wing',
      x: 42, y: 34,
      tag: 'Iconic Exhibit',
      body: 'Suspended mid-dive above the grand staircase, Hope’s 25.2-meter skeleton greets visitors heading toward animatronic dinosaurs, glowing meteorites, and Darwin’s finches.',
    },
    {
      title: 'Science Museum: Medicine Galleries',
      x: 76, y: 60,
      tag: 'Wellcome Collection',
      body: 'Over 3,000 artifacts trace five centuries of healing—from a gleaming Victorian pharmacy and an iron lung to Fleming’s penicillin mold and modern MRI scanners.',
    },
    {
      title: 'Historic Brass Scientific Instruments',
      x: 92, y: 64,
      tag: 'Exhibition Road',
      body: 'Fine brass microscopes, apothecary jars, and early astronomical orreries mirror the scientific treasures awaiting your upcoming day trip to Oxford’s History of Science Museum.',
      clue: 'Exhibit card notes: "For Albert Einstein’s 1931 chalk blackboard, continue to Oxford’s Broad Street."',
    },
  ],
  'west-end': [
    {
      title: 'The National Gallery & Trafalgar Square',
      x: 18, y: 52,
      tag: 'Art Masterpieces',
      body: 'Behind classical columns overlooking Nelson’s Column hang Van Gogh’s glowing Sunflowers, Turner’s Fighting Temeraire, Holbein’s mysterious The Ambassadors, and Jan van Eyck’s Arnolfini Portrait.',
    },
    {
      title: 'Covent Garden & Seven Dials Market',
      x: 44, y: 54,
      tag: 'Covered Markets',
      body: 'Classical opera singers echo through the fairy-lit Apple Market piazza while nearby Seven Dials Market packs a former banana warehouse with conveyor-belt cheese bars and indie kitchens.',
    },
    {
      title: 'House of MinaLima Graphic Gallery',
      x: 66, y: 62,
      tag: 'Soho Design Studio',
      body: 'Creaking floorboards lead through four colorful townhouse floors packed with whimsical wizarding newspapers, spellbook covers, marauding maps, and illustrated literary classics.',
    },
    {
      title: 'Chinatown, Leicester Square & West End Theatre',
      x: 88, y: 46,
      tag: 'Evening Spectacle',
      body: 'Glowing scarlet lanterns sway above Gerrard Street’s dim-sum kitchens, film-icon statues line Leicester Square’s garden, and gilded West End theatre marquees beckon for an unforgettable evening show.',
    },
  ],
  mayfair: [
    {
      title: 'Landmark Bookshops (Daunt, Hatchards & Waterstones)',
      x: 18, y: 60,
      tag: 'London Book Trail',
      body: 'From Daunt Books’ sunlit Edwardian oak galleries arranged by country in Marylebone to six-floor Waterstones Piccadilly and 1797 Hatchards, London’s bookshops are temples of discovery.',
      clue: 'Inside a Daunt Books Oxford guide, Henriette underlined: "Train from Paddington: 54 min fast GWR."',
    },
    {
      title: 'Burlington Arcade & Fortnum & Mason',
      x: 50, y: 52,
      tag: 'Piccadilly Heritage',
      body: 'Top-hatted Beadles patrol the 1819 Regency glass-roofed Burlington Arcade (still forbidding whistling!), right across from Fortnum & Mason’s iconic Eau-de-Nil hampers and chiming clock.',
    },
    {
      title: 'Afternoon Tea & Cake Trolley at The Ritz',
      x: 76, y: 72,
      tag: 'The Palm Court',
      body: 'Beneath gilded mirrors and potted palms while a live harpist plays, tiers of warm scones, Cornish clotted cream, finger sandwiches, and a gleaming silver cake trolley roll past.',
    },
    {
      title: 'Dinner by Heston Blumenthal',
      x: 90, y: 82,
      tag: 'Two-Michelin Gastronomy',
      body: 'Overlooking Hyde Park, culinary historians inspired Heston’s playful British menu—including trompe-l’œil "Meat Fruit" (c. 1500) disguised as a gleaming mandarin and spit-roasted Tipsy Cake (c. 1810).',
    },
  ],
  borough: [
    {
      title: 'Artisan Cheese & Sourdough Stalls',
      x: 14, y: 68,
      tag: 'Borough Market',
      body: 'Wheels of Montgomery cheddar, Alpine raclette melting over crusty potatoes, and warm cinnamon cardamom buns perfume the bustling aisles beneath the Victorian market roof.',
    },
    {
      title: 'Paella Pans, Oysters & Street Kitchens',
      x: 44, y: 68,
      tag: 'Gourmet Hub',
      body: 'Saffron steam curls from giant brass paella pans beside fresh Maldon oysters, mushroom risotto, and spiced Ethiopian wraps—an exuberant feast for every explorer.',
    },
    {
      title: 'Victorian Green-Iron Viaduct Arches',
      x: 64, y: 34,
      tag: 'Railway Architecture',
      body: 'Commuter trains rumble gently overhead across 19th-century wrought-iron viaducts framing Southwark Cathedral’s medieval tower and the replica Golden Hinde galleon.',
    },
    {
      title: 'South Bank Open-Air Book Market',
      x: 88, y: 76,
      tag: 'Waterloo Bridge Quays',
      body: 'Sheltered from London drizzle beneath the concrete vaults of Waterloo Bridge, long green-cloth tables brim with antique maps, vintage Penguins, and classic Agatha Christie paperbacks.',
    },
  ],
  'hampton-court': [
    {
      title: 'Tudor Great Hall & Carved Chimneys',
      x: 16, y: 46,
      tag: 'Henry VIII’s Palace',
      body: 'Ornate spiral red-brick chimneys crown Henry VIII’s soaring hammerbeam Great Hall, draped in rich gold-and-silver-threaded Flemish tapestries woven in the 1540s.',
    },
    {
      title: 'Working Tudor Hearth Kitchens',
      x: 32, y: 68,
      tag: 'Living History',
      body: 'Crackling oak logs roast meats on iron spits inside cavernous 16th-century kitchens that once fed 600 courtiers twice a day—gleaming with stacked pewter and copper.',
    },
    {
      title: 'The Haunted Gallery',
      x: 48, y: 42,
      tag: 'Tudor Legend',
      body: 'Long timber floorboards and dim portrait arches mark the corridor where Queen Catherine Howard allegedly ran pleading for mercy in 1541—a chilling whisper in an otherwise sunlit palace.',
    },
    {
      title: 'William III’s 1690 Hedge Maze',
      x: 78, y: 68,
      tag: 'Interactive Maze Puzzle',
      body: 'Tall emerald yew walls beckon into Britain’s oldest surviving hedge maze. Legend says Henriette hid a bonus Tudor cipher token on the carved stone bench at the very center!',
      puzzle: 'hampton-maze',
    },
  ],
  'wb-studio': [
    {
      title: 'The Great Hall Film Set',
      x: 16, y: 56,
      tag: 'Original Soundstage',
      body: 'Authentic Yorkstone flagstones worn smooth by a decade of filming stretch between long oak banqueting tables, carved stone house-point hourglasses, and authentic film costumes.',
    },
    {
      title: 'Platform 9¾ & Crimson Steam Engine',
      x: 53, y: 56,
      tag: 'Original Locomotive',
      body: 'Polished scarlet and gleaming brass, the real 1937 Olton Hall steam locomotive puffs theatrical mist along a recreated Victorian brick railway platform lined with leather trunks and owl cages.',
    },
    {
      title: 'Cobblestone Diagon Alley',
      x: 75, y: 58,
      tag: 'Film Set Street',
      body: 'Crooked bow windows bulge with hand-labeled apothecary bottles, gleaming brass telescopes, colorful joke boxes, and thousands of dusty bespoke wand boxes crafted by studio artisans.',
    },
    {
      title: 'Gringotts Bank & Forbidden Forest',
      x: 91, y: 46,
      tag: 'Grand Sets',
      body: 'Soaring marble pillars and crystal chandeliers frame the towering wizarding bank hall—just beyond the mist-shrouded ancient roots and towering trunks of the Forbidden Forest set.',
    },
  ],
  bodleian: [
    {
      title: 'Medieval Divinity School Vaults',
      x: 14, y: 36,
      tag: '1488 Gothic Masterpiece',
      body: 'Four hundred and fifty-five individually carved stone bosses blossom across the delicate lierne-vaulted ceiling of Oxford’s oldest surviving purpose-built teaching room.',
    },
    {
      title: 'Ancient Duke Humfrey’s Library',
      x: 14, y: 72,
      tag: 'Cipher Puzzle VI',
      body: 'Beneath painted timber rafters and glowing emerald reading lamps, oak stalls hold priceless folios where medieval books were once chained—and here awaits Henriette’s sixth and final Cipher Lock!',
      puzzle: 'oxford-vault',
    },
    {
      title: 'The Radcliffe Camera',
      x: 50, y: 44,
      tag: 'Iconic Palladian Rotunda',
      body: 'Designed by James Gibbs in 1749 with golden Headington stone, the circular domed Radcliffe Camera anchors Radcliffe Square as one of England’s most beloved reading rooms.',
    },
    {
      title: 'All Souls College & Bridge of Sighs',
      x: 76, y: 52,
      tag: 'Scholarly Walk',
      body: 'Stroll past Nicholas Hawksmoor’s twin Gothic towers of All Souls College and beneath Hertford College’s picturesque 1914 stone skybridge arching over New College Lane.',
    },
  ],
  'christ-church': [
    {
      title: 'Tom Quad & Mercury Fountain',
      x: 20, y: 68,
      tag: 'Oxford’s Largest Quad',
      body: 'Sunlight washes across Oxford’s grandest college quadrangle, centered on a serene circular pond and bronze Mercury statue ringed by honey-gold limestone cloisters.',
    },
    {
      title: 'Christopher Wren’s Tom Tower',
      x: 40, y: 36,
      tag: 'Oxford Time',
      body: 'Rising above the main gatehouse sits Sir Christopher Wren’s 1682 bell tower housing seven-tonne Great Tom—which still chimes 101 times at 9:05 pm Oxford Time.',
    },
    {
      title: 'Tudor Fan-Vaulted Stone Staircase',
      x: 72, y: 68,
      tag: '1640 Architecture',
      body: 'A single slender central stone pillar blossoms upward into intricate fan vaulting over wide worn steps that have inspired generations of scholars and filmmakers alike.',
    },
    {
      title: 'Christ Church Great Hall',
      x: 91, y: 56,
      tag: 'Dining Hall',
      body: 'Amber brass table lamps reflect off dark hammerbeam oak and portraits of alumni—including Lewis Carroll, whose Alice in Wonderland characters shimmer playfully in the stained glass.',
    },
  ],
  'oxford-science': [
    {
      title: 'Albert Einstein’s 1931 Chalk Blackboard',
      x: 24, y: 52,
      tag: 'History of Science Museum',
      body: 'Protected behind museum glass rests the actual black slate board from Albert Einstein’s 16 May 1931 Oxford lecture—still bearing his crisp chalk equations estimating the expanding universe’s density and age!',
      clue: 'Einstein’s blackboard note: Henriette tucked a final compass slip inside the display frame—"Meet me where the Dreaming Spires align."',
    },
    {
      title: 'Brass Astrolabes & Early Medical Instruments',
      x: 10, y: 74,
      tag: '1683 Old Ashmolean',
      body: 'Housed in the world’s oldest surviving purpose-built museum building, exquisite Islamic and Renaissance brass astrolabes sit near Oxford’s historic early penicillin culture vessels.',
    },
    {
      title: 'Oxford 1774 Indoor Covered Market',
      x: 54, y: 64,
      tag: 'Artisan Lunch Hub',
      body: 'Warm aromas of freshly baked steak-and-ale pies, giant cookies, loose-leaf teas, and hanging florists fill the lively historic avenues tucked right off High Street.',
    },
    {
      title: 'St Mary’s Church Tower & Dreaming Spires',
      x: 86, y: 54,
      tag: '127-Step Panorama',
      body: 'Climb the narrow 14th-century spiral staircase up the University Church of St Mary the Virgin to step onto the narrow stone parapet directly facing the Radcliffe Camera and Oxford’s golden sea of dreaming spires!',
      clue: 'Atop St Mary’s Spire, all six Meridian bearings converge cleanly on the Bodleian’s concealed Folio Vault!',
    },
  ],
};

export const SPOTS = Object.freeze(
  LOCATIONS.flatMap((locId, locIdx) =>
    RAW_SPOTS[locId].map((spot, localIdx) =>
      Object.freeze({
        id: locIdx * 4 + localIdx,
        locId,
        localIdx,
        ...spot,
      }),
    ),
  ),
);

export const SPOTS_BY_LOC = Object.freeze(
  Object.fromEntries(
    LOCATIONS.map((locId) => [locId, SPOTS.filter((s) => s.locId === locId)]),
  ),
);
