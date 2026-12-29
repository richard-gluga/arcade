extends RefCounted

# Two short turns per exchange. Save the key, never the text. The second
# field names the flight model to show when the pilot reopens a recording.
const CALLS={
	"buoy":["The fourth knock","buoy",
		"Mira Vale","I always tapped a fourth time for Mum.",
		"Vesper Control","Go ahead, Mira. We’ll keep this line open."],
	"broadcast":["Open frequency","kestrel",
		"Mira Vale","You put the Kestrel log on every frequency.",
		"Dock Nine","My dad’s on that tape. Can you play it again?"],
	"broker":["Exclusive rights","kestrel",
		"Broker","We bought the only copy. Take it off the air.",
		"Mira Vale","You bought a route. I know his voice by heart."],
	"choir":["Thaw cycle","choir",
		"Choir infirmary","Sixty-one years. My tea’s still in the flask.",
		"Mira Vale","Is there a Captain Vale on your list?"],
	"home":["The porch light","shuttle",
		"Captain Vale","You’ve got her laugh. How long did she wait?",
		"Mira Vale","All her life. Come in, Grandad. It’s cold."],
	"ferry":["A berth for Porchlight","porchlight",
		"Captain Vale","We’ve patched up a tug. I want to fly rescues.",
		"Mira Vale","She’s yours, pilot. Where do we send her?"],
	"vesper":["First watch","porchlight",
		"Porchlight","On station at Vesper. Got a call from Cinder.",
		"Belt miner","Sorry, first solo. Which one is the brake?"],
	"lumen":["The long watch","porchlight",
		"Porchlight","In orbit at Lumen. Who’s waving at us?",
		"Quay school","The entire second year. Wave back, please."],
	"safe":["A table for six","shuttle",
		"Lantern","Quay, tell the cook we’re coming in late.",
		"Lumen Quay","He’s been at the window since the Mayday."],
	"lost":["Six empty places","shuttle",
		"Lumen Quay","We lost the Lantern. Shut off the fountains.",
		"Quay school","We’ve filled the gym with drinking water."],
	"trade":["Delivery receipt","kestrel",
		"Dock Nine","Your first freight payment just cleared.",
		"Freight clerk","Frame the receipt. Soon you’ll need a ledger."],
	"refit":["The spare key","yard",
		"Dock Nine","Found a spare key behind your new dash.",
		"Yard chief","Keep it. The old owner locked himself out."],
	"tow":["Small passenger","shuttle",
		"Lifeline","Your tow’s in. We counted one extra heartbeat.",
		"Med bay","It’s a cat. It wants to see the pilot."],
	"harbour":["Night shift","port",
		"Harbour works","The new wings are taking power. Lights on!",
		"Night baker","My oven just chimed. First batch is yours."],
	"ace0":["The blind spot","vex",
		"Vex","You saw me coming. Who taught you that turn?",
		"Vesper Control","We teach it now. We slowed your tape down."],
	"ace1":["A borrowed voice","mother",
		"Mother Nine","One of my drones made it back without me.",
		"Drone 04","Requesting permission to keep my name."],
	"ace2":["The long shot","undertaker",
		"Undertaker","I had your canopy dead centre.",
		"Dock Nine","You hit a kettle. We’re sending you the bill."],
	"ace3":["Last off the deck","ashfall",
		"Ashfall","I need a count. How many pilots made it out?",
		"Lifeline","We’re still bringing them in. Stay with us."],
	"carrier":["All hands","core",
		"Bomber lead","The carrier’s gone. Look at all those flares.",
		"Lifeline","Drop your colours. We’re picking up both sides."],
	"signal":["The other sky","dial",
		"Chart desk","I’ve got two horizons on the same bearing.",
		"Mira Vale","Stay on that signal. I’ll mark the crossing."],
	"vault":["Return address","shrine",
		"Chart desk","Your first vault had a forwarding address.",
		"Mira Vale","It’s the house I grew up in. Who sent this?"],
	"chapter0":["Keepers","sun",
		"Beacon keeper","We sent a pulse every night. Even on Sundays.",
		"Mira Vale","My mother logged every one as a storm."],
	"chapter1":["Roll call","helix",
		"Meridian school","Attendance, please. Say your name after mine.",
		"Mira Vale","That’s Mum’s class. She never got on the ship."],
	"chapter2":["The orchard","sail",
		"Meridian gardener","What do you plant in a place you’ll never see?",
		"Mira Vale","Apples. Mum planted one the day I was born."],
	"chapter3":["Mooring rope","ark",
		"Tug master","We scuttled the escort. The pursuit went cold.",
		"Meridian watch","Keep the tugs. We’ll need them on the return."],
	"chapter4":["The listening post","buoy",
		"Meridian watch","Someone out there knows our three knocks.",
		"Mira Vale","Ask them for the fourth."],
	"chapter5":["An answer","garden",
		"Meridian watch","Four taps. The last one barely audible.",
		"Mira Vale","That’s us. Wake them up. I’ll stay on the line."],
	"refuge":["Lights on the water","kestrel",
		"Meridian traffic","Refuge is open. First civilian ship inbound.",
		"Vesper Control","Leave the big doors open. More behind her."],
	"citadel":["A place in formation","escort",
		"Meridian watch","Citadel online. Requesting our first orders.",
		"Vesper Control","Escort the school ferry. She’s late already."],
	"reunion":["A seed from home","garden",
		"Captain Vale","They saved a cutting from your mother’s tree.",
		"Mira Vale","Bring it home. I’ve got just the spot."],
	"veil0":["Ember Gulf • Glass","sun",
		"Kiln keeper","Hold your find to the light. See the street?",
		"Mira Vale","There’s a woman in the window. She moved."],
	"veil1":["Glass Sea • Frost","helix",
		"Chart desk","The ice kept a cast of every passing hull.",
		"Mira Vale","Check for the Kestrel. Look for a dent."],
	"veil2":["Viridian • Seeds","sail",
		"Meridian gardener","Put the artefact down on a little damp soil.",
		"Med bay","It’s put a root through the sample tray."],
	"veil3":["Rust March • Iron","ark",
		"Yard chief","That metal remembers the shape it used to be.",
		"Dock Nine","Give it room. I think it was a staircase."],
	"veil4":["Violet Veil • Time","dial",
		"Mira Vale","I left you a message. Did you get it?",
		"Vesper Control","We have it scheduled to arrive yesterday."],
	"veil5":["Pale Meridian • Dawn","garden",
		"Chart desk","Your find is bright enough to read by.",
		"Mira Vale","Turn the page. There’s a map on the back."],
	"boots":["A pair of red boots","dial",
		"Mira Vale","Those boots on Edenfall. Mum wore them.",
		"Chart desk","A clock in the Violet Veil lost a second."],
	"second":["The missing second","dial",
		"Chart desk","A girl in red boots, caught in time at Null.",
		"Mira Vale","Try the roots on the Viridian side."],
	"footsteps":["One step apart","sail",
		"Mira Vale","Match the two records. Listen to her soles.",
		"Child on tape","Three on the door. One with my heel."],
	"kite":["The test pilot","kite",
		"Yard chief","Three finds. I’ve unlocked the Kite for you.",
		"Test pilot","She turns on a thought. Think carefully."],
	"forge":["Under the hammer","dial",
		"Forge master","Your first Mythic rang all the bells at once.",
		"Night baker","Lovely. It’s four in the morning."],
	"eclipse":["A sleeping giant","eclipse",
		"Yard chief","The Eclipse is yours. We had to widen the bay.",
		"Dock Nine","Try to bring the door back in one piece."],
	"half":["The halfway house","port",
		"Chart desk","Twenty-four finds. Half a town on the chart.",
		"Mira Vale","That gap in the middle looks like a garden."],
	"ticket":["Homeward","garden",
		"Mira Vale","Read the fine print on the Last Ticket.",
		"Meridian steward","Valid for the bearer and all their children."],
	"all":["The forty-eighth door","garden",
		"Chart desk","All forty-eight fit. Shall I open the door?",
		"Mira Vale","Wait. Let me knock first."],
	"mythic":["The bell tower","shrine",
		"Forge master","All forty-eight bells. Hear that last note?",
		"Night baker","Yes. This time I stayed up for it."],
	"stronghold":["The other prisoners","sentry",
		"Lifeline","That Warden had a prison behind its guns.",
		"Prisoner seven","Can I borrow a radio? I owe someone a call."],
	"six":["Safe passage","corona",
		"Prisoner seven","The last stronghold went dark. I’m going home.",
		"Lifeline","We’ve left your seat by the window."],
}
const BEAT=5.8
const KNOCKS=["buoy","footsteps","chapter5","home","all"]
var history: Array=[]
var unread: Array=[]
var pending: Array=[]
var base:="" # Optional player order for the rescued crew.
var elapsed:=0.
var live:=""

