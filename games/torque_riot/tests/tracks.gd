extends SceneTree
const Road = preload("res://scripts/road.gd")
const Tour = preload("res://scripts/tour.gd")
var failed := false

func check(ok: bool, id: int, reason: String):
	if not ok:
		push_error("%s • %s"%[Tour.NAMES[id],reason])
		failed = true

func _initialize():
	var layouts := []
	for id in Tour.NAMES.size():
		var r := Road.new(id)
		var max_bend := 0.0
		var closest := INF
		var signature := PackedVector2Array()
		for k in 16: signature.append(r.point(r.length*k/16.0).round())
		check(not layouts.has(signature),id,"duplicate course")
		layouts.append(signature)
		for i in range(0,int(r.length),2):
			max_bend = maxf(max_bend,absf(r.bend(i)))
			for j in range(i+44,int(r.length),6):
				if j-i<r.length-44: closest = minf(closest,r.point(i).distance_to(r.point(j)))
		check(max_bend<.075 and closest>31,id,"sharp corner or overlapping roads")
		check(r.hazards.size()==3+id%5 and r.pads.size() in [4,5,6],id,"obstacle or pad count")
		for spot in r.hazards:
			check(spot.x>=58 and spot.x<=r.length-54 and absf(spot.x-r.jump)>=42,id,"grid or jump blocked")
			for pad in r.pads: check(absf(spot.x-pad.x)>=23,id,"pad blocked")
		print("%02d  %dm  R%.1f  gap%.1f  obstacles %d"%[id,roundi(r.length),1/max_bend,closest,r.hazards.size()])
	quit(1 if failed else 0)
