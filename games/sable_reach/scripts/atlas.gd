extends RefCounted

# Stable star IDs are part of the save format. Star zero owns the original sector.
const Echoes=preload("res://scripts/echoes.gd")
const Veil=preload("res://scripts/veil.gd")
const STARS = ["Tethra",
	"Ilex","Pyre","Fallow","Cobalt","Saffron","Harrier","Cairn","Chime",
	"Rime","Esker","Mica","Frostfall","Nacre","Cirrus","Vela","Skadi",
	"Brine","Calyx","Anemone","Petrel","Tangle","Halite","Low Tide","Siren",
	"Jasper","Morrow","Orrery","Flint","Lacuna","Palisade","Kiln","Rook",
	"Parhelion","Silk","Murex","Heliotrope","Viola","Aster","Moth","Gloam",
	"Alba","Carillon","Umbra","Axiom","Orison","Fulcrum","Witness","Terminus"] + Veil.WORLDS
const REGIONS = ["Ember Gulf","Glass Sea","Viridian Shoals","Rust March","Violet Veil","Pale Meridian"]
const COLORS = ["ff9060","8edbff","52efbe","ffc25b","c89aff","fff2cc"]
const CLIMATE = ["Volcanic","Ice shelf","Ocean","Desert","Storm","Twilight"]
const EXPORT = ["Kiln glass","Cryogel","Seed pearls","Machine tools","Silk wire","Star maps"]
const BASE_PRICE = [49,71,84,107,133,150]
const GUILDS = ["Cartographers","Lifeline","Vanguard"]
const DUTY = ["","Mine ore","Map the orbit","Tow a lifeboat","Clear the patrol","Finish the run","Open the vault","Sell 2 crates"]
const SITES = ["Harbour","Lode","Observatory","Lost lifeboat","Blockade","Moon run","Sealed vault"]
const TRIAL = ["Cipher lock","Warden","Slipstream"]
const TITLES = ["The lighthouse","Voices in glass","A living sea","The barricade","Last watch","A light for all"]
const LOGS = [
	["A beacon with no power is still sending a pulse.","Its call sign belongs to the lost survey ship Meridian.","We found its next bearing in the ice."],
	["The ice holds recordings from a thousand ships.","Each claims the same hour of departure.","An entire fleet followed Meridian into the dark."],
	["A tiny garden grows inside the navigation console.","This was a seed ship. The fleet carried refugees.","They built a chain of harbours for those left behind."],
	["Broken warships surround a dock for civilian tugs.","The fleet sank its own escort to hide the trail.","Something was following them."],
	["An old watch officer left one last instruction.","Keep the beacon dark until we can guard it.","Ahead, thousands of sleeping ships await a signal."],
	["The beacon knows your ship. Its crew is waking.","Will you broadcast a refuge or fortify the passage?","Make your permanent choice at any dock workshop."]]
const RELICS = ["None","Fireheart","Ice mirror","Wild seed","Long arm","Quiet star","Dawn engine","Meridian"]
const EFFECTS = ["No relic equipped","Kills vent 40 heat and restore 25 boost.","Rebuild shields twice as fast.","Repair 6 hull on every hostile kill.","Extend gun range by 32%.","Reduce hull ability cooldowns by 30%.","Boost spends 40% less energy.","Complete all 48 vaults for a combined relic."]
const LAB = ["Plating","Deflector","Accelerator","Radiator","Thrusters","Magazine","Cargo rack","Survey lens"]
const BENEFITS = ["+18 hull per level","+12 shield per level","+8% primary gun damage per level","−6% heat per volley per level",
	"−7% boost cost per level","+2 missiles per level","+1 cargo bay per level","+12% beam speed and wider mining band per level"]
const MAX_LEVEL = 6
const PORT_TITLES = ["Exchange","Ring","Spire","Yard","Landing","Refinery","Haven","Station"]
const LETTERS = ["A","B","C","D","E","F","G","H"]
const PORT = Vector3(250,56,-601)
const START = Vector3.ZERO
const NONE = {"kind":"","step":0,"left":0.,"clock":0.,"hp":100.,"timer":0.,"trace":0.}
var d := {"id":0,"visits":[], "flags":[], "best":[], "ports":[], "origin":0, "turn":0,
	"prisms":0,"hunts":0,"mythic":[],"tech":[0,0,0,0,0,0],"reveal":false,
	"alloy":0,"science":0,"research":[0,0,0,0,0,0,0,0],"standing":[0,0,0],"contracts":[],
	"relic":0,"ending":0,"threat":0,"home":{},"event":{},"local":0.,"notice":-1,"sales":0,"seeking":false,"echoes":[]}
