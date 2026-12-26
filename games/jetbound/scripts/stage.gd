extends RefCounted
# Route construction helpers. All coordinates are authored in wheel-contact space.
# Only construct() holds the course. A retry never mutates layout or pickup IDs.
const Power = preload("res://scripts/powers.gd")
var c
var act: int
var lives := 3
var devices := {}  # ledge ID -> mechanism parameters (immutable after construction)
var forks: Array[Vector2] = []  # sign X, return to the common trail
var accents := {}
var second := false


func construct(course, id: int):
	c = course
	act = id
	second = id % 2 == 0
	layout()
	c.hills.append(Vector2(c.finish + 1200, c.hills.back().y))
	c.checks.sort()
	c.gates.sort()
	c.gaps.sort()
	c.spikes.sort()
	c.bots.sort()
	c = null


func layout():
	pass


func terrain(points: Array, finish: float):
	c.finish = finish
	c.hills.append(Vector2(-1200, 680))
	for i in range(0, points.size(), 2):
		c.hills.append(Vector2(points[i], points[i + 1]))


func scatter(flags: Array, gates: Array, teeth: Array, jets: Array, crawlers: Array, fliers: Array):
	c.checks.assign(flags)
	c.gates.assign(gates)
	c.spikes.assign(teeth)
	c.vents.assign(jets)
	for x in crawlers:
		c.bots.append(Vector3(x, 60 + int(x / 13) % 48, 0))
	for p in fliers:
		if p is Vector2:
			c.bots.append(Vector3(p.x, 106, p.y))
		else:
			c.bots.append(Vector3(p, 104, 205))


func lines(rows: Array):
	for x in rows:
		c.row(x, 5)


func crates(skills: Array):
	for i in range(0, skills.size(), 2):
		c.box(skills[i + 1], skills[i])


func arch(x: float, radius: float, lead := 800.0):
	c.loops.append(Vector2(x, radius))
	c.pads.append(x - lead)


func gap(x: float, width: float):
	c.gaps.append(Vector2(snappedf(x, 16), snappedf(x + width, 16)))


# Offsets are relative to the near lip, and heights relative to the ground.
func inlet(x: float, width: float, decks: Array):
	gap(x, width)
	for p in decks:
		c.pier(x + p.x, c.floor_y(x) - p.y, absf(p.z), p.z < 0)


func device(x: float, y: float, w: float, kind: String, data := {}) -> int:
	var idx: int = c.ledges.size()
	c.ledges.append(Vector3(x, y, w))
	devices[idx] = data.merged({"kind": kind})
	return idx


func split(x: float, length: float):
	forks.append(Vector2(x, x + length))
	c.forks.append(x)


# Flexible high road. Width sign marks a crumbling deck, height is relative
# to the approach. A boost belongs to the deck, not to the ground below it.
func walk(x: float, decks: Array, fast := -1, skill := -1):
	for j in decks.size():
		var l: Vector3 = decks[j]
		var index: int = c.pier(x + l.x, c.floor_y(x) - l.y, absf(l.z), l.z < 0)
		if j == fast:
			c.boosts[index] = x + l.x + absf(l.z) - 125
			if skill >= 0:
				c.box(skill, x + l.x + absf(l.z) - 385, index)


func steps(x: float, length: float):
	forks.append(Vector2(x, x + length))
	c.stairs(x, c.floor_y(x))


func surface(r, i: int, _t: float) -> Vector3:
	return r.course.ledges[i]


func enemy_position(course, i: int, t: float) -> Vector2:
	var b: Vector3 = course.bots[i]
	var x := b.x + sin(t * 1.9 + i) * b.y
	return (
		Vector2(x, course.floor_y(x) - 37)
		if b.z == 0
		else Vector2(x, course.floor_y(b.x) - b.z + sin(t * 3 + i) * 53)
	)


func tick(_r, _jump: bool, _held: bool, _down: bool):
	pass


func hazards(_r):
	pass


func center(r) -> float:
	return r.course.finish - 820


func hint(_r) -> String:
	return ""


func encounter(_r):
	pass
