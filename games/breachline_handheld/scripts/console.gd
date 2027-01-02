extends "res://scripts/menu.gd"
const TITAN=Color("051116ef")
const FAINT=Color("142e3b")
const RIM=Color("38565e")

func box(x,y,w,h,color,border=false):
	draw_rect(Rect2(x,y,w,h),color)
	if border:draw_rect(Rect2(x,y,w,h),RIM,false,1.5)

func text(x,y,t,px=26,color=WHITE,font=Narrow,align=0,cap=0):
	t=str(t)
	var length=font.get_string_size(t,0,-1,px).x
	if cap>0 and length>cap:
		px=maxi(17,floori(px*cap/length))
		length=font.get_string_size(t,0,-1,px).x
	draw_string(font,Vector2(x-align*length*.5,y),t,0,-1,px,color)

func paragraph(x,y,w,source,px=26,col=WHITE,maxlines=6):
	var words=source.split(" ")
	var line=""
	var count=0
	for word in words:
		var next=line+" "+word if line else word
		if Body.get_string_size(next,0,-1,px).x>w and line:
			text(x,y,line,px,col,Body)
			y+=px*1.32
			count+=1
			if count>=maxlines:return
			line=word
		else:line=next
	text(x,y,line,px,col,Body)

func emblem(x,y,k):
	for i in 3:
		var p=Vector2(x,y+i*k*.36)
		var pts=PackedVector2Array()
		for d in [Vector2(-.58,-.27),Vector2.ZERO,Vector2(.58,-.27),Vector2(.58,0),Vector2(0,.27),Vector2(-.58,0)]:
			pts.append(p+d*k)
		draw_colored_polygon(pts,GOLD if i==0 else (CYAN if i==1 else WHITE))

func heading():
	box(0,0,width,105,TITAN)
	box(0,105,width,2,RIM)
	emblem(67,43,34)
	text(112,73,TITLES.get(page,"Breachline").to_upper(),51,WHITE,Type)
	text(width-48,67,"%d CR     /     %d BP     /     %d XP"%[s.credits,s.plans,s.xp],26,GOLD,Type,2)

func footer():
	box(0,height-74,width,74,TITAN)
	box(0,height-75,width,1,RIM)
	var accept="Select"
	var extra=""
	match page:
		"home":extra="Left / Right   "+layout_option()+" labels"
		"map","sites","tide":
			accept="Deploy"
			extra=pad.label("hack")+"   First hull      "+pad.label("swap")+"   Contracts"
		"roster","parts":accept="Equip"
		"guide":accept="Next"
		"research":accept="Develop / Equip"
		"settings":accept="Change"
	if captions():extra="L1 / R1   Switch     "+extra if not pad.keyboard else "Left / Right   Switch     "+extra
	text(47,height-28,pad.label("accept")+"   "+accept,25,GOLD,Type)
	if page!="choice":text(300,height-28,pad.label("back")+"   "+("Quit" if page=="home" else "Back"),24,WHITE,Type)
	text(width-48,height-28,extra,23,STEEL,Narrow,2,width-504)
	if bank.save_error or message_time>0:
		box(width*.5-310,height-156,620,62,DEEP,true)
		text(width*.5,height-115,"Save failed   /   Check device storage" if bank.save_error else message,26,RED if bank.save_error else GOLD,Type,1,588)

func tabs():
	var options=captions()
	if options.is_empty():return
	var span=(width-96.)/3.
	for i in 3:
		var selected=i==(slot if page in ["bay","roster"] else tab)
		var x=48+span*i
		box(x,134,span-8,65,Color("463723") if selected else PANEL,true)
		if selected:box(x,194,span-8,5,GOLD)
		text(x+span*.5,176,options[i].to_upper(),28,GOLD if selected else STEEL,Type,1,span-28)

