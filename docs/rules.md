# The Pit • Combat Rules v1.7

Step 5 complete · 05.6R · 25 December 2026

This edition covers the two playable fighters in the accepted Windows build. It supersedes v1.6 for live combat. Earlier proposals, Logan’s example sheet and historical milestones remain in v1.6. One second equals 60 combat frames.

## Play and read the matchup

Open Play Versus.cmd for local play. A means Attack, D Defense, C Control and P Power. P1 uses arrows and Z / X / A / S. P2 uses I / J / K / L and F / G / R / T. Use fresh presses for follow-ups. Most routes accept the next move during recovery or for 30 frames afterward.

Attack counters Power. Defense counters Attack. Control catches Defense. Power interrupts Control. Timing, overlap, facing and move properties determine whether a counter actually occurs. A successful block protects the defender’s Chain.

Standing guard covers High, Middle and Overhead. Crouching guard covers Middle and Low. Hits from behind bypass guard and Defense reductions. Armor, Resistance and Fortified still apply. Standing Control reaches 50 units. A grapple can catch a low airborne torso.

## Special properties

**Uncounterable** • The violet arrow marks protection from counters and interruption by matching clashes during startup and active frames. Damage can still land. Guard and recovery punishes remain available.

**Unblockable** • The broken crimson shield marks an attack that bypasses guard and Defense effect rolls. Defense still reduces displacement and impact. Fortified can absorb it.

**Unstoppable** • Amber chevrons mark a protected execution window. The move bypasses counters and blocks. The performer resists Stun, knockback and Prone but can take damage unless the move grants immunity.

## Fighter baseline

**All-Rounder** • 750 Health, 0 Armor, 75 Stamina, 4 Super nodes. Strength 20, Defense 3, Speed 5, Agility 5, Vitality 5, Constitution 5. Resistance 0%, Brutality 200%. Bloodlust, Resentment and Strategy are each 50%.

**Heavy** • 1,000 Health, 100 Armor, 50 Stamina, 3 Super nodes. Strength 25, Defense 6, Speed 2, Agility 3, Vitality 3, Constitution 8. Resistance 10%, Brutality 300%. Bloodlust 25%, Resentment 100%, Strategy 50%.

# Resources and conditions

## Damage and recovery

Defense replaces Might. Each level gives a separate 5% chance to resist an eligible negative effect and reduces impact damage by 5%. Damage, Stun and Vulnerable do not use that roll. Constitution shortens eligible timers. Defense also reduces knockback and launch height. A wall impact and a floor impact can occur in the same sequence.

**Bleeding** • Each wound has its own 300-frame base duration. Constitution shortens it without redistributing the lost ticks. Wounds tick every 30 frames, or 15 during Vulnerable. They can kill.

**Burning** • Damage declines over time and ticks every 12 frames. It damages Armor and can kill. Vulnerable does not double its tick rate. Both periodic effects can continue through Fortified.

**Fortified** • Each grant adds a charge and refreshes the timer. The +2 Defense bonus does not stack. A charge covers one eligible direct hit and its attached effects. The final charge or expiry leaves 60 frames of blinking with 25% extra Resistance, then 60 frames without the bonus. Both periods block new charges.

**Vulnerable** • Armor and Resistance are bypassed. A qualifying hit gets 30 extra base frames of Stun once. Running exposure persists briefly after stopping. Fortified can absorb ordinary exposure.

Dazed • Restricts running, double jumping and Super use. The initial Stun and knockdown delay its countdown. Frenzy • Boosts offense and pauses Chain expiry at increased Stamina and impact costs. Expiry risks Vulnerable. Head Throw no longer grants Frenzy.

**Exhaustion** • Debt can go below zero. A simple exhausted jump costs 4 STA. Stationary regeneration reaches 125% at 90 frames and 150% at 180. Acting or moving resets it. Negative STA appears red.

**Stunned and Prone** • Stun delays getting up. A five-frame buffer can retain a legal combat action or jump. A standing Prone save keeps the fighter upright. A successful airborne recovery can land feet first. Ordinary grapples cannot catch the first 10 frames after recovery.

## Reading the HUD

A silver shield beside ARM represents 200 banked Armor. The moving Health fill covers a dark damage trail that fades over 42 frames. Heart periods are 75 frames above 90%, 45 at 50–90%, 22 below 50% and 18 in Danger at 25% or less. A tied deciding round lasts 50% longer when timed.

