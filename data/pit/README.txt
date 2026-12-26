THE PIT / STEP 5 COMPLETE / 05.6R
Start with ../../docs/hand.md and ../../docs/rules.md for the accepted release.
See ../../Playtest.md for controls, routes, engine tests and build commands.
The following notes, STATUS_05_2.txt, STATUS_05_3.txt and earlier design
files record individual milestones. Later rules take precedence.

THE PIT - 05.3 - DEFENSE AND IMPACT
Read STATUS_05_3.txt for revised rules and local playtest routes.
The earlier values and implementation notes below are historical.

THE PIT - 05.2 - FIVE STATUS EFFECTS
See STATUS_05_2.txt for current values, routes and playtest notes.
This supersedes earlier status plans and finisher damage values below.

THE PIT - 05.1a - RECOVERY TIMING GUARD
After 8ca9fd0, IKEMEN GO 1.0 reported integer division by zero on
21 Dec 2026 at 01:43:14. The call stack matches PitBasicRecoveryEnd
through PitBasicTotal and PitBasicBoundary to PitScaledFrames.
The original crash was intermittent and did not reproduce in isolation.
Timing now uses 40 units per rate, minimum 10, so the divisor stays
at least 20. Preserve half-up rounding and both ground and air steps.
Both players should use matching combat.zss. No balance change intended.
Local tests matched 8 original recovery timings in 9100/9104, including
Exhaustion. Zero and negative inputs used the 0.25 floor. A separate
simulated Power/Defense and Attack/Power match finished normally.
Pending designer playtest and online retest. Keep the 05.1 rules.

THE PIT - 05.1 - MIGHT, DEFENSE AND HEAVY STRENGTH
Update data/pit/combat.zss and chars/prototype_b/kfm.const together
on both peers. Older build notes below describe historical tuning.
Heavy STR 25, BRU 300%. See CHAIN_DESIGN.txt for updated raw damage.
All-Rounder STR stays 20. Running, core Stun and Prone are unchanged.

EFF-01
Only a move explicitly granting a timed effect calls PitResolveEffect
on confirmed contact. A zero return means no effect. Calculate once,
then carry the resolved duration through any delayed landing.
Raw chance = 50 + 10 * (attacker Might - effective target Defense).
Clamp to 0..100 for probability. Guaranteed applications use 100.
Severity percent = max(25, 100 + min(0, raw - 50) + max(0, raw - 100)).
Scale base frames by severity and divide by the current Constitution
rate. Round half up once, minimum one on success. No reroll on landing.
For intermediate chances the engine provides one random sample, 0..999.
Success requires sample < 10 * chance. No roll at 0 or 100 percent.
Debug EFF on the recipient shows raw and final chance, severity percent,
roll (-1 if skipped) and resolved frames. Only Palm is configured today.
Online synchronization of probabilistic effects still needs peer testing.

PALM (D-A-P)
Guaranteed on hit. 120 base frames against DEF 5, CON 5 at Might 5.
Against fresh Heavy (DEF 9, CON 8) 60% severity gives 52 frames.
Existing Vulnerable halves ratings before resolution. Active locked
deadlines remain protected. No change to the 30-frame run exit.

THE PIT - 04.2A MAIN - ADDITIVE BRUTALITY DAMAGE
Prerequisite: 04.1C MAIN (designer reported locally working).
Close Ikemen GO; back up; extract into root and merge data/.
Only combat.zss, README.txt and CHAIN_DESIGN.txt replaced.
Keep the 04.1C armor_bar.sff and HUD authoring script. Both online
players must install identical files. No change to character constants.

DMG-02 additive equation, current eligible continuation included in N:
raw = STR * (M + N * B / 10 + E * B); E=0 until Development 06.
B is decimal Brutality, e.g. 200% = 2.0. Whole-point BRU_pct constants
converted via raw hundredth bonus = STR * BRU_pct * N / 10.
No change to old multipliers or minimum, zero damage stays zero.
Successful block is zero damage; Body of Steel direct counter is
damaging as before. Standalone/openers refresh but use N0. Whiffs,
clashes, unchallenged Armor grants do not plan new raw.

One immutable event budget is planned after Chain credit and before
settlement/reaction; ordinary/direct/paired and neutral trade legs use
it with serial/target/category/tick guard. Head Throw copies budget to
victim's existing delayed landing ticket before final Stamina charge.
Final-cost Exhaustion or opposing interruption cannot retroactively
erase committed bonus; entering Exhaustion before contact means N0.
Stale or invalid getter falls back to base and records MISS (expect 0).
No future multi-hit implementation; future hits must share this budget.

Strategy prevention: direct-counter loser did not succeed, so original
base raw only. D/P Power contact is a successful event, so Defense
prevents the committed Brutality-scaled budget without taking damage.
Defeated Defense continues using opponent STR regardless of variant.
Actual losses (Health/Armor) still drive Bloodlust/Resentment and
vulnerable-hit Strategy; no change to Stamina, Armor, Resistance,
Prone, caps, combos, statuses, Chain/HUD, or base Super award formulas.

Baseline SHA256: 97c03ead6bec34d40f622d35c7daad82cb50b30bc2e57f820cd1f2c33844260e
New combat.zss SHA256: 2e54abe09698f15bcc9154225bf60227072da7e159d451ae9d1631079c917c7a
Static verification: reversible targeted edits, unchanged damage
commit/mitigation, base multipliers, Chain, Stamina and Super functions,
unchanged delayed landing, all eight success call sites retained.
Reference-model: 1037713 cases and 19 prototype route expectations.
This is not engine execution; startup, playtest and online pending.
See CHAIN_DESIGN.txt for exact expectations and checklist.

--- 04.1C historical log follows ---

THE PIT - 04.1C MAIN - BRUTALITY HUD
Prerequisite: 04.1B MAIN (designer reported working locally).
Close Ikemen GO. Back up and merge data/ into game root. Replace
combat.zss, armor_bar.sff, README.txt, CHAIN_DESIGN.txt; add the new
tools/build_brutality_hud.py authoring script. No Python needed to play.
Install identical files on both PCs.

Only visual feedback. BRUTALITY and integer live Chain count, custom
original warm-gradient pixel art at fixed mirrored HUD anchors below
the name row; small 8f impact pulse only on increment; hotter label
at count >=4 (cosmetic prototype threshold, not a bonus cap).
Underlining progress = live remaining/90, independently mirrored.
Pause/refresh/break uses the authoritative 04.1B countdown. Hidden
at count 0, remaining 0, non-live round, KO, or native hidden bars.
No remapping the native Combo counter; no change to any combat math.

The existing registered F10 font uses the expanded SFF; no new
fight.def or character DEF edits. Original 15 HUD glyph nodes and
payload are byte-identical; new glyph IDs are disjoint. The authoring
script recreates the SFF from the exact backed-up 04.1B armor_bar.sff
(Python 3 + Pillow, never called during the game). Back up the prior
atlas if you plan to edit the authored art later. The asset name is
historical; it now contains several shared resource/HUD glyphs.

Baseline combat SHA256: 7955409f1ea70d59e47186f4a7111522227205a7d895da9c9bbacc6baacc88d8
New combat SHA256: 97c03ead6bec34d40f622d35c7daad82cb50b30bc2e57f820cd1f2c33844260e
New armor_bar.sff SHA256: 62bf3edbae6a6fc7a02d0fd106495079be64acdb8cab816508dd01dd7117eeb3
Static checks: round-trip source diff and SFF headers and PNG data
verified, actual engine font anchor/baseline/rendering not tested here.
Validate both player roles, resource HUD regression, and online play.
The art preview and scale are a prototype; calibrate placement if needed.

--- 04.1B historical log follows ---

THE PIT - 04.1B MAIN - CHAIN FRAMEWORK
Prerequisite: 04.1A.1 MAIN (designer reported working locally).
Close Ikemen GO. Back up, extract into the game root, merge data/ and
replace the three included files. Both PCs must use the identical build.

Scope: 90 eligible simulation ticks, cumulative continuation count,
pause rules, interruptions, exhaustion, one committed N snapshot per
event. Chain is not the input Combo prefix or window. NO damage scaling,
HUD changes, new moves, resource adjustment or balance changes.
See CHAIN_DESIGN.txt for current rules and PASS/FAIL checklist.

Actual grapple restraint immediately interrupts the victim. This retains
the earlier recommended grapple rule; the later knockback-only remark
does not definitively answer the grapple-specific question. Treat as a
reversible prototype interpretation pending explicit confirmation.
The planned 04.1C HUD uses BRUTALITY count and an underline that drains
from the authoritative remaining/90 value, pausing and refilling with
the actual clock. HUD remains read-only and will be built separately.

Baseline combat.zss SHA256: 457533c05c0f20250e42ab51eadd1647e18b133c79074495cf7d7463441cf9d7
New combat.zss SHA256: 7955409f1ea70d59e47186f4a7111522227205a7d895da9c9bbacc6baacc88d8
Static checks: reverse transformation reproduces previous source
exactly; event call sites and original raw damage, Armor, Resistance,
Stamina, Super and Combo functions unchanged. 65248 modeled lifecycle
cases/steps, not engine execution. Engine startup, gameplay and online
validation are pending. No unconditional rollback guarantee.

--- 04.1A.1 historical log follows ---

THE PIT - 04.1A.1 MAIN - EVENT DIAGNOSTICS HOTFIX
Prerequisite: 04.1A MAIN. Designer screenshot shows the native debug
overlay displaying only the trailing SUPER/STG lines, hiding EVT lines.
Move the two existing EVT lines to the end of the diagnostic output.
No gameplay, event contract, timer, damage, HUD or resource changes.
Install with engine closed; merge data/ into game root, replace files.
Ctrl+D: validate EVT ID and EVT LAST, then execute the 04.1A checklist
in CHAIN_DESIGN.txt. Other diagnostics remain in source; their visual
priority is temporarily superseded by the EVT lines.
Baseline combat.zss SHA256: 8ff07279b01fe58102bdb23dd75d72f0f6a15da7fa27d0bb06e5e58137144d48
New combat.zss SHA256: 457533c05c0f20250e42ab51eadd1647e18b133c79074495cf7d7463441cf9d7
Static verification: reverse transform exactly reproduces the baseline.
Engine runtime and online validation remain pending.

--- 04.1A historical log follows ---

THE PIT - 04.1A MAIN - COMBAT EVENT FRAMEWORK
Prerequisite: 04.0C.1 MAIN. Designer reported anti-grapple spam resolved
and crouching Stunned hotfix worked fantastically; full latest online
validation was not separately reported.
Close Ikemen GO, back up, merge data/ into game root and replace files.
Only data/pit/combat.zss, README.txt and new CHAIN_DESIGN.txt included.

04.1A adds purely observational event data. No Chain timer/count,
Brutality damage, HUD changes, new effects or move rebalancing.
The existing Stamina admission serial is the per-fighter event identity.
One committed opponent-interaction event per admitted action, with
recognized Combo continuation captured at admission. Armor grant alone,
whiffs, clashes, movement, jumps, delayed Prone/throw landing and status
rewards are not events. Both D/P contact participants are successes;
both genuine A/C trade legs are successes even in a lethal trade.
Head Throw is recorded once on confirmed paired finisher commitment.
See CHAIN_DESIGN.txt for event codes, diagnostics and testing.

Baseline SHA256: 811809a60d76b58c23c332a37ee76c1aca647e00949ba760c87ea6489d064e47
New SHA256: 8ff07279b01fe58102bdb23dd75d72f0f6a15da7fa27d0bb06e5e58137144d48
Static validation: every baseline gameplay line retained, all 7 queue
sites and 8 committed success call sites inspected, 7792 modeled cases.
No engine execution, not a claim of rollback or runtime acceptance.

--- 04.0C.1 historical log follows ---

THE PIT - DEVELOPMENT 04.0C.1 MAIN - ZSS SYNTAX HOTFIX
User reported engine startup parser error in 04.0C at combat.zss:1234
("Missing '=' or '!='"). Fixed the redirected special StateType test:
(playerID($targetID),stateType = C) instead of
(playerID($targetID),stateType) = C. Compare inside the redirection,
following the existing working stateType = A / stateType != A syntax.
No gameplay, timing, resource, state, or animation changes.
Install over 04.0A MAIN or failed 04.0C MAIN (which did not launch).
Close engine and merge data/ into root; replace these two files.
Retest launch first, then all 04.0C acceptance tests below.
New combat.zss SHA256: 811809a60d76b58c23c332a37ee76c1aca647e00949ba760c87ea6489d064e47
Only the one expression changed in combat.zss. Engine launch not
independently verified here; user runtime acceptance required.

--- Prior 04.0C patch log (its source hash is historical) ---

THE PIT - DEVELOPMENT 04.0C MAIN - CROUCHING STUNNED
Prerequisite: 04.0A MAIN over 03.8A.2b MAIN. Designer reported 04.0A
working and grapple spam resolved; exact checklist/online results were
not independently reported. 04.0B requires no patch (standing C cannot
grapple a Prone target; crouching ground pickup remains intentional).
Close Ikemen GO; back up existing data/pit/combat.zss and README.txt.
Merge data/ into the game root, replacing these two files only.

CONFIRMED: A fighter who is crouching at the committed stun contact
remains crouching during grounded Stunned, including knockback. Receiver
stateType C is the posture test (not Down input). Crouch-to-stand is
stateType S. Airborne, Prone, and paired grapple/throw states still take
priority. The old Stunned deadline and duration calculation are unchanged.
Recovery samples Down: keep crouching (11) or perform the normal rise (12).
Standing Stunned reactions continue exactly as before.

Technical contract: PitGroundStunState routes grounded reactions.
9130 crouched Stunned (physics C, movetype I, ctrl0);
9131 crouched knockback (physics N, movetype I, ctrl0).
Both reuse existing animation 5025, the native crouch-hit recovery pose.
Both prototypes already contain that animation with low Clsn2 (maximum
height 62, no attack boxes). It is a crouching hit-reaction hurtbox, not
the exact idle-crouch box profile. No native HitDef or damage handling.
9131 keeps the exact old 9105 movement: up to 12f slide and the original
world direction/speed, including facing correction on another contact.
Both release on original Stunned expiry, with slide completion required
for 9131 as before. Standing turn, crouch turn, persistent status
enforcement, hit reactions and blocked Power preserve appropriate pose.
No new Combo routes, status or Chain/Brutality scaling.
04.0A anti-grapple gate and diagnostics preserved. No character/asset/HUD
replacement. Both peers must use the same stable v1.0.0 MAIN.

CTRL+D: CROUCH STN = 0 not in a crouch stun state, 1 crouched Stunned,
2 crouched knockback state (stays 2 through original recovery until exit).
STN/remaining and CON-scaled duration diagnostics remain unchanged.

PASS/FAIL TESTS (runtime acceptance)
[ ] 1 Game loads both prototypes, no errors, CROUCH STN=0 at neutral.
[ ] 2 Crouching Attack loses to eligible Defense counter; victim stays
      crouched, STN 48 base, no voluntary action during Stunned.
[ ] 3 Crouching participant in A/A or D/D eligible clash stays
      crouched (30 base), standing participant retains standing reaction.
[ ] 4 Crouching Defense blocks eligible Power; no HP/Armor loss as
      before, still Stunned/knocked back in 9131, CROUCH STN=2.
[ ] 5 Eligible ordinary Power hit on crouched target preserves crouch
      and same damage, 30f base stun, 12f knockback motion.
[ ] 6 Eligible Cutting Slash/special strike hits crouching target:
      preserves low stance on grounded stun, same move-specific effects.
[ ] 7 Release Down during crouch stun or slide: do not stand before
      lock ends; after recovery normal Speed-scaled rise.
[ ] 8 Hold Down through recovery: return to crouch with A/D available.
[ ] 9 Press Down during standing Stunned: old standing reaction remains.
[ ] 10 Compare short/long stun on Heavy and All-Rounder; original
       CON scaling, max-deadline reapplication and Stamina regen preserved.
[ ] 11 During crouched stun, eligible low hits still connect; unobscured
       high hits that miss crouched reaction boxes still miss; no new
       invulnerability or extra damage; keep the visual/geometry low.
[ ] 12 Reverse P1/P2, both corners and cross-up while crouched sliding;
       world direction remains away from committed source.
[ ] 13 Airborne counter, Uppercut, Head Throw and Prone/ground pickup
       still use original reactions; no stuck control or new recovery.
[ ] 14 Repeat ordinary/counter grapples and test 04.0A cooldown,
       unmodified hit/block/throw/route resources and Super/HUD.
[ ] 15 KO/next round clears status, controls return normally; verify
       synchronized online match (both PCs same MAIN, no TEST).
Static source contracts and 25,600 modeled posture, deadline and
direction cases passed; this is NOT Ikemen runtime or network validation.
Baseline combat.zss SHA256:
5df6b9d0f1a1445bb3d4c99fa53656412d72872d03167d2d8d629f400decf2b8
New combat.zss SHA256:
282a2454503158152fad4da8e2dfdfc49871b5f69b4d40fc64a095f295122a25

--- Historical 04.0A log and future Chain decisions follow ---

THE PIT - DEVELOPMENT 04.0A MAIN - ANTI-GRAPPLE SPAM
Prerequisite: 03.8A.2b MAIN with all preceding 03.8 MAIN patches.
Close Ikemen GO, back up data/pit/combat.zss and README.txt.
Merge data/ into the game root and replace these two files only.
No new character files, sprite/animation edits, TEST fixture, or Chain
damage. Use identical MAIN source on both online peers.

