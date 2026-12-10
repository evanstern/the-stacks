---
id: TASK-0419
title: 'DM narration: one paragraph for a whole monster round'
status: To Do
assignee: []
created_date: '2026-12-10T07:26:00Z'
labels:
  - dm
  - ws:server
  - design-round
milestone: m-19
dependencies: []
ordinal: 399000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 1 of the TASK-0397 design round, the engine half. Carded on the operator's word, 2026-12-10. The DM writes one narration paragraph per monster today; a three-monster round is about 15 rows and three paragraphs (findings.md, section on the stream). Wishlist W-410 asks for one block per monster round.
The beat card (TASK-0406) groups the rows and does not depend on this card.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p1-beats.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A round in which two or more monsters act in a row gets one narration paragraph that covers every monster's action
- [ ] #2 Each attack's roll facts still land as their own fact rows, one per attack
- [ ] #3 The paragraph names each monster that acted and contradicts no ledger fact
- [ ] #4 A lone monster's turn is unchanged
- [ ] #5 A test covers a three-monster round
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
