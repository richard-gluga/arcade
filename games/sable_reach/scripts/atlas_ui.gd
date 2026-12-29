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
const ACTIONS:={"tune":"Align the astrolabe","tow":"Tow the lifeboat to port","race":"Run the gates","dash":"Thread the slipstream",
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
	"workshop":"WORKSHOP","forge":"VEIL FORGE","activity":"IN FLIGHT","ending":"THE MERIDIAN","chapter":"SIGNAL FOUND"}[g.mode]
	if g.mode=="atlas" and g.veil_map: top="THE VEIL"
	if g.mode=="echo" and a.deep(): top="ARTEFACT"
	h.label(top,Vector2(x+10,133),52)
	match g.mode:
		"atlas": atlas(h,x)
		"journal": journal(h,x)
		"chart": chart(h,x)
		"workshop": workshop(h,x)
		"forge": forge(h,x)
		"chapter","ending","activity","echo": dialogue(h,x)

func atlas(h,x):
	var g=h.game
	var a=h.f.galaxy
	var r: int=g.area
	var offset:=48 if g.veil_map else 0
	var star_id: int=offset+8*r+g.cursor if g.cursor else 0
	var col:=Color(a.Veil.TINTS[r] if g.veil_map else a.COLORS[r])
	h.label("‹   Dispatch     /     Chart   ›",Vector2(x+382,125),25,SEA)
	h.label("%d / 97  VISITED     %d / 48  FINDS"%[a.d.visits.count(true),a.finds],Vector2(x+1127,126),23,GOLD,2)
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
		var id: int=offset+8*r+i if i else 0
		var hidden: bool=id>48 and not a.unlocked(id)
		var name: String=a.STARS[id] if not hidden else "Unknown %02d"%(id-48)
		var state: String="HOME" if i==0 else ("SEALED" if not a.unlocked(id) else ("RELIC" if a.has(id,6) else ("%d / 5"%a.discoveries(id) if a.d.visits[id] else "NEW")))
		if hidden: state=a.STARS[id-48]
		elif id>48 and a.grade(id): state=a.Veil.GRADES[a.grade(id)].to_upper()
		if id==a.current(): state="HERE"
		var p: Vector2=center+SPOTS[i-1] if i else center
		var chosen: bool=g.cursor==i
		var c:=GOLD if chosen else (SEA if a.d.visits[id] else col)
		h.entry(Vector2(x+12,163+62*i),388,name,state,chosen)
		if hidden:
			h.draw_arc(p,10,0,TAU,20,GOLD if chosen else DIM,2.)
			h.label("?",p+Vector2(0,6),18,DIM,1)
			continue
		h.light(p,48 if chosen else 27,Color(c,.65))
		h.draw_circle(p,6 if i else 9,c)
		h.draw_circle(p,3,WHITE)
		if chosen: h.draw_arc(p,16,0,TAU,32,GOLD,2.6,true)
		if a.d.echoes[id]: h.draw_circle(p+Vector2(15,-14),3.5,SEA)
		if a.has(id,6): h.draw_arc(p,11,0,TAU,32,SEA,1.6,true)
		h.label(name,p+Vector2(0,36),22,c,1)
	var info: String="Tethra   /   Home sector   /   Vesper and Lumen"
	var trade: String="Lantern rescue, Choir Vault and two local markets"
	if star_id:
		info=a.CLIMATE[a.climate(star_id)]+"   /   "+a.TRIAL[a.trial(star_id)]+" vault"
		trade="Sells "+a.EXPORT[a.product(star_id)]+"   /   Needs "+a.EXPORT[a.demand(star_id)]
	if h.f.pilot.freight>0 and star_id!=a.d.origin:
		trade="Your cargo sells here for %d CR per crate"%a.bid(star_id,a.d.origin,h.f.pilot.origin)
	if star_id>48:
		if not a.unlocked(star_id):
			info="Track the unknown signal at "+a.STARS[star_id-48]
			trade=h.key("TAB  then  T","WEST  then  NORTH")+"    Search from the local chart"
		else:
			info=a.Veil.BIOMES[r]+"   /   "+a.TRIAL[a.trial(star_id)]+" vault"
			if a.stronghold(star_id): info=a.Veil.BIOMES[r]+"   /   Elite stronghold"
			if not h.f.pilot.freight:
				trade=a.Veil.NAMES[star_id-49]+"    /    "+a.Veil.effect(r,a.grade(star_id)) if a.grade(star_id) else "Hidden artefact    /    "+a.Veil.effect(r,1)
	elif star_id and a.d.echoes[star_id] and not h.f.pilot.freight:
		trade="Veil passage open   /   "+a.STARS[star_id+48]
	h.label(info,Vector2(x+801,645),25,WHITE,1)
	h.label(trade,Vector2(x+801,684),23,SEA,1)
	for i in 6:
		var p:=Vector2(x+480+i*110,749)
		h.draw_rect(Rect2(p,Vector2(98,5)),Color(a.COLORS[i]) if i==r else Color("365374"))
		h.label("%02d   %d/8"%[i+1,a.echoes(i) if g.veil_map else a.vaults(i)],p+Vector2(49,34),22,GOLD if i==r else DIM,1)
	h.label(h.key("SHIFT / F","L1 / R1")+"    Region",Vector2(x+12,764),24,SEA)
	h.label(h.key("V","SELECT")+("    Known stars" if g.veil_map else "    Hidden planets"),Vector2(x+12,801),24,SEA)
	var destination: int=star_id-48 if star_id>48 and not a.unlocked(star_id) else star_id
	var go: String=h.key("ENTER","SOUTH")+("    Local chart" if destination==a.current() else "    Jump to "+a.STARS[destination])
	if not a.can_travel(h.f): go="Finish current work or rescue first"
	elif not a.unlocked(destination): go="Open 2 vaults in "+a.REGIONS[a.chapter()]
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
	var title: String=a.SITES[n] if n!=6 else a.TRIAL[a.trial(a.current())]
	if n==6 and a.stronghold(a.current()):
		title="ELITE STRONGHOLD"
		lines=["Two sentries shield the Warden.","First win earns 4 prisms and 1200 CR extra." if not a.has(a.current(),6) else "Both down? Strike during the outage."]
	h.label(title.to_upper(),Vector2(x+580,620),32,GOLD)
	for j in 2: h.label(lines[j],Vector2(x+580,665+j*36),23,WHITE,0,h.BODY)
	if a.combat_site(n):
		var ready: bool=h.f.combat_rating()>=a.recommended(n)
		var rating: String="Ship %d    /    Suggested %d"%[h.f.combat_rating(),a.recommended(n)]
		if a.recommended(n)>65: rating="Threat %d    /    Expert pilots"%a.d.threat
		h.label(a.risk(h.f,n)+"    •    "+rating,Vector2(x+580,749),24,SEA if ready else RED)
	if n==5 and a.d.best[a.current()]>0: h.label("Best lap   %.2f s"%a.d.best[a.current()],Vector2(x+580,749),25,SEA)
	var status: String="Vault recovered" if a.has(a.current(),6) else ("Vault revealed" if not a.remaining() else "Complete %d more sites to reveal vault"%a.remaining())
	h.label(status,Vector2(x+14,759),25,SEA)
	var track: String="Signal found    /    "+a.STARS[a.current()+48] if not a.deep() and a.d.echoes[a.current()] else "Track unknown signal"
	if a.deep():
		h.label(a.hint(),Vector2(x+14,797),24,GOLD)
		h.label(a.Veil.PHENOMENA[a.zone()],Vector2(x+580,797),24,SEA)
		track="Artefact record" if a.d.echoes[a.current()] else ("Track artefact" if a.traceable() else "Select clue")
	h.label(h.key("ENTER","SOUTH")+"    Plot course",Vector2(x+14,849),27,GOLD)
	h.label(h.key("TAB","WEST")+"    Close",Vector2(x+436,849),25,WHITE)
	h.label(h.key("T","NORTH")+"   "+track,Vector2(x+1125,849),25,SEA,2)

