---
id: TASK-0340
title: >-
  Unmet and fogged actors: close the remaining leaks (cast list, chronicle,
  companion transcripts, portrayal text, fogged placement)
status: To Do
assignee: []
created_date: '2026-11-14T05:10:00Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - playtest
  - ws:narration
milestone: m-11
dependencies: []
references:
  - docs/playtests/2026-11-13-r1-spine-test-drive.md
priority: medium
ordinal: 324000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The public scene.changed cast lists every seed NPC, including absent Snag and captive Pell, so clients receive names the party has not met. Raised as OQ-2 in specs/112-dialogue-knowledge/spec.md (TASK-0335), from the 2026-11-13 R1 spine test drive (session 0106e608).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A present NPC in a fogged zone is placed in the open (from TASK-0339)
- [ ] #2 Chronicle output can name unmet actors (from TASK-0341)
- [ ] #3 Player posts naming unmet actors reach companion transcripts (from TASK-0342)
- [ ] #4 Present-NPC portrayal text names unmet actors in the react prompt (from TASK-0346)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0339 (A present NPC in a fogged zone is placed in the open); TASK-0341 (Chronicle output can name unmet actors); TASK-0342 (Player posts naming unmet actors reach companion transcripts); TASK-0346 (Present-NPC portrayal text names unmet actors in the react prompt). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
