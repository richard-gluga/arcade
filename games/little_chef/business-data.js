// Authored neighbourhood stories and business catalogue. No remote content or clocks.
export const FOOD_NAMES=['Hot dog','Burger','Pancakes','Noodles','Parfait'];
export const COOK_TIMES=[3.5,3.5,5.8,6.5,4.8];
export const PAINTS=[{name:'Harbour teal',color:'#286e69'},{name:'Chilli red',color:'#b94435'},{name:'Marigold',color:'#d5a13f'},{name:'Lavender',color:'#8071a5'},{name:'Midnight',color:'#344b69'},{name:'Pistachio',color:'#789568'}];
export const STATIONS=[
 {name:'Sunday griddle',food:2,cost:280,level:5,icon:'🥞',description:'Flip halfway through cooking. Catch the golden finish for perfect pancakes.'},
 {name:'Lantern wok',food:3,cost:420,level:7,icon:'🍜',description:'Two quick tosses, then a perfect finish. A lively new rhythm for your kitchen.'},
 {name:'Cloud cold station',food:4,cost:360,level:6,icon:'🍨',description:'Layer the parfait halfway through its chill, then collect while it sparkles.'}
];
export const EXTRA_RECIPES=[
 {name:'Maple Morning',food:2,toppings:2,price:18},{name:'Berry Brunch',food:2,toppings:5,price:20},
 {name:'Garden Noodles',food:3,toppings:4,price:21},{name:'Firecracker Bowl',food:3,toppings:5,price:23},
 {name:'Berry Cloud',food:4,toppings:1,price:17},{name:'Golden Sundae',food:4,toppings:6,price:19}
];
export const SAUCES=[['Ketchup','Mustard','Relish'],['Ketchup','Mustard','Relish'],['Berries','Maple','Herbs'],['Chilli','Sesame','Greens'],['Berries','Honey','Mint']];
export const FRIENDS=[
 {name:'Mia',person:0,spot:4,recipe:1,title:'One lunch, a new beginning',perk:'Campus ambassador · 12% more customers.',chapters:[
 {title:'The scholarship interview',text:'Mia has an interview after class and has forgotten lunch. “Something familiar might settle my nerves.”',request:'Serve Mia one Red Dog at Maple Campus.',choices:['Sponsor her sketchbook · $20','Talk through her interview'],after:['A fresh sketchbook helped her walk in feeling like an artist.','You rehearsed the first question together. She remembered to breathe.']},
 {title:'The midnight model',text:'Her first architecture project is due. Mia keeps returning for a quick lunch between studio sessions.',request:'Serve Mia two Red Dogs while her patience is above half.',choices:['Fund her model materials · $20','Share your own first-day story'],after:['Your name is written under a tiny cardboard café in her model.','She stopped comparing her beginning to everyone else’s finish.']},
 {title:'A place for everyone',text:'Mia is presenting a community kitchen design. She wants the food that made this city feel like home.',request:'Serve Mia three perfectly cooked Red Dogs.',choices:['Sponsor the exhibition · $20','Help welcome her classmates'],after:['Mia won the community prize. A little cart appears in her final drawing.','Her classmates filled the exhibition, and now tell everyone about your kitchen.']}
 ]},
 {name:'Remy',person:11,spot:7,recipe:3,title:'A song for the street',perk:'Busker’s recommendation · +$1 on quick-order tips.',chapters:[
 {title:'An empty guitar case',text:'Remy plays outside the gallery every afternoon. Today the case is empty, but the song is lovely.',request:'Serve Remy one The Works at the Arts Quarter.',choices:['Tip the next song · $20','Introduce Remy to your queue'],after:['The first tip became a whole afternoon of music.','Your customers stayed to listen. Someone asked for an encore.']},
 {title:'Five minutes to soundcheck',text:'A café has offered Remy a first paid set. There is barely time to eat before soundcheck.',request:'Serve Remy two The Works orders with more than half patience.',choices:['Help rent an amplifier · $20','Make a handwritten set list'],after:['The amplifier carried the quiet songs all the way to the back.','The set list ended with a new song called “Little Kitchen”.']},
 {title:'The hometown encore',text:'Remy has a slot at the city festival. The crew wants a taste of the kitchen behind the song.',request:'Serve Remy three perfectly cooked The Works orders.',choices:['Sponsor the stage sign · $20','Bring the neighbourhood along'],after:['Your kitchen’s name glowed beside the stage.','Your regulars sang the chorus louder than the speakers.']}
 ]},
 {name:'Nina',person:15,spot:5,recipe:0,title:'A warm meal after midnight',perk:'Nurse’s calm · every customer gets 3 extra seconds.',chapters:[
 {title:'The last train home',text:'Nina has finished her first hospital night shift. “A Classic, please. I forgot what lunch feels like.”',request:'Serve Nina one Classic at Central Station.',choices:['Buy the ward a thank-you card · $20','Listen to her first-shift story'],after:['The card now sits above the ward kettle.','Someone finally asked how her day had been.']},
 {title:'A break between calls',text:'Nina is training new nurses and trying to give each of them a proper break. Time is precious.',request:'Serve Nina two Classics with more than half patience.',choices:['Stock the staff-room tea tin · $20','Plan a regular lunch stop'],after:['There is always a cup waiting when the next shift arrives.','A small dependable break became part of the team’s day.']},
 {title:'The people who keep us going',text:'The ward has nominated Nina for an award. She wants to celebrate somewhere that knows her name.',request:'Serve Nina three perfectly cooked Classics.',choices:['Sponsor the celebration · $20','Invite the whole night shift'],after:['Nina thanked the city’s smallest kitchen in her speech.','The night shift came in laughing. For once, nobody ate alone.']}
 ]}
];
export const STAFF=[
 {name:'Pip',person:9,role:1,cost:180,wage:12,level:4,title:'The lemonade optimist',description:'Pours requested lemonade once food is on the board.'},
 {name:'Sol',person:10,role:2,cost:240,wage:16,level:5,title:'The neighbourhood runner',description:'Orders a $20 delivery when stock drops below eight. Uses the same delivery queue as you.'},
 {name:'Tess',person:5,role:3,cost:320,wage:20,level:6,title:'The patient grill apprentice',description:'Starts the selected order on an empty station and handles flips, tosses and layers. You collect, dress and serve.'}
];
export const ROLES=['Off duty','Drinks','Deliveries','Grill'];
export const JOBS=[
 {name:'A garden wedding',subtitle:'Two families. One beautiful lunch.',brief:'A relaxed garden reception needs 18 plates, including four perfect dishes. Keep departures to three or fewer.'},
 {name:'The Lantern Festival',subtitle:'Your signature on the city’s biggest night.',brief:'Serve 24 guests, six perfect plates and two signature dishes. No more than four guests may leave. Bring two new stations and your signature recipe.'},
 {name:'Your opening night',subtitle:'The little cart becomes a place to belong.',brief:'Open your Orchard restaurant with 22 plates, eight perfect dishes and two signatures. Keep departures to three or fewer. Hire a team to share the rush.'}
];
export const RADIO=[
 {title:'Encore, then everyone eats',forecast:'The Arts Quarter concert may finish early. Listen for the crowd leaving the stage.',alert:'The concert just ended! Hungry music fans are heading to the Arts Quarter from 55–115s.',target:7},
 {title:'A change in the weather',forecast:'A shower is crossing the bay. Covered pitches may get busy later.',alert:'Rain at 55–115s! Crowds shelter at offices, Old Town, the station, Copperworks and Lantern Market.',target:5},
 {title:'Twenty lunches, one little kitchen',forecast:'An office manager may call for a lunch order. Keep ingredients in reserve.',alert:'Office line: twenty Classics by 150s earns a $160 bonus and 90 XP. Accept in Town radio.',target:1}
];
