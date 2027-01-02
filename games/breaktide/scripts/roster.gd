extends RefCounted
## Stable fighter IDs also identify body atlas rows and color palettes.
enum { FLINT, RILL, ROOK, NYX, KITE, VEX, MAKO, BRASS, PEONY, VOLT, SUMI, TAIGA, REGENT, ZEPH, CORAL, CRAG, LUMA, BRIAR, HEX, COUNT }
const DATA = [
	{
		"name":"FLINT", "style":"Street boxer", "power":Color("ff471a"),
		"moves":["Sun Cannon","Burning Mast","Cinder Heel","RED HORIZON"],
		"tip":"Light a fist with a medium punch or heavy kick. Fire before it cools.",
		"buttons":["Jab","Stoke","Toe tap","Push kick","Kiln wheel"],
		"speed":6.4, "might":0.955, "ranged":true, "rise_hits":1,
		"shot":{"speed":13,"height":253,"size":47}, "rush":{"speed":13,"hits":2,"height":233,"reach":209}
	},
	{
		"name":"RILL", "style":"Low sweeper", "power":Color("00dfff"),
		"moves":["Rip Current","Riptide","Reef Slide","GREAT DELUGE"],
		"tip":"Catch their feet with a wave and pull them back into sweep range.",
		"buttons":["Paddle","Scoop","Ankle cut","Double scissor","Rudder slide"],
		"speed":7.5, "might":0.985, "ranged":false, "rise_hits":2,
		"rush":{"speed":16,"hits":1,"height":65,"reach":243}
	},
	{
		"name":"ROOK", "style":"Heavyweight", "power":Color("ffa70d"),
		"moves":["Bear Trap","Sky Hammer","Breakwater","LANDSLIDE"],
		"tip":"Grab a blocking rival up close. A jump beats the grab.",
		"buttons":["Elbow","Body blow","Knee","Shoulder drive","Ground smash"],
		"speed":5.2, "might":1.025, "ranged":false, "rise_hits":1,
		"rush":{"speed":11,"hits":1,"height":262,"reach":177}
	},
	{
		"name":"NYX", "style":"Phase runner", "power":Color("bd48ff"),
		"moves":["Back Stitch","Black Needle","Phase Shift","NIGHTFALL"],
		"tip":"Blink behind a nearby rival. A corner leaves you in front.",
		"buttons":["Knife tip","Reverse cut","Shin check","Fading heel","Blink axe"],
		"speed":7.1, "might":1.02, "ranged":false, "rise_hits":2,
		"rush":{"speed":19,"hits":2,"height":254,"reach":191}
	},
	{
		"name":"KITE", "style":"Sky dancer", "power":Color("42ff7d"),
		"moves":["Sky Vault","Skyhook","Pinwheel","EYE OF THE STORM"],
		"tip":"Vault up on contact. Press another attack to continue in the air.",
		"buttons":["Palm cut","Wing palm","Toe flick","Wind kick","Cartwheel"],
		"speed":7.8, "might":0.948, "ranged":false, "rise_hits":2,
		"rush":{"speed":14,"hits":3,"height":231,"reach":227}
	},
	{
		"name":"VEX", "style":"Spirit hunter", "power":Color("ff1764"),
		"moves":["Blood Mark","Ghost Fang","Raking Claw","NINE LIVES"],
		"tip":"Pounce to mark. Land a medium or heavy kick to drain 34 health.",
		"buttons":["Claw","Back rake","Ankle cut","Bite","Cross rake"],
		"speed":6.0, "might":1.065, "ranged":false, "rise_hits":1,
		"rush":{"speed":15,"hits":2,"height":268,"reach":204}
	},
	{
		"name":"MAKO", "style":"Stunt pilot", "power":Color("ff7b19"),
		"moves":["Sky Cutter","Jet Stream","Backdraft","TAILWIND"],
		"tip":"Hit twice with a returning blade. Dropkick to bounce out of reach.",
		"buttons":["Knife hand","Scoop","Knee","Low rudder","Dropkick"],
		"speed":7.2, "might":0.93, "ranged":true, "rise_hits":2,
		"shot":{"speed":17,"height":222,"size":53}, "rush":{"speed":17,"hits":1,"height":243,"reach":231}
	},
	{
		"name":"BRASS", "style":"Salvage diver", "power":Color("1cffd1"),
		"moves":["Depth Charge","Ballast Lift","Hull Clamp","CRUSH DEPTH"],
		"tip":"Drop a delayed torpedo. Reel them in low for Hull Clamp.",
		"buttons":["Piston","Chain jab","Boot stamp","Dredge","Anchor drop"],
		"speed":4.9, "might":1.125, "ranged":false, "rise_hits":1,
		"shot":{"speed":14,"height":148,"size":57}, "rush":{"speed":12,"hits":1,"height":227,"reach":115}
	},
	{
		"name":"PEONY", "style":"Fan dancer", "power":Color("ff53b1"),
		"moves":["Petal Fan","Ribbon Lift","Silk Wheel","FULL BLOOM"],
		"tip":"Throw three fans at once. Silk Wheel opens low guards from above.",
		"buttons":["Fan edge","Bloom","Toe flick","Silk turn","Parasol"],
		"speed":6.8, "might":1.015, "ranged":true, "rise_hits":2,
		"shot":{"speed":11,"height":203,"size":37}, "rush":{"speed":12,"hits":2,"height":245,"reach":216}
	},
	{
		"name":"VOLT", "style":"Thunder boxer", "power":Color("fff01f"),
		"moves":["Arc Fence","Live Wire","Short Circuit","OVERDRIVE"],
		"tip":"Strike at arm’s length with lightning. Dash on contact to close in.",
		"buttons":["Jab","Liver shot","Knee","Drive elbow","Flurry"],
		"speed":8.1, "might":1.005, "ranged":false, "rise_hits":3,
		"rush":{"speed":22,"hits":3,"height":256,"reach":197}
	},
	{
		"name":"SUMI", "style":"Ink master", "power":Color("76ffab"),
		"moves":["Ink Seal","Rising Reed","Still Water","FINAL STROKE"],
		"tip":"Ink Seal eats one shot. Still Water counters an early melee strike.",
		"buttons":["Quill","Brush stroke","Toe check","Underline","Ink slash"],
		"speed":5.8, "might":0.98, "ranged":true, "rise_hits":1,
		"shot":{"speed":7,"height":213,"size":43}, "rush":{"speed":8,"hits":1,"height":211,"reach":218}
	},
	{
		"name":"TAIGA", "style":"Frost wrestler", "power":Color("6cbfff"),
		"moves":["Ice Fang","Snow Break","Wild Pounce","AVALANCHE"],
		"tip":"Bounce ice off the floor. Use Avalanche to throw them behind you.",
		"buttons":["Frost claw","Scoop","Knee","Paw swipe","Maul"],
		"speed":5.9, "might":1.05, "ranged":false, "rise_hits":1,
		"shot":{"speed":12,"height":144,"size":54}, "rush":{"speed":15,"hits":1,"height":167,"reach":193}
	},
	{
		"name":"REGENT", "style":"Abyss monarch", "power":Color("21ffe5"),
		"moves":["Undertow","Crown Break","Royal Charge","KING TIDE"],
		"tip":"Hook them at long range. Use Edict up close to steal meter.",
		"buttons":["Haft check","Thrust","Ankle cut","Rising fork","Reap"],
		"speed":6.1, "might":1.125, "ranged":false, "rise_hits":2,
		"rush":{"speed":16,"hits":2,"height":244,"reach":206}
	},
	{
		"name":"ZEPH", "style":"Sky duelist", "power":Color("52adff"),
		"moves":["Downburst","Updraft","Talon Dive","JET FLOCK"],
		"tip":"Dive once from the air. Stand to block the diving kick.",
		"buttons":["Beak jab","Wing cut","Talon","Split kick","Updraft heel"],
		"speed":7.6, "might":1.035, "ranged":false, "rise_hits":2,
		"rush":{"speed":17,"hits":2,"height":183,"reach":212}
	},
	{
		"name":"CORAL", "style":"Reef boxer", "power":Color("ff5096"),
		"moves":["Spring Pool","Reef Hook","Drum Roll","RIPTIDE RUSH"],
		"tip":"Jump off your pool or jump after Body Pop to chase a juggle.",
		"buttons":["Jab","Loop hook","Stomp","Body pop","Double drum"],
		"speed":6.6, "might":1.06, "ranged":false, "rise_hits":1,
		"rush":{"speed":13,"hits":3,"height":230,"reach":208}
	},
	{
		"name":"CRAG", "style":"Horn wrestler", "power":Color("ff852d"),
		"moves":["Fault Line","Stone Horn","Ram Wall","CALDERA"],
		"tip":"Stomp out a row of pillars. Jump or crouch to avoid the low hit.",
		"buttons":["Horn tip","Shoulder","Stomp","Horn lift","Bulldozer"],
		"speed":5.4, "might":1.01, "ranged":false, "rise_hits":1,
		"rush":{"speed":14,"hits":1,"height":241,"reach":192}
	},
	{
		"name":"LUMA", "style":"Moon priestess", "power":Color("bc90ff"),
		"moves":["Starfall","Halo Lift","Veil Step","TOTAL ECLIPSE"],
		"tip":"Call down light where they stand. Walk out or block standing.",
		"buttons":["Half moon","Orbit","Toe flick","Veil heel","Halo"],
		"speed":6.2, "might":1.0, "ranged":false, "rise_hits":2,
		"rush":{"speed":17,"hits":2,"height":215,"reach":193}
	},
	{
		"name":"BRIAR", "style":"Thorn ranger", "power":Color("b1ff3c"),
		"moves":["Thorn Seed","Wild Vine","Root Sweep","OVERGROWTH"],
		"tip":"Plant a snare. A low guard stops the thorns from pinning you.",
		"buttons":["Thorn","Vine","Ankle cut","Vine lash","Snag"],
		"speed":7.1, "might":1.035, "ranged":false, "rise_hits":2,
		"rush":{"speed":16,"hits":1,"height":76,"reach":224}
	},
	{
		"name":"HEX", "style":"Glitch runner", "power":Color("ff21eb"),
		"moves":["Ghost Input","Overclock","Frame Shift","SYSTEM CRASH"],
		"tip":"Record a punch for a delayed overhead or a kick for a low echo.",
		"buttons":["Pixel","Slice","Shin check","Skip step","Crash"],
		"speed":7.2, "might":1.04, "ranged":false, "rise_hits":3,
		"rush":{"speed":17,"hits":2,"height":233,"reach":211}
	}
]
