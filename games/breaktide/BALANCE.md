# Breaktide roster playtest

## 1.0.0-rc.1

The 19 fighters played 24,624 seeded, first-to-two CPU matches over 62,129 rounds. Each of the 171 distinct pairings ran on both sides at three difficulties with 24 seeds. Each fighter played 2,592 matches. Player one won 49.72%. The simulation recorded 72 drawn rounds, zero timeouts and no stalled matches. The regular version of Regent played here. His final-boss hazards and starting meter apply only to the tournament.

Zeph and Coral received small damage increases. Throws that end a round now settle on release. At Ace, Vex follows through on marks, Mako and Hex punish long recoveries, and opponents anticipate moving hazards from Crag and Rill. Slower fighters have time to see and guard Luma’s targeting cue. Vex went from 38.2% on Ace in 0.17.0 to 47.2% in this run.

| Fighter | Overall | Rookie | Contender | Ace |
| --- | ---: | ---: | ---: | ---: |
| Flint | 52.4% | 57.9% | 50.9% | 48.3% |
| Rill | 50.5% | 48.7% | 51.0% | 51.7% |
| Rook | 53.1% | 54.6% | 52.7% | 52.1% |
| Nyx | 52.1% | 53.1% | 53.5% | 49.8% |
| Kite | 47.3% | 44.2% | 52.8% | 44.9% |
| Vex | 50.7% | 55.0% | 49.8% | 47.2% |
| Mako | 52.0% | 50.8% | 53.6% | 51.5% |
| Brass | 51.8% | 44.7% | 53.0% | 57.8% |
| Peony | 48.4% | 48.1% | 52.0% | 45.0% |
| Volt | 50.2% | 51.7% | 50.8% | 48.1% |
| Sumi | 51.0% | 50.0% | 51.4% | 51.5% |
| Taiga | 46.5% | 48.6% | 44.9% | 45.8% |
| Regent | 46.7% | 45.8% | 42.8% | 51.5% |
| Zeph | 48.3% | 48.7% | 49.4% | 46.9% |
| Coral | 46.7% | 45.9% | 45.5% | 48.6% |
| Crag | 51.0% | 46.2% | 48.8% | 58.1% |
| Luma | 46.6% | 48.3% | 43.8% | 47.7% |
| Briar | 50.7% | 48.0% | 51.4% | 52.8% |
| Hex | 54.1% | 59.5% | 52.0% | 50.7% |

**Difficulty.** In a separate set of single rounds every fighter played every other fighter, including mirror matches, with both side assignments. Contender scored 449/722 (62.2%) against Rookie. Ace scored 480/722 (66.5%) against Contender and 546/722 (75.6%) against Rookie.

**Repeat inputs.** Each fighter repeated eight tactics against every other fighter on Ace, alternating sides. Over 16,416 single rounds, Coral’s cast had the highest score at 50/108 (46.3%). In the separate timing regression, Coral and Crag scored 44/108 and 26/108 with Q every 15 ticks. Brass scored 82/216 and 67/216 with a repeated punch chain into Rise at five and ten ticks respectively. Mako scored 55/216 with heavy kick every ten ticks.

**Human playtest priorities.** CPU results depend on how well the AI uses each kit. Across all three levels, Nyx won 68.8% against Luma and Rook won 68.1% against both Volt and Zeph. Each pairing spans 144 matches. Have players swap sides and fighters, record how often they escape corner pressure and compare the results with other matchups. Check controller timing, throw breaks, guard switches and the readability of hazards. Test the powered-up Regent separately at the end of a run.

Reproduce the four sweeps from this directory using Godot 4.8.

```sh
./run.sh --headless --audio-driver Dummy --script tests/balance.gd -- --first=0 --samples=24 --csv
./run.sh --headless --audio-driver Dummy --script tests/difficulty.gd
./run.sh --headless --audio-driver Dummy --script tests/pressure.gd
./run.sh --headless --audio-driver Dummy --script tests/pressure.gd -- --review
```

## 0.17.0 with adaptive opponents

