extends RefCounted

# Wrap only at word boundaries. Both voices fit without scrolling.
func line_breaks(text: String,font: Font,px: int,width: float) -> Array:
	var lines: Array=[]
	var row:=""
	for word in text.split(" "):
		var next:=row+" "+word if row!="" else word
		if row!="" and font.get_string_size(next,HORIZONTAL_ALIGNMENT_LEFT,-1,px).x>width:
			lines.append(row)
			row=word
		else: row=next
	lines.append(row)
	return lines

var last_text:=""
var wrapped: Array=[]
func on_air(h):
	var f=h.f
	var radio=f.story
	if h.world.traffic.visible and h.world.traffic.ferry.visible and not f.local_threat() and not f.lesson.phase and f.work<0:
		var ship: Vector3=h.world.traffic.ferry.position
		if f.pos.distance_to(ship)<670. and not h.cam.is_position_behind(ship):
			var p: Vector2=h.cam.unproject_position(ship)
			if absf(p.x-h.mid.x)<522. and absf(p.y-h.mid.y)<231. and p.distance_to(h.mid)>112.:
				h.label("PORCHLIGHT",p-Vector2(0,43),22,h.CYAN,1)
	if radio.live.is_empty(): return
	var call: Array=radio.CALLS[radio.live]
	var i:=2 if radio.elapsed<radio.BEAT else 4
	if last_text!=call[i+1]:
		last_text=call[i+1]
		wrapped=line_breaks(last_text,h.BODY,24,592.)
	var x: float=h.mid.x-289.
	var height:=94+30*(wrapped.size()-1)
	var tint: Color=h.CYAN if i==2 else h.GOLD
	h.panel(x,24,634,height)
	h.label(call[i].to_upper(),Vector2(x+22,58),27,tint)
	h.label(h.key("ESC  /  V","START  /  SELECT")+"    Radio",Vector2(x+612,57),22,h.MUTED,2)
	if radio.live in radio.KNOCKS:
		for j in 4:
			var t: float=f.lesson.KNOCKS[j] if j<3 else radio.BEAT
			var lit: bool=radio.elapsed>=t
			var p:=Vector2(x+299+22*j,49.)
			if lit: h.light(p,22.,tint)
			h.draw_circle(p,5.,tint if lit else h.MUTED,lit,2. if not lit else -1.,true)
	for j in wrapped.size(): h.label(wrapped[j],Vector2(x+21,96+j*30),24,h.PALE,0,h.BODY)
	var progress: float=fmod(radio.elapsed,radio.BEAT)/radio.BEAT
	h.draw_rect(Rect2(x+19,20+height,596.*progress,3),tint)

func shortcut(h) -> String:
	var s=h.f.story
	if s.history.is_empty() or h.f.lesson.phase: return ""
	var key: String=h.key("V","SELECT")+"    Radio"
	if h.game.mode=="dock" and s.base=="" and "ferry" in s.history and "home" not in s.unread:
		return key+"    /    Assign Porchlight"
	if s.unread.size(): key+="    /    %d new"%s.unread.size()
	return key

func dock(h):
	var text:=shortcut(h)
	if text.is_empty(): return
	var x: float=h.mid.x+563
	h.panel(x-478,76,490,94)
	h.label(text,Vector2(x-11,116),27,h.GOLD,2)
	var s=h.f.story
	var last: String=s.unread.back() if s.unread.size() else s.history.back()
	if s.base=="" and "ferry" in s.history: last="home" if "home" in s.unread else "ferry"
	h.label(s.CALLS[last][0],Vector2(x-11,149),23,h.CYAN,2)

func archive(h):
	var g=h.game
	var s=h.f.story
	var key: String=s.history[g.cursor]
	var call: Array=s.CALLS[key]
	var x: float=h.mid.x-588.
	var n: int=s.history.size()
	var index: int=n-g.cursor-1
	var first:=clampi(index-3,0,maxi(0,n-8))
	h.panel(x,44,1176,101)
	h.label("OPEN CHANNEL",Vector2(x+25,111),49)
	h.label("%02d RECORDED     /     %02d NEW"%[n,s.unread.size()],Vector2(x+1149,105),27,h.CYAN,2)
	h.panel(x,165,416,661)
	h.label("RADIO LOG",Vector2(x+22,220),32,h.GOLD)
	h.label("%02d / %02d"%[index+1,n],Vector2(x+390,219),25,h.MUTED,2)
	for j in mini(n,8):
		var id: String=s.history[n-first-j-1]
		var pos:=Vector2(x+20,250+j*68)
		h.entry(pos,377,s.CALLS[id][0],"",id==key)
		if id in s.unread: h.draw_rect(Rect2(pos.x,pos.y+5,5,45),h.CYAN)
	var at:=x+440.
	h.panel(at,458,736,368)
	h.label(call[0].to_upper(),Vector2(at+23,510),36,h.GOLD)
	for j in 2:
		var y:=553.+98.*j
		h.label(call[2+j*2].to_upper(),Vector2(at+24,y),25,h.CYAN if j==0 else h.GOLD)
		var lines:=line_breaks(call[3+j*2],h.BODY,26,692.)
		for k in lines.size(): h.label(lines[k],Vector2(at+23,y+34.+k*31.),26,h.PALE,0,h.BODY)
	for i in 3:
		var rise:=6.+9.*(1.+sin(g.world.preview_time*4.-i*1.1))
		h.draw_rect(Rect2(at+654.+i*15.,494.-rise*.5,7.,rise),h.CYAN)
	if key=="ferry":
		for i in 2:
			var port: String=["Vesper Port","Lumen Quay"][i]
			var active: bool=s.base==["vesper","lumen"][i]
			h.entry(Vector2(at+22+350*i,747),337,port,"ON DUTY" if active else "",g.berth==i)
	else:
		h.label(h.key("ENTER","SOUTH")+"    Next call",Vector2(at+25,785),26,h.CYAN)
		if "ferry" in s.history:
			h.label(h.key("T","NORTH")+"    Assign Porchlight",Vector2(at+708,785),25,h.GOLD,2)
	h.panel(x,850,1176,66)
	h.label(h.key("UP / DOWN","PAD UP / DOWN")+"    Browse",Vector2(x+23,893),25,h.PALE)
	var nav: String=h.key("LEFT / RIGHT","PAD L / R")+"    Page"
	if key=="ferry": nav=h.key("LEFT / RIGHT","PAD L / R")+"    Port      "+h.key("ENTER","SOUTH")+"    Send"
	h.label(nav,Vector2(x+594,893),25,h.GOLD,1)
	h.label(h.key("C","EAST")+"    Back",Vector2(x+1148,893),25,h.CYAN,2)
