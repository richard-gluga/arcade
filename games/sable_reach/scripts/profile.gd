extends RefCounted

const Flight = preload("res://scripts/flight.gd")
const PATH = "user://sable.json"
const LEGACY_FLIGHT = ["pos","vel","basis","steering","bank","time","energy","boost","winded","shield","hull",
	"invulnerable","flash","hit","gun_delay","heat","overheated","missiles","missile_delay","lock","waypoint","enemies",
	"shots","target","sensitivity","invert","seams","auto","docked","receipt"]
const LEGACY_PILOT = ["credits","cargo","kills","owned","weapon","ship","charted","stripped"]
const FLIGHT = LEGACY_FLIGHT + ["cockpit","recover","safe_time","raids","lantern","integrity","escort_clock",
	"saved_at","gate","scan","clamps","work","trace","cruise","spool","chatter","transmission","radio","air_time",
	"message","remaining","incoming","manual_target"]
const PILOT = LEGACY_PILOT + ["fitted","rep","crystals","freight","origin","port","recorder","archive",
	"convoy","deliveries","losses","evac"]
const RIG = ["mod","paint","jets","trim"]
const DRIVE = ["cooldown","power","pulse","drift","reversal","snare","impulse","mine_timer","graze_timer"]
var preference := "auto"
var music := true
var best := 0

func save(f: Flight):
	best = maxi(best,f.pilot.credits)
	var progress := {}
	var pilot := {}
	for field in FLIGHT: progress[field] = f.get(field)
	for field in PILOT: pilot[field] = f.pilot.get(field)
	for field in RIG: pilot[field] = f.pilot.get(field)
	var drive := {}
	for field in DRIVE: drive[field] = f.drive.get(field)
	var ops := {"record":f.op.record,"m":f.op.m,"base":f.op.base,"drive":drive}
	var data := {"version":5,"first_flight":f.lesson.phase,"galaxy":JSON.from_native(f.galaxy.d),"ops":JSON.from_native(ops),"records":{"wealth":best},"quality":preference,"music":music,
		"flight":JSON.from_native(progress),"pilot":JSON.from_native(pilot),"channel":f.story.snapshot(f)}
	var file := FileAccess.open(PATH+".tmp",FileAccess.WRITE)
	if file==null: return false
	file.store_string(JSON.stringify(data,"",false,true))
	file.flush()
	var error := file.get_error()
	file.close()
	if error!=OK: return false
	return DirAccess.rename_absolute(PATH+".tmp",PATH)==OK

func migrate(f: Flight,s: Dictionary,p: Dictionary):
	for key in FLIGHT:
		if key not in LEGACY_FLIGHT: s[key] = f.get(key)
	for key in PILOT:
		if key not in LEGACY_PILOT: p[key] = f.pilot.get(key)
	s.enemies.append(f.raider(3))
	s.enemies.append(f.raider(4))
	if s.enemies.all(func(e): return e.hp<=0): s.safe_time = 270.
	for i in s.seams.size():
		if s.seams[i]<=0: s.recover[i] = 135.
	p.rep = p.kills+int(p.charted)*2+int(p.stripped)
	if p.charted: s.scan = 3
	if p.stripped:
		p.recorder = "public"
		s.clamps = 2
	for id in [3,4]:
		if id in p.owned and (p.ship==1 or p.fitted.is_empty()): p.fitted.append(id)
	s.shield = minf(s.shield,[60.,90.][p.ship]+(45. if 3 in p.fitted else 0.))
	s.radio = "VESPER   /   Check utilities before departure."
	s.air_time = 6.