func listing(x,y,w,total,limit=8):
	var step=minf(78.,total/mini(limit,rows.size()))
	var start=clampi(cursor-floori(limit*.5),0,maxi(0,rows.size()-limit))
	for i in range(start,mini(rows.size(),start+limit)):
		var row=rows[i]
		var yy=y+(i-start)*step
		var selected=i==cursor
		var c=DEEP if selected else (STEEL if row.lock else WHITE)
		box(x,yy,w,step-6,GOLD if selected else Color("0e232de8"),not selected)
		if selected:box(x+4,yy+6,4,step-18,Color("ffdc86"))
		var status_w=minf(183.,Narrow.get_string_size(row.stat,0,-1,23).x+22) if row.stat else 0.
		text(x+24,yy+step*.5+6,row.title,29 if step>56 else 26,c,Type,0,w-47-status_w)
		if row.stat:text(x+w-20,yy+step*.5+5,row.stat,23,c if selected else (STEEL if row.lock else CYAN),Narrow,2,165)
		row_boxes.append([Rect2(x,yy,w,step-6),i])
	if rows.size()>limit:
		box(x+w+6,y,4,limit*step-6,LINE)
		box(x+w+6,y+start*step*limit/rows.size(),4,limit*step*limit/rows.size()-6,CYAN)

func title_screen():
	var scale_factor=maxf(width/KEYART.get_width(),height/KEYART.get_height())
	var extent=KEYART.get_size()*scale_factor
	draw_texture_rect(KEYART,Rect2(Vector2(width-extent.x,height-extent.y)*.5,extent),false)
	for i in 80:
		box(i*width/80.,0,width/80.+1,height,Color(.011,.045,.063,.92*(1.-smoothstep(.035,.64,i/80.))))
	box(0,0,width,7,GOLD)
	emblem(77,53,30)
	text(110,76,"OPEN SLOP ARCADE      /      HANDHELD",21,GOLD,Type)
	draw_set_transform_matrix(Transform2D(Vector2.RIGHT,Vector2(-.102,1),Vector2(43,179)))
	text(0,4,"BREACHLINE",112,Color("050d12"),Type)
	text(0,0,"BREACHLINE",112,WHITE,Type)
	draw_set_transform(Vector2.ZERO)
	listing(53,221,463,height-328,10)
	box(width-402,height-154,351,51,Color("081a20d9"))
	text(width-73,height-119,"PERSONAL BEST    /    %07d"%s.records.highScore,23,GOLD,Type,2)

