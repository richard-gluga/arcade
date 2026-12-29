extends "res://scripts/models.gd"

# Authored in nose-forward space (-Z). Merge each ship to one opaque surface.
const COAL=Color("15172b")
const STEEL=Color("506380")
const BRASS=Color("d29145")
const IVORY=Color("eedfc7")
const HOT=Color("ff651b")
const SCARLET=Color("bd2136")

func engine(x: float,y: float,z: float,r: float,glow: Color):
	loft([[x,y,z-r*1.1,r*1.12,r],[x,y,z,r*.86,r*.79]],COAL)
	loft([[x,y,z-.12,r*.71,r*.65],[x,y,z+.08,r*.76,r*.7]],glow,true,.414)
	loft([[x,y,z+.08,r*.46,r*.42],[x,y,z+.12,r*.45,r*.41]],IVORY,true,.414)

func furnace() -> ArrayMesh:
	begin()
	loft([[0,0,-2.6,1.15,1.2],[0,0,-.6,2.4,1.75],[0,0,2.2,2.15,1.1],[0,0,4.7,1.42,.86]],COAL)
	loft([[0,.28,-2.71,1.05,.7],[0,.4,-2.3,1.3,.94]],HOT,true)
	for j in 5: box((j-2)*.39,.18,-2.78,.14,1.4,.22,COAL)
	loft([[0,1.49,-1.8,.75,.28],[0,1.95,.76,1.36,.63],[0,1.35,2.7,.82,.47]],SCARLET)
	box(0,1.92,-.63,1.96,.19,.76,GOLD,true)
	engine(0,0,4.88,1.15,HOT)
	for s in [-1,1]:
		wing(s,[.8,.28,-1.5,3.9,.77],[5.6,0,-1.15,2.,.48],STEEL)
		wing(s,[3.5,.72,-.8,3.,.32],[6.9,1.7,.4,1.84,.2],SCARLET)
		wing(s,[3.5,-.5,-1.1,3.,.36],[6.26,-2.,-.1,1.86,.15],BRASS)
		loft([[s*2.95,-.15,-5.5,.68,.69],[s*3.17,0,-3.9,1.12,1.01],[s*3.5,0,.27,1.42,1.4],[s*3.2,0,3.1,1.,.93]],SCARLET)
		loft([[s*2.95,-.15,-5.65,.53,.55],[s*2.95,-.15,-5.45,.57,.57]],COAL)
		box(s*2.95,-.14,-5.68,.67,.66,.16,GOLD,true)
		for j in 4:
			var z: float=-3.52+j*1.18
			var h: float=1.07+.12*j
			box(s*(3.2+.09*j),0,z,h*2.16,h*2.03,.55,COAL)
			box(s*(3.2+.09*j),0,z+.34,h*2.11,h*2.,.15,HOT,true)
		engine(s*3.2,0,3.85,1.2,HOT)
		loft([[s*4.,1.,-.74,.36,.42],[s*4.36,2.2,.36,.62,1.14],[s*4.78,3.42,2.16,.42,1.28]],BRASS)
		loft([[s*4.72,3.35,1.86,.49,1.23],[s*4.85,3.53,2.44,.51,1.32]],COAL)
		box(s*4.87,3.58,2.5,.72,1.82,.17,HOT,true)
	return finish()

const JADE=Color("28bd88")
const LIME=Color("c2fd4f")
const AZURE=Color("267fe6")
const PLUM=Color("7044b0")
const PINK=Color("ff57d8")
const TEAL=Color("16748d")

# All classes share construction hardware, but each has its own airframe.
func nozzle(x: float,y: float,z: float,r: float,color: Color):
	loft([[x,y,z,r*.73,r*.73],[x,y,z+.6*r,r,r],[x,y,z+1.9*r,r,r]],STEEL)
	loft([[x,y,z-.12,r*.52,r*.52],[x,y,z+.12,r*.52,r*.52]],color,true,.414)