func restore(f: Flight) -> bool:
	if not FileAccess.file_exists(PATH): return false
	var parser := JSON.new()
	if parser.parse(FileAccess.get_file_as_string(PATH))!=OK: return false
	var data = parser.data
	if not data is Dictionary or typeof(data.get("version")) not in [TYPE_FLOAT,TYPE_INT]: return false
	if int(data.version)!=data.version or int(data.version) not in range(1,6): return false
	var s = JSON.to_native(data.get("flight"))
	var p = JSON.to_native(data.get("pilot"))
	if not s is Dictionary or not p is Dictionary: return false
	var old: bool = data.version==1
	for field in (LEGACY_FLIGHT if old else FLIGHT):
		if typeof(s.get(field))!=typeof(f.get(field)): return false
	for field in (LEGACY_PILOT if old else PILOT):
		if typeof(p.get(field))!=typeof(f.pilot.get(field)): return false
	if p.ship not in range([0,2,3,6,6,8][int(data.version)]) or p.weapon not in [0,1,2]: return false
	var count := 3 if old else f.enemies.size()
	if s.enemies.size()!=count or s.seams.size()!=f.SEAMS.size(): return false
	if s.target not in range(-1,count) or s.waypoint not in range(5 if old else f.SITES.size()): return false
	for e in s.enemies:
		if not e is Dictionary or not e.has_all(f.enemies[0].keys()): return false
		for field in f.enemies[0]:
			if typeof(e[field])!=typeof(f.enemies[0][field]): return false
	for shot in s.shots:
		if not shot is Dictionary or not shot.has_all(["p","v","id","life"]): return false
		if shot.id not in range(-1 if old else (-6 if data.version>=3 else -3),count): return false
		if shot.id==-4 and not shot.has_all(["closest","age"]): return false
		if shot.has("pattern") and (shot.id!=-1 or shot.pattern not in range(6)): return false
		if shot.id==-2 and (not shot.has_all(["gun","side","age"]) or shot.gun not in [0,1,2]): return false
	if old: migrate(f,s,p)
	if s.recover.size()!=f.SEAMS.size() or s.gate not in range(4) or s.work not in [-1,2,3,6]: return false
	if s.scan not in range(4) or s.clamps not in range(3) or p.port not in [0,1] or p.origin not in [0,1]: return false
	if p.convoy not in ["waiting","active","lost","saved"]: return false
	if p.evac not in ["waiting","aboard","home"] or (p.evac!="waiting" and not p.archive): return false
	if p.archive!=(s.gate==3) or s.waypoint==7 and not (p.stripped and p.charted): return false
	var world: Dictionary={}
	if data.version>=4:
		var raw=JSON.to_native(data.get("galaxy"))
		if data.version==4:
			if not raw is Dictionary or raw.get("id") not in range(49) or raw.get("origin") not in range(49): return false
			for key in ["visits","flags","best","ports","echoes"]:
				if not raw.get(key) is Array or raw[key].size()!=49: return false
				raw[key].append_array(f.galaxy.d[key].slice(49))
			for key in ["prisms","hunts","mythic","reveal","tech"]:
				raw[key]=f.galaxy.d[key].duplicate() if f.galaxy.d[key] is Array else f.galaxy.d[key]
		if not valid_atlas(raw,f.galaxy,s): return false
		world=raw
	if world.get("id",0)==0:
		if s.work==6 or (s.work==2 and s.scan>=3) or (s.work==3 and s.clamps>=2): return false
	for id in p.fitted:
		if id not in [3,4,6,7,8] or id not in p.owned: return false
	if data.version>=3:
		var ops = JSON.to_native(data.get("ops"))
		if not ops is Dictionary or not ops.has_all(["record","m","base","drive"]): return false
		for field in RIG:
			if typeof(p.get(field))!=typeof(f.pilot.get(field)): return false
		if p.mod not in range(f.op.MODS.size() if data.version>=5 else 6): return false
		if p.mod>=6 and world.tech[p.mod-6]!=f.galaxy.Veil.HUNT_LIMIT: return false
		for field in DRIVE:
			if typeof(ops.drive.get(field))!=typeof(f.drive.get(field)): return false
		var r = ops.record
		if not r is Dictionary or not r.has_all(f.op.record.keys()): return false
		for field in f.op.record:
			var val = r[field]
			var initial = f.op.record[field]
			if typeof(val)!=typeof(initial): return false
			if initial is Array and initial.size() and val.size()!=initial.size(): return false
		if r.pursuer not in range(-1,4) or r.rival not in range(4) or r.offer not in range(-1,6) or r.report.size() not in [0,6]: return false
		if not ops.m is Dictionary or not ops.base is Dictionary: return false
		if not ops.m.is_empty():
			if not ops.m.has_all(["id","phase","order","gate","track","waves","elapsed","clock","left","ace"]): return false
			if ops.m.id not in range(14) or ops.m.ace not in range(-1,4) or ops.m.gate not in range(11): return false
			if not ops.base.has_all(["pos","vel","enemies","target","auto","basis","waypoint"]): return false
			if ops.base.enemies.size()!=5 or ops.base.target not in range(-1,5): return false
			for e in s.enemies:
				if e.hp>0 and not e.has_all(["maximum","role","seeker","tag"]): return false
		if not world.is_empty():
			if not ops.m.is_empty() and world.event.kind!="": return false
			f.galaxy.d=world
			f.galaxy.generate()
			if f.outer(): f.build_field()
		f.op.m = ops.m
		f.op.record = r
		f.op.base = ops.base
		f.op.layout()
		for field in DRIVE: f.drive.set(field,ops.drive[field])
		for field in RIG: f.pilot.set(field,p[field])
	for field in FLIGHT: f.set(field,s[field])
	for field in PILOT: f.pilot.set(field,p[field])
	var phase = data.get("first_flight",0)
	if typeof(phase) in [TYPE_INT,TYPE_FLOAT] and phase>=0 and phase<=f.lesson.REFIT and int(phase)==phase:
		f.lesson.change(int(phase))
		if not f.lesson.valid(f): f.lesson.change(f.lesson.OFF)
	if data.get("quality") in ["auto","full","minimum"]: preference = data.quality
	music = data.get("music",true)==true
	if data.get("records") is Dictionary: best = int(data.records.get("wealth",0))
	f.story.restore(f,data.get("channel"))
	return true

