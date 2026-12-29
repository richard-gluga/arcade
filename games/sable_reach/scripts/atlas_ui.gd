extends RefCounted

const GOLD := Color("ffbc68")
const SEA := Color("70fff0")
const WHITE := Color("f2f7fe")
const DIM := Color("aecadd")
const RED := Color("ff6657")
const HINTS := [
	["Dock for repairs, freight and research.","North at the dock opens the workshop."],
	["Aim at a seam within 350 m.","Hold fire, release in the mint band."],
	["Couple to the array. Hold the beam","on each of three moving echoes."],
	["Tow the boat to the gold port marker.","Avoid the mines. Boost on clear legs."],
	["Engage the local raiders. Stay within","2.9 km and eliminate the whole wing."],
	["Boost through each gate in order.","A clean pass restores boost."],
	["Start the vault trial to recover a relic.","Two vaults open the next region."]]
const ACTIONS:={"tow":"Tow the lifeboat to port","race":"Run the gates","dash":"Thread the slipstream",
	"beam":"Hold the beam on each echo","lock":"Charge the mint seal","warden":"Destroy the warden and escorts","patrol":"Clear the blockade"}
const SPOTS:=[Vector2(-191,-29),Vector2(-94,-154),Vector2(81,-121),Vector2(201,-167),
	Vector2(162,7),Vector2(228,118),Vector2(31,152),Vector2(-129,109)]
const UPGRADES:=["Relic socket","Rebuild port","Threat level","Meridian"]
const ENDS:=["Offline","Refuge","Citadel"]

func menu(h):
	var f=h.f
	var a=f.galaxy
	var g=h.game
	var x: float=h.mid.x-570.
	h.backdrop()
	h.panel(x-27,57,1194,846)
	var top: String={"echo":"FIELD NOTES","atlas":"STAR ATLAS","journal":"FLIGHT LOG","chart":a.star().to_upper(),
		"workshop":"WORKSHOP","activity":"IN FLIGHT","ending":"THE MERIDIAN","chapter":"SIGNAL FOUND"}[g.mode]
	h.label(top,Vector2(x+10,133),52)
	match g.mode:
		"atlas": atlas(h,x)
		"journal": journal(h,x)
		"chart": chart(h,x)
		"workshop": workshop(h,x)
		"chapter","ending","activity","echo": dialogue(h,x)

