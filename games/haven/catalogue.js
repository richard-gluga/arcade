// The order is the version-one save dictionary. Append new IDs, never renumber.
export const items = [];
export const categories = ['Build', 'Furnish', 'Decor', 'Garden', 'Landscape', 'Luxury'];
function section(category, group, labels) {
  labels
    .split('|')
    .forEach((name, n) => items.push({ id: items.length, category: categories[category], group, name, n }));
}
section(
  0,
  'Walls',
  'Plaster wall|Shiplap wall|Stone wall|Brick wall|Timber wall|Paneled wall|Half wall|Open arch',
);
section(
  0,
  'Windows',
  'Cottage window|Bay window|French window|Picture glass|Round window|Garden window|Loft window|Tall arch',
);
section(
  0,
  'Doors',
  'Oak arch|Panel door|French doors|Glass slider|Barn door|Dutch door|Modern door|Open doorway',
);
section(0, 'Floors', 'Honey oak|Walnut boards|Blonde pine|Parquet|Check tile|Marble|Terrazzo|Woven carpet');
section(0, 'Roofs', 'Clay gable|Slate gable|Cedar roof|Flat roof|Glass roof|Hip roof|Lean-to|Dormer');
section(0, 'Details', 'Chimney|Porch column|Timber beam|Front steps|Balustrade|Staircase|Balcony|Skylight');

section(
  1,
  'Seating',
  'Linen sofa|Club chair|Corner sofa|Velvet couch|Loveseat|Pouf|Daybed|Chaise longue|Spindle chair|Dining chair|Bar stool|Bench|Desk chair|Rocking chair|Footstool|Beanbag',
);
section(
  1,
  'Tables',
  'Coffee table|Round table|Dining table|Farm table|Side table|Writing desk|Console|Nightstand',
);
section(1, 'Storage', 'Bookcase|Low shelf|Wardrobe|Chest|Media unit|Glass cabinet|Dresser|Open shelves');
section(
  1,
  'Bedroom',
  'Double bed|Single bed|Canopy bed|Bunk beds|Crib|Upholstered bed|Loft bed|Platform bed',
);
section(
  1,
  'Kitchen',
  'Base cabinet|Kitchen sink|Range cooker|Fridge|Island|Wall cabinet|Extractor|Pantry|Breakfast bar|Dishwasher|Microwave|Espresso bar',
);
section(1, 'Bathroom', 'Bath|Shower|Vanity|Toilet|Pedestal sink|Washer|Towel ladder|Soaking tub');
section(1, 'Studio', 'Upright piano|Easel|Office desk|Fireplace');

section(
  2,
  'Lighting',
  'Floor lamp|Reading light|Table lamp|Pendant|Chandelier|Wall lantern|Candles|Paper lantern',
);
section(
  2,
  'Textiles',
  'Sunburst rug|Stripe rug|Wool rug|Round jute|Persian rug|Cushion|Curtains|Roller blind',
);
section(
  2,
  'Wall art',
  'Alpine print|Sunset print|Abstract|Gallery wall|Round mirror|Gilt mirror|Wall clock|Floating shelf',
);
section(
  2,
  'Objects',
  'Books|Tea set|Fruit bowl|Stone vase|Wildflowers|Ceramic trio|Globe|Vinyl player|Television|Laptop|Fish tank|Model ship',
);
section(2, 'Plants', 'Fiddle fig|Snake plant|Fern pot|Cactus|Olive pot|Monstera|Hanging ivy|Orchid');
section(2, 'Details', 'Woven basket|Coat rack|Firewood|Pet bed');

section(
  3,
  'Trees',
  'Cherry tree|Silver birch|Cypress|Red maple|Old oak|Weeping willow|Blue spruce|Apple tree|Lemon tree|Palm|Magnolia|Fir tree',
);
section(3, 'Shrubs', 'Hydrangea|Rose bush|Boxwood|Topiary|Clipped hedge|Juniper|Azalea|Round hedge');
section(
  3,
  'Flowers',
  'Lavender|Daisies|Tulips|Sunflowers|Poppies|Bluebells|Peonies|Foxglove|Wild meadow|Marigolds|Lupines|Irises',
);
section(
  3,
  'Planters',
  'Window box|Climbing rose|Ivy|Herb pot|Raised bed|Vegetable box|Terracotta pot|Hanging basket',
);
section(3, 'Greenery', 'Fern|Tall grass|Reeds|Hosta|Succulents|Bamboo|Lily pads|Water lilies');

