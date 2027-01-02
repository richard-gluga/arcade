extends RefCounted
## One controller can navigate every route, including the active checkpoint.
const R = preload("roster.gd")
const ORDER = [7,0,1,4,5,6,2,3,-1,-2]
const TITLES = ["TOURNAMENT","CPU DUEL","LOCAL VS","SURVIVAL","TIME ATTACK",
	"CHALLENGES","PRACTICE","COMMAND LIST","FIGHT SCHOOL","OPTIONS"]
const PANEL = ["Controls","Button labels","Effects","Camera shake","Music","Fighter voices","Credits"]
const TIPS = [
	["Challenge five rivals and Regent.","Win side battles to recruit six fighters."],
	["Choose a fighter, rival and difficulty.","First to two rounds wins the duel."],
	["Two players on one screen.","Use two pads or share a keyboard."],
	["Keep your meter and remaining HP.","Recover 135 HP after each victory."],
	["Defeat five rivals as fast as you can.","Only time spent fighting counts."],
	["Five opponents. Five different goals.","Win each fight within 30 seconds."],
	["Train against a programmable rival.","Pause to record inputs and try combos."],
	["Study any of the 19 fighters.","Watch moves and learn counters."],
	["Learn the basics in a guided fight.","Try attacks, defense and finishers."],
	["Set controls, effects and audio.","Preferences save on this device."]]
const ART = [R.REGENT,R.MAKO,R.BRASS,R.TAIGA,R.VOLT,R.HEX,R.CORAL,R.NYX,R.FLINT,R.SUMI]
const PAGES = ["home","settings","credits","exit"]
var index = 0
var setting = 0
var leaving = false
var age = 0

func open(g):
	g.screen = "home"
	age = 0
	g.input.clear()
	g.input.local = false
	g.sound.music.volume_db = -8.5
	g.stage.select(g.chosen)
	g.sound.stage_music(0,g.music_on)

func back(g):
	match g.screen:
		"home":
			g.screen = "exit"
			leaving = false
		"credits": g.screen = "settings"
		_: open(g)
	g.input.clear()

func menu(g,dx,dy,ok,keys):
	# Start on the title screen accepts the highlighted mode. Inside a
	# menu it returns, like the east face button or the keyboard's Esc.
	if g.screen=="home" and g.input.pad and keys.has("pause"):
		ok = true
	elif keys.has("pause") or keys.has("mk"):
		back(g)
		return
	if keys.has("guide") and g.screen=="home":
		g.open_commands()
		return
	if not (dx or dy or ok): return
	g.sound.play("lock" if ok else "click")
	match g.screen:
		"exit":
			if dx or dy: leaving = not leaving
			if ok:
				if leaving:
					g.save_profile()
					g.quit_game()
				else: open(g)
		"credits":
			if ok: back(g)
		"settings":
			setting = posmod(setting+dy,PANEL.size())
			if ok or dx:
				match setting:
					0: g.input.classic = not g.input.classic
					1: g.input.xbox = not g.input.xbox
					2:
						g.full = not g.full
						g.quality = "full" if g.full else "light"
					3: g.shake_on = not g.shake_on
					4:
						g.music_on = not g.music_on
						g.sound.music.stream_paused = not g.music_on
					5: g.sound.voices_on = not g.sound.voices_on
					6:
						if ok: g.screen = "credits"
						return
				g.save_profile()
		"home":
			if dx or dy:
				index = posmod(index+dy+dx,TITLES.size())
				age = 0
			if not ok: return
			var choice = ORDER[index]
			g.input.clear()
			if choice==-2:
				setting = 0
				g.screen = "settings"
			elif choice==-1: g.lesson.begin(g)
			elif choice==g.COMMAND_LIST: g.open_commands()
			else:
				g.mode = choice
				if choice==g.TOURNAMENT and g.cup.active():
					g.pick[0] = g.cup.player
					g.tournament_path()
				else: g.choose()