func spine(w: float,nose: float,tail: float,color: Color,glass: Color):
	loft([[0,0,nose,.2*w,.18*w],[0,0,-.5,w,.65*w],[0,0,tail,w*.65,w*.54]],color)
	loft([[0,w*.43,nose*.53,.18*w,.11*w],[0,w*.66,-.15,.53*w,.33*w],[0,.56*w,tail*.45,w*.4,w*.18]],COAL)
	loft([[0,w*.62,nose*.38,.2*w,.1*w],[0,w*.86,-.14,.42*w,.18*w],[0,w*.81,.33,.43*w,.09*w]],glass,true)
	engine(0,0,tail+w*.36,w*.65,glass)

func collar(segments: int,r: float,outer: float,depth: float,color: Color,glow: Color):
	for i in segments:
		var a:=TAU*i/segments
		var b:=TAU*(i+1)/segments
		arc_segment(a+.024,b-.024,r,outer,depth,color)
		arc_segment(a+.045,b-.045,r+.04,r+(outer-r)*.32,depth+.04,glow,true)

func lancer() -> ArrayMesh:
	begin()
	spine(1.18,-4.3,3.6,AZURE,ICE)
	for s in [-1,1]:
		wing(s,[.45,0,-1.8,2.58,.39],[4.8,.36,2.89,4.07,.12],IVORY)
		wing(s,[2.7,.55,1.4,3.3,.27],[3.21,2.96,3.35,4.11,.1],AZURE)
		loft([[1.44*s,.08,-6.8,.16,.15],[1.44*s,.08,-2.,.34,.39],[1.73*s,0,3.25,.6,.52]],STEEL)
		box(s*1.43,.34,-3.84,.15,.13,4.88,ICE,true)
		box(s*1.64,.48,.24,.82,.21,2.4,AZURE)
		nozzle(s*1.44,.08,-7.1,.27,ICE)
		engine(s*1.73,0,3.68,.58,ICE)
	return finish()

func mantis() -> ArrayMesh:
	begin()
	spine(1.27,-3.6,2.11,JADE,LIME)
	for s in [-1,1]:
		wing(s,[.63,0,-1.,1.96,.4],[3.72,1.85,.28,2.8,.39],STEEL)
		wing(s,[3.36,1.69,-.77,2.66,.53],[5.31,2.8,-4.4,-2.36,.23],JADE)
		wing(s,[4.61,2.48,-3.62,-2.05,.17],[5.56,2.9,-5.12,-3.96,.09],LIME,true)
		wing(s,[.66,-.32,-2.23,1.39,.36],[3.53,-2.4,1.8,3.2,.17],JADE)
		wing(s,[2.9,-2.01,.96,2.8,.14],[3.74,-2.53,1.7,3.4,.12],IVORY)
		engine(s*3.5,1.73,2.97,.54,LIME)
		nozzle(s*.81,-.29,-2.42,.28,LIME)
	return finish()

func maul() -> ArrayMesh:
	begin()
	loft([[0,0,-3.1,1.68,.78],[0,0,-1,2.03,1.55],[0,0,3.1,1.8,1.18]],STEEL)
	box(0,.62,-2.9,3.2,.47,.8,GOLD,true)
	for s in [-1,1]:
		box(s*2.9,0,.63,2.6,1.36,3.,COAL)
		loft([[s*4.,0,-2.63,1.07,1.32],[s*4.,0,-1.2,1.55,1.94],[s*4.,0,2.53,1.3,1.47]],BRASS)
		box(s*4.,.55,-2.64,2.26,1.26,.32,COAL)
		for j in 3:
			box(s*4.,.25+j*.31,-2.82,1.64,.14,.18,HOT,true)
			box(s*4.,1.78-j*.11,-.84+j*.96,2.53,.41,.34,STEEL)
		nozzle(s*4.,-.78,-4.12,.65,HOT)
		engine(s*4.,0,3.24,1.3,HOT)
		engine(s*.87,0,3.65,.81,HOT)
	return finish()