section(
  4,
  'Paths',
  'Flagstone|Gravel path|Brick walk|Stepping stones|Oak deck|Sand|Fresh lawn|Bark mulch|Cobblestones|Round patio|Terrace|Boardwalk',
);
section(
  4,
  'Fences',
  'Picket fence|Wood gate|Privacy fence|Stone fence|Iron fence|Ranch fence|Garden arch|Trellis',
);
section(4, 'Water', 'Lily pond|Swimming pool|Fountain|Birdbath|Rock pool|Stream|Japanese bridge|Hot tub');
section(4, 'Rocks', 'Boulder|Pebbles|Rock cluster|Moss stone|Grassy mound|Rockery|Stone edge|Log border');
section(
  4,
  'Outdoor',
  'Park bench|Lounge chair|Picnic table|Sun parasol|Pergola|Swing|Fire pit|Grill|Mailbox|Path lantern|String lights|Garden shed',
);
// The original 256 IDs remain stable. Special tools and new collections append to them.
section(
  0,
  'Structures',
  'Ceiling|Spiral stairs|Grand staircase|Loft deck|Split landing|Retaining wall|Glass railing|Arched colonnade',
);
section(
  0,
  'Workshop',
  'Wood slab|Tapered foot|Metal frame|Turned post|Upholstered pad|Brass pull|Shelf board|Woven panel',
);
section(4, 'Water', 'Waterfall|Infinity pool|Cascading spring|Koi lake');
section(4, 'Outdoor', 'Summer kitchen|Pizza oven|Gazebo|Cabana');
section(4, 'Paths', 'Driveway|Beach sand|Railway sleepers|Limestone terrace');
section(3, 'Flowers', 'Blue meadow|Rose border|Sunflower bank|Iris bed');
section(
  2,
  'Essentials',
  'Toothbrush|Toothpaste|Soap dish|Perfume bottle|Lotion pump|Hair brush|Hand towel|Bath salts',
);
section(
  2,
  'Kitchenware',
  'Chef knife|Fork|Soup spoon|Wooden spatula|Copper pot|Frying pan|Chopping board|Salt mill',
);
section(
  2,
  'Keepsakes',
  'Open book|Single novel|Reading glasses|Ink pen|Photo frame|Alarm clock|Letter tray|Pencil cup',
);
section(
  2,
  'Accessories',
  'Stereo|Headphones|Ceramic mug|Espresso cup|Wine glass|Decanter|Reed diffuser|Rolled blanket',
);

export const styles = [
  'Scandinavian',
  'Japanese Zen',
  'Mediterranean',
  'French provincial',
  'Modern luxury',
  'Industrial',
  'English cottage',
  'Coastal Hamptons',
  'Art Deco',
  'Balinese',
];
const families = [
  ['Seating', 'sofa', 'armchair', 'daybed', 'dining chair', 'ottoman', 'bench'],
  ['Tables', 'dining table', 'coffee table', 'desk', 'nightstand', 'console', 'side table'],
  ['Storage', 'wardrobe', 'sideboard', 'bookcase', 'cabinet', 'tallboy', 'wall shelf'],
  ['Bedroom', 'bed', 'canopy bed', 'crib'],
  ['Kitchen', 'island', 'sink unit', 'pantry'],
  ['Bathroom', 'vanity', 'soaking bath'],
  ['Lighting', 'standing lamp', 'pendant', 'lantern'],
  ['Textiles', 'rug', 'cushion', 'curtains'],
  ['Wall art', 'mirror', 'painting'],
  ['Planters', 'planter', 'urn'],
  ['Outdoor', 'sunbed', 'patio chair', 'garden table', 'gazebo'],
];
export const forms = families.flatMap(([group, ...names]) => names.map((name) => ({ group, name })));
export const sizes = ['Petite', 'Classic', 'Wide', 'Grand', 'Twin'];
for (const [style, collection] of styles.entries()) {
  for (const [type, { group, name }] of forms.entries()) {
    const category = categories[type < 26 ? 1 : type < 34 ? 2 : type < 36 ? 3 : 4];
    for (let format = 0; format < 5; format++) {
      items.push({
        category,
        group,
        id: items.length,
        style,
        collection,
        type,
        format,
        name: sizes[format] + ' ' + name + ' · ' + collection,
      });
    }
  }
}
// Saved IDs 2320 onwards. A suite has a built-in foundation in metres.
// Individual fixtures can also be used in the player's own floor plan.
function amenity(group, name, suite, action, outside = false) {
  items.push({ id: items.length, name, category: 'Luxury', group, suite, action, outside });
}
amenity('Signature', 'Glass elevator', [2, 2], 'Ride elevator');
amenity('Signature', 'Bowling alley', [4, 13], 'Bowl');
amenity('Signature', 'Private gym', [8, 6]);
amenity('Signature', 'Tennis court', [12, 22], null, true);
amenity('Signature', 'Disco room', [8, 7], 'Disco');
amenity('Signature', 'Four-car garage', [14, 7], 'Garage', true);
amenity('Signature', 'Home cinema', [7, 7], 'Screen');
amenity('Signature', 'Thermal spa', [7, 6]);
amenity('Signature', 'Wine cellar', [6, 5]);
amenity('Signature', 'Billiard lounge', [7, 6]);
amenity('Signature', 'Sky helipad', [10, 10], 'Rotor', true);
amenity('Signature', 'Basketball court', [12, 16], null, true);
amenity('Signature', 'Sunset cabana', [6, 5], null, true);
amenity('Signature', 'Recording studio', [6, 5]);
amenity('Signature', 'Putting green', [6, 9], null, true);
amenity('Signature', 'Showroom garage', [14, 7], 'Garage', true);
for (const name of [
  'Treadmill',
  'Spin bike',
  'Dumbbell rack',
  'Bench press',
  'Boxing bag',
  'Pilates reformer',
  'Rowing machine',
  'Yoga station',
])
  amenity('Fitness', name);
