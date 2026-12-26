extends "res://scripts/stage.gd"

# Consecutive stretches meet at x, y. Distances and elevations are measured
# from the preceding join so a landing can be lengthened in isolation.
const Sun = Power.GUARD
const Dash = Power.DASH
const Pull = Power.MAGNET
const Arc = Power.ARC
const Tide = Power.TIDE
const Sail = Power.GLIDE


func V(dx: float, lift: float, width: float) -> Vector3:
	return Vector3(dx, lift, width)


var x := 0.0
var y := 680.0


func start(first: int, length := 1140):
	c.hills.append(Vector2(-1200, 680))
	straight(length)
	lines([451])
	c.box(first, 794)


func straight(distance: float, end_y: float = -1):
	x += distance
	if end_y > 0:
		y = end_y
	c.hills.append(Vector2(x, y))


func flag(offset := 0):
	c.checks.append(x + offset)


func prize(power: int, offset := 0):
	if power >= 0:
		c.box(power, x + offset)


func crawl(offset: float, amp := 63):
	c.bots.append(V(x + offset, amp, 0))


func fly(offset: float, height := 217):
	c.bots.append(V(x + offset, 97, height))


func hill(height: int, width := 1240, bot := true):
	var a := x
	straight(width, height)
	c.row(a + 104, 5)
	if bot:
		crawl(0.66 * width - width)


func tunnel(distance := 1530, power := -1):
	c.gates.append(x + 548)
	crawl(distance - 274)
	prize(power, distance - 498)
	c.row(x + 73, 3)
	straight(distance)


func wheel(radius: int, distance := 2840):
	arch(x + 1260, radius)
	c.row(x + 120, 3)
	straight(distance)
	c.row(x - 634, 5)
	crawl(-255)


func teeth(pos := 584, length := 1620):
	c.spikes.append(x + pos)
	c.row(x + length - 409, 4)
	straight(length)


func steam(pos := 657, length := 1780):
	c.vents.append(x + pos)
	c.row(x + length - 517, 5)
	straight(length)


func pool(width: int, lead := 660, exit_length := 847):
	gap(x + lead, width)
	fly(lead + width * 0.54)
	straight(lead + width + exit_length)
	c.row(x - exit_length + 170, 4)


func sound(decks: Array, width: int, lead := 749, exit_length := 752):
	inlet(x + lead, width, decks)
	fly(lead + 385, 408)
	straight(lead + width + exit_length)
	c.row(x - exit_length + 136, 4)


func springboard(offset: int, span: int, height: int):
	c.springs.append(x + offset)
	c.pier(x + offset + 618, y - height, span, false)
	gap(x + offset + 714, 432)
	crawl(offset - 375)
	straight(offset + span + 1470)
	c.row(x - 594, 5)


func fork(length: int):
	flag(-375)
	split(x, length)
	c.row(x - 308, 3)


func road(segments: Array, fast := -1, skill := -1):
	walk(x, segments, fast, skill)


func end_road(length: int):
	straight(length)
	c.row(x - 490, 4)


func goal(extra := 1330):
	if second:
		if y != 720:
			hill(720, 1390, false)
		flag(extra - 2060)
	else:
		crawl(extra - 402)
	straight(extra + 900)
	c.finish = x - 900
	c.row(c.finish - 675, 5)