func viper() -> ArrayMesh:
	begin()
	spine(1.34,-5.46,2.33,PLUM,PINK)
	for s in [-1,1]:
		wing(s,[.61,0,-3.1,2.51,.4],[3.65,.24,-1.14,1.05,.31],STEEL)
		wing(s,[3.2,.31,-1.42,1.36,.35],[5.81,-1.2,.19,.91,.19],PLUM)
		wing(s,[1.04,.51,-.1,2.15,.26],[2.67,1.87,4.26,5.54,.26],PLUM)
		wing(s,[1.67,1.18,1.76,3.66,.15],[2.76,1.94,4.11,5.6,.17],PINK,true)
		nozzle(s*3.15,.22,-1.81,.44,PINK)
		engine(s*3.22,.23,1.64,.51,PINK)
	return finish()

func sentry() -> ArrayMesh:
	begin()
	collar(8,2.24,3.26,.57,IVORY,GOLD)
	loft([[0,0,-1.93,.56,.56],[0,0,-.33,1.7,1.7],[0,0,1.45,1.12,1.12]],COAL,false,.414)
	nozzle(0,0,-2.,1.1,GOLD)
	for s in [-1,1]:
		box(s*2.,0,0,2.8,.48,.57,BRASS)
		loft([[3.57*s,0,-1.24,.52,2.57],[3.75*s,0,.12,.96,4.67],[3.67*s,0,1.82,.81,2.2]],BRASS)
		box(s*3.6,0,-1.27,.26,4.72,.19,GOLD,true)
		engine(s*3.68,0,2.12,.84,GOLD)
	return finish()

func drone() -> ArrayMesh:
	begin()
	loft([[0,0,-2.31,.93,.84],[0,0,0,2.1,1.49],[0,0,1.2,1.,.9]],TEAL)
	nozzle(0,0,-2.45,1.05,PINK)
	for s in [-1,1]:
		for y in [-1,1]:
			wing(s,[.74,y*.41,-1.5,.91,.42],[3.47,y*2.9,-.5,1.47,.31],IVORY)
			box(s*3.51,y*2.91,.33,1.25,1.17,2.13,COAL)
			engine(s*3.51,y*2.91,1.8,.73,PINK)
			nozzle(s*3.51,y*2.91,-1.21,.49,PINK)
	return finish()

func relay() -> ArrayMesh:
	begin()
	collar(12,2.5,3.27,.4,BRASS,ICE)
	loft([[0,0,-3.7,.37,.37],[0,0,-.61,1.,1.],[0,0,1.38,1.78,1.78],[0,0,4.3,1.1,1.1]],IVORY)
	engine(0,0,4.72,1.04,ICE)
	box(0,0,0,.39,8.17,.43,COAL)
	for s in [-1,1]:
		box(s*3.6,0,.21,6.2,.41,.67,STEEL)
		for j in 3:
			box(s*(4.1+j*.89),0,0,.81,4.46,.26,TEAL)
			box(s*(4.1+j*.89),0,-.155,.12,4.46,.14,ICE,true)
		box(0,s*4.16,0,.54,.78,.68,HOT,true)
	return finish()

func runner() -> ArrayMesh:
	begin()
	spine(1.4,-5.37,3.41,IVORY,GOLD)
	for s in [-1,1]:
		wing(s,[.7,-.13,-2.4,2.76,.63],[2.54,-.47,-.36,3.96,.41],COAL)
		loft([[s*2.4,-.51,-1.85,.45,.41],[s*2.47,-.47,.22,1.18,1.],[s*2.5,-.47,4.1,1.21,1.2]],HOT)
		for j in 3: box(s*2.5,-.47,.67+j*1.32,2.45,2.32,.25,COAL)
		engine(s*2.5,-.47,5.08,1.42,GOLD)
		wing(s,[2.44,.61,.42,3.54,.23],[3.34,2.66,3.64,4.85,.16],IVORY)
	return finish()

func shadow() -> ArrayMesh:
	begin()
	spine(.93,-3.24,1.1,COAL,PINK)
	for s in [-1,1]:
		wing(s,[0,0,-4.85,3.1,.48],[6.33,-.62,3.86,4.5,.1],COAL)
		wing(s,[.7,.41,-3.45,-2.89,.07],[5.93,-.55,3.36,3.69,.05],PLUM)
		wing(s,[.61,-.19,1.53,3.21,.32],[2.46,.26,2.36,2.82,.09],STEEL)
		box(s*1.62,0,3.17,1.54,.21,.21,PINK,true)
	return finish()

