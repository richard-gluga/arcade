extends Control
const League=preload("res://scripts/league.gd")
const Signature=preload("res://scripts/signature.gd")
const Tour = preload("res://scripts/tour.gd")
const Road = preload("res://scripts/road.gd")
const Race = preload("res://scripts/race.gd")
const Vehicles = preload("res://scripts/vehicles.gd")
const Garage = preload("res://scripts/garage.gd")
const Shop = preload("res://scripts/shop.gd")
const Drivers = preload("res://scripts/drivers.gd")
const PORTRAITS = {
	"jett":preload("res://art/drivers/jett.webp"),
	"brick":preload("res://art/drivers/brick.webp"),
	"kite":preload("res://art/drivers/kite.webp"),
	"fuse":preload("res://art/drivers/fuse.webp")
}
const HEAD = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
const FONT = preload("res://art/NotoSansDisplay-Bold.ttf")
const INK := Color("101325f5")
const GOLD := Color("ffcb15")
const ICE := Color("5af7fe")
const PALE := Color("dce6ff")
var game
var map := PackedVector2Array()
var map_center := Vector2.ZERO
var map_scale := 1.0
var mapped := -1
var orbs := Node2D.new()
var route_line := PackedVector2Array()
var route_id := -1
var route_length := 0
var stars := PackedVector2Array()

func setup(owner_game):
	game = owner_game
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(orbs)
	orbs.hide()
	for i in Tour.WORLDS.size():
		var orb := ColorRect.new()
		orb.size = Vector2(205,205)
		orb.position = Vector2(64+i*237,115)
		var shader := ShaderMaterial.new()
		shader.shader = preload("res://scripts/planet.gdshader")
		shader.set_shader_parameter("planet",i)
		orb.material = shader
		orbs.add_child(orb)
	var rng := RandomNumberGenerator.new()
	rng.seed = 9801
	for i in 320: stars.append(Vector2(rng.randf_range(-260,1540),rng.randf_range(0,960)))

func chart(road: Road, center: Vector2, area: Vector2, preview: bool) -> PackedVector2Array:
	var line := PackedVector2Array()
	var bounds := Rect2()
	for i in 201:
		var pt := road.point(road.length*i/200.0).rotated(-PI/4)*Vector2(1,.8)
		bounds = bounds.expand(pt)
		line.append(pt)
	var scale_factor := minf(area.x/bounds.size.x,area.y/bounds.size.y)
	for i in line.size(): line[i] = center+(line[i]-bounds.get_center())*scale_factor
	if not preview:
		map_center = bounds.get_center()
		map_scale = scale_factor
	return line

func minimap(pt: Vector2) -> Vector2:
	return Vector2(1110,136)+(pt.rotated(-PI/4)*Vector2(1,.8)-map_center)*map_scale

func label(pos: Vector2, value: String, height: int, ink := Color.WHITE, font := HEAD, align := 0.0):
	pos.x -= font.get_string_size(value,HORIZONTAL_ALIGNMENT_LEFT,-1,height).x*align
	draw_string(font,pos,value,HORIZONTAL_ALIGNMENT_LEFT,-1,height,ink)

func slab(x: float,y: float,w: float,h: float,ink := INK,cut := 15.0):
	draw_colored_polygon(PackedVector2Array([Vector2(x+cut,y),Vector2(x+w,y),Vector2(x+w-cut,y+h),Vector2(x,y+h)]),ink)

func timecode(value: float) -> String:
	var ticks := int(value*100)
	return "%d:%02d.%02d"%[ticks/6000,(ticks/100)%60,ticks%100]

func key(action: String,alt := false) -> String:
	return game.controls.prompt(action,alt)

func badge(x: float,y: float,action: String,color := GOLD):
	var text := key(action)
	var w := maxf(35,FONT.get_string_size(text,HORIZONTAL_ALIGNMENT_LEFT,-1,21).x+17)
	slab(x-w*.5-3,y-16,w+6,32,color,6)
	label(Vector2(x,y+8),text,21,INK,FONT,.5)

func _draw():
	if not game: return
	var r: Race = game.race
	var p: Dictionary = r.cars[0]
	var offset := Vector2((size.x-1280)/2,(size.y-960)/2)
	draw_set_transform(offset)
	orbs.visible = game.mode==game.TOUR
	if orbs.visible:
		orbs.position = offset
		planet_tour()
		return
	if game.mode==game.EVENTS:
		events()
		return
	if game.mode==game.PICK:
		driver_select()
		return
	if game.mode==game.CAR:
		car_select()
		return
	if game.mode==game.SHOP:
		upgrade_shop()
		return
	if game.mode==game.HELP:
		paused(true)
		return
	if game.mode==game.GRID:
		opening()
		return
	if game.mode==game.RESULT:
		results(r,p)
		return
	race_hud(r,p,offset)
	if game.mode==game.PAUSE:
		paused()
	elif r.countdown>0 or game.flash_time>0:
		var words: String = str(ceili(r.countdown)) if r.countdown>0 else game.flash
		var w := 126.0 if words.length()==1 else HEAD.get_string_size(words,HORIZONTAL_ALIGNMENT_LEFT,-1,57).x+76
		slab(640-w/2,165,w,86,INK,25)
		label(Vector2(640,231),words,64 if words.length()==1 else 57,GOLD,HEAD,.5)

func driver_select():
	var d: Dictionary = Drivers.ALL[game.cursor]
	var accent: Color = Race.PALETTE[d.paint]
	draw_rect(Rect2(-size,3*size),Color("08091de0"))
	# Checkerboard fragments behind the roster, with the same cut as the grid logo.
	for row in 3:
		for col in 8:
			if (row+col)%2==0:
				slab(952+col*34-row*8,27+row*34,42,34,Color("ffffff17"),8)
	label(Vector2(57,103),"CHOOSE YOUR",68)
	label(Vector2(520,103),"DRIVER",68,GOLD)
	for j in 3: slab(793+22*j,54,31,49,GOLD,15)
	for i in Drivers.ALL.size():
		var choice: Dictionary = Drivers.ALL[i]
		var selected: bool = game.cursor==i
		var x := 60+i*296
		var y := 161 if selected else 174
		var color: Color = Race.PALETTE[choice.paint]
		var frame := Rect2(x,y,272,332)
		draw_rect(frame.grow(9),Color("07091b"))
		if selected:
			draw_rect(frame.grow(6),Color.WHITE)
			var tip := Vector2(x+136,y+341)
			draw_colored_polygon(PackedVector2Array([tip+Vector2(-22,-4),tip+Vector2(22,-4),tip+Vector2(0,15)]),Color.WHITE)
		else:
			draw_rect(frame.grow(2),Color("414465"))
		draw_texture_rect(PORTRAITS[choice.id],Rect2(x,y,272,272),false,
			Color.WHITE if selected else Color("bec0d1"))
		draw_rect(Rect2(x,y+272,272,60),color if selected else Color("171a30"))
		draw_rect(Rect2(x,y+272,272,5),color)
		label(Vector2(x+18,y+317),choice.name,40,INK if selected else Color.WHITE)
		for j in 3:
			slab(x+200+j*15,y+290,18,25,INK if selected else color,8)

	slab(42,540,1196,275,Color("11142afc"),31)
	slab(42,540,40,275,accent,31)
	label(Vector2(100,601),d.role.to_upper(),39,accent)
	var lines: PackedStringArray = d.bio.split("\n")
	for i in lines.size():
		label(Vector2(100,645+35*i),lines[i],26,Color.WHITE,FONT)
	slab(100,713,126,34,Color("313754"),9)
	label(Vector2(163,738),"PASSIVE",21,PALE,FONT,.5)
	label(Vector2(243,739),d.skill.to_upper(),28,accent)
	label(Vector2(100,783),d.effect,25,Color.WHITE,FONT)
	stat_bars(d,accent)
	selection_footer("PICK CAR")

