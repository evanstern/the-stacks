---
id: TASK-0413
title: 'Table read: a whole Intent skips the quiet window and the confirm'
status: To Do
assignee: []
created_date: '2026-12-10T07:13:00Z'
labels:
  - engine
  - ws:engine
  - design-round
  - ws:server
milestone: m-19
dependencies: []
ordinal: 393000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 6, the variant. Allowed by the operator on 2026-12-10. A move that parses whole, such as '/move #causeway', needs no reading and no confirm. Today a clicked move waits about seven seconds (finding F22), then asks the player to confirm what they just sent.
Amends spec 066 (the table read), MUD-UX OQ4 and the TASK-0188 decision. The click still only drafts, and Enter still sends. Speech keeps the quiet window.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p6-waiting.html (state: A clicked move) (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 An Intent that parses whole resolves with no quiet window and no confirm row
- [ ] #2 Free speech still gets the quiet window and the confirm
- [ ] #3 A zone-chip click still drafts and never sends
- [ ] #4 Spec 066 states the new rule, and the amendment names MUD-UX OQ4 and TASK-0188
- [ ] #5 A test covers one whole Intent and one line of speech
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
