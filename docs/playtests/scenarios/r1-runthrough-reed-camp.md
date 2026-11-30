<!-- R1 human run-through, Scenario A (INF-109 / TASK-0377). Rows use the checklist.mjs table format. -->
<!-- Seed: greyhollow-ford-reed-camp. Evan solo (tamsin) plus AI companions (odo, kestrel). Real model, no script: hosted dev (vm-104) only with Evan's approval card and a stated spend ceiling. -->
<!-- Under test: main @ 893cb1a, deployed 2026-11-29 19:08 UTC. TASK-0329, 0275, 0277, 0276, 0354, 0357, 0345, 0309, 0228, 0229. -->
<!-- Status per row: pass / fail / not-reached. Capture the named evidence for every row; "not-reached" needs a one-line reason in note. -->
<!-- Rows marked SOLO-NA cannot be exercised by one human; record not-reached with that reason. -->

| id | item | source | status | note |
|----|------|--------|--------|------|
| R1A-pills | Open the composer in turn mode. Type /attack, /move, /cast, /end. Each Intent pill renders with its verb, targets and params, and is editable before send. Evidence: screenshot of each pill state. | TASK-0329 | pending | |
| R1A-pips-bar | On Tamsin's turn the banner shows pips. Take an action: the action pip drains. Take a move: the move pip drains. The action bar drops each spent verb. End turn: pips reset next round. Evidence: screenshots before and after each spend. | TASK-0275 | pending | |
| R1A-offturn-refusal | While a monster or companion holds the turn, type /attack @goblin-2. The refusal reads "It is not your turn." Then post a speech line in the same state: speech still posts. Evidence: screenshot of both, and the ledger row for the speech. | TASK-0275 | pending | |
| R1A-at-targets | Type @ in the composer. The list shows range order (nearest first), HP words (not numbers), out-of-reach marks, and life-state margin. Evidence: screenshot of the open list. | TASK-0277 | pending | |
| R1A-zone-chip | Click a zone chip. It drafts a /move pill in the composer and sends nothing (no event in the ledger until Send). Evidence: screenshot of the draft, ledger seq before and after. | TASK-0277 | pending | |
| R1A-roll-request | Get the DM to address a roll request to Tamsin (for example "Tamsin, roll Perception"). The roll row shows the answer control. Non-owner refusal needs a second seat: SOLO-NA, record not-reached. The reaction row is UI only (no server park yet, TASK-0374): record what shows, do not fail it. Evidence: screenshot of the row. | TASK-0276 | pending | |
| R1A-life-state | Let a PC drop. The life state shows as a word and a colour, and the narration agrees (unconscious, dying, stable, dead). Evidence: screenshot of the roster, the narration text, the life-state.changed ledger row. | TASK-0277 | pending | |
| R1A-clarify | Type an ambiguous action ("I attack"). Exactly one open question appears, not two or more. Answer it and the turn proceeds. Evidence: screenshot of the question, count of open questions. | TASK-0309 | pending | |
| R1A-failed-turn-notice | If any turn fails (provider error, schema failure), a public notice posts to the table. If none fails, record not-reached; do not force a failure on hosted. Evidence: the notice text and the failed job row. | TASK-0345 | pending | |
| R1A-party-down | If the party goes down, the fight ends with "The party is down." and free mode (Scenario B proves this on a script). Record reached or not-reached. | TASK-0354 | pending | |
| R1A-stop | Operator stop (POST /dm/sessions/:id/stop) cancels queued DM jobs. Not-reached unless a runaway happens; Scenario B covers it. | TASK-0354 | pending | |
| S-sneak-attack | Sneak Attack is off (attack damage from the attack entry only). Record whether a rogue (Kestrel) attack would have qualified, and TASK-0225 status. | TASK-0225 | pending | |
| S-spells-refused | Cast a spell the engine cannot resolve. It is refused with a clear message. Record which spells were tried and refused. Hold Person, Guiding Bolt and Shocking Grasp now resolve (TASK-0228, TASK-0229); Bless and Guidance are refused. | TASK-0226, TASK-0227, TASK-0228, TASK-0229 | pending | |
| R1A-fact-latency | Per committed combat action, record commit to first engine fact row from the debug ledger. Target p95 under 1 s (R1 exit 1). | TASK-0278 | pending | |
| R1A-first-narration | Per turn, record commit to the first narration token (or full narration if no streaming shows). Target p50 under 10 s (R1 exit 2). | TASK-0278 | pending | |
| R1A-round-time | Play one full round with every PC, companion and monster acting. Record wall time. Target under 60 s (R1 exit 3). | TASK-0278 | pending | |
| R1A-fallbacks | Count audit-regenerate fallback lines in the narration. Target zero (R1 exit 4). | TASK-0278 | pending | |
| R1A-schema-attempt1 | Count attempt-1 invalid-json, schema-mismatch and truncated outcomes in the debug ledger. Target under 1% (R1 exit 5). | TASK-0278 | pending | |
| R1A-encounter-end | The encounter ends (foes down or party down) and the table returns to free mode (R1 exit 6). | TASK-0278 | pending | |
