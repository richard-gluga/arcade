extends SceneTree
# On-screen desktop diagnostic. Keep screenshots and the editor out of timing runs.
var game
var frames=[]
var last=0
var index=0
var calls=0

func _initialize():
	boot.call_deferred()

func boot():
	game=load("res://scenes/main.tscn").instantiate()
	game.bank.filename="user://benchmark.json"
	root.add_child(game)
	game.set_process(false)
	game.started=false
	game.bank.s=game.bank.profile()
	game.bank.s.prefs.intro=false
	var start=Time.get_ticks_usec()
	game.deploy(0,0,[])
	print("Scene setup ms ",(Time.get_ticks_usec()-start)/1000.)
	game.started=true

func _process(_delta):
	if not game:return false
	if index<0:
		index+=1
		if index==0:quit()
		return false
	var now=Time.get_ticks_usec()
	if index>=18:
		frames.append((now-last)/1000.)
		calls=maxi(calls,int(Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME)))
	last=now
	if index==0:game.pad.pressed.auto=true
	game.pad.axes={0:.6,1:-.8}
	game._process(1./60)
	index+=1
	if frames.size()<180:return false
	var missed=0
	var streak=0
	var worst=0
	for t in frames:
		if t>1000./60:
			streak+=1
			missed+=1
			worst=maxi(streak,worst)
		else:streak=0
	frames.sort()
	print("Desktop ",RenderingServer.get_video_adapter_name()," ",game.override," ",root.size)
	print("frames %d mean FPS %.2f median %.2f ms p99 %.2f ms max %.2f ms over 16.67 ms %d consecutive %d peak draws %d"%[frames.size(),frames.size()*1000./frames.reduce(func(x,y):return x+y),frames[90],frames[178],frames.back(),missed,worst,calls])
	game.queue_free()
	index=-12
	return true