func atlas(h,x):
	var g=h.game
	var a=h.f.galaxy
	var r: int=g.area
	var star_id: int=8*r+g.cursor if g.cursor else 0
	var col:=Color(a.COLORS[r])
	h.label("‹   Dispatch     /     Chart   ›",Vector2(x+382,125),25,SEA)
	h.label("%d / 49  VISITED     %d / 48  VAULTS"%[a.d.visits.count(true),a.vaults()],Vector2(x+1127,126),23,GOLD,2)
	var center:=Vector2(x+802,403)
	h.label(a.REGIONS[r].to_upper(),Vector2(center.x,202),33,col,1)
	for i in 86:
		var t:=i*2.3999
		var v:=Vector2(sin(t),cos(t))*sqrt(float(i))*29.
		h.draw_circle(center+v*Vector2(1.1,.74),.85+i%3*.34,Color(.5,.75,1.,.38))
	for v in [62,122,184]:
		h.draw_arc(center,v,0.,TAU,96,Color("334b656b"),1.5,true)
	for i in 8:
		var a1: Vector2=center+SPOTS[i]
		var b: Vector2=center+SPOTS[(i+1)%8]
		h.draw_dashed_line(a1,b,Color(col,.42),2.1,7.)
		if i%2==0: h.draw_dashed_line(center,a1,Color("345671"),1.6,8.)
	for i in 9:
		var id: int=8*r+i if i else 0
		var state: String="HOME" if i==0 else ("SEALED" if not a.unlocked(id) else ("RELIC" if a.has(id,6) else ("%d / 5"%a.discoveries(id) if a.d.visits[id] else "NEW")))
		if id==a.current(): state="HERE"
		var p: Vector2=center+SPOTS[i-1] if i else center
		var chosen: bool=g.cursor==i
		var c:=GOLD if chosen else (SEA if a.d.visits[id] else col)
		h.entry(Vector2(x+12,163+62*i),388,a.STARS[id],state,chosen)
		h.light(p,48 if chosen else 27,Color(c,.65))
		h.draw_circle(p,6 if i else 9,c)
		h.draw_circle(p,3,WHITE)
		if chosen: h.draw_arc(p,16,0,TAU,32,GOLD,2.6,true)
		if a.d.echoes[id]: h.draw_circle(p+Vector2(15,-14),3.5,SEA)
		if a.has(id,6): h.draw_arc(p,11,0,TAU,32,SEA,1.6,true)
		h.label(a.STARS[id],p+Vector2(0,36),22,c,1)
	var info: String="Tethra   /   Home sector   /   Vesper and Lumen"
	var trade: String="Lantern rescue, Choir Vault and two local markets"
	if star_id:
		info=a.CLIMATE[a.climate(star_id)]+"   /   "+a.TRIAL[a.trial(star_id)]+" vault"
		trade="Sells "+a.EXPORT[a.product(star_id)]+"   /   Needs "+a.EXPORT[a.demand(star_id)]
	if h.f.pilot.freight>0 and star_id!=a.d.origin:
		trade="Your cargo sells here for %d CR per crate"%a.bid(star_id,a.d.origin,h.f.pilot.origin)
	h.label(info,Vector2(x+801,645),25,WHITE,1)
	h.label(trade,Vector2(x+801,684),23,SEA,1)
	for i in 6:
		var p:=Vector2(x+480+i*110,749)
		h.draw_rect(Rect2(p,Vector2(98,5)),Color(a.COLORS[i]) if i==r else Color("365374"))
		h.label("%02d   %d/8"%[i+1,a.vaults(i)],p+Vector2(49,34),22,GOLD if i==r else DIM,1)
	h.label(h.key("SHIFT / F","L1 / R1")+"    Region",Vector2(x+12,764),24,SEA)
	var go: String=h.key("ENTER","SOUTH")+("    Local chart" if star_id==a.current() else "    Jump to "+a.STARS[star_id])
	if not a.can_travel(h.f): go="Finish current work or rescue first"
	elif not a.unlocked(star_id): go="Open 2 vaults in "+a.REGIONS[a.chapter()]
	h.label(go,Vector2(x+12,854),28,GOLD)
	h.label(h.key("T","NORTH")+"    Log & contracts",Vector2(x+726,854),25,SEA,1)
	h.label(h.key("TAB","WEST")+"    Close",Vector2(x+1123,854),25,WHITE,2)

