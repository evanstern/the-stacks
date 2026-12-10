---
id: TASK-0408
title: 'Where panel: short form, zone graph, room block after a move, Open map'
status: To Do
assignee: []
created_date: '2026-12-10T07:13:00Z'
updated_date: '2026-12-10T07:26:00Z'
labels:
  - web
  - ws:web
  - ux
  - design-round
milestone: m-19
dependencies: []
ordinal: 388000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 3. The row of zone names becomes a Where panel. It is one panel with two states (operator, 2026-12-10). At rest it is three lines: where you are, who is with you, and chips that draft a move. Opened, it shows the zone graph. The Open map slide-out shows the graph large. A short room block follows a move.
Operator, 2026-12-10: the Open map control must look different from the move chips. The round-2 frame draws it as a link with a map icon on the label row.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p3-where.html and r2-margin.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The Where panel shows your zone, who shares it, and the zones one move away with step counts
- [ ] #2 A click on a zone drafts a move and never sends it
- [ ] #3 The zone graph shows every revealed zone, its links, and who is in it
- [ ] #4 Open map is a control that differs from the move chips in shape and place
- [ ] #5 A move writes a short room block for the new zone
- [ ] #6 At 390 px the map opens as a bottom sheet, and every map fact is also stream text
- [ ] #7 The panel has two states: the short form at rest and the zone graph when opened
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