func car_select():
	var driver: Dictionary = Drivers.ALL[game.cursor]
	var accent: Color = Race.PALETTE[driver.paint]
	var index: int = game.car_cursor
	var vehicle: Dictionary = Vehicles.ALL[index]
	var group := Vehicles.page(index)
	var owned: bool = game.shop.owns(vehicle.id)
	var available: bool = game.shop.unlocked(index,game.tour)
	var affordable: bool = available and not owned and game.shop.cash>=vehicle.price
	draw_rect(Rect2(-size,3*size),Color("080b20f9"))
	label(Vector2(55,87),"GARAGE",62)
	for j in 3: slab(322+20*j,42,32,44,GOLD,14)
	label(Vector2(442,78),"%d / 13 OWNED"%(3+game.shop.purchased.size()),27,PALE)
	label(Vector2(913,80),"$%d"%game.shop.cash,35,ICE,HEAD,1)
	draw_texture_rect(PORTRAITS[driver.id],Rect2(967,28,75,75),false)
	label(Vector2(1059,55),"DRIVER",20,PALE,FONT)
	label(Vector2(1059,93),driver.name,33,accent)
	for j in 6:
		var tint := GOLD if j==0 else Color(Tour.WORLDS[j-1].color)
		var x := 54+j*196
		var tab := "STARTERS" if j==0 else str(Tour.WORLDS[j-1].name).to_upper()
		slab(x,124,194,49,tint if j==group else Color("202744"),12)
		label(Vector2(x+97,158),tab,26,INK if j==group else tint,HEAD,.5)
		if j==group: slab(x+63,179,68,6,tint,3)
	var sheet: Texture2D = game.garage.get_texture()
	for i in (2 if group else 3):
		var at := Vehicles.first(group)+i
		var choice: Dictionary = Vehicles.ALL[at]
		var selected := at==index
		var x := 60+i*396
		var y := 207 if selected else 220
		var frame := Rect2(x,y,368,332)
		draw_rect(frame.grow(9),Color("07091b"))
		draw_rect(frame.grow(6 if selected else 2),Color.WHITE if selected else Color("414465"))
		var tone := accent if selected else Color("6576a4")
		draw_rect(frame,Color("222944").lerp(tone,.12))
		for k in 3: slab(x+216+k*31,y,89,187,Color(tone,.24),67)
		slab(x,y,78,45,tone,13)
		label(Vector2(x+17,y+33),"%02d"%(at+1),28,INK)
		label(Vector2(x+87,y+33),choice.class_name.to_upper(),23,Color.WHITE)
		# The display stand and contact shadow sit under the actual race model.
		draw_set_transform((size-Vector2(1280,960))*.5+Vector2(x+184,y+196),0,Vector2(1,.392))
		draw_circle(Vector2.DOWN*20,169,Color("090b1e"),true,-1,true)
		draw_circle(Vector2.ZERO,169,tone,true,-1,true)
		draw_circle(Vector2.ZERO,165,Color("1b213b"),true,-1,true)
		draw_circle(Vector2.ZERO,142,Color("0c1025"),true,-1,true)
		draw_set_transform((size-Vector2(1280,960))*.5)
		var src := Rect2(i*Garage.CELL.x,0,Garage.CELL.x,Garage.CELL.y)
		draw_texture_rect_region(sheet,Rect2(x,y+29,368,257),src,Color.WHITE if selected else Color("d3d6e4"))
		draw_rect(Rect2(x,y+272,368,60),accent if selected else Color("171a30"))
		draw_rect(Rect2(x,y+272,368,5),tone)
		label(Vector2(x+21,y+317),choice.name,40,INK if selected else Color.WHITE)
		var fitted: int = game.shop.count(choice.id)
		if group:
			var tag := "OWNED" if game.shop.owns(choice.id) else ("$%d"%choice.price if game.shop.unlocked(at,game.tour) else "LOCKED")
			label(Vector2(x+348,y+313),tag,22,INK if selected else PALE,HEAD,1)
		elif fitted>0:
			label(Vector2(x+347,y+314),"%d/10"%fitted,25,INK if selected else accent,HEAD,1)
		else:
			for j in 3: slab(x+288+j*15,y+290,18,25,INK if selected else accent,8)
		if selected:
			var tip := Vector2(x+184,y+341)
			draw_colored_polygon(PackedVector2Array([tip+Vector2(-22,-4),tip+Vector2(22,-4),tip+Vector2(0,15)]),Color.WHITE)
	if group:
		var theme: Dictionary = Tour.WORLDS[group-1]
		var tint := Color(theme.color)
		draw_rect(Rect2(852,207,368,332),Color("181f39"))
		draw_rect(Rect2(852,207,368,6),tint)
		var state := "OWNED" if owned else ("FOR SALE" if available else "LOCKED")
		if game.car_notice: state = game.car_notice
		label(Vector2(881,269),state,36,tint)
		label(Vector2(881,317),"FITTED PARTS" if owned else "PRICE",23,PALE,FONT)
		label(Vector2(1192,320),"%d / 10"%game.shop.count(vehicle.id) if owned else "$%d"%vehicle.price,31,Color.WHITE,HEAD,1)
		draw_line(Vector2(881,346),Vector2(1192,346),Color("434b65"),2)
		if not available:
			label(Vector2(881,398),"DEFEAT" if Vehicles.slot(index) else "FINISH",22,PALE,FONT)
			label(Vector2(881,445),theme.boss.to_upper() if Vehicles.slot(index) else Tour.NAMES[Vehicles.requirement(index)].to_upper(),28)
			label(Vector2(881,498),"ON "+theme.name.to_upper(),22,tint)
		else:
			var caption := "PRIMARY DAMAGE" if owned else ("AFTER PURCHASE" if affordable else "CASH NEEDED")
			label(Vector2(881,398),caption,22,PALE,FONT)
			var damage: int = Vehicles.combined(driver,vehicle,game.shop.fitted(vehicle.id)).damage
			label(Vector2(881,460),"%d DMG"%damage if owned else "$%d"%absi(game.shop.cash-vehicle.price),46,ICE if affordable or owned else GOLD)
			label(Vector2(881,505),"%s   /   %s"%[theme.name.to_upper(),"BOSS" if Vehicles.slot(index) else "OPENER"],22,PALE)
	slab(42,582,1196,233,Color("141a32"),31)
	slab(42,582,40,233,accent,31)
	if group:
		for j in 2:
			var y := 632+j*103
			slab(96,y-31,142,36,Color("353f5e"),9)
			label(Vector2(167,y-5),"WEAPON" if j==0 else "CAR SKILL",21,PALE,FONT,.5)
			label(Vector2(255,y),(vehicle.weapon if j==0 else vehicle.skill).to_upper(),33,accent)
			label(Vector2(100,y+39),vehicle.attack if j==0 else vehicle.effect,25,Color.WHITE,FONT)
	else:
		label(Vector2(100,633),vehicle.skill.to_upper(),36,accent)
		var lines: PackedStringArray = vehicle.effect.split("\n")
		for i in lines.size(): label(Vector2(100,676+34*i),lines[i],27,Color.WHITE,FONT)
		label(Vector2(100,773),"DRIVER SKILL",21,PALE,FONT)
		label(Vector2(280,776),driver.skill.to_upper(),28,accent)
	var stats := Vehicles.combined(driver,vehicle,game.shop.fitted(vehicle.id))
	var changes := {}
	for key_name in ["speed","accel","armor"]:
		changes[key_name] = stats[key_name]-driver[key_name]
	stat_bars(stats,accent,changes)
	slab(46,854,1185,68,Color("151d35"))
	label(Vector2(75,898),"Up / Down" if game.controls.pad else "W / S",21,PALE,FONT)
	label(Vector2(196,899),"GROUP",23)
	label(Vector2(300,898),"Left / Right" if game.controls.pad else "A / D",21,PALE,FONT)
	label(Vector2(432,899),"CAR",23)
	badge(548,887,"back",PALE)
	label(Vector2(588,899),"BACK",23)
	if owned:
		badge(725,887,"rocket")
		label(Vector2(776,899),"SHOP",23,GOLD)
	slab(870,846,368,82,GOLD if owned or affordable else Color("39415d"),24)
	if owned or affordable:
		badge(940,887,"accept",Color.WHITE)
		label(Vector2(997,900),"START RACE" if owned else "BUY $%d"%vehicle.price,31,INK)
	else:
		label(Vector2(1050,900),"SAVE FAILED" if game.car_notice else ("NEED CASH" if available else "LOCKED"),31,PALE,HEAD,.5)
	if game.confirm_car:
		dim()
		slab(240,305,800,344,Color("131b35"),44)
		slab(285,283,706,82,GOLD,24)
		label(Vector2(640,340),"BUY %s?"%vehicle.name,48,INK,HEAD,.5)
		label(Vector2(640,442),"PRICE    $%d"%vehicle.price,37,Color.WHITE,HEAD,.5)
		label(Vector2(640,495),"BALANCE AFTER PURCHASE    $%d"%(game.shop.cash-vehicle.price),25,ICE,FONT,.5)
		badge(375,576,"back",PALE)
		label(Vector2(423,587),"CANCEL",28)
		slab(625,540,318,74,GOLD,16)
		badge(692,576,"accept",Color.WHITE)
		label(Vector2(750,587),"CONFIRM",30,INK)