func chart(h,x):
	var a=h.f.galaxy
	var n: int=h.game.cursor
	h.label("‹   Galaxy     /     Dispatch   ›",Vector2(x+427,126),25,SEA)
	h.label(a.REGIONS[a.zone()].to_upper(),Vector2(x+1124,126),26,GOLD,2)
	for i in h.f.known_sites():
		var status: String=h.distance(h.f.pos.distance_to(a.points[i]))
		if a.has(a.current(),i): status="DONE   "+status
		h.entry(Vector2(x+12,187+77*i),503,a.title(i),status,i==n)
	var center:=Vector2(x+837,371)
	var coords:=[Vector2(16,0),Vector2(-171,36),Vector2(-133,-83),Vector2(85,116),Vector2(169,-31),Vector2(102,-137),Vector2(-74,145)]
	for r in [48,104,160,193]:
		h.draw_arc(center,r,0.,TAU,72,Color("28415c"),2.,true)
	for i in h.f.known_sites():
		var pos: Vector2=center+coords[i]
		var c:=GOLD if i==n else (SEA if a.has(a.current(),i) else WHITE)
		if i: h.draw_dashed_line(center+coords[0],pos,Color("426581"),2.,6.)
		h.draw_circle(pos,6,c)
		if i==n: h.draw_arc(pos,16,0,TAU,32,GOLD,2.5,true)
		h.label(["PORT","ORE","ARRAY","TOW","WING","RUN","VAULT"][i],pos+Vector2(0,-23),22,c,1)
	var lines:Array=HINTS[n]
	if n==6: lines=[["Hold fire on the mint seal. A false","seal costs two seconds."],
		["Eliminate the warden and its escorts.","Watch for missiles at half health."],
		["Run eight gates in the time limit.","Boost hard on aligned sections."]][a.trial(a.current())]
	if n==0: lines=["Repairs, freight and research.",h.key("T","NORTH")+" at the dock opens the workshop."]
	h.label(a.SITES[n].to_upper() if n!=6 else a.TRIAL[a.trial(a.current())].to_upper(),Vector2(x+580,620),32,GOLD)
	for j in 2: h.label(lines[j],Vector2(x+580,665+j*36),23,WHITE,0,h.BODY)
	if n==5 and a.d.best[a.current()]>0: h.label("Best lap   %.2f s"%a.d.best[a.current()],Vector2(x+580,749),25,SEA)
	var status: String="Vault recovered" if a.has(a.current(),6) else ("Vault revealed" if not a.remaining() else "Complete %d more sites to reveal vault"%a.remaining())
	h.label(status,Vector2(x+14,759),25,SEA)
	h.label(h.key("ENTER","SOUTH")+"    Plot course",Vector2(x+14,849),27,GOLD)
	h.label(h.key("TAB","WEST")+"    Close",Vector2(x+436,849),25,WHITE)
	h.label(h.key("T","NORTH")+("   Field notes" if a.d.echoes[a.current()] else "   Track unknown signal"),Vector2(x+1125,849),25,SEA,2)

func journal(h,x):
	var a=h.f.galaxy
	var g=h.game
	var r: int=g.area
	var end: String=ENDS[a.d.ending] if a.d.ending else ("Visit the workshop" if a.chapter()==6 else "Next   /   "+a.REGIONS[a.chapter()])
	h.label(end,Vector2(x+1125,125),30,GOLD,2)
	h.label("%02d   /   "%(r+1)+a.REGIONS[r].to_upper(),Vector2(x+14,200),32,Color(a.COLORS[r]))
	h.label(h.key("SHIFT / F","L1 / R1")+"    Change region",Vector2(x+1124,198),23,SEA,2)
	h.label("%d / 8 vaults     •     %d / 48 ports rebuilt"%( [a.vaults(r),a.d.ports.count(true)] ),Vector2(x+14,246),25,WHITE)
	h.label("%d/8 signals   /   %s mastery %d"%( [a.echoes(r),a.Echoes.HULLS[r],a.mastery(r)] ),Vector2(x+1124,246),25,SEA,2)
	if a.vaults(r)>=2:
		for i in 3: h.label(a.LOGS[r][i],Vector2(x+14,291+i*36),23,DIM,0,h.BODY)
	else:
		h.label("Complete any three field sites at a star to find its vault.",Vector2(x+14,300),26,WHITE)
		h.label("Recover two vaults in this region to decode the next chapter.",Vector2(x+14,346),26,DIM)
	h.label("STANDING CONTRACTS",Vector2(x+14,441),34,GOLD)
	h.label("Four jobs per rank   /   Max rank 5",Vector2(x+1124,439),24,DIM,2)
	for i in 3:
		var c: Array=a.d.contracts[i]
		var job: String=a.STARS[c[0]]+"    /    "+a.DUTY[c[1]]
		if c[1]==7: job+="   %d/2"%c[3]
		h.entry(Vector2(x+12,474+i*79),691,job,"%d CR"%c[2],g.cursor==i)
		h.label("%s   /   Rank %d   •   %d done"%[a.GUILDS[i],a.rank(i),a.d.standing[i]],Vector2(x+729,511+i*79),23,SEA if i==g.cursor else WHITE)
	h.label(["Each rank speeds survey and lock beams by 7%.","Each rank adds 8% of base price to interstellar sales.","Each rank adds 3% primary damage."][g.cursor],Vector2(x+12,758),24,DIM)
	h.label(h.key("ENTER","SOUTH")+"    Locate contract",Vector2(x+12,848),26,GOLD)
	h.label("All active    /    +2 alloy and 1 data per contract",Vector2(x+1124,848),24,SEA,2)

