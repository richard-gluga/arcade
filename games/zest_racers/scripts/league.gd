extends RefCounted
## Permanent rewards and event rules. Race snapshots carry their own day and seed.
const Race = preload("res://scripts/race.gd")
static var CHOICES = {
	"driver":Race.DRIVERS, "kart":Race.KARTS, "paint":Race.COLORS, "mode":Race.MODES,
	"track":Race.TRACKS.slice(0,Race.Course.COUNT), "arena":Race.TRACKS.slice(Race.Course.COUNT), "level":Race.LEVELS,
	"wheel":["Stock","Gold tread","Neon tread"], "exhaust":["Flame","Sea foam","Rainbow"],
	"costume":["Classic","Royal","Ice crown"], "players":["Solo","Split screen"]}
const ROWS = [["driver","kart","paint","mode","track","level"],
	["driver","kart","wheel","exhaust","costume","players"],
	["driver","kart","paint","wheel","exhaust","costume"]]
const TITLES = ["RACE SETUP","P1   STYLE","P2   STYLE"]
const REWARDS = [["wheel",1],["exhaust",1],["driver",6],["costume",1],["kart",4],
	["wheel",2],["exhaust",2],["driver",7],["costume",2],["kart",5]]

static func unlock(index: int) -> String:
	var pair = REWARDS[index]
	return CHOICES[pair[0]][pair[1]]+"  /  "+pair[0].capitalize()

static func count(key, stars: int, paints := 0) -> int:
	if key=="paint":
		return 6+paints
	var size: int = CHOICES[key].size()
	for i in REWARDS.size():
		if REWARDS[i][0]==key and stars<(i+1)*2:
			size -= 1
	return size

static func daily(day: String, count := Race.Course.COUNT) -> Dictionary:
	var rng := RandomNumberGenerator.new()
	rng.seed = int(day.replace("-",""))
	return {"seed":rng.randi(),"track":rng.randi_range(0,count-1),"driver":rng.randi_range(0,5),
		"kart":rng.randi_range(0,3),"level":1,"day":day}

static func prize_key(p) -> String:
	return "%d-%d"%[p.mode,p.level]

static func loadout(p):
	return {"driver":p.driver,"kart":p.kart,"paint":p.paint,"wheel":p.wheel,"exhaust":p.exhaust,"costume":p.costume}

static func participated(race) -> bool:
	if race.mode not in [Race.CUT,Race.BATTLE]:
		return true
	for i in race.humans:
		var c = race.cars[i]
		if c.distance>=(65 if race.arena else 110) or (race.arena and c.hits>0):
			return true
	return false

static func award(p,race,place: int,final: bool,record: bool) -> String:
	if not participated(race):
		return "Drive to earn stars     /     %d TOTAL"%p.stars
	var earned := 1
	if race.mode==Race.TRIAL:
		earned += int(record)
	elif place<=3:
		earned += 1
	if race.mode==Race.DAILY and place<=3 and p.daily!=race.rules.day:
		p.daily = race.rules.day
		earned += 3
	var extra := ""
	if final and place<=3:
		var key := prize_key(p)
		var medal := 4-place
		earned += medal
		p.trophies[key] = maxi(p.trophies.get(key,0),medal)
		extra = ["","BRONZE","SILVER","GOLD"][medal]+" CUP     "
	var gifts := []
	for i in REWARDS.size():
		var need := (i+1)*2
		if p.stars<need and p.stars+earned>=need:
			gifts.append(CHOICES[REWARDS[i][0]][REWARDS[i][1]])
	p.stars += earned
	var text := extra+"+%d %s    /    %d TOTAL"%[earned,"STAR" if earned==1 else "STARS",p.stars]
	if not gifts.is_empty():
		text += "      UNLOCKED   "+"  +  ".join(gifts)
	return text
