extends RefCounted

static func read(id):
	return JSON.parse_string(FileAccess.get_file_as_string("res://design/"+id+".json"))

static func integers(value):
	if value is Dictionary:
		for k in value:value[k]=integers(value[k])
	elif value is Array:
		for k in value.size():value[k]=integers(value[k])
	elif value is float and value==floor(value):return int(value)
	return value

var book=integers(read("campaign"))

func profile():
	var p=integers(read("profile"))
	p.prefs.quality=0
	p.prefs.deadzone=1
	p.prefs.large=true
	p.prefs.vibration=false
	p.prefs.snap=true
	p.prefs.aim_fire=false
	return p

static func point(o):
	return Vector2(o.x,o.y)

static func plane(v,h=0.0):
	return Vector3(v.x,h,v.y)

static func clock(t):
	return "%02d:%02d"%[floori(t/60.0),int(t)%60]

static func alternate(hull,index):
	return index!=2 if hull==4 else index%2==1
