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

02.6.1 locally accepted; 02.6.2 runtime validation pending. Verify observed
Power t=7/8/15/16/21/22 boundaries and both player roles; test distant whiffs,
A/P counters, P/P clashes, D/P neutral, damage once, no native hits, recovery.
Engine ordering may affect exact observed timing; compare both roles.
Phase 03.4 must scale the two Power startup segments consistently with animation
and own/opponent classification; do not treat phase 5 as active or recovery.
