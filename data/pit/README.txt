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
