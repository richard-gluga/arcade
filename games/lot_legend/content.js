export const DAYS=8, DAY_SECONDS=210, WORLD={w:1680,h:1120};
export const CARS=[
 {id:'bean',name:'Bean Sprout',tag:'Little car. Big personality.',price:16000,commission:420,color:'#f4bd47',type:'HATCHBACK',stats:{economy:5,space:1,safety:3,performance:1,luxury:1,green:3},x:230,y:365},
 {id:'nest',name:'Nest Wagon',tag:'For your precious cargo. And children.',price:29000,commission:720,color:'#79b8b4',type:'FAMILY WAGON',stats:{economy:3,space:5,safety:5,performance:2,luxury:2,green:2},x:500,y:365},
 {id:'volt',name:'Virtue EV',tag:'Quietly judging the other cars.',price:38000,commission:980,color:'#f3eee0',type:'ELECTRIC',stats:{economy:5,space:3,safety:4,performance:3,luxury:3,green:5},x:770,y:365},
 {id:'roar',name:'Ego GT',tag:'Zero to midlife in 3.8 seconds.',price:46000,commission:1350,color:'#e67454',type:'SPORTS COUPE',stats:{economy:1,space:1,safety:2,performance:5,luxury:4,green:1},x:230,y:570},
 {id:'hauler',name:'Big Deal XL',tag:'For hauling things. Mostly opinions.',price:35000,commission:890,color:'#8ca886',type:'PICKUP',stats:{economy:1,space:5,safety:4,performance:4,luxury:2,green:1},x:500,y:570},
 {id:'velvet',name:'Velvet Royale',tag:'A corner office with cupholders.',price:58000,commission:1800,color:'#b19ccc',type:'LUXURY SEDAN',stats:{economy:2,space:3,safety:4,performance:4,luxury:5,green:2},x:770,y:570},
 {"id":"coupon","name":"Coupon Compact","tag":"A glovebox with a credit rating.","price":13000,"commission":330,"color":"#ef9fbe","type":"CITY CAR","base":0,"edition":1,"stats":{"economy":5,"space":2,"safety":2,"performance":1,"luxury":1,"green":3},"deliveryNote":"The factory removed one cupholder to keep the price down. Gary calls the remaining one exclusive."},
 {"id":"relay","name":"Nest Relay","tag":"Seven seats. Twelve recurring arguments.","price":27000,"commission":660,"color":"#debd69","type":"PEOPLE MOVER","base":1,"edition":1,"stats":{"economy":2,"space":5,"safety":4,"performance":2,"luxury":2,"green":2},"deliveryNote":"The sliding doors are for children. The sliding payment schedule is for management."},
 {"id":"lite","name":"Virtue Lite","tag":"Carbon-neutral intentions. Petrol sold separately.","price":31000,"commission":820,"color":"#93c997","type":"HYBRID","base":2,"edition":1,"stats":{"economy":5,"space":3,"safety":4,"performance":2,"luxury":2,"green":4},"deliveryNote":"It is a hybrid: part car, part opportunity to correct people at dinner."},
 {"id":"peacock","name":"Peacock Roadster","tag":"The roof left before your dignity did.","price":41000,"commission":1250,"color":"#57bfd1","type":"ROADSTER","base":3,"edition":1,"stats":{"economy":2,"space":1,"safety":2,"performance":5,"luxury":3,"green":1},"deliveryNote":"The boot fits one overnight bag or the confidence of a man who says \u201cinvestment piece.\u201d"},
 {"id":"rabbit","name":"Task Rabbit","tag":"No lifestyle. Just load space.","price":31000,"commission":760,"color":"#e3e3be","type":"WORK VAN","base":4,"edition":1,"stats":{"economy":3,"space":5,"safety":4,"performance":3,"luxury":1,"green":2},"deliveryNote":"It arrives without a lifestyle brochure. Marketing has reported it missing."},
 {"id":"velour","name":"Velour Executive","tag":"Budget luxury. Premium insecurity.","price":52000,"commission":1550,"color":"#c68492","type":"EXECUTIVE SEDAN","base":5,"edition":1,"stats":{"economy":3,"space":3,"safety":4,"performance":3,"luxury":5,"green":3},"deliveryNote":"The wood trim is imitation. The need for approval is authentic."},
 {"id":"humble","name":"Humble Hybrid","tag":"Frugality with a slightly larger invoice.","price":19500,"commission":540,"color":"#9fc6e8","type":"HYBRID HATCH","base":0,"edition":2,"stats":{"economy":5,"space":2,"safety":4,"performance":2,"luxury":2,"green":4},"deliveryNote":"A car for people who calculate savings. Please do not let them calculate our margin."},
 {"id":"witness","name":"Witness Wagon","tag":"Five-star safety. One-star back-seat reviews.","price":32500,"commission":880,"color":"#db885e","type":"SAFETY WAGON","base":1,"edition":2,"stats":{"economy":4,"space":4,"safety":5,"performance":3,"luxury":3,"green":3},"deliveryNote":"The children gave it one star because it still goes to school."},
 {"id":"halo","name":"Halo Long Range","tag":"Drive farther from the charging conversation.","price":48000,"commission":1420,"color":"#b9a9e1","type":"LONG-RANGE EV","base":2,"edition":2,"stats":{"economy":5,"space":3,"safety":5,"performance":4,"luxury":4,"green":5},"deliveryNote":"The battery lasts longer than most dealership promises. Legal asked us to remove \u201cmost.\u201d"},
 {"id":"torque","name":"Torque Apology","tag":"Sorry about the noise. Not that sorry.","price":54000,"commission":1680,"color":"#d6a857","type":"GRAND TOURER","base":3,"edition":2,"stats":{"economy":1,"space":2,"safety":3,"performance":5,"luxury":5,"green":1},"deliveryNote":"The exhaust has three settings: neighbour, enemy and divorce proceedings."},
 {"id":"xxl","name":"Compensator XXL","tag":"A small business. An enormous bonnet.","price":41000,"commission":1180,"color":"#7a9cb5","type":"HEAVY PICKUP","base":4,"edition":2,"stats":{"economy":1,"space":5,"safety":3,"performance":5,"luxury":2,"green":1},"deliveryNote":"The turning circle has its own postcode. We describe this as local presence."},
 {"id":"nepotism","name":"Nepotism Limo","tag":"Self-made. Chauffeur-driven.","price":66000,"commission":2100,"color":"#5e9e93","type":"LIMOUSINE","base":5,"edition":2,"stats":{"economy":1,"space":5,"safety":4,"performance":2,"luxury":5,"green":2},"deliveryNote":"The rear seats have more legroom than the graduate scheme has opportunities."},
];
// The original six pitches stay in place so existing careers resume on familiar ground.
export const DISPLAYS=[...CARS.slice(0,6).map((c,car)=>({car,x:c.x,y:c.y,zone:'showroom'})),
 {car:5,x:1135,y:365,zone:'premium'},{car:3,x:1435,y:365,zone:'premium'},
 {car:2,x:1135,y:620,zone:'premium'},{car:4,x:1435,y:620,zone:'premium'},
 {car:0,x:350,y:865,zone:'delivery'},{car:1,x:705,y:865,zone:'delivery'}];
