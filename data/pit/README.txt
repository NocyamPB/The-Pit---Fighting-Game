THE PIT - DEVELOPMENT 02.6

Install this ZIP into the game root (the folder containing chars/ and data/).
It replaces only chars/prototype/kfm.zss and prototype.def, adds data/pit/combat.zss,
and creates the full test character chars/prototype_b/ from the latest known assets.
It does not overwrite select.def. Add prototype_b under [Characters] manually.

Both characters use the exact same basic states and animations as 02.5, with
one physical shared combat source. Their names differ. No gameplay values
intentionally changed. Shared function PitBasicDamage centralizes fixed base damage.
The opt-in map pit_core_version=1 marks compatibility with this specific contract.

Character contract v1 (not yet a generic move API):
- localcoord 320,240; states 200 (A), 1300 (D), 800 (C), 240 (P)
- startup/active/recovery 6/4/10, 4/16/8, 10/4/14, 16/6/20 frames
- basic states clear pit_basic_spent on entry; matching active hitboxes required
- required animation IDs: 200, 1300, 800, 240, 5005, 9101, 9102, 9103
- shared states 9100 through 9106 and -2 must not be redefined locally
- no independent resolver or native HitDef in basic states
- command.zss checks pit_unstable_until before combat entry
- supported test scope is human 1v1 Pit-vs-Pit, not legacy KFM or AI

Test Prototype vs Prototype first, then Prototype vs Prototype B in both directions.
Optional isolation test: temporarily change 40 to 44 in PitBasicDamage, fully
restart the game, verify both characters deal 44 Power damage, then revert to 40.
No engine execution or compilation was performed in the preparation environment.