var points := []
var bodies := []
var veins := []
var rings := []
var mines := []
var stone_field := []
var secret:=Vector3.ZERO
var body_r := 0.
var moon_r := 0.
var ringed := false
var course_limit := 0.
# Rebuild on collection, vault completion, forging and load. Never scan
# the collection in weapon, steering or collision code.
var power := [0,0,0,0,0,0]
var finds := 0
var ascended := 0

func _init():
	for i in STARS.size():
		if i>=Veil.FIRST: d.mythic.append(false)
		d.visits.append(i==0)
		d.echoes.append(false)
		d.flags.append(0)
		d.best.append(0.)
		d.ports.append(false)
	d.event=NONE.duplicate()
	for i in 3: new_contract(i)

func current() -> int: return d.id
func remote() -> bool: return d.id!=0
func busy() -> bool: return d.event.kind!=""
func region(id: int) -> int: return (maxi(0,id-1)%48)>>3
func deep() -> bool: return current()>=Veil.FIRST
func grade(id: int) -> int:
	if id<Veil.FIRST or id>=STARS.size() or not d.echoes[id]: return 0
	return 1+int(has(id,6))+int(d.mythic[id-Veil.FIRST])

func recount():
	power.fill(0)
	finds=0
	ascended=0
	for id in range(Veil.FIRST,STARS.size()):
		var tier:=grade(id)
		power[region(id)]+=tier
		finds+=int(tier>0)
		ascended+=int(tier==3)

func forge(id: int) -> String:
	if id<Veil.FIRST or id>=STARS.size(): return "Unknown orbit"
	if grade(id)==0: return "Find the artefact first"
	if grade(id)==1: return "Open this planet’s vault first"
	if grade(id)==3: return "Already Mythic"
	if d.prisms<Veil.COST: return "Need %d more prisms"%(Veil.COST-d.prisms)
	d.prisms-=Veil.COST
	d.mythic[id-Veil.FIRST]=true
	recount()
	return Veil.NAMES[id-Veil.FIRST]+"   /   Mythic"

func lead() -> int: return [2,5,1,3,4,1,3,2][slot(current())]
func traceable() -> bool: return not deep() or has(current(),lead()) or discoveries(current())>=2
func hunt() -> int: return 2+(slot(current())+zone()+d.hunts*3)%4
func bounty() -> int: return 1+int(d.threat>=2)+(2 if d.hunts%4==3 else 0)
func blueprint(r: int) -> bool: return d.tech[r]==Veil.HUNT_LIMIT

func loot_tech() -> bool:
	var r:=zone()
	if blueprint(r): return false
	# Keep the same outcome on a reload. The sixth hunt is always a find.
	var rng:=RandomNumberGenerator.new()
	rng.seed=70361+current()*317+d.hunts*937
	d.tech[r]+=1
	if rng.randi_range(1,8)==1: d.tech[r]=Veil.HUNT_LIMIT
	return blueprint(r)

func zone() -> int: return region(d.id)
func slot(id: int) -> int: return maxi(id-1,0)%8
func star() -> String: return STARS[d.id]
func dock_name() -> String: return star()+" "+PORT_TITLES[slot(d.id)]
func title(id: int) -> String:
	if id==0: return dock_name()
	if id==6 and stronghold(current()): return "Stronghold"
	if id==6: return TRIAL[trial(d.id)]+" vault"
	return [star(),star()+" Lode",star()+" Array","Lost lifeboat",star()+" Watch",star()+" Dash"][id]
func climate(id: int) -> int: return (region(id)+[0,3,0,1,4,0,5,2][slot(id)])%6
func trial(id: int) -> int: return (slot(id)+region(id)*2+int(id>=Veil.FIRST))%3
func stronghold(id: int) -> bool:
	# One optional Warden vault per hidden region. Do not gate the campaign.
	return id>=Veil.FIRST and slot(id)>=5 and trial(id)==1
func has(id: int,site: int) -> bool: return (d.flags[id] & (1<<site))!=0
func discoveries(id: int) -> int:
	var result:=0
	for k in range(1,6): result+=int(has(id,k))
	return result
