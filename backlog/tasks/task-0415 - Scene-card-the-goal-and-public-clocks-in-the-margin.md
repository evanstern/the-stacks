---
id: TASK-0415
title: 'Scene card: the goal and public clocks in the margin'
status: To Do
assignee: []
created_date: '2026-12-10T07:13:00Z'
updated_date: '2026-12-10T07:14:00Z'
labels:
  - web
  - ws:web
  - ux
  - design-round
milestone: m-19
dependencies:
  - TASK-0414
ordinal: 395000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 7, the margin half. The scene's goal shows once today, at the start. A scene card leads the margin with the goal in one sentence and each public clock as segments with a count. At 390 px the clock rides the status strip and the goal opens in the bottom sheet. Extends W-802.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p7-goal.html and r2-margin.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The margin's first panel shows the scene goal
- [ ] #2 Each public clock shows as segments with a count, such as 0/4, and never by colour alone
- [ ] #3 A hidden clock shows nowhere in a player's view
- [ ] #4 At 390 px the clock shows in the status strip and the goal opens in the bottom sheet
- [ ] #5 The goal and each clock are also stream text for a screen reader
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