# The four bounty pilots. Each body is built around the pilot's signature tool.
func vex() -> ArrayMesh:
	begin()
	loft([[0,0,-6.4,.09,.12],[0,0,-1.12,1.33,.93],[0,0,2.18,1.64,.61]],SCARLET)
	loft([[0,.48,-2.9,.14,.18],[0,1.01,.44,.68,.59],[0,.8,1.31,.68,.28]],COAL)
	box(0,1.32,.12,1.14,.23,.63,GOLD,true)
	for s in [-1,1]:
		wing(s,[.86,.06,-3.3,1.62,.47],[3.07,.35,1.76,4.63,.34],IVORY)
		wing(s,[2.7,.27,.56,4.3,.48],[5.37,1.45,-2.76,-.84,.26],SCARLET)
		wing(s,[4.23,1.08,-1.65,.85,.25],[5.8,2.5,-5.83,-5.17,.09],IVORY)
		wing(s,[2.53,-.12,1.23,4.79,.24],[3.89,-1.69,4.7,5.8,.12],SCARLET)
		wing(s,[.47,.37,.2,2.42,.32],[1.12,2.24,2.97,4.26,.13],STEEL)
		engine(s*.83,0,2.64,.84,GOLD)
		engine(s*2.84,.34,4.78,.64,HOT)
		nozzle(s*3.84,.92,-1.43,.34,HOT)
	return finish()

func mother() -> ArrayMesh:
	begin()
	collar(18,3.73,5.06,.96,PLUM,PINK)
	loft([[0,0,-3.7,.92,1.21],[0,0,-.91,2.36,2.89],[0,0,2.65,1.77,2.5],[0,0,4.05,.86,1.56]],IVORY)
	loft([[0,0,-3.92,.66,.7],[0,0,-3.,1.49,1.69]],COAL)
	nozzle(0,0,-4.25,.78,PINK)
	for s in [-1,1]:
		box(0,s*3.08,0,1.22,2.45,1.5,TEAL)
		wing(s,[1.51,0,-1.5,2.46,.67],[4.6,0,-.46,1.6,.5],STEEL)
		for k in [-1,0,1]:
			var x: float=s*(5.1-abs(k)*.95)
			loft([[x,k*2.58,-1.87,.76,.87],[x,k*2.58,-1.,1.21,1.21],[x,k*2.58,1.91,.91,.82]],TEAL)
			nozzle(x,k*2.58,-2.,.91,PINK)
			engine(x,k*2.58,2.51,.77,PINK)
		engine(0,s*.87,4.2,.84,PINK)
	return finish()

func undertaker() -> ArrayMesh:
	begin()
	# Asymmetric rail spine and a high, armoured spotter pod on the port side.
	loft([[-1.4,0,-4.,.41,.36],[-1.2,0,-1.71,2.21,1.13],[-1.12,0,2.91,2.14,.97],[-.91,0,4.54,1.07,.72]],COAL)
	loft([[-1.62,.28,-3.3,.28,.38],[-1.84,1.16,.23,1.18,.83],[-1.7,.72,2.5,.82,.68]],IVORY)
	box(-1.88,1.34,-.9,1.57,.33,.9,ICE,true)
	box(1.27,0,.91,5.77,1.,3.87,STEEL)
	for s in [-1,1]:
		loft([[2.73,s*.7,-7.9,.33,.34],[2.73,s*.84,-2.34,.87,.49],[2.73,s*.76,3.22,1.,.72]],AZURE)
		box(2.73,s*.39,-4.85,.58,.2,6.41,ICE,true)
		wing(-1,[2.32,s*.44,-1.6,3.,.42],[5.37,s*2.68,2.08,4.6,.15],TEAL)
		engine(2.73,s*.76,3.8,.77,ICE)
	for i in 4:
		box(2.73,0,i*1.09-1.69,2.36,3.12,.37,COAL)
		box(2.73,1.58,i*1.09-1.69,1.34,.14,.21,ICE,true)
	engine(-.91,0,5.,1.18,ICE)
	return finish()

