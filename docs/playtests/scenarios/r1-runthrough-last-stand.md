<!-- R1 human run-through, Scenario B "last stand" (INF-109 / TASK-0377). Rows use the checklist.mjs table format. -->
<!-- Seed: greyhollow-ford-last-stand (reed-camp map; level 3 PCs start bloodied vs one bugbear-warrior). Tamsin human; Odo and Kestrel companions. -->
<!-- Script: apps/server/dm-scripts/r1-last-stand.json (rehearsal only; a hosted run uses no script). A wipe is likely in 2 to 3 rounds. -->
<!-- Odo carries guiding-bolt, hold-person, shocking-grasp, cure-wounds. Kestrel fights with her shortbow. -->
<!-- Scripted rehearsal evidence: docs/playtests/2026-11-30-r1-last-stand-scenario-rehearsal.md. Hosted run needs Evan's approval card and a ceiling. -->

| id | item | source | status | note |
|----|------|--------|--------|------|
| R1B-guiding-bolt | Odo casts Guiding Bolt on the bugbear. The next attack against it rolls with advantage (ledger: assist.granted, then dice.rolled mode advantage and assist.ended cause used). Evidence: the three rows. | TASK-0228 | pending | |
| R1B-shocking-grasp | Odo casts Shocking Grasp and hits. The bugbear cannot take reactions until its next turn start. Evidence: the cast ledger rows; if no reaction is offered to the bugbear, note it. A scripted run cannot prove the block (the bugbear never has a reaction to refuse): hosted only. | TASK-0229 | pending | |
| R1B-hold-person-repeat | Odo casts Hold Person (slot 2) and the bugbear fails its Wisdom save: paralyzed, concentration on Odo. At the end of the bugbear's turn it repeats the save (ledger: check.resolved saving-throw spellId hold-person). On a pass: condition.removed and concentration ends. Evidence: those rows. | TASK-0229 | pending | |
| R1B-party-wipe | Let all three PCs fall. The ledger shows encounter.ended with "The party is down.", table-mode.changed to free, and no attack.resolved after it. Evidence: the three rows and the final narration. | TASK-0354 | pending | |
| R1B-no-npc-turn | After the wipe no NPC turn job is queued or run (jobs table: no turn job after the encounter.ended seq). Evidence: job list. | TASK-0354 | pending | |
| R1B-stop | Mid-fight, as the operator, POST /dm/sessions/:id/stop. Response is {"cancelled": N}; queued DM jobs go to failed and no further turn runs. A player gets 403. Evidence: response body and job rows. | TASK-0354 | pending | |
| R1B-m-fact-latency | Per committed combat action, record commit to first engine fact row from the debug ledger. Target p95 under 1 s (R1 exit 1). | TASK-0278 | pending | |
| R1B-m-first-narration | Per turn, record commit to the first narration token (or full narration if no streaming shows). Target p50 under 10 s (R1 exit 2). | TASK-0278 | pending | |
| R1B-m-round-time | Play one full round with every PC, companion and monster acting. Record wall time. Target under 60 s (R1 exit 3). | TASK-0278 | pending | |
| R1B-m-fallbacks | Count audit-regenerate fallback lines in the narration. Target zero (R1 exit 4). | TASK-0278 | pending | |
| R1B-m-schema-attempt1 | Count attempt-1 invalid-json, schema-mismatch and truncated outcomes in the debug ledger. Target under 1% (R1 exit 5). | TASK-0278 | pending | |
| R1B-m-encounter-end | The encounter ends (foes down or party down) and the table returns to free mode (R1 exit 6). | TASK-0278 | pending | |
