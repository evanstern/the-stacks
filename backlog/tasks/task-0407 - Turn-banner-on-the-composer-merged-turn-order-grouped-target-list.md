---
id: TASK-0407
title: Turn banner on the composer, merged turn order, grouped target list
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
ordinal: 387000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 2, option B (banner on the composer). Confirmed by the operator on 2026-12-10, with panels that fold themselves (TASK-0409). One banner carries round, whose turn, the two pips and your vitals. The Turn order panel merges the life-state word into each row and marks the dead. The target list leads with foes in reach.
Amends spec 090 (turn-order placement), the status strip, and spec 134 (target order). The operator allowed both amendments on 2026-12-10. Takes D6's grouping from TASK-0402 and D9 from TASK-0403.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p2-turn.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 One banner above the composer shows round, turn, pips, HP and AC, and End turn
- [ ] #2 The Turn order panel shows each combatant once with a life word, and marks the dead with a word or glyph
- [ ] #3 The separate Life state panel is gone, and no vitals show in more than two places
- [ ] #4 The target list groups foes in reach, foes out of reach, allies, and those not in the fight
- [ ] #5 At 390 px a one-line strip carries the order
- [ ] #6 Specs 090 and 134 are amended in the same pull request
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