func stat_bars(d: Dictionary,accent: Color,deltas := {}):
	draw_line(Vector2(730,577),Vector2(710,786),Color("3a405f"),2)
	var stats := ["TOP SPEED","ACCELERATION","ARMOR"]
	var values := ["%d km/h"%d.speed,"%d m/s²"%d.accel,"1 hit" if d.armor==1 else "%d hits"%d.armor]
	var max_armor := 5 if deltas.is_empty() else 13
	var fractions := [d.speed/130.0,d.accel/25.0,d.armor/float(max_armor)]
	for i in 3:
		var y := 600+i*78 if deltas.is_empty() else 626+i*68
		label(Vector2(771,y),stats[i],23,PALE,FONT)
		if not deltas.is_empty():
			var delta: int = deltas[["speed","accel","armor"][i]]
			if delta!=0:
				label(Vector2(975,y),"%+d"%delta,25,ICE if delta>0 else Color("ff8477"),HEAD,.5)
		label(Vector2(1165,y),values[i],28,Color.WHITE,HEAD,1)
		slab(770,y+12,397,16,Color("343957"),5)
		slab(770,y+12,397*fractions[i],16,accent,5)
		if i==2:
			for j in range(1,max_armor): slab(767+397.0*j/max_armor,y+12,10,16,INK,5)

func selection_footer(next_action: String):
	slab(46,854,1185,68,Color("090b1bec"))
	label(Vector2(88,899),"D-pad / Stick" if game.controls.pad else "A / D",25,PALE,FONT)
	label(Vector2(285,899),"SELECT",26)
	badge(445,888,"back",PALE)
	label(Vector2(480,899),"BACK",26)
	slab(832,846,406,82,GOLD,24)
	badge(919,887,"accept",Color.WHITE)
	label(Vector2(987,900),next_action,33,INK)

func opening():
	var red := Color("ff4c21")
	# Raked display lettering echoes the two-tone truck livery.
	slab(-56,55,692,165,INK,51)
	for i in 3: slab(560+24*i,55,69,165,red,51)
	slab(-58,205,552,150,INK,49)
	label(Vector2(50,181),"TORQUE",139,red)
	label(Vector2(52,172),"TORQUE",139,Color.WHITE)
	label(Vector2(36,340),"RIOT",181,red)
	label(Vector2(40,330),"RIOT",181,GOLD)
	draw_colored_polygon(PackedVector2Array([Vector2(482,198),Vector2(556,198),Vector2(496,251),
		Vector2(551,251),Vector2(417,369),Vector2(467,282),Vector2(423,282)]),GOLD)
	slab(30,365,430,48,red)
	label(Vector2(54,398),"%02d    %s"%[game.race.road.id+1,Tour.NAMES[game.race.road.id].to_upper()],26)
	if game.controls.pad:
		slab(928,40,321,51)
		label(Vector2(1088,75),"<    %s   BUTTONS    >"%game.controls.layout.to_upper(),22,PALE,FONT,.5)
	if game.best>0:
		slab(34,421,291,46)
		label(Vector2(58,454),"BEST   "+timecode(game.best),26)
	if game.shop.cash>0:
		slab(34,472,291,46)
		label(Vector2(58,505),"CASH   $%d"%game.shop.cash,26,ICE)
	slab(-size.x,781,size.x*3,179,Color("0e1021f6"),0)
	slab(53,746,414,80,GOLD,24)
	label(Vector2(103 if game.controls.pad else 127,800),key("accept"),35,INK,HEAD,.5)
	label(Vector2(189,800),"TOUR" if game.pending.is_empty() else "RESUME",39,INK)
	for i in 3: slab(397+i*14,763,20,45,INK,13)
	if not game.pending.is_empty():
		label(Vector2(485,827),key("rocket")+"   /   NEW RACE",23,PALE,FONT)
	label(Vector2(1220,828),key("help")+"   /   CONTROLS",23,PALE,FONT,1)
	var names := ["GAS","BRAKE",game.race.vehicle.get("weapon","Rocket").to_upper(),"MINE","NITRO"]
	var actions := ["gas","brake","rocket","mine","boost"]
	for i in 5:
		var x := 88+i*234
		badge(x,885,actions[i])
		label(Vector2(x+52,895),names[i],28)

