extends Control
const Data=preload("res://scripts/catalog.gd")
const Type=preload("res://art/heavy.ttf")
const Narrow=preload("res://art/narrow.ttf")
const Body=preload("res://art/body.ttf")
const KEYART=preload("res://art/key.webp")
const WHITE=Color("eef3e9")
const GOLD=Color("ffbd32")
const CYAN=Color("75e1eb")
const RED=Color("ff8464")
const STEEL=Color("a8bfc5")
const PANEL=Color("0c2029f4")
const DEEP=Color("081319")
const LINE=Color("435a62")
const TITLES={"map":"Campaign","sites":"Black Sites","research":"Research","bay":"Strike bay","roster":"Change chassis","parts":"Select equipment","master":"Weapon mastery","pilot":"Pilot skills","contracts":"Contracts","guide":"Field manual","pause":"Paused","result":"After action","choice":"Resupply","settings":"Settings","tide":"Iron Tide","confirm":"Confirm orders","quit":"Stand down"}
const HELP=[
	["Twin sticks","{drive} drives relative to the screen. {aim} points the turret independently. Release the aim stick for a nearby target. Aim toward a threat to override the lock. Switch to tank steering in Settings if you prefer to turn and throttle."],
	["Fire groups","Hold {fire} for primary and {alt} for secondary weapons. Tap {auto} for assisted fire. Auto fire waits while cloaked, hacking or recording signals. Let the heat bar fall after overheating."],
	["Hull systems","Tap {boost} for a burst of speed or to jump with Atlas. Use {first} and {second} for the equipped systems. Blue shows capacitor charge. Protect your flanks and keep the strongest frontal armor toward incoming fire."],
	["Hack and drop","Hold {hack} beside a hostile building to take control. Guns turn on their owners, turbines overload and factories provide allies. Clear hostiles near a blue landing pad. Stay inside to capture it, then press {swap} to cycle to your next vehicle."],
	["War map","Clear an opening sector, then choose a route. Intel weakens air defenses and reveals enemy countermeasures. Intercept armor to lighten the next fight. On escort missions, press {signal} to move or halt the convoy."],
	["Black Sites","Win the first battle in a theater or recover the previous prototype. Find a violet cipher in either assignment. Clear both to locate the vault. Disable its guardian and stand at the wreck to recover it."],
	["Research and mastery","Spend blueprints in Research. One protocol applies to the whole bay. New guns must fit the hardpoint and all three budgets. Use a weapon to earn ranks. Rank 3 and rank 7 open mod slots."],
	["Safe return","Press {pause} to pause. A suspended battle is saved on sleep or exit. Eject to keep all XP, blueprints and 70% of salvage. Your offline record stays on this device."]]
var game
var bank
var pad
var s
var book
var page="home"
var cursor=0
var tab=0
var stack=[]
var rows=[]
var message=""
var message_time=0.
var row_boxes=[]
var texture_cache={}
var slot=0
var contract_flags=[]
var kind=""
var mount_index=0
var requested=-1
var target_id=-1
var refresh=true
var tick=0.
var width=1280.
var height=960.
var initial=true

func boot(host):
	game=host
	bank=host.bank
	pad=host.pad
	s=bank.s
	book=bank.book
	show_page("home")

func show_page(where,index=0,section=0,push=false):
	if push:stack.append([page,cursor,tab])
	page=where
	cursor=index
	tab=section
	message_time=0.
	visible=where!="play"
	game.hud.visible=where in ["play","pause","choice","result"]
	refresh=true
	rebuild()

func home():
	game.sim=null
	game.hud.sim=null
	contract_flags.clear()
	stack.clear()
	show_page("home")

func go(where,index=0,section=0):
	show_page(where,index,section,true)

func back():
	if page=="play":game.pause_game();return
	if page=="pause":game.resume_game();return
	if page=="choice":return
	if page=="result":home();return
	if stack:
		var prev=stack.pop_back()
		show_page(prev[0],prev[1],prev[2])
	elif page=="home":go("quit")
	else:home()

func prompt(t):
	var result=t
	for a in ["drive","aim","accept","back","hack","swap","signal","fire","alt","first","second","boost","pause","auto"]:
		result=result.replace("{"+a+"}",pad.label(a))
	return result

func note(text):
	message=text
	message_time=2.4
	refresh=true

func add(title,action,stat="",desc="",lock=false):
	rows.append({"title":title,"action":action,"stat":stat,"desc":desc,"lock":lock})

