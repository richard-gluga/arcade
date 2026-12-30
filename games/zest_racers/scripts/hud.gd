extends Node2D
const FONT = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
const SANS = preload("res://art/NotoSansDisplay-Bold.ttf")
const INK = Color("16234a")
const PAPER = Color("fffbed")
const LEMON = Color("ffe742")
const MINT = Color("3dffd1")
const PINK = Color("ff435a")
var race

func label(p: Vector2, value: String, size: int, color := PAPER, stroke := 0, centered := false, font := FONT):
	if centered:
		p.x -= font.get_string_size(value,HORIZONTAL_ALIGNMENT_LEFT,-1,size).x*0.5
	if stroke:
		draw_string_outline(font,p+Vector2(0,3),value,HORIZONTAL_ALIGNMENT_LEFT,-1,size,stroke,INK)
	draw_string(font,p,value,HORIZONTAL_ALIGNMENT_LEFT,-1,size,color)

func plate(x,y,w,h,c := INK):
	draw_colored_polygon(PackedVector2Array([Vector2(x+0.19*h,y),Vector2(x+w,y),Vector2(x+w-0.19*h,y+h),Vector2(x,y+h)]),c)

const Tour = preload("res://scripts/tour.gd")
const CARDS = [
	preload("res://art/postcards/track00.jpg"),
	preload("res://art/postcards/track01.jpg"),
	preload("res://art/postcards/track02.jpg"),
	preload("res://art/postcards/track03.jpg"),
	preload("res://art/postcards/track04.jpg"),
	preload("res://art/postcards/track05.jpg"),
	preload("res://art/postcards/track06.jpg"),
	preload("res://art/postcards/track07.jpg"),
	preload("res://art/postcards/track08.jpg"),
	preload("res://art/postcards/track09.jpg"),
	preload("res://art/postcards/track10.jpg"),
	preload("res://art/postcards/track11.jpg")]
const League = preload("res://scripts/league.gd")
const Race = preload("res://scripts/race.gd")
const ORANGE = Color("ff8228")
var game
var preview

func background(bg):
	var size := get_viewport_rect().size
	bg.position = (size-Vector2(1280,960))*0.5
	bg.draw_rect(Rect2(-1400,-400,4200,2000),Color("24ceca"))
	var center := Vector2(940,425)
	for i in 24:
		bg.draw_colored_polygon(PackedVector2Array([center,center+Vector2.RIGHT.rotated(i*TAU/24)*2400,
			center+Vector2.RIGHT.rotated((i+0.5)*TAU/24)*2400]),Color("39dad1"))
	for i in 13:
		var p := Vector2(i*224-700,668+42*sin(i*3.7))
		for j in 3:
			bg.draw_circle(p+Vector2(j*85,-sin(j*3.2)*108),85+j*18,Color("aaf6df"),true,-1,true)
	bg.draw_rect(Rect2(-1300,700,4100,800),Color("aaf6df"))
	for i in 30:
		var p := Vector2(589+fmod(491*i,1321),34+fmod(181*i,572))
		bg.draw_set_transform(p,i*0.74)
		bg.draw_rect(Rect2(-6,-15,12,31),[PINK,PAPER,LEMON,Color("2575e8")][i%4])
	bg.draw_set_transform(Vector2.ZERO)
	bg.draw_colored_polygon(PackedVector2Array([Vector2(-1200,-320),Vector2(724,-320),Vector2(470,1290),Vector2(-1200,1290)]),Color("1767c5"))
	bg.draw_colored_polygon(PackedVector2Array([Vector2(-1200,-320),Vector2(704,-320),Vector2(450,1290),Vector2(-1200,1290)]),Color("174aaf"))
	for j in 25:
		for i in 34:
			if (i+j)%2 and i*49+j*7<1500:
				bg.draw_set_transform(Vector2(i*49-j*7-1010,j*49-110))
				bg.draw_rect(Rect2(0,0,49,49),Color("1a51b5"))

func _draw():
	position = (get_viewport_rect().size - Vector2(1280,960))*0.5
	if game.controls_open:
		control_guide()
		return
	if game.mode=="tour":
		tour()
		return
	if game.mode=="garage":
		garage()
		return
	if game.mode=="race":
		if race.humans==2:
			for i in 2:
				draw_set_transform(Vector2(0,i*480))
				compact(i)
			draw_set_transform(Vector2.ZERO)
			draw_rect(Rect2(-1400,477,4200,6),INK)
		else:
			instruments()
	else:
		overlay()

func arrow(p: Vector2, dir: int, color: Color):
	draw_polyline(PackedVector2Array([p+Vector2(-dir*9,-11),p,p+Vector2(-dir*9,11)]),color,6,true)

func logo():
	draw_set_transform(Vector2(100,42),-0.074)
	for j in 3:
		plate(-44+j*10,66+j*24,135,16,LEMON if j==1 else PAPER)
	draw_circle(Vector2(395,105),87,INK,true,-1,true)
	draw_circle(Vector2(395,105),78,ORANGE,true,-1,true)
	draw_circle(Vector2(395,105),66,PAPER,true,-1,true)
	draw_circle(Vector2(395,105),59,LEMON,true,-1,true)
	for i in 4:
		var d := Vector2.RIGHT.rotated(i*PI/4+0.32)*60
		draw_line(Vector2(395,105)-d,Vector2(395,105)+d,PAPER,7,true)
	draw_colored_polygon(PackedVector2Array([Vector2(390,33),Vector2(424,-1),Vector2(477,2),Vector2(443,34)]),INK)
	draw_colored_polygon(PackedVector2Array([Vector2(406,28),Vector2(427,8),Vector2(461,8),Vector2(440,27)]),MINT)
	label(Vector2(41,156),"ZEST",166,ORANGE,32)
	label(Vector2(41,145),"ZEST",166,LEMON)
	plate(-12,146,436,93,INK)
	label(Vector2(9,221),"RACERS",105,PAPER,6)
	draw_set_transform(Vector2.ZERO)

