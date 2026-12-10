---
id: TASK-0320
title: >-
  Monster policy: multiattack, spells and morale, with the running-combat
  research first
status: To Do
assignee: []
created_date: '2026-11-12T18:22:00Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:intent
  - revisit
milestone: m-12
dependencies:
  - TASK-0299
  - TASK-0224
  - TASK-0230
ordinal: 304000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Spec 107 OQ-5. TASK-0299's monsterStages() picks one attack, or a move then an attack, from the stat block and a nearest/weakest tactic. It ignores multiattack, spells, and fleeing or surrendering at low HP. Trigger: a seed or playtest needs a monster to multiattack, cast or break.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 monsterStages() plans multiattack and spell options from the stat block, with tests.
- [ ] #2 A morale rule lets a monster flee or yield in code, with a test.
- [ ] #3 Research branch 5: running combat (from TASK-0122)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0122 (Research branch 5: running combat). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
