---
id: TASK-0401
title: 'Shell defects: unknown route, loading flash, tab title, truncated table title'
status: To Do
assignee: []
created_date: '2026-12-10T06:23:00Z'
labels:
  - web
  - ws:web
  - ux
  - defect
milestone: m-19
dependencies: []
ordinal: 381000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Four shell defects from the 2026-12 UX review (D1, D2, D3, D15).
D1: an unknown route such as /table shows an unstyled 'Error / Something went wrong.' Route changes flash an unstyled 'Loading…'.
D2: the browser tab title is empty on every route.
D3: the table title truncates to two letters at 1266 px and to one at 390 px (shots 16, 25).
D15: Settings and About are missing from the 390 nav. TASK-0097 holds D15; this card only links it.
Overlap: proposal P5 (shell diet) of TASK-0397 removes D3 by design. If P5 is accepted, D3 lands with P5 and leaves this card.
Source: docs/design/ux-review-2026-12/findings.md section 5, Bucket 1 (branch task-0397-ux-design-round until its PR merges). Seen on the vm-104 dev deploy, build 77b121d6, 2026-12-09 and 2026-12-10.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 An unknown route renders a styled not-found page inside the app shell, with a link back to the table list
- [ ] #2 A route change shows no unstyled text at any point
- [ ] #3 Each route sets a tab title that names the page, and the table route names the table
- [ ] #4 The table title is readable in full at 1266 px and at 390 px, or this criterion is moved to the P5 card
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
