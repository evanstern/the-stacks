---
id: TASK-0416
title: 'DM seat: hide or show a clock from the table menu'
status: To Do
assignee: []
created_date: '2026-12-10T07:14:00Z'
updated_date: '2026-12-10T07:14:00Z'
labels:
  - web
  - ws:web
  - ux
  - design-round
  - ws:engine
milestone: m-19
dependencies:
  - TASK-0411
  - TASK-0414
ordinal: 396000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 7, the DM control. Operator, 2026-12-10: public with a DM option to hide, which may wait for a DM-only menu. The Table menu of TASK-0411 is that menu.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p5-shell.html (state: Menu open) (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The DM seat can hide or show each clock from the Table menu
- [ ] #2 The change reaches every player's view without a reload
- [ ] #3 A player's client cannot change a clock's visibility
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