func workshop(h,x):
	var a=h.f.galaxy
	var n: int=h.game.cursor
	var at: float=x+562
	h.label("%d CR      %d ALLOY      %d DATA"%[h.f.pilot.credits,a.d.alloy,a.d.science],Vector2(x+1120,126),28,SEA,2)
	for i in 12:
		var title: String=a.LAB[i] if i<8 else UPGRADES[i-8]
		var value: String="%d / 6"%a.level(i) if i<8 else [a.RELICS[a.d.relic],"BUILT" if a.d.ports[a.current()] else "2400 CR",str(a.d.threat),ENDS[a.d.ending]][i-8]
		h.entry(Vector2(x+10,160+56*i),487,title,value,n==i)
	var title: String=a.LAB[n] if n<8 else UPGRADES[n-8]
	h.label(title.to_upper(),Vector2(at,240),40,GOLD)
	var lines: Array
	if n<8:
		var cost: Array=a.price(n)
		lines=[a.BENEFITS[n],"Permanent across all hulls.","","Fully researched" if a.level(n)==6 else "%d CR    •    %d alloy    •    %d data"%cost]
		for i in 6: h.draw_rect(Rect2(at+i*84,475,74,9),SEA if a.level(n)>i else Color("3a516b"))
	elif n==8:
		lines=[a.EFFECTS[a.d.relic] if a.d.relic!=7 else "All six relic effects active.","","One relic per region. Cycle to equip.","Open all 48 vaults for Meridian."]
	elif n==9:
		lines=["Open the local vault to start repairs.","Costs 2,400 CR and 6 alloy.","","A rebuilt port pays an extra 45%","of base value for imports.","Adds solar wings and trading traffic."]
	elif n==10:
		lines=["Optional challenge for the frontier.","More escorts and tighter deadlines.","+45% base job pay per level.","","First vault unlocks level one.","Every four vaults add a level up to 5."]
	else:
		lines=["Recover two vaults per region.","Decide the fate of the lost fleet.","","%d / 6 signals decoded"%a.chapter()]
		if a.d.ending: lines=["Your decision is permanent.",["","Beacon lit. The fleet is trading again.","The fleet guards the frontier."][a.d.ending],
			"+35% base imports. +20% vault pay." if a.d.ending==1 else "+20 hull on every ship."]
	for i in lines.size(): h.label(lines[i],Vector2(at,300+i*44),23,WHITE,0,h.BODY)
	h.label(h.game.feedback,Vector2(at,641),24,GOLD)
	h.label("Mine for alloy. Survey for data.",Vector2(at,745),24,DIM)
	h.label("Vaults and contracts pay both.",Vector2(at,781),24,DIM)
	h.label(h.key("ENTER","SOUTH")+"    Select",Vector2(x+12,872),25,GOLD)
	h.label(h.key("C","EAST")+"    Back to dock",Vector2(x+1122,872),25,SEA,2)