func garage():
	logo()
	var p = game.selected()
	var profile = game.profile
	var stars: int = profile.stars
	var next := stars/2
	if game.page==0:
		plate(649,36,562,64,INK)
		plate(650,29,562,64,LEMON)
		label(Vector2(922,74),game.prompt("tour")+"    WORLD TOUR       %d / 60"%profile.medals.size(),35,INK,0,true)
		arrow(Vector2(1170,61),1,INK)
	else:
		plate(684,29,494,64)
		label(Vector2(932,73),League.TITLES[game.page],33,LEMON,0,true)
	var total := "%d %s"%[stars,"STAR" if stars==1 else "STARS"]
	var progress := "All star gear unlocked!"
	if next<League.REWARDS.size():
		progress = "%d for %s"%[(next+1)*2,League.unlock(next)]
	label(Vector2(931,133),total+"     /     "+progress,27,PAPER,8,true,SANS)
	var hint: String = Race.DRIVERS[p.driver]+"   /   "+Race.SIGNATURES[p.driver]
	if game.page==0:
		match p.mode:
			Race.CUP,Race.SKY,Race.WILD:
				var trophy: int = p.trophies.get(League.prize_key(p),0)
				if trophy:
					cup_icon(Vector2(691,167),trophy)
				hint = Race.LEVELS[p.level]+"   /   "+["Unranked","Bronze cup","Silver cup","Gold cup"][trophy]
			Race.DAILY:
				hint = game.day.day+"    /    "+("Cleared!" if profile.daily==game.day.day else "Top 3 for +3 stars")
			Race.CUT:
				hint = "Stay ahead of last place!"
			Race.BATTLE:
				hint = "9 hits to win    /    75 seconds"
			Race.TRIAL:
				var best = profile.bests.get(str(p.track)+"-trial"+("-reverse" if profile.reverse else ""),0)
				hint = "Personal best   "+stamp(best) if best else "Set a time to save a ghost"
	label(Vector2(932,179),hint,32,PAPER,9,true)
	for i in 6:
		var y := 291+i*76
		var x := 92-i*6
		var selected: bool = game.cursor==i
		var disabled: bool = game.locked(i)
		var c := INK if selected else PAPER
		plate(x,y+5,483,64,Color("103176"))
		plate(x,y,483,64,LEMON if selected else INK)
		label(Vector2(x+22,y+42),("CPU" if game.field(i)=="level" else game.field(i).to_upper()),21,INK if selected else MINT)
		var title: String = game.value(i)
		if disabled:
			c = Color("a0b4db")
		else:
			arrow(Vector2(x+146,y+32),-1,c)
			arrow(Vector2(x+452,y+32),1,c)
		if i==4 and game.page==0 and game.reversible() and profile.reverse:
			title += "  R"
		label(Vector2(x+295,y+44),title,29 if title.length()>15 else 33,c,0,true)
	var hot: bool = game.cursor==6
	plate(50,779,484,81,INK)
	plate(50,770,484,81,LEMON if hot else PINK)
	label(Vector2(249,827),"2P RACE!" if game.players()==2 else "RACE!",54,INK if hot else PAPER,0,true)
	arrow(Vector2(408,810),1,INK)
	arrow(Vector2(427,810),1,INK)
	plate(642,712,577,153,INK)
	if hot:
		label(Vector2(933,759),game.prompt("help")+"    CONTROLS",34,MINT,0,true)
		label(Vector2(932,800),drive_keys(),26,PAPER,0,true,SANS)
		var hint_key := "D-pad   ‹   Buttons   %s   ›"%game.profile.buttons if game.pad else "Arrow keys or WASD to drive"
		label(Vector2(929,842),hint_key,26,LEMON,0,true,SANS)
	elif game.page==0 and game.cursor==4 and not game.locked(4) and p.mode!=Race.BATTLE:
		track_card(p.track)
	elif game.page==0 and game.cursor==3 and game.cup():
		var ids = Race.CUPS[p.mode]
		for j in ids.size():
			var col := 2 if ids.size()==4 else 1
			var pt := Vector2(931,754+j*45) if col==1 else Vector2(802+252*(j%2),775+54*(j/2))
			label(pt,"%d   %s"%[j+1,Race.TRACKS[ids[j]]],27,MINT if j%2 else LEMON,0,true)
	else:
		kart_stats(p)
	garage_footer(profile)

func track_card(id):
	if not preview or preview.id!=id or preview.reverse!=game.profile.reverse:
		preview = Race.Course.new(id,game.profile.reverse)
	var cut = preview.cut
	draw_set_transform(Vector2(759,788),0,Vector2.ONE*0.69)
	draw_polyline(preview.route,PAPER,9,true)
	draw_polyline(cut.route,MINT,9,true)
	draw_circle(cut.route[0],9,LEMON)
	draw_set_transform(Vector2.ZERO)
	label(Vector2(853,752),("REVERSE" if preview.reverse else "FORWARD")+"     %d m"%roundi(preview.length),25,LEMON)
	label(Vector2(853,798),cut.title+"   /   "+("Left" if cut.lane<0 else "Right"),27,PAPER)
	label(Vector2(853,840),"Star    "+cut.bonus,26,MINT)

func kart_stats(p):
	var stats = Race.STATS[p.kart]
	var values := [roundi(stats[0]-32),roundi((stats[1]-9)*0.6),roundi((stats[2]-0.91)*9)]
	for j in 3:
		var y := 731+44*j
		label(Vector2(705,y+26),["SPEED","LAUNCH","STEERING"][j],26,PAPER)
		for n in 5:
			plate(864+n*61,y,57,29,[LEMON,PINK,MINT][j] if n<values[j] else Color("354875"))

func garage_footer(profile):
	var solo: bool = profile.mode in [Race.DAILY,Race.TRIAL]
	var multi: String = "Solo only" if solo else game.prompt("players")+"  1P / 2P"
	var flip: String = "     "+game.prompt("reverse_track")+"  Direction" if game.page==0 and game.reversible() else ""
	footer("%s  Choose     %s  Style     %s%s     %s  Controls     %s  Race     %s  Exit"%[
		navigation(),game.prompt("page"),multi,flip,game.prompt("help"),game.prompt("start"),game.prompt("cancel")])
	if game.quit_prompt:
		dim()
		plate(306,341,668,244)
		label(Vector2(640,444),"LEAVE THE ISLANDS?",54,LEMON,0,true)
		label(Vector2(640,526),game.prompt("ok")+"   Quit       "+game.prompt("cancel")+"   Back",33,PAPER,0,true)

func navigation() -> String:
	return "D-pad" if game.pad else "Arrows"

func drive_keys(i := -1) -> String:
	var trial: bool = race.trial if race else game.profile.mode==Race.TRIAL
	var battle: bool = race.arena if race else game.profile.mode==Race.BATTLE
	var turn: String = game.prompt("slide",i)+("  Turn" if battle else "  Drift")
	return "%s  Gas   %s  Brake   %s   %s"%[game.prompt("go",i),game.prompt("stop",i),
		turn,game.prompt("skill",i)+"  Skill" if trial else game.prompt("item",i)+"  Item"]