func record(key: String):
	if key in history: return
	history.append(key)
	unread.append(key)
	pending.append(key)
	# A pilot who stays busy can read the older calls at port.
	if pending.size()>2:
		pending.pop_front()
		elapsed=0.
		live=""

# Evaluate permanent achievements at checkpoints, never in the flight loop.
# The order here is also the reading order when importing a pre-radio career.
func collect(f):
	if f.lesson.phase: return
	var p=f.pilot
	var a=f.galaxy
	var d: Dictionary=a.d
	if p.charted: record("buoy")
	if p.stripped: record("broadcast" if p.recorder=="public" else "broker")
	if p.convoy=="saved": record("safe")
	if p.convoy=="lost": record("lost")
	if p.archive: record("choir")
	if p.evac=="home":
		record("home")
		record("ferry")
	if p.deliveries>0: record("trade")
	for item in [5,9,10,11,12]:
		if item in p.owned: record("refit")
	if d.ports.has(true): record("harbour")
	for i in 4:
		if f.op.record.wins[i]>0: record("ace%d"%i)
	if f.op.record.fleet>0: record("carrier")
	var holds:=0
	var rescued:=false
	for id in range(1,a.STARS.size()):
		if a.has(id,3): rescued=true
		if a.stronghold(id) and a.has(id,6): holds+=1
	if rescued: record("tow")
	if holds: record("stronghold")
	if holds==6: record("six")
	if d.echoes.has(true): record("signal")
	if a.vaults()>0: record("vault")
	for region in 6:
		for i in 8:
			if d.echoes[49+region*8+i]:
				record("veil%d"%region)
				break
		if a.vaults(region)>=2: record("chapter%d"%region)
	if d.ending: record("refuge" if d.ending==1 else "citadel")
	if d.ending and p.evac=="home": record("reunion")
	if a.finds>=3: record("kite")
	if a.ascended: record("forge")
	if a.finds>=12 and a.ascended>=3: record("eclipse")
	if a.finds>=24: record("half")
	# Root Engine (Edenfall) and Lost Second (Null) can be found either way.
	if d.echoes[69] and "second" not in history: record("boots")
	if d.echoes[84] and "boots" not in history: record("second")
	if d.echoes[69] and d.echoes[84]: record("footsteps")
	if d.echoes[96]: record("ticket")
	if a.finds==48: record("all")
	if a.ascended==48: record("mythic")

