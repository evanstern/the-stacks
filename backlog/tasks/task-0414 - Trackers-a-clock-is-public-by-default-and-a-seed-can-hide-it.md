---
id: TASK-0414
title: 'Trackers: a clock is public by default, and a seed can hide it'
status: To Do
assignee: []
created_date: '2026-12-10T07:13:00Z'
updated_date: '2026-12-10T07:14:00Z'
labels:
  - engine
  - ws:engine
  - design-round
milestone: m-19
dependencies: []
ordinal: 394000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 7, the engine half. Carded on the operator's word, 2026-12-10: clocks are public, with a DM option to hide. Trackers are DM-only today.
Watch: with public as the default, 'The reed-camp is alerted' shows to players unless its seed marks it hidden. It is a hidden clock on the table this review played; the other seeds were not checked.
The DM's own hide control is TASK-0416.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p7-goal.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A tracker carries a visibility of public or hidden, and the default is public
- [ ] #2 A seed can mark a tracker hidden
- [ ] #3 The player's projection includes public trackers and never a hidden one
- [ ] #4 A test shows a hidden tracker is absent from a player's payload
- [ ] #5 Every seed is checked, and each clock meant as a secret is marked hidden
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