func control_guide():
	dim()
	plate(74,52,1132,810)
	label(Vector2(640,142),"CONTROLS",66,LEMON,0,true)
	if game.pad:
		label(Vector2(640,202),"D-pad   ‹   Button labels    %s   ›"%game.profile.buttons,31,MINT,0,true,SANS)
	else:
		label(Vector2(640,202),"KEYBOARD",31,MINT,0,true)
	var split: bool = game.players()==2
	var battle: bool = race.arena if race else game.profile.mode==Race.BATTLE
	var trial: bool = race.trial if race else game.profile.mode==Race.TRIAL
	var roles := ["Steer","Gas","Brake","Tight turn" if battle else "Drift  /  Flip","Use item","Driver skill","Taunt"]
	var actions := ["left","go","stop","slide","item","skill","taunt"]
	for n in actions.size():
		var y := 270+n*56
		if n%2==0:
			plate(234,y-37,812,54,Color("253966"))
		label(Vector2(269,y),roles[n],31,MINT if n==5 else (LEMON if n==4 else PAPER))
		for i in (2 if split else 1):
			var action: String = actions[n]
			var on_pad: bool = game.duo.device(i)>=0 if split else game.pad
			var key: String = game.prompt(action,i)
			if trial and action=="item":
				key = "Off in trials"
			elif n==0:
				key = "Stick / D-pad" if on_pad else ("Arrows" if i else ("A / D" if split else "A / D or arrows"))
			elif on_pad and action in ["go","stop","item"]:
				key += "  or  "+game.prompt(action,i,true)
			elif not on_pad and not split:
				key = game.Controls.keyboard_options(action)
			if split:
				key = "P%d    "%[i+1]+key
			label(Vector2(663+i*242 if split else 820,y),key,26 if split else 30,PAPER,0,true,SANS)
	var pickup := "Drive through an orange. Carry one item at a time."
	var usage := "Hold brake and tap item to fire projectiles behind you."
	if not split:
		usage = "Tap %s to use. Hold %s and tap %s to fire shots backward."%[game.prompt("item"),game.prompt("stop"),game.prompt("item")]
	var skill := "Skills recharge. Hold drift to corner or tap it in the air to flip."
	if battle:
		pickup = "Start armed. Grab another orange after firing."
		usage = "Aim at a rival. Homing shots seek the nearest kart."
		skill = "Skills recharge. Use tight turns to circle your target."
	elif trial:
		pickup = "Time trials have no items."
		usage = "Follow the ghost to beat your best time."
	label(Vector2(640,696),pickup,32,LEMON,0,true)
	label(Vector2(640,747),usage,27,PAPER,0,true,SANS)
	label(Vector2(640,800),skill,27,MINT,0,true,SANS)
	footer("%s   Close        %s   Back        %s   Pause / Resume"%[game.prompt("ok"),game.prompt("cancel"),game.prompt("start")])

func target(key: String, amount: float) -> String:
	if key in ["time","scrapes"]:
		var seconds := ceili(amount)
		return "%d:%02d"%[seconds/60,seconds%60]
	if key in ["place","survive"]:
		return str(int(amount))+["","st","nd","rd","th","th","th"][int(amount)]
	return str(int(amount))

func tour():
	var id: int = game.profile.tour_cursor
	var n := id/Tour.SIZE
	var e := Tour.event(id)
	var medals: Dictionary = game.profile.medals
	var won := Tour.cleared(medals,n)
	var ready := Tour.unlocked(medals,id)
	var gold := medals.values().count(3)
	label(Vector2(54,106),"WORLD TOUR",85,LEMON,15)
	plate(644,39,568,74)
	cup_icon(Vector2(693,77),3)
	label(Vector2(746,89),"%d GOLD     /     %d OF 60 CLEARED"%[gold,medals.size()],27,PAPER)
	plate(56,140,514,64,Color("102b76"))
	arrow(Vector2(85,172),-1,MINT)
	arrow(Vector2(538,172),1,MINT)
	label(Vector2(313,183),"%02d    %s"%[n+1,Tour.CHAPTERS[n].to_upper()],33,PAPER,0,true)
	for i in Tour.SIZE:
		var event := i+n*Tour.SIZE
		var active := id==event
		var rank: int = medals.get(event,0)
		var y := 224+64*i
		var x := 67-3*i+(10 if active else 0)
		var tint := INK if active else PAPER
		plate(x,y+5,501,54,Color("103176"))
		plate(x,y,501,54,LEMON if active else INK)
		label(Vector2(x+22,y+38),"%02d"%(event+1),27,INK if active else MINT)
		label(Vector2(x+82,y+38),Tour.EVENTS[event][0],32,tint)
		if rank:
			draw_circle(Vector2(x+450,y+27),25,INK,true,-1,true)
			draw_set_transform(Vector2(x+450,y+27),0,Vector2.ONE*0.68)
			cup_icon(Vector2.ZERO,rank)
			draw_set_transform(Vector2.ZERO)
		elif active:
			arrow(Vector2(x+458,y+27),1,INK)
		else:
			draw_circle(Vector2(x+450,y+27),8,Color("425183"),false,4,true)
	draw_rect(Rect2(607,143,617,711),INK)
	draw_texture_rect(CARDS[e.track],Rect2(617,153,597,249),false)
	plate(598,348,482,65,PINK)
	label(Vector2(629,394),Race.TRACKS[e.track].to_upper(),39,PAPER,5)
	if e.reverse:
		plate(1038,166,192,47,LEMON)
		label(Vector2(1134,199),"REVERSE",27,INK,0,true)
	var info: String = Race.MODES[e.mode].to_upper()
	if e.mode!=Race.TRIAL:
		info += "    /    "+Race.LEVELS[e.level]
	if e.twist:
		info += "    /    "+e.twist
	elif e.mode==Race.TRIAL:
		var best: float = game.profile.bests.get(str(e.track)+"-trial"+("-reverse" if e.reverse else ""),0)
		info += "    /    "+("Best   "+stamp(best) if best else "3 laps")
	label(Vector2(915,458),info,26,MINT,0,true,SANS)
	label(Vector2(915,516),Tour.LABELS[e.key].to_upper(),42,PAPER,0,true)
	label(Vector2(915,556),Tour.hint(id),25,PAPER,0,true,SANS)
	for i in 3:
		var x := 732+184*i
		plate(x-89,583,176,92,Color("284177"))
		label(Vector2(x,615),Tour.METALS[i+1].to_upper(),23,Tour.TINT[i+1],0,true)
		label(Vector2(x,659),target(e.key,e.targets[i]),37,PAPER,0,true)
	var hint := "%d / 6 clears for %s paint"%[won,Race.COLORS[6+n]]
	if n==5:
		hint = "Medal in the Grand Prix for Dragonfruit paint" if won>=6 else "%d / 6 clears to open the Grand Prix"%won
	if n<Tour.paints(medals):
		hint = "Chapter complete!    %d / 10 cleared"%won
		if medals.has(Tour.FINAL):
			hint = "Clear all 60 for Champagne paint"
			if medals.size()==60:
				hint = "All gold!    Crown gold unlocked" if gold==60 else "60 gold medals unlock Crown gold"
	if not ready and n>0 and Tour.cleared(medals,n-1)<6:
		hint = "Clear 6 events in chapter %d to enter"%n
	label(Vector2(915,730),hint,26,LEMON,0,true,SANS)
	plate(651,758,527,71,LEMON if ready else Color("324775"))
	var start: String = game.prompt("ok")+"    START EVENT" if ready else "LOCKED"
	label(Vector2(915,807),start,39,INK if ready else PAPER,0,true)
	footer("Left / Right    Chapter       Up / Down    Event       "+game.prompt("cancel")+"    Garage       "+Race.DRIVERS[game.profile.driver]+"   /   "+Race.KARTS[game.profile.kart])

