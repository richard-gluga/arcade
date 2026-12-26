// Permanent neighbourhood homes and portable branches all remain part of one brand.
export const VENUES=[
 {name:'Orchard House',kind:'Neighbourhood café',spot:13,cost:1800,level:5,tables:3,staff:2,color:'#729985',brief:'Three tables, takeaway and your first two helpers. Learn to run a room without losing your cooking rhythm.'},
 {name:'The Copper Room',kind:'City bistro',spot:1,cost:4200,level:10,tables:5,staff:4,color:'#bb7753',brief:'A busy business-district dining room. Build a lunch team, then introduce a two-course menu.'},
 {name:'Maison Seabreeze',kind:'Flagship restaurant',spot:12,cost:8500,level:15,tables:7,staff:6,color:'#577d9d',brief:'A waterfront destination with tasting menus, demanding guests and room for a full brigade.'},
 {name:'Little Chef After Hours',kind:'Travelling popup',spot:14,cost:900,level:6,tables:0,staff:2,color:'#b9789c',brief:'Take your brand to concerts, matches and markets. Move the marquee before each day.'},
 {name:'The Original Little Cart',kind:'Neighbourhood cart',spot:0,cost:500,level:5,tables:0,staff:1,color:'#d9a456',brief:'Keep your street-food roots alive. A cook can run this branch while you build the next chapter.'}
];
export const CREW=[
 ['Maya','chef','A calm pair of hands at the pass',0],['Theo','host','Remembers every regular',1],
 ['Ada','chef','Fast, precise station work',2],['Ben','runner','Never misses a delivery',3],
 ['Sofia','host','Makes a full room feel welcome',4],['Leo','manager','Finds a way through every rush',5],
 ['Priya','chef','A love of delicate desserts',6],['Noah','runner','Keeps the whole room moving',7],
 ['Isla','manager','Brings the best out of a team',8],['Jules','chef','Big flavours, immaculate timing',9],
 ['Luca','host','Turns new faces into regulars',10],['Nia','runner','Always one step ahead',11]
].map(([name,role,brief,person])=>({name,role,brief,person}));
export const ROLES=['chef','host','runner','manager'];
export const ROLE_COPY={chef:'Helps cook at your side; runs sales while you are away.',host:'Seats guests and clears tables.',runner:'Refills ingredients and helps with drinks.',manager:'Settles service pressure and speeds the team.'};
export const MENUS=['House favourites','Seasonal kitchen','Two-course tasting'];
export const VENUE_RECIPES=[
 {name:'Garden brioche',food:1,toppings:6,price:26},
 {name:'Lemon ricotta pancakes',food:2,toppings:3,price:28},
 {name:'Woodland mushroom noodles',food:3,toppings:6,price:34},
 {name:'Berry cloud parfait',food:4,toppings:3,price:24},
 {name:'Miso garden noodles',food:3,toppings:7,price:39},
 {name:'Pear & almond pancakes',food:2,toppings:5,price:33},
 {name:'Chocolate cloud parfait',food:4,toppings:5,price:30},
 {name:'Chef’s brioche tasting plate',food:1,toppings:7,price:42}
];
export const POPUP_SPOTS=[14,3,7,23,26,28];
export const CART_SPOTS=[0,2,4,5,16,19];