func journal(h,x):
	var a=h.f.galaxy
	var g=h.game
	var r: int=g.area
	var end: String=ENDS[a.d.ending] if a.d.ending else ("Visit the workshop" if a.chapter()==6 else "Next   /   "+a.REGIONS[a.chapter()])
	h.label(end,Vector2(x+1125,125),30,GOLD,2)
	h.label("%02d   /   "%(r+1)+a.REGIONS[r].to_upper(),Vector2(x+14,200),32,Color(a.COLORS[r]))
	h.label(h.key("SHIFT / F","L1 / R1")+"    Change region",Vector2(x+1124,198),23,SEA,2)
	h.label("%d / 8 vaults     •     %d / 96 ports rebuilt"%( [a.vaults(r),a.d.ports.count(true)] ),Vector2(x+14,246),25,WHITE)
	h.label("%d/8 signals   /   %s mastery %d"%( [a.echoes(r),a.Echoes.HULLS[r],a.mastery(r)] ),Vector2(x+1124,246),25,SEA,2)
	if a.vaults(r)>=2:
		for i in 3: h.label(a.LOGS[r][i],Vector2(x+14,291+i*36),23,DIM,0,h.BODY)
	else:
		h.label("Complete any three field sites at a star to find its vault.",Vector2(x+14,300),26,WHITE)
		h.label("Recover two vaults in this region to decode the next chapter.",Vector2(x+14,346),26,DIM)
	h.label("STANDING CONTRACTS",Vector2(x+14,441),34,GOLD)
	h.label(h.radio_ui.shortcut(h),Vector2(x+1124,368),23,SEA,2)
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
		lines=["Optional challenge for the frontier.","More escorts and tighter deadlines.","+45% base job pay per level.","","Cycle past the maximum to return to 0.","First level at 1 vault, then every 4."]
	else:
		lines=["Recover two vaults per region.","Decide the fate of the lost fleet.","","%d / 6 signals decoded"%a.chapter()]
		if a.d.ending: lines=["Your decision is permanent.",["","Beacon lit. The fleet is trading again.","The fleet guards the frontier."][a.d.ending],
			"+35% base imports. +20% vault pay." if a.d.ending==1 else "+20 hull on every ship."]
	for i in lines.size(): h.label(lines[i],Vector2(at,300+i*44),23,WHITE,0,h.BODY)
	if n==11 and a.d.ending:
		var call: Array=h.f.story.CALLS["refuge" if a.d.ending==1 else "citadel"]
		h.label("FIRST TRANSMISSION",Vector2(at,490),29,GOLD)
		for j in 2:
			var y:=554.+121.*j
			h.label(call[2+j*2].to_upper(),Vector2(at,y),25,SEA)
			var reply: Array=h.radio_ui.line_breaks(call[3+j*2],h.BODY,24,550.)
			for i in reply.size(): h.label(reply[i],Vector2(at,y+38.+33.*i),24,WHITE,0,h.BODY)
	else:
		h.label(h.game.feedback,Vector2(at,641),24,GOLD)
		h.label("Mine for alloy. Survey for data.",Vector2(at,745),24,DIM)
		h.label("Vaults and contracts pay both.",Vector2(at,781),24,DIM)
	h.label(h.key("ENTER","SOUTH")+"    Select",Vector2(x+12,872),25,GOLD)
	h.label(h.key("V","SELECT")+"    Veil Forge",Vector2(x+564,872),25,SEA,1)
	h.label(h.key("C","EAST")+"    Back to dock",Vector2(x+1122,872),25,SEA,2)

