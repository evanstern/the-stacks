---
id: TASK-0367
title: >-
  Strict script brittle when a second seat is connected (act-rush fails at
  interpret)
status: To Do
assignee: []
created_date: '2026-11-29T06:05:18Z'
updated_date: '2026-12-10T05:01:00Z'
labels:
  - playtest
dependencies: []
ordinal: 349000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-0338 rehearsal finding 5: with the player seat's websocket subscribed while act-rush is committed, interpret fails invalid-output and the encounter never starts. A second connected seat changes the presence set and so the beat the planner assembles, so the strict script no longer matches. Evidence docs/playtests/2026-11-14-combat-smoke-rehearsal.md.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Merged into TASK-0381 by the 2026-12 board rework (TASK-0396). Archived; the scope lives on TASK-0381.
<!-- SECTION:NOTES:END -->