func ashfall() -> ArrayMesh:
	begin()
	loft([[0,0,-5.2,1.42,.49],[0,0,-3.21,2.76,1.19],[0,0,1.09,2.47,2.04],[0,0,3.76,1.43,1.14]],STEEL)
	box(0,.79,-3.6,3.1,.46,.76,GOLD,true)
	for s in [-1,1]:
		wing(s,[1.55,.24,-2.8,3.42,1.02],[4.24,.78,-2.51,2.68,.82],BRASS)
		loft([[s*4.4,0,-3.6,.76,1.31],[s*4.53,0,-1.31,1.72,2.52],[s*4.7,0,2.11,1.12,1.56]],SCARLET)
		box(s*4.45,0,-3.64,1.28,2.14,.25,COAL)
		for j in [-1,0,1]: nozzle(s*4.45,j*.63,-4.,.35,HOT)
		wing(s,[2.,1.12,-.48,1.92,.54],[3.42,3.81,1.82,3.9,.21],BRASS)
		wing(s,[1.52,-.88,-1.,2.,.52],[1.86,-2.56,-.42,2.79,.24],SCARLET)
		engine(s*4.7,0,2.96,1.34,HOT)
		engine(s*.9,0,4.32,.87,GOLD)
	for i in 4: box(0,1.98-i*.13,1.03+i*.8,3.-i*.37,.27,.42,BRASS)
	return finish()

# Wardens of the other five regions.
func prism() -> ArrayMesh:
	begin()
	loft([[0,0,-6.71,.11,.15],[0,0,-.97,1.54,1.7],[0,0,4.15,.85,.87]],TEAL,false,.28)
	for s in [-1,1]:
		for t in [-1,1]:
			wing(s,[.61,t*.89,-4.16,3.25,.54],[4.92,t*3.65,-1.9,2.74,.36],AZURE)
			wing(s,[4.62,t*3.45,-2.66,2.81,.56],[6.32,t*4.32,-5.15,-4.96,.14],IVORY)
			wing(s,[1.,t*1.41,-4.26,-3.44,.19],[5.,t*3.67,-2.83,-2.42,.18],ICE,true)
			engine(s*4.6,t*3.4,3.11,.66,ICE)
		loft([[0,s*1.86,-6.87,.11,.09],[0,s*2.42,-2.24,.53,1.34],[0,s*2.13,3.16,.38,1.43]],IVORY)
		box(0,s*1.74,-2.34,.38,.38,5.15,ICE,true)
	engine(0,0,4.91,1.,ICE)
	return finish()

func orchid() -> ArrayMesh:
	begin()
	loft([[0,0,-3.67,1.11,1.11],[0,0,-.81,2.21,2.21],[0,0,3.37,1.28,1.28]],PLUM,false,.41)
	nozzle(0,0,-3.98,1.35,LIME)
	engine(0,0,4.11,1.34,LIME)
	for i in 5:
		var a:=i*TAU/5.+PI/2.
		var x:=cos(a)
		var y:=sin(a)
		arc_segment(a-.19,a+.19,1.58,4.1,.55,BRASS)
		loft([[x*5.4,y*5.4,-4.9,.19,.24],[x*5.3,y*5.3,-1.71,1.21,1.24],[x*4.43,y*4.43,.12,1.72,1.54],[x*3.5,y*3.5,2.79,.87,.89]],JADE,false,.38)
		loft([[x*4.4,y*4.4,-3.6,.42,.36],[x*4.,y*4.,-.9,.94,.92]],PLUM)
		nozzle(x*4.25,y*4.25,-3.98,.51,LIME)
		engine(x*3.48,y*3.48,3.33,.82,LIME)
	return finish()

