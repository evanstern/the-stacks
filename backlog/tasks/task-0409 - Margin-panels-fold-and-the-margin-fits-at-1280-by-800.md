---
id: TASK-0409
title: Margin panels fold, and the margin fits at 1280 by 800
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
dependencies:
  - TASK-0407
  - TASK-0408
  - TASK-0415
ordinal: 389000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Operator rulings, 2026-12-10. The margin must fit. Order: goal, then party. Party folds away. Turn order folds to the current player. Where folds to its zone name. The composer folds too. Option 2-B stays, and Party and Turn order fold themselves when the margin would overflow.
Measured in r2-margin.html at 1280 by 800 with seven combatants, a party of three and one public clock: 2-B with every panel open needs 769 px of 590. With Turn order folded it needs 606. With Party folded too it needs 531 and fits. With Where opened to the zone graph it needs 971. Each further public clock adds 54 px.
The spec owes the fold rule: which panel folds first, what happens when the player opens a panel the rule folded, and what happens when the graph is open.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/r2-margin.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each margin panel folds and opens from its heading, by pointer and by keyboard
- [ ] #2 A folded Turn order shows the current player; a folded Where shows the zone; a folded Party shows its heading
- [ ] #3 The fold state of each panel survives a reload
- [ ] #4 The margin shows goal first and party second
- [ ] #5 In a seven-combatant fight at 1280 by 800 the margin does not scroll in its default state
- [ ] #6 A screen reader announces each panel's state
- [ ] #7 The composer's chip rows fold to one line and open again; the spec says what stays visible
- [ ] #8 When the margin would overflow, Party and Turn order fold themselves until it fits; the spec states the order
- [ ] #9 A panel the player opens by hand stays open; the spec states what the margin does then
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