func snapshot(f) -> Dictionary:
	collect(f)
	return {"history":history,"unread":unread,"pending":pending,"base":base,"reply":elapsed>=BEAT}

# Rebuild from permanent evidence first. A save from before Open Channel
# gets its past calls quietly, without broadcasting the whole campaign.
func restore(f,data):
	history=[]
	unread=[]
	pending=[]
	base=""
	live=""
	elapsed=0.
	if not data is Dictionary: data={}
	var order=data.get("history",[])
	if not order is Array or order.size()>CALLS.size(): order=[]
	if f.galaxy.d.echoes[84] and "second" in order: history.append("second")
	collect(f)
	if "ferry" in history:
		for key in ["vesper","lumen"]:
			if key in order: history.append(key)
		if data.get("base") in ["vesper","lumen"] and data.base in history: base=data.base
	var earned:=history
	history=[]
	unread=[]
	pending=[]
	for key in order+earned:
		if key not in earned or key in history: continue
		history.append(key)
		if data.get("unread") is Array and key in data.unread:
			unread.append(key)
			if data.get("pending") is Array and key in data.pending and pending.size()<2:
				pending.append(key)
	if not pending.is_empty() and data.get("reply")==true: elapsed=BEAT

func send_ferry(where: String):
	if "ferry" not in history or where not in ["vesper","lumen"]: return
	base=where
	record(where)

func read(key: String):
	unread.erase(key)
	if not pending.is_empty() and pending.front()==key:
		elapsed=0.
		live=""
	pending.erase(key)

func tick(f,dt: float):
	live=""
	if pending.is_empty(): return
	if f.lesson.phase or f.docked or f.op.active() or f.galaxy.busy() or f.galaxy.d.seeking: return
	if f.air_time>0 or f.remaining>0 or f.work>=0 or f.drill>=0 or f.galaxy.fold>0: return
	if f.pilot.convoy=="active" or f.op.record.offer>=0 or f.flash>0 or f.hull<35.: return
	if not f.shots.is_empty() or f.local_threat(): return
	live=pending.front()
	if live in KNOCKS:
		for time in f.lesson.KNOCKS:
			if elapsed<time and elapsed+dt>=time: f.cue.emit("knock")
		if elapsed<BEAT and elapsed+dt>=BEAT: f.cue.emit("knock")
	elif elapsed<BEAT and elapsed+dt>=BEAT: f.cue.emit("ui")
	elif elapsed==0.: f.cue.emit("knock")
	elapsed+=dt
	if elapsed>=BEAT*2.:
		read(live)
		f.dirty=true
