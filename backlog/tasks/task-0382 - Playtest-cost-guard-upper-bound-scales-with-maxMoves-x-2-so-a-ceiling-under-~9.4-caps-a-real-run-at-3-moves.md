---
id: TASK-0382
title: >-
  Playtest cost guard: upper bound scales with maxMoves x 2, so a ceiling under
  ~$9.4 caps a real run at 3 moves
status: Done
assignee: []
created_date: '2026-12-08T21:52:04Z'
updated_date: '2026-12-09T01:45:05Z'
labels:
  - ws:tooling
  - replan-2026-11
dependencies: []
priority: medium
ordinal: 364000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found by INF-111/TASK-0378. The guard refuses any ceiling below the upper-bound estimate (turns = maxMoves*2, e.g. maxMoves 6 gives $9.43, 40 gives $47). With the $6 per-scenario share of the $15 ceiling, only maxMoves 3 passes, so neither real-model run reached encounter end. Actual spend was $1.97 and $1.70. Decide: estimate per-turn from observed usage, allow --ceiling-below-upper with an explicit stop-at-ceiling flag, or document the sizing. Evidence: docs/playtests/2026-12-08-r1-runthrough-automation.md.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 All tests and checks run green
- [x] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
INF-113: D34 implemented (cli.ts requireCeiling warns and proceeds; cost-guard.md step 6; cli.test.ts). Reruns A+B at $5.50 each: spend $7.12, cumulative $10.79 of $15. B reached an encounter end; A stalled at maxMoves 12. Log: docs/playtests/2026-12-08-r1-runthrough-automation.md. Dispatch: tier=sonnet pinned=claude-sonnet-5-5 served=claude-sonnet-5-5
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Merged PR #242 as 337df17e (merge commit). check green on rerun (run 48182362385). D34 implemented, see docs/playtests/2026-12-08-r1-runthrough-automation.md. Dispatch: tier=sonnet pinned=claude-sonnet-5-5 served=claude-sonnet-5-5
<!-- SECTION:FINAL_SUMMARY:END -->
