---
id: TASK-0411
title: 'Table shell: icon rail, one-line header, table menu'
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
ordinal: 391000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 5, option A (icon rail). On the table route the sidebar is a 52 px rail of icons with tooltips. The header is one line: the title in full, the mode, and one Table menu that holds Party, Ledger, the DM seat and its controls, and Debug.
Operator, 2026-12-10: every control may go in the menu. Takes D3 (truncated title) from TASK-0401. Related: TASK-0097.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p5-shell.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The table route shows an icon rail; each icon has an accessible name and a tooltip
- [ ] #2 The table title is readable in full at 1266 px and at 390 px
- [ ] #3 One Table menu holds Party, Ledger, DM seat, the DM seat's controls, and Debug
- [ ] #4 The header is one line at 1280 px for a player and for the operator
- [ ] #5 The menu works by keyboard and is not a modal
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
