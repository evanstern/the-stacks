---
id: TASK-0417
title: Stream marks and the closing block
status: To Do
assignee: []
created_date: '2026-12-10T07:14:00Z'
labels:
  - web
  - ws:web
  - ux
  - design-round
milestone: m-19
dependencies:
  - TASK-0406
ordinal: 397000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 7, the stream half. A critical hit and a kill get a mark: a glyph, a sentence and the numbers. The fight closes with a block that says the rounds, the fallen and the cost.
Operator, 2026-12-10: add many more marks (ability-check success and failure, critical failure, and the like). Treat a critical hit with special ceremony. The closing block may say somewhat more.
Design-system change, allowed with the proposal: the closing block is a framed mottled-parchment block with no end caps.
The spec owes a list of every marked event and a frame of each; that list was not shown in round 1.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p7-goal.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The spec lists every marked event, and a prototype shows each one
- [ ] #2 A critical hit, a critical failure, a kill, a check success and a check failure each render a mark with a word and a glyph
- [ ] #3 A critical hit has a treatment no other mark has
- [ ] #4 A mark replaces the roll row and the plain line it sums up; no fact shows twice
- [ ] #5 The end of a fight writes a closing block: rounds, the fallen and who felled them, and the cost to the party
- [ ] #6 Motion respects prefers-reduced-motion
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
