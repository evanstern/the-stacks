---
id: TASK-0418
title: Ledger panel in table language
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
  - TASK-0393
ordinal: 398000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 8. The Ledger panel prints raw records today. It becomes a list of rolls and changes in table language, grouped by round, filtered by actor and by kind, with each row linked to its moment in the stream.
Operator, 2026-12-10: leave access to the raw record as it is for now.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p8-ledger.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each ledger row says who did what to whom, the result as a word with a glyph, the numbers, and what changed
- [ ] #2 Rows group by round and filter by actor and by kind
- [ ] #3 A row scrolls the stream to its moment
- [ ] #4 The ledger and the stream render a roll through one shared renderer
- [ ] #5 At 390 px the ledger is a bottom sheet
- [ ] #6 Access to the raw record is unchanged
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