All 19 fighters played every pairing on both sides at three difficulties. Twelve seeded samples completed 12,312 first-to-two matches over 30,973 rounds. Player one won 49.44% of matches. There were 33 drawn rounds and zero timeouts. Each fighter played 1,296 matches. Overall rates ranged from 45.8% to 54.2%. Ace has a wider spread, especially Vex at 38.2%. Human matchups and handheld timing remain unmeasured.

| Fighter | Overall | Rookie | Contender | Ace |
| --- | ---: | ---: | ---: | ---: |
| Flint | 52.0% | 58.1% | 50.7% | 47.2% |
| Rill | 54.2% | 50.2% | 53.2% | 59.3% |
| Rook | 51.4% | 52.1% | 53.5% | 48.6% |
| Nyx | 51.4% | 52.3% | 51.9% | 50.0% |
| Kite | 49.7% | 46.1% | 55.3% | 47.7% |
| Vex | 46.9% | 52.3% | 50.2% | 38.2% |
| Mako | 49.7% | 51.2% | 55.1% | 42.8% |
| Brass | 49.5% | 42.4% | 50.5% | 55.6% |
| Peony | 50.2% | 48.8% | 50.2% | 51.4% |
| Volt | 52.3% | 50.9% | 53.2% | 52.8% |
| Sumi | 50.3% | 52.3% | 49.8% | 48.8% |
| Taiga | 45.9% | 47.7% | 45.1% | 44.9% |
| Regent | 47.1% | 48.4% | 42.6% | 50.5% |
| Zeph | 45.8% | 45.8% | 46.5% | 45.1% |
| Coral | 46.6% | 47.7% | 44.7% | 47.5% |
| Crag | 51.4% | 47.0% | 48.1% | 59.0% |
| Luma | 52.5% | 50.0% | 49.1% | 58.3% |
| Briar | 49.6% | 46.8% | 49.8% | 52.3% |
| Hex | 53.5% | 60.0% | 50.5% | 50.0% |

In 16,416 separate rounds, each fighter repeated one of eight tactics against every other fighter on Ace. The highest success rate was Coral’s cast at 50/108. The controller reads public move starts and reacts after a delay. Repeated zoning extends recovery, giving opponents a window to close distance. A separate comparison repeated the timed inputs from the review.

| Input | 0.16.0 wins | 0.17.0 wins |
| --- | ---: | ---: |
| Coral, Q every 15 ticks | 106/108 | 46/108 |
| Crag, Q every 15 ticks | 88/108 | 29/108 |
| Brass, punch chain into Rise every 5 ticks | 200/216 | 81/216 |
| Brass, same chain every 10 ticks | 166/216 | 69/216 |
| Mako, heavy kick every 10 ticks | 170/216 | 57/216 |

Run the full match and pressure suites from the game directory.

```sh
./run.sh --headless --audio-driver Dummy --script tests/balance.gd -- --first=0 --samples=12 --csv
./run.sh --headless --audio-driver Dummy --script tests/pressure.gd
./run.sh --headless --audio-driver Dummy --script tests/pressure.gd -- --review
```

## 0.16.0 with held guards

All 19 fighters played both sides of every pairing on Rookie, Contender and Ace. The CPU completed 12,312 first-to-two matches over 31,110 rounds. Player one won 49.88% of matches. There were 35 drawn rounds and 0 timeouts. Overall win rates ranged from 44.7% to 53.9% across 1,296 matches per fighter.