func vaults(area: int=-1) -> int:
	var n:=0
	for i in range(1,49):
		if (area==-1 or region(i)==area) and has(i,6): n+=1
	return n
func chapter() -> int:
	for r in 6:
		if vaults(r)<2: return r
	return 6
func unlocked(id: int) -> bool:
	if id<0 or id>=STARS.size(): return false
	if id>=Veil.FIRST: return d.echoes[id-48]
	return id==0 or region(id)<=chapter()
func echoes(r: int) -> int:
	var count:=0
	for i in 8: count+=int(d.echoes[1+8*r+i])
	return count
func mastery(ship: int) -> int:
	if ship>=6: return int(finds>=24)+int(finds==48)
	var n:=echoes(ship)
	return int(n>=3)+int(n==8)
func rank(g: int) -> int: return mini(5,int(d.standing[g])/4)
func relic(k: int) -> bool: return d.relic==k or d.relic==7
func level(k: int) -> int: return d.research[k]
func danger() -> int: return zone()+d.threat*2+2*int(deep())
func factor() -> float: return 1.+.19*zone()+.45*d.threat+.55*int(deep())
func trial_time() -> float: return 29.-zone()*.9-d.threat
func remaining() -> int: return maxi(0,3-discoveries(d.id))
func gate_count(site: int) -> int:
	return 8 if site==6 else 5+slot(d.id)%4
func event_site() -> int:
	return {"beam":2,"tow":3,"patrol":4,"race":5,"lock":6,"warden":6,"dash":6}.get(d.event.kind,0)

func new_contract(g: int):
	var serial: int=d.standing[g]
	var pool: int=mini(48,8*(chapter()+1))
	var id:=1+(serial*11+g*3+serial/3)%pool
	if serial>=2: id=1+8*mini(5,chapter())+(serial*3+g*2)%8
	var task: int=[[2,5,1,6],[3,7,3,1],[4,4,6,4]][g][serial%4]
	var c:=[id,task,450+region(id)*145+rank(g)*110,0]
	if d.contracts.size()==g: d.contracts.append(c)
	else: d.contracts[g]=c

func duty(f,site: int,amount:=1) -> String:
	for g in 3:
		var c: Array=d.contracts[g]
		if c[0]!=current() or c[1]!=site: continue
		c[3]+=amount
		if site==7 and c[3]<2: return "1 more crate for Lifeline"
		f.pilot.credits+=c[2]
		d.standing[g]+=1
		d.alloy+=2
		d.science+=1
		new_contract(g)
		return GUILDS[g]+"   +%d CR   +2 alloy   +1 data"%c[2]
	return ""

func product(id: int) -> int: return (slot(id)+2*region(id))%6
func demand(id: int) -> int: return (product(id)+1+(d.turn/3+region(id))%5)%6
func ask(id: int) -> int: return BASE_PRICE[product(id)]+(d.turn+id)%9
func bid(id: int,source: int,home_good:=0) -> int:
	if id==source: return 0
	var item:=product(source)
	var cost: int=BASE_PRICE[item] if source else [42,74][home_good]
	var surge:=1. if id!=0 and source!=0 and demand(id)==item else 0.
	return roundi(cost*(1.52+.35*int(d.ending==1)+surge+.09*abs(region(id)-region(source))+.08*rank(1)+.45*int(d.ports[id])))
func best_market(source: int) -> int:
	var best:=0
	var open:=mini(48,8*(chapter()+1))
	for i in range(1,STARS.size()):
		if i>open and (i<Veil.FIRST or not d.echoes[i-48]): continue
		if i!=source and bid(i,source)>bid(best,source): best=i
	return best
func commerce(p,port: int) -> int:
	# Home freight retains the original Vesper/Lumen economy between home ports.
	if not remote() and d.origin==0: return 0
	if p.freight<=0 or d.origin==d.id: return 0
	var n: int=p.freight
	var value:=n*bid(current(),d.origin,p.origin)
	d.turn+=1
	d.sales+=n
	d.alloy+=1+n/3
	p.rep+=1+int(n>=4)
	p.credits+=value
	p.deliveries+=1
	p.freight=0
	d.origin=0
	p.origin=port
	return value

func price(k: int) -> Array:
	var n:=level(k)+1
	return [200*n*n+180,2*n,1+n/2]
