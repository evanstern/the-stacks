---
id: TASK-0402
title: >-
  Composer and targeting defects: false 'missing target', End turn chip,
  duplicate target rows
status: To Do
assignee: []
created_date: '2026-12-10T06:24:00Z'
updated_date: '2026-12-10T07:14:00Z'
labels:
  - web
  - ws:web
  - ux
  - defect
milestone: m-19
dependencies: []
ordinal: 382000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Three composer defects from the 2026-12 UX review (D4, D5, D6).
D4: '/attack @goblin-2' showed 'missing target' with a target present. It cleared after ' with Longsword' was typed. Cause not established (shot 14).
D5: the End turn chip drafts '/end' and needs Enter, while the header End turn button sits beside it and ends the turn at once. Two controls, one name, two behaviours.
D6: the target list shows 'Snag' twice, and lists the attacker and the dead with no grouping (shot 13). The order itself is as spec 134 states.
Overlap: proposal P2 (turn banner and targeting) of TASK-0397 regroups the target list. If P2 is accepted, the grouping half of D6 lands with P2. The duplicate row is a defect either way.
Source: docs/design/ux-review-2026-12/findings.md section 5, Bucket 1 (branch task-0397-ux-design-round until its PR merges). Seen on the vm-104 dev deploy, build 77b121d6, 2026-12-09 and 2026-12-10.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The cause of the false 'missing target' is found and recorded on this card
- [ ] #2 A draft with a valid target shows no 'missing target' message
- [ ] #3 One control ends the turn, or both controls behave the same and say so
- [ ] #4 The target list shows each combatant once
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-10: proposal P2 was accepted (option B). The grouping half of D6 moves to TASK-0407. The duplicate 'Snag' row stays here.
<!-- SECTION:NOTES:END -->
