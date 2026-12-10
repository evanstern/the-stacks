---
id: TASK-0386
title: >-
  Playtest scenario schema cannot script per-turn combat moves (off-turn
  /attack, spell casts unreachable in provider mode)
status: To Do
assignee: []
created_date: '2026-12-08T22:42:35Z'
updated_date: '2026-12-10T05:01:00Z'
labels:
  - playtest
dependencies: []
references:
  - docs/playtests/2026-12-08-r1-runthrough-automation.md
priority: medium
ordinal: 368000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
moves.combat is a single text, so R1 checklist moves (off-turn /attack, /cast guiding-bolt, hold-person, shocking-grasp) cannot be driven in a real-model run. Evidence: docs/playtests/2026-12-08-r1-runthrough-automation.md second-pass section.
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
