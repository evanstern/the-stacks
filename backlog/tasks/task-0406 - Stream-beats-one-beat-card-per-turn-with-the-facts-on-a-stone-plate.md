---
id: TASK-0406
title: 'Stream beats: one beat card per turn, with the facts on a stone plate'
status: To Do
assignee: []
created_date: '2026-12-10T07:12:00Z'
labels:
  - web
  - ws:web
  - ux
  - design-round
milestone: m-19
dependencies:
  - TASK-0393
ordinal: 386000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 1 of the TASK-0397 design round, option A (beat card). A turn renders as one unit: who did what, what the dice said, what changed, then the prose. One check writes seven rows today.
Design-system change, allowed by the operator on 2026-12-10: roll numbers sit on stone inside a beat. B5b says roll rows stay paper; this amends that line for beats only.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p1-beats.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A resolved turn renders as one beat: actor and deed, roll facts, state changes, then prose
- [ ] #2 Initiative renders as one row that opens to the dice
- [ ] #3 The State line renders as the beat's footer, and the DM ruling and difficulty sit behind a Why disclosure
- [ ] #4 A refused action renders as a beat with a word and a glyph, and says what to send next
- [ ] #5 Roll facts inside a beat use the stone material, and the design-system record lists the amendment
- [ ] #6 Every fact in a beat is also stream text for a screen reader
- [ ] #7 The beat renders at 1280 px and 390 px, in light and dark
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