func cup_icon(p,medal):
	var color: Color = [INK,Color("ee8543"),Color("b3e5ff"),LEMON][medal]
	for s in [-1,1]:
		draw_circle(p+Vector2(19*s,-9),11,color,false,6,true)
	draw_colored_polygon(PackedVector2Array([p+Vector2(-22,-23),p+Vector2(22,-23),p+Vector2(12,4),p+Vector2(0,12),p+Vector2(-12,4)]),color)
	draw_line(p,p+Vector2(0,24),color,8,true)
	draw_line(p+Vector2(-16,24),p+Vector2(16,24),color,7,true)
	draw_line(p+Vector2(-11,-18),p+Vector2(-7,-5),PAPER,5,true)

func footer(message: String):
	draw_rect(Rect2(-1200,885,3900,200),INK)
	label(Vector2(640,933),message,27,PAPER,0,true,SANS)

func dim():
	draw_rect(Rect2(-1200,-600,3900,2200),Color("081435b9"))

func stamp(t: float) -> String:
	var total := roundi(t*1000)
	return "%d:%02d.%03d"%[total/60000,(total/1000)%60,total%1000]

func course_name() -> String:
	return Race.TRACKS[race.track.id]+("   /   R" if race.rules.get("reverse",false) else "")

func mission_text() -> String:
	var key: String = race.rules.key
	var actual := Tour.value(race)
	var amount := str(int(actual))
	if key in ["time","scrapes"]:
		amount = stamp(actual)
	elif key in ["place","survive"]:
		amount = target(key,actual)
	return Tour.LABELS[key]+"    "+amount

func ceremony():
	# The same driver and kart that finished the event, rendered live.
	var n: int = game.event_id/Tour.SIZE
	var awards: Dictionary = game.profile.medals
	draw_rect(Rect2(-1500,-800,4300,2600),Color("1b469d"))
	var center := Vector2(640,377)
	for j in 20:
		var turn: float = game.clock*0.08+j*TAU/20
		draw_colored_polygon(PackedVector2Array([center,center+Vector2.RIGHT.rotated(turn)*2400,center+Vector2.RIGHT.rotated(turn+0.14)*2400]),Color("2554b8"))
	for i in 75:
		var at := Vector2(fmod(841*i,1830)-251,fmod(i*839+game.clock*(135+i%4*34),1010)-33)
		draw_set_transform(at,game.clock*3+i*0.74)
		draw_rect(Rect2(-6,-14,12,28),[PINK,PAPER,LEMON,MINT][i%4])
	draw_set_transform(Vector2.ZERO)
	draw_circle(center,244,INK,true,-1,true)
	draw_circle(center,233,Color("22b9d4"),true,-1,true)
	for side in [-1,1]:
		var prev := Vector2(640+side*253,559)
		for j in 8:
			var p := Vector2(640+side*(265+61*sin(j*0.4)),529-38*j)
			draw_line(prev,p,LEMON,8,true)
			for edge in [-1,1]:
				var rot: float = side*(edge*0.86+0.36-j*0.098)
				draw_set_transform(p+Vector2.UP.rotated(rot)*28,rot)
				draw_colored_polygon(PackedVector2Array([Vector2(0,29),Vector2(-11,8),Vector2(-9,-10),Vector2(0,-26),Vector2(10,-9),Vector2(10,7)]),LEMON)
				draw_set_transform(Vector2.ZERO)
			prev = p
	draw_texture_rect(game.winner,Rect2(393,161,494,422),false)
	plate(225,578,830,74,PINK)
	label(Vector2(640,630),game.gift,40,PAPER,5,true)
	var chapter: String = Tour.CHAPTERS[n]
	var progress := "%s    /    %d of 10 events"%[chapter,Tour.cleared(awards,n)]
	if awards.has(Tour.FINAL):
		progress = "World Tour    /    %d of 60 events"%awards.size()
	label(Vector2(640,714),progress,40,PAPER,9,true)
	plate(274,750,732,92)
	for i in 3:
		var x := 407+222*i
		cup_icon(Vector2(x-49,797),i+1)
		label(Vector2(x+26,815),str(awards.values().count(i+1)),46,Tour.TINT[i+1],0,true)
	footer(game.prompt("ok")+"    Race results")