export const STAFF_BAY={x:150,y:871,w:96,h:150};
export const EXIT={x:1536,y:1008};
export const zoneAt=(x,y)=>y>750?(x>1000?'THE COFFEE CLAUSE':'DELIVERY PLAZA'):x>970?'PREMIUM PAVILION':'THE MAIN SHOWROOM';
export const TACTICS={
 push:{name:'Assumed urgency',risk:2},mirror:{name:'Instant best friend',risk:1},
 hype:{name:'Ego inflation',risk:2},payment:{name:'Monthly-payment fog',risk:3},guilt:{name:'Parental guilt',risk:3},
 manager:{name:'Manager theatre',risk:3},scarcity:{name:'Imaginary other buyer',risk:3},assume:{name:'Assumptive close',risk:2}
};
export const TYPES=[
 {id:'starter',label:'First-time buyer',need:'economy',second:'safety',budget:21000,color:'#dcad57',quote:'I need something reliable. My current car is a bus pass.',clue:'Watches every dollar. A little reassurance goes a long way.',objection:'My spreadsheet says I should sleep on it.',best:'numbers'},
 {id:'family',label:'Family planner',need:'safety',second:'space',budget:34000,color:'#7eacbe',quote:'Two kids, one dog, and a startling amount of sports equipment.',clue:'Checks the back seats before even looking at the paint.',objection:'Can I really trust this thing with the family?',best:'proof'},
 {id:'speed',label:'Weekend hero',need:'performance',second:'luxury',budget:51000,color:'#dd785e',quote:'It needs to say “I made it.” Ideally very loudly.',clue:'Keeps making engine noises under their breath.',objection:'The place down the road says theirs is quicker.',best:'drive'},
 {id:'eco',label:'Planet enthusiast',need:'green',second:'economy',budget:42000,color:'#8fa879',quote:'I brought a reusable shopping bag for the keys.',clue:'Asks where the charging stations are.',objection:'What about the running costs?',best:'numbers'},
 {id:'boss',label:'Corner-office energy',need:'luxury',second:'performance',budget:65000,color:'#b093be',quote:'My promotion needs a parking space.',clue:'Has called three separate things “a statement piece.”',objection:'I need to feel this is something special.',best:'drive'},
 {id:'tradie',label:'Practical professional',need:'space',second:'performance',budget:40000,color:'#d4aa76',quote:'If it can’t carry a ladder, it’s a handbag.',clue:'Measures the boot with a suspiciously long tape measure.',objection:'Will it actually stand up to a real day of work?',best:'proof'},
 {id:'bargain',label:'Deal detective',need:'economy',second:'space',budget:32000,color:'#7ca6a0',quote:'I’ve visited six dealerships. You’re currently in my top six.',clue:'Already has the calculator app open.',objection:'Your competitor has a “once-ever” sale every Tuesday.',best:'numbers'},
 {id:'browser',label:'Just looking™',need:'luxury',second:'economy',budget:39000,color:'#9e9bba',quote:'Just looking. Unless you give me a reason not to.',clue:'Interested, but allergic to pressure. Likes a patient approach.',objection:'I wasn’t actually planning to buy today.',best:'space'},
];
export const NAMES=['Jamie','Morgan','Alex','Sam','Taylor','Robin','Casey','Jordan','Avery','Drew','Frankie','Charlie','Harper','Quinn','Riley','Parker','Cameron','Jules','Blake','Remy','Sasha','Billie','Reese','Sky'];
export const RIVALS=[{name:'Chad',color:'#c78073',line:'Coffee is for closers. I brought a thermos.'},{name:'Deb',color:'#91a7c0',line:'Twenty years here. I can hear a finance approval.'},{name:'Gary',color:'#b2a279',line:'Just let me check with my manager. It’s me. I’m my manager.'}];
export const EVENTS=[
 {title:'Fresh starts',text:'A new month. A clean whiteboard. The same suspicious balloons.',bonus:'bean'},
 {title:'Family Saturday',text:'More family buyers today. The complimentary juice boxes are doing numbers.',bonus:'nest'},
 {title:'Payday parade',text:'Budgets are 12% higher. Suddenly “just looking” sounds less convincing.',bonus:'velvet'},
 {title:'Green machine',text:'Eco buyers are out in force. Even the inflatable tube man is low-emission.',bonus:'volt'},
 {title:'Trade-up Tuesday',text:'Practical buyers have big plans. Today’s work vehicle earns an extra $200 per sale.',bonus:'hauler'},
 {title:'Weekend horsepower',text:'Sports-car fans are arriving. Someone has already said “torque” eleven times.',bonus:'roar'},
 {title:'The big lot sale',text:'A busy floor today. Everybody wants a deal. Nobody wants the paperwork.',bonus:'bean'},
 {title:'The final push',text:'Last shift of the month. One sale can change the whiteboard.',bonus:'velvet'},
];
export const UPGRADES=[
 {id:'charm',name:'People skills',icon:'chat',desc:'+5 starting commitment per level. Unlock Emergency humility to soften a caught bluff.',cost:800},
 {id:'shoes',name:'Closing shoes',icon:'shoe',desc:'Walk 14% faster per level. Fetch spec-sheet evidence faster in conversations.',cost:650},
 {id:'notebook',name:'Little black book',icon:'book',desc:'Customers wait 15% longer; returns gain +5 per level. Unlock remembered-thread conversations.',cost:950},
];
export const EXTRAS=[
 {id:'care',name:'The Worry Delete package',price:650,commission:170,text:'“Three services and roadside help. The one brochure our lawyers actually like.”',need:['safety','space']},
 {id:'finish',name:'Executive Splash Shield',price:900,commission:260,text:'“Ceramic coat. Fancy mats. Protection from rain with poor credit.”',need:['luxury','performance']},
 {id:'green',name:'The Virtue Bundle',price:500,commission:140,text:'“Eco tyres and charging advice. A smaller footprint. A larger invoice.”',need:['green','economy']},
 {id:'air',name:'Artisanal tyre air',price:1200,commission:420,text:'“Regular air is 78% nitrogen. Ours is 100% commission potential.” Easier to bury in monthly payments.',need:[]},
];
export const GREETINGS=[
 {id:'listen',title:'“What do you need? Apart from a salesperson who listens.”',hint:'Read the customer · +trust · the suspiciously honest option'},
 {id:'joke',title:'“Can I interest you in a free coffee and a financially significant afternoon?”',hint:'Break the ice · most people appreciate the warning'},
 {id:'push',title:'“Congratulations. You look pre-approved for a decision.”',hint:'Assumed urgency · works on eager buyers; wary shoppers push back',tactic:true},
 {id:'mirror',title:'“No way. My cousin is also… whatever you just said.”',hint:'Instant best friend · easy rapport, unless they smell the script',tactic:true}
];
export const PITCHES=[
 {id:'needs',title:'“It does what you asked. I’m as surprised as you are.”',hint:'Match their priorities · a strong fit earns real commitment'},
 {id:'drive',title:'“Take a lap. Imagine your neighbour watching.”',hint:'Play a three-stop test drive · show the car’s strengths; weak demonstrations can backfire'},
 {id:'hype',title:'“You’re not buying a car. You’re buying the person your ex checks on.”',hint:'Ego inflation · sells status, even when the car is a terrible fit',tactic:true},
 {id:'payment',title:'“Let’s stop saying ‘total price’. Such a negative little phrase.”',hint:'Monthly-payment fog · stretches the spending ceiling to 165% of budget',tactic:true},
 {id:'guilt',title:'“Of course you can put a price on your family’s happiness. I just wouldn’t.”',hint:'Parental guilt · strong on family buyers; awkward on everyone else',tactic:true}
];
export const OBJECTIONS=[
 {id:'numbers',title:'“Here’s the full cost. Yes, including the bits in tiny font.”',hint:'Show the numbers · best for practical and budget-minded buyers'},
 {id:'proof',title:'“Actual evidence. We keep it in a drawer marked ‘last resort’.”',hint:'Show safety, space and service records · reassurance that holds up'},
 {id:'drive',title:'“One more lap. This time, use the heated seat emotionally.”',hint:'Play the test drive · one trip per customer; each choice matters'},
 {id:'space',title:'“Sleep on it. The car, ideally, in a bed separately.”',hint:'Give them breathing room · especially good for just-looking customers'},
 {id:'manager',title:'“Let me fight my manager.” [Go behind a plant. Nod at nobody.]',hint:'Enter the manager’s office · push your luck for a bigger commitment boost; getting caught hurts',tactic:true},
 {id:'scarcity',title:'“Another buyer is on the way. Very real person. Terrific elbows.”',hint:'Invent competition · indecisive and status buyers hate missing out',tactic:true}
];
export const cash=n=>'$'+Math.round(n).toLocaleString('en-US');
export const rank=n=>n>=70?'Lot legend':n>=40?'Sales manager':n>=20?'Senior closer':n>=8?'Sales consultant':'New kid on the lot';
