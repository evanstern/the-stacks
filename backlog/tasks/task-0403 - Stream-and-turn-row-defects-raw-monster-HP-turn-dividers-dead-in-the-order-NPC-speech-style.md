---
id: TASK-0403
title: >-
  Stream and turn-row defects: raw monster HP, turn dividers, dead in the order,
  NPC speech style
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
ordinal: 383000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Four stream defects from the 2026-12 UX review (D7, D8, D9, D13).
D7: the streaming narration block shows a monster's exact HP ('takes 4 (10→6 HP)'). Spec 134 says never raw monster HP, and the margin shows only 'hurt'.
D8: turn dividers appear out of order, doubled, or with a raw id (findings F6, F11; shot 28).
D9: dead combatants stay unmarked in the Turn order panel while Life state strikes them out (finding F16).
D13: NPC speech is bold in some narration blocks and grey italic in others.
Overlap: proposal P2 of TASK-0397 marks the dead in the turn track; if P2 is accepted, D9 lands with P2. Proposal P1 changes how turn rows group; D8 is a defect either way.
Source: docs/design/ux-review-2026-12/findings.md section 5, Bucket 1 (branch task-0397-ux-design-round until its PR merges). Seen on the vm-104 dev deploy, build 77b121d6, 2026-12-09 and 2026-12-10.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 No player-facing row shows a monster's HP as a number, during streaming or after settle
- [ ] #2 Each turn has one divider, in turn order, with a name and never a raw id
- [ ] #3 NPC speech has one style in every narration block
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-10: proposal P2 was accepted (option B). D9, the dead unmarked in the turn order, moves to TASK-0407. Proposal P1 (TASK-0406) regroups turn rows; D8 stays here and should land first or with it.
<!-- SECTION:NOTES:END -->