func race_hud(r: Race,p: Dictionary,offset: Vector2):
	if mapped!=r.road.id+100*r.road.variant:
		mapped = r.road.id+100*r.road.variant
		map = chart(r.road,Vector2(1110,136),Vector2(223,136),false)
	var theme := r.road.theme
	slab(958,24,290,38)
	label(Vector2(1103,51),course_name(r),21,Color(theme.color),HEAD,.5)
	if p.lap==2:
		slab(953,214,295,39,Color(theme.color),10)
		label(Vector2(1101,242),theme.event.to_upper(),24,INK,HEAD,.5)
		weather(r)
	if r.countdown>0 and r.road.boss and r.armed():
		spotlight(r)
	elif r.countdown>0 or (p.lap==2 and r.elapsed-p.split<3.6):
		var copy: String = theme.rule if p.lap==2 else ("BEAT "+theme.boss.to_upper()+"  /  FINISH FIRST" if r.road.boss else "AVOID "+theme.hazard.to_upper())
		if r.countdown>0 and r.series!=League.TOUR: copy=League.RULES[r.series]
		elif r.countdown>0 and r.road.id==0 and r.heat==0:
			copy = "%s + %s IN TURNS    /    RELEASE BRAKE TO BOOST"%[key("gas"),key("brake")]
		slab(323,264,634,47)
		label(Vector2(640,297),copy,24,Color(theme.color),FONT,.5)
	if game.hazard_time>0:
		slab(430,756,420,52,Color("ff652e"))
		label(Vector2(640,792),theme.hazard.to_upper()+"  /  "+theme.effect,23,INK,FONT,.5)
	slab(27,28,284,81)
	slab(33,28,22,81,GOLD)
	if r.solo():
		label(Vector2(106,81),"SOLO" if r.series==League.TIME else ("P2" if r.target_time else "P1"),36,GOLD,HEAD,.5)
	elif r.series==League.DERBY:
		label(Vector2(106,81),"%d / 5"%r.wrecks,36,GOLD,HEAD,.5)
	else:
		label(Vector2(63,91),str(r.rank_of(p)),66,GOLD)
		label(Vector2(110,88),"/%d"%(r.cars.size()-r.eliminated),37)
	slab(172,41,13,55,Color("4a546e"),10)
	label(Vector2(203,58),"LEFT" if r.series==League.DERBY else "LAP",19,PALE,FONT)
	label(Vector2(200,95),"%ds"%ceili(90-r.elapsed) if r.series==League.DERBY else "%d / 3"%p.lap,35)
	var d := r.driver
	var color: Color = Race.PALETTE[d.paint]
	slab(28,113,281,56,INK,11)
	draw_texture_rect(PORTRAITS[d.id],Rect2(39,113,56,56),false)
	label(Vector2(104,137),d.name,21,color)
	label(Vector2(104,160),r.vehicle.name,18,PALE,FONT)
	label(Vector2(289,150),timecode(r.elapsed),24,Color.WHITE,HEAD,1)
	slab(29,173,267,39,INK,9)
	if r.solo():
		label(Vector2(49,200),"GHOST",20,PALE,FONT)
		label(Vector2(273,202),timecode(r.target_time) if r.target_time else "SET TIME",24,ICE,HEAD,1)
	else:
		label(Vector2(49,200),"RACE CASH",20,PALE,FONT)
		label(Vector2(273,202),"$%d"%r.earnings(),26,ICE,HEAD,1)
	if r.series!=League.TOUR:
		var goal: String = League.NAMES[r.series].to_upper()
		if r.series==League.BOUNTY: goal="PODIUM!" if r.bounty else "WRECK "+r.name_of(1)
		if r.series==League.OUT and r.eliminated<4: goal="STAY IN TOP %d"%(4-r.eliminated)
		if r.series==League.SURVIVE: goal="NO WRECKS  /  TOP 3"
		slab(941,259,308,42)
		label(Vector2(1095,289),goal,23,ICE,HEAD,.5)
	if game.bonus_time>0:
		slab(498,96,284,49,GOLD)
		label(Vector2(640,131),game.bonus_text,30,INK,HEAD,.5)
	if game.skill_time>0:
		slab(29,216,265,39,color,9)
		label(Vector2(160,244),d.skill.to_upper(),23,INK,HEAD,.5)
	if game.car_skill_time>0:
		var y := 259 if game.skill_time>0 else 216
		slab(29,y,265,39,ICE,9)
		label(Vector2(160,y+28),r.vehicle.skill.to_upper(),23,INK,HEAD,.5)
	draw_polyline(map,Color("0b1023eb"),14,true)
	draw_polyline(map,Color("d3d9e2"),4,true)
	draw_rect(Rect2(map[0]-Vector2(5,5),Vector2(10,10)),Color.WHITE)
	for i in range(r.cars.size()-1,-1,-1):
		if r.cars[i].out or (i>0 and r.cars[i].finish): continue
		var pt := minimap(r.road.point(r.cars[i].s))
		draw_circle(pt,11 if i==0 else 8,INK,true,-1,true)
		draw_circle(pt,8 if i==0 else 5,Color("ff612e") if r.road.boss and i==1 else Race.PALETTE[r.paint_index(i)],true,-1,true)
	var camera: Camera3D = game.world.camera
	if (r.road.boss or r.series==League.BOUNTY) and not r.solo():
		var leader: Dictionary = r.cars[1]
		var boss_at := camera.unproject_position(r.road.pos(leader.s,leader.x,leader.air+3))-offset-Vector2(0,48)
		if not leader.finish and not leader.out and absf(r.road.gap(p.s,leader.s))<35:
			slab(boss_at.x-55,boss_at.y-22,110,31,Color("ff7145"),8)
			label(boss_at,r.name_of(1),21,INK,HEAD,.5)
	var aim := camera.unproject_position(r.road.pos(p.s,p.x,p.air+2.6))-offset
	# The yellow truck may be a rival. Keep the player marker legible over white curbs.
	var tip := aim-Vector2(0,27)
	draw_colored_polygon(PackedVector2Array([tip+Vector2(-30,-29),tip+Vector2(0,-19),
		tip+Vector2(30,-29),tip+Vector2(0,4)]),INK)
	draw_colored_polygon(PackedVector2Array([tip+Vector2(-20,-22),tip+Vector2(0,-15),
		tip+Vector2(20,-22),tip-Vector2(0,2)]),GOLD)
	if p.drift>0:
		# Paired charge marks stay next to the car, clear of the incoming shot alert.
		var level := Race.drift_level(p)
		var tint := GOLD if level==2 else ICE
		for side in [-1,1]:
			for i in 2:
				var x: float = tip.x+side*(39+i*21)-9
				slab(x-3,tip.y-25,24,19,INK,5)
				slab(x,tip.y-22,18,13,tint if level>i else Color("535970"),4)
	for shot in r.shots:
		var gap := r.road.gap(p.s,shot.s)
		if absf(gap)>32: continue
		var pt := camera.unproject_position(r.road.pos(shot.s,shot.x,.31))-offset
		var danger := Color("ff3d20")
		if shot.mine:
			draw_arc(pt,29+sin(r.elapsed*12)*3,0,TAU,32,danger if shot.owner else ICE,3,true)
		elif shot.owner!=0 and gap<0:
			var at := aim+Vector2(0,-69)
			draw_circle(at,17,danger,true,-1,true)
			label(at+Vector2(0,9),"!",26,Color.WHITE,HEAD,.5)
	if r.warning>0:
		var pos := r.road.pos(p.s+10,r.strike_x,.15)
		var where := camera.unproject_position(pos)-offset
		draw_arc(where,30+36*r.warning,0,TAU,36,Color("ff4640"),7,true)
		slab(421,681,438,49,Color("ae1e35"))
		label(Vector2(640,715),Race.ATTACKS[r.road.world]+"  /  DODGE",25,Color.WHITE,HEAD,.5)
	if r.armed():
		slab(46,747,247,44,INK)
		label(Vector2(165,778),key("shield")+"   SHIELD" if p.lock<=0 else ("GUARDED" if p.shield>0 else "SHIELD   %.1f"%p.lock),23,ICE if p.lock<=0 or p.shield>0 else PALE,HEAD,.5)
		if p.shield>0: draw_arc(aim+Vector2.DOWN*44,90,0,TAU,40,ICE,6,true)
	if p.hit>1.18:
		var hit := Color("ff2f21")
		hit.a = (p.hit-1.18)*2.3
		draw_rect(Rect2(-offset+Vector2(6,6),size-Vector2(12,12)),hit,false,12)
	# A short advance call for the next corner, relative to the driver.
	var bend := r.road.bend(p.s+maxf(p.speed*.64,9))
	if absf(bend)>.019 and r.countdown<=0:
		slab(540,36,200,47)
		label(Vector2(640,71),">>  RIGHT" if bend>0 else "LEFT  <<",30,GOLD,HEAD,.5)
	slab(943,828,311,104)
	label(Vector2(1118,893),"%03d"%roundi(p.speed*3.6),64,Color.WHITE,HEAD,1)
	label(Vector2(1127,890),"KM/H",24,GOLD)
	for i in 12:
		slab(967+i*21,905,21,13,ICE if p.charge*12>=i+1 else Color("37435b"),4)
	drift_gauge(r,p,bend)
	if not r.armed():
		slab(28,866,368,66)
		label(Vector2(212,910),"NO WEAPONS",29,ICE,HEAD,.5)
		return
	slab(28,842,368,90)
	for i in 2:
		var x := 83+i*177
		var t: float = minf(1,p.rocket/(Race.ROCKET_TIME*(.76 if r.parts.get("rockets",0)==2 else 1.0))) if i==0 else minf(1,p.mine/Race.MINE_TIME)
		var action := "rocket" if i==0 else "mine"
		badge(x,881,action,Color("626982") if t>0 else GOLD)
		var text: String = r.vehicle.get("weapon","Rocket") if i==0 else "Mine"
		label(Vector2(x+44,888),text.to_upper(),21,PALE if t>0 else Color.WHITE)
		slab(x-30,907,137,9,Color("51566b"),3)
		slab(x-30,907,4+133*(1-t),9,ICE if t==0 else PALE,3)
	slab(44,800,276,39)
	label(Vector2(64,827),"ARMOR",20,PALE,FONT)
	var chunk: float = 147.0/r.stats.armor
	for i in r.stats.armor: slab(151+i*chunk,813,chunk-1,13,GOLD if p.armor>i else Color("52566b"),5)

func drift_gauge(r: Race,p: Dictionary,bend: float):
	if p.drift>0:
		var level := Race.drift_level(p)
		var tint := GOLD if level==2 else ICE
		slab(954,755,299,70,INK,20)
		var instruction := "DRIFT" if level==0 else ("MAX  /  RELEASE" if level==2 else "RELEASE BRAKE")
		label(Vector2(1101,790),instruction,26,tint,HEAD,.5)
		for i in 10:
			var limit := Race.DRIFT_ONE*(i+1)/3 if i<3 else lerpf(Race.DRIFT_ONE,Race.DRIFT_TWO,(i-2)/7.0)
			slab(977+i*24+(5 if i>=3 else 0),800,23,12,tint if p.drift>=limit else Color("464d63"),4)
		return
	var caption := "BOOSTING" if p.boost>0 else key("boost")+"   NITRO"
	var color := ICE if r.nitro_ready(p) else PALE
	if p.exit_grip>0:
		caption = "SLINGSHOT"
		color = ICE
	elif p.over>.4 and p.boost<=0:
		caption = "BRAKE"
		color = Color("ff794c")
	elif p.lap==1 and r.road.id==0 and r.series==League.TOUR and p.s<50 and absf(bend)>.019:
		caption = key("gas")+" + "+key("brake")+"   DRIFT"
		color = GOLD
	slab(1004,782,248,43)
	label(Vector2(1128,813),caption,25,color,HEAD,.5)