func overlay():
	if game.mode=="result" and game.celebration:
		ceremony()
		return
	dim()
	var pause: bool = game.mode=="pause"
	var tour_race: bool = game.event_id>=0
	var cup: bool = game.cup()
	var last: bool = game.round_id==game.rounds()-1
	var title := "PAUSED"
	if not pause:
		title = "FINISH!"
		if cup:
			title = "CUP FINAL" if last else "CUP   %d / %d"%[game.round_id+1,game.rounds()]
		elif race.mode==Race.CUT:
			title = "SURVIVOR!" if race.survivors==1 and game.scores[0]<race.humans else "KNOCKED OUT"
		elif race.mode==Race.DAILY:
			title = "DAILY CLEAR!" if race.position<=3 else "TRY AGAIN!"
		elif race.trial:
			title = "NEW BEST!" if game.record else "TIME TRIAL"
		elif game.scores[0]<race.humans:
			title = "VICTORY!"
		if tour_race:
			title = Tour.METALS[game.medal].to_upper()+("!" if game.medal else "")
			if game.event_id==Tour.FINAL and game.medal:
				title = "TOUR CHAMPION!" if game.medal==3 else "TOUR COMPLETE!"
		elif race.humans==2 and game.scores[0]<2 and not cup:
			title = "P%d WINS!"%(game.scores[0]+1)
		if (game.medal>0 if tour_race else (game.scores[0]<race.humans or game.record)):
			for i in 45:
				var p := Vector2(fmod(881*i,1350)-35,fmod(i*937+game.clock*(118+i%4*29),1030)-38)
				draw_set_transform(p,game.clock*3+i*0.74)
				draw_rect(Rect2(-6,-15,12,31),[PINK,PAPER,LEMON,MINT][i%4])
			draw_set_transform(Vector2.ZERO)
	plate(105,62,1070,800,INK)
	label(Vector2(640,162),title,66 if title.length()>=13 else 75,LEMON,0,true)
	var timer: float = race.time if pause or not race.cars[0].finish else race.cars[0].finish
	if not pause and race.humans==2 and not cup and race.cars[game.scores[0]].finish:
		timer = race.cars[game.scores[0]].finish
	label(Vector2(640,217),(race.rules.title if tour_race else course_name())+"     "+stamp(timer),31,MINT,0,true,SANS)
	if pause:
		for i in game.PAUSE_ITEMS.size():
			var txt: String = game.PAUSE_ITEMS[i]
			if i==6 and tour_race:
				txt = "World Tour"
			if i==2:
				txt += "     "+("On" if game.profile.music else "Off")
			if i==3:
				txt += "     "+["Off","Soft","Full"][game.profile.effects]
			if i==4:
				txt += "     "+game.quality.capitalize()
			choice(233+i*70,i,txt)
		var tip := "Tap drift in the air to flip. Land clear of the rails."
		if race.arena:
			tip = "Score a point per hit. First to 9 or lead at 75s."
		elif race.mode==Race.CUT:
			tip = "Last place is out when the timer runs down."
		elif race.mode==Race.DAILY:
			tip = "Finish in the top three for the daily bonus."
		if tour_race:
			tip = Tour.hint(game.event_id)
		label(Vector2(640,768),tip,28,PAPER,0,true,SANS)
		var line: String = "Hold drift to turn tighter. Tied leaders play on!" if race.arena else race.track.TIPS[race.track.id]
		label(Vector2(640,817),line,30,LEMON,0,true)
		footer("%s   Choose       %s   Select       %s   Resume"%[navigation(),game.prompt("ok"),game.prompt("start")])
	else:
		if cup and last and game.profile.trophies.has(League.prize_key(game.profile)):
			cup_icon(Vector2(356,132),game.profile.trophies[League.prize_key(game.profile)])
		var leader = race.cars[0 if tour_race and game.medal else game.scores[0]]
		if tour_race and game.medal:
			cup_icon(Vector2(292,137),game.medal)
		draw_circle(Vector2(435,395),143,Color("254483"),true,-1,true)
		draw_texture_rect(game.winner,Rect2(258,242,354,302),false)
		label(Vector2(430,570),Race.DRIVERS[leader.driver].to_upper(),39,LEMON,0,true)
		if race.trial:
			label(Vector2(820,316),"BEST    "+stamp(game.profile.bests[game.best_key()]),34,LEMON,0,true)
			for i in race.lap_times.size():
				label(Vector2(820,388+i*68),"LAP %d      "%(i+1)+stamp(race.lap_times[i]),34,MINT if race.lap_times[i]==race.lap_times.min() else PAPER,0,true)
		else:
			for j in game.scores.size():
				var i: int = game.scores[j]
				var y: int = 284+j*50
				var c = race.cars[i]
				var tint := LEMON if i==0 else (MINT if i==1 and race.humans==2 else PAPER)
				label(Vector2(634,y),str(race.place(i) if race.arena else j+1),32,tint)
				draw_circle(Vector2(682,y-11),13,Race.PAINT[c.paint],true,-1,true)
				var suffix := "  P%d"%(i+1) if i<race.humans else ("  !" if race.rival==i else "")
				label(Vector2(709,y),Race.DRIVERS[c.driver]+suffix,30,tint)
				var value := ""
				if cup:
					value = "%d pts"%game.points[i]
				elif race.arena:
					value = "%d hits"%c.score
				elif race.mode==Race.CUT:
					value = "OUT" if c.out else ("WIN" if race.survivors==1 else "IN")
				else:
					value = stamp(c.finish) if c.finish else "-%d m"%ceili(race.track.length*3-c.s)
				label(Vector2(964,y),value,28,tint,0,true)
		label(Vector2(640,622),game.reward,27 if game.reward.length()<53 else 22,MINT,0,true)
		if tour_race:
			var advance := "Next event" if Tour.next(game.profile.medals,game.event_id)!=game.event_id else "World Tour"
			choice(653,0,advance if game.medal else "Try again")
			choice(735,1,"Play again" if game.medal else "World Tour")
			var note := mission_text()
			if game.gift:
				note += "      /      "+game.gift
			elif not game.medal:
				note += "      /      Bronze    "+target(race.rules.key,race.rules.targets[0])
			else:
				note += "      /      Best medal    "+Tour.METALS[game.profile.medals[game.event_id]]
			footer(note)
			return
		choice(653,0,("New cup" if last else "Next course") if cup else "Play again")
		choice(735,1,"Garage")
		var note := "%s   Choose       %s   Select"%[navigation(),game.prompt("ok")]
		if cup and not last:
			var driver = race.cars[game.rival]
			note = "Next rival     "+Race.DRIVERS[driver.driver]+"    /    "+Race.STYLES[driver.style]
		elif game.record and not race.trial:
			note = ("P%d   "%(game.record_driver+1) if race.humans==2 else "")+"New course record!    "+stamp(race.cars[game.record_driver].finish)
		footer(note)

func choice(y: int, i: int, text: String):
	var active: bool = game.cursor==i
	plate(393,y,494,67,LEMON if active else Color("253966"))
	label(Vector2(640,y+46),text,36,INK if active else PAPER,0,true)

