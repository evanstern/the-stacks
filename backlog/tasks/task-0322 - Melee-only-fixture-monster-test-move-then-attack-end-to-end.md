---
id: TASK-0322
title: 'Melee-only fixture monster: test move-then-attack end to end'
status: Done
assignee:
  - '@rules-engine-engineer'
created_date: '2026-11-12T19:30:00Z'
updated_date: '2026-11-29T23:59:37Z'
labels:
  - ws:intent
  - test
milestone: m-10
dependencies:
  - TASK-0299
ordinal: 306000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found in TASK-0299 (PR #173). monsterStages() plans 'move then attack' when no attack reaches the target, but every seed monster has a ranged attack, so the path is unit-tested only (monster-policy.test.ts). The 4v4 bench never exercises a move either.

Spec: specs/137-melee-only-fixture-move-then-attack
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A fixture monster with melee attacks only plans move then attack in an integration test, and both stages settle through the gate.
- [ ] #2 The 4v4 bench fixture includes one monster that must move before it attacks.
- [x] #3 Spec phase: Tests (FR-001, FR-002; AC #1, #2)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
spec-bridge sync: Tests (FR-001, FR-002; AC #1, #2): 3/3 — status In Progress → Done
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T05:53:50Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (implemented inline by the Sonnet-tier seat; served from the run environment model id)

---

created: 2026-11-29T05:54:10Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5 served=cc/claude-sonnet-5-5

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Tests (FR-001, FR-002; AC #1, #2): 3/3). Derived Done by spec-bridge sync.
<!-- SECTION:FINAL_SUMMARY:END -->