func dim():
	draw_rect(Rect2(-size,3*size),Color("090b1ac2"))

func paused(from_grid := false):
	dim()
	slab(136,128,1006,704,INK,42)

	slab(196,103,416,96,GOLD,29)
	label(Vector2(234,174),"HOW TO PLAY" if from_grid else "PIT STOP",49 if from_grid else 64,INK)
	var values := ["Resume","Driver & car / Restart","Graphics   /   "+game.quality,"Buttons    /   "+game.controls.layout,
		"Music       /   "+("On" if game.music else "Off"),"Radio        /   "+("On" if game.sound.speech else "Off"),"Exit to grid"]
	if from_grid:
		label(Vector2(226,254),"PLANET TOUR",33,GOLD)
		var hints := ["Earn 10 / 8 / 6 / 4 / 3 / 2 points by", "place. Your best score counts.", "Win race 5 to travel onward.", "",
			"Green lanes give extra speed.", "Dodge moving gates. Brake for", "bends or slide to boost on exit.", "",
			"Finish to bank race cash. Press",key("rocket")+" in the garage or on the", "results screen to buy parts."]
		for i in hints.size(): label(Vector2(226,309+i*39),hints[i],24,PALE,FONT)
	else:
		pause_options(values)
		label(Vector2(226,717),"Finish to bank $%d race cash."%game.race.earnings(),22,ICE,FONT)
	label(Vector2(676,254),"CONTROLS",35,GOLD)
	control_list()
	if from_grid:
		label(Vector2(223,774),key("back")+"   /   Back",25,GOLD,FONT)
	else:
		label(Vector2(223,774),key("accept")+"   /   Choose        "+key("pause")+"   /   Resume",25,GOLD,FONT)

func pause_options(values: Array):
	for i in values.size():
		var y := 255+i*65
		var selected: bool = i==game.menu
		if selected: slab(204,y-43,410,60,GOLD)
		label(Vector2(231,y),values[i],29,INK if selected else Color.WHITE,FONT)

func control_list():
	var pad: bool = game.controls.pad
	var labels := ["D-pad / Stick" if pad else "A / D",key("gas"),key("brake"),key("rocket"),key("mine"),key("boost"),key("shield"),key("pause")]
	if pad:
		for i in 3: labels[i+1] += " / "+key(["gas","brake","rocket"][i],true)
	var help := ["Steer","Accelerate","Brake","Fire primary","Drop mine","Nitro","Shield  /  1 second","Pause"]
	for i in labels.size():
		label(Vector2(679,309+i*41),labels[i],23,PALE,FONT)
		label(Vector2(864,309+i*41),help[i],23,Color.WHITE,FONT)
	label(Vector2(678,656),"Turn with gas + brake to drift.",22,ICE,FONT)
	label(Vector2(678,686),"Release brake on cyan for boost",22,ICE,FONT)
	label(Vector2(678,716),"or hold to gold for a longer burst.",22,GOLD,FONT)

func wallet():
	slab(851,43,386,76,INK,21)
	label(Vector2(889,90),"BALANCE",23,PALE,FONT)
	label(Vector2(1198,94),"$%d"%game.shop.cash,38,ICE,HEAD,1)

func results(r: Race,p: Dictionary):
	dim()
	if r.series!=League.TOUR:
		event_result(r)
		return
	var place := r.rank_of(p)
	slab(56,142,1168,645,Color("0c0f23fa"),46)
	if game.new_world:
		var theme := r.road.theme
		var banner: String = "TOUR CHAMPION" if r.road.world==4 else theme.name.to_upper()+" CLEARED"
		slab(95,80,1088,114,Color("181e35"),34)
		slab(95,80,667,114,GOLD,34)
		label(Vector2(151,162),banner,64,INK)
		label(Vector2(949,140),theme.boss.to_upper()+" DEFEATED",32,Color(theme.color),HEAD,.5)
		for i in Tour.WORLDS.size():
			var color := Color(Tour.WORLDS[i].color) if game.tour.cleared(i) else Color("343858")
			slab(803+i*59,158,58,11,color,5)
	else:
		slab(95,80,507,114,GOLD,34)
		label(Vector2(151,162),"VICTORY" if place==1 else Race.PLACES[place-1]+" PLACE",70,INK)
	draw_texture_rect(PORTRAITS[r.driver.id],Rect2(136,242,105,105),false)
	label(Vector2(269,284),r.driver.name,44,Race.PALETTE[r.driver.paint])
	label(Vector2(270,329),r.vehicle.name,34)
	label(Vector2(135,420),Tour.NAMES[r.road.id].to_upper(),31,GOLD)
	for i in 2:
		label(Vector2(135,487+73*i),["RACE TIME","BEST TIME"][i],25,PALE,FONT)
		label(Vector2(544,489+73*i),timecode(p.finish if i==0 else game.best),36,Color.WHITE,HEAD,1)
	if game.record: label(Vector2(135,622),"NEW PERSONAL BEST",26,ICE)
	var tour: Tour = game.tour
	var planet := r.road.world
	var status := "+%d PTS    /    %d OF %d PTS"%[game.points_gained,tour.points(planet),Tour.target(planet)]
	if r.road.boss:
		if game.new_world:
			status = "ALL 5 PLANETS CLEARED" if planet==4 else Tour.WORLDS[planet+1].name.to_upper()+" UNLOCKED"
		elif tour.cleared(planet): status = r.road.theme.name.to_upper()+" CLEARED"
		else: status = "WIN TO BEAT "+r.road.theme.boss.to_upper()
	elif tour.unlocked(planet*5+4): status = "+%d PTS    /    BOSS OPEN"%game.points_gained
	label(Vector2(135,682),status,28,GOLD)
	draw_line(Vector2(637,207),Vector2(594,704),Color("3a405f"),2)
	label(Vector2(690,245),"RACE PAYOUT",45,GOLD)
	var rows := ["FINISH  /  "+Race.PLACES[place-1],"HITS  ×  %d"%r.strikes,
		"WRECKS  ×  %d"%r.wrecks,"LAPS LED  ×  %d"%r.leads]
	if r.road.boss and place==1:
		rows[0] = "1ST  /  BOSS +$%d"%Race.BOSS_BONUS
	if not r.classic_bounties and r.strikes>Race.FULL_HITS:
		rows[1] = "HITS  %d×$%d + %d×$%d"%[Race.FULL_HITS,Race.HIT_BONUS,r.strikes-Race.FULL_HITS,Race.EXTRA_HIT]
	if not r.classic_bounties and r.wrecks>Race.FULL_WRECKS:
		rows[2] = "WRECKS  %d×$%d + %d×$%d"%[Race.FULL_WRECKS,Race.WRECK_BONUS,r.wrecks-Race.FULL_WRECKS,Race.EXTRA_WRECK]
	var amounts := [r.finish_prize(),r.hit_prize(),r.wreck_prize(),r.leads*Race.LEAD_BONUS]
	for i in 4:
		label(Vector2(690,315+i*61),rows[i],21 if rows[i].length()>16 else 25,PALE,FONT)
		label(Vector2(1115,315+i*61),"$%d"%amounts[i],32,Color.WHITE,HEAD,1)
	slab(647,535,499,82,ICE,21)
	label(Vector2(689,588),"EARNED",28,INK)
	label(Vector2(1109,592),"+$%d"%r.earnings(),44,INK,HEAD,1)
	label(Vector2(689,680),"BALANCE",25,PALE,FONT)
	label(Vector2(1110,682),"$%d"%game.shop.cash,34,ICE,HEAD,1)
	if game.new_car>=0 and not game.shop.owns(Vehicles.ALL[game.new_car].id):
		var unlocked: Dictionary = Vehicles.ALL[game.new_car]
		slab(180,850,920,62,INK)
		label(Vector2(640,891),"%s FOR SALE   /   $%d    •    %s GARAGE"%[unlocked.name,unlocked.price,r.road.theme.name.to_upper()],27,Color(r.road.theme.color),HEAD,.5)
	if r.road.boss:
		slab(236,10,808,56)
		var comment: String = r.driver.name+"   /   "+Signature.ANSWERS[r.driver.paint] if place==1 else r.name_of(1)+"   /   "+Signature.QUOTES[planet]
		label(Vector2(640,48),comment,23,Color(r.road.theme.color),FONT,.5)
	result_nav("PLANET TOUR")