func selected_id():
	if page=="tide":return 15
	if page=="sites":return 16+3*tab+mini(2,cursor)
	return 5*tab+mini(4,cursor)

func captions():
	if page in ["map","sites","research"]:return book.branches
	if page in ["bay","roster"]:return ["01  "+book.hulls[s.bay[0]].name,"02  "+book.hulls[s.bay[1]].name,"03  "+book.hulls[s.bay[2]].name]
	return []

func next_map(site):
	for i in range(16 if site else 0,25 if site else 15):
		if bank.unlocked(i) and i not in s.wins:return i
	return 16 if site else 0

func open_map(id,push=false):
	var site=id>=16
	var index=(id-16) if site else id
	var span=3 if site else 5
	show_page("sites" if site else "map",index%span,floori(index/float(span)),push)

func layout_option():
	return "Xbox" if s.prefs.layout else "RG477V"

func rebuild():
	queue_redraw()
	rows.clear()
	var id=s.bay[slot]
	var h=book.hulls[id]
	var kit=s.kits[id]
	match page:
		"home":
			if bank.suspended:add("Resume sortie","continue",book.missions[bank.suspended.id].name)
			add("Campaign","map","%d / 15"%s.wins.filter(func(n):return n<15).size())
			add("Black Sites","sites","%d / 9"%s.wins.filter(func(n):return n>=16).size())
			add("Strike bay","bay")
			add("Research","research","%d / 7"%s.research.size())
			add("Pilot skills","pilot")
			add("Iron Tide","tide")
			add("Training","training")
			add("Settings","settings")
			add("Field manual","guide")
		"map","sites":
			var sites=page=="sites"
			for j in (3 if sites else 5):
				var n=16+tab*3+j if sites else tab*5+j
				var unlocked=bank.unlocked(n)
				var status="Locked" if not unlocked else ("Clear" if n in s.wins else "Open")
				var name="Classified" if not unlocked and sites and j==2 else book.missions[n].name
				add(("%02d    "%(j+1 if sites else n+1))+name,n,status,"",not unlocked)
		"tide":add("Deploy",15,"Wave 01")
		"contracts":
			for j in 4:add(book.contracts[j],j,"ON" if j in contract_flags else "+%d%%"%(book.factors[j]*100),["Dodge frequent lightning strikes.","Hostile engineers restore damaged buildings.","Your weapons hit harder. Enemy hulls explode when destroyed.","Repair crates contain salvage only."][j])
			add("Confirm contract","back")
		"bay":
			add("Change chassis","roster",h.name,h.info)
			var slots=bank.sockets(id,kit)
			for j in kit.guns.size():
				var gun=kit.guns[j]
				var weapon=book.weapons[gun] if gun>=0 else {"name":"Empty","info":"Select a compatible weapon."}
				add(slots[j]+"    "+weapon.name,["guns",j],("ALT" if Data.alternate(id,j) else "MAIN"),weapon.info)
			for j in 2:
				var a=book.skills[kit.active[j]]
				add(a[0],["active",j],pad.label("first" if j==0 else "second"),a[3])
			for j in 3:
				var m=book.modules[kit.parts[j]]
				add(m[0],["parts",j],"MOD",m[1])
			add("Weapon mastery","master")
			add("Finish","paint","%d / 5"%(kit.paint+1),"Earn one new finish for every three medals.")
		"roster":
			for j in 10:
				var b=book.hulls[j]
				var owned=j in s.owned
				add("Classified" if j>=7 and not owned else b.name,j,("Equipped" if j==id else "Owned") if owned else ("%d CR"%b.price if j<7 else book.branches[j-7]),b.role+"   /   "+b.info,j>=7 and not owned)
		"master":
			for gun in kit.guns:
				if gun>=0:add(book.weapons[gun].name,["mods",gun],"Rank %d"%bank.rank(gun),"Mastery   /   %d XP"%s.mastery[gun])
		"parts":
			var pool={"guns":book.weapons,"mods":book.mods,"active":book.skills,"parts":book.modules}[kind]
			if kind=="guns" and mount_index>0:add("Empty socket",-1)
			for j in pool.size():
				var o=pool[j]
				var title=""
				var desc=""
				var price=bank.cost(kind,j)
				var stat=""
				var lock=false
				match kind:
					"guns":
						if bank.sockets(id,kit)[mount_index] not in o.slot:continue
						title=o.name
						desc=o.info+"   /   %d t    %d MW    %d heat"%[o.weight,o.draw,o.heat]
					"parts":
						if floori(j/4.)!=mount_index:continue
						title=o[0]
						desc=o[1]+"   /   %+d t    %+d MW    %+d heat"%[o[2],o[3],o[4]]
					"active":
						title=o[0]
						desc=o[3]+"   /   %d s cooldown    %d energy"%[o[1],o[2]]
					"mods":
						title=o
						desc=book.modInfo[j]
						stat="Fitted" if j in s.mods[mount_index] else ""
				if kind!="mods":
					if kit[kind][mount_index]==j:stat="Mounted"
					elif price[0]<0:stat="Research" if j>=14 else "Ace drop";lock=true
					elif not bank.fits(id,bank.candidate(id,kind,mount_index,j)):stat="No fit";lock=true
					elif price[0]:stat="%d CR  %d BP"%price
				add(title,j,stat,desc,lock)
		"pilot":
			for i in 3:
				var stage=s.trees[i]
				add(book.trees[i][0],i,"%d / 4"%stage,"Next   /   "+book.trees[i][stage+1] if stage<4 else "Fully developed")
			add("Reset skills","reset","","Refund all skill points for free.")
		"research":
			for i in [tab*2,tab*2+1,6]:
				var project=book.projects[i]
				var locked=not bank.ready(i)
				var status="Locked" if locked else ("%d BP"%bank.price(project.cost) if project.cost else "Claim")
				if i in s.research:status="Developed" if project.has("weapon") else ("Active" if s.protocol==i else "Equip")
				var req="Recover all three prototypes." if i==6 else "Clear "+book.missions[project.requires].name+"."
				add(project.name,i,status,project.info+("   "+req if locked else ""),locked)
		"guide":
			for i in HELP.size():add(HELP[i][0],i,"%02d"%(i+1),prompt(HELP[i][1]))
		"settings":
			for item in [
				["layout","Button labels",layout_option(),"Change the face letters to match the printed caps."],
				["quality","Graphics",["Auto","Full","Performance"][s.prefs.quality],"Auto adjusts the 3D resolution. The instruments stay at full resolution."],
				["deadzone","Stick dead zone",["14%","16%","20%","24%"][s.prefs.deadzone],"Adjust the neutral radius of both sticks."],
				["tank","Steering","Tank" if s.prefs.tank else "Screen","Drive relative to the screen or turn and throttle relative to the hull."],
				["snap","Aim assist"],["aim_fire","Fire when aiming"],["assist","Corner assist"],["shake","Camera shake"],["large","Large instruments"],["intro","Mission flyovers"],["tips","Field tips"],["vibration","Controller rumble"],["music","Music"],["sound","Effects"],["radio","Radio calls"]]:
				add(item[1],item[0],item[2] if item.size()>2 else ("On" if s.prefs[item[0]] else "Off"),item[3] if item.size()>3 else "")
		"pause":
			add("Resume","back")
			add("Settings","settings")
			add("Field manual","guide")
			if not game.sim.v.drill:add("Suspend and return","suspend")
			add("Leave training" if game.sim.v.drill else "Black Box Eject","eject","","Keep XP, blueprints and 70% of credits.")
		"choice":
			if game.sim.v.mode=="hold":
				add("Build a turret",0)
				add("Lay a minefield",1)
				add("Deploy a landing pad",2)
			else:
				add("Improve firepower",0,"+20%")
				add("Increase cooling",1)
				add("Repair hull",2,"+45%")
				add("Extract",3)
		"result":
			var battle=game.sim.v
			if battle.drill:add("Campaign","map")
			elif battle.id==15:add("New gauntlet",15)
			else:add("Black Sites" if battle.id>=16 else "War map","next")
			if not battle.drill:add("Retry",battle.id)
			if battle.id in [0,5,10] and not battle.drill and battle.end=="won":add("Black Sites","sites")
			if battle.id>=16:add("Research","research")
			add("Strike bay","bay")
			add("Main menu","home")
		"confirm","quit":
			add("Cancel","back")
			add("Quit game" if page=="quit" else ("Eject now" if requested==-2 else "Replace suspended sortie"),"yes")
	cursor=clampi(cursor,0,maxi(0,rows.size()-1))
	refresh=true
	update_bay()

