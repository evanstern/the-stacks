---
id: TASK-0328
title: 'Intent path: integration test for an NPC pulled into initiative'
status: Done
assignee:
  - Rules Engine Engineer
created_date: '2026-11-13T05:31:00Z'
updated_date: '2026-11-29T23:59:41Z'
labels:
  - ws:intent
  - test-coverage
milestone: m-10
dependencies:
  - TASK-0312
ordinal: 312000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-0312 phase 4 deleted resolve.ts pullIn and its TASK-0213 integration tests (Pell pulled into initiative; dice lines for the joiner). The planner unit tests cover pull-in (packages/planner/test kinds/checks/combat), but no intent-runner integration test asserts the joiner enters initiative with its dice lines end to end.

Spec: specs/138-npc-pull-in-integration-test
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 An intent-runner integration test pulls an NPC target into an encounter and asserts it joins initiative
- [ ] #2 The test asserts the joiner's initiative dice line appears in the turn facts
- [x] #3 Spec phase: Test (FR-001–FR-003; AC #1, #2)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Claimed 2026-11-29 by Rules Engine Engineer (Sonnet, INF-69). Spec: specs/138-npc-pull-in-integration-test. Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (test-only change implemented directly by the lead on Sonnet; no sub-dispatch; served= from this run's model banner)

spec-bridge sync: Test (FR-001–FR-003; AC #1, #2): 2/2 — status In Progress → Done
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T05:44:41Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m]

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Test (FR-001–FR-003; AC #1, #2): 2/2). Derived Done by spec-bridge sync.
<!-- SECTION:FINAL_SUMMARY:END -->
