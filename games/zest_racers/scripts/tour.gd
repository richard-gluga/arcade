extends RefCounted
## Save keys are the event indices. Never reorder released chapters.
const Race = preload("res://scripts/race.gd")
const CHAPTERS = ["First Splash","Fairground Fever","Into the Wild","After Hours","Storm Chasers","Grand Finale"]
const SIZE := 10
const NEED := 6
const METALS = ["Try again","Bronze","Silver","Gold"]
const TINT = [Color("90a5ce"),Color("ff9850"),Color("c1e4ff"),Color("ffe742")]
const EVENTS = [
	# Title, course, goal, targets from bronze to gold, CPU, direction and special rule.
	["Hello, Islands!",0,"place",[5,3,1],0,false,"Soda & shields"],
	["Slide School",1,"drifts",[3,6,13],0,false,""],
	["Jelly Jump",2,"tricks",[1,4,10],0,false,"Springs & jelly"],
	["Stopwatch",0,"time",[105,84,69],0,false,""],
	["Fruit Fight",10,"hits",[1,4,8],0,false,""],
	["Catch a Star",3,"medals",[1,2,3],0,false,""],
	["Chain Reaction",1,"peak",[2,5,8],0,false,"Soda only"],
	["Low Tide",0,"survive",[4,2,1],0,true,""],
	["First Flight",6,"turbo_count",[7,17,32],0,false,""],
	["Bay Champion",2,"place",[4,2,1],0,false,"Rival race"],

	["Wind Me Up",5,"turbo_count",[8,18,34],0,false,"Double skills"],
	["Sticky Business",8,"place",[4,2,1],0,false,"Jam & bees"],
	["Ring Toss",6,"tricks",[2,6,11],0,true,""],
	["Sugar Rush",11,"hits",[2,5,8],0,false,"Melon mayhem"],
	["Tunnel Vision",3,"time",[107,87,74],0,false,""],
	["Cannon Club",1,"hits",[2,7,13],0,true,"Chicken cannon"],
	["On the Ropes",5,"survive",[4,2,1],0,false,""],
	["Satin Slalom",2,"drifts",[4,8,13],1,true,""],
	["Dodge the Ducks",5,"scrapes",[110,89,77],1,true,"Shields only"],
	["Honey Crown",8,"place",[4,2,1],1,false,"Rival race"],

	["Lava Launch",4,"place",[4,2,1],1,false,"Trails & ice"],
	["Into the Mine",1,"medals",[1,2,3],1,false,""],
	["Snow Day",7,"drifts",[6,15,23],1,false,""],
	["Rock the Boat",3,"survive",[4,2,1],1,true,"Double skills"],
	["Lemon Squeeze",10,"hits",[2,5,9],1,false,"Chicken cannon"],
	["Twice as Nice",0,"peak",[5,6,8],1,true,"Springs & jelly"],
	["Flash Fire",4,"time",[101,86,73],1,true,""],
	["Shooting Stars",6,"tricks",[3,7,12],1,false,""],
	["Avalanche",7,"place",[3,2,1],1,true,"Melon mayhem"],
	["Volcano King",4,"place",[3,2,1],1,false,"Rival race"],

	["Last Train",9,"place",[4,2,1],1,false,"Portals only"],
	["Night Shift",5,"time",[99,84,72],1,true,""],
	["Disco Duel",11,"hits",[2,5,8],1,false,"Disco & bass"],
	["Cold Snap",7,"medals",[1,2,3],1,true,""],
	["All Aboard",3,"peak",[5,7,9],1,false,"Soda only"],
	["Stardust",6,"scrapes",[93,75,66],1,true,"Shields only"],
	["Harbor Lights",9,"survive",[4,2,1],1,true,""],
	["Fire & Ice",4,"hits",[5,10,18],1,false,"Trails & ice"],
	["Velvet Rope",2,"time",[104,88,75],1,false,""],
	["Orbit Breaker",6,"place",[3,2,1],1,true,"Rival race"],

	["A Twist of Lime",0,"hits",[6,13,21],1,true,"Tornado alley"],
	["Double Dare",8,"tricks",[5,12,21],1,true,"Springs & jelly"],
	["Slipstream",7,"time",[128,108,94],1,false,""],
	["Gale Force",10,"hits",[3,6,9],2,false,"Tornado alley"],
	["Out of Steam",1,"survive",[3,2,1],1,true,"Portals only"],
	["Through the Fire",4,"medals",[1,2,3],2,true,""],
	["Heavy Traffic",9,"turbo_count",[16,31,43],1,false,"Double skills"],
	["Cross Currents",3,"drifts",[6,12,18],2,true,""],
	["Midnight Run",9,"time",[124,107,96],1,true,""],
	["Ice Queen",7,"place",[3,2,1],1,false,"Rival race"],

	["Back to the Bay",2,"survive",[3,2,1],2,true,"Double skills"],
	["No Loose Ends",8,"scrapes",[101,87,78],2,false,"Shields only"],
	["Daybreak",0,"time",[87,73,66],1,true,""],
	["Meteor Shower",6,"peak",[5,8,9],2,false,""],
	["Center Stage",11,"hits",[3,6,9],2,false,"Double skills"],
	["No Strings",5,"medals",[1,2,3],2,true,""],
	["Catch the Sun",1,"place",[3,2,1],2,false,"Soda & shields"],
	["Glacier Glide",7,"drifts",[10,18,25],2,true,""],
	["Speed of Light",9,"time",[120,105,95],1,false,""],
	["The Zest Grand Prix",9,"place",[3,2,1],2,true,"Rival race"]
]
# Meters per second on top of the selected CPU level. Chapter finishes
# have their own pace because the low-gravity and ice tracks give longer boosts.
const CHAPTER_PACE = [0.35,0.9,-0.3,0.15,0.66,0.0]
const RIVAL_PACE = [0.35,-0.85,-1.02,2.9,1.65,-0.5]
const FINAL := 59
const SCRAPE_SECONDS := 3
const LOWER = ["time","scrapes","place","survive"]
const BAGS = {
	"Soda & shields":[Race.SODA,Race.GUARD], "Springs & jelly":[Race.SPRING,Race.JELLY],
	"Soda only":[Race.SODA], "Jam & bees":[Race.JAM,Race.BEE],"Melon mayhem":[Race.FRUIT],
	"Chicken cannon":[Race.CHICKEN],"Shields only":[Race.GUARD],"Trails & ice":[Race.TRAIL,Race.ICE],
	"Portals only":[Race.PORTAL],"Disco & bass":[Race.DISCO,Race.BOOM],"Tornado alley":[Race.TWISTER]
}
const LABELS = {"place":"Finish position","survive":"Elimination rank","time":"Race time","tricks":"Clean flips",
	"drifts":"Drift boosts","peak":"Best chain","turbo_count":"Total boosts","medals":"Shortcut stars","hits":"Hits landed","scrapes":"Adjusted time"}
