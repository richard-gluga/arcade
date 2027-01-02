extends "res://scripts/catalog.gd"
# The campaign and the suspended sortie advance together. Keep a previous
# generation on disk, so a device reset between writes retains a valid pilot.
var filename="user://pilot.json"
var s=profile()
var suspended={}
var save_error=false

func load_pilot():
	for path in [filename,filename+".bak"]:
		if not FileAccess.file_exists(path):continue
		var saved=JSON.parse_string(FileAccess.get_file_as_string(path))
		if not saved is Dictionary or saved.get("version")!=1:continue
		var pilot=integers(saved.get("pilot"))
		if not valid(pilot):continue
		pilot.prefs.merge(profile().prefs)
		s=pilot
		if saved.get("resume","") is String and not saved.get("resume","").is_empty():
			# Variant serialization preserves Vector2 values and the RNG state.
			# Object deserialization is disabled for all local data.
			var state=Marshalls.base64_to_variant(saved.resume,false)
			if state is Dictionary and state.get("id",-1) in range(25) and state.has_all(["units","loadout","zone","hull","random_state","slot"]) and state.units is Array and state.units.size()>0 and state.hull in range(10) and state.zone in range(27) and state.slot in range(3) and state.get("end","")=="":suspended=state
		return

func valid(pilot):
	if not pilot is Dictionary or not pilot.has_all(profile().keys()):return false
	if not pilot.prefs is Dictionary or not pilot.kits is Array or pilot.kits.size()!=10:return false
	if not pilot.bay is Array or pilot.bay.size()!=3 or pilot.maps.size()!=25:return false
	if pilot.mastery.size()!=17 or pilot.mods.size()!=17 or pilot.trees.size()!=3:return false
	for id in pilot.bay:
		if id not in range(10) or id not in pilot.owned:return false
	for i in 10:
		var kit=pilot.kits[i]
		if not kit is Dictionary or not kit.has_all(["guns","active","parts","paint"]):return false
		if kit.parts.size()!=3 or kit.active.size()!=2 or kit.paint not in range(5):return false
		for n in kit.parts:
			if n not in range(12):return false
		for n in kit.active:
			if n not in range(11):return false
		if not fits(i,kit):return false
	return pilot.credits>=0 and pilot.xp>=0 and pilot.plans>=0

func checkpoint(sortie=null):
	if sortie and not sortie.v.drill and not sortie.v.end:suspended=sortie.snapshot()
	s.rev+=1
	var save={"version":1,"pilot":s,"resume":"" if suspended.is_empty() else Marshalls.variant_to_base64(suspended,false)}
	var file=FileAccess.open(filename+".tmp",FileAccess.WRITE)
	save_error=true
	if not file:return
	file.store_string(JSON.stringify(save))
	file.flush()
	var ok=file.get_error()==OK
	file.close()
	if not ok:return
	if FileAccess.file_exists(filename):
		var prior=FileAccess.get_file_as_bytes(filename)
		var backup=FileAccess.open(filename+".bak.tmp",FileAccess.WRITE)
		if backup:
			backup.store_buffer(prior)
			backup.flush()
			backup.close()
			DirAccess.rename_absolute(filename+".bak.tmp",filename+".bak")
	save_error=DirAccess.rename_absolute(filename+".tmp",filename)!=OK

func unlocked(id):
	if id==0 or id==15 or id in s.wins:return true
	if id<15:
		if id%5==3:return (id-1 in s.wins or id-2 in s.wins)
		return (id-2 if id%5==2 else id-1) in s.wins
	var f=floori((id-16)/3.)
	var start=16+f*3
	if id==start:return f*5 in s.wins or (f>0 and start-1 in s.wins)
	if id==start+1:return start in s.wins
	return start in s.wins and start+1 in s.wins and f in s.ciphers

func marks():
	var count=0
	for map in s.maps:count+=map.medals.size()
	return count

func ready(i):
	return 18 in s.wins and 21 in s.wins and 24 in s.wins if i==6 else book.projects[i].requires in s.wins

func price(n):
	return ceili(n*.5) if s.trees[2]==4 else n

func study(i):
	var item=book.projects[i]
	if not ready(i):return "Complete the assignment first"
	if i not in s.research:
		var bp=price(item.cost)
		if s.plans<bp:return "Need %d blueprints"%bp
		s.plans-=bp
		s.research.append(i)
		if item.has("weapon"):grant(s.gear,item.weapon)
	if not item.has("weapon"):s.protocol=-1 if s.protocol==i else i
	checkpoint()
	return item.name+(" ready to mount" if item.has("weapon") else (" active" if s.protocol==i else " offline"))

func grant(array,item):
	if item not in array:array.append(item)

func chassis(slot,id):
	var hull=book.hulls[id]
	if id not in s.owned:
		if id>=7:return "Recover the prototype at a Black Site"
		if hull.price>s.credits:return "Insufficient credits"
		s.credits-=hull.price
		s.owned.append(id)
		for weapon in hull.guns:grant(s.gear,weapon)
	var prior=s.bay.find(id)
	if prior>=0:s.bay[prior]=s.bay[slot]
	s.bay[slot]=id
	checkpoint()
	return ""

func sockets(id,kit):
	var slots=book.hulls[id].slots
	if kit.parts[2]==9:
		var pos=slots.find("L")
		if pos>=0:slots=slots.substr(0,pos)+"M"+slots.substr(pos+1)
	if kit.parts[2]==10:slots+="U"
	return slots