func result_nav(next: String):
	slab(80,744,410,91,GOLD,26)
	badge(152,789,"rocket",Color.WHITE)
	label(Vector2(216,803),"UPGRADE SHOP",31,INK)
	slab(494,744,405,91,INK,26)
	badge(566,789,"accept")
	label(Vector2(636,803),next,28)
	slab(902,744,303,91,INK,26)
	label(Vector2(1050,782),key("boost")+"   RETRY",25,ICE,FONT,.5)
	label(Vector2(1050,816),key("help")+"   GRID",22,PALE,FONT,.5)

func part_value(part: Dictionary, stats: Dictionary) -> String:
	var value = stats[part.stat]
	match part.stat:
		"speed": return "%d km/h"%value
		"accel": return "%d m/s²"%value
		"armor": return "1 hit" if value==1 else "%d hits"%value
		"nitro": return "%.2f s"%value
		_: return "%d DMG"%value

func upgrade_shop():
	var shop: Shop = game.shop
	var driver: Dictionary = Drivers.ALL[game.cursor]
	var car: Dictionary = Vehicles.ALL[game.car_cursor]
	var accent: Color = Race.PALETTE[driver.paint]
	var build := shop.fitted(car.id)
	var part: Dictionary = Shop.PARTS[game.part_index]
	var price := shop.cost(car.id,part)
	var preview: bool = game.preview_part and price>0
	var current := Vehicles.combined(driver,car,build)
	var after := Vehicles.combined(driver,car,shop.preview(car.id,part))
	draw_rect(Rect2(-size,3*size),Color("080a1ce9"))
	label(Vector2(57,103),"UPGRADE",68)
	label(Vector2(396,103),"SHOP",68,GOLD)
	for j in 3: slab(600+22*j,54,31,49,GOLD,15)
	wallet()

	# Shared front three-quarter view with the garage, enlarged to see the hardware.
	draw_rect(Rect2(55,156,568,652),Color("171e36"))
	draw_rect(Rect2(55,156,568,437),Color("1d2540").lerp(accent,.06))
	for j in 3: slab(365+32*j,156,191,409,Color(accent,.12),169)
	draw_rect(Rect2(55,156,568,5),accent)
	draw_texture_rect(PORTRAITS[driver.id],Rect2(80,182,66,66),false)
	label(Vector2(162,204),driver.name,23,accent)
	label(Vector2(161,245),car.name,40)
	slab(411,185,189,42,ICE if preview else GOLD,12)
	label(Vector2(505,215),"PREVIEW" if preview else "INSTALLED",23,INK,HEAD,.5)
	draw_set_transform((size-Vector2(1280,960))*.5+Vector2(339,485),0,Vector2(1,.37))
	draw_circle(Vector2.DOWN*18,254,Color("090b1e"),true,-1,true)
	draw_circle(Vector2.ZERO,254,accent,true,-1,true)
	draw_circle(Vector2.ZERO,250,Color("1b213b"),true,-1,true)
	draw_circle(Vector2.ZERO,225,Color("101327"),true,-1,true)
	draw_set_transform((size-Vector2(1280,960))*.5)
	var src := Rect2(Vehicles.slot(game.car_cursor)*Garage.CELL.x,0,Garage.CELL.x,Garage.CELL.y)
	draw_texture_rect_region(game.garage.get_texture(),Rect2(73,226,532,371),src)
	label(Vector2(87,646),"PRIMARY DAMAGE" if part.id=="rockets" and car.has("weapon") else part.label,27,PALE,FONT)
	if price==0: current = Vehicles.combined(driver,car)
	label(Vector2(587,646),"CURRENT / NEXT" if price else "STOCK / FITTED",20,PALE,FONT,1)
	label(Vector2(87,704),part_value(part,current),37)
	label(Vector2(324,704),">>",39,GOLD,HEAD,.5)
	label(Vector2(586,704),part_value(part,after),40,ICE,HEAD,1)
	var note: String = game.shop_notice
	if note.is_empty():
		if price==0: note = "BOTH STAGES FITTED"
		elif shop.cash<price: note = "NEED $%d MORE"%(price-shop.cash)
		else: note = "AFTER PURCHASE    $%d"%(shop.cash-price)
	var perk: String = {"rockets":"Stage 2 cuts reload time by 24%", "armor":"Less speed lost to weapon hits", "tires":"Faster acceleration during boosts"}.get(part.id,"")
	if perk: label(Vector2(87,786),perk,23,PALE,FONT)
	label(Vector2(87,748 if perk else 774),note,25,ICE if note.begins_with("FITTED") else GOLD,FONT)

	label(Vector2(673,196),"PARTS",37)
	label(Vector2(1211,194),"%d / 10 FITTED"%shop.count(car.id),23,PALE,FONT,1)
	for i in Shop.PARTS.size():
		var item: Dictionary = Shop.PARTS[i]
		var level: int = build.get(item.id,0)
		var cost := shop.cost(car.id,item)
		var selected: bool = game.part_index==i
		var ink := INK if selected else Color.WHITE
		var y := 222+i*120
		slab(656,y,574,104,GOLD if selected else Color("1b213b"),24)
		part_icon(Vector2(725,y+52),i,INK if selected else PALE)
		label(Vector2(779,y+49),"FIREPOWER" if item.id=="rockets" and car.has("weapon") else item.name,30,ink)
		for step in 2:
			slab(779+step*74,y+65,74,13,ink if step<level else Color("00000047") if selected else Color("3c4668"),5)
		label(Vector2(1174,y+64),"$%d"%cost if cost else "MAX",31,ink if selected or cost else ICE,HEAD,1)
	slab(46,854,1185,68,Color("090b1bec"))
	label(Vector2(77,898),"D-pad / Stick" if game.controls.pad else "W / S",24,PALE,FONT)
	label(Vector2(260,899),"PART",26)
	badge(397,888,"back",PALE)
	label(Vector2(434,899),"BACK",25)
	if price:
		badge(577,888,"mine",PALE)
		label(Vector2(612,899),"VIEW FITTED" if preview else "PREVIEW",24)
	var can_buy := price>0 and shop.cash>=price
	slab(838,846,400,82,GOLD if can_buy else Color("343957"),24)
	if can_buy:
		badge(920,887,"accept",Color.WHITE)
		label(Vector2(988,900),"BUY  $%d"%price,33,INK)
	else:
		label(Vector2(1034,898),"MAX LEVEL" if price==0 else "INSUFFICIENT CASH",27,PALE,HEAD,.5)

func part_icon(at: Vector2, index: int, ink: Color):
	match index:
		0:
			for i in 3:
				draw_line(at+Vector2(-23,16-i*12),at+Vector2(12+i*5,16-i*12),ink,6)
			draw_line(at+Vector2(-6,-8),at+Vector2(7,-22),ink,6)
			draw_line(at+Vector2(9,-8),at+Vector2(22,-22),ink,6)
		1:
			for r in [8,20]: draw_arc(at,r,0,TAU,28,ink,5,true)
			for i in 6:
				var v := Vector2.UP.rotated(i*TAU/6)
				draw_line(at+v*9,at+v*20,ink,4)
		2:
			draw_colored_polygon(PackedVector2Array([at+Vector2(-19,-15),at+Vector2(0,-23),at+Vector2(19,-15),
				at+Vector2(16,7),at+Vector2(0,23),at+Vector2(-16,7)]),ink)
		3:
			draw_colored_polygon(PackedVector2Array([at+Vector2(22,-22),at+Vector2(16,-3),at+Vector2(-6,18),
				at+Vector2(-22,3),at+Vector2(2,-17)]),ink)
			draw_line(at+Vector2(-13,12),at+Vector2(-22,21),ink,6)
		4:
			draw_colored_polygon(PackedVector2Array([at+Vector2(4,-23),at+Vector2(20,-23),at+Vector2(3,-4),
				at+Vector2(17,-4),at+Vector2(-15,24),at+Vector2(-4,3),at+Vector2(-18,3)]),ink)

