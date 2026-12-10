---
id: TASK-0357
title: Narration says monsters are dead when the ledger shows them alive
status: In Progress
assignee: []
created_date: '2026-11-15T13:40:00Z'
updated_date: '2026-12-10T05:01:00Z'
labels:
  - bug
  - ws:narrate
milestone: m-10
dependencies: []
priority: medium
ordinal: 341000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-0338 retest (2026-11-15, session 6031b671). life-states fails 31 times. At seq 266, 277 and 292, the prose says the pot-helm goblin, the lookout and the goblin by the fire are dead. The ledger records no such change. Later loop narrations say Snag is dead. Most fails come from the party-down loop (TASK-0354), and seq 266-292 is inside it. The runtime narrate check did not catch them.

Spec: specs/129-life-state-attribution
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The auditor life-states check attributes a death or unconscious word to its grammatical subject via an attribution helper shared with the runtime lifeStateHits; figurative uses ("the plan dies unspoken") no longer flag, and direct claims ("the goblin dies") still do.
- [ ] #2 A replay test over seq 266, 277 and 292 of session 6031b671 passes life-states.
- [ ] #3 Every remaining life-states fail in session 6031b671 (incl. the Snag loop lines) is classified as auditor false positive or genuine narration error, with the tally in the card notes; any genuine error that the runtime check passed gets a runtime fix and its own AC.
- [ ] #4 Spec phase: Tasks
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
CTO ruling (INF-79, 2026-11-29): Option A now; B gated on evidence. (1) Auditor fix: checkLifeStates (apps/server/src/playtest/auditor/checks.ts) must attribute a death/unconscious word to its grammatical subject. Extract the attribution logic from lifeStateHits (apps/server/src/dm/narration-check.ts) into a shared helper and use it in both places; do not fork a second copy. Keep a true-positive regression ('the lookout goblin dies' still flags). QA reviews checks.ts. (2) Before spec 129 is written, classify every remaining life-states fail in session 6031b671, including the 'Snag is dead' loop lines, as auditor false positive or genuine narration error. Record the tally on this card. (3) B (runtime hardening) only if (2) finds genuine errors that lifeStateHits passed. If it does, add an AC citing those seqs. (4) Repair mode: no change. Keep the current correction-line behaviour. Dropping sentences is out of scope; open a separate card with evidence if wanted. ACs reworded to match.

Classification (INF-63, session 6031b671, narration seq 300-2569, 69 rows with a death/unconscious word, read from the vm-104 DB): 0 genuine narration errors; 0 need runtime fix (B not triggered). ~55 figurative 'dies' (plan/stroke/boast/word dies unspoken), ~13 'clapper-strap dead still/dead ash', seq 331 engine state line 'unconscious -> stable' (matches ledger). Seq 266/277/292 are figurative 'dies'. All auditor false positives; runtime lifeStateHits passed them correctly. Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (implemented directly by the lead; small change)

Rework 2026-12 (TASK-0396): absorbs TASK-0384 (Narration declares foes dead that the ledger never recorded (R1 Scenario A, 4 ledger-contradiction findings)). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T12:47:30Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m]

---
<!-- COMMENTS:END -->