func update_bay():
	if page in ["bay","roster","master","parts","research"]:
		var id=s.bay[slot]
		if page=="roster" and (cursor<7 or cursor in s.owned):id=cursor
		if page=="research":id=7+tab
		var classified=page=="research" and id not in s.owned
		var key=str(id)+str(s.kits[id])+str(classified)
		if game.preview!=key:
			game.arena.showroom(id,s.kits[id],classified)
			game.preview=key
	elif game.preview!="":
		game.arena.clear()
		game.preview=""

func change_setting(key,step=1):
	var options={"layout":2,"quality":3,"deadzone":4}
	if key in options:s.prefs[key]=posmod(s.prefs[key]+step,options[key])
	else:s.prefs[key]=not s.prefs[key]
	game.preferences()
	bank.checkpoint(game.sim if game.sim and game.sim.v.end=="" else null)
	rebuild()

func depart(id):
	if id>=0 and not bank.unlocked(id):note("Complete the highlighted requirements first");return
	if bank.suspended and id>=0:
		requested=id
		go("confirm")
		return
	game.deploy(id,slot,contract_flags)

func activate():
	var a=rows[cursor].action
	match page:
		"home","pause","result":
			match a:
				"back":back()
				"home":home()
				"continue":game.restore()
				"suspend":bank.checkpoint(game.sim);home()
				"eject":
					if game.sim.v.drill:home()
					else:requested=-2;go("confirm")
				"map","sites","next":
					var n=next_map(a=="sites")
					if a=="next":
						var prev=game.sim.v.id
						n=prev if game.sim.v.end!="won" else next_map(prev>=16)
					if page=="result":home()
					open_map(n,true)
				"training":depart(-1)
				"research","bay","settings","guide","pilot","tide":
					var branch=game.sim.v.f if game.sim else 0
					if page=="result":home()
					go(a,0,branch if a=="research" else 0)
				_:depart(a)
		"map","sites","tide":depart(a)
		"settings":change_setting(a)
		"guide":cursor=(cursor+1)%rows.size()
		"bay","master":
			if a is Array:kind=a[0];mount_index=a[1];go("parts")
			elif a=="paint":
				var current=s.kits[s.bay[slot]]
				current.paint=(current.paint+1)%mini(5,1+floori(bank.marks()/3.))
				if bank.marks()<3:note("Win three medals for a new finish")
				bank.checkpoint()
			else:go(a,s.bay[slot] if a=="roster" else 0)
		"roster","parts":
			var text=bank.chassis(slot,a) if page=="roster" else bank.equip(s.bay[slot],kind,mount_index,a)
			if text:note(text)
			elif page=="roster" or kind!="mods":back()
		"research":note(bank.study(a))
		"pilot":
			if a=="reset":s.trees=[0,0,0]
			elif s.trees[a]<4 and floori(s.xp/370.)>s.trees.reduce(func(x,y):return x+y):s.trees[a]+=1
			else:note("Earn a point every 370 XP")
			bank.checkpoint()
		"contracts":
			if a=="back":back()
			elif a in contract_flags:contract_flags.erase(a)
			else:contract_flags.append(a)
		"confirm","quit":
			if a=="back":back()
			elif page=="quit":game.shutdown()
			elif requested==-2:game.sim.finish(false,"Emergency eject");game.result()
			else:game.deploy(requested,slot,contract_flags)
		"choice":game.wave_choice(a)
	rebuild()