func instruments():
	var me = race.cars[0]
	if me.boost>0 or me.drift>=0.5 or me.warp:
		var center := Vector2(640,450)
		for i in 30:
			var v := Vector2(cos(i*2.4)*840,sin(i*2.4)*530)
			var travel := fmod(race.time*2.6+i*0.734,0.51)
			draw_line(center+v*(0.69+travel),center+v*(0.89+travel),Color("e65bff") if me.warp else Color("ffffeeaa"),2+i%5,true)
	var place: int = race.position
	if not race.trial:
		plate(64,53,150,64)
		label(Vector2(43,123),str(place),106,LEMON,18)
		label(Vector2(103,108),["","ST","ND","RD","TH","TH","TH"][place],35)
		label(Vector2(162,108),"/6",28,MINT)
		item_hud(me)
	else:
		label(Vector2(42,104),"TRIAL",63,LEMON,13)
		if not race.ghost.is_empty() and race.time*20<race.ghost.size():
			var delta: int = roundi(me.s-race.ghost_pose().x)
			label(Vector2(1084,88),"GHOST   %+d m"%delta,34,MINT,10,true)
	plate(32,143,219,52)
	label(Vector2(55,180),objective(me),30)
	label(Vector2(47,236),clock_text(),30,PINK if race.mode==Race.CUT and race.cut_at-race.time<4 else PAPER,9)
	draw_set_transform(Vector2(129,818))
	for pair in [[INK,18.0],[PAPER,9.0]]:
		draw_polyline(race.track.route,pair[0],pair[1],true)
	if not race.arena:
		draw_polyline(race.track.cut.route,INK,10,true)
		draw_polyline(race.track.cut.route,MINT,5,true)
	for i in range(race.cars.size()-1,-1,-1):
		var c = race.cars[i]
		if i!=0 and (c.out or c.finish or (race.arena and c.invisible)):
			continue
		var pt = Vector2(c.x,-c.s)*2.13 if race.arena else race.track.route[int(fposmod(c.s,race.track.length)/race.track.length*(race.track.route.size()-1))]
		if c.branch:
			var cut = race.track.cut
			pt = cut.route[clampi(roundi(cut.progress(c.s)*(cut.route.size()-1)),0,cut.route.size()-1)]
		draw_circle(pt,15 if i==0 else 10,INK,true,-1,true)
		draw_circle(pt,11 if i==0 else 7,Race.PAINT[c.paint],true,-1,true)
		if c.invisible and not race.arena:
			draw_circle(pt,12 if i==0 else 8,Color("deb0ff"),false,3,true)
		if i==race.rival:
			draw_circle(pt,13,PINK,false,4,true)
		if race.arena and not i:
			var front := Vector2(sin(c.angle),-cos(c.angle))
			draw_line(pt+front*10,pt+front*26,LEMON,6,true)
	draw_set_transform(Vector2.ZERO)
	special(me,0,979,695)
	if me.warning:
		warning(me,307)
	if race.arena and not race.countdown:
		label(Vector2(640,72),battle_status(),32,LEMON,10,true)
	elif not race.countdown:
		guidance(me,false)
	plate(975,851,266,69)
	label(Vector2(1064,903),"%d"%roundi(me.speed*3.6),80,PAPER,13,true)
	label(Vector2(1140,900),"KM/H",27,MINT)
	for i in 12:
		plate(988+i*21,822,18,21,LEMON if me.speed*0.31>i else INK)
	for key in ["big","ice","guard","trail","invisible","clone","disco","jelly","magnet","slow","jammed"]:
		if me[key]>0:
			label(Vector2(1108,799),"%s  %.1f"%[key.to_upper(),me[key]],30,MINT,10,true)
			break
	if me.window>0:
		plate(35,267,184,56)
		label(Vector2(55,307),"CHAIN  x%d"%me.combo,32,LEMON)
		plate(40,322,169*me.window/3.35,7,MINT)
	if game.event_id>=0:
		var e = race.rules
		var key: String = e.key
		var actual := Tour.value(race)
		var tiers := Tour.tier(e,actual)
		var goal: int = e.targets[mini(2,tiers)]
		var count := str(int(actual))+" / "+str(goal)
		if key in Tour.LOWER:
			var goal_index := maxi(0,tiers-1) if key in ["time","scrapes"] else mini(2,tiers)
			count = Tour.METALS[goal_index+1]+"   "+target(key,e.targets[goal_index])
			if key=="scrapes":
				var tenths := floori(actual*10)
				count = "%d:%02d.%d  /  %s"%[tenths/600,(tenths/10)%60,tenths%10,target(key,e.targets[goal_index])]
		plate(26,351,244,89,INK)
		var heading: String = Tour.LABELS[key].to_upper()
		if key=="scrapes":
			heading = "TIME    +%d SEC"%(me.scrapes*Tour.SCRAPE_SECONDS)
		label(Vector2(150,385),heading,23,MINT,0,true)
		label(Vector2(147,423),count,29,Tour.TINT[tiers] if tiers else PAPER,0,true)
	if me.jump>0:
		label(Vector2(640,874),air_hint(me,0),36,MINT,9,true)
	elif me.drift>0:
		plate(484,798,312,35)
		for j in 3:
			var low: float = Race.THRESHOLDS[j-1] if j else 0.0
			var progress := clampf(inverse_lerp(low,Race.THRESHOLDS[j],me.drift),0,1)
			plate(492+j*99,805,95,20,Color("405683"))
			if progress>0.06:
				plate(492+j*99,805,95*progress,20,Race.SPARKS[j])
		var tier := Race.tier(me.drift)
		var stage = ["DRIFT","BLUE!","HOT!","VIOLET!"][tier]
		if tier==1 and me.blue_lock>0:
			stage = "HOLD FOR ORANGE"
		label(Vector2(640,877),stage,33,PAPER,9,true)
	if race.countdown>0:
		label(Vector2(640,323),str(ceili(race.countdown)),132,LEMON,22,true)
		var note := "Hold %s on 1 for a boost!"%game.prompt("go")
		if race.rival>=0:
			note = "Rival    "+Race.DRIVERS[race.cars[race.rival].driver]
		if race.arena:
			note = "Land 9 hits or lead at the buzzer!"
		if race.mode==Race.DAILY:
			note = "Daily dash    /    Finish in the top 3"
		if race.mode==Race.CUT:
			note = "Last place is out at each cut!"
		if game.event_id>=0:
			note = Tour.hint(game.event_id)
			if race.rules.key=="hits" and not race.arena:
				note = "Hold brake while firing to shoot behind you!" if race.rules.bag[0] in Race.PROJECTILES else "Leave a trail to catch the pack!"
		label(Vector2(640,79),course_name().to_upper(),41,LEMON,11,true)
		label(Vector2(618,802),note,33,PAPER,10,true)
		plate(248,819,720,82)
		label(Vector2(608,873),drive_keys()+"    "+game.prompt("start")+"  Pause",26,PAPER,0,true,SANS)
	elif race.time<0.73:
		label(Vector2(640,278),"GO!",112,LEMON,20,true)
	elif race.notice_time>0:
		label(Vector2(640,170),race.notice,42,LEMON,12,true)
	if me.pull>0 and me.target>=0 and me.branch==race.cars[me.target].branch:
		var target = game.world.karts[me.target]
		var cam = game.world.camera
		if cam.is_position_in_frustum(target.position):
			var end: Vector2 = cam.unproject_position(target.position+Vector3.UP)-position
			if me.driver==2:
				draw_line(Vector2(640,554),end,PINK,13,true)
				draw_circle(end,13,PINK)
			else:
				draw_dashed_line(Vector2(640,554),end,MINT,7,17,true,true)