| Fighter | Overall | Rookie | Contender | Ace |
| --- | ---: | ---: | ---: | ---: |
| Flint | 49.4% | 59.5% | 50.0% | 38.7% |
| Rill | 51.5% | 48.1% | 51.4% | 54.9% |
| Rook | 53.9% | 54.9% | 53.9% | 53.0% |
| Nyx | 49.8% | 47.0% | 48.4% | 53.9% |
| Kite | 52.9% | 44.2% | 52.1% | 62.3% |
| Vex | 46.6% | 56.5% | 44.2% | 39.1% |
| Mako | 51.2% | 48.1% | 55.1% | 50.5% |
| Brass | 49.1% | 44.2% | 50.7% | 52.3% |
| Peony | 44.7% | 44.0% | 49.8% | 40.3% |
| Volt | 51.7% | 51.6% | 47.5% | 56.0% |
| Sumi | 48.7% | 45.4% | 50.7% | 50.0% |
| Taiga | 49.5% | 53.7% | 46.3% | 48.4% |
| Regent | 45.8% | 45.1% | 46.1% | 46.3% |
| Zeph | 49.5% | 45.8% | 50.7% | 52.1% |
| Coral | 49.4% | 56.2% | 50.9% | 41.0% |
| Crag | 50.9% | 47.9% | 50.2% | 54.6% |
| Luma | 52.0% | 52.1% | 51.4% | 52.5% |
| Briar | 52.1% | 47.7% | 50.5% | 58.1% |
| Hex | 51.4% | 57.9% | 50.2% | 46.1% |

The same inputs govern player and CPU defense. Early tests showed CPU fighters releasing back between the hits of a flurry. Across samples 0 through 3, Volt won 66.0% of matches. Keeping back held through blockstun brought that rate to 51.4% on the same samples. The CPU still has to choose the guard height. No fighter damage values changed.

Repeat with `./run.sh --headless --audio-driver Dummy --script tests/balance.gd -- --first=0 --samples=12 --csv`. The results include CPU decisions about blocking and when to attack. The wider spread on Ace warrants checking with human players.

## 0.15.0 with Ultimates

All 19 fighters played both sides of every pairing on Rookie, Contender and Ace. The CPU completed 12,312 first-to-two matches over 31,097 rounds. Player one won 49.72% of matches. There were 45 drawn rounds and 0 timeouts. Overall win rates ranged from 46.8% to 53.0% across 1,296 matches per fighter.

| Fighter | Overall | Rookie | Contender | Ace |
| --- | ---: | ---: | ---: | ---: |
| Flint | 50.5% | 59.7% | 49.3% | 42.4% |
| Rill | 52.8% | 50.2% | 51.4% | 56.7% |
| Rook | 49.9% | 51.9% | 47.5% | 50.5% |
| Nyx | 46.8% | 42.8% | 47.5% | 50.0% |
| Kite | 51.4% | 39.8% | 51.4% | 63.0% |
| Vex | 47.1% | 56.5% | 46.8% | 38.0% |
| Mako | 53.0% | 54.6% | 56.2% | 48.1% |
| Brass | 47.6% | 44.7% | 45.1% | 53.0% |
| Peony | 51.7% | 47.9% | 53.5% | 53.7% |
| Volt | 47.8% | 49.8% | 45.6% | 47.9% |
| Sumi | 50.0% | 48.4% | 52.3% | 49.3% |
| Taiga | 49.8% | 50.5% | 50.2% | 48.8% |
| Regent | 49.2% | 50.5% | 45.8% | 51.2% |
| Zeph | 49.8% | 45.8% | 47.9% | 55.6% |
| Coral | 51.7% | 55.6% | 56.2% | 43.3% |
| Crag | 51.4% | 46.3% | 55.1% | 52.8% |
| Luma | 47.7% | 46.8% | 50.7% | 45.6% |
| Briar | 51.7% | 50.9% | 47.0% | 57.2% |
| Hex | 50.3% | 57.4% | 50.5% | 43.1% |

Each clean Ultimate deals 500 HP. The openings differ in startup, range, travel and guard height. Rook and Brass drop their opponents nearby, while Mako sends the opponent across the stage. The CPU sometimes tries an Ultimate at 550 HP or below when it has full meter, a grounded target in range and no immediate threat. These numbers reflect those decisions as well as the moves themselves.

Repeat with `./run.sh --headless --audio-driver Dummy --script tests/balance.gd -- --first=0 --samples=12 --csv`. The previous release used different seeds. Check the difference between Kite and Vex on Ace in local matches before drawing conclusions about human play.

## 0.13.0 with individual move sets

The final CPU round robin covered 12,312 first-to-two matches and 31,155 rounds. Each fighter played 1,296 matches, split evenly across both sides and three difficulties. P1 won 49.75% of matches. There were 0 timeouts and 44 drawn rounds.

