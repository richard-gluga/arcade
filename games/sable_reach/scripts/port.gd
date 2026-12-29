extends RefCounted

# IDs are shared by saves and the shipyard.
const ITEMS = ["Twin pulse","Rail lance","Flux repeaters","Shield array","Vector jets","Wayfarer",
	"Heat sink","Core drill","Cargo pods","Osprey","Bastion","Wraith","Hive","Kite","Eclipse"]
const PRICE = [0,530,710,360,420,2180,510,460,580,3950,3000,4200,5800,0,0]
const RANK = [0,2,4,0,0,9,3,2,4,19,12,17,23,0,0]
const INFO = [
	"Balanced volleys   /   640 m   /   485 m/s",
	"Precision penetrator   /   935 m   /   850 m/s",
	"High output at short range   /   455 m   /   550 m/s",
	"Utility   /   Adds 45 shield points",
	"Utility   /   Boost lasts 60% longer and runs 25% faster",
	"Freighter   /   155 hull, 8 bays, 2 utility slots and auto turret",
	"Utility   /   32% less heat on every volley",
	"Utility   /   Wider mining window and double mineral yield",
	"Utility   /   Three more cargo bays, 10% slower turns",
	"Interceptor   /   10 missiles, +30% turn and afterburner",
	"Bomber   /   175 hull, 85 shield, heavy homing torpedo",
	"Stealth   /   80 hull, 65 shield, cloak and ambush",
	"Carrier   /   188 hull, 95 shield, three attack drones",
	"Scout   /   Arc pulse hits nearby ships and refills boost",
	"Gunship   /   Overdrive cools guns and nearly doubles fire rate"
]
const GUNS = ["TWIN PULSE","RAIL LANCE","REPEATERS"]
const DAMAGE = [10.,49.,8.]
const HEAT = [4.3,16.,2.5]
const DELAY = [.143,.48,.071]
const RANGE = [640.,935.,455.]
const SPEED = [485.,850.,550.]
const COLORS = [Color("6cfff1"),Color("ffd762"),Color("abaaFF")]
const HULLS = ["SHRIKE","WAYFARER","OSPREY","BASTION","WRAITH","HIVE","KITE","ECLIPSE"]
const HULL_ITEM = [0,5,9,10,11,12,13,14]
const GOODS = ["Water cells","Helium fuel"]
const COST = [42,74]
const PORT_NAMES = ["Vesper Port","Lumen Quay"]
const STARTING_CREDITS = 80
const SHIELD_GAIN = 45

var atlas := preload("res://scripts/frontier.gd").new()
var mod := 0
var paint := false
var jets := false
var trim := false
var credits := STARTING_CREDITS
var kills := 0
var cargo := 0
var charted := false
var stripped := false
var owned := [0]
var weapon := 0
var ship := 0
var fitted := []
var rep := 0
var crystals := 0
var freight := 0
var origin := 0
var port := 0
var recorder := ""
var archive := false
var evac := "waiting"
var convoy := "waiting"
var deliveries := 0
var losses := 0

func armor() -> float: return [100.,155.,85.,175.,80.,188.,118.,210.][ship]+18.*atlas.level(0)+20.*int(atlas.d.ending==2)+4.*atlas.power[2]
func slots() -> int: return (2 if ship in [1,3,5,6,7] else 1)+int(atlas.ascended>=24)
func capacity() -> int: return [4,8,2,3,3,6,5,4][ship]+(3 if 8 in fitted else 0)+atlas.level(6)
func used() -> int: return cargo+freight+(2 if evac=="aboard" else 0)
func magazine() -> int: return [5,8,10,12,4,6,7,12][ship]+2*atlas.level(5)
func shields() -> float: return [60.,90.,50.,85.,65.,95.,80.,125.][ship]+(SHIELD_GAIN if 3 in fitted else 0)+12.*atlas.level(1)+3.*atlas.power[1]
func gun_range() -> float: return RANGE[weapon]*(1.32 if atlas.relic(4) else 1.)*(1.+.02*atlas.power[3])
func rate() -> float: return [1.,.84,1.3,.82,1.18,.78,1.34,1.03][ship]*(.9 if 8 in fitted else 1.)
func gun_multiplier() -> float:
	return (1.+.08*atlas.level(2)+.03*atlas.rank(2))*(1.+.02*atlas.power[0])