func valid_atlas(value,a,s: Dictionary) -> bool:
	if not value is Dictionary: return false
	for key in a.d:
		if typeof(value.get(key))!=typeof(a.d[key]): return false
		if a.d[key] is Array and value[key].size()!=a.d[key].size(): return false
	var d: Dictionary=value
	if d.id not in range(a.STARS.size()) or d.origin not in range(a.STARS.size()) or d.relic not in range(8): return false
	if d.prisms<0 or d.hunts<0: return false
	for progress in d.tech:
		if typeof(progress)!=TYPE_INT or progress not in range(a.Veil.HUNT_LIMIT+1): return false
	for key in ["echoes","mythic","visits","ports"]:
		for item in d[key]:
			if not item is bool: return false
	if d.reveal and (d.id<49 or not d.echoes[d.id] or d.event.get("kind")!=""): return false
	if d.threat not in range(6) or d.ending not in range(3) or d.notice not in range(-1,6): return false
	for key in a.NONE:
		if typeof(d.event.get(key))!=typeof(a.NONE[key]): return false
	for n in d.research:
		if n not in range(a.MAX_LEVEL+1): return false
	for flag in d.flags:
		if flag not in range(128): return false
	for i in 48:
		var id:=i+49
		if not d.echoes[i+1] and (d.id==id or d.origin==id or d.echoes[id] or d.visits[id]): return false
		if d.mythic[i] and (not d.echoes[id] or (d.flags[id]&64)==0): return false
	for g in 3:
		var c=d.contracts[g]
		if not c is Array or c.size()!=4 or c[0] not in range(1,49) or c[1] not in range(1,8): return false
	if d.id==0: return d.event.kind=="" and d.home.is_empty()
	if not d.home.has_all(["enemies","recover","seams"]): return false
	if d.home.enemies.size()!=5 or d.home.recover.size()!=6 or d.home.seams.size()!=6: return false
	var kind: String=d.event.kind
	if kind not in ["","tow","beam","lock","tune","race","dash","patrol","warden"]: return false
	if kind=="tune" and (d.id<49 or d.echoes[d.id] or d.seeking): return false
	if s.waypoint>=7 or (s.docked and kind!="") or s.work!={"lock":6,"beam":2,"tune":2}.get(kind,-1): return false
	if d.event.step not in range({"beam":3,"lock":5,"race":5+a.slot(d.id)%4,"dash":8,"tune":3+a.region(d.id)/2}.get(kind,2)): return false
	return true
