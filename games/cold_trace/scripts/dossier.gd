extends RefCounted

# Nia on the radio, her estranged sister Kit on the ground, one recovered document.
const WIRE:=[
	["Kit? They say you drowned on Pier 09.","You signed the report, Nia. I kept the key.","A death certificate. Nia's signature is in blue."],
	["Two seals on every crate. Both from my old desk.","How many people did they ship under my name?","A list of nine dockhands, all presumed lost at sea."],
	["The lookout knows your face. Take the long way.","He's the one who pulled me out of the water.","A wet photograph of Kit in a borrowed coat."],
	["Remember our signal in the fog?","Two bells. Dad would always leave the light on.","A bell schedule written in the margins of a comic."],
	["The officer on the quay works directly for Venn.","Then let's see what the director pays him.","A pay slip. Half the sum goes to Aurora Array."],
	["That load is too heavy for an empty crate.","I hear tapping. Get a medic to the winch.","A child's height marked on the inside of a lid."],
	["The icebreaker carries the last freight ledger.","I found a rail number. The crew are still here.","A rail ticket with the name scratched out."],
	["The rail cars were made at Ember Works.","Look at those stamps. They're melting the old ones.","A scorched notice. No outside inspectors."],
	["Venn changed the mould. We need the pattern.","I used to cast bells here after school.","An invoice for forty unnumbered door locks."],
	["The metal cools fast. Can you still run that line?","I can do it with my eyes shut. Keep talking.","A brass token for a twelve-hour shift."],
	["The stamp carries a witness number.","That's Dad's union number. He gave evidence.","A subpoena from the inquiry into the sinking."],
	["The power bill tripled on the night you went in.","They ran the whole furnace on a Sunday?","A power trace. A second plant runs below the tram."],
	["Someone put the two locks on different clocks.","Someone who used to watch us race through here.","A time card punched by the director himself."],
	["The samples are tagged with names from the quay.","Those plants grow in the water we drank.","A specimen label dated a week before the sinking."],
	["Venn says the spill stopped at the sea wall.","Then why is the irrigation line sealed?","A filter cartridge packed with orange grit."],
	["Our courier just changed his route.","He knows we're listening. Follow his badge.","A handwritten route to the night nursery."],
	["Read the charts under the grow lamps.","I can see the same stain on both leaves.","A field sketch. Each brown vein follows the steam pipes."],
	["They moved the nursery alarms onto our channel.","Then we get to ring them too.","A nursery radio still tuned to Nia's frequency."],
	["The graft will die if it gets warm.","I know. Dad grew one on the kitchen sill.","A test report links the blight to furnace runoff."],
	["Someone upstairs bought all the local airtime.","Venn plans to announce the inquiry is over.","A broadcast contract signed under a false name."],
	["I can hear another voice under the weather report.","It's Dad. He always clears his throat twice.","A recording from a room with no windows."],
	["Three cameras protect that feed.","Let's give the night desk a little privacy.","A map of blind angles in the studio corridor."],
	["The relay has a direct line to the courthouse.","Will they believe a dead woman?","A warrant to seize the harbour recordings."],
	["The express drone still makes both stops.","Send the witness tape on the empty leg.","A service note. The return flight is never inspected."],
	["Our signal is dying. The tower is going dark.","Keep the line open. There's room on the glider.","A folded map of the Array, hidden in the flight log."],
	["The Array answers to two beacons.","I can hear them answering each other under the ice.","A coded roll call. Eight names answer out of nine."],
	["You need both cells for the service gates.","I'm bringing them back. We need a way home.","A diagram shows the prison on a separate circuit."],
	["The handler knows where the ninth witness is.","Venn calls him a sample. His name is Ivo.","A photo of Ivo holding a homemade radio."],
	["The pressure lock protects the original samples.","So much work to keep a bottle of dirty water.","A laboratory seal bearing the date of the hearing."],
	["If the burners fail we lose the runway.","We also lose the prisoners. Stay on the line.","A maintenance order to strand the night shift."],
	["Kit, the whole city can hear you now.","My name is Kit Vale. I survived the North Quay.","A copy of the statement the court never received."],
	["That train carries the witnesses. Stop it here.","I'll get them onto the ferry. Stay off the rails.","Sidings plan. Drain J leads under the express line."],
	["The prison keys were cast here. Make one more.","Keep the forge hot. We owe those people a door.","The foundry vent links the cart bay to the mould room."],
	["This archive can prove Venn poisoned the harbour.","Save the seeds too. We'll want to plant again.","Take the nursery lift from the southwest corner."],
	["I forged your death certificate to keep you safe.","You could have told me. Help me tell everyone now.","The gantry links the service pad to the east mast."],
	["Venn offers us the last two seats if we walk away.","Tell him we're taking everyone. Leave the radio on.","Venn signed the order to sink the witness ferry."]
]
const CODA:=[
	["Eight people made the ferry. Dad wasn't aboard.","A furnace key hung from every wrist."],
	["The ninth key fits a cell below the Array.","Follow the water line to Glasshouse."],
	["The seeds carry a chemical record of the spill.","We need a transmitter beyond Venn's reach."],
	["The court heard the tape. Venn has gone north.","He's taking the last witness with him."],
	["Ivo answers the radio. Both daughters answer back.","In spring the three of them plant the first clean bed."]
]
