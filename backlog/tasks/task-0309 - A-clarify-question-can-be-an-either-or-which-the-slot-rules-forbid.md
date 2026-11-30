---
id: TASK-0309
title: A clarify question can be an either-or, which the slot rules forbid
status: Done
assignee:
  - '@ai-dm-systems-engineer'
created_date: '2026-11-11T02:16:00Z'
updated_date: '2026-11-29T23:59:31Z'
labels:
  - playtest
  - ws:narration
  - replan-2026-11
  - ep-1
milestone: m-10
dependencies: []
references:
  - docs/playtests/2026-11-10-r1-lane-playtest.md
priority: low
ordinal: 293000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found verifying TASK-0307 on vm-104 (2026-11-10, session 86abad65 seq 203). A clarify reply shipped the question 'Wenna's still shut up at the ferry-house across the reeds — do you head back there to ask her, or call out from here?' as the code-settled ask (sheet.ask). Contract §5.1 forbids an either-or for a model-written ask (EITHER_OR_END), but parseSlots copies sheet.ask verbatim, so the interpret clarify question bypasses that rule. The question comes from the interpret node's clarify field.

Low priority: the reply is otherwise correct (no labels, State line 'Nothing has happened yet …').

Spec: specs/132-clarify-not-either-or
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A clarify question is one open question, never an either-or, enforced where the clarify text is produced, with a test.
- [x] #2 Spec phase: Phase 1 — Fix (FR-001, FR-002)
- [x] #3 Spec phase: Phase 2 — Gates
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (implemented directly by lead on served model; one-AC fix)

spec-bridge sync: Phase 1 — Fix (FR-001, FR-002): 2/2 · Phase 2 — Gates: 1/1 — status In Progress → Done
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T05:52:50Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m]

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Phase 1 — Fix (FR-001, FR-002): 2/2 · Phase 2 — Gates: 1/1). Derived Done by spec-bridge sync.
<!-- SECTION:FINAL_SUMMARY:END -->