func forge(h,x):
	var g=h.game
	var a=h.f.galaxy
	var r: int=g.area
	var n: int=8*r+g.cursor
	var id:=49+n
	var tier: int=a.grade(id)
	var at: float=x+545
	h.label("%d / 48 FOUND      %d MYTHIC      %d PRISMS"%[a.finds,a.ascended,a.d.prisms],Vector2(x+1124,126),26,SEA,2)
	h.label(a.REGIONS[r].to_upper(),Vector2(x+12,198),30,Color(a.Veil.TINTS[r]))
	h.label(h.key("SHIFT / F","L1 / R1")+"    Region",Vector2(x+1124,198),24,SEA,2)
	for i in 8:
		var k:=49+8*r+i
		var rank: int=a.grade(k)
		var name: String=a.Veil.NAMES[k-49] if rank else ("?"+"   /   "+a.STARS[k] if a.unlocked(k) else "Unknown %02d"%(k-48))
		h.entry(Vector2(x+12,231+i*67),490,name,a.Veil.GRADES[rank],g.cursor==i)
	h.label(a.Veil.effect(r,a.power[r]),Vector2(at,270),34,GOLD)
	h.label("Fleet bonus   /   %d of 24 levels"%a.power[r],Vector2(at,313),24,WHITE)
	for i in 24:
		h.draw_rect(Rect2(at+i*23,339,18,7),SEA if i<a.power[r] else Color("28415c"))
	var clue: String="Trace the signal at "+a.STARS[id-48]
	if a.unlocked(id):
		clue=["Track the artefact at ","Open the vault at ","Forge for 4 prisms   /   ","Fully restored   /   "][tier]+a.STARS[id]
	h.label(clue,Vector2(at,399),27,WHITE)
	h.label("Each tier adds "+a.Veil.effect(r,1),Vector2(at,439),24,SEA)
	h.label("Complete Veil hunts for prisms and tech.",Vector2(at,481),23,DIM)
	var tech: String=a.Veil.BLUEPRINTS[r]
	if a.blueprint(r): tech+="   /   Equip in Custom"
	else: tech="Rare tech   /   Within %d more hunts here"%(a.Veil.HUNT_LIMIT-a.d.tech[r])
	h.label(tech,Vector2(at,519),23,SEA if a.blueprint(r) else WHITE)
	h.label("FLEET UNLOCKS",Vector2(at,576),25,GOLD)
	h.label("Kite   /   3 finds",Vector2(at,617),24,SEA if a.finds>=3 else WHITE)
	h.label("Eclipse   /   12 finds and 3 Mythics",Vector2(at,656),24,SEA if a.ascended>=3 and a.finds>=12 else WHITE)
	h.label("Extra utility slot   /   24 Mythics",Vector2(at,695),24,SEA if a.ascended>=24 else WHITE)
	h.label("Kills restore 1 missile   /   48 Mythics",Vector2(at,734),24,SEA if a.ascended==48 else WHITE)
	h.label("Claim ships in Fleet at any port.",Vector2(at,783),23,DIM)
	h.label(g.feedback,Vector2(x+12,809),25,GOLD)
	h.label(h.key("ENTER","SOUTH")+"    Forge Mythic",Vector2(x+12,863),25,GOLD)
	h.label(h.key("C","EAST")+"    Workshop",Vector2(x+1124,863),25,SEA,2)