| Fighter | Overall | Rookie | Contender | Ace |
| --- | ---: | ---: | ---: | ---: |
| Flint | 48.3% | 54.9% | 48.6% | 41.4% |
| Rill | 51.5% | 46.5% | 50.2% | 57.9% |
| Rook | 50.8% | 55.3% | 50.0% | 47.2% |
| Nyx | 47.7% | 41.7% | 47.2% | 54.2% |
| Kite | 53.5% | 44.2% | 52.8% | 63.7% |
| Vex | 47.4% | 59.5% | 48.4% | 34.3% |
| Mako | 52.9% | 53.7% | 57.2% | 47.7% |
| Brass | 49.2% | 44.4% | 48.4% | 54.9% |
| Peony | 48.5% | 46.8% | 50.5% | 48.1% |
| Volt | 49.2% | 50.0% | 50.9% | 46.5% |
| Sumi | 51.7% | 48.1% | 52.5% | 54.4% |
| Taiga | 46.8% | 50.0% | 44.7% | 45.8% |
| Regent | 46.9% | 43.8% | 47.7% | 49.3% |
| Zeph | 46.5% | 38.2% | 47.9% | 53.5% |
| Coral | 50.1% | 56.9% | 52.1% | 41.2% |
| Crag | 51.9% | 50.0% | 51.9% | 53.9% |
| Luma | 49.7% | 53.0% | 47.7% | 48.4% |
| Briar | 53.5% | 51.6% | 53.2% | 55.6% |
| Hex | 53.9% | 61.3% | 48.1% | 52.1% |

Overall rates ranged from 46.5% to 53.9%. At Ace, Kite won 63.7% and Vex won 34.3%. This is the largest remaining split. Check the vault follow-up and the time available to convert a mark against human opponents before changing damage again.

In the first four tuning samples, Rook won 66.4% of matches while Luma won 28.5%. Bear Trap now does less damage and gives a defender another frame to jump. Starfall activates sooner and covers a wider area. The CPU judges the distance to a grab, watches the floor warnings and can use an anti-air against a dive. After a separate 12,312-match run flagged Zeph’s 68.5% win rate on Ace, experienced defenders learned to challenge airborne rushes once they leave the ground. Coral now favors her pool over short punches when a rival is out of reach. All final matches used fresh samples, 40 through 51.

Run `./run.sh --headless --audio-driver Dummy --script tests/balance.gd -- --first=40 --samples=12 --csv` from this folder to repeat the matchups. Each mirror of a pairing starts with the same random stream. The results measure CPU decisions as well as fighter strength. In particular, check how reliably a human can punish air approaches and escape placed attacks during local play.

## 0.11.0 with signature moves

Samples 24 through 29 covered every distinct matchup in both directions at Rookie, Contender and Ace. The 6,156 first-to-two matches took 15,527 rounds. Each fighter played 648 matches. The left side won 49.74% of matches and no round timed out.

For a separate pressure test, the attacker walked forward and tried standing heavy punch every five frames against Ace. The last column counts round wins out of 108, with both sides and three seeds per opponent. It measures a single repeated tactic. A low count can mean the attack needs setup or a specific range.