func budget(id,kit):
	var h=book.hulls[id]
	var result=[[0,h.mass],[0,h.power],[0,h.thermal]]
	for w in kit.guns:
		if w<0:continue
		for i in 3:result[i][0]+=book.weapons[w][["weight","draw","heat"][i]]
	for n in kit.parts:
		for i in 3:result[i][0]+=book.modules[n][i+2]
	return result

func fits(id,kit):
	var slots=sockets(id,kit)
	if kit.guns.size()!=slots.length() or kit.guns[0]<0:return false
	for j in kit.guns.size():
		var w=kit.guns[j]
		if w<-1 or w>=17 or (w>=0 and slots[j] not in book.weapons[w].slot):return false
	for pair in budget(id,kit):
		if pair[0]>pair[1]:return false
	return kit.active[0]!=kit.active[1]

func rank(w):
	return mini(10,1+floori(sqrt(s.mastery[w]/75.)))

func candidate(id,kind,index,item):
	var kit=s.kits[id].duplicate(true)
	kit[kind][index]=item
	if kind=="parts":
		var slots=sockets(id,kit)
		var new_guns=[]
		for i in slots.length():
			var gun=kit.guns[i] if i<kit.guns.size() else -1
			new_guns.append(gun if gun>=0 and slots[i] in book.weapons[gun].slot else -1)
		kit.guns=new_guns
	return kit

func cost(kind,item):
	if kind=="guns" and item>=0 and item not in s.gear:return [-1,0] if item>=12 else [280,price(2) if item>3 else 0]
	if kind=="parts" and item not in s.parts:return [160,price(1)]
	return [0,0]

func equip(id,kind,index,item):
	if kind=="mods":
		var list=s.mods[index]
		var count=2 if rank(index)>=7 else (1 if rank(index)>=3 else 0)
		if item in list:list.erase(item)
		elif list.size()>=count:return "Mod slots open at ranks 3 and 7"
		else:list.append(item)
	else:
		var offer=cost(kind,item)
		var kit=candidate(id,kind,index,item)
		if offer[0]<0:return "Develop in Research" if item>=14 else "Defeat an ace or boss"
		if not fits(id,kit):return "Check slots, abilities and budgets"
		if offer[0]>s.credits or offer[1]>s.plans:return "Insufficient credits or blueprints"
		s.credits-=offer[0]
		s.plans-=offer[1]
		if kind=="guns" and item>=0:grant(s.gear,item)
		if kind=="parts":grant(s.parts,item)
		s.kits[id]=kit
	checkpoint()
	return ""

func settle(sim):
	var v=sim.v
	if v.finished:return v.report
	var won=v.end=="won"
	var report={"credits":0,"xp":0,"plans":0,"rewards":[],"score":0,"medals":[]}
	v.report=report
	v.finished=true
	if v.drill:return report
	suspended={}
	var map=s.maps[v.id]
	var multiplier=1.+(v.wave-1)*.25 if v.id==15 else 1.
	for modifier in v.contracts:multiplier+=book.factors[modifier]
	var first=won and v.id not in s.wins
	var fresh=0
	if won:
		if v.id!=15:grant(s.wins,v.id)
		for i in 3:
			if [v.time<=book.par[v.id],v.hacks>=2,v.light_only][i]:
				report.medals.append(i)
				if i not in map.medals:fresh+=1;map.medals.append(i)
		if not map.best or map.best>v.time:map.best=ceili(v.time)
	if v.cipher and v.f not in s.ciphers:
		s.ciphers.append(v.f)
		report.rewards.append("Vault cipher recovered")
	if first and v.mode=="recover":
		var hull=7+v.f
		grant(s.owned,hull)
		for gun in book.hulls[hull].guns:grant(s.gear,gun)
		report.rewards.append(book.hulls[hull].name+" unlocked in Strike bay")
		if ready(6):report.rewards.append("Phoenix available in Research")
	elif first and v.id>=16:
		report.rewards.append("Research available   /   "+book.projects[v.f*2+(v.id-16)%3].name)
	elif first and v.id in [0,5,10]:report.rewards.append("New Black Sites assignment")
	for item in v.loot:
		if item not in s.gear:report.rewards.append(book.weapons[item].name+" recovered")
		grant(s.gear,item)
	for key in v.seen:grant(map.seen,key)
	for j in 17:s.mastery[j]+=v.usage[j]
	report.credits=roundi((v.cash*(1. if won else .7)+(400 if won else 0))*multiplier)
	report.plans=ceili((v.plans+int(won)+fresh+(2 if first and v.id>=16 else 0))*multiplier)
	report.xp=v.xp
	report.score=roundi((report.credits+v.xp+report.plans*250+(maxf(0,600-v.time)*3 if won else 0))*multiplier)
	s.records.highScore=maxi(s.records.highScore,report.score)
	s.credits+=report.credits
	s.xp+=v.xp
	s.plans+=report.plans
	var favorite=v.usage.find(v.usage.max())
	s.history.push_front([v.f]+v.history+[favorite])
	if s.history.size()>3:s.history.pop_back()
	if sim.ref("ace")>=0 and not sim.hidden(sim.unit("ace")):s.aces[v.f]=15 if sim.unit("ace").hp<=0 else favorite+1+(2 if favorite>=14 else 0)
	checkpoint()
	return report