func map_screen():
	var id=selected_id()
	var mission=book.missions[id]
	var site=id>=16
	var x=width*.435
	var wide=width-x-48
	var open=bank.unlocked(id)
	var top=225 if page!="tide" else 150
	var secret=site and (id-16)%3==2 and not open
	if page!="tide":tabs()
	listing(48,top,x-74,395,5)
	var y=top+([3,5,1][0 if site else (2 if page=="tide" else 1)])*78+20
	var f=mission.f
	if site:
		text(50,y+10,("CIPHER SECURED" if tab in s.ciphers else "CIPHER MISSING"),22,CYAN if tab in s.ciphers else GOLD,Type)
		paragraph(50,y+48,x-89,("Clear both assignments and recover one cipher." if (id-16)%3==2 else mission.clue+" Drive over the violet case.") if tab not in s.ciphers else "Both assignments must be clear to open the vault.",23,STEEL,4)
	elif page=="map":
		text(50,y+8,book.factions[tab][0].to_upper(),22,GOLD,Type)
		paragraph(50,y+45,x-89,book.factions[tab][4],22,STEEL,3)
	else:
		text(50,y+12,"ENDLESS GAUNTLET",23,GOLD,Type)
		paragraph(50,y+58,x-90,"Fight through all three theaters. Upgrade between waves or extract to bank your rewards. Damage follows each vehicle.",25,STEEL)
	box(48,height-174,x-75,73,PANEL,true)
	text(69,height-128,"FIRST HULL",20,STEEL,Type)
	text(x-49,height-127,book.hulls[s.bay[slot]].name,29,CYAN,Type,2)
	box(x,top,wide,height-99-top,PANEL,true)
	var left=x+30
	text(left,top+40,"CLASSIFIED" if secret else mission.type.to_upper(),22,GOLD,Type)
	text(left,top+104,"Encrypted signal" if secret else mission.name,56,WHITE,Type,0,wide-55)
	if not secret:
		if not texture_cache.has(id):
			if texture_cache.size()>2:texture_cache.clear()
			texture_cache[id]=[load("res://art/ground_%d.webp"%id),Data.read("zone_%d"%id)]
		var zone=texture_cache[id][1]
		var rect=Rect2(left,top+127,wide-61,148)
		draw_texture_rect_region(texture_cache[id][0],rect,Rect2(300,589,936,148*936/rect.size.x),Color(.47,.58,.62))
		box(left,top+127,wide-61,148,Color("071c24af"))
		var center=rect.get_center()-Vector2(56,56)*1.22
		for road in zone.roads:
			var mid=center+Vector2(road[0],road[1])*1.22
			var axis=Vector2.from_angle(road[4])*road[2]*.61
			draw_line(mid-axis,mid+axis,Color("8aa7acbb"),3,true)
		for obj in zone.units:
			if obj.kind=="cliff":draw_circle(center+Data.point(obj)*1.22,obj.r*.85,Color("182b2e"))
		var drop=center+Data.point(zone.start)*1.22
		draw_circle(drop,6,CYAN)
		draw_arc(drop,10,0,TAU,28,CYAN,2,true)
		text(left+18,top+171,"DROP",21,CYAN,Type)
		text(left+18,top+203,"%02d   /   %02d"%[zone.start.x,zone.start.y],22,WHITE,Type)
		for pad_site in zone.pads:
			var marker=center+Data.point(pad_site)*1.22
			box(marker.x-3,marker.y-3,6,6,WHITE)
		text(rect.end.x-20,top+235,"PADS   %02d"%zone.pads.size(),21,WHITE,Type,2)
		paragraph(left,top+314,wide-62,mission.brief,24,WHITE,4)
		if open:
			paragraph(left,top+467,wide-62,book.dispatches[id][0],22,STEEL,3)
			text(left,height-130,"PAR  %d s      /      %d OF 3 MEDALS"%[book.par[id],s.maps[id].medals.size()],22,GOLD,Type)
	if not open:
		var hint="Clear an adjacent sector."
		if site:
			var j=(id-16)%3
			hint=["Clear "+book.missions[tab*5].name+(" or recover the previous prototype." if tab else "."),"Complete the first assignment.","Complete both assignments and recover one cipher."][j]
		paragraph(left,top+(161 if secret else 470),wide-70,hint,25,GOLD)

func workshop():
	tabs()
	var id=s.bay[slot]
	if page=="roster" and (cursor<7 or cursor in s.owned):id=cursor
	if page=="research":id=7+tab
	var h=book.hulls[id]
	var left=width*.557
	var y=220 if captions() else 146
	var area=width-left-48
	box(left-17,y-12,area+34,height-y-88,TITAN,true)
	listing(left,y,area,height-y-300,9 if page!="research" else 3)
	var desc=rows[cursor].desc
	if page=="research":
		var name=book.hulls[7+tab].name if 7+tab in s.owned else "Prototype 0%d"%(1+tab)
		text(left,y+298,name,38,GOLD,Type)
		paragraph(left,y+346,area-24,("Recovered. Fit in Strike bay." if 7+tab in s.owned else "Recover the classified chassis in "+book.branches[tab]+".")+" One protocol covers the whole bay.",23,STEEL,4)
	paragraph(left,height-264,area-12,desc,23,WHITE,5)
	box(42,y,376,85,TITAN)
	text(62,y+31,h.role.to_upper(),19,CYAN,Type)
	text(62,y+70,h.name if page!="research" or id in s.owned else "Classified",40,WHITE,Type)
	box(42,height-252,left-105,150,TITAN,true)
	if page=="research":
		text(67,height-206,"FIELD ENGINEERING",22,GOLD,Type)
		text(67,height-156,"%d of 7 projects developed"%s.research.size(),32,WHITE,Type)
		return
	var values=bank.budget(id,s.kits[id])
	for j in 3:
		var n=values[j]
		var y2=height-213+j*43
		text(61,y2,["WEIGHT","REACTOR","THERMAL"][j],19,STEEL,Type)
		box(185,y2-14,left-357,10,LINE)
		box(185,y2-14,(left-357)*n[0]/n[1],10,CYAN)
		text(left-82,y2,"%d / %d"%n,22,WHITE,Type,2)