func dialogue(h,x):
	var a=h.f.galaxy
	var g=h.game
	var head: String
	var lines: Array
	var choices: Array
	if g.mode=="echo" and a.deep():
		var tier: int=a.grade(a.current())
		head=a.Veil.NAMES[a.current()-49].to_upper()+"   /   "+a.Veil.GRADES[tier].to_upper()
		lines=[a.Veil.MEMORY[a.current()-49],a.Veil.effect(a.zone(),tier)+"    /    All ships    •    %d prisms held"%a.d.prisms,
			["","Open the vault here to make it Rare.","Visit the Veil Forge at any port.","Mythic power active across your fleet."][tier]]
		choices=["Return to flight    /    "+a.hint()]
	elif g.mode=="echo":
		var r: int=a.zone()
		head=a.star().to_upper()+"    /    "+a.Echoes.NAMES[r].to_upper()
		lines=[a.Echoes.NOTES[r][a.slot(a.current())],
			"%d / 8 found   •   %s mastery at 3 and 8"%( [a.echoes(r),a.Echoes.HULLS[r]] ),
			("Next    /    " if a.mastery(r)==0 else "Active    /    ")+a.Echoes.perk(r,a.mastery(r))]
		choices=["Cross the Veil    /    "+a.STARS[a.current()+48],"Stay in "+a.star()]
	elif g.mode=="chapter":
		var r: int=a.d.notice
		head="%02d    /    "%(r+1)+a.TITLES[r].to_upper()
		lines=a.LOGS[r]
		choices=["Continue   /   "+("Open the Meridian workshop" if r==5 else a.REGIONS[r+1]+" unlocked")]
		var call: Array=h.f.story.CALLS["chapter%d"%r]
		for i in 2:
			h.label(call[2+i*2].to_upper(),Vector2(x+100,691+i*48),24,SEA)
			h.label(call[3+i*2],Vector2(x+343,691+i*48),24,WHITE,0,h.BODY)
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
	if g.mode=="echo" and a.deep():
		var goal: String="Find 3 to unlock the Kite"
		if a.finds>=3: goal="Kite available   /   Eclipse at 12 finds and 3 Mythics"
		if a.finds>=12 and a.ascended>=3: goal="Kite and Eclipse mastery at 24 and 48 finds"
		if a.finds==48: goal="Kite and Eclipse mastery complete"
		h.label("%d / 48 recovered     •     "%a.finds+goal,Vector2(x+100,702),26,SEA)
	elif g.mode=="echo":
		h.label(h.key("V","SELECT")+" in the atlas shows all hidden routes.",Vector2(x+100,755),24,SEA)
	h.label(h.key("ENTER","SOUTH")+"    Confirm",Vector2(x+100,815),28,SEA)
	if g.mode in ["chapter","echo"]:
		h.label(h.radio_ui.shortcut(h),Vector2(x+1040,815),25,GOLD,2)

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
	if what=="warden":
		h.panel(center.x-234,center.y+320,468,108)
		var guards: int=a.sentries(f)
		if guards:
			message="Destroy the shield sentries"
			detail="WARDEN SHIELDED    /    %d LEFT"%guards
		elif e.timer>0:
			message="Enemy guns offline   /   Strike now"
			detail="EXPOSED    /    %.1f s"%e.timer
		elif f.enemies[0].hp<=0: message="Clear the remaining escorts"
		elif f.enemies[0].seeker>0 and f.enemies[0].seeker<=1.2 and e.step:
			detail="DOUBLE SALVO    /    Strafe clear"
	if what=="tune":
		var angle: float=a.arc_target()
		var radius:=144.
		var gap: float=a.arc_width()
		var ready: bool=a.aligned()
		var color:=RED if e.timer>0 else (WHITE if ready else GOLD)
		h.draw_arc(center,radius,0,TAU,96,Color("031728dd"),13.,true)
		h.draw_arc(center,radius,angle-gap,angle+gap,32,SEA,8.,true)
		for side in [-1,1]:
			var edge:=Vector2.from_angle(angle+gap*side)
			h.line(center+edge*125.,center+edge*163.,SEA,4.)
		var spark:=Vector2.from_angle(a.spark())
		var at:=center+spark*radius
		h.light(at,58.,color)
		h.draw_circle(at,13.,h.INK)
		h.draw_circle(at,9.,color)
		h.line(at+spark*17.,at+spark*31.,color,5.)
		message="ASTROLABE    /    %d OF %d"%[e.step+1,a.seals()]
		detail="Clean run    /    2 prisms" if e.hp>0 else "Keep going    /    1 prism"
		help=h.key("SPACE","R2")+"    Tap as the spark crosses the arc"
		if ready and e.timer<=0: help=h.key("SPACE","R2")+"    NOW"
	elif what in ["beam","lock"]:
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
	# Give the attack its own countdown, independent of missile lock and
	# shield prompts. The two preceding rounds are 0.34 seconds apart.
	var tone:=WHITE
	if what=="warden" and e.timer<=0:
		var chief: Dictionary=f.enemies[0]
		var delay: float=maxf(0.,chief.reload)+.34*(2-chief.salvo)
		if chief.hp>0 and delay<1.25 and not f.drive.cloaked(f) and chief.p.distance_to(f.pos)<840.:
			message=a.Contacts.MOVES[a.zone()]
			tone=a.Contacts.SHADES[a.zone()]
			h.bar(center-Vector2(247.,404.),494.,1.-delay/1.25,tone)
	h.label(message,center-Vector2(0,416),26,tone,1)
	h.label(detail,center+Vector2(0,357),24,GOLD,1)
	h.label(help,center+Vector2(0,405),23,SEA,1)

