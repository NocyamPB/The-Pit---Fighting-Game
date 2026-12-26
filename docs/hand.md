# The Pit • Development Handover

v0.0.1-r9 · 25 December 2026 · Step 5 complete

The designer accepted 05.6R after local playtesting. Use the main branch of NocyamPB/The-Pit---Fighting-Game and the Step 5 release commit. Use Rules v1.7 for the current playable contract. Handover r8 and Rules v1.6 retain historical details and earlier design examples.

## Start here

Launch Play Versus.cmd for All-Rounder against Heavy. Use Ikemen_GO.exe for the menu and character selection. Playtest.md lists keys, routes and match checks. Ctrl+D toggles diagnostics. Use separate playtest directories for experimental work and preserve the accepted main checkout.

The main combat implementation is data/pit/combat.zss. The two characters share it. Check chars/prototype and chars/prototype_b for kfm.const, animation boxes, sprites, sound and move lists. The HUD also uses data/fight.def and data/pit/armor_bar.sff. Stage camera defaults live in both stage0 definition files.

## Changes since r8

Defense now replaces Might. The game separates effect saves, damage mitigation, impact, Stun, knockdown and recovery. Charges protect whole contacts. Status timers, execution properties, running exposure, airborne turning, rear attacks and character-specific recovery are integrated. The roster has eight All-Rounder routes and ten Heavy routes.

The final playtest resolved Ground Slam misses after Quick Sweep. Early and late grip positions were 58 and 47 units. The sweep eases the extra distance away during startup. PitSlamContact compares the moving wave against ground-level hurtboxes and respects facing. Do not restore a center-distance test.

Both 90 and 100 units connected after early sweeps, late sweeps and resisted knockdowns in both player slots. The 90-unit version lets a standing target with its nearest edge at 95 escape. The selected wave travels six units per frame for 15 frames and shares one hit per target across both fronts.

## Verification

Run node data/pit/tests/check.cjs from the game root with Node 22.15 or later. The suite runs temporary engine copies. The 73 scenarios cover movement, damage, resources, effects, counters, grabs, directional recovery, projectiles, round handling and the two Ground Slam radii. The comparison cases change only the temporary simulation.

Local sign-off does not establish online synchronization. Test identical builds on both peers before claiming network validation. Keep local save/config.ini and save/stats.json out of release commits.

# Step 6 • Super spending

The roadmap places spending, enhancements, ultimates and advanced move-specific mechanics in Step 6. Prototype balance, Logan and further roster work follow in Step 7. The sequence below is proposed for discussion.

## 06.1 • Agree on the meter contract

A node is 100 points. All-Rounder stores four and Heavy stores three. Inspect the live Super ledger in data/pit/combat.zss before extending it. The older SUPER_DESIGN.txt is historical. Preserve existing generation unless a new rule expressly changes it.

Decide when a request becomes an enhanced move, when to reserve and debit nodes, and what happens on a whiff, block, interruption or insufficient meter. Distinguish rejected inputs from admitted actions. Decide how Exhaustion and Dazed affect eligibility.

Set the generation policy for both fighters. Cover projectiles, periodic damage, reflected damage, wall and floor impacts and multi-hit follow-ups. Decide whether secondary effects inherit the spending move’s policy. Reconcile the ledger once per accepted action.

## 06.2 • Prototype a single enhancement

Heavy’s Ground Slam is the designer’s first candidate. Preserve ordinary C P P, its 90-unit radius and its existing sweep interaction. Discuss activation, node cost, visual cue, added benefit and defensive answers before changing code. A longer wave or stronger launch remains open for discussion.

Keep the normal input reliable. Test a player who holds Power by accident, releases too early or has only part of a node. Verify that the normal combo remains playable with an empty meter.

## Later Step 6 work

Compare one All-Rounder enhancement, then define ultimates and advanced properties. Test the difference between base and enhanced moves before expanding the roster. Include mirrored slots, corner cases, simultaneous spending, KO, round reset and matching-build online checks.

## New chat starting point

Continue Dream Affinity — The Pit, Dev 6, from the approved 05.6R release. Read the current handover, rules and Playtest.md, then inspect the Super ledger. Start with numbered design questions for 06.1 and give a recommendation for each. Use Ground Slam as the first example. Wait for approval before coding.
