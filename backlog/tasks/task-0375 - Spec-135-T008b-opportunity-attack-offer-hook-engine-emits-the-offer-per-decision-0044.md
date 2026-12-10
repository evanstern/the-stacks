---
id: TASK-0375
title: >-
  Spec 135 T008b: opportunity-attack offer hook, including Unarmed Strike for
  weaponless creatures
status: To Do
assignee:
  - '@rules-engine-engineer'
created_date: '2026-11-29T23:57:44Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:engine
  - replan-2026-11
  - ep-1
  - post-r1-runthrough
milestone: m-10
dependencies:
  - TASK-0276
priority: medium
ordinal: 357000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Spec specs/135-reactions-and-roll-requests T008 (Rules Engine half). Engine side emits the opportunity-attack offer (reaction.offered.v1) per decision-0044 (D32); answered/extended per reaction.answered.v1 / reaction.extended.v1. Pairs with the Platform park/resume card. Sequenced for a LATER run: must not hold the current R1 human run-through (Evan's ruling, INF-107/INF-108).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Engine emits the opportunity-attack offer when a reaction is available, covered by an engine test
- [ ] #2 Offer payload matches reaction.offered.v1 in session-model
- [ ] #3 Revisit: unarmed opportunity attacks for weaponless creatures (from TASK-0326)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0326 (Revisit: unarmed opportunity attacks for weaponless creatures). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