func dialogue(h,x):
	var a=h.f.galaxy
	var g=h.game
	var head: String
	var lines: Array
	var choices: Array
	if g.mode=="echo":
		var r: int=a.zone()
		head=a.star().to_upper()+"    /    "+a.Echoes.NAMES[r].to_upper()
		lines=[a.Echoes.NOTES[r][a.slot(a.current())],
			"%d / 8 found   •   %s mastery at 3 and 8"%( [a.echoes(r),a.Echoes.HULLS[r]] ),
			("Next    /    " if a.mastery(r)==0 else "Active    /    ")+a.Echoes.perk(r,a.mastery(r))]
		choices=["Return to flight"]
	elif g.mode=="chapter":
		var r: int=a.d.notice
		head="%02d    /    "%(r+1)+a.TITLES[r].to_upper()
		lines=a.LOGS[r]
		choices=["Continue   /   "+("Open the Meridian workshop" if r==5 else a.REGIONS[r+1]+" unlocked")]
	elif g.mode=="ending":
		head="WHO SHOULD HEAR THE BEACON?"
		lines=["Light the passage and trade with the returning fleet.","Or let the fleet take up arms alongside your pilots.","This choice is permanent. Exploration continues either way."]
		choices=["Refuge    /    +35% base imports and +20% vault pay","Citadel    /    +20 hull for every ship"]
	else:
		head=ACTIONS[a.d.event.kind]
		lines=["You can return to this site to try again.","Abandoning a job forfeits its reward."]
		choices=["Keep flying","Abandon job"]
	h.label(head,Vector2(x+100,274),42,GOLD)
	for i in lines.size(): h.label(lines[i],Vector2(x+100,349+i*57),26,WHITE,0,h.BODY)
	for i in choices.size(): h.entry(Vector2(x+100,566+i*80),941,choices[i],"",g.cursor==i)
	h.label(h.key("ENTER","SOUTH")+"    Confirm",Vector2(x+100,815),28,SEA)

func cargo(h,x,row,selected) -> String:
	var p=h.f.pilot
	var a=h.f.galaxy
	var id: int=a.current()
	var dest: int=a.best_market(id)
	h.entry(row,519,"Buy "+a.EXPORT[a.product(id)],"%d CR"%a.ask(id),selected)
	h.label("BEST BUYER    "+a.STARS[dest].to_upper(),Vector2(x+19,465),28,GOLD)
	h.label("Pays %d CR   /   Profit %d per crate"%[a.bid(dest,id),a.bid(dest,id)-a.ask(id)],Vector2(x+19,510),24)
	h.label("Hold    %d of %d     /     %d sold"%[p.used(),p.capacity(),a.d.sales],Vector2(x+19,554),25,SEA)
	h.label("Local demand    "+a.EXPORT[a.demand(id)],Vector2(x+19,604),24,WHITE)
	h.label("Nickel %d CR    /    Opal %d CR"%[p.mineral_price(0),p.mineral_price(0)+65],Vector2(x+19,653),24,DIM)
	return "Jump to another star and dock to sell. Demand shifts every three sales."

func flare(h):
	var t: float=clampf(h.f.galaxy.fold/1.35,0.,1.)
	for i in 60:
		var ray:=Vector2.from_angle(2.4*i)
		var p: Vector2=h.mid+ray*(139.+(1.-t)*440.+(i*41)%200)
		h.draw_line(p,p+ray*t*463.,Color(.51,.91,1.,t*.63),1+i%3,true)
	h.draw_rect(Rect2(Vector2.ZERO,h.size),Color(.5,.84,1.,.67*pow(t,6.)))

