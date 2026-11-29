---
id: TASK-0275
title: Combat turn UX
status: Done
assignee:
  - '@frontend-engineer'
created_date: '2026-11-07T05:13:00Z'
updated_date: '2026-11-29T10:49:41Z'
labels:
  - ws:table-ux
  - replan-2026-11
  - ep-1
milestone: m-10
dependencies:
  - TASK-0329
ordinal: 259000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Show the turn banner with round and economy pips. Show the action bar filtered to what is legal now. In combat, the active player's Enter commits the Intent (P-04). Off-turn Intents from humans are refused with a reason. Absorbs TASK-0248.

Parent epic: TASK-0258.

Source: docs/design/replan-2026-11/board-rework-map.md (N-10).

Spec: specs/133-combat-turn-ux
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pips drain as Intents resolve.
- [ ] #2 The action bar shows only legal actions for the active actor.
- [ ] #3 An off-turn human action is refused with a visible reason.
- [x] #4 Spec phase: Phase 1 — Model (FR-001, FR-002)
- [x] #5 Spec phase: Phase 2 — Surfaces (FR-001, FR-002)
- [x] #6 Spec phase: Phase 3 — Refusal (FR-003)
- [x] #7 Spec phase: Phase 4 — Gates
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (subagent self-report; commits ed0a7905, c814bd89)

spec-bridge sync: Phase 1 — Model (FR-001, FR-002): 1/1 · Phase 2 — Surfaces (FR-001, FR-002): 1/1 · Phase 3 — Refusal (FR-003): 1/1 · Phase 4 — Gates: 1/1 — status In Progress → Done
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T10:49:25Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m]

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Phase 1 — Model (FR-001, FR-002): 1/1 · Phase 2 — Surfaces (FR-001, FR-002): 1/1 · Phase 3 — Refusal (FR-003): 1/1 · Phase 4 — Gates: 1/1). Derived Done by spec-bridge sync.
<!-- SECTION:FINAL_SUMMARY:END -->
