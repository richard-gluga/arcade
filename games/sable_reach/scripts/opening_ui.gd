extends RefCounted

# A voice from the evacuation becomes a live signal and, finally, a route.
const CALLS = [
	["01    /    FLIGHT RECORDER", "THE KESTREL", "61 YEARS AGO", "CAPTAIN VALE",
	"Tell my little girl to leave the porch light on.",
	"When we find a way home, I’ll knock three times."],
	["02    /    VESPER CONTROL", "VESPER PORT", "PRESENT DAY", "MIRA VALE",
	"That little girl was my mother. She kept the light on",
	"her whole life. This morning, something knocked."],
	["03    /    LIVE TRANSMISSION", "TETHRA BUOY", "SIGNAL JAMMED", "MIRA VALE",
	"Talon’s jamming our signal. Take him down.",
	"Then scan the buoy for a trace of the lost fleet."],
	["04    /    SIGNAL RESTORED", "TETHRA BUOY", "LIVE", "CAPTAIN VALE",
	"We made it to Choir. The crew’s asleep in the ice.",
	"You have half the route. The other half is on my ship."],
]

func transmission(h):
	var g = h.f.lesson
	var page: int = 3 if g.phase==g.REPLY else g.phase-1
	var call: Array = CALLS[page]
	var t: float = g.elapsed
	var x: float = h.mid.x-564.
	h.draw_rect(Rect2(0,0,h.size.x,96),Color("030e1cf5"))
	h.draw_rect(Rect2(0,656,h.size.x,304),Color("030e1cfa"))
	h.label("THREE KNOCKS",Vector2(x,65),41)
	h.label(call[0],Vector2(x+1128,61),24,h.CYAN,2)
	h.panel(x-10,133,302,86)
	h.label(call[1],Vector2(x+8,171),31)
	h.label(call[2],Vector2(x+9,199),22,h.GOLD)
	var accent: Color = h.CYAN if page>=2 else h.GOLD
	var origin := Vector2(x,700)
	h.draw_rect(Rect2(x,655,1128,3),Color("24435a"))
	for i in 3:
		var dt: float = t-g.KNOCKS[i]
		var strength := exp(-maxf(0.,dt)*4.) if page>=2 and dt>=0 else 0.
		var at := Vector2(x+1020+i*47,origin.y)
		if strength>0.01:
			var centre: Vector2 = h.cam.unproject_position(h.f.SITES[2])
			h.light(centre,98.,Color(h.CYAN,strength*.77))
			h.draw_arc(centre,26.+dt*118.,0.,TAU,64,Color(h.CYAN,strength),3.,true)
			h.light(at,65.,Color(accent,strength))
			h.draw_arc(at,14.+(1.-strength)*19.,0.,TAU,32,Color(accent,strength),3.,true)
		for j in 7:
			var height: float = (4.+(1.-absf(j-3.)/3.)*14.)*(.82+.18*sin(t*8.+j*5.)+strength)
			var p := at+Vector2((j-3)*4,0)
			h.draw_line(p-Vector2(0,height),p+Vector2(0,height),accent if dt>=0 else h.MUTED,2.)
	h.label(call[3],origin+Vector2(0,12),30,accent)
	for i in 2: h.label(call[4+i],Vector2(x,772+i*49),32,h.PALE,0,h.BODY)
	var next: String = ["NEXT","LISTEN","TAKE CONTROL","RETURN TO VESPER"][page]
	h.entry(Vector2(x,862),435,next,h.key("ENTER","SOUTH"),true)
	if page<3:
		if page>0: h.label(h.key("LEFT","PAD LEFT")+"    Previous",Vector2(x+499,900),25,h.MUTED)
		h.label(h.key("C","EAST")+"    Skip to flight",Vector2(x+1128,900),25,h.MUTED,2)
	else:
		h.label("SURVEY   +%d CR   /   +2 REP      •      BALANCE   %d CR"%[h.f.SURVEY_PAY,h.f.pilot.credits],Vector2(x+1128,900),26,h.CYAN,2)

