---
id: TASK-0412
title: 'Activity row: one place that says what the DM is doing'
status: To Do
assignee: []
created_date: '2026-12-10T07:13:00Z'
labels:
  - web
  - ws:web
  - ux
  - design-round
milestone: m-19
dependencies: []
ordinal: 392000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 6. One row at the tail of the stream carries the wait: reading, ruling, rolling, narrating. The quiet-window count, the confirm and the roll happen in that row. Facts land where they stay, and prose streams into its final block. Extends spec 066 and W-104, W-106.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p6-waiting.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 One activity row shows four named steps and marks the current one in words
- [ ] #2 The quiet-window count, the confirm and the roll prompt render in that row
- [ ] #3 The Send button keeps its label, and a hint says a new line interrupts the DM
- [ ] #4 A roll row appears once, in its final place; nothing reorders when the turn settles
- [ ] #5 The row never hides the last line of the stream, and it leaves when the turn settles
- [ ] #6 The row is a status region for a screen reader
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