# Estimate sustained fire, including a share of the hull power's output.
# Cargo, defence, unspent credits and unrelated research never raise opposition.
func firepower() -> float:
	var guns: float=DAMAGE[weapon]/DELAY[weapon]*gun_multiplier()
	if mod==5: guns*=1.48
	elif mod in [1,3,4,6,9,11]: guns*=1.16
	if ship==7: guns*=1.35
	return guns+[0.,17.,0.,31.,18.,42.,26.,0.][ship]

# A fraction of the extra firepower goes into tougher enemy armour, capped
# even at full mastery. A shield purchase is always a pure survival gain.
func opposition() -> float:
	return clampf((firepower()-110.)/360.,0.,1.)

func rank_name() -> String:
	if rep>=19: return "ACE"
	if rep>=9: return "CAPTAIN"
	if rep>=4: return "RANGER"
	return "ROOKIE"

func mineral_price(where: int) -> int:
	return (82+atlas.zone()*18 if atlas.remote() else [65,95][where]) + (14 if recorder=="public" else 0)

func market(where: int) -> int:
	# A lost convoy makes water scarce. A safe lane pays a fuel export premium.
	if where==1: return 160 if convoy=="lost" else 112
	return 189 if convoy=="saved" else 146

func visit(where: int) -> int:
	port = where
	var sale_external:=atlas.commerce(self,where)
	var sale := cargo*mineral_price(port)+crystals*65
	if evac=="aboard" and not atlas.remote():
		evac = "home"
		sale += 680
		rep += 3
	if cargo>0: rep += 1+int(cargo>=4)
	cargo = 0
	crystals = 0
	if freight>0 and origin!=port and not atlas.remote():
		sale += freight*market(port)
		rep += 1+int(freight>=4)
		deliveries += 1
		freight = 0
	credits += sale
	return sale+sale_external

func buy_freight() -> String:
	if used()>=capacity(): return "Hold full"
	if atlas.remote():
		var price:=atlas.ask(atlas.current())
		if credits<price: return "Need %d CR per crate"%price
		atlas.d.origin=atlas.current()
		origin=0
		credits-=price
		freight+=1
		return "Loaded   /   %d of %d bays"%[used(),capacity()]
	if credits<COST[port]: return "Need %d CR per crate"%COST[port]
	atlas.d.origin=0
	origin = port
	credits -= COST[port]
	freight += 1
	return "%s loaded   /   %d of %d"%[GOODS[port],used(),capacity()]

func rescue() -> int:
	var fee := mini(credits,clampi(ceili(credits*.12),35,280))
	credits -= fee
	cargo = 0
	crystals = 0
	freight = 0
	if evac=="aboard": evac = "waiting"
	atlas.d.origin=0
	losses += 1
	return fee

func active(item: int) -> bool:
	if item<3: return weapon==item
	if item in HULL_ITEM: return HULL_ITEM[ship]==item
	return item in fitted

func hull_requirement(item: int) -> String:
	if item==13 and atlas.finds<3: return "Find %d more artefacts"%(3-atlas.finds)
	if item==14:
		if atlas.finds<12: return "Find %d more artefacts"%(12-atlas.finds)
		if atlas.ascended<3: return "Forge %d more Mythics"%(3-atlas.ascended)
	return ""

func trade(item: int) -> String:
	if item<0 or item>=ITEMS.size(): return "Invalid item"
	if hull_requirement(item)!="": return hull_requirement(item)
	if item not in owned:
		if rep<RANK[item]: return "Earn %d more reputation"%(RANK[item]-rep)
		if credits<PRICE[item]: return "Need %d more credits"%(PRICE[item]-credits)
	var previous := fitted.duplicate()
	var hull_before := ship
	var hull_item := item>0 and item in HULL_ITEM
	if hull_item:
		ship = 0 if active(item) else HULL_ITEM.find(item)
		while fitted.size()>slots(): fitted.pop_front()
	elif item>=3:
		if item in fitted: fitted.erase(item)
		else:
			if fitted.size()>=slots(): fitted.pop_front()
			fitted.append(item)
	if capacity()<used():
		ship = hull_before
		fitted = previous
		return "Deliver freight before reducing hold size"
	if item not in owned:
		credits -= PRICE[item]
		owned.append(item)
	if item<3: weapon = item
	if hull_item: return HULLS[ship]+" ready for launch"
	return ITEMS[item]+(" equipped" if active(item) else " stored")