const HELP = {"place":"Reach the line ahead of the pack.","survive":"Last place is out at every cut.","time":"Three laps. Chase your best ghost.",
	"tricks":"Tap drift in midair. Land straight.","drifts":"Turn and hold drift. Release at blue or higher.",
	"peak":"Stack boosts less than 3.35 seconds apart.","turbo_count":"Use pads, drifts and tricks to boost.",
	"medals":"Chase the moving star on the mint route.","hits":"Grab fruit and use items to hit rivals.","scrapes":"Each rail scrape adds 3 seconds to your time."}

static func hint(id: int) -> String:
	if id==FINAL:
		return "Finish top three. Take Sky Train on the left!"
	return HELP[EVENTS[id][2]]

static func event(id: int) -> Dictionary:
	var e = EVENTS[id]
	var mode := Race.SINGLE
	if e[1]>=Race.Course.COUNT:
		mode = Race.BATTLE
	elif e[2]=="time":
		mode = Race.TRIAL
	elif e[2]=="survive":
		mode = Race.CUT
	# Ease the first events at each new CPU tier, then build pace by chapter.
	var chapter := id/SIZE
	var adjustment: float = CHAPTER_PACE[chapter]
	if e[6]=="Rival race":
		adjustment = RIVAL_PACE[chapter]
	elif e[4]==1 and chapter==1:
		adjustment = -0.85
	elif e[4]==2 and (chapter==4 or id==5*SIZE):
		adjustment = -0.64
	return {"pace_adjust":adjustment,"title":e[0],"track":e[1],"key":e[2],"targets":e[3],"level":e[4],"reverse":e[5],"twist":e[6],"mode":mode,
		"charge_rate":2.0 if e[6]=="Double skills" else 1.0,"bag":BAGS.get(e[6],[]),"rival":(id/SIZE)%5+1 if e[6]=="Rival race" else -1}

static func cleared(medals: Dictionary, chapter: int) -> int:
	var n := 0
	for i in SIZE:
		n += int(medals.get(chapter*SIZE+i,0)>0)
	return n

static func unlocked(medals: Dictionary, id: int) -> bool:
	var chapter := id/SIZE
	if id==FINAL and cleared(medals,chapter)<NEED:
		return false
	return chapter==0 or cleared(medals,chapter-1)>=NEED

static func paints(medals: Dictionary) -> int:
	for i in CHAPTERS.size()-1:
		if cleared(medals,i)<NEED:
			return i
	var count := CHAPTERS.size()-1+int(medals.has(FINAL))
	if medals.size()==EVENTS.size():
		count += 1+int(not medals.values().has(1) and not medals.values().has(2))
	return count

static func next(medals: Dictionary, id: int) -> int:
	if not medals.has(id):
		return id
	if id==FINAL or medals.size()==EVENTS.size():
		return id
	for n in EVENTS.size():
		var candidate := (id+1+n)%EVENTS.size()
		if not medals.has(candidate) and unlocked(medals,candidate):
			return candidate
	return id

static func value(race) -> float:
	match race.rules.key:
		"place","survive": return race.place(0)
		"time","scrapes":
			var c = race.cars[0]
			var clock: float = c.finish if c.finish else race.time
			return clock+SCRAPE_SECONDS*c.scrapes if race.rules.key=="scrapes" else clock
	return race.cars[0][race.rules.key]

static func grade(race) -> int:
	if not race.done or not preload("res://scripts/league.gd").participated(race):
		return 0
	return tier(race.rules,value(race))

static func tier(rules,actual: float) -> int:
	var lower: bool = rules.key in LOWER
	var rank := 0
	for target in rules.targets:
		if (actual<=target if lower else actual>=target):
			rank += 1
	return rank
