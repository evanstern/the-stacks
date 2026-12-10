---
id: TASK-0397
title: 'Design round: UI and UX review of the hosted app, with prototype proposals'
status: To Do
assignee: []
created_date: '2026-12-10T04:54:00Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:table-ux
  - design
  - ux
milestone: m-19
dependencies: []
type: spike
ordinal: 377000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The operator asked on 2026-12-09 for a review of the interface and experience on the vm-104 deploy, with suggested improvements shown as minimal HTML prototypes and short writeups. Goals in the operator's words: more functional, easier to get at a glance, more fun to play with, as polished as it can be. The B5b design system (TASK-0389) is the base; changes to it are allowed where they are necessary or add value. Scope is unconstrained: UI, UX, new features and design changes. Operator rulings of 2026-12-09 (question card): live play on vm-104 is allowed on one throwaway table under a $5 model-spend ceiling ('Live play, $5 ceiling'); the prototypes are built inline in the orchestrating session ('This session, inline'), which is the operator checkpoint the tier doctrine requires. This card departs from design-rounds Phase 5 in one way: the round yields many proposals across milestones, so each accepted proposal gets its own board card and spec instead of one spec on this branch.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A findings log records what was examined on vm-104: routes, states, viewports, live turns and spend
- [ ] #2 Round 1 shows each proposal as an HTML prototype with a thesis, a risk and the milestone or card it lands on
- [ ] #3 Each prototype uses the B5b tokens and materials and real seed copy, has no modal, and renders at 1280px and 390px in light and dark
- [ ] #4 A decision record holds the operator's selection, the rejections and the reasons
- [ ] #5 Each accepted proposal has a board card on the ladder
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
