---
id: TASK-0393
title: >-
  Roll rows v2: why grid with a rule citation, rendered from Intent facts by one
  shared renderer
status: To Do
assignee: []
created_date: '2026-12-09T23:20:00Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - design-system
  - ui
milestone: m-19
dependencies: []
ordinal: 375000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The B5b mockup shows each roll with a why grid (rule, DC, primitive) and a rule citation chip; roll rows carry no rule citation today (research R12). Revisit trigger: the engine attaches a rule citation to a roll result.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A roll row shows rule, DC and primitive in a grid with a stone-chip citation to the rule
- [ ] #2 Revisit: render why rows at resolve time (from TASK-0330)
- [ ] #3 Revisit: move FactRow and the row renderer to session-model (from TASK-0331)
- [ ] #4 Revisit: server dice line shows both d20s (from TASK-0332)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0330 (Revisit: render why rows at resolve time); TASK-0331 (Revisit: move FactRow and the row renderer to session-model); TASK-0332 (Revisit: server dice line shows both d20s). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