| Fighter | Standing heavy | Overall | Rookie | Contender | Ace | Repeat wins / 108 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Flint | Kiln Cross | 50.5% | 60.2% | 50.9% | 40.3% | 0 |
| Rill | Keel Sweep | 50.3% | 48.1% | 52.3% | 50.5% | 0 |
| Rook | Bell Drop | 48.6% | 55.1% | 44.9% | 45.8% | 0 |
| Nyx | Split Second | 52.0% | 51.4% | 57.4% | 47.2% | 0 |
| Kite | Windmill | 48.5% | 44.0% | 50.0% | 51.4% | 46 |
| Vex | Soul Rake | 51.7% | 56.5% | 50.5% | 48.1% | 0 |
| Mako | Jet Cross | 47.5% | 45.4% | 49.5% | 47.7% | 56 |
| Brass | Salvage Hook | 46.8% | 45.4% | 46.8% | 48.1% | 31 |
| Peony | Silk Scissors | 50.6% | 44.4% | 56.5% | 50.9% | 3 |
| Volt | Triple Tap | 48.5% | 43.5% | 43.5% | 58.3% | 0 |
| Sumi | Ink Mirror | 55.2% | 55.1% | 53.7% | 56.9% | 2 |
| Taiga | Polar Toss | 49.7% | 44.4% | 44.0% | 60.6% | 0 |
| Regent | Edict | 48.0% | 48.6% | 47.7% | 47.7% | 0 |
| Zeph | Gull Strike | 50.0% | 42.6% | 50.0% | 57.4% | 0 |
| Coral | Pearl Pop | 46.9% | 49.5% | 52.3% | 38.9% | 0 |
| Crag | Horn Break | 51.9% | 51.4% | 50.0% | 54.2% | 0 |
| Luma | Moonfall | 53.5% | 52.8% | 53.2% | 54.6% | 13 |
| Briar | Bramble Bind | 52.5% | 53.2% | 50.0% | 54.2% | 0 |
| Hex | Frame Trap | 47.4% | 58.3% | 46.8% | 37.0% | 0 |

The early tests showed weak results for Peony and Coral. Changes included faster hands for Coral, more use of Silk Wheel for Peony and a smaller damage bonus for Crag. Ace struggled against repeated Moonfall and Frame Trap attacks, losing 70 and 67 of 108 rounds respectively. Contender and Ace now learn to guard repeated signature windups. Another attack or a pause in the pressure resets that behavior.

These results describe CPU play. For human matches, try punishing Mako’s retreat after Jet Cross, stepping inside Sumi’s mirror for a throw and switching guard against Hex. Swap sides and pay particular attention to how much time a player has to respond to the second hit. Tournament boss meter and trophy trial objectives are separate from these versus results.

Run from the game directory.

```sh
./run.sh --headless --audio-driver Dummy --script tests/balance.gd -- --first=24 --samples=6 --csv
./run.sh --headless --audio-driver Dummy --script tests/pressure.gd -- --signatures
```

## 0.5.0 with six trophy fighters

Samples 100 through 135 gave 36,936 first-to-two CPU matches and 93,595 rounds across all 19 fighters. Each fighter played 3,888 matches. The left side won 50.02% overall. There were 149 drawn rounds and no timeouts. The six new fighters had the following match win rates.

| Fighter | Overall | Rookie | Contender | Ace |
| --- | ---: | ---: | ---: | ---: |
| Zeph | 52.4% | 47.1% | 52.2% | 58.1% |
| Coral | 52.6% | 54.9% | 53.0% | 49.9% |
| Crag | 50.7% | 49.8% | 54.2% | 48.3% |
| Luma | 46.7% | 49.6% | 45.8% | 44.8% |
| Briar | 50.0% | 53.2% | 51.5% | 45.4% |
| Hex | 52.9% | 55.0% | 51.9% | 51.8% |

In the initial tuning sample Crag won 66.6% and Hex won 33.4%. Shortening Crag’s armor window and adjusting startup, damage and hit timing narrowed that gap. Against Ace, seven repeated tactics at three strengths per fighter covered 13,608 more rounds. The strongest repeat was Coral’s punch chain into a rising attack, 51 wins in 108 rounds. Try Zeph against Luma with human players swapping sides before drawing conclusions about tournament play.

```sh
godot --headless --script tests/balance.gd -- --first=100 --samples=36 --csv
for fighter in 13 14 15 16 17 18; do
  for strength in 0 1 2; do
    godot --headless --script tests/pressure.gd -- --fighter="$fighter" --strength="$strength"
  done
done
```

## 0.4.0 with Regent

In 16,848 first-to-two CPU matches, the thirteen playable fighters won **48.2% to 51.4%** of their matches. Regent won 48.2% overall and 48.7% of rounds. His results were 51.0% on Rookie, 49.5% on Contender and 44.0% on Ace. The left player won 50.20% of all matches. Across 42,740 rounds there were 56 draws and no timeouts.