func air_hint(c,i: int) -> String:
	if c.flip>0:
		return "FLIP!" if c.flip<1.0 else "LAND STRAIGHT"
	if c.jump<Race.FLIP_TIME or c.bad:
		return "LAND STRAIGHT"
	return game.prompt("slide",i)+"  Flip"

func battle_status() -> String:
	var top: int = race.cars[race.order[0]].score
	var shared: bool = race.cars[race.order[1]].score==top
	var name: String = "TIED" if shared else Race.DRIVERS[race.cars[race.order[0]].driver].to_upper()
	return "%s    /    %d HITS"%[name,top]

func guidance(c,split: bool):
	var hint := fork_hint(c)
	var banner := ""
	var good := false
	if not c.branch:
		for z in race.track.zones:
			var d: float = race.gap(c.s,z.s)
			if d<=0 or d>68:
				continue
			var name: String = race.track.NAMES[z.type].to_upper()
			if z.type==race.track.BRIDGE:
				name = "BRIDGE   /   SAFE RIGHT"
			if z.type==race.track.ICE_SHEET:
				name = "ICE   /   DRIFT"
			banner = "%s   %d m"%[name,ceili(d)]
			good = race.track.reward(z.type)
			break
	var y := 48 if split else 69
	if banner:
		label(Vector2(640,y),banner,26 if split else 32,MINT if good else LEMON,10,true)
		y += 37 if split else 43
	if hint:
		label(Vector2(640,y),hint,25 if split else 30,MINT,9,true)

func fork_hint(c) -> String:
	if race.arena or race.countdown:
		return ""
	var cut = race.track.cut
	var d: float = race.gap(c.s,cut.start)
	if d>0 and d<82:
		return "%s   %s   %d m"%[cut.title.to_upper(),"LEFT" if cut.lane<0 else "RIGHT",ceili(d)]
	if c.branch and cut.progress(c.s)<cut.marker:
		return "STAR   /   "+cut.bonus.to_upper()
	return ""

func objective(c) -> String:
	if race.arena:
		return "HITS   %d / 9"%c.score
	if race.mode==Race.CUT:
		return "%d LEFT"%race.survivors
	return "LAP  %d / 3"%mini(3,1+c.cut_lap)

func clock_text() -> String:
	if race.arena:
		return "OVERTIME" if race.overtime else "%d SEC"%maxi(0,ceili(race.duration-race.time))
	if race.mode==Race.CUT:
		return "CUT   %.1f"%maxf(0,race.cut_at-race.time)
	return stamp(race.time)

func special(c,i,x,y):
	var ready: bool = (c.charge>=Race.RECHARGE and not c.spin) or (c.double and c.jump)
	var text: String = "Jump again" if c.double and c.jump else Race.SIGNATURES[c.driver]
	var wait := ceili((Race.RECHARGE-c.charge)/race.rules.get("charge_rate",1.0))
	var key: String = game.prompt("skill",i)+"  Skill" if ready else ("%ds"%wait if wait else "Wait")
	plate(x,y,265,49)
	plate(x+4,y+4,88,41,MINT if ready else Color("405683"))
	label(Vector2(x+48,y+33),key,23,INK if ready else PAPER,0,true)
	label(Vector2(x+173,y+33),text,23,PAPER,0,true,SANS)
	plate(x+2,y+46,260,7,INK)
	plate(x+2,y+46,maxf(4,260*c.charge/Race.RECHARGE),7,MINT)

func warning(c,y):
	var x: float = 640+c.warn_dir*165
	plate(x-100,y-35,200,48,PINK)
	label(Vector2(x,y),"!   INCOMING",28,PAPER,0,true)

func compact(i):
	var c = race.cars[i]
	var color := LEMON if not i else MINT
	plate(24,23,316,56)
	label(Vector2(44,62),"P%d    #%d    "%[i+1,race.place(i)]+objective(c),30,color)
	label(Vector2(41,120),clock_text(),28,PAPER,9)
	if not race.inactive(c):
		item_hud(c,i)
	special(c,i,977,402)
	label(Vector2(42,445),"%d KM/H"%roundi(c.speed*3.6),32,PAPER,9)
	if race.arena:
		var center := Vector2(113,268)
		draw_circle(center,78,Color("14204ad6"),true,-1,true)
		for j in race.cars.size():
			var other = race.cars[j]
			if i==j or other.invisible:
				continue
			var d: Vector2 = race.vector(c,other).rotated(c.angle)
			draw_circle(center+(d*Vector2(1.28,-1.28)).limit_length(70),7,Race.PAINT[other.paint],true,-1,true)
		draw_colored_polygon(PackedVector2Array([center+Vector2(0,-16),center+Vector2(12,10),center+Vector2(-12,10)]),PAPER)
	if c.window:
		label(Vector2(44,382),"CHAIN   x%d"%c.combo,29,color,9)
	if c.drift>0:
		for j in 3:
			plate(495+98*j,415,93,16,Race.SPARKS[j] if Race.tier(c.drift)>j else INK)
	if c.warning:
		warning(c,378)
	if c.out or c.finish:
		label(Vector2(640,202),"OUT!" if c.out else "FINISHED!",58,color,12,true)
	elif race.countdown:
		label(Vector2(640,46),course_name().to_upper(),27,PAPER,8,true)
		label(Vector2(640,142),str(ceili(race.countdown)),85,LEMON,16,true)
		label(Vector2(640,444),drive_keys(i),28,PAPER,9,true)
	else:
		if race.arena:
			label(Vector2(640,46),battle_status(),27,PAPER,8,true)
		else:
			guidance(c,true)
		if c.toast:
			label(Vector2(640,131),c.flash,31,color,9,true)
		if c.jump:
			label(Vector2(640,433),air_hint(c,i),29,color,9,true)


