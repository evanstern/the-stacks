---
id: TASK-0409
title: Margin panels fold, and the margin fits at 1280 by 800
status: To Do
assignee: []
created_date: '2026-12-10T07:13:00Z'
updated_date: '2026-12-10T07:19:00Z'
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
Operator ruling, 2026-12-10: the margin must fit. Order: goal, then party. Party folds away. Turn order folds to the current player. Where folds to its zone name. The composer folds too.
Measured in r2-margin.html at 1280 by 800 with seven combatants, a party of three and one public clock: 2-B with every panel open needs 769 px of 590. 2-B with Turn order folded needs 606. 2-B with Party folded too needs 531 and fits. 2-A with every panel open needs 531 of 549 and fits. Each further public clock adds 54 px.
Open: decision.md section 7, question 1.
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
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