Samples 100–135 cover each pairing on both sides at all three CPU levels, with 2,592 matches per fighter. The random seeds depend on roster size. This test measures ordinary play with equal starting meter. The Tournament boss starts the final at 50% Surge once per match. That advantage stays with the boss. Human players may find different tactics or matchups stronger.

Regent also faced Ace opponents across 1,512 rounds of repeated inputs. Each of seven tactics ran against all twelve rivals at three strengths with three seeds on both sides. The most successful repeated tactic was throwing, which won 18 of 72 rounds per strength. The longest uninterrupted combo was six hits.

To reproduce with Godot 4.8 from the game folder, run

```sh
godot --headless --script tests/balance.gd -- --first=100 --samples=36 --csv
for strength in 0 1 2; do
  godot --headless --script tests/pressure.gd -- --fighter=12 --strength="$strength"
done
```

## Historical results for 0.3.1

Across 19,008 fresh first-to-two CPU matches, all twelve fighters won between **47.3% and 52.0%**. Rill led overall. The largest advantage in a single pairing was Sumi over Brass, 166–122 (57.6%). The left side won 50.49% of matches. All 48,124 rounds resolved with no timeouts, including 77 draws that led to another round.

Difficulty still matters. Rook won 57.2% on Rookie and 46.2% on Ace. Kite went from 41.7% to 52.7%. The next useful local playtest is Sumi against Brass with players swapping sides, followed by Rook and Kite against beginners. These automated results measure the game’s CPU decisions and combat rules. Human timing, matchup knowledge and physical controller feel remain untested.

## First-to-two match wins

The first two columns of results compare the same 9,504 match setups before and after tuning. The four columns on the right use 19,008 additional matches with new seeds, or 3,168 per fighter. The tournament gives each fighter equal time on both sides against every other fighter at each difficulty. Each opponent pair uses the same starting seed again with sides exchanged. A match carries meter across rounds and repeats draws. Every arena uses the same combat simulation.

| Fighter | 0.3.0 | 0.3.1 | Fresh overall | Rookie | Contender | Ace |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Flint | 44.8% | 47.6% | 48.9% | 53.3% | 49.1% | 44.2% |
| Rill | 38.4% | 51.6% | 52.0% | 51.1% | 51.3% | 53.4% |
| Rook | 76.8% | 52.0% | 51.7% | 57.2% | 51.8% | 46.2% |
| Nyx | 37.5% | 50.4% | 50.8% | 54.5% | 50.4% | 47.6% |
| Kite | 36.2% | 49.6% | 47.3% | 41.7% | 47.3% | 52.7% |
| Vex | 48.5% | 49.2% | 50.7% | 54.1% | 49.8% | 48.3% |
| Mako | 70.6% | 50.5% | 50.3% | 48.3% | 49.7% | 53.0% |
| Brass | 68.6% | 49.1% | 48.9% | 48.4% | 49.7% | 48.6% |
| Peony | 33.0% | 51.2% | 49.4% | 46.8% | 47.3% | 54.1% |
| Volt | 42.0% | 48.4% | 48.6% | 46.3% | 50.6% | 49.1% |
| Sumi | 42.7% | 50.9% | 50.9% | 51.2% | 53.6% | 48.0% |
| Taiga | 61.0% | 49.5% | 50.4% | 47.2% | 49.2% | 54.7% |

### Head-to-head win rates

Each row shows the fighter’s win percentage against the column opponent in the fresh sample. Each cell covers 288 matches and rounds to the nearest whole percent.

