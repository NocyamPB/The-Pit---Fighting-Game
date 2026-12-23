# The Pit · Dev 5 · 05.6G

Open **Play Versus.cmd** for All-Rounder against Heavy, or **Ikemen_GO.exe** for the menu and character selection. Ctrl+D shows combat diagnostics. Use a fresh press for each input. Most finishers accept the next button during recovery or in the 30-frame window afterward.

| Player | Movement | Attack A | Defense D | Control C | Power P |
|---|---|---|---|---|---|
| P1 | Arrows | Z | X | A | S |
| P2 | I J K L | F | G | R | T |

## Start here

Use Heavy’s crouching Power or Head Throw to knock down All-Rounder. Hold a direction **before** getting up. Forward and Back are relative to the fighter's facing. Try the same inputs near a wall.

| Recovery | Cost | Result |
|---|---:|---|
| No direction | Free | Ordinary get-up for either fighter |
| Down | 3 STA | All-Rounder gets up to 10 frames early into a crouch |
| Forward | 6 STA | Roll up to 96 units over 18 frames, passing through a close opponent |
| Back | 6 STA | Roll away over the same distance and time |

Heavy, Exhausted fighters and fighters without enough Stamina use the free recovery. Stun pauses getting up. Ordinary grapples cannot catch a fighter for 10 frames after recovery. During a roll try a Low strike, then a standing punch. Only the Low should connect.

Spend some Stamina, stand still or hold a stationary crouch. Recovery rises from 100% to 125% at 90 frames and 150% at 180 frames. Movement or action resets it. Watch the silver frame and glint. Once Exhausted, wait until STA is positive and tap Up before recovery finishes. A simple jump costs 4 STA and can take you below zero.

During the last five frames of Stun tap one combat button or Up, then release. A legal action should start when control returns. Try again with no Stamina. A rejected input costs nothing. Stunned fighters have a grey tint.

## Combat checks

- Standing guard covers High, Middle and Overhead. Crouching guard covers Middle and Low. Rear hits bypass guarding and Defense reductions. Armor, Resistance and Fortified still apply.
- A violet streak marks Uncounterable, a crimson slash marks Unblockable, and amber marks Unstoppable. Palm Attack and Uppercut can be blocked. Jump Kick's last kick is Unstoppable. No current move has a positive Overwhelm percentage.
- Compare Power clashes to Control clashes. Power pushes both fighters farther. Attack and Defense clashes give no push.
- Ordinary Vulnerable spends a newly granted Fortified charge. Running exposure takes priority. Vulnerable adds 30 base frames to qualifying Stun, including impacts. The Strategy award uses those original 30 frames even after Constitution changes the duration.
- A Head Throw against three charges should leave one after landing away from walls. The initial grip spends one and the throw plus floor impact spend one together. Throw damage still applies. The second charge absorbs the floor damage and landing Stun.

## All-Rounder

| Technique | Actions | P1 keys | Check |
|---|---|---|---|
| Cutting Slash | A A | Z Z | Bleeding roll without inherent Stun |
| Defensive Dash | D D | X X | Retreat and Armor while existing fire keeps ticking |
| Shoulder Bash | D C | X A | Either counter qualifies for a knockdown on contact |
| Palm Attack | D A P | X Z S | Forward dash, 150f base exposure and push 3 |
| Uppercut | A C P | Z A S | Press P after 20f in the grip. Base launch damage 50 |
| Jump Kick | D P P | X S S | Final kick is Unstoppable. Try a crouching opponent |
| Sliding Kick | Running A | Double-tap forward, hold and press Z | Low slide. Watch the remaining exposure |
| Fire Foot | P P | S S | Test at contact and outside kicking range. Try reflecting it with Body of Steel |

## Heavy

| Technique | Actions | P2 keys | Check |
|---|---|---|---|
| Hard Block | D D | G G | Backstep into the second guard, 25 base Armor and a charge |
| Body of Steel | D D D | G G G | Press G again after Hard Block's large shield disappears. Active reflection, 75 more base Armor and another charge |
| Pushing Stance | A P | F T | Counter an incoming Control with P |
| Sweep Kick | C P | R T | Press T after 20f in the grip. Jump on release to dodge an ordinary sweep |
| Head Throw | D C C | G R R | Press the last R after 20f in the grip. Test with three starting charges |
| Throw By | C C | R R | Press the second R after 20f in the grip. Check the side switch |
| Quick Grab | A C | F R | Short pull, then simultaneous recovery |
| Bear Hug | A C C | F R R | Wait for Quick Grab to release and both fighters to recover, then tap R again |
| Crouched Kick | Down + P | Hold K, press T | Compare standing, crouching, crouching guard and Prone |

### Earlier changes in 05.6F