func workshop(p,k: int) -> String:
	if k<8:
		if level(k)>=MAX_LEVEL: return "Fully researched"
		var cost:=price(k)
		if p.credits<cost[0] or d.alloy<cost[1] or d.science<cost[2]: return "Need credits, alloy and data"
		p.credits-=cost[0]
		d.alloy-=cost[1]
		d.science-=cost[2]
		d.research[k]+=1
		return LAB[k]+"   /   Level "+str(level(k))
	if k==8:
		for i in 8:
			d.relic=(d.relic+1)%8
			if d.relic==0 or (d.relic==7 and vaults()==48) or (d.relic in range(1,7) and vaults(d.relic-1)>0): break
		return RELICS[d.relic]+" equipped"
	if k==9:
		if not remote(): return "Choose an outer harbour"
		if d.ports[d.id]: return "Harbour rebuilt"
		if not has(d.id,6): return "Open the local vault first"
		if p.credits<2400 or d.alloy<6: return "Need 2400 CR and 6 alloy"
		p.credits-=2400
		d.alloy-=6
		d.ports[d.id]=true
		return "Harbour rebuilt   /   Import bonus active"
	if k==10:
		if vaults()==0: return "Unlock a vault to raise danger"
		d.threat=(d.threat+1)%(mini(5,1+vaults()/4)+1)
		return "Threat level "+str(d.threat)
	return ""

func reset_event():
	d.event=NONE.duplicate()

func generate():
	recount()
	points.clear()
	bodies.clear()
	veins.clear()
	mines.clear()
	rings.clear()
	stone_field.clear()
	if not remote(): return
	var rng:=RandomNumberGenerator.new()
	rng.seed=547033+current()*3967
	var hand:=1. if current()%2 else -1.
	body_r=rng.randf_range(2810.,4450.)
	moon_r=rng.randf_range(930.,1710.)
	ringed=slot(current()) in [0,1,4,6]
	if deep(): ringed=not ringed
	var planet:=Vector3(-hand*body_r*.83,body_r*.49,-body_r*1.57)
	var moon:=Vector3(hand*rng.randf_range(8400.,12600.),rng.randf_range(10.,2350.),-rng.randf_range(7500.,12200.))
	var giant:=Vector3(-hand*21400,-2210,-26100)
	var start:=moon+Vector3(-hand*(moon_r+1400),100,2260.)
	points=[PORT,Vector3(-hand*rng.randf_range(1050,2100),-347,746),
		planet+Vector3(0,-body_r*.55,body_r+460),
		PORT+Vector3(hand*rng.randf_range(1450,2590),rng.randf_range(-760,880),rng.randf_range(2400,3600)),
		Vector3(hand*rng.randf_range(3500,5500),-522,-3040),start,giant+Vector3(850,2760,7860)]
	bodies=[[PORT,74.],[planet,body_r],[moon,moon_r],[giant,5200.],[points[2],27.],[points[3],17.]]
	for i in 6:
		var a:=i*TAU/6.
		veins.append(points[1]+Vector3(101*sin(a),62*cos(a),rng.randf_range(-32,32)))
	for i in 94:
		var origin: Vector3=points[[1,1,4,5,6][i%5]]
		var v:=Vector3(rng.randf_range(-900,900),rng.randf_range(-380,380),rng.randf_range(-930,930))
		if v.length()>290 and absf(v.x)>218: stone_field.append([origin+v,rng.randf_range(14,69)])
	for i in 2:
		var at: Vector3=points[i+5]
		for k in 8:
			var swing:=float(k>0)*(1.+i*.35)
			rings.append(at+Vector3(swing*rng.randf_range(-96,96),swing*rng.randf_range(-68,68),-k*(282.+i*36.)))
	course_limit=10.+gate_count(5)*3.9-zone()*.5
	secret=PORT+Vector3(hand*rng.randf_range(-1420,1420),rng.randf_range(1370,2460),rng.randf_range(1900,3560))
	if deep():
		# Keep the hidden cache clear of the orbital traffic plane.
		secret=Vector3(hand*rng.randf_range(-3600,3600),rng.randf_range(2600,4250),rng.randf_range(2100,5280))
	var tow: Vector3=points[3]
	var ortho:=Basis.looking_at(PORT-tow)
	for i in 9:
		var center:=tow.lerp(PORT,.14+.089*i)
		mines.append(center+ortho.x*rng.randf_range(-16,16))
		mines.append(center+ortho.y*float(1 if i%2 else -1)*67.+ortho.x*38.)
