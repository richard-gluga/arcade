# Lot Legend Classic

Career simulator · Dealership comedy — Career saves · Keyboard & touch.

Lot Legend Classic — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.lot_legend.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/lot_legend/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/lot_legend
```

---

# Lot Legend

A car salesman career comedy at Sunset Motors: **big smiles, small print**.

Walk the dealership, greet customers before rival salespeople do, choose a car, work a sales angle, handle objections, offer extras, and close or schedule a follow-up. Honest advice and shameless commission chasing are both viable approaches. The commitment meter is the sale probability when the quote is within the customer’s current spending ceiling. A discount raises commitment by 18 points at the cost of $260 commission. Cars under discussion are reserved against rival sales.

New careers require choosing one of **six salespeople** before clocking in. Compare original illustrated portraits, jokes and explicit trade-offs, then confirm the hire. The choice is fixed for that career and follows the player into the showroom, speech bubbles, lifestyle screen and after-work scenes; earned wardrobe upgrades still apply.

| Salesperson | Advantage | Trade-off |
| --- | --- | --- |
| Vic Voss, the Velvet Shark | +9 commitment on pressure tactics | −6 from listening, needs, numbers and proof |
| Maya Patel, the Fine-Print Assassin | +9 on listening, needs, numbers and proof | −8 from pressure tactics |
| Jules Sterling, the Luxury Whisperer | Premium/status buyers start +14 warmer | First-time buyers and deal detectives start −10 colder |
| Theo Bennett, the Torque Therapist | +5 for each positive test-drive stop | Paid extras cost another 8 commitment |
| Frankie Flores, the Commission Comet | 25% faster walking with every control method | Every greeting starts −7 colder |
| Sam Okafor, the Referral Magnet | +8 on listening/jokes; repeat leads and referrals start +12 warmer | Base car commission is 10% lower; extras and bonuses remain unchanged |

Trait effects appear beside relevant dialogue choices. Actual distance travelled animates the player's feet and arms for keyboard, click-to-walk and touch controls; stopping or pausing stops the walk cycle. Reduced motion retains a smaller footstep without body bobbing. Animation is presentation state and never enters saves.

New careers offer **Train with Deb**, an optional, roughly three-minute guided practice shift. Follow the highlighted customer and suggestions through movement, budgeting, commitment, a full sales conversation, planner coffee, Boss bingo, the evening recap and the next-day loop. Test drives and manager theatre have contextual coaching too. Any sales outcome advances the lesson; skip at any point or replay from Help.

Fresh players choose their salesperson before training; finishing or skipping carries that choice into the real career. Practice uses a separate, session-only career. The clock waits between actions and rivals cannot take the two practice buyers; choices still spend their real shift minutes and use normal sale rules. Finishing or skipping starts the real first shift or returns to the exact existing career (including its pause, conversation or evening). Reloading leaves the real save intact and restarts no tutorial automatically. Identity changes and resets discard the practice session. Practice never stages save data, updates records or submits automatic scores. The tutorial itself adds no saved fields.

Eight 9 AM–5 PM shifts make a compressed career month. The floor clock covers eight hours in 3½ real minutes while walking; reading dialogue slows it, and decisions spend additional shift time. The most cars sold wins Employee of the Month, with commission as a tiebreaker and employee seniority resolving an exact tie. The award pays $1,500; three sales in a shift pay an additional $350. Each day has a featured car with a $200 commission bonus. Customer mix and payday budgets vary by day. Future months retain your career totals, awards, money, upgrades and scheduled leads.

There are eighteen regular models (six offered each shift) plus six rotating one-off cars, eight buyer archetypes, three competing employees, four optional extras, and three upgrade tracks with three levels each. Follow-ups can return in one or two shifts, up to two times; they are not guaranteed. Trustworthy sales improve reputation, which influences return probability (45–90% depending on reputation). Bad-fit cars, overspending, deceptive tactics and useless extras lower it. Rivals browse, claim shoppers, and sell real stock; unattended customers lose patience and leave.

Career data is now version 10: selected persona, bounded conversation memories and recent speech hashes, plus XP, allocated talents, daily ability charges and the current stock lineup. Versions 1–6 migrate to the neutral original closer without changing existing sales balance, money, randomness or in-flight conversations. Old careers resume without a selector; resetting through the shared account menu enables a new choice and preserves settings and account bests. Publish the compatible version-10 `platformV1PutSave` validator before the client. Protocol schema 1 and immutable SDK 0.42.0 remain unchanged.

Analytics assessment: hiring is a menu, not active play. Browsing portraits creates no career or event; confirming a real career uses the existing bounded career-start event. Persona, descriptions and selection history are not sent to analytics. Training remains unsaved and unscored, and genuine persona-adjusted commissions use the existing automatic signed-in score checkpoints.

## Customers with consequences

Twenty returning-customer stories now follow actual bad sales: lost apartments and houses, lost jobs and contracts, breakups, cancelled weddings, divorce, and ordinary buyer’s remorse. Forty base openings, further variants for all six trade-in faults, and story-specific spins and replies recall the original car, unrepaired fault, over-budget deal, useless air charge, pressure tactics or unsuitable specification. Known unmet requirements still appear in the complaint. Honest referrals and unsold follow-ups do not receive these disasters.

The existing callback queue brings them back in 1–2 shifts, with four possible stories per complaint cause. Story identity comes from saved customer/deal facts, not the new actor ID, the current day or simulation RNG; reloads preserve the incident and in-flight speech. Ordinary complaints remain in the mix. These additions use the existing version-8 fields and require no further schema or SDK change.

Choose $180 goodwill (+10 reputation and a next-day cousin visit), a shameless spin (50% deflection, −2 reputation; failure costs −8 and 20 patience from browsing witnesses), or passing the complaint to Gary (−5). Choices consume their existing shift minutes. Goodwill acknowledges the damage; it does not undo unemployment, divorce or losing a house. Earnings and account bests are retained, and no complaint counts as another sale. The floor, prospect list, planner and comic conversation identify the consequence; the complaint view shows a case status instead of a new-sale commitment meter or commission.

Analytics assessment: these are narrative variants of the existing complaint action. No new event is useful; incident IDs, names, dialogue and consequences never enter telemetry. Foreground conversation time and automatic real-sales scores retain their existing behaviour and privacy settings.

## Rotating stock: the transporter has left the chat

The regular catalogue now contains **18 models**, with **six available each shift**. The first shift keeps the original six and three units apiece for a familiar tutorial. Starting with shift 2, deterministic morning deliveries rotate several models and bring two or three units of each offered model. Further variants join from shift 4; the schedule continues across months. There is always an affordable entry-level car and a vehicle with maximum load space. Unsold vehicles return to the warehouse; no stock or quote changes during a negotiation or on reload.

Twelve additions include the Coupon Compact, Nest Relay, Virtue Lite, Peacock Roadster, Task Rabbit, Velour Executive, Humble Hybrid, Witness Wagon, Halo Long Range, Torque Apology, Compensator XXL and Nepotism Limo. Each has different specifications, prices, commission, colour, trim and delivery humour. A cheap hybrid can suit one buyer while failing another’s strict emissions requirement; a better-equipped sports car earns more but needs a larger budget. The showroom, browsing customers, scenery exchanges, recommendations, sales choices and rivals use the actual delivery. Featured bonuses and category-based bingo/fleet goals follow the available variant.

**Planner → Stock** shows today’s prices, remaining units, strengths, commissions and reserved keys, plus tomorrow’s exact shipment. Compare the next delivery before booking a follow-up. Past receipts, complaints and customer promises retain their original catalogue IDs when models leave the lot. The separate one-off trade-in retains its inspection, price negotiation and deadline.

Save profile **10** adds a bounded six-ID lineup and expands stock to eighteen slots, keeping unoffered stock at zero. Profiles 1–9 stay readable; migration retains the original six-model delivery and all current counts until the next shift, without rerolling simulation RNG, changing the deal or awarding money. History accepts the eighteen stable model IDs; Theo’s fully trained drive can legitimately reach 55 on the Torque Apology. Deploy the compatible backend validator before the game; immutable SDK 0.42.0 and protocol schema 1 remain unchanged. Existing sale/shift telemetry and automatic account-best checkpoints cover this feature; no stock, vehicle IDs or dialogue enter analytics.

## RPG progression: Lord of the Small Print

Earn XP through the real career loop and reach **20 levels**. Each level after the first grants one skill point, for **19 total points** to distribute between **12 talents in three trees**. The XP requirement grows from 100 for level 2 to 10,450 cumulative XP for level 20. Points and levels persist across shifts and months; they are separate from money, the six character identities and the three existing cash upgrades.

| Tree | Three passive talents, up to three ranks each | Signature ability |
| --- | --- | --- |
| Bard of the Forecourt | Legendary Handshake: +2 greeting commitment/rank. Speed Dating the Budget: discovery questions take one fewer minute/rank, minimum two. Weaponised Small Talk: listen/joke/space gain +2/rank. | **Mass Empathy:** reveal all three customer needs and gain 12 commitment. |
| Necromancer of Urgency | FOMO Aura: push/hype/scarcity/assume gain +2/rank. Summon Middle Management: manager exposure chance falls four percentage points/rank, minimum 5%. Loot the Glovebox: paid extras add $25 commission/rank. | **Raise Imaginary Buyer:** +20 for a deadline or status motive unless the buyer is sceptical/contrarian or remembers the trick from a prior visit; otherwise −12. Adds the usual scarcity tactic and remorse. |
| Wizard of Small Print | Critical Fact: needs/numbers/proof gain +2/rank. Test Drive Paladin: successful drive stops gain +1/rank. Coupon Alchemy: a real $1,800 customer discount costs $40 less commission/rank. | **Power Word: Evidence:** +18 if the selected car meets the customer’s actual minimum, otherwise −12. Reveals and records the finding. |

Invest **four passive points in a tree**, then spend one more to learn its signature ability. Each signature costs four shift minutes and can be used **once per shift** on an ordinary buyer with a buying case. Learned abilities appear alongside speech choices, show the actual effect/conditions and disable when unavailable. Wrong cars do not gain imaginary specifications. Invented competition still carries risk. Rewards, costs and recharge limits are enforced by simulation rules, not just disabled buttons.

A sale earns **60 XP**, with **+10** for a paid extra and **+10** for a verified fit. Completing a test drive earns **15**, a failed signing attempt **10**, a goodwill complaint payment **20**, and spinning a complaint **5**. A completed shift earns **25**, plus **100** for Employee of the Month. Free committee gifts, follow-up bookings, menus, repeated clicks and reloads generate no extra XP. XP is capped; even at maximum level there are insufficient points to master every talent.

The Career dock shows level, a compact XP bar and available points; the sidebar, skill tree, deal result and shift report provide fuller progress. Level-ups have their own sound. **Career → Skills** pauses the floor and presents all three trees, current/next rank effects, prerequisites and unspent points. Allocate between conversations. After work, **Corporate Rebrand** costs $250 to refund all allocated points while retaining XP and already-used ability charges. Charges refresh only when the next shift actually starts. Cash upgrades and retained account bests survive rebranding. Practice progression is isolated and discarded with the tutorial; it never changes a real career.

The RPG fields introduced in save profile **9** store bounded XP, twelve ranks and up to three spent ability IDs. Level and unspent points are derived, preventing invented point balances. Profiles 1–8 remain readable and migrate once with credit for recorded sales (60 each), completed shifts (25 each), and monthly awards (100 each), without allocating talents or altering an in-flight deal, RNG, money or old purchases. New careers begin at level 1 with zero XP. New-career reset clears XP/talents while retaining shared settings and account bests. Older clients cannot overwrite the current profile. The server validator must release before this client; protocol 1 and SDK 0.42.0 remain unchanged.

Analytics assessment: existing successful sale/shift events and active foreground time cover the progression loop. No new event is useful; XP, levels, builds, ranks, spell IDs and dialogue remain private save data. Skill allocation is not recorded as a cash upgrade or a new run. Real commission changes still pass through the existing automatic score checkpoints, independent of analytics preferences.

## Exploring the dealership

Cars and scenery now offer short, optional comic exchanges. **Tap an object** to walk over, or use **E / LOOK** nearby. Speech markers identify things to explore; nearby customers retain priority for E, and an explicit customer tap always approaches that customer. The mini-map remains navigation. Walking, another destination, a menu or pause cancels a queued object visit. The one-off trade-in opens its existing inspection and purchase controls.

The six vehicle families have their own exchanges, with extra delivery memos for twelve new models: rehearse a luxury pitch to the Bean Sprout, inspect the Nest’s cupholders, listen to the switched-off EV, honk the Ego’s horn, practise rugged authenticity beside the pickup or ask the Velvet’s seat whether success lasts. Empty display spaces acknowledge actual stock. Your own parked car reflects the current lifestyle, including the stubbornly unchanged happiness score.

Ten other targets include reception, finance, the manager’s fern, the monthly trophy, service, the coffee machine, brochures, the “Today Only” sign, the finance billboard and the staff traffic cone. Each has three actions and rotating replies. Skill/persona, award and remembered-sale conditions add relevant branches: invoke Summon Middle Management on the fern, ask where your imaginary buyer went, read a genuine car specification, admire a won award or discuss the finance department’s returned customers. More than 100 authored reply variants use the existing bounded speech memory to avoid immediate repetition, including after saving and reloading.

Exchanges have illustrated objects, alternating speech bubbles, numbered keyboard choices and touch controls. **Back to work** or Escape returns focus to the floor. Reading pauses the clock and excludes that time from active-play analytics; ambient lounge music continues quietly. Opening cues and the horn respect existing audio settings. These are optional comedy scenes: no payments, commitment changes, extra stock or farmable XP. Only bounded spoken-line memory is saved; profile 9, shared SDKs, score metrics and analytics events are unchanged.

## Five connected career systems

Open **Case** on the bottom dock for the briefcase, crew, one-off car and monthly story. You can also tap the special car in the delivery bay. Planning pauses the clock; taking an action spends its displayed shift minutes and advances the real customers, rivals and events.

**Buying committees.** Some shoppers bring a practical partner, bank-of-parent, mechanic friend or teenage art director. They walk beside the buyer and have a separate, explicit concern. Ask what matters, demonstrate a suitable car, use a tool or negotiate an actual concession. An unresolved committee can counter even at 100% commitment. Counteroffers change the invoice and cost $180 commission; a free package earns no upsell commission, and previously agreed discounts cannot be charged again by changing cars. When the car already meets the concern, the main replies offer an evidence-based answer instead of a concession. The panel shows actual ratings or the total against the budget; adding unaffordable extras can reopen the parent's objection. Ask for the sale early from 55% commitment, skipping remaining stages, or change cars once. Switching preserves spent tools, unique tactics and the used test drive. Companion dialogue uses illustrated bubbles; phones keep the introduction expandable so a reply remains visible.

**The sales briefcase.** Pack three tools before the first conversation, each usable once per shift. Floor mats cost $90 commission; the read warranty helps safety buyers and a mechanic; the total-key calculator reveals concerns. Three career sales unlock a borrowed Rolex, eight unlock a stock-photo family and eighteen sales or an award unlock the manager stamp. Personality matters: the Rolex irritates bargain hunters and the fake family backfires on the wrong buyer. Each tool previews the current buyer's response, time and cost, then produces a varied customer quip and visible commitment change, including during objections. Rolex, photo and stamp count as sales theatre; the stamp requires a Gary favour. The case shows the next unlock, and earned unlocks share milestone notifications with lifestyle changes. Tool slots persist; charges refresh each morning. Nothing replenishes on reload. An open briefcase stays open when background stock changes refresh the current conversation.

**Office politics.** Chad pursues rich status buyers and becomes territorial when poached; a friendly Chad gives nearby prospects more space. Deb favours families, referrals and repeat customers. Gary targets nearby quick deals. Their approach lines are visible on the lot, and a poached sale gets a personal response. Hand an available buyer to Deb for a favour and ownership of that prospect. Gary adds 18–24 commitment depending on friendship for 25% of the commission, or 15% with a favour; you alone receive the car-sale count, and his exact cash share helps his whiteboard tiebreak. Deb can supply 15–21 commitment of evidence for a favour. One optional after-work decision prepares tomorrow: coffee and a warm lead with Deb ($75), a drink and favour with Gary ($50), a $200 wager against Chad’s next-shift sales ($400 payout if won), or a free attempt at reconciliation. Deb's lead starts at 55–70 commitment with 45 shift minutes of coffee protection. The crew panel shows the live wager score; capped drinks and reconciliations are disabled. Spending reduces the wallet without erasing lifetime earnings or account bests.

**One-off trade-ins.** Each shift offers one of six named cars with a story, distinctive original decals and inspectable condition, from the Influencer’s Bean to the Almost-Royal Wedding Limo. Inspect for 12 minutes, make a guaranteed fair offer or a 60%-success lowball with $250 extra margin, then optionally repair a known fault for 25 minutes and $200 less commission. The dealership funds the purchase. A demonstration rewards a sound car or exposes the fault. Unrepaired defects return as that actual complaint; repairing the car does not prevent a complaint about a genuinely poor fit. One-off stock is separate from the normal eighteen cars and can sell only once. The owner leaves with unaccepted stock at 3 PM; offers and pre-purchase inspection must finish before then. A countdown explains the deadline, and an accepted, unreserved car prompts a 2:30 PM warning. Chad sells it at 3 PM unless you are pitching or servicing it. One Deb favour reserves the keys. Work on accepted stock must finish before closing.

**Monthly episodes.** Eight-shift stories rotate through Corporate Transparency, the Fleet Contract and Chad’s Record Attempt, with daily comedy beats, a marked final buyer, a cash reward and an honorary title. Transparency needs goodwill and an unpressured, suitable final sale ($1,800). Goodwill requires a sound, suitable car within the original budget and without premium air; Transparency also excludes pressure tactics. Fleet also rewards genuinely useful extras on suitable sales and requires three models sold plus a Nest or Big Deal XL sale to the final buyer ($2,400). Chad’s episode counts sales and resolved committees, then requires the final VIP sale and a winning monthly standing over Chad ($2,100). Progress targets rise from twelve to twenty-four over later cycles. A checklist tracks every requirement and offers a walking route to the final buyer, whose opening interest improves with goodwill and whose appointment includes 45 shift minutes of coffee protection. The payslip celebrates the actual honour; evening jokes reflect the story result, special sale and tactics used. Only real sales count as cars; episode and wager payments reach earnings and automatic scores once. The last six endings survive month rollover, alongside the career. Happiness remains 42/100; the honours are not a treatment.

Analytics assessment: these systems reuse the bounded sale/follow-up, shift and active-play events. Briefcase reading and after-work decisions are excluded from active time; tools, companions, rival bonds, car histories and story choices remain private save data. No new event or consent prompt is introduced. Earned commission, genuine car sales and shift bonuses checkpoint through the existing signed-in score adapter independently of analytics preferences.

## The commission lifestyle

Career earnings and sales or Employee of the Month awards automatically change your clothes, personal car, apartment and evening activities. **Career → Lifestyle** shows your wardrobe and car, current possessions, the next milestone and the complete ladder. The salesman wears the earned suit on the floor; his personal car occupies the marked staff bay in the delivery plaza. Leading the actual monthly whiteboard adds a gold #1 lapel pin and coworker commentary. Chad can take the pin back; he cannot repossess your suit.

| Lifestyle | Career earnings plus achievement | Clothes / personal car | Home / after-work activities |
| --- | --- | --- | --- |
| The starter package | Starting career | Borrowed blazer / battered Bean Survivor | Studio / happy hour or TV dinner |
| Business casual debt | $3,000 and either 4 sales or 1 award | Navy suit / nearly-new Bean Sprout | Separate bedroom / networking karaoke or premium meal box |
| Executive emptiness | $12,000 and either 15 sales or 1 award | Tailored teal suit and watch / Ego GT | Loft / rooftop personal branding or wine for one |
| The platinum plateau | $35,000 and either 35 sales or 2 awards | Plum bespoke suit and cufflinks / Velvet Royale | Skyline apartment / members’ club or a delivered tasting menu |
| Peak consumption | $75,000 and either 70 sales or 3 awards | Ivory jacket and unnecessary gold / gold Ego GT | Penthouse and pool / yacht party or a private chef |

Each tier has original wardrobe/car art, floor details, upgraded evening illustrations and increasingly expensive disappointments. The real customer recap remains intact. Happiness stays at **42/100**: the television grows faster than the social circle, and a bigger yacht is always the next proposed solution. A genuine milestone triggers an existing upgrade sound and notification; the closing report also identifies progress earned that shift.

These are cosmetic career milestones, with no wallet charge or sales bonus. Lifetime totals keep possessions through upgrade spending and monthly rollover. Existing version-5 saves derive the right appearance immediately; no extra save fields, server changes or immutable SDK release are needed. Resetting a career restores the borrowed blazer even if the account retains a high leaderboard best. Real sales, awards, shift events and automatic scoring continue unchanged; automatic appearance changes are not reported as upgrade purchases.

## The questionable sales playbook

Dialogue now includes instant fake friendship, ego inflation, parental guilt, monthly-payment anchoring, an imaginary competing buyer, a pretend fight with the manager, and an assumptive pen-choice close. Customer types react differently: deal detectives notice fake urgency, while status buyers can be sold an unsuitable car through flattery and competition.

Payment fog raises the spending ceiling from 108% to 165% of the original budget. It does not lower the actual price. Manager theatre preserves the price and commission. Either tactic can soften resistance to $1,200 artisanal tyre air, which earns $420 commission. An assumptive close adds 17 commitment, but costs 10 against wary bargain hunters and browsers. The deal receipt exposes actual fit, total cost, potential commission and buyer-remorse/reputation impact. An overpriced Nest Wagon plus useless air can earn $1,140 while damaging your reputation; the ordinary first-shift Bean sale earns $620.

These choices reuse existing bounded sale/follow-up analytics. No dialogue, selected tactics, budgets or customer information are collected. Automatic signed-in score metrics are unchanged.

### Conversations that remember the pitch

Customers have **32 authored buying situations**, four for each of the eight archetypes: an oversized dog, a teen driver, a track-day fantasy, fuel costs, a promotion entrance, a tool-laden workday and more. Each has a daily use, a specific minimum vehicle rating and a motivation. Six persistent temperaments still influence receptiveness. The original dialogue library now has another **488 authored lines** across case scripts, discovery questions, history responses and contextual alternatives, plus character/skill speech and reactions.

**Follow the thread** offers one relevant optional speech card, with other questions and angles in a disclosure. Ask about their day, discover their deal-breaker, or find their motivation. These spend real shift time and keep the current sales stage; rivals and waiting customers continue moving. A compact requirement strip distinguishes undiscovered, fitting, verified, promised and unmet requirements. It displays actual car ratings rather than treating persuasion as a specification upgrade. Car-selection cards mark which models meet the discovered minimum before the player chooses. The main stage choices and numbered shortcuts remain available.

Evidence is useful when the car actually meets the requirement. A quick promise can raise commitment, but an unsupported claim is challenged on the first attempt to sign: three minutes, −18 commitment and a return to objections. Admit the mismatch, knowingly sell the compromise, change cars once, or arrange a follow-up. Admission repairs some trust; it does not fix a vehicle. A knowingly unsuitable sale increases remorse and can produce a complaint which names the original problem. Recommending a different car clears vehicle-specific claims and permits a fresh check, while selecting the same car cannot reset the evidence reward.

Discovered facts also affect ordinary pitches: needs/proof get +3 for a real match or −10 for a mismatch; status pitches gain +4 for a revealed status motive or lose 6 for a budget motive. Repeating a previously used pressure tactic on a return visit costs 6 commitment and gets a recognisable response. The separate **Undo the payment fog** thread restores the 108% budget ceiling; it never lowers the price. Existing ordinary numbers/read-back options still only explain the quote and retain their prior economic rules.

Every salesperson has a conditional branch: Vic exploits real deadlines, Maya audits requirements, Jules works genuine status motives, Theo demonstrates the specification, Frankie offers an express route, and Sam remembers the person behind the commission. They can fail in the wrong context. Purchased charm unlocks a one-use embarrassment recovery; shoes speed up fetching evidence; notebook ranks unlock a quicker return-visit recap. None of these actions changes a car's rating or resets a test drive, tool charge or payout. These character and cash-upgrade branches remain available alongside the RPG talents below.

Customer dossiers retain discovered facts, the selected vehicle, claim status, consumed branches and the last sixteen relevant responses. Follow-up leads and complaint callbacks carry those facts. Referrals start with their own needs. Monthly finale buyers retain their bespoke story briefs instead of receiving an unrelated everyday backstory. Returning customers resume the unresolved thread instead of receiving a fresh biography. Repeated reads and reloads do not reroll wording or use gameplay RNG. A bounded list of 96 spoken-line hashes chooses unused variants first, then the least recently spoken when a pool is exhausted. Only accepted dialogue changes that history. The response and facts are settled before sales/score listeners checkpoint results.

Version 8 migrates old saves with neutral dossiers and an empty line history. An already active old negotiation keeps its original facts, finances and RNG; newly greeted customers receive the richer cases. The validator remains identical in the game and backend. No runtime text-generation service or new immutable SDK is required. The compatible backend validator must be published before this client.

## Three new ways to make questionable career choices

**Showroom chaos.** At 11 AM and 2 PM, a 70-minute event changes the shift. The Golden Key adds $300 to the featured car if you close before it expires; free sausages halve browsing patience loss and add eight commitment to new greetings; the inflatable regional manager distracts rivals to 40% speed; and a price-check livestream rewards honest answers with six commitment while slippery tactics lose ten. A countdown card, highlighted vehicles, catering table, crowned tube man and livestream camera make the active event visible. Decisions consume the event window as well as shift time.

**Manager theatre.** The manager objection now opens an illustrated office starring Ficus McDeal. Bank a safe 15 commitment, or stage up to two performances to build a larger bonus. Arguing with the fern adds 14, while calling the unplugged phone adds 28 with an extra 25 percentage points of exposure risk. The UI shows the actual risk; suspicion rises with each success and starts higher for wary customers. Bank the accumulated bonus to continue selling. Getting caught loses 25 commitment and four reputation, and an exposed manager bluff cannot soften an air upsell on its own. Your commission stays intact. Each action has a visible time cost, and saves preserve the round, suspicion, bankable bonus and RNG.

**Customers with receipts.** A signed sale schedules a remembered return in one or two shifts. Sensible deals bring a cousin referral with higher initial interest. Premium air, overspending, bad fits and pressure produce distinct complaints about the actual car. Returning visitors retain their original appearance and have floor, mini-map and customer-list badges; rivals can compete for referrals but cannot steal complaints. Pay $180 from your wallet to repair the relationship (+10 reputation and a next-day referral), spin it with a 50% chance of a public scene, or pass it to Gary quickly for a reputation hit. Failed spins drain nearby browsers' patience; ignoring a complaint costs reputation when they leave. Up to three remembered visitors arrive each morning, with a bounded queue of 24 and reserved room for active complaint repairs. Goodwill expenses do not erase already-earned commissions or retained account bests.

The nightly payslip and both evening scenes remember successful manager performances, exposed bluffs, handled complaints and referrals. These details stay in the save. Analytics assessment: the existing bounded sale/follow-up and shift lifecycle events already measure the outcomes of these mechanics; no extra event or customer, dialogue, bluff or complaint data is useful to collect. Existing foreground play-time, default collection preferences and automatic score checkpoints apply unchanged.

## Test drives, boss bingo and the lead planner

**Take the customer for a spin.** Both test-drive dialogue choices now open an illustrated three-stop trip. Choose a safety, performance or economy demonstration, then show space, luxury or green credentials, and finally handle the ride back. The actual model’s 1–5 ratings and the buyer’s two priorities determine the effect; a weak demonstration can lose commitment. The final response offers honest advice, a status boast or the radio-as-customer-service approach. The dashboard shows car ratings, progress and the running commitment bonus. Entering costs five shift minutes; each stop costs six. Reading still runs at 22% speed, the selected car stays reserved, and the dealership’s customers/rivals keep moving. Only one trip is allowed per negotiation. Closing time permits finishing it. The route, score, choices and return stage resume exactly after reload. Original animated road art honours reduced motion, with engine, success and disappointment effects.

**The boss’s completely normal bingo.** Every shift has three objectives drawn from eight boards: different models/buyer types, useful extras, affordable fits, featured cars, high commissions, sensible sales, late sales and model specialities. Stamps come from real signed deals, so a sale can satisfy several boxes. Completing the board automatically credits $750 once to wallet, daily/monthly earnings and career earnings; automatic account scores checkpoint the earned bonus. The planner displays individual progress, and the payslip separates the reward from each car’s commission. A new shift resets the board. Existing version-1–4 careers keep their current shift’s original rewards and receive the first new board the following morning; the migration never invents a completed challenge or retroactive payout.

**Work smarter. Smile harder.** Open **Planner** from the dock, or **Lead planner & coffee** in the sidebar. The shift pauses while you compare shoppers. Sort by leaving soon, commission or customer fit; each card shows the best affordable, in-stock model and its base plus featured commission. Complaints are identified as relationship repairs. Choose **Walk over & chat** to use the existing pathfinding, or send one of three daily coffees: delivery spends five shift minutes, adds 30 patience (capped at 100), then prevents patience loss and rival poaching for up to 45 shift minutes or until closing. It interrupts an approaching rival but cannot reclaim a customer already talking to one. Protected visitors have mug badges on the floor/list and a gold mini-map dot. Protection and remaining cups are saved; the morning refills the tray. The planner’s second tab opens bingo on desktop and phones. Quiet background music continues in the planner; pause, shared account menus and loss of focus still silence it.

Analytics assessment: existing bounded sale/follow-up and shift start/end events, plus foreground active time, describe the outcomes. No new event is needed for choosing a route, sorting a list, using coffee or stamping bingo. Customer details, dialogue and saved mechanic state remain private save data. Planner reading is excluded from active time. Existing default collection preferences and opt-outs are unchanged; automatic score checkpoints remain independent of analytics consent.

## The shift and the stories after it

A prominent analog/digital clock shows the time, hours left, daily three-sale goal and earnings. It changes to a final-hour warning at 4 PM; new arrivals stop at 4:30. At 5 PM the floor stops, but you can finish your current customer before clocking out. No new negotiation can start after closing.

Each conversation choice displays its time cost: a quick pressure greeting takes two minutes, listening takes six, a test drive takes five minutes to start and six minutes at each of its three stops, and entering the manager's office takes ten (performances and banking cost extra). Choosing spends those minutes in the same simulation as walking, so rivals can sell, shoppers can leave and customers can arrive during your pitch. Invalid choices spend nothing, and the car selected for discussion stays reserved. Reading proceeds at 22% speed; receipts, pause and menus freeze the shift.

After the payslip, choose **The Balloon Payment** for drinks with Chad, Deb and Gary, or **Dinner for one. Finance for seven.** for a dim apartment, TV dinner and the Normal Jobs group chat. Each illustrated four-part scene draws its jokes from the actual customer, car, invoice, budget, commission, tactics and rival sales that day. Premium tyre air, an overstretched budget and manager theatre get different stories. Honest deals, follow-ups, zero-sale days and old saves without a detailed ledger have their own lines; the game does not invent a victim to fill the recap.

You can read each exchange, resume a saved evening or skip to the payslip, then clock in at 9 the next morning. Choosing or reading a recap scene does not change earnings, RNG, reputation or awards. The separately labelled optional after-work move spends its stated amount and prepares its stated next-shift benefit. After-hours time is excluded from active-play tracking. Daily deal ledgers and scene cursors are save data only, never analytics.

## Play locally


- Mouse: click a customer to walk over and talk; click the ground to walk there.
- Keyboard: WASD / arrows to walk, E to greet, 1–9 for numbered conversation choices; Tab/Enter for optional threads, P / Space / Escape to pause.
- Touch: drag the thumbstick, tap CHAT near a customer, or select someone from Customers.
- Use the map button for the complete lot. The normal camera follows your salesperson on desktop and phone; tap the mini-map to walk to any part of the dealership.

The floor slows to 22% speed during a conversation and freezes on a deal result, in menus, or while paused. Losing focus pauses play. Closing settings or the shared account menu preserves an existing pause. Window-filling play does not require fullscreen permission; a fullscreen button is available on supported desktop browsers.

## Persistence and platform

Choose **New career…** from the saved-career title screen, Pause or Settings, then **Reset game progress** in Account & arcade. Review the affected career, type `RESET` and acknowledge the reset before confirming. **Start fresh** reloads into shift 1 with zero career sales and commissions. Account bests, sound preferences and other games remain intact. Cancelling keeps the current career; an uncertain reset keeps play and autosaves frozen until the shared menu reloads.

Continue identifies a saved conversation or after-work scene when appropriate. Finish the saved conversation before walking the lot again. When applying a save from the account menu, the title waits for that menu to close before offering Continue; gameplay restores focus to the floor or conversation. This prevents the shared menu's pause from trapping a resumed career.


Three public arcade boards compare **best monthly commission**, **most monthly sales**, and **career cars sold**. These are player-reported, automatic signed-in records, separate from the career’s monthly NPC contest. The game samples during active play and checkpoints on sales, shift ends and before replacement/reset. Analytics preference does not control scoring.

Analytics **0.42.0** registers `career` mode, actual shift starts/ends, and active foreground play time. The only added event is `lot_progress` with `sale`, `followup`, `upgrade` or `award`. Restores create no new start. Names, budgets, choices, quotes, save state, and input never enter telemetry. Shared collection defaults on, honours saved opt-outs, and stays disabled in local/demo builds. Optional service or audio failure preserves guest play.

Device preferences use `lot-legend:settings:v1`. The emergency standalone guest fallback uses `lot-legend:guest:v1`; ordinary progress uses the shared saves SDK. Only acknowledged sync is displayed as cloud-saved.

## Art and audio

Original code-drawn art lives in `renderer.js`. The world is now 1680×1120 (84% more area), with twelve vehicle display positions across the main showroom, premium pavilion and delivery plaza, plus a café and an animated service department. The six models have distinct body shapes, reflective glass, trim and shadows. Illustrated customer portraits, layered character animation, tiled and parquet floors, sunbeams, palms, office glazing, tools, coffee steam, traffic, pennants, balloons and the lot cat bring the set to life. Static scenery is cached; dynamic people and cars are sorted by depth. The mini-map supports destination selection, and the overview shows the entire site. Display copies share the same bounded per-model inventory. The arcade cover and favicon are original SVGs. There are no external art, font, or audio dependencies.

The evening scenes in `after-hours.js` use original animated SVG art: a warm neon bar with the closing crew, and a rainy blue apartment with TV glow, phone and frozen dinner. Reduced motion disables their decorative animation. The original procedural **Commission Bossa** soundtrack combines swung electric-piano melodies, plucked bass, chord stabs, kick and brushed percussion with a changing eight-bar phrase. After-hours switches to relaxed lounge jazz at the bar or sparse minor-key piano at home. Sales, arrivals, disappointing outcomes, rivals, clock warnings, text replies and shift endings have distinct effects. Master mute, separate music/effects volumes, and reduced motion are saved. Audio unlocks only through interaction, suspends on blur/visibility/account overlays, and has bounded voices with cleanup.

## Comic conversations

Customer exchanges use illustrated speech bubbles, commitment-driven expressions and mood stickers. The last selected pitch appears beside your salesperson portrait, whose jacket follows the earned lifestyle. Desktop shows the exchange beside a grid of replies; phones use compact stacked bubbles, with the previous pitch folded away until tapped. There is no typing delay or extra confirmation before choosing a reply.

Each reply keeps its approach, shift time and any actual upsell price visible. “Why?” reveals the fuller effects and risks without selecting the action. A compact deal strip keeps budget, total and commission in view; the optional buyer notebook holds personality cues, conversation history, fit, remorse and tactics. The commitment meter shows the latest change. Existing numbered shortcuts work, and Space activates the focused reply or disclosure. Speech animations respect both reduced-motion settings.

The current customer response restores with the existing save. The small last-pitch echo is session-only presentation and is cleared by reloading or changing careers; it never changes sale rules, saves, scores or analytics.

## Verification

Run `npm test`, `npm run check`, `npm run test:browser`, and `npm run test:cloud` from this folder. Browser/cloud tests require the demo arcade; `ARCADE_TEST_URL` overrides its URL. Cloud tests default to the local runner’s ports; `ARCADE_DEMO_AUTH_PORT` and `ARCADE_DEMO_FIRESTORE_PORT` support isolated demo environments. They reject production URLs/projects and clean up their demo accounts.

The checks cover complete simulated months; affordable and unaffordable sales; pressure, extras and discounts; exact-once payouts; stock reservations; returning leads; rivals/walkouts; awards, upgrades and rollover; bounded/malformed saves; record merge behavior; and routes around cars. Browser coverage exercises actual sales choices, keyboard and touch input, title/help/settings/pause/career/report screens at desktop, 320/360/390px portrait and 844×390 landscape sizes, viewport bounds, native account launchers, focus/fullscreen transitions and optional-service failures. Web Audio is measured live after interaction and rendered independently for music, effects and mute, checking non-silent output, volume separation, clipping, bounded voices and preference reload.


Use `./deploy.sh --dry-run` and `./deploy.sh --check` for release validation. Publishing requires the reviewed immutable SDKs and the new backend contracts before the game and its arcade listing. No production deployment is part of the local creation checks.

### Checked 22 October 2026

All 15 game tests and 222 platform unit tests passed. The game browser suite passed at 1440×1000, 390×844, 360×740, 320×640 and 844×390; actual sales, a monthly award, an upgrade purchase and the next month were exercised. Separate checks covered unavailable audio, large phone HUD values and preservation of an unsupported standalone save. Rendered audio had nonzero music/effect output, zero muted output and peaks below 0.15; a live analyser confirmed gesture-started output and bounded voices.

The shared account checks passed all 41 emulator cases. All 30 browser scenarios passed across the main run and a focused isolated rerun of two Google cases that timed out under concurrent load. The leaderboard test fixture was extended for the seventeenth game without weakening its count or response checks.

The scoped dry run, scoped upload check and full arcade upload check passed with full manifest/settings verification and no live release. These checks used an isolated checkout so concurrent unrelated game edits were left untouched. Production backend and Hosting publication remain a separate action.

### Dealership expansion verification

On 22 October 2026, all 22 game tests, 222 platform unit tests, asset/contract checks, the desktop/phone browser suites and the real demo cloud suite passed. Music/effects rendering and saved audio preferences passed the existing browser checks.

The expanded-lot checks add routes to all twelve display positions and the café, over-budget and poor-fit sales through deception, customer-specific backlash, tactic persistence, version-1 migration, downgrade protection, and departure through the new entrance. The browser suite also completes the deceptive sale and uses the mini-map to reach the café at 1600×1000, 390×844 and 844×390. A compact mini-map keeps the landscape phone’s CHAT control clear. A real legacy negotiation resumes and completes from standalone storage.

The demo cloud suite resumes payment fog across reload, completes the $1,140 sale, records its automatic score with analytics declined, and verifies offline retries, account isolation, reset-retained bests, tombstones and deletion. This update must ship its backwards-compatible backend contract before the game when publication is requested.

### Shift clock and after-hours verification

On 22 October 2026, all 33 game tests, 222 platform unit tests and asset/contract checks passed. Coverage includes advertised action costs, advancing rivals and patience during decisions, reserved stock, the 4 PM/4:30 PM/5 PM boundaries, finishing the last customer, exact-once deal ledgers and awards, both evening venues, truthful honest/zero-sale/legacy recaps, version-2 report migration, bounded ledgers and restoration of every scene cursor.

The existing desktop/phone browser flow and new after-hours suite passed. Both illustrated scenes were checked at 1440×1000, 320×640 and 844×390, with the bar also checked at 390×844. Guest and real demo cloud restores resumed the exact evening exchange and retained one paycheck. Saved mute, independent volumes, reduced motion, focus-condition silence and foreground-only play tracking passed. The two evening soundtracks rendered with nonzero music/effects, zero muted output and peaks below 0.19; live bar playback confirmed audible energy and bounded voices. The headless focus test explicitly emulates both the focus predicate and blur event because headless tabs can retain focus concurrently.

The expanded-lot browser check exposed accidental customer selection when a shopper occupied a tapped mini-map destination. Map taps now always navigate; floor taps still select customers. The corrected desktop/portrait/landscape navigation tests passed with a shopper deliberately placed at the target. All QA artifacts remain in the ignored local directory. No production release was made; publish the compatible backend contract before the version-3 client.

### Showroom chaos, manager theatre and customer comebacks

Game coverage now includes timed event onset/expiry, real bonus payouts, honest-versus-slippery livestream effects, patience and rival modifiers, safe banking and failed manager bluffs, the two-performance limit, deterministic round restore, actual remembered sales, complaints, goodwill costs, referrals and version-3 migration. The new browser scenario exercises all three features through actual UI choices, reloads during manager theatre, follows a sold customer's complaint into a repaired relationship, and checks desktop, 390/320px portrait and 844px landscape layouts. New effect samples cover event fanfares, escalating bluffs, exposed-fern disappointment and customer comebacks. The demo cloud scenario also reloads the new manager and complaint stages, retains the callback promise and verifies that goodwill spending preserves automatic account bests.

Verification on 22 October 2026: all 45 game tests, 222 platform tests, syntax/assets/contract checks, desktop/phone browser scenarios and real demo cloud checks passed. A stress run exposed customer buttons being replaced during patience updates; the UI now keeps those targets stable, with a browser regression check. New sound effects rendered with nonzero output and peaks below 0.10. Screenshots, audio and logs remain in the ignored local QA directory.

The version-4 update was published on 22 October 2026 as commit `6b0e05e`. Its live game, arcade navigation and complete preserved Hosting manifest were verified.

### Test drives, boss bingo and planner verification

The version-5 update adds nine deterministic tests covering useful and poor test drives, reserved stock, every trip cursor, the closing boundary, coffee time/caps/expiry/rival interception, honest planner sorting, real-deal bingo stamps, exact-once rewards, next-shift resets and strict legacy migration. The browser scenario completes both sales required for the first board, reloads during a drive and after the payout, verifies the mug timer, checks reduced-motion art and audible UI coffee feedback, and tests 1440×1000, 390×844, 320×640 and 844×390 layouts. Real demo Functions checks reload the trip, coffee and paid board, and verify the bonus reaches automatic rankings with analytics denied.

On 22 October 2026, all 54 game tests, 222 platform tests, syntax/assets/contract checks, the complete browser suite and real demo cloud checks passed. New sound effects rendered with nonzero output and peaks below 0.10. Browser checks also confirmed reduced-motion art and actual coffee feedback through the live audio bus. Screenshots and logs remain in ignored local QA output.

Publish the compatible version-5 `platformV1PutSave` contract before the client. No shared SDK or account behavior changed. The scoped publisher and final live verification retain the release receipt under ignored local deployment output.

### Optional guided practice verification

The tutorial adds simulation checks for indefinite reading time, actual movement and sales rules, coffee, unsuccessful experiments and follow-ups. Browser checks complete the eight lessons through honest sales, a test drive, manager theatre and a follow-up at 1440×1000, 390×844, 320×640 and 844×390. They cover skipping, replaying, interrupted practice, exact restoration of a paused negotiation or evening, audio startup/focus silence, shared-service failure, default analytics and saved opt-outs. Real demo Functions checks ensure practice sales cannot replace an existing cloud career or leaderboard best, and changing identity discards the tutorial.

Verification on 22 October 2026: 57 game tests, syntax/assets/contract checks, the full existing browser suite and the real demo cloud suite passed. Tutorial screenshots and logs are under ignored local QA output. This update changes no backend contract or immutable SDK and has not been published to live Hosting.

### Material lifestyle verification

On 22 October 2026, all 66 game tests, syntax/assets/contract checks, the complete browser suite and real demo cloud checks passed. Nine progression tests cover exact money/achievement boundaries, awards as alternate proof, genuine-sale and closing-bonus unlocks, the monthly pin/tiebreak, unchanged happiness, cosmetic-only accounting, spending/rollover/reset behavior, old-save derivation, truthful recaps, collision routes and safely moving an old saved player out of the new parking bay.

The browser scenario closes a genuine milestone sale, checks its upgrade sound without a fictional purchase event, inspects all five wardrobes/cars and ten evening scenes, reloads an evening without another payout/start event, and tests desktop, 390/320px portrait and 844px landscape controls. It also checks monthly rollover, saved analytics denial and reduced-motion penthouse art. Real demo Functions restore the earned skyline lifestyle and exact evening cursor using unchanged version-5 fields, preserving automatic rankings. Existing tutorial isolation, music/effects and audio lifecycle checks still pass. The new art was visually reviewed on desktop and phones; artifacts remain under ignored local QA output. No live Hosting publication was made.

### Varied dialogue verification

On 22 October 2026, all 77 game tests and syntax/assets/contract checks passed. Eleven new simulation checks cover authored variety, stable customer temperaments, conversation callbacks, returning leads, advertised time and commitment effects, rejected stale choices, truthful upsell prices, exact-once sales and deterministic version-5 restore. Dialogue rendering does not consume gameplay randomness.

All existing browser suites passed, including tutorial, lifestyle and audio coverage. The new dialogue suite passed at 1440×1000, 390×844, 320×640 and 844×390 after its reload check was synchronized with the asynchronous guest save. It exercises numbered and touch choices, conversation history, manager recovery, follow-up visits, actual sales, saved analytics opt-outs and identical choices after reload. Desktop and phone screenshots were visually reviewed.

Real demo Functions checks also passed: contextual choices survive cloud restore, and an adaptive sale saves its final response, commission and automatic leaderboard score once. Existing identity isolation, offline retry, reset, deletion and practice protections still pass. No dialogue text, temperament or conversation history is sent to analytics. The backend contract and immutable SDK remain unchanged; QA artifacts stay under ignored local output. This update has not been published to live Hosting.

### Comic conversation verification

On 22 October 2026, all 77 simulation tests and syntax/assets/contract checks passed. Existing desktop/phone gameplay, audio, dealership expansion, clock/evenings, manager theatre, complaints, test drives, tutorial and lifestyle browser checks passed across the main run and focused continuations. The final dialogue suite passed at 1440×1000, 390×844, 320×640 and 844×390.

The dialogue checks now exercise speech bubbles and portraits, discoverable first replies, optional notes, opening and closing explanations by pointer or Space without choosing a tactic, Space activation of a focused reply, numbered shortcuts, visible commitment changes, actual quote totals and stable reloads. They caught and verified the fix for an overlapping disclosure handle on touch layouts. Existing reduced-motion and audio checks still pass; music/effects remain audible after a gesture and silent when muted or unfocused. Desktop, phone, landscape and tutorial screenshots were visually reviewed.

The real demo cloud suite passed after restarting the stopped local test services: identical contextual choices and the final response restore, commissions and automatic scores settle once, and tutorial isolation, offline retries, identity separation, reset and deletion remain intact. No backend contract, immutable SDK or analytics event changed. QA artifacts remain under ignored local output. No live Hosting publication was made.

### Resume and new-career verification

On 22 October 2026, all 77 simulation tests, syntax/assets/contract checks, the gameplay/audio, tutorial and dialogue browser suites, and real demo cloud checks passed. The new recovery suite covers 1440×1000, 390×844, 320×640 and 844×390: keyboard and floor-click movement after reload, a genuine second-tab save conflict resolved through the shared menu, preserved progress when cancelling reset, typed confirmation, retained preferences, an empty fresh career and a failed reset that requires reload without reviving autosaves. Title, pause and reset screens were visually reviewed; the tests caught and verified a landscape button-overlap fix.

The cloud suite now resets through the visible New career entry and both shared confirmations, checking reset-retained account bests, UID isolation and rejected stale writes. The required root `npm run test:accounts` passed 41 emulator tests and 30 browser tests. The save contract and immutable SDKs remain unchanged. Screenshots and logs stay in ignored local QA output; this fix has not been published to live Hosting.

### Connected career systems verification

On 22 October 2026, all 99 game tests, 222 platform tests and syntax/assets/contract/immutable-SDK checks passed. The 22 additional simulation tests cover a genuine published version-5 negotiation migration, limited tool slots and charges, personality-specific effects, companion evidence and real counteroffers, early closing and car changes, inspection and service deadlines, special inventory and remembered defects, rival priorities and handovers, exact commission splits including rounding, after-work costs and referrals, wager settlement and all three monthly finales. Reloads cannot replenish resources or repeat payments.

The existing gameplay, audio, clock/evenings, manager theatre, complaints, test drives, tutorial, lifestyle, varied dialogue and resume/reset browser suites passed. The added career scenario verifies all five systems at 1440×1000, 390×844, 320×640 and 844×390, including mid-counteroffer guest restore, the real concession and payout, following-shift resources, all three monthly endings, planning music and action feedback. Visual review caught and fixed companion dialogue pushing replies below the phone viewport; a regression assertion now keeps a reply discoverable without scrolling. Original vector art, dock controls and both desktop/phone story screens were reviewed.

Real demo Functions checks restore the complete version-6 negotiation, including the used mat tool, consumed Gary favour, 15% commission share, repaired special, companion counteroffer and pending wager. A genuine final sale then pays the story and wager exactly once, records one car, updates automatic scores with analytics denied and preserves the result through reload and month rollover. Existing identity isolation, offline retry, reset-retained bests, stale-write rejection, deletion and tutorial isolation still pass. Demo users were deleted; screenshots, audio and logs remain under ignored local QA output.

At the 22 October verification, this version-6 update was local and unpublished. Deploy the compatible `platformV1PutSave` contract before releasing the client; the new client writes version-6 careers while the server continues to accept older saves and rejects downgrades. Protocol schema 1, shared SDK 0.42.0, arcade registrations, public score metrics and analytics events are unchanged.

### Gameplay refinement verification

On 22 October 2026, all 113 game tests and 222 platform tests passed. The fourteen new regressions cover real concession costs, unique tactic history after changing cars, version-specific history bounds, renewed budget objections, evidence-based counteroffers, genuine goodwill, theatrical tools, trade-in deadlines and warnings, friendship benefits, protected arrivals, accurate story requirements and deterministic customer reactions. Version 6 permits up to eight distinct known tactics so longer negotiations remain saveable; older contracts retain their original four-tactic bound. The client and server validators remain exact copies.

The complete existing browser scenarios passed, followed by the new refinement scenario at 1440×1000, 390×844, 320×640 and 844×390. Checks exercise earned tool notifications alongside lifestyle milestones, tool feedback through guest reload, primary counteroffer evidence, disabled late trade-in actions, live wagers, capped social choices, walking from the story panel to the final buyer, a genuine Fleet sale and its $2,400 honour. This caught and fixed the story menu blocking the walking route. Phone speech bubbles and the finale award were visually reviewed; previous audio and viewport checks still pass.

Real demo Functions also restored a six-tactic negotiation with spent theatrical tools and its seven-tactic completed sale, alongside the existing full career, scoring, identity, offline, reset and deletion scenarios. Nine deterministic eight-shift simulations used actual walking, rival competition and inventory across all three stories; all reached their finales. These efficient simulated players exposed the original four-point goal as trivial, motivating the twelve-point starting target; they are a pacing check, not a substitute for human playtesting. Logs and screenshots remain ignored local artifacts. At that verification point, these refinements were local and shared the version-6 backend-first release requirement above.

### Conversation-depth verification — 23 October 2026

All 142 game tests, 222 platform tests and syntax/asset/contract/immutable-SDK checks passed. The new coverage exercises all 32 requirements, real clock costs, conditional persona and purchased-skill branches, truthful and unsupported promises, recovery, same-model reward protection, budget restoration, returning history, exact saved outcomes, bounded data, historical version-7 migration and wording rotation (including formatted vehicle names and nested quotes). Verified requirements receive distinct follow-through and case-specific endings.

The desktop/phone browser scenarios passed across the main run and focused continuations, including the tutorial, existing dialogue, resume/reset, career features, six characters and walking. New conversation scenarios cover 1440×1000, 390×844, 320×640 and 844×390: discovery, a saved promise, a failed claim at signing, admission, a real vehicle change, Maya’s evidence, persistence and one settled sale. The speech bubbles and compact phone layout were visually reviewed. Existing music/effects, gesture startup, volume, focus/mute behaviour, analytics denial and optional-service failure checks remain covered.

Actual demo Auth/Functions/Firestore tests restored version-8 dossier and spoken-line state, handled a challenged promise, preserved the corrected sale and retained automatic bests independently of analytics. The existing identity, offline retry, reset/tombstone, deletion and tutorial-isolation cases passed; demo accounts were deleted. A longer simulation exposed Theo legitimately exceeding the old 40-point test-drive save bound. Version 8 accepts up to 44 only for Theo, with a unit regression and an actual 44-point cloud round trip; older versions keep their existing bound.

Three deterministic eight-shift simulations completed all monthly finales using real walking, waiting customers, rival sales, discovery, evidence/promises and follow-ups. They exercised 1,646 accepted decisions and 24–27 distinct cases per run. These are coverage/pacing checks with an efficient scripted player, not a human difficulty benchmark or a promise that finite dialogue never repeats. Logs, screenshots and simulation output remain ignored local QA artifacts.

At this verification point, the update was local and unpublished. It required the compatible version-8 save validator before the game client; the RPG update below supersedes that release requirement with version 9. Shared protocol 1, immutable SDK 0.42.0, analytics allowlists and public score metrics are unchanged.

## Returning-customer verification · 23 October 2026

All 151 game tests and asset/syntax/server-contract/immutable-SDK checks pass. New tests cover all twenty stories, all six actual trade-in faults, bounded dialogue, remembered unmet needs, stable incident identity, legacy neutral dossiers, fair-sale exclusions, every response outcome, real time costs, exact-once goodwill, unaffected sales/bests and real sale-to-complaint-to-cousin continuity.

Real browser tests exercised housing loss, job loss, a breakup and divorce at 1440×1000, 390×844, 320×640 and 844×390, including saved choices, a resumed result, reachable touch controls and analytics denial. The final fault-specific wording passed the same four layouts; desktop and phone screenshots were visually reviewed. Existing shenanigans/audio, dialogue and conversation-depth browser regressions passed. Actual demo Auth/Functions/Firestore verified incident/choice continuity and goodwill-to-referral persistence alongside the existing account, offline, reset, deletion and automatic-score checks; test accounts were removed.

No additional schema, backend, analytics event or score metric was needed for these stories. At this verification point, this work and the preceding conversation-depth update were local and unpublished.

### RPG verification · 23 October 2026

All 168 game tests, 222 platform tests and syntax/assets/server-contract/immutable-SDK checks passed. Progression tests cover real sale/extra/evidence/drive/shift awards, failed signings, replay protection, all twelve talents, enforced point budgets and prerequisites, actual manager risk, commission splits, free committee gifts, negative drive stops, truthful abilities, returning-buyer memory, time costs, once-per-shift charges, respec and genuine version-8 migration. All three trees change simulation outcomes; their descriptions and previews use the same rules.

The RPG browser loop passed at 1440×1000, 390×844, 320×640 and 844×390: earn a level through a sale, allocate a point, resume walking after menus, unlock and cast a signature ability, reload the used charge, pay for a rebuild, relearn without refreshing it and start the next shift with it recharged. Talent controls remain reachable and touch-sized without document overflow. Desktop and phone screenshots were visually reviewed; new level/learning/ability effects render nonzero, bounded audio. Existing browser, optional practice, resume/reset and returning-customer suites also passed across these layouts.

Real demo Auth/Functions/Firestore accepted and restored profile-9 XP, ranks, ability state and Theo’s legal 53-point drive. The suite verified exact-once sale XP, the $250 respec and retained charge across reload, next-shift recharge, new-career reset, retained personal bests, analytics denial, offline retry, UID/session isolation, tombstones, practice isolation and account deletion. Test accounts were removed. No talent, dialogue or customer story is added to analytics.

Three deterministic eight-shift runs used actual movement, rivals, finite inventory, sales and earned skill points, with a different primary tree in each run. They completed 1,581 decisions and reached levels 12, 13 and 12, using their signature abilities five or six times each. These efficient scripted players exercise progression and limits; they are not a human difficulty benchmark. Logs and screenshots remain in ignored local QA output.

The RPG work is local and has not been deployed by this implementation. Release the compatible version-10 `platformV1PutSave` validator before this client. Shared protocol, immutable SDKs, account flows, analytics allowlists and public score metrics remain unchanged.

### Dealership interactions verification · 23 October 2026

All 173 game tests and asset/syntax/server-contract/immutable-SDK checks passed. New coverage walks real routes to all 23 car, personal-car, trade-in and scenery targets; checks hit regions and reachable stopping points; exhausts reply pools across save restoration; and verifies stock, lifestyle and skill-dependent writing. Exchanges change only bounded speech memory, leaving sales RNG, time, inventory, customer commitment, XP, finances and bests alone. An arrival-radius issue at the personal car was corrected and covered by an actual walk-and-open browser check.

The existing desktop/phone gameplay, expanded-lot navigation, audio, optional-service failure, tutorial and resume/reset browser suites passed. Real demo Auth/Functions/Firestore also restored scenery speech memory without retaining a blocking modal or awarding money, XP or scores. Existing offline retry, identity/session isolation, reset-retained bests, tombstones and account deletion checks passed; demo accounts were removed.

The final interaction browser scenarios passed at 1440×1000, 390×844, 320×640 and 844×390. They cover actual click-to-walk arrival, keyboard and touch interaction, cycling and saving replies, Escape/Back-to-work focus, movement/pause cancellation, both customer click and E priority over scenery, and the existing trade-in workflow. The compact 320px scene shows its three replies and exit together; all layouts keep controls reachable without page overflow. Desktop and phone comic panels were visually reviewed. Opening/horn effects render non-silent, bounded audio and existing music/mute/focus behavior remains covered. Analytics-denied play continues without events or narrative leakage.

This interaction feature adds no save schema, backend, SDK or public metric change beyond the preceding RPG work. QA output remains in ignored local storage. These interaction changes have not been committed or deployed by this implementation.


### Rotating inventory verification · 23 October 2026

All 181 game tests, 222 platform tests and syntax/assets/server-contract/immutable-SDK checks passed. Inventory tests simulate eight months of deliveries, verify all eighteen models appear, compare exact shipment previews, preserve affordable choices, reject hidden or malformed stock, and cover reservations, sold-out choices, featured bonuses, real rival sales, fleet/bingo categories, expanded model history and callbacks for cars that have left the lot. A genuine profile-9 negotiation migrates without changing counts, actors, RNG, money or its selected car. An exhaustive catalogue/persona check and a real trained test drive verify the new 55-point save bound.

The inventory browser scenario passed at 1440×1000, 390×844, 320×640 and 844×390. It uses the actual evening/clock-in flow, paused stock planner, tomorrow preview, changing lot, delivery-memo exchanges, numbered car choices, guest save/resume and a completed sale. The existing career-expansion browser scenario also passed all four layouts, including all three monthly finales with delivered models. Screenshots remain in ignored local QA output.

The gameplay/audio, expanded-lot, tutorial and resume/reset browser regressions passed. Real demo Auth/Functions/Firestore accepted profile-10 stock and a Torque Apology negotiation, restored the exact lineup, remaining counts, selected model and legitimate 55-point trained drive, and completed the sale. Automatic scores with analytics declined, next-shift recharge, retained bests after reset, UID isolation, retries and account deletion passed. Demo accounts were cleaned up. This update remains local and unpublished; the compatible profile-10 backend must accompany its eventual release.