func activity(h):
	var f=h.f
	var a=f.galaxy
	var e: Dictionary=a.d.event
	var what: String=e.kind
	var message: String=ACTIONS[what]
	var help: String=h.key("TAB","WEST")+"   /   Orders"
	var detail: String="%.1f s"%(e.left if e.left>0 else e.clock)
	var center: Vector2=h.mid
	if what in ["beam","lock"]:
		var total:=5 if what=="lock" else 3
		message+="   %d / %d"%[e.step+1,total]
		help=h.key("SPACE","R2")+"   Hold on mint diamond"
		for i in (4 if what=="lock" else 1):
			var active: bool=i==a.active_key() or what=="beam"
			var pos: Vector3=a.beam_point(f,i if what=="lock" else -1)
			var p: Vector2=h.cam.unproject_position(pos)
			if h.cam.is_position_behind(pos): p=center-Vector2(0,290)
			p=center+(p-center).clamp(Vector2(-440,-277),Vector2(440,277))
			var color:=SEA if active else RED
			h.light(p,46,color)
			h.draw_circle(p,5.,color)
			for edge in 4:
				h.line(p+Vector2.from_angle(edge*PI/2)*19,p+Vector2.from_angle((edge+1)*PI/2)*19,color,3)
			if active: h.draw_arc(p,29,0,TAU*clampf(e.trace/.62,0,1),36,GOLD,4.,true)
	elif what in ["race","dash","tow"]:
		var target: Vector3=a.objective()
		if what=="tow":
			if not f.cockpit:
				var tug: Vector2=h.cam.unproject_position(h.world.horizon.boat.position)
				var stern: Vector2=h.cam.unproject_position(h.world.ship.to_global(Vector3(3.4,0.,2.4)))
				h.draw_line(stern,tug,Color(SEA,.25),8.,true)
				h.draw_line(stern,tug,SEA,1.8,true)
			detail="TETHER    %d%%     /     "%ceili(e.hp)+detail
			help="Avoid red mines   /   Boost to port"
			for m in a.mines:
				if f.pos.distance_to(m)<380 and not h.cam.is_position_behind(m):
					h.light(h.cam.unproject_position(m),38,Color(1.,.11,.02,.9))
		else:
			detail="GATE    %d / %d     /     "%[e.step+1,a.gate_count(a.event_site())]+detail
			if f.pos.z<target.z: help="Circle back and enter from the front"
		if h.cam.is_position_behind(target) or (h.cam.unproject_position(target)-center).length()>389: h.marker(target,GOLD,false,true)
		else:
			var pos: Vector2=h.cam.unproject_position(target)
			h.draw_arc(pos,17,0,TAU,32,GOLD,2.,true)
			h.label(h.distance(f.pos.distance_to(target)),pos-Vector2(0,45),24,GOLD,1)
	elif f.lock>=1 and f.missiles>0: help=h.key("F","R1")+"   /   MISSILE LOCK"
	h.panel(center.x-275,27,550,57)
	h.label(message,center-Vector2(0,416),26,WHITE,1)
	h.label(detail,center+Vector2(0,357),24,GOLD,1)
	h.label(help,center+Vector2(0,405),23,SEA,1)

func sonar(h):
	var f=h.f
	var delta: Vector3=f.galaxy.secret-f.pos
	var gap:=delta.length()
	var angle: float=rad_to_deg(delta.angle_to(-f.basis.z))
	var text: String=h.key("T","NORTH")+"   Hold to turn toward signal"
	if gap<=250.: text=h.key("ENTER","SOUTH")+"    Catalogue   /   650 CR   +3 data   +2 alloy"
	elif angle<8.: text=h.key("SHIFT","L1")+"   Boost     "+h.key("G","L3")+"   Cruise"
	h.label(text,h.mid+Vector2(0,359),24,SEA,1)
	h.label(h.key("C","EAST")+"   /   Stop tracking",h.mid+Vector2(0,405),22,WHITE,1)
	h.panel(h.mid.x-243,33,486,54)
	h.label("UNKNOWN   /   %d°    •    %s"%[roundi(angle),h.distance(gap)],h.mid-Vector2(0,411),26,GOLD,1)
	if angle>22.: h.marker(f.galaxy.secret,GOLD,false,true)
	else:
		var point: Vector2=h.cam.unproject_position(f.galaxy.secret)
		var radius:=clampf(55000./gap,60.,244.)
		for i in 4:
			h.draw_arc(point,radius,i*PI/2-.18,i*PI/2+.18,18,SEA,2.5,true)