func draw(g):
	var t = g.clock
	var who = ART[index]
	var color = g.R.DATA[who].power
	var u = 1.0-smoothstep(0,12,age)
	g.quad(Color(g.INK,0.3),-g.wide,0,2*g.wide,960)
	g.aura(Vector2(293,467),1320,1090,Color(color,0.8))
	g.quad(Color(g.INK,0.84),-g.wide-140,0,g.wide-14,960,140)
	g.quad(g.GOLD,-156,0,5,960,140)
	for i in (17 if g.full else 8):
		var y = 168+i*33
		var x = fposmod(169*i+t*(244+i*22),g.wide+539)-340
		g.quad(Color(color,0.6),x,y,138+i*5,2+i%4,18)
	g.portrait_at(who,271+97*u,421+sin(t*2.2)*8,966,682,-1)
	g.draw_set_transform(Vector2(-48,155),-0.041)
	g.quad(g.HOT,-456,-60,887,52,84)
	g.label("BREAKTIDE",0,17,148,g.HOT,0,25)
	g.label("BREAKTIDE",0,6,148,g.GOLD,0,12)
	g.label("BREAKTIDE",0,0,148,Color("fff8e3"))
	g.draw_set_transform_matrix(Transform2D.IDENTITY)
	g.quad(Color(g.INK,0.95),-112,706,781,172,36)
	g.quad(g.GOLD,-75,706,740,5,6)
	var note = TIPS[index]
	var info = "%d / 19   FIGHTERS"%g.playable_count()
	if index==0 and g.cup.active():
		info = "BOUT %d / 6    •    "%(g.cup.index+1)+g.R.DATA[g.cup.player].name
		note = ["Continue your tournament.","Choose New run on the ladder to restart."]
	elif index in [3,4,5]: info = g.arcade.best(ORDER[index]).to_upper()
	elif index==8: info = "%d / %d   LESSONS"%[g.lesson.best,g.lesson.TASKS.size()]
	elif index==9: info = "OPEN SLOP ARCADE"
	g.label(info,262,758,34,g.GOLD)
	for j in 2: g.label(note[j],262,808+j*39,28,Color.WHITE,0,0,g.BODY)
	for i in TITLES.size():
		var x = -572-i*6
		var y = 222+i*65
		var active = index==i
		var width = 481 if active else 446
		if active: g.quad(g.HOT,x+3,y+6,width,55,24)
		g.quad(g.ICE if active else Color(g.INK,0.96),x,y,width,55,24)
		g.label("%02d"%(i+1),x+45,y+38,23,g.INK if active else g.GOLD)
		var title = "CONTINUE" if i==0 and g.cup.active() else TITLES[i]
		g.label(title,x+84,y+41,36,g.INK if active else Color.WHITE,-1)
		if active: g.label(">",x+width-26+4*sin(t*5),y+41,38,g.INK)
	g.hint("Up / Down   Choose      %s   Confirm      %s   Commands      %s   Exit"%[g.input.label("accept"),g.input.label("guide"),g.input.label("mk" if g.input.pad else "pause")],938)
	if g.screen=="home": return
	g.quad(Color(g.INK,0.81),-g.wide,0,g.wide*2,960)
	if g.screen=="exit":
		g.panel(298,312,702)
		g.label("LEAVE THE GAME?",0,401,57,g.GOLD)
		for i in 2:
			var active = leaving==bool(i)
			var x = -147+294*i
			g.quad(g.ICE if active else Color("393757"),x-134,473,254,62,15)
			g.label(["STAY","QUIT"][i],x,519,37,g.INK if active else Color.WHITE)
		return
	g.panel(98,732,896)
	if g.screen=="settings":
		g.label("OPTIONS",0,189,67,g.GOLD)
		var values = ["Classic" if g.input.classic else "Modern","Xbox" if g.input.xbox else "RG477V",
			"Full" if g.full else "Light","On" if g.shake_on else "Off","On" if g.music_on else "Off",
			"On" if g.sound.voices_on else "Off",">"]
		for i in PANEL.size():
			var y = 264+i*70
			if i==setting: g.quad(g.ICE,-372,y-44,736,61,18)
			g.label(PANEL[i].to_upper(),-327,y,35,g.INK if i==setting else Color.WHITE,-1)
			g.label(values[i],324,y,34,g.INK if i==setting else g.GOLD,1)
		g.label("Classic uses motions and chords." if g.input.classic else "Modern adds single-button specials.",0,768,26,g.ICE,0,0,g.BODY)
	else:
		g.label("BREAKTIDE",0,249,90,g.GOLD)
		g.label("Open Slop Arcade",0,326,43)
		g.label("Design, programming, art and sound",0,380,30,g.ICE,0,0,g.BODY)
		g.label("Built with Godot Engine",0,473,35)
		g.label("godotengine.org/license",0,515,27,g.ICE,0,0,g.BODY)
		g.label("Noto Sans Display    /    SIL Open Font License",0,601,27,Color.WHITE,0,0,g.BODY)
		g.label("Version "+ProjectSettings.get_setting("application/config/version"),0,715,32,g.GOLD)
	var back_key = g.input.label("mk" if g.input.pad else "pause")
	g.hint(back_key+"   Back" if g.screen=="credits" else "Left / Right   Adjust      %s   Apply      %s   Back"%[g.input.label("accept"),back_key],938)
