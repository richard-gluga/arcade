extends SceneTree
const Race = preload("res://scripts/race.gd")
func _initialize():
	var r := Race.new()
	for driver in Race.Drivers.ALL:
		for chassis in Race.Vehicles.STARTERS:
			var lineup: String = driver.id+" "+chassis.id
			for id in [4,9,14,19,24]:
				r.reset(driver,chassis,{"engine":2,"tires":2,"armor":2,"rockets":2,"nitro":2},id)
				r.countdown = 0
				for step in 12000:
					r.tick({},true)
					if r.cars[0].finish>0 and r.cars[1].finish>0: break
				lineup+="  #%d %+.1fs"%[r.rank_of(r.cars[0]),r.cars[1].finish-r.cars[0].finish]
			print(lineup)
	quit()
