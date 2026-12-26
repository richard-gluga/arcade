export const SLOTS={outfit:'Outfits',head:'Headwear',face:'Glasses',neck:'Neckwear',bag:'Bags'};
export const HOME_WARDROBE={id:'wardrobe',name:'Your wardrobe',type:'wardrobe',x:510,y:372};
export const SHOP_SPOTS={threads:{room:'threads',x:320,y:212,name:'Second Bell Threads',tag:'PRELOVED CLOTHES · FRESH STARTS',text:'Everything has a history. None of it includes your last maths test.'},boutique:{room:'downtown',x:305,y:310,name:'Lantern Label',tag:'LANTERN QUARTER · THE FITTING ROOM',text:'A little dramatic? Absolutely. That is why it has pockets.'}};
const outfit=(id,name,color,cut,price=0,shop=null)=>({id,name,color,cut,price,shop,slot:'outfit'});
const accessory=(id,name,slot,price,shop,color)=>({id,name,slot,price,shop,color});
export const CLOTHES=[
 ...['Honey','Sea glass','Rose','Blue sky','Olive','Lilac'].map((name,i)=>outfit('classic-'+i,name+' everyday shirt',['#d3a35b','#6a9f9b','#c98092','#7596be','#a6945c','#9684b0'][i],'shirt')),
 outfit('varsity','After-school varsity','#ab655c','varsity',24,'threads'),outfit('hoodie','Cloud-soft hoodie','#809da0','hoodie',18,'threads'),outfit('overalls','Art-room overalls','#64849a','overalls',28,'threads'),
 outfit('dress','Starlight dress','#9280ad','dress',48,'boutique'),outfit('blazer','Main-character blazer','#547a70','blazer',55,'boutique'),outfit('raincoat','Sunshine raincoat','#d9b15e','raincoat',42,'boutique'),
 accessory('schoolbag','Everyday backpack','bag',0,null,'#ae815f'),accessory('beanie','Library nap beanie','head',8,'threads','#b1818e'),accessory('cap','Weekend cap','head',12,'threads','#719780'),accessory('bow','Velvet bow','head',16,'boutique','#b96883'),
 accessory('round-glasses','Round glasses','face',10,'threads','#66536b'),accessory('sunglasses','Tiny celebrity sunglasses','face',22,'boutique','#454f64'),
 accessory('scarf','Very long scarf','neck',14,'threads','#c58568'),accessory('headphones','After-bell headphones','neck',30,'boutique','#9a85b3'),
 accessory('satchel','Bookshop satchel','bag',20,'threads','#a68160'),accessory('starpack','Stargazer backpack','bag',32,'boutique','#6c83aa')
];
export const clothing=id=>CLOTHES.find(p=>p.id===id);
export const garment=s=>clothing(s.wardrobe?.outfit)||clothing('classic-'+(s.look||0));
export const dressed=s=>({look:s.look,wardrobe:s.wardrobe});