func weather(r: Race):
	# Sparse particles at the edges leave the racing line and warnings clear.
	var t := r.elapsed
	var colors := [Color("ffbd6477"),Color("edffffca"),Color("e3fe66c0"),Color("ff822dc8"),Color("fc9cff90")]
	for i in 63:
		var v := 1.0+float(i%5)*.16
		var p := Vector2(fposmod(i*431.0+t*67*v,1750)-235,fposmod(i*277+t*135*v,960))
		if r.road.world==0: p.x = fposmod(i*339.0+t*459*v,1750)-235
		if r.road.world>=2: p.y = 960-p.y
		if p.x>320 and p.x<960 and p.y>210 and p.y<765: continue
		if r.road.world==0 or r.road.world==4:
			draw_line(p,p+Vector2(33,-4 if r.road.world==0 else -21),colors[r.road.world],2,true)
		else: draw_circle(p,2.2*v,colors[r.road.world],true,-1,true)

func planet_tour():
	var tour: Tour = game.tour
	var id: int = game.route
	var world := Tour.planet(id)
	var theme: Dictionary = Tour.WORLDS[world]
	var accent := Color(theme.color)
	var open := tour.unlocked(id)
	draw_rect(Rect2(-size,3*size),Color("080b20"))
	for i in stars.size(): draw_circle(stars[i],1.64 if i%9==0 else .89,Color("c1d9ff85"))
	label(Vector2(58,91),"PLANET",65)
	label(Vector2(334,91),"TOUR",65,GOLD)
	for i in 3: slab(536+20*i,44,28,47,GOLD,13)
	slab(628,39,244,63,GOLD)
	badge(687,70,"mine",Color.WHITE)
	label(Vector2(726,82),"EVENTS",28,INK)
	var crowns := 0
	for i in Tour.WORLDS.size():
		if tour.cleared(i): crowns += 1
	slab(895,39,337,63,Color("1a203d"))
	label(Vector2(1064,81),"%d / 5  BOSSES BEATEN"%crowns,25,ICE,HEAD,.5)
	for i in Tour.WORLDS.size():
		var x := 58+i*237
		var active := world==i
		var unlocked := tour.unlocked(i*Tour.SIZE)
		var tint := Color(Tour.WORLDS[i].color)
		var frame := Rect2(x,135,216,232)
		draw_rect(frame.grow(5 if active else 2),Color.WHITE if active else Color("333b59"))
		draw_rect(frame,Color("10172d").lerp(tint,.16 if active else .027))
		draw_rect(Rect2(x,302,216,65),tint if active else Color("181c36"))
		label(Vector2(x+108,332),Tour.WORLDS[i].name.to_upper(),29,INK if active else Color.WHITE,HEAD,.5)
		var status := "CLEARED" if tour.cleared(i) else ("OPEN" if unlocked else "LOCKED")
		label(Vector2(x+108,356),status,18,INK if active else (tint if unlocked else PALE),FONT,.5)
		if active: slab(x+71,372,75,8,tint,4)
	if route_id!=id:
		var road := Road.new(id)
		route_id = id
		route_length = roundi(road.length)
		route_line = chart(road,Vector2(1060,510),Vector2(245,139),true)
	var total := tour.points(world)
	var required := Tour.target(world)
	draw_rect(Rect2(53,405,596,393),Color("121932"))
	label(Vector2(79,452),"QUALIFIERS",31)
	var tally := "%d PTS    /    %d NEEDED"%[total,required] if total<required else "%d PTS    /    GOAL MET"%total
	label(Vector2(618,452),tally,26,accent,HEAD,1)
	for i in Tour.SIZE:
		var track := world*Tour.SIZE+i
		var selected := track==id
		var available := tour.unlocked(track)
		var y := 511+i*64
		var color := INK if selected else (Color.WHITE if available else Color("919abc"))
		if selected: slab(66,y-37,563,54,accent,13)
		label(Vector2(91,y),"0%d"%(i+1),24,INK if selected else accent)
		label(Vector2(150,y),Tour.NAMES[track].to_upper(),25,color)
		var score := tour.scores[track]
		var state := "%d PTS"%score if score else ("RACE" if available else "LOCKED")
		if i==4: state = "WON" if tour.cleared(world) else ("BOSS" if available else "BOSS LOCK")
		label(Vector2(602,y),state,21,color,FONT,1)
	draw_rect(Rect2(668,405,560,393),Color("121932"))
	label(Vector2(693,452),theme.name.to_upper(),33,accent)
	label(Vector2(694,485),theme.biome,24,PALE,FONT)
	label(Vector2(694,534),"%d m   /   3 LAPS"%route_length,24)
	label(Vector2(694,570),"BEST   "+(timecode(tour.times[id]) if tour.times[id]>0 else "--"),22,PALE,FONT)
	draw_polyline(route_line,Color("070a17"),14,true)
	draw_polyline(route_line,accent,6,true)
	draw_circle(route_line[0],8,Color.WHITE,true,-1,true)
	draw_line(Vector2(694,603),Vector2(1203,603),Color("363e61"),2)
	var rows := ["AVOID","LAP 2","BOSS"]
	var details := [theme.hazard+"  /  "+theme.effect,theme.event+"  /  "+theme.rule,theme.boss+"  /  "+theme.perk]
	for i in 3:
		var y := 651+i*57
		label(Vector2(694,y),rows[i],22,accent)
		label(Vector2(784,y),details[i],22,Color.WHITE,FONT)
	var hint := "Best finish counts     /     1st  10 pts     2nd  8     3rd  6     4th  4     5th  3     6th  2"
	if not tour.unlocked(world*Tour.SIZE):
		hint = "Win the boss race on "+Tour.WORLDS[world-1].name+" to travel here."
	elif Tour.boss(id):
		if tour.cleared(world): hint = theme.boss+" defeated. Replay this race to improve your time."
		elif open: hint = "Finish first to beat "+theme.boss+" and clear "+theme.name+"."
		else: hint = "Finish all four qualifiers and earn %d points to face %s."%[required,theme.boss]
	elif not open: hint = "Finish "+Tour.NAMES[id-1]+" to open this race."
	elif not tour.unlocked(world*5+4) and tour.scores[world*5+3]>0:
		hint = "Improve your best results by %d points to face %s."%[required-total,theme.boss]
	label(Vector2(640,840),hint,25,Color.WHITE if open else GOLD,FONT,.5)
	slab(46,865,1185,66,Color("181f39"))
	var pad: bool = game.controls.pad
	if open and not game.pairing.is_empty():
		label(Vector2(82,888),"PLANET",21)
		label(Vector2(82,919),"Left / Right" if pad else "A / D",22,PALE,FONT)
		label(Vector2(259,888),"COURSE",21)
		label(Vector2(259,919),"Up / Down" if pad else "W / S",22,PALE,FONT)
		badge(461,898,"back",PALE)
		label(Vector2(505,908),"BACK",24)
		race_entry(League.TOUR,898)
		return
	label(Vector2(83,908),"Left / Right" if pad else "A / D",22,PALE,FONT)
	label(Vector2(228,909),"PLANET",24)
	label(Vector2(378,908),"Up / Down" if pad else "W / S",22,PALE,FONT)
	label(Vector2(511,909),"RACE",24)
	badge(688,898,"back",PALE)
	label(Vector2(727,908),"BACK",24)
	slab(870,858,364,79,GOLD if open else Color("39415d"),21)
	if open:
		badge(949,897,"accept",Color.WHITE)
		label(Vector2(1020,909),"DRIVER",32,INK)
	else: label(Vector2(1050,910),"LOCKED",32,PALE,HEAD,.5)

func race_entry(index: int,y: int):
	badge(650,y,"rocket")
	label(Vector2(704,y+10),"DRIVER & CAR",23)
	slab(889,y-40,345,80,GOLD,21)
	badge(955,y,"accept",Color.WHITE)
	label(Vector2(1106,y-2),"START RACE",28,INK,HEAD,.5)
	label(Vector2(1106,y+25),game.pairing.driver.name+" / "+game.entry_car(index).name,20,INK,FONT,.5)

