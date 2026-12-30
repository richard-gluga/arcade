# Breaktide roster playtest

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