func display_info():
	var x=width*.49
	var y=164
	listing(48,y,x-86,height-292,10)
	var span=width-x-56
	box(x,y,span,height-y-123,PANEL,true)
	var c=rows[cursor]
	var title=c.title
	var info=c.desc
	var header="FIELD INTELLIGENCE"
	var detail=""
	match page:
		"settings","guide":
			header="CONTROLS   /   "+layout_option().to_upper()
			if not info:info="Press "+pad.label("accept")+" to switch this setting."
			detail="{fire}    Primary fire        {alt}    Secondary\n{boost}    Boost        {first}    Ability 1        {second}    Ability 2\n{hack}    Hack       {swap}    Swap hull       {auto}    Auto fire\n{signal}    Convoy       {pause}    Pause"
		"pilot":
			header="%d AVAILABLE POINTS"%(floori(s.xp/370.)-s.trees.reduce(func(a,b):return a+b))
			if cursor<3:
				for j in 4:detail+=("%02d    "%(j+1))+book.trees[cursor][j+1]+("    /    Active" if s.trees[cursor]>j else "")+"\n"
			else:detail="%d / 24 sectors   •   %d medals"%[s.wins.size(),bank.marks()]
		"pause":
			var v=game.sim.v
			header=book.missions[v.id].name.to_upper()
			title=v.order
			info=prompt(v.detail)
			detail="Hull   %d HP        %s\n%s\n\n%s"%[game.sim.p.hp,Data.clock(v.time),game.performance(),c.desc]
		"contracts":header="OPTIONAL   /   STACKABLE"
		"confirm","quit":
			header="COMMAND"
			title=rows[1].title
			info="Campaign progress is saved." if page=="quit" else ("Keep all XP and blueprints, plus 70% of salvaged credits." if requested==-2 else "Your current battle will be replaced. Banked progression and research stay with this pilot.")
		"choice":
			title="Wave %02d secured"%game.sim.v.wave
			info="Choose a field upgrade before the next wave."
		"result":
			var v=game.sim.v
			var result=v.report
			var won=v.end=="won"
			header=book.missions[v.id].name.to_upper()+"   /   "+Data.clock(v.time)
			title="Sector clear" if won else "Black Box saved"
			info=book.dispatches[v.id][1] if won else v.reason+". XP, blueprints and 70% of salvage retained."
			detail="%d POINTS      /      %d MEDALS\n+%d CR     +%d XP     +%d BP\n"%[result.score,result.medals.size(),result.credits,result.xp,result.plans]+"\n".join(result.rewards)
			if v.drill:title="Cleared for duty";info="All eight exercises complete.";detail="Training keeps the campaign record intact."
	text(x+32,y+57,header,22,GOLD,Type,0,span-67)
	text(x+32,y+135,title,48,WHITE,Type,0,span-67)
	paragraph(x+32,y+193,span-72,info,25,WHITE,6)
	for line in prompt(detail).split("\n"):
		text(x+32,y+439,line,24,CYAN,Narrow,0,span-63)
		y+=43

func _draw():
	if page=="play" or not game:return
	width=size.x
	height=size.y
	row_boxes.clear()
	if page=="home":title_screen()
	else:
		if game.preview=="":
			if not game.sim:
				draw_texture_rect(KEYART,Rect2(Vector2.ZERO,size),false)
			box(0,0,width,height,Color("051016de"))
		heading()
		if page in ["map","sites","tide"]:map_screen()
		elif page in ["bay","roster","parts","master","research"]:workshop()
		else:display_info()
	footer()