for (const name of [
  'Sports coupe',
  'Roadster',
  'Luxury SUV',
  'Grand tourer',
  'Vintage racer',
  'Executive sedan',
])
  amenity('Motor club', name);
amenity('Motor club', 'Private helicopter', null, 'Rotor');
amenity('Motor club', 'EV charger');
amenity('Nightlife', 'Dance floor', [4, 4], 'Disco');
amenity('Nightlife', 'DJ booth', null, 'Disco');
amenity('Nightlife', 'Disco ball', null, 'Disco');
amenity('Nightlife', 'Cocktail bar');
amenity('Nightlife', 'Club banquette', null, 'Sit');
amenity('Nightlife', 'Studio speakers');
amenity('Nightlife', 'Concert grand piano', null, 'Stereo');
amenity('Nightlife', 'Cinema recliner', null, 'Sit');
amenity('Retreat', 'Cedar sauna', [3, 2.6]);
amenity('Retreat', 'Marble hot tub', [3.4, 2.6], 'Swim');
amenity('Retreat', 'Massage bed', null, 'Lie down');
amenity('Retreat', 'Reef aquarium', null, 'Watch fish');
amenity('Retreat', 'Wine library');
amenity('Retreat', 'Pool table');
amenity('Retreat', 'Arcade cabinet', null, 'Screen');
amenity('Retreat', 'Stargazing telescope');
export const byName = Object.fromEntries(items.map((i) => [i.name, i]));
export const wall = (i) => i < 24;
export const roof = (i) => (i >= 32 && i < 41) || i === 47 || i === 256;
export const floor = (i) => i >= 24 && i < 32;
export const ground = (i) => i >= 208 && i < 220;
export const assembly = (i) => wall(i) || floor(i) || roof(i);
export const categoryEvent = {
  Build: 'build',
  Furnish: 'furnish',
  Decor: 'decorate',
  Garden: 'garden',
  Landscape: 'landscape',
  Luxury: 'build',
};
export const favourites = [160, 173, 180, 162, 172, 164, 181, 163, 175, 182, 166, 192, 177];
export function piece(name, x = 0, z = 0, r = 0, props = {}) {
  const i = typeof name === 'number' ? name : byName[name].id;
  return {
    i,
    x: Math.round(x * 100),
    z: Math.round(z * 100),
    y: 0,
    r: ((r % 360) + 360) % 360,
    w: 100,
    d: 100,
    h: 100,
    c: -1,
    f: 0,
    ...props,
  };
}

export function activityLabel(p) {
  const labels = {
    Garage: ['Open garage', 'Close garage'],
    Bowl: ['Roll ball', 'Reset pins'],
    Disco: ['Start disco', 'Stop disco'],
    Screen: ['Switch off', 'Switch on'],
    Rotor: ['Start rotor', 'Stop rotor'],
    Stereo: ['Play music', 'Stop music'],
  };
  const action = items[p.i].action;
  return labels[action]?.[p.v & 1] || action;
}

// Bit 0 is the item's optional state, bit 1 always mirrors the piece.
// For a plant the optional state means it shares its roof's height datum.
export const planting = (i) => items[i].category === 'Garden' || (i >= 148 && i <= 155);
export const roofPlant = (p) => planting(p.i) && !!(p.v & 1);
export const gardenBase = (i) => floor(i) || [35, 36, 46, 212, 218, 219, 259, 260, 283].includes(i);
export const pitched = (i) => [32, 33, 34, 37, 38].includes(i);
export const green = (p) => gardenBase(p.i) && !!(p.v & 1);