1. Use R for an ordinary grapple. Listen for the catch and watch for a brief red tint on damage. No strike spark should appear. Quick Grab still pulls without damage.
2. Use G G, then add a third G after the large shield clears. One charge gives a single glint every 72f. Two give a pair every 60f, three give a trio every 48f and four or more give four every 36f. Glints within each group start 5f apart.
3. Try G R R from both sides. The initial pickup is unchanged. The last part of the lift accelerates to release at 26f. Heavy finishes at 59f before turning.

### Earlier changes from 05.6D

1. Land a standing punch and check the shoulder spark. Compare the initial grapple catch with a subsequent sweep or crush.
2. Press **G G** as Heavy. Watch the backstep and forward guard. Test an incoming punch, then a Power kick. Pressing the third **G** during the large shield animation should do nothing. Release and press again after it clears.
3. Body of Steel has 18 base frames of startup, 42 active and 14 recovery. At Heavy's default action rate that gives 24 frames of preparation and 56 frames in KFM-229. Try hitting him late in the hold, then after he relaxes. Direct damage reflects during the hold. Existing Burning still ticks.
4. With **G R R**, watch Heavy's arms through the follow-through. He should finish the move before turning toward the opponent.

### Earlier changes from 05.6C

1. Use **Z A S** for Uppercut and watch the descent past the apex. A resisted knockdown should tuck into a feet-first landing. A failed save should continue through the horizontal fall.
2. Compare Heavy's **G R R** Head Throw with **R R** Throw By. The second R goes in during the hold. The captive passes in front on Throw By and travels through the entire 30-frame flight. Head Throw uses a 34-frame flight after release. Try both in the corner and at center stage.
3. With **F R**, compare a missed Quick Grab with a connected one. Look for KFM-107, a neutral beat, the punch extension and the pull on contact.
4. Apply Cutting Slash and Fire Foot. Bleeding emits one drop per two points of effective tick damage, rounded up to a maximum of five drops per wound per tick. Only the visual count is capped. Burning produces individual flames and drifting sparks that thin out with the damage. Armor rounds to the nearest integer on the HUD only.
5. Exhaust a fighter while a status is active. The lightning bolt should have its own space between stamina and the other status icons.

### Earlier regression checks

Start with **Heavy's crouched Power** against a standing All-Rounder at center stage. Pick a vertical grid line as a reference. A successful knockdown should carry him 32 units backward despite the kick having zero knockback. He should get up where he landed. A resisted knockdown should leave him standing.

| Natural fall | Backward | Forward |
|---|---:|---:|
| Standing | 32 | 28 |
| Crouching | 18 | 16 |

These distances scale with fighter height. Defense affects the attack's push separately. A wall can shorten a collapse without generating a wall hit. Airborne launches continue their existing trajectories. The Prone clock starts on landing and waits out Stun.

Repeat near a wall, then compare Sweep Kick, Shoulder Bash and Uppercut. Watch for the feet going out first on a sweep, the extra push on a bash and a stronger impact after a launch. Impact tiers start at 12 and 22 points after modifiers. Heavy impacts pause for two frames and strong landings give a small bounce.

1. Try Quick Grab from close range and near the end of Heavy’s reach. The first punch can hurt. The open-hand follow-up pulls without direct damage, still earns Chain credit and has 8 base startup frames versus 10 for ordinary Control. Both recover together over 10 frames.
2. Enter Bear Hug from either side and at a wall. Watch the lift and compression. The grip closes from 37 to 32 units. Look for the captive's struggle after the first crush when free to act.
3. Compare Throw By and Head Throw. Watch the pickup, side switch, forward flight and floor contact. Throw By releases at frame 20 and Head Throw at 26. The latter stays Unstoppable through release.
4. Try Fire Foot close, at midrange and across the arena. The wave travels up to 120 units from the extended foot over 30 frames. Compare the hit burst with the end-of-range breakup and listen for the ignition, launch and burning sounds. Use Cutting Slash twice to compare wound locations.
5. Stack Hard Block and Body of Steel. Check the silver count, single orange marker and armor sparks. Compare a direct hit, armor break, wall collision and floor landing. Watch the Dazed orbit shrink near expiry.

### Escaping Bear Hug

Wait for the first crush before pressing anything. An early attempt adds 30f Stun. Starting with the second crush an unstunned captive can attack, struggle or escape. As P1 use Z to strike, A to halve the next crush for 7 Stamina, or S to escape after 6f for 9 Stamina. X incurs 48f base Stun. The final knockdown is resistible.

## Developer checks

On Windows with Node 22.15 or later, run `node data/pit/tests/check.cjs` from the game directory. Pass test names to run a subset, for example `node data/pit/tests/check.cjs recovery buffer ko`. The runner copies the game to a temporary directory. All scripted commands and artificial properties stay there.

To rebuild the sprites and audio, run `node data/pit/tools/build_056d.cjs "<path to original 05.6 Playtest>" --single-glint --rules` from a working copy. Use the original 05.6 asset source. Later builds already contain the added sprites.