func flight(h):
	var f = h.f
	var g = f.lesson
	var steer: String = h.key("WASD","STICK")
	var boost: String = h.key("SHIFT","L1")
	var use: String = h.key("ENTER","SOUTH")
	var locate: String = h.key("T","NORTH")
	var fire: String = h.key("SPACE","R2")
	var title := ""
	var action := ""
	var tip := ""
	if g.phase==g.INTERCEPT:
		title = "01    /    CLEAR THE JAMMER"
		if f.overheated:
			action = "Release "+fire+" to cool the guns"
		elif (-f.basis.z).dot(f.solution(0).normalized())>.996:
			action = "Hold "+fire+" to fire"
		else: action = steer+"    Aim at the mint circle"
		tip = "Hold "+locate+" to line up"
		if f.lock>=1 and f.missiles>0 and f.missile_delay<=0:
			tip = h.key("F","R1")+"    Gold lock • Fire missile"
	elif g.phase==g.BUOY:
		title = "02    /    REACH THE BUOY"
		if f.work==2:
			title = "03    /    TRACE THE LOST FLEET"
			var beam: String = h.key("SPACE or F","R2 or R1")
			action = "Hold "+beam+" to scan all 3 diamonds"
			tip = h.key("Release movement keys","Release the stick or D-pad")+" for auto-aim"
			if f.was_firing:
				if f.aligned():
					action = "Scanning echo %d / 3     %d%%"%[f.scan+1, floori(100.*f.trace/f.TRACE_TIME)]
					tip = "Keep holding "+beam
				else:
					action = "Beam on    /    Seeking echo %d / 3"%(f.scan+1)
		elif f.interaction()==2:
			action = use+"    Start the survey"
			tip = "Scan all three echoes for %d CR"%f.SURVEY_PAY
		elif f.auto:
			action = "Approaching Tethra Buoy"
			tip = "Autopilot brakes at the buoy"
		else:
			var lined_up: bool = (-f.basis.z).dot((f.site()-f.pos).normalized())>.94
			action = "Hold "+boost+" to boost" if lined_up else steer+"    Face the gold marker"
			tip = h.key("C","EAST")+"    Fly there on autopilot"
	else:
		title = "04    /    RETURN TO VESPER"
		if f.interaction()==0:
			action = use+"    Dock and resupply"
			tip = "Docking repairs your ship"
		elif f.auto:
			action = "Flying to Vesper Port"
			tip = "Steer to take control"
		else:
			action = h.key("TAB","WEST")+"    Open the chart"
			tip = "Plot a course to Vesper Port"
	var x: float = h.mid.x-272.
	h.panel(x,36,544,73)
	h.label(title,Vector2(h.mid.x,82),28,h.CYAN,1)
	h.panel(x-14,795,572,131)
	h.label(action,Vector2(h.mid.x,851),32,h.GOLD,1)
	h.label(tip,Vector2(h.mid.x,895),26,h.PALE,1)
	var line := ""
	if g.phase==g.INTERCEPT and g.elapsed<5.:
		line = "I’ll hold us steady. You take the guns."
	elif f.work==2:
		line = ["That’s her signal. I’ll help you aim.","One. Keep the beam on.","Two. One last knock."][f.scan]
	elif g.phase==g.HOME and f.auto and f.interaction()!=0:
		line = "Credits buy gear. Reputation unlocks new ships."
	elif g.phase==g.BUOY and f.remaining<=0 and f.interaction()<0 and g.elapsed<8.:
		line = "Bounties go straight to your account."
	if line!="" and f.remaining<=0:
		h.label("MIRA   /   "+line,Vector2(h.mid.x,154),24,h.PALE,1)
	if f.auto: h.label("AUTO",Vector2(h.mid.x,773),22,h.CYAN,1)

func dock(h):
	var x: float = h.mid.x+41.
	var use: String = h.key("ENTER","SOUTH")
	var pilot = h.f.pilot
	var price: int = pilot.PRICE[3]
	var instruction := ""
	var hint := ""
	if 3 in pilot.fitted:
		instruction = "Shield fitted    /    %d SHD"%pilot.shields()
		hint = h.key("C","EAST")+"    Choose your next job"
	elif 3 in pilot.owned:
		instruction = "Refit for free in Kits"
		hint = "Select Shield array and press "+use+"."
	elif pilot.credits<price:
		instruction = "%d CR short of a shield"%(price-pilot.credits)
		hint = "Sell water at Lumen or take a job."
	elif h.game.page!=1:
		instruction = h.key("LEFT / RIGHT","PAD L / R")+"    Find Kits"
		hint = "REP unlocks gear. Spend CR to buy it."
	elif h.game.cursor!=1:
		instruction = "Select Shield array"
		hint = h.key("UP / DOWN","PAD UP / DOWN")+"    Move between items"
	else:
		instruction = use+"    Buy and fit shield"
		hint = "%d to %d SHD   /   %d CR left"%[pilot.shields(),pilot.shields()+pilot.SHIELD_GAIN,pilot.credits-price]
	h.panel(x,74,546,208)
	h.label("05    /    FIRST PAYDAY",Vector2(x+22,115),26,h.CYAN)
	h.label("Start %d   +   Bounty %d   +   Survey %d CR"%[pilot.STARTING_CREDITS,h.f.REWARDS[0],h.f.SURVEY_PAY],Vector2(x+22,155),25,h.PALE)
	h.label(instruction,Vector2(x+22,212),33,h.GOLD)
	h.label(hint,Vector2(x+22,253),24,h.PALE,0,h.BODY)

func heading(h):
	var x: float = h.mid.x-536.
	var g = h.f.lesson
	var jobs: bool = h.game.cursor==g.DISPATCH
	h.backdrop()
	h.panel(x-38,55,1148,850)
	h.label("06    /    MIRA AT VESPER CONTROL",Vector2(x,121),25,h.CYAN)
	h.label("PRACTICE" if h.game.practice else "%d CR    /    %d REP"%[h.f.pilot.credits,h.f.pilot.rep],Vector2(x+1072,121),26,h.GOLD,2)
	h.label("The light is still on.",Vector2(x,200),62)
	h.label("Find the Kestrel’s recorder and we can bring them home.",Vector2(x,253),29,h.PALE,0,h.BODY)
	h.label("Need better gear first? Dispatch has paying work.",Vector2(x,296),29,h.PALE,0,h.BODY)
	for i in g.HEADINGS.size():
		var choice: Array = g.HEADINGS[i]
		h.entry(Vector2(x,334+69*i),1072,choice[0],choice[1],h.game.cursor==i)
	h.label(g.HEADINGS[h.game.cursor][2],Vector2(x,715),26,h.PALE,0,h.BODY)
	var action := "Finish practice" if h.game.practice else "Launch"
	if jobs: action = "Browse jobs"
	h.label(h.key("ENTER","SOUTH")+"    "+action,Vector2(x,784),27,h.GOLD)
	h.label(h.key("UP / DOWN","PAD UP / DOWN")+"    Choose",Vector2(x+536,784),25,h.PALE,1)
	h.label(h.key("C","EAST")+"    Back to port",Vector2(x+1072,784),26,h.PALE,2)
	h.label("Hold "+h.key("CTRL","L2")+" to brake in flight",Vector2(x,852),25,h.CYAN)
	h.label(h.key("TAB","WEST")+" then LEFT    Galaxy      /      "+h.key("TAB","WEST")+" then RIGHT    Dispatch",Vector2(x+1072,852),25,h.CYAN,2)
