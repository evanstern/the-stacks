---
id: TASK-0375
title: >-
  Spec 135 T008b: opportunity-attack offer hook (engine emits the offer per
  decision-0044)
status: To Do
assignee:
  - '@rules-engine-engineer'
created_date: '2026-11-29T23:57:44Z'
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
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