func bastille() -> ArrayMesh:
	begin()
	loft([[0,0,-4.73,.9,.54],[0,0,-2.6,1.69,1.42],[0,0,2.86,2.,1.78],[0,0,5.,1.3,1.13]],BRASS)
	box(0,0,-1.89,12.37,1.63,3.,STEEL)
	box(0,1.71,1.22,2.49,.9,3.,COAL)
	box(0,2.24,1.4,2.12,.66,1.99,IVORY)
	box(0,2.23,.33,1.86,.23,.32,HOT,true)
	for s in [-1,1]:
		for j in 3:
			var x: float=s*(2.24+j*1.55)
			box(x,0,-2.21,1.34,2.33+j*.36,3.84,BRASS if j!=1 else COAL)
			nozzle(x,0,-4.68,.66,GOLD)
			box(x,1.35+j*.18,-2.,.94,.29,2.,SCARLET)
		loft([[s*6.,0,-2.76,.57,2.75],[s*6.,0,-.9,.89,3.58],[s*5.91,0,2.42,.76,1.39]],IVORY)
		for y in [-1,1]: box(s*6.,y*1.79,-2.88,.97,.68,.31,HOT,true)
		wing(s,[1.,-.27,-1.9,4.8,.88],[6.,0,-2.1,1.32,.37],COAL)
		engine(s*5.91,0,2.77,.92,HOT)
		engine(s*.81,0,5.3,.92,GOLD)
	return finish()

func spectre() -> ArrayMesh:
	begin()
	loft([[0,0,-4.,.52,.22],[0,0,-1.1,1.96,.61],[0,0,2.99,.89,.47]],PLUM)
	box(0,.36,-2.19,2.51,.25,.67,PINK,true)
	for s in [-1,1]:
		wing(s,[.89,0,-2.08,2.21,.24],[4.17,1.53,.41,4.84,.52],STEEL)
		wing(s,[3.87,1.53,.37,4.86,.53],[6.59,.57,-3.55,1.32,.34],PLUM)
		wing(s,[5.82,.62,-2.72,1.01,.42],[6.84,-2.26,-6.27,-4.4,.17],COAL)
		wing(s,[4.19,2.02,.15,1.13,.09],[6.62,.88,-3.39,-2.94,.1],PINK,true)
		wing(s,[.47,-.26,-1.19,1.36,.28],[3.94,-1.67,2.94,5.39,.25],PLUM)
		nozzle(s*6.67,-2.09,-6.62,.39,PINK)
		engine(s*4.,1.58,5.19,.83,PINK)
		engine(s*.7,0,3.22,.55,PINK)
	return finish()

func corona() -> ArrayMesh:
	begin()
	collar(20,4.06,5.,.6,BRASS,GOLD)
	collar(10,2.27,2.82,1.36,COAL,HOT)
	loft([[0,0,-3.,1.12,1.12],[0,0,.1,1.95,1.95],[0,0,3.,1.13,1.13]],IVORY,false,.414)
	nozzle(0,0,-3.4,1.41,GOLD)
	engine(0,0,4.,1.29,HOT)
	for i in 10:
		var a:=i*TAU/10.
		var x:=cos(a)
		var y:=sin(a)
		arc_segment(a-.071,a+.071,1.36,4.41,.52,BRASS)
		var radius:=7.4 if i%2 else 6.48
		loft([[x*radius,y*radius,-1.85,.12,.12],[x*5.49,y*5.49,-.53,.74,.74],[x*4.55,y*4.55,1.97,.58,.58]],IVORY)
		nozzle(x*5.37,y*5.37,-1.56,.49,HOT)
		engine(x*4.56,y*4.56,2.49,.51,GOLD)
	return finish()

# A second, independently rotating layer only while shield sentries live.
func aegis() -> ArrayMesh:
	begin()
	for i in 6:
		var a:=i*TAU/6.
		for j in 3:
			var t:=a+(j-1)*.206
			arc_segment(t-.098,t+.098,26.1,28.6,1.9,BRASS)
			arc_segment(t-.08,t+.08,26.5,28.3,2.,GOLD,true)
			arc_segment(t-.096,t+.096,29.4,30.1,.48,IVORY,true)
		arc_segment(a-.06,a+.06,27.,32.5,2.3,COAL)
		arc_segment(a-.038,a+.038,28.,32.,2.4,GOLD,true)
	return finish()

func roster() -> Array:
	return [raider(),lancer(),mantis(),maul(),viper(),sentry(),drone(),relay(),runner(),shadow(),
		vex(),mother(),undertaker(),ashfall(),furnace(),prism(),orchid(),bastille(),spectre(),corona()]