CONFIRMED DESIGN: a successful ordinary/counter hold releases as before.
The victim's scheduled release protection and Stunned deadline determine
the fresh-grip admission lock. The grappler cannot start a new basic
standing or crouching grip (including A->C intermediate and D->C->C
fresh C) until max(release tick + max(base, scaled release),
victim's Stunned deadline at release) + 10 ticks.
10 ticks is a provisional playtest value, fixed and not AGI/CON scaled.
No resource cost or Combo-route mutation occurs due to rejected entry.
The guard is mirrored in collision/commit paths for fresh grabs.
Ordinary whiffs, other actions, Shoulder Bash, paired finishers
(Head Throw, Uppercut, Sweep) and original release timing are unchanged.
Successful paired finishers keep their existing knockdown/pickup rules;
only ordinary/aborted-pair releases set this new deadline.
Standing C remains ineligible against Prone, and crouched C remains
eligible for ground pickup after any applicable release cooldown.
Because this is human-controlled 1v1, the deadline is stored on the
released victim; their only opponent sees it as outgoing grip cooldown.
An unrelated later stun does not extend the deadline. Round reset clears it.

CTRL+D: GRIP CD = frames until this fighter can initiate another grip on
opponent; PROTECTED = frames until opponent can initiate grip on this
fighter. Both zero at start. These fields are diagnostic, not HUD changes.
Expected release timing (unmodified stun duration + new gate):
Victim                  Ordinary release     Counter release
All-Rounder (CON5)      stun12 / CD22        stun24 / CD34
Heavy (CON8)            stun 9 / CD22        stun17 / CD34
CD is measured from the release tick, not contact. Longer existing
Stunned at release is respected. One-tick display/order boundaries
should be confirmed in engine; admission requires gameTime >= deadline.

PASS/FAIL VALIDATION (local runtime required)
[ ] 1 Both characters load, match starts cleanly; GRIP CD and PROTECTED=0.
[ ] 2 A ordinary C vs A: same damage, 37f hold, 12f release stun as before.
[ ] 3 Repeat C immediately after release, no second new grip begins
      during positive CD, no C animation or deducted C Stamina on rejection.
[ ] 4 Victim can move/attack/use Power after recover and before next C
      admission. Confirm attempting Power in response can counter or hit
      incoming C in range with valid timing (not automatic invulnerability).
[ ] 5 Repeat as Heavy victim (9f scaled release; minimum 13f response).
[ ] 6 Reverse roles/slots; repeat Heavy->All-Rounder, A->Heavy, Heavy mirror.
[ ] 7 Successful Control counter vs Defense retains 32f hold and scaled
      24f-base release; CD34 for CON5 and CON8.
[ ] 8 Neutral A/C trade still deals both committed damage legs and grants
      exactly one grip, then same cooldown on ordinary release.
[ ] 9 Once CD reaches 0, fresh legal standing C can initiate normally.
[ ] 10 An ordinary whiff does not set the CD; normal 75% Stamina charge
       and existing recovery remain.
[ ] 11 During CD, freely test A, D and P (no added restriction);
       correct costs and hit/defense/counter outcomes.
[ ] 12 A -> C fresh intermediate: cannot create a grip during CD;
       works after CD on a fresh valid press within the input window.
[ ] 13 Heavy D -> C fresh opener blocked during CD (including active
       Defense cancel); after CD, valid D-C-C route still works.
[ ] 14 All-Rounder D+C Shoulder Bash remains a strike; may execute
       during CD if otherwise legal and costs/damage/effects unchanged.
[ ] 15 Heavy Head Throw D-C-C: fresh finisher after >=20f in valid hold
       not blocked; damage once on landing, stun and Prone unchanged.
[ ] 16 All-Rounder A-C-P Uppercut and Heavy C-P Sweep remain legal
       paired follow-ups; no duplicate damage or blocked release.
[ ] 17 Standing C still cannot pick up Prone; crouched C can pick up
       a Prone target after any applicable CD; legal low contacts retained.
[ ] 18 Test at both corners and with both fighters Exhausted in separate
       tests; no stuck state, no changes to current Exhaustion rules.
[ ] 19 KO during/after grip; next round fields reset, Super carries
       and all initial pools/Armor behavior preserved; HUD same 03.8A.2b.
[ ] 20 Both peers identical stable-v1.0.0 MAIN; online rematch, reverse
       P1/P2 and ordinary/counter release, verify no desync or regression.

Static checks: baseline combat.zss verified SHA-256
09c32dad7553ce916a0c3a6f2909d56d6a45a2a10f8c6121a04d5c5baaa582dd.
Checked source guards and unchanged damage, Super, Stamina, HUD, paired
state, crouch and status functions; modeled 60,600 release/gate cases
across CON1-10, 12/24f, preexisting stun, two slots and timing boundaries.
This is NOT engine execution, rollback validation, or user acceptance.

DEVELOPMENT 04 DESIGN RECORD (not implemented in this patch)
- 90f Chain Window; qualifying successful interactions refresh it.
- Standalone hits, standalone successful blocks/counters and Combo
  openers refresh only. Only a successful recognized continuation of
  a Combo increments the count AND uses the incremented count for
  additive Brutality on that very action.
- Hit means valid contact, not necessarily HP damage; a successful
  defensive action must block/counter. Whiff does not count/refresh.
  Prior whiff is not a bar to credit on a successful valid continuation.
- Defense vs Power: both retain Chains, refresh if contact earned,
  eligible continuations independently count, despite associated stun.
- Stunned, Dazed (future), Exhaustion, Prone interrupt; knockback alone
  does not. Preserve earlier approved exception for Defense vs Power.
  Grappled victim policy to reconcile during 04.1 design/implementation.
- Multi-hit: one component per action; no artificial count cap to start.
- Chain stays separate from Combo timing; not yet wired. Crouch Stunned
  deferred to next independent patch; no status behavior altered here.

--- Historical 03.8A.2b log follows ---

THE PIT - 03.8A.2b MAIN - FINAL SUPER HUD SPACING
Prerequisite: 03.8A.2a MAIN, NOT TEST. Close engine and back up.
Merge data/ into the game root; replace the three named files.
Super label removed; frame baseline y20 -> y37, interior y18 -> y35.
Horizontal coordinates, node count, thickness, glow and fill unchanged.
LifeBar, Armor, STA, win indicators, names and portraits unchanged.
No gameplay changes. Supersedes only the HUD label/spacing in Rules
v1.5 and Handover r7. Final spacing awaits runtime validation.
[ ] Both sides: no SUPER text; framed nodes sit immediately above LifeBar
    without overlap (including full nodes/glow).
[ ] Verify names, wins, timer, Armor and STA; both fighters, reverse sides.
[ ] Resource credit, carry-over and debug values unchanged.
[ ] Ensure identical MAIN on both PCs for online tests.
--- Historical 03.8A.2a log follows (HUD superseded) ---

THE PIT - 03.8A.2a MAIN - COMPACT TOP HUD / DOCUMENTATION CHECKPOINT
Prerequisite: 03.8A.2 MAIN, NOT TEST. Close Ikemen GO; back up; merge
data/ into root and replace the four named files. No chars/ replacement.
If TEST installed, restore 03.8A.2 MAIN before applying this patch.

Changes: native single-fight LifeBar y40 -> 48; all Armor/Stamina
overlay elements shift +8 together. Super nodes x147..437 / 842..1132;
frame baseline y20, interior y18, SUPER caption centered below at y38
(1280x720 HUD). Retains original 18px thickness, metal frames, glow,
100-point nodes, mirrored inward-to-outward filling and debug values.
No changes to combat, tick logic, resources, move data, glyphs, sounds,
timer, portraits, fighter names, or native win indicators.

Acceptance: 03.8A.2 Strategy reported working; 03.8A.2a HUD not yet
runtime-validated. Validate:
[ ] Both fighters load, empty/partial/full nodes (4/3); all full nodes glow.
[ ] Super fits between portrait and WINS; caption within its own row;
    Health, Armor and Stamina remain aligned. Both native round icons
    visible after a round win and full fighter names unchanged.
[ ] Reverse slots, mirror match, windowed/fullscreen, both stages;
    hide bars, next round Super carry-over, new match empty.
[ ] Exhausted orange + threshold marker stays aligned; gray fighter pulse.
[ ] Heavy starts with 100 Armor; Armor strip tracks actual remaining pool.
[ ] Basic hits and a Strategy event still award expected amounts;
    normal moves, combos, Prone and Exhaustion unchanged.
[ ] Both PCs same MAIN before any online play; no TEST fixture.
Static geometry and patch scope verified, engine validation is local.

--- Previous development log (historical; current HUD overrides) ---
THE PIT - 03.8A.2 MAIN - STRATEGY GENERATION
Prerequisite: 03.8A.1 MAIN, preferably validate/commit 03.8A.1b HUD first.
Close engine. Back up. Merge data/ into the game root and replace named
files (do not replace/delete entire directories). Cumulative HUD fixes
included. Both online peers must install the same MAIN. Never use TEST
online or commit fixture files. Character stats and native motif unchanged.

VALIDATION - Ctrl+D: SUPER points/cap, NODES, BL, RNT and STG.
WHY 1 prevention, 2 Prone, 3 vulnerable, 4 drain, 5 Armor.
PAID = actually credited; REQ = requested before Super cap, both for
latest Strategy event. Each number below is an increment, not match total.
Start fresh or below cap; isolate listed event from other rewards.

A. HUD AND BASIC GENERATION
[ ] Load both fighters, A capacity 400, Heavy 300; empty nodes.
[ ] Bars clear names/win icons incl. at least one round won, thick framed,
    SUPER only; complete nodes glow, partial stays gold, both sides.
[ ] Ordinary A mirror Attack: attacker BL+10, recipient RNT+10, STG+0.
[ ] Ordinary A->Heavy Attack (100 Armor): BL+5, Heavy RNT+10, STG+0.
[ ] Heavy->A Attack: BL+7.5, RNT+15, STG+0.

B. PREVENTION (successful committed branch only)
[ ] A Defense counters Heavy Attack: A STG+15; no damage reward.
[ ] A Defense blocks Heavy Power: A STG+30, no damage reward, as prior.
[ ] A Attack counters Heavy Power: A STG+30; if Heavy has sufficient
    Armor, A BL+5, Heavy RNT+10, A total +35; no duplicate.
[ ] Heavy Control counters A Defense: Heavy STG+10 plus BL+3.75 for
    15 HP damage; A RNT+7.5. Defense uses defeated fighter STR.
[ ] A Power counters Heavy Control: A STG+7.5 plus BL+10 for 40 Armor
    damage; Heavy RNT+20. Repeat Pre-Active interception.
[ ] Reverse P1/P2. Whiffs and standing same-action clashes earn no STG.
[ ] Combo counters use their actual raw variant damage, not basic raw
    damage. A Body of Steel counter victim still counts as Defense.
    No prevention award from ordinary or neutral Attack/Control trade.

C. REAL STRATEGY EVENTS
[ ] A Defensive Dash: first 25 Armor, STG+6.25; second 19 Armor,
    STG+4.75 (same-slot diminishing). If a real block occurs, add that
    separately. Heavy Body of Steel: 50 ->12.5; 38 ->9.5.
[ ] No starting Armor/HP, Stamina costs, jumps or regeneration award STG.
[ ] Living opponent actually lands Prone: A +10 or Heavy +15, once.
    Uppercut, sweep, bash, throw and air counter as applicable; reward
    occurs on actual entry, not launch. Rehit/refresh Prone no new entry.
[ ] Actual stamina drain from Palm/Sweep awards half of positive STA
    removed (each prototype STG50). No credit for negative debt.
[ ] A hits Exhausted A for 20 HP: BL+10, STG+5, victim RNT+10.
[ ] A hits Exhausted Heavy for 20 Armor: BL+10, STG+5, victim RNT+10.
[ ] Heavy hits Exhausted A for 30 HP: BL+7.5, STG+7.5, victim RNT+15.
[ ] When target recovers from Exhaustion, ordinary BL formula returns.
    A hit that itself creates Exhaustion by drain does not retroactively
    earn vulnerable damage reward. Dazed runtime deferred.
[ ] Cap applies to all rewards, no overflow. New round preserves pools
    and category totals, resets latest-event fields; new match clears.

D. REGRESSION / NETWORK
[ ] All 16 standing interactions, both directions, air counter, crouch,
    combos including Head Throw and Uppercut, Prone and knockback,
    Exhaustion, stamina debt and armor diminishing unchanged.
[ ] No duplicates from sustained action, repeated contact, neutral trade,
    lethal hits or simultaneous lethal hits. No stuck characters.
[ ] Run 2+ local matches, then identical MAIN online with both player
    roles; compare point totals, winning icons, round carry-over.
[ ] Restore MAIN after TEST; Z/c fixture actions disappear.
Static source, archive and formula checks only; editor/engine runtime
and multiplayer still require your validation. Burning, Dazed itself,
healing abilities, Super spending and other attributes remain future work.

--- Previous development log (historical; current rules override) ---
THE PIT - 03.8A.1b - SUPER HUD REFINEMENT
Install over validated 03.8A.1 MAIN. Close engine; back up; merge data/
into game root and replace named files. No character files changed.
- Super frame baseline y=190 (1280x720); previous row y=130 collided with
  native WinIcon y=120 and Name y=145. Neither native element changed.
- Framed 18px nodes, gold partial fill, complete nodes pulse brighter
  through six shades in a 120-tick loop. Label SUPER only. Both sides
  fill from center outward. Exact points/nodes live at the end of Ctrl+D.
- Validate empty, partial, exactly 100, multiple completed and full
  capacity, both sides, reverse fighter order, round wins incl. icons,
  long name, different resolutions, hide bars and fresh match.
- No changes to gameplay, resource math or characters. Repeat ordinary
  Bloodlust/Resentment gain and a round transition to confirm.
- Both peers need the same MAIN version; static checks only, runtime
  and online validation remain local.

--- Previous development log (historical) ---
THE PIT - 03.8A.1 - SUPERNODE / BLOODLUST / RESENTMENT
Prerequisite: online-tested 03.7C.2 MAIN, exact 146-file baseline supplied
19 Dec 2026. Close engine, back up folder, merge this archive's data/
and chars/ into the game root, replace named files; never delete entire
directories. Both online players must apply identical MAIN patch.
Do not use test package online. See SUPER_DESIGN.txt for active/deferred rules.

Ctrl+D: SUP points/max, SUP UNITS (1/10000 point), BL/RNT accumulated
credited amounts, LAST KIND 1 BL / 2 RNT, PAID actual gain, REQ requested
before cap. HUD shows floor(points), not rounded, segments of 100.

All expected values below are increments from zero or last noted value
(avoid cap; start a fresh match for examples). Base raw Attack A is 20/30.
Use idle target, single ordinary A, no other resource-generating events.
1. Both fighters load, stats unchanged except capacities. A 0/400, 4
   segments; Heavy 0/300, 3. Gold fill below Stamina, mirrored, no old
   native 0-power bar. Life/Armor/Stamina/win icons still visible.
2. All-Rounder mirror, single A: 20 HP loss. Attacker +10, target +10.
3. A->fresh Heavy, single A: 20 Armor loss and no HP loss.
   Attacker +5, Heavy +10. Heavy RES does not reduce Armor loss.
4. Heavy->A, single A: 30 HP loss. Heavy +7.5, A +15.
5. Heavy mirror, single A: 30 Armor loss. Attacker +3.75, target +15.
6. A->Heavy, first lower his Armor from 100 to 10 (e.g. A attacks totaling
   90 raw; any valid move). Then single A: 10 Armor +9 HP loss.
   A +7, Heavy +14. Use actual losses if another setup was used.
7. Whiff, movement, jumps, no-damage block/counter, damage-free clash,
   Defensive Dash/Body of Steel grants and pure Prone entry: no Super
   from these events yet. Real damaging counters/finishers earn only
   ordinary damage credit. Exhausted target still ordinary formula for A.1.
8. Attack/Control neutral trade: both damage transactions earn correct
   credit, including reverse P1/P2. Real connected grapples, every
   combo finisher including landing Head Throw, Uppercut, low hit against
   Prone: pay only actual damage once, including Prone Armor multiplier.
9. Lethal hit awards actual remaining Health/Armor only; no overkill
   and no duplicate credit. Simultaneous lethal trade awards both legs.
10. Reach >100, >200, >300, cap: gold segments fill sequentially,
    no overflow. Fractional points retained (test Heavy mirror).
11. Round two starts with previous Super, renewed Health/Armor/Stamina,
    and no free Super for starting resources; new match starts empty.
12. Regression: all standing wheel pairs, air counter, both Prone paths,
    combos, resource bars and Exhaustion still work. Super cannot be
    spent and does not activate any native super moves.
13. Both PCs identical MAIN patch, then local Versus and online match:
    same Super HUD, damage, resources, end-round and new-round totals.
    Run more than one match and reverse host/player roles.
Static checks performed; engine and network runtime require local validation.

--- Previous development log ---
THE PIT 03.7C.2 - UPPERCUT LANDING AND MULTIPLAYER RECOVERY

Confirmed: All-Rounder's A-C-P Uppercut launches as before, then applies
Prone ON LANDING, without applying additional Stunned frames. Existing
Stunned from other hits is preserved. Uses the existing Speed-based Prone
timer and crouched recovery. Damage and Stamina commit at the original hit,
never again on landing. A living target landing receives the usual Strategy
credit once (10 for All-Rounder); Super remains dormant. No other move,
damage rule, resource rule, art asset or timing has been rebalanced.

Main archive: install over 03.7C.1a MAIN by merging data/ and chars/.
Full synchronization archive: contains complete reconstructed data/ and
chars/ from the original supplied baseline and cumulative MAIN overlays,
including the two character state files from 03.4C that were omitted
from later overlay packages. Install into a separate working copy of
the same stable v1.0.0 engine. Back up and replace data/ and chars/ there
to avoid stale files; do not overwrite the original/validated backup.
It is NOT a complete standalone game: engine, stages, screenpack
dependencies outside data/chars, sound, external scripts, etc. must be
from the SAME working installation. If you have made independent edits
since the supplied baseline, preserve them in your original folder.
No TEST fixtures in these archives.

Troubleshooting sequence:
1. Both start the synchronized game in offline Versus, same stage, each
   matchup and reversed positions. If friend cannot play offline, stop
   online tests. Test a separate clean unmodified v1.0.0 extraction.
2. Back up local save/ (rename to save_backup; do not delete) and allow
   Ikemen to regenerate settings if the fresh game fails only on that PC.
   Reconfigure controls as needed. If a clean unmodified copy also fails,
   capture exact failure, Windows Reliability Monitor/Application event
   error, and console output if available. Do not disable antivirus.
3. Only when both can play offline, test Network Versus (same stage,
   normal single fights). Ensure both select the same Netcode setting,
   first Delay-based if available. Then test Rollback separately; swap
   host if needed. Do not change combat code or network forwarding
   blindly: successful character select does not prove match transport.
4. Compare full-folder content and exe hashes if behavior differs.
   The full snapshot contains a SHA256 manifest of supplied data/chars.
5. Keep separate 02.6.2 validated build; if synchronized current build
   fails online with both working offline, test the exact older build on
   both PCs to determine whether failure is specific to current code.

Validation: A-C-P successful grip; launch remains 36 ticks; Prone starts
only on ground impact; no new Stunned; normal get-up/crouch; Heavy's
Speed governs his recovery (48f unexhausted, vs All-Rounder's 30f).
No duplicate HP/Armor loss or Stamina charge on landing. Repeat in both
P1/P2 positions, near corners, mirror match, KO hit and next round;
no stuck states or duplicate Strategy. Recheck Head Throw, Shoulder,
Palm, Sweep, Jump Kick, airborne counters, movement, HUD, Exhaustion.
Online validation remains pending until both PCs pass. No engine
runtime available here; archive and source checks only.

--- Previous development log ---
03.7C.1a HOTFIX: corrected five redirected StateType comparisons. No gameplay changes.

THE PIT DEVELOPMENT 03.7C.1 - JUMP, KNOCKDOWN AND COMBO REFINEMENT
Install over 03.7C. Both fighters retain attributes, starting pools, prior
HUD colors, resource math and existing combat wheel. All files cumulative.

CONFIRMED DESIGN CHANGES (18 Dec 2026):
* Ground jump and air jump cost 2 Stamina each, charged once in full.
  Requires positive Stamina; admitted jump may incur debt, same as basic
  action admission. No double jump while Exhausted, including positive
  Stamina below recovery threshold. Ground jump with positive Stamina is
  still permitted. Backward hop/dash and Jump Kick keep their existing
  costs; no additional charge for the Jump Kick's built-in flight.
  Existing regeneration while airborne remains in force.
* Both have jumping Attack (native supplied strong jump punch animation),
  raw 100% STR, ordinary A cost5 (75% entry / 25% hit), ordinary Attack
  category. One aerial Attack per admitted jump; retains flight momentum.
  A real airborne direct-counter loser falls Prone; both airborne mutual
  clash participants also fall Prone. Existing standing clashes unchanged.
  Ordinary airborne hits do not automatically knock down; ordinary
  Control is not allowed to grapple airborne targets.
* Normal standing Defense may be canceled during active phase with a
  fresh valid A/C/P input. A valid combo takes priority; otherwise the
  normal action begins. Normal crouch D can cancel into crouch A or
  ground-pickup C when legal (no crouch Power). No startup, Stunned,
  Exhaustion combo, or buff-animation cancels. Defense used as an active
  cancel qualifies as an initiator, but not as a successful block/counter.
  A whiffed/canceled D retains its 75% entry cost. Existing D+D preserved.
  Heavy D->C active cancel is a completed, non-successful D for Head Throw.
* Shoulder: forward drive +27% (2.2 -> 2.8 per base tick), conditional
  knockdown now carries at least 20 base Stunned frames ON LANDING.
  Direct counter 48 base unchanged; ordinary non-prone hit stays 18.
* Palm, Sweep, Pushing Stance, Jump Kick and Shoulder share a falling
  trajectory + tumble sprites + landing impact pose. Damage and costs
  commit once at contact; Prone/Strategy only commit at landing. Stunned
  starts at contact and the configured landing stun is reapplied on
  impact, guaranteeing full ground stun before Speed-based get-up.
  Flight lasts 18f from ground (up to 34f for high airborne targets).
  Additional eligible contacts do not reset the fall or duplicate credit.
  Existing Head Throw landing transaction unchanged.
* Uppercut explicit 36-tick arc, approximately 84 units peak plus
  starting lift; selected rise and fall poses. Prone on landing; no new Stunned.
* Pushing Stance: 46 base frames retained, 16f anticipation/pre-active,
  snaps open at frame16, 10f active and 20f recovery. New original sharp
  metallic strike/guard sound at opening. Route A+P remains standalone.
* Sweep quickly crouches (5 base frames before active instead of 10),
  still 36 total; shared knockdown when successful grip qualifies.
* Jump Kick route now D+P+P (D4+P9+finisher15 = 28 full gross).
  First P is normal Power, not Pushing Stance. Either P counter qualifies.
  Second P now explicitly wins against Control, including pre-active
  interception; otherwise remains uncounterable. A+P+P no longer routes.
  +25% approach speed (3.6 -> 4.5, still stops short of opponent).
  Finisher preserves flight after counter, lands in crouch animation and
  remains crouched if Down held on recovery. Prior low descending
  Prone-contact permission and no duplicate Strategy remain intact.

PROVISIONAL decisions: jump positive-stamina admission/debt, one attack
per admitted jump, airborne clash knockdowns, extra landing stun, arc
duration/height and move velocity/animation timing. Playtest and approve.
Potential balance concern: air movement still regenerates Stamina by
existing rules, so a long jump may net positive even after 2-point cost.
No change to this validated regen rule without approval.

Ctrl+D: JUMPS=count COST=gross jump expenditure (also included in SPENT),
FALL=sourceID/landing stun, AIR A=one-use latch. ROUTE PCTR marks first
Power counter in D-P-P. Existing counter/Prone/Strategy/STA telemetry stays.

TEST ONLY fixture: unused engine c (not Control/x) sets near-zero stamina;
Down+c sets debt; Z / Down+Z apply Prone/Stunned+Prone for isolation.
Restore MAIN after fixture. No engine runtime validation in this workspace.

--- Previous log ---
THE PIT - 03.7C - COMPLETE FIRST MOVESET / PLAYTEST BUILD
Install over validated 03.7B.1 (or optional 03.7B.2 checkpoint). Close game,
back up first, extract ZIP and merge data/ and chars/ in game root. Overwrite
same-name files, do not replace entire directories. Back up fight.def
especially if UI was modified locally. Do not overwrite validated online
02.6.2 backup. Both fighters keep existing folder names and attributes.
See COMBO_DESIGN.txt for full move list, raw damage and provisional values.
A/D/C/P refer to Attack/Defense/Control/Power. Costs exclude regeneration.
HUD: silver Armor, blue/orange Stamina, native Super below, gray pulse
when Exhausted. 8/s All-Rounder, 6/s Heavy; half while Stunned. See 03.7B.2.
TEST archive only: C-button fixture (unused engine c, not Control/x) and
Down+c force near-zero/debt; Z and Down+Z apply Prone/Stunned+Prone. Do not
commit test build, reinstall 03.7C MAIN after fixture. In Ctrl+D you can
inspect COMBO PREFIX/WINDOW/MOVE/LAST/COUNT and ROUTE DCTR DBLK CCTR PCTR
GRIP as well as existing damage, armor, Stamina, timings and status lines.
Recheck the complete game before committing. Native Super remains dormant.
Suggested commits, only after PASS:
    03.7B.2: refine stamina/armor HUD and regeneration
    03.7C: complete first All-Rounder and Heavy combo movesets

--- Previous development log ---

THE PIT - DEVELOPMENT 03.6A.1 - STAMINA REGENERATION REBALANCE
Prerequisite: 03.5D validation. This archive is cumulative; includes 03.5D
throw + new resource ledger. Do not install earlier patch on top except
to roll back. Test fixture is a separate archive; restore 03.6A.1 main.
Confirmed 18 Dec 2026: documented prototype costs, 75% on initiation,
25% on successful connection; only positive Stamina permits starting.
Can overspend into negative; finish already admitted action normally.
Attack 5, Defense 4, Control 7, Power 9, Heavy throw follow-up 15.
All are individually configurable in each kfm.const. Crouch variants same.
Whiffs, losing counters, mutual clashes pay 75%; counter winners,
successful Defense and both neutral A/C or D/P participants pay full.
No duplicate cost if Attack connects before the neutral grapple. Throw
follow-up is a guaranteed connected grip; charge its full cost immediately
on admitted fresh press, even if landing occurs after thrower can act.
No extra cost when landing. If no positive Stamina second C cannot throw.
Do not apply persistent Exhausted or full-restoration combo restriction
yet (03.7), so combo can still be attempted again once positive in 03.6A.

03.6A.1: designer requested one-third of original regeneration.
Regeneration 6/s base * attribute rate(Vitality), 60 simulation ticks/s.
Balanced VIT5 6/s = .1/tick, Stunned 3/s = .05/tick.
Heavy VIT3 4.5/s = .075/tick, Stunned 2.25/s = .0375/tick.
Stunned halves regeneration, including while Prone. Otherwise involuntary
states regenerate at normal rate, including held/thrown victim, knockback
when unstunned and Prone recovery. No regen during action startup, active
or Power pre-active, or grappler's pre-recovery hold. Final 14f grapple
recovery and post-release throw animation recovery regenerate. Walking,
jumping, crouching, turning and idle regenerate; engine-paused time and
between-rounds don't tick. Round reset to own maximum. No native meter,
no Super generation, no resource HUD redesign yet. Rounded to .0001 point
to preserve the Heavy half-rate. A completed expense remains in the PAID
diagnostic even if recovery replenishes some or all of the live pool.
Debug STA ACT (1/2/3/4 basic, 5 throw), PAID/normal cost SET successful,
N number of initiated components, SPENT accumulated gross cost, GAIN
accumulated actual regeneration, REGEN eligible and RATE current /s.
Total spent checks: whiff A/D/C/P 3.75/3/5.25/6.75; full 5/4/7/9.
Heavy whiff D + successful grapple + accepted throw=25 gross (3+7+15);
successful D + successful grapple + throw=26 gross. Net pool differs
due to regeneration. Balanced and Heavy start 75/50; no cap overflow
or zero clamp. Attack starting at exactly 1 yields -2.75 at startup and
-4 if successful before recovery; debt regen allows basics when >0.

VALIDATION: first validate 03.5D separately. Then install 03.6A.1 main:
A. Load A/B both positions, correct 75/50 pool, other resources unchanged.
B. Test each whiff, hit, counter, clash and both neutral interactions.
   Check PAID and SPENT, not just remaining STA (regen starts in recovery).
   Both roles. Blocked Power and Defense both full cost, same-action clash
   both 75%, counter winner full and loser 75%. Attack already connected
   before neutral grapple should not double charge. Ground pickup full.
C. Startup/active/preactive freezes regen; recovery, idle, movement restore.
   6/4.5 normally; 3/2.25 while Stunned, and normal Prone after Stunned.
   Held/airborne victim normal unless Stunned. Grappler recovery only;
   thrower regen only once released. No cap overflow or regeneration at KO.
D. Heavy DCC spends 15 exactly once on accepted follow-up, no extra
   at landing; early/held/late C pays no throw cost. Whole sequence gross
   25 if D whiff, 26 if D successful. Check damage/status unchanged.
E. Install 03.6A.1 TEST (optional after A-D). Mapped unused c button sets
   source STA=1; Down+c sets -5 (both only idle/crouch, no damage).
   Immediately attack from near 1, observe pending cost/debt; near -5
   basic action blocked until positive (movement stays possible).
   Z / Down+Z remain the previous Prone and Stunned+Prone fixtures.
   Run both player positions and check regeneration while both simultaneous
   vs after STN. Test held victim with debt if feasible. Confirm no
   infinite negative initiation, no charged rejected command.
F. New rounds restore own 75/50 and reset gross ledger. Reinstall 03.6A.1 main;
   c and Z no longer change pools/status; normal Heavy throws still work.
G. All 16 standing relationships in both slots, all new prone/crouch behavior
   and status, turning and throw prior mechanics remain intact when there is
   sufficient Stamina. Super unchanged. No stuck characters and no fatal
   or duplicate hit. Online remains pending. Don't add fixture to Git.
No executable available here; archive/static checks only; runtime pending.


THE PIT - DEVELOPMENT 03.5D - OVERHEAD THROW CONTINUATION
Prerequisite: 03.5BC accepted locally by designer.
Install at game root; overwrite the shared combat source and both character
folders' supplied files. 03.5D has NO Stamina gameplay changes.
The legacy 03.5BC placeholder forward toss is replaced by the actual existing
prototype AIR animation 810 (thrower) and 820 (victim), starting at element 6
after the existing grapple reaches its held pose. No new sprite or AIR asset.
The lift uses the existing authored animation timing and paired offsets.
Default rearward throw only; the optional original hold-forward variation is
not implemented. At throw time 17 the victim is released into state 9114 and
flies using the original launch direction/speed and gravity (world-space rear
direction 2.8, y=-7, gravity .4); source continues the authored recovery to
time 47. No native hitdef/targetlifeadd, recovery roll, bounce or native gethit.
The victim, not the source's recovery clock, owns ground-contact damage.
On downward contact with ground apply the single full STR hit using pre-Prone
Armor and Resistance; only then apply Stunned (30/90 base, CON) and Prone
(30 base, SPD), if alive. Existing earlier Stunned may remain during flight,
but the throw-specific status does not start before landing. Bound/flight
states reject unrelated ordinary combat; Prone recovery has no invulnerability.

D->C window unchanged (30 ticks); first C still must successfully grapple.
Second fresh C held-input edge allowed only at hold t>=20 and before release
(t=37 ordinary /32 counter). Earlier presses do nothing; must release then
press anew within window. Holding C cannot auto-throw, including across t20.
Debug DCC WAIT/HOLD shows ticks before window / to ordinary release; THROWS
increments upon landing, BASE is the last landed Stunned base.
No new general combo engine. All earlier attribute values, Stamina/Super
inactive, Prone/crouch and ordinary grapple durations unchanged.

03.5D TEST: Heavy vs Balanced, D whiff and actual successful D counter,
then grapple, release C, press again after WAIT 0. Early C and held C
cannot trigger; late C after release is ordinary input. Validate 37/32
holds, t20 through release-1 accepted, both slots and corners; overhead
pose, rearward trajectory, no throw-specific STN/Prone until landing,
same 30 added raw damage once, BASE30/90 and CON/SPD behavior, KO safety.
Verify standard standing A/D/C/P, all counters/clashes, Prone/crouching
rules, turning and ordinary grapples; restore full starting pools new round.


HISTORICAL RECORD - 03.5BC AND EARLIER (superseded by above)
THE PIT - DEVELOPMENT 03.5B/C - Prone, crouched actions and Heavy D-C-C
========================================================================
Prerequisite: validated 03.5 Constitution and contact-facing correction.
03.5A accepted by designer, 03.5B/C PREPARED for local runtime tests.
Separate 02.6.2 online checkpoint remains preserved; online 02.7 pending.

INSTALL: close Ikemen GO, extract MAIN into game ROOT, overwrite:
  data/pit/combat.zss and README.txt;
  chars/prototype/{command.zss,kfm.const,kfm.air};
  chars/prototype_b/{command.zss,kfm.const,kfm.air}.
Retain existing other code/assets, HUD, and character profiles.
Test fixture is optional after MAIN validation. Reinstall MAIN to remove
temporary Z hook. No permanent new button or generic combo system.

CONFIRMED DESIGN (18 Dec 2026)
Unstable renamed Stunned; internal maps/functions also renamed. The
existing CON behavior, including max-deadline and release protection,
stays the same. Prone independently disallows action/movement. While
Stunned and Prone together, Stunned expires first; only then can the
30-base-frame get-up progress, scaled by GROUND Speed, half-up min 1.
New Stunned pauses recovery without resetting it. Prone is vulnerable
throughout, including rise. End at crouch; held Down stays crouched, else
normal Speed-scaled stand-up transition. Crouch A and D enabled. Crouch
C is explicitly a ground pickup against Prone only. Standing Control
cannot grab Prone; standing A/P cannot hit Prone. Crouched A and pickup
have explicit permission plus low Clsn1 overlap; no global invulnerability.
On committed pick-up, calculate damage while still Prone, then clear
Prone immediately and enter the usual grounded 37f paired hold; any
Stunned deadline remains and release adds the existing max-duration lock.
The original protection after release remains. No additional automatic
Prone application on usual Power, clashes, counters or grapples.
Existing ordinary basic hitpoints and all 16 standing wheel pairs remain.

Damage while Prone: effective RES=0, Armor rate=1.25; raw consumed =
actual Armor loss/1.25. Thus 20 raw vs 20 Armor -> 20 Armor + 4 HP;
20 raw vs 100 Armor -> 25 Armor + 0 HP; 20 raw vs no Armor -> 20 HP.
Damage which CAUSES Prone resolves before applying the condition.
Strategy credit on actual first transition: source STR * STG/100.
Balanced 20*0.50=10; Heavy 30*0.50=15. Debug credit only until future
Super generation. No credit/reset from already-Prone application,
and no Strategy on an ordinary hit merely because target is Prone.

HEAVY D -> C -> C (isolated prototype route; not general CHAIN system)
- Only Heavy has pit_dcc_enabled=1, in character [Constants].
- D need not connect. Complete D or successfully block/counter. Then C
  must be the NEXT basic action within 30 simulation ticks of regaining
  control (provisional window). A/P or a C whiff clears; new D starts
  over. Losing/clashing during D before completion invalidates opener.
- Actual D counter or D/P block earns the high-reward version; whiffed
  but completed D gets low-reward. A C opener is a standing C only;
  crouched ground pickup cannot feed another throw (anti-lock safeguard).
- First C must actually establish ordinary/counter/neutral grapple.
  Release the C button and press C again AFTER grapple contact
  (state 9102) before its existing 37/32-tick hold ends. No repeat from
  holding, pressing during startup, whiffing or pressing after release.
- Finisher replaces remaining hold, uses original forward toss prototype
  (16 tick visual paired arc, then 12 base tick AGI-scaled recovery).
  On landing once, deal 100% STR extra raw damage (Heavy=30) using
  normal Armor and RES; then apply Prone + 90 base Stunned if D earned
  a block/counter, or 30 if it did not. KO targets do not gain Prone.
  90/30 are BASE Stunned frames, scaled by victim CON. No second
  Control animation, duplicated grapple damage, generic Brutality
  accumulation, Stamina cost or active Super generation yet.
- Balance concern: high version keeps Balanced helpless 120 ticks
  before crouch; Heavy 65+48=113. Low version 60 / 70. Throw travel and
  attacker's recovery leave fewer attack opportunities. Verify corner
  behavior and no guaranteed reset loop. Visuals reuse project sprites.

Ctrl+D: STN replaces U; CON base/scaled/rem/keep = last Stunned
application/remaining. PRONE 0/1 REM/total IN/OUT counters and STRAT
CREDIT (last amount, not stored Super). DCC STAGE 0 idle, 1 Defense
opener, 2 C attempt/hold, READY, SUCCESS (D actual block/counter),
WINDOW remaining, FRESH (hold has seen old command expire), THROWS
count and BASE last landed stun. Debug histories reset each round.

VALIDATION
A. Both load; A750/0/75/200, B1000/100/50/150, normal stats unchanged.
   Ctrl+D STN shows prior 30/22, 48/35 and release 12/9, 24/17.
   All 16 ordered standing pairs both slots, Power interception, 12f
   away knockback, 37/32 held grapple, Speed/Agility/turn unchanged.
B. Down held in state11: A crouch punch, D crouch guard; confirm they
   use wheel and same base damage/timing, no standing-pop at recovery
   if Down held, normal rise if released. No crouch P; crouch C only
   if opponent is Prone. Standing combos unaffected.
C. Heavy D whiff then C within WINDOW while nearby; successful grapple,
   press C again only AFTER hold begins. Target receives extra 30 raw
   (15+30 total before mitigation), BASE30, is visibly Prone. Repeat
   actual successful D>A counter then successful C and C again: BASE90.
   Repeat D/P blocked Power branch if practicable. Both player roles,
   both facing directions, near corner. B vs A and B mirror.
   A never performs throw, DCC stage not shown for A. Held C never
   auto-throws, early/late press and C whiff fail, A/P breaks route.
   Let D-to-C window expire; ordinary grapple remains unchanged.
   D loss or clash cannot arm a throw. Successful ground pickup
   cannot chain into DCC even if previous D was successful.
D. Prone after throw: no actions/movement; timer REM does not count
   down while STN active, then A30/B48; held Down exits to state11,
   can perform A/D; if not held rises to standing. No duplicate hit,
   no unsolicited Prone from regular Power. With target already
   prone, crouch A hits only on overlap; standing A/P/C whiff.
   Test 20 raw vs B Armor: 25 armor loss until it exhausts, then
   RES-free HP. Crouch C -> immediate Prone clear and normal paired
   grapple, no reset of other Stunned timer. Stun remains until
   expiry or max release. Recovery protection stays intact.
E. Temporary fixture Z: press unused Z to knock opponent Prone without
   damage (target idle/crouched/Prone); Down+Z also applies BASE90.
   Test both directions, repeat Z on prone target (no refresh/credit).
   Base 30/48 get-up; Down+Z Stunned A90/B65 before get-up.
   B against A credit15 and A against B credit10. Super unchanged.
   Test Armor math against fresh B, Prone with partial Armor and no
   Armor, range misses, crouch pickup during simultaneous Stunned,
   release to crouch, no inescapable looping. Restore MAIN: Z has
   no behavior, no fixture code; normal Heavy throws still work.
F. Rounds/KO: reset status and diagnostics, starting resources correct.
   Lethal throw (HP reaches 0) no extra damage, no orphan paired state.
   No skipped or duplicate Stunned/Prone or incorrect facing slides.
   Check no new commands or stuck states, Stamina/Super untouched.

Static checks: new state/animation IDs, balanced syntax delimiters,
function references, preserved prior damage for non-Prone targets,
Armor budget conservation, CON/SPD durations and opt-in verified.
No executable Ikemen GO available here; actual engine compile, local
playtest and online remain pending. Do not commit fixture or tag until
validated. The following sections are historical, not current rules.


HISTORICAL RECORD -- 03.5A AND EARLIER
THE PIT - DEVELOPMENT 03.5 / Constitution and contact-facing correction
-----------------------------------------------------------------------
Prerequisite: 03.4D main installed. Designer reports local validation
except wrong-direction knockback when the victim has not turned yet.
Preserve the 03.4D starting point and frozen 02.6.2 online build.
02.7 remains pending. This patch is PREPARED, not engine-validated.

INSTALL: close Ikemen GO, extract MAIN over the game root (not into a
subfolder). Replace data/pit/combat.zss, data/pit/README.txt and both
prototype kfm.const and command.zss. Existing 03.4C kfm.air/kfm.zss,
03.4A lifebar alignment, HUD assets, and other files stay unchanged.
TEST: extract the fixture ONLY after initial main tests. Then reinstall
MAIN (all files) to restore the profiles and remove ALL test logic.

03.4D.1 - CONTACT FACING
A genuine confirmed attack/contact resolves using the original collision
verdict. Before applying damage or a paired/status reaction, reorient the
recipient toward the actual attacker position. Finish a pending turn
immediately, without clearing ordinary Unstable, changing committed
action timing or creating an extra hit opportunity in that simulation
tick. The turn correction counts as completion; the existing six-frame
nonrefreshing turn grace applies to completion of a timed turn.
Damage to Armor alone qualifies; blocked Power and committed damage-free
counters/clashes qualify; a whiff or mere candidate does not. A central
damage helper also handles positive sourced damage. At coincident centers
retain facing as deterministic fallback. Power snapshots its world-space
knockback direction at contact, away from the source; later facing
changes do not reverse the existing slide. The 12f/3-unit speed and
knockback displacement have not been scaled by Constitution.

03.5 - CONSTITUTION (prototype implementation pending local tests)
rate = max(0.25, 1 + 0.125*(CON - 5)); duration = max(1, floor(base/rate+0.5))
for positive duration bases. Minimum rate is a defensive code safeguard.
Snapshot target Constitution at application; never rescale remaining
time each tick. Reapplications take max(old deadline, new deadline).
Direct A/D/P counter or Power intercept: base 48f.
Clash (each fighter independently) and ordinary/blocked Power: base 30f.
Ordinary/neutral grapple: hold 37f, then base 12f release Unstable.
Counter grapple: hold 32f, then base 24f release Unstable.
The paired hold, including its last 14f recovery, is not a status and
stays unchanged. Ordinary regrapple protection is independent and lasts
max(base release duration, CON-scaled release duration), so CON cannot
create a guaranteed grapple loop or weaken original protection.
The Speed-based turn lock, Speed locomotion, Agility phase durations,
and committed attack recovery are unaffected. Existing guaranteed
Power effects remain guaranteed. Other status effects, Might/Defense
chance and severity, Stamina costs/regen, Super gains remain future work.

CON profile             rate      U30 U48 REL12 REL24 PROT12 PROT24
Balanced 5              1.000      30  48    12    24     12     24
Heavy 8                 1.375      22  35     9    17     12     24
TEST Balanced 1         0.500      60  96    24    48     24     48
TEST Heavy 10           1.625      18  30     7    15     12     24

Ctrl+D: cycle debug player as usual; use the displayed values, since
frame capture may miss the exact first tick. TURN: P pending, F actual
facing, HIT correction count, KB last world knockback sign (-1 left,
+1 right). CON RATE: target multiplier; U BASE/SCALED last applied
base/scaled frames, REM actual remaining ordinary Unstable, KEEP=1 when
previous deadline was longer. REL BASE/U/PROT release basis, scaled
restriction and separate ordinary regrapple protection; historical
diagnostic fields persist until next application/round reset.

VALIDATION - check PASS/FAIL; record any reproduction or screenshot.
A. Main: back-hit during pending turn, particularly Heavy committed
   Power startup/recovery: Power victim rotates toward actual attacker
   before sliding away. Both sides and reversed player roles. Check
   Armor-only, unarmored, ordinary Attack and Defense-vs-Power. No
   whiff correction. No cancelled move or extra damage on damage-only
   contact; no loss of independent Unstable. Turning locks still work.
B. Main: ordinary/blocked Power, each clash, A/D/P direct counters
   and Power intercept yield table U30/U48 per received effect. A vs B
   clash has different durations. Hold/release times match table,
   correct protection even after high-CON victim regains control.
   Test ordinary and counter grapples and neutral Attack-Control.
C. Main regression: verify all 16 ordered wheel pairs, swapped slots;
   phase timings, fixed apex, Speed turns (A15/B24), recovery, Control
   interception rules, 12f slide, damage/Armor/grants/HUD unchanged.
   HP750 ARM0 STA75 SUP0/200 vs HP1000 ARM100 STA50 SUP0/150.
   Stamina/Super unchanged; rounds and new match reset diagnostics.
D. Fixture (temporary): Balanced CON1, Heavy CON10 only; all other
   stats remain main. C swaps the pressing fighter to the other side
   55 local units from opponent (center stage; not paired/airborne);
   press while turning if needed. Reproduce rear Power contact during
   Heavy's turn and both directions, verify HIT increments and KB
   moves away. Avoid simultaneous Power clash if testing ordinary hit.
   Z applies self Unstable (48 base), Down+Z applies 30 base, single
   press per application, no damage. Map unused C/Z if necessary.
   Verify fixture durations in table; when possible use slow motion or
   frame stepping to apply shorter duration before old expiry: KEEP1
   and remaining time follows old deadline. Apply longer before short
   expiry: deadline extends. No shortening, additive stacking, damage
   or resource gain; no stale lock after expiry. Check hold/release and
   regrapple protection in fixture. Restore MAIN: CON5/8, C and Z no
   fixture effect. Repeat main facing and Constitution tests.

Static verification: exact 03.4D archive baseline; old ground/air,
Agility phase metadata, damage math, Armor grants, hold logic preserved.
Rational duration model checked CON1..10 and both world-space directions.
No local Ikemen GO executable/runtime match was performed. 03.5 remains
pending designer validation. Do not tag until verified.


HISTORICAL DEVELOPMENT RECORD (03.4D AND EARLIER)
The steps below are retained for reference only. Earlier rules or
installation instructions are superseded by the 03.5 contract above.

THE PIT - DEVELOPMENT 03.4D / Turning restrictions + Heavy rebalance
-------------------------------------------------------------------
Prerequisite: 03.4C MAIN validated locally; designer reports all working.
Preserve 03.4C checkpoint and separate frozen 02.6.2 online build.
Online 02.7 remains independently pending.

MAIN: close Ikemen GO, extract into game root, replace
data/pit/combat.zss, data/pit/README.txt, and each prototype's
kfm.const and command.zss. Keep 03.4C kfm.zss/kfm.air and prior HUD assets.
No new art, engine files, buttons or permanent teleport commands.
Test archive ONLY after main acceptance. Reinstall MAIN to restore both
configs AND command.zss and remove temporary side swaps.

APPROVED DESIGN REBALANCE - 2026-12-17:
Heavy starting Armor 200 -> 100; Resistance 15% -> 10%.
Balanced unchanged. Heavy's other attributes, health 1000, STA 50,
SUP 150, STR 30, SPD 2, AGI 3 remain unchanged.
Main starting states: Balanced HP750 ARM0 STA75 SUP0/200;
Heavy HP1000 ARM100 STA50 SUP0/150; ARM resets to 100 each round.
Armor absorbs raw damage before Resistance; Heavy's HUD starts ~10%
full (Armor/MaxHealth). Against targets with zero Armor:
                         Balanced target     Heavy target
 Balanced A/C/P          20/10/40             18/9/36
 Heavy A/C/P             30/15/60             27/14/54
 Raw Armor damage (same both targets): Balanced 20/10/40,
 Heavy 30/15/60. All damage and grant logic unchanged. Example:
 Heavy with ARM10 receiving Heavy Attack loses 10 ARM and 18 HP.

TURNING (MOV-02, 03.4D prototype):
- Baseline 0.25 seconds = 15 simulation ticks at 60fps. Divide by
  GROUND Speed rate (12.5% points above/below rating 5), round half
  up, minimum one frame. Not asymmetric AIR rate, Agility, or
  Constitution. Balanced 15 ticks, Heavy 24 ticks.
  Speed 1  2  3  4  5  6  7  8  9  10
  Turn 30 24 20 17 15 13 12 11 10   9  ticks
- Measure opponent's absolute world side (facing-relative P2Dist X
  times current facing). A 4-local-unit center deadband ignores
  overlap/touching jitter. Observe actual new side, not simply facing.
  Native automatic turning is suppressed only during active opted-in
  1v1 play; jump entry no longer forcibly faces enemy. No other
  movement/action timing changes; native manual Turn used at finish.
- First genuine crossing starts an immutable deadline, not a timer
  restarted every tick or on new crossings. While pending, latest
  stable side updates but deadline never resets or cancels. One timed
  correction may end with no flip if opponent returned to original
  side; this still consumes the original timer.
- During grounded neutral control, enter turn state 9107 (standing)
  or 9108 (crouching) with no movement, no attack boxes, ctrl=0. Use
  ordinary idle/crouch pose until facing flips; deliberate provisional
  visual. Vulnerable to normal damage, grapples, knockback, and
  ordinary Unstable. A turn is logically Unstable/action-locked but
  NOT the same map/status as counter Unstable. Ignores Constitution and
  future Fortified. No native guard or immunity. The -1 command gate
  also rejects pending turns. In crouch return to held crouch or normal
  stand-up transition when released.
- DO NOT cancel committed action, scaled recovery, active airborne
  movement or hit reaction. Timer starts alongside those states, and
  only actual grounded neutral control is held if the timer still runs.
  If elapsed before neutrality, face latest side and allow control
  then, with no added wait. Ordinary Unstable and grapple/release
  retain priority; concurrent turn timer may expire while disabled.
  Do not track/start new turns while either fighter is in shared
  paired grapple states 9102/9103. Resume side observation after pair.
  Interruption cannot erase ordinary Unstable or refresh turn timer.
- At actual completion align to latest stable world side, then return
  to control. PROVISIONAL anti-lockout grace: 6 ticks after completion
  of a timed turn; a new crossing in grace is corrected immediately
  when eligible, without another timed lock and without refreshing
  grace. Fresh genuine crossings after grace may start a new lock.
  This is a tuning safeguard, not a final design value.
- Each fighter independently tracks own facing/side/deadlines in maps.
  Round end, KO/non-active opted-in context clears diagnostics and turn
  tracking. No additional stats/status generation. Online not validated.
- Existing combat states, hitbox resolver, damage, Armour, ground and
  air trajectories, Agility, statuses and grapples remain unchanged.
  If crossing changes position/facing, different contact can legitimately
  change combat outcome; compare identical contact geometry/phase.

Ctrl+D diagnostics:
 TURN P pending (1 yes), REM unelapsed deadline (0 can still be pending
   during committed nonneutral states), DUR scheduled ticks (0 in grace),
   EL elapsed from initial detection to actual finish (-1 not finished),
   N timed turn starts, C timed turn completions, G grace ticks remaining,
   GC grace-only instant corrections, SIDE latest observed side /
   committed facing side (world sign -1 left +1 right), F actual facing.
 Ordinary U still means existing persistent Unstable, not turn lock.
 For a standing fighter free at detection with no hit/interruption,
 expected DUR and EL 15 A or 24 B; real capture may appear +/-1 tick
 based on state processing/display order. EL can be longer only when
 another state deferred actual completion; deadline itself never extends.

MAIN LOCAL VALIDATION (Versus, both human-controlled, 100% Life):
A - Heavy rebalance
01 Launch without compilation/runtime errors. Correct stats; Balanced
   HP750 Armor0 RES0%, Heavy HP1000 Armor100 RES10%; Heavy HUD ~10%.
02 Hit Heavy with A and B ordinary A/C/P; raw Armor loss unaffected.
   Deplete Armor, verify new Health losses A->B 18/9/36,
   B->B 27/14/54; A->A 20/10/40, B->A 30/15/60.
   Overflow example Heavy with ARM10 receives Heavy Attack -> 10 ARM,
   18 HP. No duplicate transactions, correct outgoing/incoming debug.
03 Both reversed player slots, next round and new match restore
   correct new starting resources; no test-only grants.

B - Genuine turn tests
04 Idle same-side movement, wait, walk back/forward/crouch near each
   other without crossing; no timed lock. N/C remain 0, F facing enemy.
05 Jump forward over standing opponent, release Up (avoid second jump).
   Grounded defender's P1 REM counts down; DUR A15/B24. While locked
   no walk, jump, crouch-change or basic actions; old F held until
   deadline and then faces new side. Idle defender EL approx DUR.
06 Do same when defender is crouched (state9108): crouching hurtboxes
   remain, no acting, returns held crouch if down held (or rise if
   released); no freeze. Same durations.
07 Repeat crossing both directions, reverse character/player roles.
   Jumper maintains trajectory and is aligned only when eligible after
   landing. If turn deadline elapsed during flight/recovery no added
   delay; if not, only remaining ticks held. No instant pre-deadline
   automatic turn or forced jump-entry flip.
08 Genuine crossing during active/startup/recovery: current action
   completes facing its original direction; no forced cancel. At next
   grounded neutral control, only remaining turn ticks are held; no
   action before facing correction. Verify each character.
09 Ordinary damage hits turning fighter without cancelling restriction;
   Power/Control may interrupt via existing knockback/grapple/Unstable.
   Existing U durations, pair/release and knockback never restart or
   truncate because of turn. Turn deadline runs independently; no pair
   reposition-triggered duplicate locks during held sequence.
10 Repeated natural crossings/near overlap and corners: no auto-turn
   spam, count increases only on fresh genuine side change. No stuck
   character. Both sides eventually face correctly.
11 KO, round transitions, repeat matches: TURN counts and pending reset;
   full resources; no phantom restriction. No wrong facing at spawn.

C - Combat regression
12 03.4A/B/C: Ground rate, asymmetric AIR rate/peak and Agility whiffs
   (A20/28/28/42, B27/37/37/56) unchanged. Power Pre-Active, active
   collision box and phase transitions unchanged (Ctrl+C/D).
13 All 4 direct counters, all 4 mutual clashes, neutral A/C and D/P,
   Power interception in Pre-Active/Active, early startup/recovery
   grapple windows and Attack vs Pre-Active Power remain functional.
   16 ordered interactions with reversed player roles using appropriate
   contact geometry. Unstable/knockback/recovery/grapple unchanged.
14 No duplicate damage, unintentional Armor grants, stuck states,
   changes to Stamina/Super or other attributes. Resource HUD fine.

D - TEMPORARY stress fixture (after main validation)
Close game and extract TEST. Only kfm.const and command.zss each.
Balanced SPD1 => turn 30 ticks, Heavy SPD10 => turn 9 ticks.
AGI unchanged (5 and 3), new Heavy ARM100 RES10% unchanged.
TEST ONLY: map the unused Ikemen C button to keyboard/controller if
needed. Press C on a fighter (not held/airborne) to side-swap that
fighter 55 local units to opposite side of opponent. The diagnostic
teleport intentionally bypasses the test mover's turn lock. It deals no
damage, changes no gameplay resources/deadlines, and has no main move.
For precise turn tests stay center stage, use single C presses with
release in between; corners or player push can change actual position.
15 Do natural jumps and single C swaps both directions. Observe A DUR30,
   B DUR9, EL approximates duration when defender idle. Same-facing pair
   does not acquire another timer without a genuine crossing.
16 A defender SPD1: rapidly swap B back and forth with C while A P1.
   N increases once, REM never increases, DUR remains30; C completion
   once; A faces latest side and regains control; no early timer cancel.
   Repeat reversed slots and for B where practicable.
17 During 6-tick grace trigger a new C swap if timing permits (or record
   video/frame step); immediate correction when neutral, DUR0, GC rises,
   N unchanged, G not reset. Once grace ends a fresh side swap can
   start a full new timed lock. If unmeasurable mark grace not measured.
18 Swap opponent behind fighter in active/recovery and in ordinary
   Unstable (not paired) while fixture owns side swap. Pending allowed;
   no forced cancellation and no ordinary U overwrite. Completion when
   neutral, elapsed can exceed DUR but deadline not extended. Turn
   must not interrupt or replace ongoing paired grapple.
19 Close game and re-extract MAIN. Verify B SPD2 RES10 ARM100,
   A SPD5. Press C: no teleport. Turn counts/rates proper; no fixture
   command behavior remains. Repeat MAIN key crossing and combat tests.

Static verification: archived 03.4C source exactly matched; previous
shared damage, resource, status, grapple, Agility/phase/geometry and
ground/air source preserved (except forced facep2 removed from jump).
Simulated turn state logic across ratings 1..10, both facings, genuine
crossing, deadline recross, grace, deferred commitments and deadband.
Archive contents validated. Cannot execute Ikemen GO or independently
verify actual native noautoturn/Turn controller timing here. Local
crossing, hitbox interactions and round reset are acceptance gates.
Report exact error log, TURN line, F/SIDE and screenshot/video on failure.
Formal Rules Reference/Handover revision follows 03.4D local acceptance;
the approved airborne change/rebalance is already recorded in README.

Git after both main + fixture + restored main validated:
git add data/pit/combat.zss data/pit/README.txt chars/prototype/kfm.const chars/prototype_b/kfm.const chars/prototype/command.zss chars/prototype_b/command.zss
git commit -m "feat: add independent turning lock and rebalance heavy"
git tag dev-03.4d
Next gate 03.5 Constitution after 03.4 documentation checkpoint.

PREVIOUS README (historical 03.4C and earlier; previous Heavy Armor/RES
and old checkpoints are historical. Do not reinstall older patches
or fixtures over current MAIN).
----------------------------------------------------------------

THE PIT - DEVELOPMENT 03.4C / Agility + asymmetric airborne Speed
----------------------------------------------------------------
Prerequisite: 03.4B main locally validated (designer reported all speed
behavior works). Preserve the 03.4B checkpoint and separate 02.6.2 build
for pending independent online 02.7. This is a new validation gate.

Installation: close Ikemen GO. Extract MAIN into game root. Replace
data/pit/combat.zss, data/pit/README.txt, and both prototypes' kfm.const,
kfm.zss and kfm.air. Keep all 03.3B HUD assets/fight.def installed.
MAIN attributes unchanged. Do not use TEST before main validation.

APPROVED DESIGN CHANGE - ATTR-01 / ATTR-02 airborne exception:
  ground movement/crouch, Agility, Vitality, Constitution default:
      rate = 1 + .125 * (rating - 5)
  voluntary airborne movement including jump start/land and native
  air jump/back-hop:
      rate = 1 + .05 * (Speed-5) if Speed <5
      rate = 1 + .125 * (Speed-5) otherwise
  Floor .25 remains defensive, not a creation restriction.
  Universal standard jump height unchanged; horizontal traversal uses
  the airborne rate too. No new inputs. Ground Speed and crouch remain
  unchanged. A lower-speed fighter's longer evasion is reduced.
  Speed    1    2     3     4     5     6      7    8      9    10
  Air %   80   85    90    95   100  112.5   125 137.5  150 162.5
  Ground  50 62.5    75  87.5  100  112.5   125 137.5  150 162.5
  Standard normal jump targets:
          Balanced SPD5     Heavy SPD2
  Air rate    1.0              .85
  Flight       40               48 approx
  Startup       3                4
  Landing       3                4
  Peak         84.4             84.4 (local coordinates)
  Ground rate 1.0              .625
  Heavy native back-hop target ~22f, height 18.36 if accessible.

AGILITY - prototype implementation decisions (to validate):
- Same ATTR-01 default rate; base 5, +/-12.5% per rating point.
  Scale startup, active (incl Defense duration), recovery, sound cues
  and Power's separate two startup stages. Shorter startup/recovery
  advantage faster fighters; slower fighters have longer active windows
  (possibly beneficial, especially Defense). Balance later.
- Round cumulative AIR element boundaries half up, enforce >=1 tick
  per original element. Phase durations are differences of cumulative
  boundaries, not separately rounded. Preserve nonempty pre-active and
  active window. Handles fractional future ratings as timing math only;
  no Dazed/Frenzy implementation now.
- One shared timing/phase/pose function used on self and the opponent's
  directly read state/time/Agility. Never use cached opponent phase.
  Four basic states 200,1300,800,240 migrated to shared combat.zss; other
  local states preserved. Basic native HitDefs remain disabled.
- Agility 5 uses original native animations. For other rates, append 22
  single indefinite held-pose AIR aliases (9211..9247, ID = 9200 +
  10*actionIndex + elementIndex). Each duplicates only the original
  source sprite reference and exact Clsn1/2 geometry; no new art. The
  source AIR bytes are preserved. Shared pose is selected in positive
  state and synchronized for BOTH opted-in fighters immediately before
  ClsnOverlap. Held pose cannot independently advance out of phase;
  total/recovery state exits use the same timing schedule. Ctrl+D
  animation ID differs from state ID; Ctrl+C checks actual red/blue
  boxes. Normal animations 200,1300,800,240 remain present.
  Future different-character AIR timing/geometry must be authored as
  matching move metadata/poses; this is the current prototype contract,
  not a final arbitrary-character move authoring system.
- Early successful counter recovery (9100) and neutral Power recovery
  (9104) use the acting fighter's own normal scaled recovery only.
  Successful grapple special pair states 9102/9103 retain their fixed
  37/32f ordinary/counter hold and 14f last held-recovery segment. Victim
  release 12/24f, persistent Unstable 48/30f, knockback 12f and clash
  tolerance 4 actual ticks unchanged. No Agility scaling of victim
  durations or pair locks. These are deliberate scope decisions pending
  later balance/status work. Constitution not active yet.
- All previous damage calculations, Armor (including diminishing grants),
  normal resolution rules, phase eligibility, Pre-Active intercept,
  costless resources and release/lock mechanics untouched. A different
  result caused by shifted contact timing/geometry is intended; a wrong
  result given equivalent legal phases/contact is a regression.

Expected normal WHIFF phases (simulation ticks, not wall clock; Power
has early startup + pre-active):
  ACTION        BALANCED AGI5                       HEAVY AGI3
                startup/pre/active/recovery/total   same
  Attack         6 / - /  4 / 10 / 20               8 / - /  5 / 14 / 27
  Defense        4 / - / 16 /  8 / 28               5 / - / 22 / 10 / 37
  Control       10 / - /  4 / 14 / 28              13 / - /  6 / 18 / 37
  Power          8 / 8 /  6 / 20 / 42              11 /10 /  8 / 27 / 56
  Rate 1.0 vs 0.75. Early successful recovery lasts REC above, not full
  action time. Grapple follow-through is the special fixed exception.

Expected phase boundaries (start at Time=0; right end exclusive):
  Balanced: A startup [0,6), active [6,10), recovery [10,20)
  D [0,4),[4,20),[20,28); C [0,10),[10,14),[14,28)
  P [0,8),[8,16) pre, [16,22) active,[22,42) recovery
  Heavy: A [0,8),[8,13),[13,27); D [0,5),[5,27),[27,37);
  C [0,13),[13,19),[19,37)
  P [0,11),[11,21) pre, [21,29) active,[29,56) recovery

New debug:
  AIR RATE shows asymmetric rate; K, T, MAXH, RISE, Y, LAND as 03.4B.
  AGI RATE | ACT (1 A,2 D,3 C,4 P) PH (1 startup,5 pre-active,
     2 active,3 recovery,4 special follow-through) | T state time
     E scheduled source AIR element | TOTAL normal duration | REC
     normal recovery duration | ANIM actual current pose/animation ID.
  TOTAL/REC are calculated predictions, NOT independent measured times;
  verify actual StateNo/Time and Ctrl+D / Ctrl+C boxes. The AGI line can
  show previous phase for one state-change tick after a resolver commit.
  On paired grapple, TOTAL/REC still describe normal action, not hold.
  Record screenshots of real state times, boxes and phase if mismatch.

MAIN LOCAL ACCEPTANCE (human-controlled Versus, 100% Life):
A - AIRBORNE ADJUSTMENT
01 Game launches cleanly; profiles, starting resources unchanged.
02 A SPD5 MOV1 AIR1 normal jump MAXH ~84.4, T~40, LAND1.
03 B SPD2 MOV.625 AIR.85 normal jump same apex, T~48, LAND1.
   A/B mirrored and crossed sides. Ground walks/crouch still 03.4A.
04 Directional jumps, native airjump/hop if accessible, landing and
   auto-turn work. No more than 1 unit apex difference or 1-2 tick
   observed timing discrepancy. No new jump escape from Unstable or
   airborne ground grapple.

B - ACTION TIMING AND GEOMETRY
05 Balanced AGI5 and original 200/1300/800/240 actions exactly match
   baseline times and boxes in stationary whiffs. Heavy AGI3 .75
   uses longer whiff timings, starts and returns to idle normally.
06 For both fighters: all four basic actions follow corresponding
   startup, Pre-Active (Power only), active and recovery ranges above.
   Use Ctrl+D T PH E and Ctrl+C. Red collision boxes exist ONLY
   in active (Power two active poses) and Defense active.
   Power Pre-Active retains only blue hitboxes. No one-tick phase
   mismatch at entry/exit. Each represented element lasts >=1 tick.
07 Rapid repeat whiffs and movement after action, both roles, no
   lost/stuck state, accidental damage or new sound repetition.
08 Mixed A/B same phase timing independent of player assignment;
   when timing/collision identical, same outcomes. Inspect actual
   observed state times rather than just TOTAL/REC planned values.

C - COMBAT REGRESSION (time inputs to match legal phases AND geometry)
09 A>C counter relationships: Attack vs Power, Defense vs Attack,
   Control vs Defense, Power vs Control. Validate Active winner and
   victim Startup/Active; no counter against recovery. Both roles
   including A/A, B/B and mixed A/B where practical.
10 Same-action clashes for all four, same rating and mixed rating:
   actual state-time difference <=4 and valid geometry while
   startup/active, no damage, both Unstable 30f. Differing speeds
   can create valid ordinary hit instead if no clash candidate.
11 Power vs active Control in Power stage 5 or 2 intercepts once.
   Control can still grapple Power in early startup or recovery.
   Attack can still counter Pre-Active Power. No premature red
   box or remote interception; both player positions.
12 Active Attack vs active Control mutual contact: both damage paths
   then grapple, earlier-paid Attack never charges again. Defense
   vs Power while both active prevents damage but permits disruption.
   Test equal and mixed ratings; timing inputs may need adjustment.
13 Early successful Attack/Defense/Power counter recovery: starts
   first recovery pose, ends at REC (Balanced 10/8/20, Heavy
   14/10/27). Neutral Power recovery same rule. No repeated damage.
14 Ordinary/counter grapple: fixed 37/32f hold, victim 12/24f release,
   offsets and hold pose intact, both characters unstuck. Unstable
   30/48 and knockback 12f unchanged. No extra restrictions.
15 All 16 ordered combat interactions in both player positions with
   equivalent contact conditions. Verify no duplicate/unintended damage,
   Armor absorption/overflow, Resistance, ordinary whiffs, resource
   restoration, HUD, no grant hooks, reset debug on new round.

D - TEMPORARY EXTREMES
After MAIN passes: close game, extract TEST ZIP. Only both kfm.const
files replaced. Balanced SPD1 AGI1 (ground.5,air.8,agi.5);
Heavy SPD10 AGI10 (ground1.625,air1.625,agi1.625). All other stats same.
  A GI1 normal phase startup/active/recovery/total
    Attack 12/8/20/40; Defense 8/32/16/56; Control 20/8/28/56;
    Power 16+16/12/40/84.
  B GI10: Attack 4/2/6/12; Defense 2/10/5/17; Control 6/3/8/17;
    Power 5+5/4/12/26.
  SPD1 air.8 flight~50, SPD10 air1.625 flight~24, same apex.
16 Correct rates and fixtures, both player roles. Record actual normal
   whiff timing and measured jump height/timing.
17 Inspect compressed AIR active pose durations and slow holding via
   Ctrl+C/D. No phase mismatch, red in active only, no stuck states;
   Pre-Active and Active separate, never zero-length.
18 Repeat counters, clash, neutral, earlier-paid Attack, Power
   interception, damage/grapple/status and recovery tests (same rating
   mirrors and mixed where phase/contact permits). All 16 pairs viable;
   confirm no action or pair lock can be skipped when very fast.
19 Close game, restore MAIN. Verify SPD5/2, AGI5/3, correct MOV/AIR/AGI
   diagnostics and normal combat, resources and HUD. No fixture remains.

Static verification: exact 03.4B production source verified, original
AIR bytes/box geometry preserved, alias mapping and cumulative timing
model tested for 1..10 + fractional and safety ratings. Existing damage,
Armor, ground locomotion, status, pair grapples and all resolver commit
branches are unchanged. Runtime compile and render, state update order,
redirected ChangeAnim/collision sync and actual online behavior cannot
be tested here. Send exact error log, T/PH/E/ANIM and Ctrl+C screenshot
if failure; do not advance. No status or turn restrictions added.
Record approved airborne exception in formal Rules/Handover at 03.4
checkpoint; this README is the current authoritative implementation note.

Git after main, fixture and restoration pass:
git add data/pit/combat.zss data/pit/README.txt chars/prototype/kfm.zss chars/prototype_b/kfm.zss chars/prototype/kfm.air chars/prototype_b/kfm.air
git commit -m "feat: scale basic action timing and soften slow airborne speed"
git tag dev-03.4c
Next gate: 03.4D turning.
 
PREVIOUS README (historical 03.4B and earlier; do not reinstall old
patches or fixtures over current MAIN).
----------------------------------------------------------------

THE PIT - DEVELOPMENT 03.4B / Fixed-apex airborne Speed
------------------------------------------------------
Prerequisite: locally validated 03.4A MAIN (all tests passed, designer).
Keep 03.4A Git checkpoint and the separate frozen 02.6.2 online test build.
Online 02.7 remains independent and pending.

MAIN installation: close Ikemen GO, extract into game root, replace
data/pit/combat.zss, data/pit/README.txt and both kfm.const files.
Keep the 03.4A local kfm.zss movement migration and the earlier HUD assets.
No changes to native common1.cns.zss, commands, AIR, or engine.
Do not install the temporary speed fixture until MAIN tests pass.

Design:
- Rating 5 rate 1.0, each point changes rate by 12.5% of baseline;
  duration = base/rate, rounded half up, minimum one tick.
- Shared state 40 jump startup, 45 existing air jump startup, 50 flight,
  52 native landing, 105 backward hop and 106 hop landing.
- Standard jump vertical baseline is universal: launch -8.4, gravity .44
  in current prototype local coordinates. Shared function stores baseline
  vertical profiles, not a per-fighter height. Existing native air jump
  baseline -8.1 and backward-hop baseline -3.8 remain distinct. These
  are native prototype movement values, not final gameplay balancing.
  Air jump's extra rise is relative to its own takeoff position; do not
  conflate it with a single standard jump's absolute apex. Native airjump
  limit and height threshold remain unchanged; no new commands.
- Preserve baseline native movement. For other rates, calculate the
  integer ascent duration, choose fitted launch velocity and gravity to
  reproduce the same sampled apex, then apply the difference between
  fitted and native gravity from the second state update onward.
  Keep physics A; keep native landing, stage interactions, and stateType A.
  No position forcing or global gravity constant edits. Movement rate
  scales horizontal launch velocity to retain approximately similar
  directional travel range despite different airtime (rounding, stage
  boundaries and player collision can alter actual distance).
- Jump startup and landing single-pose AIR durations scaled. Native
  air jump startup, backward-hop early ctrl return and recovery scaled.
  Airborne animations maintain original cadence: the visual apex pose
  may occur at a different moment. Future art animation sync is separate.
- Falling, hit, grapple, knockback, and status states are unchanged.
  Agility, combat action timings, turning, Stamina and Super unchanged.
  Ground Speed and Armor HUD remain the validated 03.4A implementation.
  Do not change base gravity in the character configs to scale jumps.
- Jump timing model assumes position-before-gravity integration. Exact
  tagged runtime source could not be retrieved here and game cannot run
  here. Local measured apex, flight and state timing are acceptance gates,
  not claims of completed runtime validation.

Predictions: unobstructed ordinary neutral jump from ground; simulation
ticks, not wall-clock time. Compare measured native baseline first.
                        SPD5 Balanced       SPD2 Heavy
 Rate                   1                  .625
 Jump anticipation      3                  5
 Max ordinary height    84.4               84.4
 Flight (approx)        40                 64
 Landing recovery       3                  5
 Forward X/tick         2.5                1.5625
 Backward X/tick       -2.55              -1.59375
 Native airjump startup 2                  3
 Airjump extra height   78.66              78.66
 Hop height             18.36              18.36
 Hop flight (approx)    19                 28
 Hop early ctrl tick    2                  3
 Hop state106 recovery  7                  11
 Note: native engine may route hop into state52 instead of state106;
 validate against original state path. Air jump from an elevated origin
 takes longer to reach ground than its return-to-origin flight.

Ctrl+D new diagnostic:
 AIR K (1 standard, 2 air jump, 3 hop) | T (last observed airborne
 state Time+1) | MAXH (observed max height above ground) | RISE
 (observed rise from start of sampled flight state) | Y (native negative
 position above ground) | LAND (1 completed native landing, 0 otherwise)
 Reset before rounds. State 45 -> 50 begins fresh observation so K2 is
 the latest flight; it is not total elapsed time of both jumps.
 The actual number of state ticks and observed apex can differ from
 ideal model due to engine update order and float rounding. Treat approx
 1 unit apex alignment and 1-2 tick duration difference as measurement
 tolerance, not permission for materially different heights.

MAIN local validation (Versus, human controlled; tap Up and release
quickly to avoid triggering the preexisting air jump; no hit/interruption):
01 Launch cleanly, both stats and starting resources correct. No fixture.
02 Balanced neutral jump: observe AIR K1, MAXH and T after landing (LAND1),
   approximately 84.4 and 40. Record exact observed values.
03 Heavy neutral jump: same measured apex as Balanced (within 1 local
   unit, not sprites/top of head); approximately 64 ticks. Record results.
04 Reverse chars/player positions, both sides of stage; equal peak and
   profile-specific flight independent of P1/P2 and facing.
05 Forward and backward jumps both characters, in open space: same apex
   as neutral, appropriate horizontal direction and speed. Similar
   horizontal distance per jump (not mathematically exact after rounding).
06 Observe takeoff and landing: Balanced 3+3, Heavy 5+5 ticks. No animation
   or state freezing; release/repeat/hold directional input, quick jumps,
   jump crossing, stage edges and collision behave normally.
07 Native airjump: use preexisting command while above height threshold
   if reachable. K2, extra rise roughly 78.66 (not total max height);
   Heavy slower, normal native jump limit. No infinite airjump or stuck
   fighter. If inaccessible in current command setup mark N/A.
08 Native backward hop if accessible (preexisting BB), K3, peak approx
   18.36 both, flight about 19 vs 28. Land and release control normally.
   If inaccessible mark N/A. No new dash input expected.
09 Ground Speed still correct. Crouch/rise, walk and run if accessible;
   auto-turn unchanged. Armor HUD alignment unchanged.
10 Jump over opponent and test ordinary Control against airborne target:
   no midair ground grapple. Landing remains vulnerable when grounded.
   Test jumping during Unstable: no new escape or control while locked.
   Verify Power knockback/grapple release behavior unchanged.
11 Ordinary damage, Armor absorption/overflow, all four counters and
   clashes, neutral Attack-Control and Defense-Power interactions,
   pre-active/active Power interception and eligible Control windows,
   whiff/recovery, no duplicate damage or stuck fighters. Repeat all 16
   ordered relationships with reversed roles using the same ground
   contact geometry. Stamina and Super unaffected, no grant fixtures.
12 Round and match resets restore profiles/resources and AIR diagnostics;
   no stuck state or phantom jump after round change.

TEMPORARY TEST fixture after main passes: close game and extract fixture
ZIP. Only both kfm.const files replaced; other attributes unchanged.
                     Balanced SPD1        Heavy SPD10
 Rate                 .5                  1.625
 Anticipation         6                   2
 Standard peak        84.4                84.4
 Standard flight      80                  24 (quantized ascent)
 Landing              6                   2
 Hop peak             18.36               18.36
 Hop flight           36                  12
13 Confirm fixture profiles and reverse positions: AIR K1 neutral
   jump peak unchanged; flight duration differs as predicted. Heavy now
   jumps faster. Record MAXH / T / LAND for both.
14 Directional flight, air jump, hop if accessible: same type-specific
   height; no movement/collision/landing errors. No extra jump count.
15 Confirm combat regression and original ground speed fixture values
   (1.2/-1.1 vs 3.9/-3.575 forward/backward).
16 Close game and re-extract MAIN. Confirm Balanced SPD5, Heavy SPD2;
   normal jump/ground behavior and resources restored.

Static checks: archived production baseline matched, prior damage,
Armor grants, HUD, ground states and resolver code unchanged. Both
characters' AIR start/land durations checked. Exact rational discrete
simulation reproduced per-action apex across Speed1..10, plus safety
ratings outside creation range. Engine runtime remains untested here.
If any peak difference or timing failure occurs, send exact AIR values,
state and log/screenshot. Do not advance until fixed.

Git checkpoint only after MAIN and fixture restored and validated:
git add data/pit/combat.zss data/pit/README.txt
git commit -m "feat: scale airborne speed while preserving jump height"
git tag dev-03.4b
Next gate: 03.4C Agility, with action phase/animation/hitbox coordination.
03.4D turning remains separate.

PREVIOUS README (historical 03.4A and earlier; don't reinstall old
patches or fixtures over current build).
------------------------------------------------------

THE PIT - DEVELOPMENT 03.4A / Ground Speed + Armor HUD alignment
----------------------------------------------------------------
Prerequisite: 03.3B MAIN, validated locally by designer (all checks passed).
Keep a local Git commit of 03.3B, and the separate frozen 02.6.2 online
test build; 02.7 is pending and independent.

MAIN: close Ikemen GO. Extract into game root (where data/ and chars/ exist).
Replace data/pit/combat.zss, data/pit/README.txt and both characters'
kfm.zss and kfm.const. The kfm.const files restore production stats.
Keep the 03.3B HUD assets and fight.def installed. Do not replace them.
No additional art, native lifebar code, command or engine changes.

Scope:
- Ground voluntary locomotion uses pit_speed. Shared rate is
  max(0.25, 1 + 0.125 * (rating - 5)).
  Rating 5 = 1x; 2 = 0.625x; each rating point = 12.5% of base rate.
  Lower rate floor is a provisional malformed-input safeguard.
- State 20 walking and State 100 running moved from identical per-fighter
  local overrides into data/pit/combat.zss. Only commanded velocity scaled.
  Native run path stays as-is if accessible; no run/dash command added.
  Standing/walking animations themselves retain native cadence.
- Native crouch-down (10) and stand-up (12) are 4 ticks (2+2 elements)
  on both current prototype AIR files. Speed scales their durations,
  rounded half-up, with at least 1 tick per element. The boundary and
  total are rounded independently, then boundary is limited to valid
  length. Speed 5 follows native animTime logic exactly. Future fighters
  with different crouch art/timing need authored transition baselines.
- Not yet changed: jump timing/apex, back-hop, directional turn lock,
  and Agility (action phases/recovery); no global velocity manipulation,
  no changes to hitboxes, knockback, grapple displacement, damage or Armor
  grants. Stamina and Super remain inactive. No new resource effects.
- Armor HUD width is min(431, 431 * Armor / max(1, LifeMax)).
  Existing blue fill is retained, shifted toward the portraits by 17
  motif units, width 435 -> 431 to align with the lower green Health edge.
  Labels follow outer anchors. Fixed player sides, same y and strip height.
  Display saturates at Armor >= max Health; actual Armor is uncapped.
  ARM 0 remains visible; no fill at zero. Coordinate tuning is estimated
  from the designer's screenshot; requires visual confirmation.
- Ctrl+D: MOV RATE | F/B/R (commanded forward/backward/run velocities)
  VX (actual current velocity, positive toward facing direction) |
  CR (calculated duration of crouch-down or rise in simulation ticks).
  Debug readings may vary slightly with engine precision or state update
  order. Test free walking, away from edges, collisions and other forces.
  CR is the calculated duration, not an independent observed timer.

Production targets (velocities in native local coordinate units per tick):
 Profile     SPD   AGI   rate     forward    backward    run*     CR
 Balanced     5     5    1.000    2.400      -2.200      4.600    4
 Heavy        2     3    0.625    1.500      -1.375      2.875    6
 *Run only if reachable with preexisting commands. Do not add a new input.

MAIN LOCAL VALIDATION (human-controlled Versus, 100% Life):
01 Launch, both fighters selectable. Both stats unchanged; Balanced
   750 HP, 0 Armor, 75 STA, 0/200 SUP; Heavy 1000 HP, 200 Armor,
   50 STA, 0/150 SUP. No fixture grants. Check both player assignments.
02 Balanced walk forward and backward: rate 1, F/B 2.4/-2.2 in MOV;
   confirm VX while moving in open space; no change from 03.3B.
03 Heavy walks forward/backward visibly slower: rate .625,
   F/B 1.5/-1.375; compare VX and distance over equal simulation ticks.
04 Reversed roles, crossed sides, held/released inputs, quick direction
   changes, edges and player push retain native behavior. Test in open
   space for exact velocities, not when pushing against boundaries.
05 Both crouch and rise, both sides; Balanced CR4, Heavy CR6. Hold down
   then release from full crouch, rapid tap, repeat. Inspect state 10,
   11, 12 and 0; no sticking, incorrect postures or lost inputs.
   If possible frame-step/record the transitions: 4 vs 6 ticks each with
   2+2 vs 3+3 element durations. If unable, record "timing not measured"
   rather than counting the planned CR readout alone as proof.
06 If native run accessible, verify rates and release/stop as usual,
   otherwise mark not applicable. Do not introduce a new run command.
07 Jump/back-hop in neutral, landing and native automatic turn still
   behave as in 03.3B; no intentional Speed scaling on those paths.
08 Armor strips align with lower Health edge, mirrored on both players.
   A ARM 0 no strip; B ARM 200 ~20% fill. Compare low and full ARM
   values already available in prior grant fixture testing; in this MAIN
   no grant hooks remain, so test the initial and depleting fill.
   Number matches actual Armor, disappears only when bars are hidden,
   fill vanishes at zero. Health/Power/portraits/timer unaffected.
09 Ordinary A/C/P damage incl Armor absorption and Resistance on Health
   overflow remain correct (e.g. A->B with 10 ARM loses 10 ARM / 9 HP).
10 All four counters, four clashes, neutral Attack-Control and Defense-
   Power interactions unchanged; test the 16 ordered pairs, both roles.
   Because speed changes repositioning, use equivalent contact geometry
   and starting phase when comparing outcomes; a different range is not
   evidence of a damaged counter rule.
11 Power Pre-Active/Active interception (once), Attack vs Pre-Active
   Power, Control vs initial startup/recovery Power, ordinary/counter
   grapple, persistent Unstable, knockback, whiffs unchanged. No stuck
   characters, duplicate impacts, unwanted movement during locked states.
12 Stamina and Super unchanged; ordinary Defense/Power do not grant
   Armor. Round reset restores initial resources; no ghost HUD glyphs.
   Test repeat matches and both sides.

TEMPORARY TEST: close game after MAIN validation, extract test ZIP into
game root. This overwrites only both kfm.const files, not combat logic.
Balanced Speed 1, Heavy Speed 10, all other attributes remain production.
 Profile     SPD   AGI   rate    forward    backward    run*     CR
 Balanced     1     5    0.500   1.200      -1.100      2.300    8
 Heavy       10     3    1.625   3.900      -3.575      7.475    2
13 Correct fixture profiles, both roles; observe rate and VX in free
   walking. Heavy now faster than Balanced (proves Speed not identity).
14 Crouch entry and exit: 8 vs 2 ticks, 4+4 vs 1+1 elements; no freeze
   or skipped final state. Same timing caveat as test 05.
15 Jump, knockback and all other combat behavior independent of fixture
   Speed. No grants, no other attribute changes. Repeated fights work.
16 CLOSE game and re-extract MAIN to remove fixture. Check A SPD5 and
   B SPD2, initial resources, MOV/HUD and no test-only behavior.

Local build notes:
- Static checks: prior damage, grant and combat resolver source blocks
  identical to validated 03.3B; other local states preserved; baseline AIR
  verified; simulated rates, transitions, and archive paths verified.
- Cannot execute game here. Runtime compile, new state precedence and
  real animation timing, movement and visual alignment require local pass.
  Report exact logs on errors. Compare state and debug screenshots.
- Only after main + fixture + restoration pass: Git commit
  feat: scale ground movement by speed and align armor HUD
  Suggested checkpoint dev-03.4a.
- Next: 03.4B fixed-apex jump and back-hop timing; 03.4C Agility/action
  phases; 03.4D turn-delay lock. Validate each separately.

PREVIOUS README (historical 03.3B and earlier instructions; do not
reinstall earlier patches or fixtures over the current build)
----------------------------------------------------------------

THE PIT - DEVELOPMENT 03.3B / Diminishing Armor Grants + Armor HUD
-------------------------------------------------------------------
Prerequisite: 03.3A locally validated (all checks passed, designer report).
Keep the validated 03.3A checkpoint, and separately the frozen 02.6.2
online build. Online 02.7 is still pending. Do not patch that frozen copy.

Install MAIN into game root, replace listed files. BACK UP data/fight.def
if you have customized it since the last supplied data/chars archive.
The supplied fight.def is 1280x720 IKEMEN1; its only change is the new
font10 reference. The two new files are an original tiny HUD glyph and
its font definition. No character sprites or configs are changed.
If you have a DIFFERENT motif, preserve its fight.def and ask for layout/
font integration instead of overwriting a customized screenpack.

GRANT RULES (PROTOTYPE; factor proposed previously in Rules Reference 1.2):
- Each logical Armor-grant source has an independent per-fighter factor.
  First grant 100% of base, then 75%, 56.25%, 42.1875%, 31.640625%, etc.
  Gain = floor(base * factor + 0.5); advance UNROUNDED factor *= 0.75.
  No minimum gain; eventually a repeated source gives zero.
- Factor and Armor pool reset at the next round. Starting Armor does not
  count as a grant. Spending/losing Armor, being hit or waiting do not
  reset grant factors. No passive expiration or regeneration.
- No hard Armor cap. Grant rounding is whole-point, not pool rounding:
  preserve already-existing fractional Armor from 03.3A absorption.
- Shared function PitGrantArmor(sourceSlot, baseAmount) grants to its
  calling fighter, only while alive, active round, opted in, not helper.
  Valid integer slot IDs 1..24; invalid/nonpositive calls are ignored.
  Slots are per character and per fighter instance, not global. Use the
  same slot for equivalent versions of one logical ability, including
  variants that should share diminishing returns. Different intentional
  Armor abilities may have separate sources. Stable maps use literal keys
  (no nightly indexed maps); 24 is a maintainable initial registry, not
  a hard gameplay limit, and can be extended.
- Grant calls must be tied to a single successful move/effect commitment,
  NEVER blindly every frame. No production move calls this function yet.
  The temporary fixture alone grants Armor on Defense/Power entry. This
  is NOT an approved permanent effect of those basic actions.
- Damage logic/eligibility, status timing and outcomes from 03.3A are
  unchanged. Resistance still mitigates Health overflow only. Armor is
  not immunity. No Stamina/Super economy or new moves.
- Getters/debug update only the most recent accepted grant: AG SRC per-
  source slot | BASE requested base | FACTOR (before use) | GAIN actual.
  Zero-gain valid calls still diminish the factor; invalid calls don't.
  AG resets next round. It is separate from damage O/I diagnostics.

HUD:
- Blue strip at lower edge of existing Health bar, on the player's side.
  Width = min(435, 435 * Armor / max(1, LifeMax)) in supplied motif units.
  The strip is full at Armor >= Max Health; numeric ARM value stays exact
  above display saturation; no cap applied to actual Armor.
- When Armor is 0 the strip disappears, but ARM 0 remains visible.
- Native yellow Health and native Power meters are left untouched; never
  fake Armor by modifying health, Guard, Stun, Red Life or Power.
- Uses stable Text controller, layer 2, hidewithbars, 1-tick refresh;
  fixed side coordinates, not facing or camera. Limited to opted-in 1v1
  root fighters. Color/position are preliminary, not final 03.8 interface.
  Display may update one simulation tick after the other player's hit.
  A different resolution/motif may need coordinate tuning. Font asset
  and syntax inspected, not rendered in live Ikemen GO here.

MAIN local acceptance (human-controlled Versus, double-check both roles):
01 Launch game; no compile/load/runtime errors; profiles still A 750 HP,
   0 ARM, 75 STA, 0/200 SUP; B 1000 HP, 200 ARM, 50 STA, 0/150 SUP.
02 B shows blue strip (~20% of Health-bar width) and ARM 200; A shows no
   blue fill, ARM 0. Without Ctrl+D, both HUD labels are readable.
03 Swap characters/player positions: Armor appears on the correct side.
   Walk, jump, cross sides; HUD stays fixed (not tied to stage/facing).
04 A Attack/Control/Power against B reduce blue strip by 20/10/40 points;
   ARM number agrees with debug, HP untouched until Armor depleted.
05 B with ARM 10 receives A Attack: ARM 0, HP -9; blue fill disappears.
   Continue attacking: HP bar decreases normally; ARM shows 0.
06 All damaging ordinary hits/counters, clashes, neutral A/C & D/P,
   grapple/Unstable/knockback, Power interception and whiffs retain
   03.3A results. Verify 16 ordered relationships, reversed roles.
07 No permanent grants: repeated Defense/Power whiffs or successful moves
   do NOT increase Armor. AG stays SRC 0 / BASE 0 / FACTOR 0 / GAIN 0.
08 Debug Health/Armor O/I remains correct; Stamina and Super untouched.
09 Round transition restores A ARM 0/B ARM 200 and resets AG/DMG; new
   match starts correct. No ghost bars, duplicate text or flickering.
10 HUD is legible at your actual fullscreen/window sizes, with no overlap
   covering Health, Power, names, portraits, or timer. Try native HUD
   hide/show if available. Report a screenshot if placement is wrong.
   If any engine compile/load/HUD problem occurs, report exact log and
   screenshot; visual integration must be verified locally.

TEMPORARY TEST fixture: after MAIN passes, close game and extract test ZIP.
Replaces ONLY data/pit/combat.zss; keep MAIN HUD assets in place.
Normal profiles remain. Separate players, avoid hitting opponent during
grant tests, wait for each action to fully finish before repeating.
Test: each actual Defense entry grants base 100, source 1. Each actual
Power entry grants base 400, source 2. Whiffs deliberately grant in fixture
only, to avoid collision confounds. No extra inputs or movement changes.
11 Fresh A, use Defense once: +100 ARM, AG SRC1 BASE100 FACTOR1 GAIN100.
12 Repeat Defense: +75,+56,+42,+32,+24; cumulative 100,175,231,273,305,329.
   Exactly one grant per action; never accumulate during startup/active/
   recovery or while standing idle.
13 After A's Defense grant(s), use Power well out of range. First Power
   +400 ARM (source2 factor1); next +300, then +225. Alternate back to
   Defense: it resumes its own prior factor, not source2's factor.
14 Fresh B first Defense: ARM 200+100=300. A's Defense uses don't change
   B's factor. Repeat with player positions reversed; mirror match also
   has independent factors.
15 After first A Defense, let B land ordinary Attack (30 raw): A 100->70
   ARM, HP intact. Next A Defense +75 (A ARM 145), not +100. Wait idle;
   no passive increase/decrease or restoration of grant factor.
16 Fresh A, three Power whiffs: ARM 400,700,925 (exceeds 750 HP maximum).
   No mechanical cap, display fills only up to max width, numeric ARM 925
   and Ctrl+D reflect actual value. HP unaffected. Fourth +169 =1094.
17 Fresh A, 20 Defense uses (or use a fresh round for this test). First 19
   grants total 399 Armor; 20th grants 0, AG SRC1 GAIN0. 21st also 0.
   No forced 1 point grant, no passive refreshing of source factor.
18 During a partially depleted Armor pool, new grants are additive,
   heal no Health and change no Stamina/Super. Damage still applies
   correct absorption/overflow and resistance rules.
19 New round after grants: start Armor restores, AG clears; first
   Defense and Power grant full base again, independently. Test both.
20 Reinstall MAIN ZIP after tests (combat.zss restored and HUD remains).
   Defense/Power no longer grant Armor. Confirm A/B normal starts,
   HUD still functions, no AG test values or test-only behavior remain.

Static checks: 50,000 whole-point grant cases (bases 1..1000,
50 consecutive uses) exact rational vs float32 recurrence agree.
All 24 literal slots/reset bindings, both role cases, expected cumulative
grant sequences, visual saturation/side geometry, original HUD glyph SFF
header/node/PNG and archives verified. Prior 03.3A resolver and damage
functions unchanged byte-for-byte. No Ikemen GO executable available here:
font load, ZSS compile, presentation, actual gameplay and netplay require
local validation. Commit only restored MAIN after test acceptance.
Keep the earlier text below as historical milestone notes, superseded
where it says Armor grants are not implemented.
---------------------------------------------------------------------

THE PIT - DEVELOPMENT 03.3A / Armor absorption & Health overflow
----------------------------------------------------------------
Prerequisite: Development 03.2 locally validated (27/27); 03.2a rule revision.
The frozen 02.6.2 online build remains separate. Online 02.7 is still pending.
This is an implementation patch for the locally validated 03.2 MAIN build.
Extract MAIN into game root (where data/ and chars/ exist), overwrite four
files. Both kfm.const files are included unchanged for easy fixture cleanup.
Keep the 03.2/03.2a checkpoint. Do not install the TEST fixture first.

Rules:
- Basic Attack/Defense/Control/Power raw multipliers: 100/0/50/200%.
- Absorb eligible raw damage with current Armor, ignoring Resistance.
  Apply effective Resistance (clamped 0..75%) ONLY to the remaining Health-
  bound damage, half-up rounding once, min 1 on positive overflow.
- No minimum Health leakage on full absorption or exact Armor depletion.
- Armor never falls below zero and starts every round at configured Armor.
  Starting pools: Balanced 0, Heavy 200. No regeneration or grant here.
- Prototype precision: for integer Strength, Control may deal half-point
  raw damage; Armor absorbs that exact fraction. Use unrounded damage in
  hundredths internally and convert Armor loss once. Arbitrary fractional
  attributes, fractional grant rounding and extreme values are not settled.
- Nonpositive/malformed Strength: damaging basic actions route 1 raw point
  through Armor to preserve 03.2 minimum damage with no Armor. This is a
  provisional implementation safeguard, not a character creation rule.
  Non-damaging actions (Defense, blocked damage, clashes) stay zero.
- Absolute LifeAdd only for positive Health damage; no native mitigation.
  No new damage paths or Armor bypass actions; future explicit bypass
  sources can plan zero Armor absorption. No status scaling, no grant
  diminishment, no Super/Stamina gain/cost/spending or native meter changes.
- Existing counters, clashes, neutral trades, grapple, Unstable, Power
  timing/disruption and movement remain intact; Armor is not super armor.
  Attack-Control plans both damage directions before either commit.
  Earlier-paid Attack is not paid again in a later neutral interaction.
- Feedback amount is planned Armor loss + requested Health damage, so an
  Armor-only hit still triggers the existing flash/sound. No new effect.
- Preserve SUP-03: actual Armor and actual Health losses tracked separately
  for future Super generation; Resentment is Health-only.

Ctrl+D (cycle selected fighter):
  RES HP current/max | ARM current | STA current/max | SUP current/max
  DMG HP O requested/actual I requested/actual | ARM O requested/actual I requested/actual
  ATTR ... base statistics
O = outgoing most recent damaging transaction; I = incoming most recent.
Armor-only hit explicitly records 0/0 Health; Health-only records 0/0 Armor.
Blocks, clashes and whiffs do not overwrite last damage transactions.
Actual Health loss is limited by life before the hit. Actual Armor loss
read from the pool before/after. Diagnostics cleared at new round, not KO.
Existing H and NEU damage amounts continue to display requested HEALTH
damage (not raw, total or actual loss), so H/NEU may show zero for full
Armor absorption while the hit/grapple is still valid. Use DMG for Armor.

Current expected A/C/P values (use new match for each "full" test):
                   Full target Armor       Empty target Armor
  Balanced -> Balanced (0):  HP 20/10/40   HP 20/10/40
  Balanced -> Heavy (200):   ARM 20/10/40  HP 17/9/34
  Heavy -> Balanced (0):     HP 30/15/60   HP 30/15/60
  Heavy -> Heavy (200):      ARM 30/15/60  HP 26/13/51
At full Heavy Armor all these hits deal 0 HP damage.
Example: Balanced Attack vs Heavy with 10 Armor -> 10 ARM, 9 HP.
  Heavy DMG HP I 9/9 | ARM I 10/10 (other direction fields persist).

MAIN local acceptance (local human-controlled Versus, 100% Life, not Training):
01 Launch cleanly; both profiles correct (A 750 HP/0 ARM/75 STA/0 SUP;
   B 1000 HP/200 ARM/50 STA/0 SUP). Attributes unchanged.
02 A->A ordinary A/C/P Health loss 20/10/40; ARM stays 0.
03 B->A ordinary A/C/P Health loss 30/15/60; ARM stays 0.
04 A->B fresh full Armor A/C/P: 20/10/40 ARM, 0 HP.
05 B->B fresh full Armor A/C/P: 30/15/60 ARM, 0 HP.
06 Reverse player positions for unlike matchups, same results.
07 A->B ten ordinary Attacks (20 each) leave ARM 0 and HP 1000. Next Attack
   deals 17 Health; no negative Armor or additional hit on depletion.
08 Fresh A->B: 4 Powers + 1 Attack + 1 Control (190 raw, no HP loss);
   wait for recovery/release and reposition for each hit. B has 10 ARM.
   Next Attack deals 10 ARM + 9 HP; B ARM 0 / HP 991.
09 After B Armor depletion, A->B A/C/P Health damage 17/9/34.
10 B mirror: six Attacks bring ARM 200 -> 20, seventh loses 20 ARM + 9 HP,
   eighth 26 HP. With depleted ARM, ordinary A/C/P deal 26/13/51 HP.
11 Both roles: Attack counters Power. Against fresh B, A deals 20 ARM,
   zero HP; counter timing and interruption unchanged (also test unarmored).
12 Both roles: Control counters Defense. Against fresh B A deals 10 ARM,
   zero HP; grapple/release unchanged (also test unarmored).
13 Both roles: Power counters Control, Pre-Active (CP=5) and Active (CP=2).
   Against fresh B A deals 40 ARM, zero HP ONCE; normal knockback/recovery.
14 Defense counters Attack without any Armor/Health loss.
15 All four same-action clashes remain damage-free, even with Armor.
16 Neutral A Attack vs B Control: A loses 15 HP, B loses 20 ARM, zero HP;
   fresh pools, both roles; grapple proceeds. Earlier A hit is not duplicated.
17 Neutral B Attack vs A Control: B loses 10 ARM, zero HP; A loses 30 HP;
   fresh pools, both roles; grapple proceeds.
18 Repeat both neutral transactions after B's Armor has been depleted:
   previous 03.2 values (A 15/B 17 HP and A 30/B 9 HP respectively).
19 Defense vs Power: no pool loss, disruption preserved.
20 Control can still grapple Power in initial startup/recovery; Attack
   counters Pre-Active Power; all phase boundaries/whiffs unchanged.
21 Armor-only hits still trigger feedback and the intended status/grapple/
   knockback; Armor itself does not grant interruption immunity.
22 No duplicate deductions, negative Armor or stuck fighters.
23 Ctrl+D requested/actual O/I agrees on both participants, including
   Armor-only, Health-only, overflow and previously paid Attack.
24 Stamina/Super unchanged through combat. Next round restores starting
   Armor/Health/Stamina, resets O/I telemetry, new match Super empty.
25 Re-run all 16 ordered combat interactions in both player roles;
   no regression of previously validated mechanics.

TEST edge fixture (ONLY after MAIN passes; restart the game after extraction):
Overrides only both kfm.const files, not combat.zss. Artificial profiles:
   A: HP 1, ARM 2, STR 1, RES -25%; B: HP 1, ARM 1, STR 30, RES 100%.
All other attributes unchanged. Use Versus, fresh match per test unless noted.
26 A Control vs fresh B: Armor 1 -> 0.5, HP 1, ARM I 0.5/0.5.
   Against fresh A: Armor 2 -> 1.5, HP 1. Same loss regardless of RES.
27 A Control vs B twice (wait release; no other hits) depletes ARM exactly,
   no HP leak; third Control requests/loses 1 HP (minimum), KO.
28 A Control vs fresh B then Attack: split 0.5 ARM + 1 HP (min), KO.
29 B mirror Power vs fresh B: 1 ARM, 59 overflow, cap 75% => HP requested
   15, actual 1, KO. Probe verifies cap isn't bypassed by Armor.
30 B Power vs fresh A: 2 ARM, 58 overflow, RES -25 clamped to 0;
   HP requested 58, actual 1, KO (overkill not counted).
31 Lethal direct counters and Pre-Active/Active Power interception on
   partial Armor: correct single split and no stuck state at KO/restart.
   E.g. B Power vs A Control: 2 ARM + HP requested 58/actual 1.
32 Simultaneous lethal trade: A Attack vs B Control, FIRST deplete B ARM
   with one isolated A Attack (B HP still 1). Then align actual A/C
   neutral overlap (NEU pair 1 increments). A loses ARM 2 and HP 1 of
   requested 13; B loses HP 1 of requested 1. Both transaction results
   recorded, even if either is evaluated first; reverse player roles.
   If A connects before grapple instead of simultaneous overlap, retry.
33 Optional malformed Strength regression: temporarily set fixture A
   pit_strength = 0 in chars/prototype/kfm.const. Restart. A Attack vs
   fresh B removes ARM 1 only; next Attack requests 1 HP, KO. A Defense
   remains zero. Restore fixture or MAIN immediately (do not commit edit).
34 New round resets the tiny fixture pools and diagnostics. Restore MAIN
   archive (all 4 files); verify A/B true profiles and absence of fixture.
   Never commit/test online with artificial stats. If any failure, stop
   and report exact interaction, roles, observed pools and debug values.

Static verification: 3,310,524 exact-vs-float32 damage-plan cases
(4 actions, integer STR -10..250, RES -25..125, 21 Armor values);
157,644 unarmored cases match the 03.2 arithmetic exactly.
Expected profile/edge fixtures, clamping, overkill and neutral reference
transactions checked. Source diff preserves all state/animation/velocity/
control changes, status calls and tested action-spent/count writes.
MAIN character constants byte-identical to 03.2. These checks do NOT
compile or execute Ikemen GO; runtime acceptance and rollback remain local.

After passing MAIN, fixture and restore: commit only MAIN files, then
consider an annotated dev-03.3a tag. 03.3B diminishing Armor grants follows
only after acceptance. The earlier README below is retained as history;
where historical notes say "Armor inactive" they refer to 03.2 and earlier.
-----------------------------------------------------------------------

THE PIT - DEVELOPMENT 03.2a / DESIGN DOCUMENTATION ONLY
--------------------------------------------------------
03.2 validated locally by designer: 27/27; 03.1a 26/26;
03.1b 11/11. 02.7 online remains pending. Do not alter frozen 02.6.2.
This update changes documentation ONLY; combat.zss and constants remain
byte-identical to the validated MAIN 03.2 package.
 
CONFIRMED DMG-03 (17 Dec 2026, Rules Reference v1.2 / Handover r4):
Resistance mitigates Health-bound damage, NEVER damage dealt to Armor.
For future 03.3A, compute source-specific raw offensive damage and apply
eligible non-Resistance incoming modifiers (e.g. Fortified/Frenzy when
implemented), then split damage between Armor and Health. Armor absorbs
eligible damage at its pre-Resistance value. Explicit Armor bypass effects
route damage directly to Health. Apply effective Resistance (0..75%) to
the Health-bound remainder only. Full absorption causes zero Health loss,
not a minimum 1 HP leak. Positive Health-bound damage retains half-up
rounding and minimum 1 (03.2 policy). Zero-damage actions remain zero.

Whole-point basic damage test examples, Balanced Attack (20 raw) vs Heavy
(15% RES):
  Armor before 200: Armor loss 20; Health loss 0.
  Armor before  10: Armor loss 10; Health loss 9 (10 * .85 = 8.5).
  Armor before   0: Armor loss  0; Health loss 17.
For 03.3A these are expected results, NOT current gameplay. In 03.2 Armor
is a configured, inert starting pool and all three cases lose 17 Health.
When implementing, compute actual Armor and Health loss independently;
exclude overkill. Preserve existing two-direction neutral trade accounting,
counter/clash predicates, grapple mechanics and all 03.2 regression tests.
SUP-03 remains unchanged: half Bloodlust on actual Armor loss, Resentment
only on actual Health loss, no Strategy for passive Armor absorption.
Burning remains provisional. Fractional Armor damage/grant rounding and
grant diminishing details are separate design/implementation decisions.
03.2 minimum damage also covers malformed/nonpositive Strength; decide
its Armor-stage equivalent in 03.3A without changing normal 03.2 behavior.

03.3A acceptance: full absorption, exact depletion, overflow, no Armor,
reversed player roles, differing Resistance with identical Armor loss,
Resistance cap/minimum on Health only, blocked/clash zero pool loss,
all direct counters and neutral trades, lethal/overkill, round reset.
03.3B: grant diminishing by source, reset per round; no hard maximum.
No gameplay changes from this documentation patch. Historical notes
below describe earlier milestones and are superseded where conflicting.

THE PIT - DEVELOPMENT 03.2 / Health, Strength and Resistance
--------------------------------------------------------------
Prerequisite: 03.1b Balanced/Heavy profiles locally validated 11/11.
03.1a previously validated 26/26. Online 02.7 still pending.
Main archive: replaces shared combat.zss and README; includes unchanged
Balanced/Heavy kfm.const files so restoring after the test fixture is easy.
Keep a committed copy of 03.1b before installing. Do not use 03.1 test fixtures.

Approved rules:
- A/D/C/P damage multipliers 100/0/50/200 percent.
- Effective Resistance clamped to 0..75%. Stored base value unchanged.
- Damage rounded once after mitigation (half up); minimum 1 for valid
  damaging actions; Defense, blocked attacks and clashes remain zero.
- Defensive clamp on malformed negative Strength: treated as zero before
  the minimum damage rule. Fractional/performance extremes are not tested.
- Native Life/LifeMax remains authoritative. Absolute LifeAdd avoids native
  mitigation again. No Armor absorption, Brutality, Super or status scaling.
- Actual Health lost is read from before/after the LifeAdd, rather than
  counting overkill. SUP-03 remains deferred (Health-only Resentment).
- Neutral A/C precomputes both directions with the correct STR and RES,
  before any LifeAdd. No extra Attack payment if Attack landed earlier.
- All wheel predicates, hitboxes, state changes, timers, costs and feedback
  remain unchanged; lethal state/KO behavior still requires local tests.

Ctrl+D new telemetry: DMG O requested/actual I requested/actual
O is most recent outgoing damaging transaction; I most recent incoming.
Example on A: O 17/17 I 15/15 after an unpaid A(Attack)/B(Control) trade.
On B: O 15/15 I 17/17. These values persist until next damage of that
direction or next round. Blocks/clashes/Defense do not overwrite them.
Existing H and NEU remain associated with ordinary/neutral resolved amounts;
they are not actual loss. Use HP and DMG to confirm.
DMG should be retained through KO until next round; Ctrl+D select both
fighters. No resource or status mechanics are advanced by this patch.

Expected on ordinary and accepted direct counter damage:
             A->A A->B B->A B->B
 Attack       20   17   30   26
 Defense       0    0    0    0
 Control      10    9   15   13
 Power        40   34   60   51
Examples: A Attack vs B Control trade -> A loses 15, B loses 17;
B Attack vs A Control trade -> A loses 30, B loses 9.
Match ups with both active and both contact directions are required to
resolve NEU. An earlier Attack may deal damage before Control begins,
then grappling later must not cause another Attack deduction.

MAIN local acceptance:
01 Launch local human Versus. Both profiles correct, no parse/runtime errors.
02 A->A ordinary A/C/P deduct 20/10/40 once.
03 A->B ordinary A/C/P deduct 17/9/34 once (8.5 rounds up).
04 B->A ordinary A/C/P deduct 30/15/60 once.
05 B->B ordinary A/C/P deduct 26/13/51 once (25.5 rounds up).
06 Repeat unlike pair tests with player roles swapped; values identical.
07 Attack counters Power: winner's Attack damage matches the matrix.
08 Control counters Defense: winner's Control damage matches the matrix.
09 Power counters Control in Pre-Active (CP=5) and Active (CP=2):
   winner's Power damage matches the matrix, once only, both directions.
10 Defense counters Attack, no Health damage; counter remains functional.
11 Four same-action clashes still deal no Health damage and apply same lock.
12 A Attack vs B Control active trade: A loses 15, B loses 17; verify both roles.
13 B Attack vs A Control active trade: A loses 30, B loses 9; verify both roles.
14 Attack already paid before Control neutral contact: no duplicate Attack;
   Control still deals correct damage; check HP changes, H and NEU.
15 Defense vs Power neutral blocks all damage, still causes disruption.
16 Ordinary hits/whiffs do not double charge or deal damage outside contact.
17 Grapples, Unstable, Power knockback and phase durations unchanged.
18 Normal nonlethal DMG O/I planned and actual agree on both fighters.
19 Armor, STA and SUP unchanged during combat; full HP/STA/start Armor
   at round start; new match Super empty; DMG cleared before next round.
20 1v1 all 16 wheel relationships remain valid; no stuck controls.
   Damage feedback still uses the calculated damage threshold, so a
   heavier hit can legitimately select a different impact sound.

EDGE TEST fixture archive (temporary; install only after MAIN testing):
Contains only two kfm.const replacements; no shared code changes.
A HP 5, STR 1, RES -25; B HP 1, STR 30, RES 100.
All other stats unchanged. These out-of-range values are deliberate,
not normal character creation or permanent balancing values.
Use 100% Life, local Versus, not training (native auto-recovery).
21 A Attack vs idle B: requested 1 (0.25 rounds to 0 then min 1);
   B loses 1, KO. A Control vs idle B: requested 1 (0.125 -> min 1).
22 B vs B mirror ordinary Attack/Control/Power: requested 8/4/15
   (30/15/60 * 25% at cap); actual 1 each due low Health.
23 B vs A ordinary A/C/P: requested 30/15/60 (negative RES clamps to 0);
   actual 5 when A is at full 5 HP; compare O/I on both fighters.
24 Lethal direct counter and lethal Power interception: correct requested/
   actual loss and KO; no native extra hit or stuck grapple/win screen.
25 Lethal simultaneous A Attack vs B Control: both begin alive, active
   and overlapping; A loses 5 of requested 15; B loses 1 of requested 1.
   Both damage transactions must apply; verify both Health values zero.
   Control starts earlier than Attack to align active hitboxes. If Attack
   hits before simultaneous overlap, repeat; that earlier KO is not a trade.
   Repeat with player positions swapped. Record native draw/winner result
   separately; simultaneous KO match policy is still open.
26 New round starts with correct HP and resets damage telemetry.
27 Restore MAIN archive; A/B profiles as normal, edge values disappear.
   Do NOT commit the edge fixture.

Static verification: exact rational and float32 calculation comparison
over 151,604 cases (4 action types, STR 0..250, RES -25..125), profile
matrix and edge cases checked. Source comparison shows all six previous
commit sites now call the centralized Health function. Static model does
not prove ZSS runtime behavior, live KO ordering or online synchronization.

Historical 03.1b / 03.1a / 03.1 notes follow. The 03.2 instructions above
supersede earlier fixed-damage values and temporary fixture directions.


THE PIT - DEVELOPMENT 03.1b / Balanced and Heavy test profiles
------------------------------------------------------------
03.1a (previous setup) locally validated 26/26 on the designer's machine.
This archive is a new permanent test-profile checkpoint, awaiting local tests.
Do not use the old temporary resource isolation fixture after installing 03.1b.
Preserve 03.1a as a rollback point and 02.6.2 separately for online testing.

Changes from 03.1a:
- Character A (Prototype): HP 750, ARM start 0, STA 75, SUP 200, STR 20,
  MGT 5, BRU 200%, RES 0%, DEF 5, SPD 5, AGI 5, VIT 5, CON 5,
  BL 50%, RNT 50%, STG 50%.
- Character B (Prototype B): HP 1000, ARM start 200, STA 50, SUP 150,
  STR 30, MGT 7, BRU 300%, RES 15%, DEF 9, SPD 2, AGI 3, VIT 3, CON 8,
  BL 25%, RNT 100%, STG 50%.
- New constant pit_armor_start: initialized before each round (no max).
  This assumes the proposed Armor 200 means starting Armor every round.
- Native Health and the displayed initial resource pools change.
  Armor is NOT yet used for damage absorption; all other new stats are inert.
- Existing diagnostic formatting, resolver, command files and animations unchanged.
- Rules Reference v1.1 SUP-03: Armor loss earns the target no Resentment.
  The attacker earns half Bloodlust on actual Armor loss (Burning exception
  provisional). Storage only; Super generation remains unimplemented.

03.1b targeted local acceptance:
1. Both fighters launch and display their exact new profile stats.
2. A starts HP 750/750, ARM 0, STA 75/75, SUP 0/200.
3. B starts HP 1000/1000, ARM 200, STA 50/50, SUP 0/150.
4. Both positions and mirror matches use the chosen fighter's independent stats.
5. During ordinary A/C/P hits, both directions still deal exactly 20/10/40
   (no Armor absorption or STR/RES scaling yet; Defense does no damage).
6. All four direct counters, clashes and neutral interactions remain functional.
7. Power Pre-Active, Unstable, knockback and grapple timing remain unchanged.
8. B's Armor stays 200 after damage; A's stays 0. STA/SUP remain unchanged.
9. At round 2, both HP and STA restore; A ARM 0, B ARM 200.
10. A new match starts with the correct initial resources and empty Super.
11. No fixture values (ARM 11, STA 17, SUP 25) appear after damage.
Do not treat Super carryover as proven unless observed separately.
Do not install the old 03.1a resource fixture on this build.

Historical 03.1/03.1a notes below: any conflicting profile/reset/testing
instructions are superseded by the 03.1b instructions above.


THE PIT - DEVELOPMENT 02.6.2 / contract v1

Install the 02.6.2 patch into the game root (contains chars/ and data/).
Only data/pit/combat.zss and this README are replaced. Both Prototype fighters
inherit the change via st5 = data/pit/combat.zss and pit_core_version = 1.

Basic state IDs A/D/C/P: 200/1300/800/240. Baseline timings at 60 FPS:
A 6/4/10; D 4/16/8; C 10/4/14; P 8 startup + 8 pre-active + 6 active + 20 recovery.
Phase codes: 0 outside, 1 startup, 2 active, 3 recovery, 4 follow-through,
5 Power Pre-Active (state 240 Time 8..15 inclusive). Power active Time 16..21.
Phase 5 is treated as startup for normal hits, counter vulnerability, clash
eligibility and future Stamina regeneration (off). No AIR changes.

Power intercept: if an unspent Power in phase 5 or 2 meets an unspent active
Control whose Clsn1 overlaps Power's Clsn2, Power may commit a direct counter.
Control defers its ordinary hit using the mirrored predicate. During phase 5,
Power does not initiate ordinary hits or other pair resolutions. Attack can
still counter Power in phase 5 under the existing contact rule. No passive
immunity, no early offensive hitbox, no counter at a distance. Successful
intercept uses existing Power counter transaction: 40 damage at STR 20,
48f Unstable and 12f knockback; Power immediately enters its 20f recovery.
Early counter truncates unused windup/active time; ordinary move remains 42f.
Debug CP=5 identifies latest successful Pre-Active counter; CP=2 active counter.
CTR 4>3, not H or CL, should record the successful interception.

Other baseline values: damage 20/0/10/40; clash tolerance 4f, lock 30f;
ordinary/blocked Power disruption 30f; ordinary grapple 37f hold + 12f release;
counter grapple 32f hold + 24f release. Max-deadline Unstable reapplication.

Contract v1: localcoord 320,240; basic states clear pit_basic_spent on entry;
required animations 200,1300,800,240,5005,9101,9102,9103; shared states 9100-9106
and -2 not redefined locally. No native HitDef in basic states. command.zss
checks pit_unstable_until. Supported scope: human 1v1 Pit vs Pit, not legacy AI.

02.6.1 locally accepted; 02.6.2 subsequently reported locally validated (17/17). Verify observed
Power t=7/8/15/16/21/22 boundaries and both player roles; test distant whiffs,
A/P counters, P/P clashes, D/P neutral, damage once, no native hits, recovery.
Engine ordering may affect exact observed timing; compare both roles.
Phase 03.4 must scale the two Power startup segments consistently with animation
and own/opponent classification; do not treat phase 5 as active or recovery.
THE PIT - DEVELOPMENT 03.1 / attribute configuration
02.6.2 runtime validation was subsequently reported PASS (17/17).
Source archive combat.zss matches the Handover r2 SHA-256.
Online 02.7 remains pending; freeze the complete 02.6.2 game separately.
Do not use these patches on the frozen online build.

Install MAIN package into game root (chars/ and data/), replacing 4 files.
Character kfm.const [Data] life remains native max Health; life/lifeMax
are the live Health values. Native attack and defence remain 100.
Custom base attributes are [Constants] per fighter, read via const().
Armor is an uncapped pool, reset to zero; Stamina starts at its own max;
Super starts empty. Only the custom resource maps are written in 03.1.
Super carryover is not claimed: confirm actual engine behavior with fixture.
Resource maps: pit_armor_current, pit_stamina_current, pit_super_current.
No modifier fields are allocated until the effects actually need them.
Never overwrite the base constants with transient effects.
Percent fields use whole percentage points (10 means 10%); convert once
in future calculations. Numeric config ranges are documented, not enforced.
Strength 20 and Resistance 0 preserve the fixed 20/0/10/40 prototype;
other custom attributes are inert, NOT the Logan profile.
No new costs, damage calculations, movement, timers, exhaustion, Super gain,
armor absorption or native meter replacement. Existing combat contract v1
and both original combat diagnostic lines remain intact.

CTRL+D: cycle selected fighters; use the existing debug system.
RES HP current/max | ARM current | STA current/max | SUP current/max
ATTR STR MGT BRU RES DEF (BRU/RES percent)
ATTR SPD AGI VIT CON | BL RNT STG (generation percentages)
Baseline: HP 1000/1000, ARM 0, STA 75/75, SUP 0/200;
STR 20 MGT 5 BRU 100 RES 0 DEF 5; SPD AGI VIT CON all 5;
BL 60 RNT 20 STG 100. Use 100% engine Life setting.
Super is a Pit-specific pool; the native Power display is unrelated.
Use local human-controlled 1v1 Versus, not Training (auto recovery).
No engine executable was supplied, so syntax/runtime acceptance remains local.

Optional TEST FIXTURE (separate ZIP, install only AFTER main regression pass):
- Overlays shared combat.zss and Prototype B's kfm.const.
- B has Health 750; STA 50; SUP 150; STR 30; MGT 8; BRU 250;
  RES 15; DEF 7; SPD 4; AGI 7; VIT 3; CON 8; BL 80; RNT 25; STG 120.
- Prototype A is unchanged; B stats are diagnostic, not canon.
- On first nonlethal damage per fighter in round 1, TEST code writes
  ARM 11, STA 17 and SUP 25, once. The core must still apply fixed damage;
  Armor does not absorb it. Observe these values on the injured fighter
  only. After a second hit/state change they should persist.
- Finish round 1 without resetting the match. Round 2 starts with full
  native Health, Armor 0, own full Stamina. Super 25 if retained by engine;
  record observed result, not a pass/fail for future carryover.
- Repeat with player roles reversed. Restart a match; fixture values begin
  at full Stamina / Armor 0 / Super 0.
- Immediately reinstall MAIN ZIP after fixture testing; verify baseline
  diagnostics and no injected resources on hit before committing.
  Never commit or use the fixture for online matches.

03.1 acceptance (local):
01 Launch without error; both fighters selectable in local Versus.
02 A and B display correct baseline base stats and resource pools.
03 Confirm native Health falls by fixed damage and no duplicate Health.
04 A/D/C/P whiffs: no damage, no resource costs.
05 A/C/P ordinary hits: 20/10/40 once, roles reversed.
06 All direct counters remain correct (A>P, D>A, C>D, P>C).
07 Four same-action clashes remain damage-free; 30f Unstable.
08 A/C neutral contact deals 20 to Control, 10 to Attack; grapple persists.
09 D/P neutral contact blocks damage but permits disruption.
10 Ordinary Power: 30f Unstable, 12f knockback; direct counter 48f.
11 Ordinary grapple hold 37f + 12f release; counter 32f + 24f release.
12 Power startup 0..7, pre-active 8..15, active 16..21, recovery 22..41.
13 Power vs Control pre-active CP=5, active CP=2; 40 damage once.
14 Control may grapple in first 8 or recovery; no distant interception.
15 Attack still counters pre-active; P/P and D/P unchanged.
16 No stuck controls, native HitDef or extra damage; both player roles.
17 After round transition, full HP/STA, empty Armor; Super remains zero.
18 Fixture: independent config values on A/B in both roles, A vs A too.
19 Fixture: first hit writes ONLY target's test resource values.
20 Fixture: subsequent hits/actions do not overwrite those pools mid-round;
   B's custom STR/RES/etc remain dormant; fixed damage unchanged.
21 Fixture: round 2 resets ARM/STA; log observed SUP carryover separately.
22 New match starts correctly; restore MAIN and confirm no test writes.
23 Full original combat wheel regression (all 16 ordered matchups).

For original conditions, report PASS/FAIL with reproduction and debug/error logs.
Never interpret static checks as runtime validation.

03.1a debug-only: explicit line break before resource diagnostics and
separators between appended blocks. No gameplay or attribute changes.
Use matching 03.1a fixture and restore this MAIN archive after testing.


DEVELOPMENT 03.7 - EXHAUSTION AND PROTOTYPE DISPLAY NAMES

All-Rounder = chars/prototype; Heavy = chars/prototype_b. Folder and
selection paths are unchanged. Character attributes are unchanged.
EXH 1 latches at stamina <= 0 (start cost, contact cost, or drain).
EXH 0 only upon restoring the fighter's own maximum or a new round.
Movement, crouch, jump, turning and existing reactions are not blocked.
An already-accepted action finishes normally even if its cost exhausts
the fighter. Basic actions are blocked at <=0; after STA becomes positive,
basics return but Head Throw and future combos stay locked until full.
The existing 75/25 cost ledger and negative Stamina debt are preserved.
First debug line EXH value (entry count/recovery count).
Regeneration is unchanged: base 6/s, Vitality scaled, half while Stunned.
Future moves must use PitDrainStamina for enemy stamina-drain effects.


DEVELOPMENT 03.7B - FIRST MEDIUM COMBOS (requires 03.7 validation)
A+A All-Rounder Cutting Slash: 125% STR (25 raw), short 12f base
Stunned on ordinary hit; existing counters retain 48f base. A-C
mutual trade stays a grapple. Final button classification Attack.
D+D All-Rounder Defensive Dash: 25 base Armor from slot 3, 6f
grounded retreat at 3*Speed rate, second move classified Defense.
D+D Heavy Body of Steel: 50 base Armor from slot 4, 5f white flash,
knockback immunity during second Defense and its counter recovery.
Direct counter against Attack inflicts 100% STR (30 raw). Still
vulnerable to Control and Stunned. No immunity after the animation.
All three use ordinary scaled frame schedule, new held poses from
existing project sprites, and standard counter/clash rules.
A+A follows recovery or <=30f after completion; D+D additionally
branches during active Defense. Must release and press again; holding
is not a combo. A whiff can qualify; receiving Stunned clears prefix.
No recursive same-move chain. Both armor buffs grant on activation
and settle full 10 cost even without an opponent. Cutting Slash
costs 7.5 on start, 2.5 on connection. Earlier action costs remain.
Diminishing armor grants remain 0.75 per source, independently.
Ctrl+D COMBO move IDs 1=Slash, 2=Dash, 3=Steel; count and last persist.
Existing Head Throw remains unchanged. Other moves, general three-input
rules, chain/Brutality scaling and Super generation not yet implemented.


DEVELOPMENT 03.7B.1 - STAMINA HUD & PLAYTEST REBALANCE
Overrides previous 03.7/03.7B notes:
- EXH begins at STA <=0. Clears at min(maxSTA, max(20, maxSTA*0.30)).
  All-Rounder 22.5; Heavy 20. Basic actions available when STA >0;
  combo finishers stay locked until EXH clears. Negative debt unchanged.
- EXH effective SPD and AGI = ceil(configured rating/2), min 1.
  All-Rounder 3/3; Heavy 1/2. Apply existing rate curves (NOT half velocity).
  Ground walk/run responds live. Turn, crouch transition, voluntary air
  trajectory, Prone timer and accepted action timing snapshot at entry;
  action snapshot before its own cost, never rewind active/recovery.
  Constitution, Vitality, raw damage, fixed involuntary displacement and
  existing synchronized grapple/Head Throw timings are unchanged.
- Stamina HUD below native power bars, mirrored fill, dark trough/green
  normally, red trough/amber during EXH, recovery threshold marker, label.
  Uses font10's original armor_bar font expanded by five glyphs.
  No new fight.def replacement: install only over validated 03.3B+ motif.
  Pulse amber while EXH, with white steel and red impact priority.
- Defensive Dash: 12 grounded ticks at 5.25*ground rate local units,
  63 at base Speed5 (old 18, 3.5x), original synthesized dodge sound.
- Slash cue existing supplied heavy strike sound S0,4.
- Body of Steel: 18-point finisher plus initial Defense 4 (22 total;
  if opener whiffs, 3+18=21). Ticket 8. Armor still grants 50 base
  on activation, with same diminishing returns and full cost.
  TIMING base startup 10, active 24, recovery 14 = 48 (old 28).
  Heavy AGI3 = 13 + 32 + 19 = 64 ticks without interruption.
  Uses original synthesized metallic reinforcement sound; existing
  white flash and knockback immunity preserved.
- Replacement kfm.snd files preserve all samples from supplied source
  SND bank and add one new sound each. Back up if manually customized.
