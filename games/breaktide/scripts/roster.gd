extends RefCounted
## Stable fighter IDs also identify body atlas rows and color palettes.
enum { FLINT, RILL, ROOK, NYX, KITE, VEX, MAKO, BRASS, PEONY, VOLT, SUMI, TAIGA, REGENT, ZEPH, CORAL, CRAG, LUMA, BRIAR, HEX, COUNT }
const DATA = [
	{
		"name":"FLINT", "style":"Street boxer", "power":Color("ff471a"),
		"moves":["Sun Cannon","Burning Mast","Cinder Heel","RED HORIZON"],
		"tip":"Chain a jab into a medium punch, then launch with Burning Mast.",
		"speed":6.4, "might":1.0, "ranged":true, "rise_hits":1,
		"shot":{"speed":13,"height":253,"size":47}, "rush":{"speed":13,"hits":2,"height":233,"reach":209}
	},
	{
		"name":"RILL", "style":"Low sweeper", "power":Color("00dfff"),
		"moves":["Rip Current","Riptide","Reef Slide","GREAT DELUGE"],
		"tip":"Rip Current and Reef Slide both slip under standing guards.",
		"speed":7.5, "might":0.98, "ranged":true, "rise_hits":2,
		"shot":{"speed":15,"height":72,"size":59}, "rush":{"speed":16,"hits":1,"height":65,"reach":243}
	},
	{
		"name":"ROOK", "style":"Heavyweight", "power":Color("ffa70d"),
		"moves":["Iron Bell","Sky Hammer","Breakwater","LANDSLIDE"],
		"tip":"Breakwater absorbs one ordinary hit. Use Iron Bell up close.",
		"speed":5.2, "might":1.06, "ranged":false, "rise_hits":1,
		"shot":{"speed":9,"height":233,"size":81}, "rush":{"speed":11,"hits":1,"height":262,"reach":177}
	},
	{
		"name":"NYX", "style":"Phase runner", "power":Color("bd48ff"),
		"moves":["Twin Stars","Black Needle","Phase Shift","NIGHTFALL"],
		"tip":"Time Phase Shift to pass through a strike as you move in.",
		"speed":7.1, "might":1.03, "ranged":true, "rise_hits":2,
		"shot":{"speed":17,"height":279,"size":40}, "rush":{"speed":19,"hits":2,"height":254,"reach":191}
	},
	{
		"name":"KITE", "style":"Sky dancer", "power":Color("42ff7d"),
		"moves":["Gale Disc","Skyhook","Pinwheel","EYE OF THE STORM"],
		"tip":"Pinwheel hits overhead. Gale Disc climbs to catch jumpers.",
		"speed":7.8, "might":0.96, "ranged":false, "rise_hits":2,
		"shot":{"speed":12,"height":165,"size":55}, "rush":{"speed":14,"hits":3,"height":231,"reach":227}
	},
	{
		"name":"VEX", "style":"Spirit hunter", "power":Color("ff1764"),
		"moves":["Foxfire","Ghost Fang","Raking Claw","NINE LIVES"],
		"tip":"Follow the weaving Foxfire with a two-hit Raking Claw.",
		"speed":6.0, "might":1.05, "ranged":false, "rise_hits":1,
		"shot":{"speed":11,"height":240,"size":46}, "rush":{"speed":15,"hits":2,"height":268,"reach":204}
	},
	{
		"name":"MAKO", "style":"Stunt pilot", "power":Color("ff7b19"),
		"moves":["Sky Cutter","Jet Stream","Backdraft","TAILWIND"],
		"tip":"Sky Cutter hits on its return. Backdraft steps back before the kick.",
		"speed":7.2, "might":0.985, "ranged":true, "rise_hits":2,
		"shot":{"speed":17,"height":222,"size":53}, "rush":{"speed":17,"hits":1,"height":243,"reach":231}
	},
	{
		"name":"BRASS", "style":"Salvage diver", "power":Color("1cffd1"),
		"moves":["Depth Charge","Ballast Lift","Hull Clamp","CRUSH DEPTH"],
		"tip":"Depth Charge pauses before firing. Hull Clamp grabs through guard.",
		"speed":4.9, "might":1.06, "ranged":false, "rise_hits":1,
		"shot":{"speed":14,"height":148,"size":57}, "rush":{"speed":12,"hits":1,"height":227,"reach":115}
	},
	{
		"name":"PEONY", "style":"Fan dancer", "power":Color("ff53b1"),
		"moves":["Petal Fan","Ribbon Lift","Silk Wheel","FULL BLOOM"],
		"tip":"Petal Fan spreads at range. Silk Wheel opens low guards from above.",
		"speed":6.8, "might":1.035, "ranged":true, "rise_hits":2,
		"shot":{"speed":11,"height":203,"size":37}, "rush":{"speed":12,"hits":2,"height":245,"reach":216}
	},
	{
		"name":"VOLT", "style":"Thunder boxer", "power":Color("fff01f"),
		"moves":["Amp Spark","Live Wire","Short Circuit","OVERDRIVE"],
		"tip":"Amp Spark accelerates. Short Circuit slips through projectiles.",
		"speed":8.1, "might":0.95, "ranged":false, "rise_hits":3,
		"shot":{"speed":5,"height":263,"size":46}, "rush":{"speed":22,"hits":3,"height":256,"reach":197}
	},
	{
		"name":"SUMI", "style":"Ink master", "power":Color("76ffab"),
		"moves":["Ink Seal","Rising Reed","Still Water","FINAL STROKE"],
		"tip":"Ink Seal eats one shot. Still Water counters an early melee strike.",
		"speed":5.8, "might":1.025, "ranged":true, "rise_hits":1,
		"shot":{"speed":7,"height":213,"size":43}, "rush":{"speed":8,"hits":1,"height":211,"reach":218}
	},
	{
		"name":"TAIGA", "style":"Frost wrestler", "power":Color("6cbfff"),
		"moves":["Ice Fang","Snow Break","Wild Pounce","AVALANCHE"],
		"tip":"Ice Fang bounces. Leap over low attacks or finish with a close throw.",
		"speed":5.9, "might":0.99, "ranged":false, "rise_hits":1,
		"shot":{"speed":12,"height":144,"size":54}, "rush":{"speed":15,"hits":1,"height":167,"reach":193}
	},
	{
		"name":"REGENT", "style":"Abyss monarch", "power":Color("21ffe5"),
		"moves":["Undertow","Crown Break","Royal Charge","KING TIDE"],
		"tip":"Undertow dips then rises. Royal Charge drives forward with two strikes.",
		"speed":6.1, "might":1.02, "ranged":false, "rise_hits":2,
		"shot":{"speed":13,"height":214,"size":51}, "rush":{"speed":16,"hits":2,"height":244,"reach":206}
	},
	{
		"name":"ZEPH", "style":"Sky duelist", "power":Color("52adff"),
		"moves":["Dive Feather","Updraft","Talon Dive","JET FLOCK"],
		"tip":"Dive Feather sinks as it flies. Leap over low attacks with Talon Dive.",
		"speed":7.6, "might":1.01, "ranged":true, "rise_hits":2,
		"shot":{"speed":15,"height":296,"size":44}, "rush":{"speed":17,"hits":2,"height":183,"reach":212}
	},
	{
		"name":"CORAL", "style":"Reef boxer", "power":Color("ff5096"),
		"moves":["Air Pearl","Reef Hook","Drum Roll","RIPTIDE RUSH"],
		"tip":"Walk behind the slow Air Pearl. Drum Roll throws three quick punches.",
		"speed":6.6, "might":1.03, "ranged":false, "rise_hits":1,
		"shot":{"speed":8,"height":170,"size":51}, "rush":{"speed":13,"hits":3,"height":230,"reach":208}
	},
	{
		"name":"CRAG", "style":"Horn wrestler", "power":Color("ff852d"),
		"moves":["Fault Line","Stone Horn","Ram Wall","CALDERA"],
		"tip":"Fault Line hits low at close range. Ram Wall can absorb a hit as it starts.",
		"speed":5.4, "might":1.05, "ranged":false, "rise_hits":1,
		"shot":{"speed":12,"height":69,"size":72}, "rush":{"speed":14,"hits":1,"height":241,"reach":192}
	},
	{
		"name":"LUMA", "style":"Moon priestess", "power":Color("bc90ff"),
		"moves":["Twin Moons","Halo Lift","Veil Step","TOTAL ECLIPSE"],
		"tip":"Twin Moons cross in flight. Veil Step glides through ordinary shots.",
		"speed":6.2, "might":1.0, "ranged":true, "rise_hits":2,
		"shot":{"speed":12,"height":216,"size":38}, "rush":{"speed":17,"hits":2,"height":215,"reach":193}
	},
	{
		"name":"BRIAR", "style":"Thorn ranger", "power":Color("b1ff3c"),
		"moves":["Thorn Seed","Wild Vine","Root Sweep","OVERGROWTH"],
		"tip":"Thorn Seed shoots upward after a short roll. Crouch to guard Root Sweep.",
		"speed":7.1, "might":1.055, "ranged":false, "rise_hits":2,
		"shot":{"speed":13,"height":89,"size":49}, "rush":{"speed":16,"hits":1,"height":76,"reach":224}
	},
	{
		"name":"HEX", "style":"Glitch runner", "power":Color("ff21eb"),
		"moves":["Bit Skip","Overclock","Frame Shift","SYSTEM CRASH"],
		"tip":"Bit Skip moves in bursts. Frame Shift pauses briefly between strikes.",
		"speed":7.2, "might":1.04, "ranged":false, "rise_hits":3,
		"shot":{"speed":12,"height":236,"size":45}, "rush":{"speed":17,"hits":2,"height":233,"reach":211}
	}
]