func course_name(r: Race) -> String:
	if r.series in [League.SECRET,League.DERBY]: return League.NAMES[r.series].to_upper()
	return "%02d   %s"%[r.road.id+1,Tour.NAMES[r.road.id].to_upper()]

func spotlight(r: Race):
	var i := r.road.world
	var ink: Color = Signature.HUES[i]
	# A different pit crew emblem for each rival.
	slab(265,665,750,143,INK,28)
	slab(283,671,153,131,ink,24)
	var at := Vector2(361,735)
	for side in [-1,1]:
		for k in 3:
			var tip := Vector2([50,28,53,41,51][i]*side,[-51,-59,-10,-43,-26][i]+k*9)
			draw_line(at+Vector2(side*15,k*7),at+tip,INK,8,true)
	draw_circle(at,39,INK,true,-1,true)
	draw_arc(at,32,PI,TAU,16,Color("646981"),6,true)
	for k in i+1:
		var x := (k-i*.5)*8
		draw_line(at+Vector2(x,16),at+Vector2(x,32),ink,3)
	for side in [-1,1]:
		draw_line(at+Vector2(4*side,2),at+Vector2(29*side,-6),Color.WHITE,9,true)
	label(Vector2(452,719),r.name_of(1)+"   /   "+Race.ATTACKS[i],31,ink)
	label(Vector2(452,755),Signature.QUOTES[i],24,Color.WHITE,FONT)
	label(Vector2(452,786),"Change lanes or shield when the target flashes.",20,PALE,FONT)

func events():
	var league: League = game.league
	var index: int = game.event_index
	var track := league.course(index,game.route)
	var lock := league.lock_message(index,game.tour)
	if not game.tour.unlocked(track) and not lock: lock="Choose an open course on the tour"
	var tint := Color(Tour.WORLDS[Tour.planet(track)].color)
	draw_rect(Rect2(-size,3*size),Color("090d22"))
	for star in stars: draw_circle(star,1,Color("a7bcff88"))
	label(Vector2(65,109),"EVENTS",75,GOLD)
	label(Vector2(1209,100),"%d    /    MEDALS"%league.medals.size(),36,ICE,HEAD,1)
	for n in League.NAMES.size():
		var y:=187+n*62
		var on:=n==index
		var locked:=not league.lock_message(n,game.tour).is_empty()
		slab(54,y-37,480,53,GOLD if on else Color("161d39"))
		label(Vector2(86,y),"%02d"%(n+1),23,INK if on else PALE)
		label(Vector2(149,y),League.NAMES[n].to_upper(),28,INK if on else (Color("8795b6") if locked else Color.WHITE))
		if locked: label(Vector2(506,y-2),"LOCK",17,INK if on else PALE,FONT,1)
		elif league.medals.has(league.key(n,league.course(n,game.route))):
			draw_circle(Vector2(478,y-10),10,INK if on else GOLD)
	draw_rect(Rect2(560,150,657,673),Color("101730"))
	draw_rect(Rect2(560,150,657,9),tint)
	label(Vector2(600,234),League.NAMES[index].to_upper(),47,tint)
	label(Vector2(601,285),League.RULES[index],25,Color.WHITE,FONT)
	var variant := Race.variant_for(index)
	var map_id := 100+track+variant*100
	if route_id!=map_id:
		var road := Road.new(track,variant)
		route_id = map_id
		route_line = chart(road,Vector2(886,471),Vector2(450,240),true)
	draw_polyline(route_line,Color("04071a"),25,true)
	draw_polyline(route_line,tint,9,true)
	draw_circle(route_line[0],13,Color.WHITE,true,-1,true)
	var title: String = League.NAMES[index] if index in [League.DERBY,League.SECRET] else Tour.NAMES[track]
	label(Vector2(886,654),title.to_upper()+("   /   REVERSE" if variant==1 else ""),33,Color.WHITE,HEAD,.5)
	var reward := "First medal here pays an extra $350"
	match index:
		League.TOUR: reward="Earn points and open the next planet"
		League.TIME:
			var best: float = league.records.get(league.key(index,track),0)
			if best: reward="Ghost    /    "+timecode(best)
		League.PLUS: reward="%d / 25    •    $3,500 finale"%league.plus
		League.CUP: reward="%d / 5    •    $5,000 finale    •    "%league.cup+(league.cup_car.to_upper() if league.cup_locked() else "YOUR PICK")
		League.VERSUS: reward="Player 2    /    Beat "+timecode(league.duel_time) if league.duel_time else "Player 1 sets the time and car for both"
		_:
			if league.medals.has(league.key(index,track)): reward="Medal won on this course"
	label(Vector2(886,734),lock if lock else reward,25,GOLD if lock else ICE,FONT,.5)
	label(Vector2(886,785),"Back to Planet Tour to change course" if index not in [League.PLUS,League.SECRET,League.CUP] else "Special circuit",21,PALE,FONT,.5)
	label(Vector2(74,902),key("back")+"   /   PLANET TOUR",26,PALE,FONT)
	if not lock and not game.pairing.is_empty() and not (index==League.VERSUS and league.duel_time>0):
		race_entry(index,887)
		return
	slab(810,849,410,77,GOLD if not lock else Color("303857"))
	if not lock: badge(885,887,"accept",Color.WHITE)
	label(Vector2(1030,900),"LOCKED" if lock else "ENTER",34,PALE if lock else INK,HEAD,.5)

func event_result(r: Race):
	var won := r.victory()
	var ink := GOLD if won else ICE
	var versus := r.series==League.VERSUS
	var league: League = game.league
	var title := "EVENT WON" if won else "TRY AGAIN"
	var time: float = r.cars[0].finish
	if r.series==League.TIME: title = "BEST TIME" if won else "GHOST WINS"
	if versus:
		title = "PASS THE PAD" if not r.target_time else ("PLAYER 2 WINS" if won else ("DEAD HEAT" if is_equal_approx(r.target_time,time) else "PLAYER 1 WINS"))
	elif r.series==League.CUP and league.cup==5: title="CUP CHAMPION"
	elif r.series==League.PLUS and league.plus==25: title="TOUR + CLEAR"
	slab(55,140,1170,646,Color("0c0f23fa"),47)
	slab(100,87,690,115,ink,31)
	label(Vector2(156,169),title,65,INK)
	label(Vector2(1100,283),League.NAMES[r.series].to_upper(),42,ink,HEAD,1)
	draw_texture_rect(PORTRAITS[r.driver.id],Rect2(159,242,191,191),false)
	label(Vector2(163,491),r.driver.name,39,Race.PALETTE[r.driver.paint])
	label(Vector2(163,542),r.vehicle.name,35)
	label(Vector2(163,600),course_name(r),26,PALE)
	label(Vector2(163,665),timecode(time),42,ICE)
	var names := ["FINISH","HITS & WRECKS","EVENT BONUS","EARNED","BALANCE"]
	var amounts := [Race.PLACES[r.rank_of(r.cars[0])-1] if not r.failed else "OUT","%d  /  %d"%[r.strikes,r.wrecks],"+$%d"%game.event_bonus,"+$%d"%(r.earnings()+game.event_bonus),"$%d"%game.shop.cash]
	if r.series==League.TIME:
		names[0]="PREVIOUS BEST"
		amounts[0]=timecode(r.target_time) if r.target_time else "--"
		names[1]="GHOST"
		amounts[1]="SAVED" if won else "UNCHANGED"
	if r.series==League.DERBY:
		names[0]="WRECKS"
		amounts[0]="%d / 5"%r.wrecks
	if versus:
		names=["PLAYER 1","PLAYER 2"]
		amounts=[timecode(r.target_time if r.target_time else time),timecode(time) if r.target_time else "UP NEXT"]
	for i in names.size():
		var y:=365+i*72
		label(Vector2(565,y),names[i],26,PALE,FONT)
		label(Vector2(1101,y),amounts[i],32,ICE if i==3 else Color.WHITE,HEAD,1)
	if versus and league.duel_time:
		label(Vector2(854,623),"Same car, same track. Beat the ghost.",26,ICE,FONT,.5)
		slab(346,735,589,95,GOLD)
		badge(440,782,"accept",Color.WHITE)
		label(Vector2(516,797),"START PLAYER 2",35,INK)
	else:
		result_nav("EVENTS")
