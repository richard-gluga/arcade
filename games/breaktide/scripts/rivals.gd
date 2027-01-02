extends RefCounted
## Personal rival, walk-on line, confrontation, championship ending.
const R = preload("roster.gd")
const STORY = [
	[R.RILL,"Keep your chin up.","Put my fire out, Rill. I dare you.","Flint melts the crown to cast a bell for the dockside gym."],
	[R.FLINT,"Watch the water.","The tide took your ring once, Flint.","Rill sails home with enough gold to rebuild the flood gates."],
	[R.TAIGA,"Give me both hands.","Last time you broke three ribs. My turn.","Rook opens a wrestling school. Taiga signs up first."],
	[R.SUMI,"Count the shadows.","Can your brush catch a shadow?","Nyx slips into the royal vault and burns every warrant."],
	[R.PEONY,"Try to keep up.","I learned a new step, Peony.","Kite dances on the palace roof until the first ferry sails."],
	[R.FLINT,"I can hear your heart.","One spark can keep me alive, boxer.","Vex trades immortality for a first glimpse of sunrise."],
	[R.BRASS,"Clear the runway.","No more chains on my ship, Brass.","Mako takes back the airship and flies the crew out of exile."],
	[R.MAKO,"All hands on deck.","You still owe me a ship, pilot.","Brass drops anchor for good and turns the fleet into ferries."],
	[R.KITE,"Mind the petals.","One last dance before the crown, Kite.","Peony plants the last palace garden on the public quay."],
	[R.ROOK,"Blink and miss it.","Think those hands can catch lightning?","Volt lights the district for the first time in ten years."],
	[R.NYX,"Show me your true face.","There is nowhere left to hide, Nyx.","Sumi paints a new flag. Every island gets a star."],
	[R.ROOK,"I hunt alone.","Still wearing that belt, old friend?","Taiga carries the trophy to the summit and leaves it in the snow."],
	[R.BRASS,"Kneel before the tide.","The admiral returns without his fleet.","Regent faces the empty throne and finally throws away the key."],
	[R.KITE,"The sky is open.","You took my wings. I grew another pair.","Zeph leads a migration through the newly opened sky lanes."],
	[R.RILL,"Catch this wave.","The reef needs that water more than you.","Coral breaks the royal dam and the reef blooms by morning."],
	[R.ROOK,"Move me.","We settle the quarry debt here.","Crag shuts the quarry. The mountain falls silent at last."],
	[R.PEONY,"The moon is watching.","The eclipse ends with us, sister.","Luma hangs the crown in the observatory as a second moon."],
	[R.TAIGA,"Tread softly.","Your trail ends at my roots, hunter.","Briar lets the forest reclaim the old hunting grounds."],
	[R.VOLT,"Seen this before?","Try that trick again. I recorded it.","Hex erases the tournament ledger. Every debt reads zero."]]

static func celebrate(p,f):
	# Hand targets, hip offset and lean, then a staggered flourish.
	var v = [
		[-46,-441,84,-229,0,-0.12],[174,-186,-45,-348,32,0.41],
		[-142,-371,143,-371,-15,-0.16],[55,-218,-32,-227,14,0.24],
		[-133,-277,165,-358,-6,0.04],[94,-344,-139,-173,29,0.37],
		[39,-320,174,-237,7,0.18],[-111,-422,136,-207,2,-0.25],
		[-77,-263,95,-447,-11,-0.12],[-149,-178,157,-328,23,0.39],
		[33,-270,60,-279,19,0.34],[-75,-141,171,-183,68,0.54],
		[-166,-245,162,-246,-12,-0.20],[124,-432,-125,-221,-9,0.13],
		[-40,-386,164,-256,8,0.24],[-106,-132,108,-135,41,0.10],
		[-36,-442,64,-437,-6,-0.10],[71,-147,167,-86,69,0.72],
		[-58,-325,174,-323,4,-0.14]][f.id]
	var beat = sin(PI*clampf(f.age/30.0,0,1))
	p.hip.y += v[4]+16*beat
	p.lean = v[5]+0.14*beat
	p.near_hand = Vector2(v[0],v[1]+p.wave*9+32*beat)
	p.far_hand = Vector2(v[2],v[3]-21*beat)
	p.twist += 0.48*beat
	p.head_tilt -= 0.26*beat
	if f.id in [R.KITE,R.ZEPH,R.PEONY]: p.front = Vector2(77,-138-33*beat)

static func salute(p,f):
	var t = f.salute
	match f.id:
		R.FLINT,R.CORAL,R.VOLT:
			var cross = f.id==R.CORAL
			p.near_hand = p.near_hand.lerp(Vector2(62,-300 if cross else -322),t)
			p.far_hand = p.far_hand.lerp(Vector2(78,-294 if cross else -329),t)
			p.shoulder_roll += (27 if f.id==R.VOLT else -13)*t
			p.hip.y += 22*t
		R.ROOK,R.BRASS,R.CRAG,R.TAIGA:
			p.near_hand = p.near_hand.lerp(Vector2(-154,-246 if f.id==R.ROOK else -148),t)
			p.far_hand = p.far_hand.lerp(Vector2(149,-179 if f.id==R.TAIGA else -291),t)
			p.lean += (0.42 if f.id==R.TAIGA else -0.35)*t
			p.hip.y += (43 if f.id==R.CRAG else 16)*t
		R.MAKO,R.KITE,R.ZEPH:
			p.front = p.front.lerp(Vector2(78,-141),t)
			p.boot_angle -= 0.46*t
			p.near_hand = p.near_hand.lerp(Vector2(-145,-240),t)
			p.far_hand = p.far_hand.lerp(Vector2(161,-320 if f.id==R.MAKO else -219),t)
			p.lean -= 0.27*t
		R.NYX,R.VEX,R.HEX,R.RILL:
			p.hip += Vector2(-34,62)*t
			p.lean += 0.42*t
			p.twist -= 0.57*t
			p.near_hand = p.near_hand.lerp(Vector2(-21,-107),t)
			p.far_hand = p.far_hand.lerp(Vector2(197,-119 if f.id==R.RILL else -242),t)
		_:
			p.far_hand = p.far_hand.lerp(Vector2(155,-233),t)
			p.near_hand = p.near_hand.lerp(Vector2(77,-286),t)
			p.head_tilt += (0.35 if f.id!=R.REGENT else -0.24)*t
			p.lean += (0.29 if f.id!=R.REGENT else -0.13)*t
