extends RefCounted
# A pilot with full stick resolution. No writes to position, velocity, damage or targets.
static func point(f,offset: Vector3,boost:=false,brake:=false,shoot:=false,slide:=Vector2.ZERO):
	var local: Vector3=f.basis.inverse()*offset
	var dir:=Vector2(atan2(local.x,-local.z),atan2(-local.y,Vector2(local.x,local.z).length()))
	var aim: Vector2=(dir*6.).limit_length()
	if aim.length()>.08: aim=aim.normalized()*sqrt(aim.length())
	f.step(f.STEP,aim,slide,brake,boost,shoot and dir.length()<.057 and f.heat<84.,shoot and f.lock==1 and f.missile_delay<=0)

static func fly(f):
	var op=f.op
	var at: Vector3=f.pos-op.ARENA
	var stage: String=op.stage()
	if stage=="course":
		var delta: Vector3=op.checkpoint()-f.pos
		point(f,delta,delta.length()>135. and delta.z<0)
	elif stage=="pickup":
		var delta: Vector3=op.m.friend-f.pos
		if delta.length()<100: op.interact(f)
		else: point(f,delta,true)
	elif stage=="escape": point(f,Vector3.BACK,true)
	elif stage=="relays":
		var node:Vector3=f.enemies[f.target].p-op.ARENA
		# Line up from the near side and brake inside the opening.
		if at.z>145:
			var target:=Vector3(node.x,0,184)
			if absf(at.x-node.x)<40 and absf(at.y)<24: target.z=102
			elif at.z<220: target.z=284
			var diff:=target-at
			point(f,diff,false,diff.normalized().dot(-f.basis.z)<.64)
		elif absf(at.x-node.x)>95. or absf(at.y)>26:
			var aim:=Vector3(node.x,0,121)-at
			point(f,aim,false,aim.normalized().dot(-f.basis.z)<.63)
		else: point(f,node-at,false,true,true)
	elif stage in ["bombers","core"] and at.z<252:
		point(f,Vector3.BACK,false,(-f.basis.z).z<.75)
	elif stage in ["guns","core"] and at.z>=252 and f.target>=0:
		var d:Vector3=f.solution(f.target)
		point(f,d,false,d.length()<590,true)
	elif stage=="runner" and f.target>=0:
		var d:Vector3=f.solution(f.target)
		point(f,d,d.length()>422,false,true)
	elif stage=="shadow" or f.target<0:
		point(f,-f.basis.z,false,true)
	else:
		var target: Vector3=f.solution(f.target)
		var dodge:=Vector2(sin(f.time*2.1),cos(f.time*1.75))*.64
		var brake:=target.length()<113.
		var chase:bool = stage=="duel" and f.target==0 and target.length()>455.
		if op.job()==7:
			brake=at.z<385. or target.length()<380.
			dodge.y*=.3
		point(f,target,chase,brake,target.length()<=f.pilot.gun_range(),dodge)