| Fighter | Flint | Rill | Rook | Nyx | Kite | Vex | Mako | Brass | Peony | Volt | Sumi | Taiga |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Flint | – | 48 | 44 | 49 | 53 | 46 | 49 | 52 | 52 | 45 | 53 | 46 |
| Rill | 52 | – | 48 | 50 | 55 | 56 | 50 | 48 | 55 | 53 | 49 | 56 |
| Rook | 56 | 52 | – | 50 | 56 | 46 | 53 | 50 | 53 | 56 | 49 | 48 |
| Nyx | 51 | 50 | 50 | – | 48 | 52 | 51 | 57 | 52 | 45 | 51 | 51 |
| Kite | 47 | 45 | 44 | 52 | – | 44 | 47 | 47 | 50 | 51 | 44 | 50 |
| Vex | 54 | 44 | 54 | 48 | 56 | – | 54 | 48 | 52 | 54 | 46 | 48 |
| Mako | 51 | 50 | 47 | 49 | 53 | 46 | – | 51 | 54 | 50 | 53 | 49 |
| Brass | 48 | 52 | 50 | 43 | 53 | 52 | 49 | – | 43 | 55 | 42 | 51 |
| Peony | 48 | 45 | 47 | 48 | 50 | 48 | 46 | 57 | – | 52 | 53 | 49 |
| Volt | 55 | 47 | 44 | 55 | 49 | 46 | 50 | 45 | 48 | – | 51 | 45 |
| Sumi | 47 | 51 | 51 | 49 | 56 | 54 | 47 | 58 | 47 | 49 | – | 53 |
| Taiga | 54 | 44 | 52 | 49 | 50 | 52 | 51 | 49 | 51 | 55 | 47 | – |

## Changes players can use

* Double-tap forward to deflect a normal projectile during the dash. A melee strike or a Surge can catch you. Contender and Ace use this same option against repeated casts.
* Hold back after getting jabbed in the corner to block the next jab. The attacker can still cancel immediately into medium punch and a rising attack. All twelve fighters passed both tests. Additional air hits no longer reset the launch velocity.
* Rill, Nyx, Kite, Mako, Peony and Volt can now land all parts of their rising attacks on a standing rival at close range. A missed launcher leaves an opening on landing.
* Multi-hit specials earn meter in proportion to their power. Surges no longer replenish their own bar. Volt’s seven-hit Overdrive previously gave back 63 points.
* Rook can absorb one ordinary hit during Breakwater’s windup. Interrupt Iron Bell or strike after that windup. Mako’s returning blade deals less damage on the way back. Brass’s grab starts two frames later and its damage fell from 163 to 128. Taiga keeps his extended throw reach with a shorter Wild Pounce.

## Repeated inputs against Ace

Each tactic ran for 792 rounds per version, with three seeds on both sides against all eleven opponents for each fighter. The script repeated the input every five frames, held forward for melee attacks and used medium strength for specials. These rates describe deliberate repetition without defense. A low number here means that Ace can punish predictable play.

| Tactic | 0.3.0 wins | 0.3.1 wins | Longest string before | Longest string after |
| --- | ---: | ---: | ---: | ---: |
| Projectile | 78.4% | 7.7% | 4 | 3 |
| Rush | 28.5% | 18.7% | 60 | 3 |
| Rising attack | 26.8% | 5.8% | 8 | 3 |
| Light punch | 68.9% | 0.0% | 56 | 3 |
| Throw | 29.5% | 31.9% | 1 | 1 |
| Heavy kick | 3.3% | 4.9% | 1 | 2 |
| Light, medium, heavy punch into rise | 33.1% | 10.4% | 38 | 7 |

Also tested light and heavy specials in 0.3.1. The highest win rate for a single fighter repeating a tactic across the three strengths was 54.5% for Brass’s Hull Clamp.

## Reproducing the twelve-fighter test

These commands describe the 0.3.1 roster with Godot 4.8. Each sample covered 396 matches then and covers 468 in 0.4.0. Use `--single` for individual rounds. Add `--csv` to get one line per match beginning with `bout,` followed by sample, level, left and right fighter IDs, left and right wins, draws, timeouts, frames and cumulative health difference. The report combines runs with disjoint sample indices.

```sh
./run.sh --headless --audio-driver Dummy --script tests/check.gd
godot --headless --script tests/balance.gd -- --first=0 --samples=24
godot --headless --script tests/balance.gd -- --first=100 --samples=48 --csv
for strength in 0 1 2; do
  godot --headless --script tests/pressure.gd -- --strength="$strength"
done
```
