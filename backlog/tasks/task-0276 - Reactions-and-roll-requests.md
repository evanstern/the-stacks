---
id: TASK-0276
title: Reactions and roll requests
status: In Progress
assignee: []
created_date: '2026-11-07T05:13:00Z'
updated_date: '2026-11-29T23:59:26Z'
labels:
  - ws:table-ux
  - replan-2026-11
  - ep-1
milestone: m-10
dependencies:
  - TASK-0247
ordinal: 260000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Add a reaction policy per reaction (Ask/Auto/Off). Show an inline reaction row to its owner only, with an extendable countdown. Show roll-request rows addressed to the right roller. Absorbs TASK-0218.

Parent epic: TASK-0258.

Source: docs/design/replan-2026-11/board-rework-map.md (N-11).

Spec: specs/135-reactions-and-roll-requests
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 An OA trigger pauses the turn and shows the row to that player only.
- [ ] #2 Timeout defaults to "let it go"; the timer extends per user.
- [ ] #3 Only the addressed player can answer a roll request.
- [x] #4 Spec phase: Contract
- [x] #5 Spec phase: Stream kinds
- [x] #6 Spec phase: Rows
- [ ] #7 Spec phase: Server
- [x] #8 Spec phase: Close
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Merged from TASK-0218 (Offer a party member's opportunity attack to its player) by replan-2026-11: OA offer is the reaction row.

Operator C-AMD ruling 2026-11-13 on spec 091: "Approve all". Spec 091 OQ-A11: add the reaction and roll-request rows as StreamItem kinds in category Rules, pinned for the addressed player (FR-010). Hold until TASK-0247 merges.

CTO ruling decision-0044 (D32, INF-96): additive reaction.offered/answered/extended events, owner-scoped reactions projection; OQ-2..OQ-5 defaults confirmed. Server half (park/resume, OA offer hook) to be carded by PM for Platform/Backend and Rules Engine.

spec-bridge sync: Contract: 2/2 · Stream kinds: 2/2 · Rows: 3/3 · Server: 0/1 · Close: 1/1
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T10:57:34Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5 (subagent self-report in hand-back; phases 1-3, commits a62378f1 f7a1ddea c4cb35e1)

---

created: 2026-11-29T10:59:14Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5

---
<!-- COMMENTS:END -->