func navigate(dt):
	if message_time>0:
		message_time-=dt
		if message_time<=0:refresh=true
	var input=pad.pressed
	var dir=pad.menu_direction(dt)
	if input or dir:
		game.sounds.play("ui")
		refresh=true
	if input.has("back") or (input.has("pause") and page=="pause"):back()
	elif input.has("accept") or (input.has("pause") and page=="home"):activate()
	elif page in ["map","sites","tide"] and input.has("hack"):
		slot=(slot+1)%3
	elif page in ["map","sites","tide"] and input.has("swap"):
		if selected_id() in s.wins:go("contracts")
		else:note("Contracts open on a cleared sector")
	elif page=="home" and (abs(dir)==2 or input.has("signal")):change_setting("layout")
	elif abs(dir)==1:
		cursor=posmod(cursor+dir,rows.size())
		update_bay()
	elif abs(dir)==2 or input.has("boost") or input.has("first"):
		var step=1 if dir==2 or input.has("first") else -1
		if page in ["bay","roster"]:
			slot=posmod(slot+step,3)
			cursor=s.bay[slot] if page=="roster" else 0
			rebuild()
		elif captions():
			tab=posmod(tab+step,3)
			cursor=0
			contract_flags.clear()
			rebuild()
		elif page=="settings":change_setting(rows[cursor].action,step)
		elif page=="guide":cursor=posmod(cursor+step,rows.size())
		elif page=="parts":cursor=clampi(cursor+step*5,0,rows.size()-1)
	if refresh:
		refresh=false
		queue_redraw()
