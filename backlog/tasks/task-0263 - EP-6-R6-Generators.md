---
id: TASK-0263
title: 'R6 gate: a generated five-room dungeon played on the board'
status: To Do
assignee: []
created_date: 2026-11-07 05:08
updated_date: '2026-12-10T05:02:00Z'
labels:
  - replan-2026-11
  - gate
milestone: m-15
dependencies:
  - TASK-0062
  - TASK-0079
  - TASK-0294
  - TASK-0295
ordinal: 247000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Epic for milestone R6 Generators. No PR of its own.

Demo: The DM opens the generator desk, generates a five-room dungeon with encounters and loot, curates it, and the party plays it on the board.

Exit criteria: Generators write no number the code did not compute; each draft keeps generator id and seed and reroll reproduces it; the AI DM can call a generator mid-session through the gate.

Children: N-28..N-30 (TASK-0293..0295), 0061, 0062, 0071, 0079, 0092, 0124, 0126, 0151.

Source: docs/design/replan-2026-11/plan-of-action.md §5 and board-rework-map.md §2.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Generators write no number the code did not compute
- [ ] #2 Each draft keeps its generator id and seed, and a reroll reproduces it
- [ ] #3 The AI DM can call a generator mid-session through the gate
- [ ] #4 The DM generates a five-room dungeon with encounters and loot, curates it, and the party plays it on the board
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