func item_hud(c,i := 0):
	var split: bool = race.humans==2
	var y := 28 if split else 30
	var held: bool = c.held>=0
	var flash: bool = c.item_flash>0
	var id: int = c.held if held else (c.last_item if flash else -1)
	if id<0:
		plate(963,y,286,86)
		var p := Vector2(1017,y+46)
		draw_line(p+Vector2(3,-24),p+Vector2(-17,-33),MINT,10,true)
		draw_circle(p,27,ORANGE,true,-1,true)
		draw_circle(p,19,PAPER,true,-1,true)
		draw_circle(p,16,LEMON,true,-1,true)
		for axis in [Vector2.RIGHT,Vector2.UP]:
			draw_line(p-axis*16,p+axis*16,PAPER,3,true)
		label(Vector2(1143,y+36),"NO ITEM" if flash else "EMPTY",27,LEMON if flash else PAPER,0,true)
		var hint := "Grab an orange"
		if c.branch:
			hint = "On main road"
		elif c.jump and not race.arena and not c.magnet:
			hint = "Land to collect"
		label(Vector2(1140,y+67),hint,23,LEMON,0,true,SANS)
		return
	var projectile: bool = id in Race.PROJECTILES
	var locked: bool = held and Race.item_blocked(c)
	var status: String = c.item_status if flash else "READY"
	var accent := MINT if flash else LEMON
	if locked or status=="SLOT FULL":
		accent = ORANGE
	var h := 102 if split else 110
	plate(898,y,352,h)
	var center := Vector2(959,y+h/2)
	var radius := 39 if split else 44
	draw_circle(center,radius,accent,false,4,true)
	if status=="PICKED UP" and not locked:
		var pulse := clampf((c.item_flash-0.65)*2,0,1)
		if pulse>0:
			draw_circle(center,radius+13*(1-pulse),Color(MINT,pulse),false,6,true)
	var offset := Vector2(0,i*480)
	draw_set_transform(center+offset,-0.14,Vector2.ONE*radius/58.0)
	item_icon(id)
	draw_set_transform(offset)
	label(Vector2(1115,y+35),Race.POWERS[id],27,PAPER,0,true)
	if not held:
		label(Vector2(1109,y+h-22),status,32,MINT,0,true)
		return
	var action: String = game.prompt("item",i)+("  FIRE" if projectile else "  USE")
	if locked:
		action = "WAIT"
		status = "SPINNING"
	elif race.countdown:
		status = "ON GO"
	var bottom := y+h-16
	plate(1005,bottom-36,115,43,accent)
	label(Vector2(1062,bottom-5),action,23,INK,0,true)
	label(Vector2(1171,bottom-6),status,20,PAPER if locked else accent,0,true,SANS)
	label(Vector2(1080,y+h+32),Race.HELP[id],25,PAPER,8,true,SANS)
	if projectile and not race.arena and not locked:
		var combo := "%s + %s   Fire back"%[game.prompt("stop",i),game.prompt("item",i)]
		label(Vector2(1080,y+h+65),combo,24,LEMON,8,true,SANS)

func item_icon(id: int):
	match id:
		Race.SODA:
			plate(-32,-40,64,80,PINK)
			plate(-27,-30,51,8,PAPER)
			label(Vector2(1,22),"Z",50,LEMON,0,true)
		Race.GUARD:
			draw_circle(Vector2.ZERO,41,Color("469dec"))
			draw_circle(Vector2.ZERO,39,MINT,false,6,true)
			draw_circle(Vector2(-16,-17),10,PAPER)
		Race.BEE:
			for s in [-1,1]:
				draw_circle(Vector2(s*22,-21),18,PAPER)
			draw_circle(Vector2.ZERO,33,LEMON)
			for x in [-13,7]:
				draw_rect(Rect2(x,-29,10,59),INK)
		Race.JAM:
			draw_circle(Vector2(0,4),35,PINK)
			plate(-32,-34,66,16,LEMON)
			label(Vector2(0,22),"J",43,PAPER,0,true)
		Race.BOOM:
			for r in [12,28,44]:
				draw_circle(Vector2.ZERO,r,LEMON,false,7,true)
		Race.SPRING:
			draw_polyline(PackedVector2Array([Vector2(33,32),Vector2(-31,23),Vector2(30,9),Vector2(-30,-5),Vector2(30,-19),Vector2(-32,-31)]),MINT,10,true)
		Race.SIPHON:
			for x in [-29,2]:
				arrow(Vector2(x+21,0),1,MINT)
		Race.ICE:
			for i in 3:
				var d := Vector2.RIGHT.rotated(i*PI/3)*43
				draw_line(-d,d,MINT,9,true)
				draw_circle(d,8,PAPER)
				draw_circle(-d,8,PAPER)
		Race.BIG:
			draw_circle(Vector2.ZERO,36,LEMON)
			draw_colored_polygon(PackedVector2Array([Vector2.ZERO,Vector2(42,25),Vector2(42,-25)]),INK)
			draw_circle(Vector2(-4,-20),7,INK)
		Race.TRAIL:
			draw_colored_polygon(PackedVector2Array([Vector2(-39,21),Vector2(-22,-30),Vector2(-9,-12),Vector2(14,-49),Vector2(38,21),Vector2.ZERO+Vector2(0,40)]),PINK)
			draw_circle(Vector2(0,16),17,LEMON)
		Race.CHICKEN:
			draw_circle(Vector2(0,-32),15,PINK)
			draw_circle(Vector2.ZERO,33,PAPER)
			for side in [-1,1]:
				draw_circle(Vector2(side*13,-5),6,INK)
			draw_colored_polygon(PackedVector2Array([Vector2(-14,8),Vector2(0,25),Vector2(14,8)]),ORANGE)
		Race.TWISTER:
			for i in 5:
				plate(-40+i*7,i*16-37,83-i*14,12,MINT if i%2 else PAPER)
		Race.JELLY:
			draw_circle(Vector2.ZERO,39,PINK)
			draw_circle(Vector2.ZERO,19,INK)
			draw_circle(Vector2(-19,-22),7,PAPER)
		Race.MAGNET:
			draw_arc(Vector2.ZERO,30,0,PI,20,PINK,17,true)
			for side in [-1,1]:
				draw_rect(Rect2(side*30-8,-33,17,36),PINK)
				draw_rect(Rect2(side*30-8,-34,17,13),PAPER)
		Race.CLONE:
			for i in 3:
				draw_circle(Vector2(24*i-23,0),21,INK)
				draw_circle(Vector2(24*i-23,0),16,[MINT,ORANGE,LEMON][i])
		Race.SLOW:
			draw_circle(Vector2.ZERO,39,MINT)
			draw_polyline(PackedVector2Array([Vector2(0,-28),Vector2.ZERO,Vector2(19,10)]),INK,7,true)
		Race.REWIND:
			for x in [-37,0]:
				draw_colored_polygon(PackedVector2Array([Vector2(x,0),Vector2(x+34,-29),Vector2(x+34,29)]),ORANGE)
		Race.DISCO:
			for i in 5:
				for j in 5:
					if Vector2(i-2,j-2).length()<2.8:
						draw_rect(Rect2(i*16-40,j*16-40,14,14),[LEMON,PINK,MINT,PAPER][(j+i)%4])
		Race.PORTAL:
			for i in 4:
				draw_arc(Vector2.ZERO,12+i*10,i,i+5.3,32,Color("c574ff") if i%2 else PAPER,6,true)
		Race.FRUIT:
			draw_circle(Vector2.ZERO,40,MINT)
			for i in 3:
				draw_line(Vector2(-28,i*20-20),Vector2(28,i*20-20),Color("068646"),9,true)