func sonar(h):
	var f=h.f
	var delta: Vector3=f.galaxy.secret-f.pos
	var gap:=delta.length()
	var angle: float=rad_to_deg(delta.angle_to(-f.basis.z))
	var text: String=h.key("T","NORTH")+"   Hold to turn toward signal"
	if gap<=250.: text=h.key("ENTER","SOUTH")+("    Align the astrolabe" if f.galaxy.deep() else "    Catalogue   /   Reveal hidden planet")
	elif angle<8.: text=h.key("SHIFT","L1")+"   Boost     "+h.key("G","L3")+"   Cruise"
	h.label(text,h.mid+Vector2(0,359),24,SEA,1)
	h.label(h.key("C","EAST")+"   /   Stop tracking",h.mid+Vector2(0,405),22,WHITE,1)
	h.panel(h.mid.x-243,33,486,54)
	h.label(("ARTEFACT" if f.galaxy.deep() else "UNKNOWN")+"   /   %d°    •    %s"%[roundi(angle),h.distance(gap)],h.mid-Vector2(0,411),26,GOLD,1)
	if angle>22.: h.marker(f.galaxy.secret,GOLD,false,true)
	else:
		var point: Vector2=h.cam.unproject_position(f.galaxy.secret)
		var radius:=clampf(55000./gap,60.,244.)
		for i in 4:
			h.draw_arc(point,radius,i*PI/2-.18,i*PI/2+.18,18,SEA,2.5,true)