# All-Rounder and movement

## All-Rounder routes

**A A** • Cutting Slash. The second strike uses ordinary Attack damage plus Chain and attempts Bleeding. No inherent Stun.

**D D** • Defensive Dash. Retreat and gain Armor. Existing Burning continues.

**D C** • Shoulder Bash. A successful counter on either step can cause knockdown on contact. Ordinary Stun is 24 base frames.

**D A P** • Palm Attack. A forward dash leads into an Uncounterable palm with 150 base frames of Vulnerable and knockback 3. It does not inherently knock down.

**A C P** • Uppercut. Press Power after 20 frames in the grip. The Uncounterable finisher launches and deals 250% Strength before Chain.

**D P P** • Jump Kick. The Unstoppable final kick deals 300% Strength plus Chain. It can knock down a crouching opponent. It does not inflict Burning.

**Running A** • Sliding Kick. Double-tap forward, hold, then Attack. This Low strike deals 150% Strength and can hit Prone. The fighter ends crouched.

**A P P** • Fire Foot. The kick deals 200% Strength plus Chain. The Middle Power projectile travels 120 units, deals 100% Strength as impact and attempts 150% Strength as Burning. It can be blocked and counters Control. A landed projectile earns Chain credit.

## Crossing and getting up

A Speed 2 jump reaches about 55 units, or 99 with a double jump. Speed 5 reaches about 94 or 127. Higher Speed adds less height and speeds up ascent and descent. The camera follows above 69 units. A high landing adds a short crouching recovery.

Air turns take 8 frames for All-Rounder and 13 for Heavy at base Speed. A committed attack keeps its direction. On the ground, Forward can keep moving away and Back initiates a turn. After one action facing away, turn before acting again.

Ordinary recovery is free. All-Rounder can hold Down for an earlier crouching recovery at 3 STA, or Forward or Back for a 30-frame roll at 6 STA. Rolls travel up to 48 units. A forward crossover requires a starting gap of at most 32 and space to land. Heavy and exhausted fighters use ordinary recovery.

# Heavy and Super

## Heavy routes

**D D** • Hard Block. Gain 25 base Armor and one 240-frame Fortified charge. A successful Attack counter can deal Strength plus Chain.

**D D D** • Body of Steel. Wait for the Hard Block shield reveal to finish. Gain 75 base Armor and another charge, refreshing Fortified to 480 frames. The active stance reflects direct damage plus Chain and applies 30 base Stun. Burning still ticks. Dazed remains.

**A P** • Pushing Stance. A Power counter can knock down. The finisher attempts 180 base frames of Dazed.

**C P** • Quick Sweep. Wait through active Control. The sweep eases a successful grip toward 47 units. Only a grip enables the 20 STA drain. Damage is 200% Strength plus Chain.

**C P P** • Ground Slam. The 15 STA finisher sends an Unblockable wave 90 units each way from the fist in 15 frames. It checks low hurtboxes, including Prone feet. Deal 250% Strength plus Chain, launch 20 units and apply 24 base Stun. Countering Control or hitting a Stunned target raises launch to 60 and Stun to 48.

**D C C** • Head Throw. Use the final Control after 20 grip frames. The grip spends one shield charge. The throw and its landing share a second. Heavy faces the opponent on frame 50 and regains control on 59. Base Stun is 40 or 100 after a successful Defense counter.

**C C** • Throw By. Throw across Heavy and leave the target facing away. A resisted Prone changes the launch to a push. Heavy faces the target on frame 34.

**A C** • Quick Grab. A punch-height reach pulls the opponent close without strike damage. Both recover together.

**A C C** • Bear Hug. Each crush costs 4 base STA and deals 150% Strength plus Chain every 60 frames. First crush can inflict paused Vulnerable. Afterward tap Control to reduce escape progress by 1 or Power as the victim to gain 3, reduced to 2 after a counter. Escape at 24.

**Down + P** • Sweep Kick. Low or Prone. Standing targets risk knockdown. Crouching or prone targets take 200% Strength. A crouching guard takes 30 base Stun instead.

## Super

Each node holds 100 points. Bloodlust rewards damage dealt, Resentment damage received and Strategy qualifying tactical events. Generation is live. Spending, enhanced variants and ultimates belong to Step 6.
