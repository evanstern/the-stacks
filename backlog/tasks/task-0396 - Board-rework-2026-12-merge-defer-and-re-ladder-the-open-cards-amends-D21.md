---
id: TASK-0396
title: 'Board rework 2026-12: merge, defer and re-ladder the open cards (amends D21)'
status: In Progress
assignee: []
created_date: '2026-12-10T04:54:00Z'
updated_date: '2026-12-10T05:05:00Z'
labels:
  - ws:ops
  - board
  - replan-2026-12
milestone: m-10
dependencies: []
type: chore
ordinal: 376000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The board holds 156 open cards one month after the 2026-11 replan. 33 have no milestone, 17 depend on a card in a later milestone, four epics depend on themselves, and playtest findings repeat each other. The operator asked on 2026-12-09 to pare and combine the cards and to organize them into milestones with a strategy for each. Operator rulings of 2026-12-09 (question card): paring depth is 'Merge, defer, flag cuts'; the ladder may be amended ('Amend R1-R8 as needed'); the rework map is built inline in the orchestrating session ('This session, inline'), which is the operator checkpoint the tier doctrine requires.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A rework map lists every open card with exactly one disposition
- [x] #2 A decision record amends D21 with the ladder change and names every card flagged for a cut ruling
- [x] #3 Each merged card is noted on its survivor, and each dependency on a merged card points to the survivor
- [x] #4 No open card lacks a milestone, no epic depends on itself, and no card depends on a card in a later milestone
- [x] #5 docs/design/milestones.md points to the one current ladder
- [ ] #6 The operator ratifies the pull request
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Claimed 2026-12-09. Worktree: .worktrees/task-0396-board-rework, branch task-0396-board-rework-2026-12. Inline: operator checkpoint 2026-12-09 ('This session, inline'); served=claude-fable-5-2. No implementer dispatch.

Applied 2026-12-10 in six steps, one commit each. Evidence: docs/design/replan-2026-12/board-rework-map.md (160 rows, one disposition each); decision-0048 (D36, proposed); end-state script: 105 open, 0 without a milestone, 0 self, backward or archived dependencies; docs/design/milestones.md banner; overview wiki note re-pinned (covered by the inline checkpoint; freshness gate OK, spec-bridge gate OK). AC 6 waits for the operator's merge.
<!-- SECTION:NOTES:END -->
