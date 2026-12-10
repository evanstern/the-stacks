---
id: TASK-0377
title: >-
  R1 run-through scenario prep: Scenario A checklist, Scenario B
  seed/script/checklist, DM_FAKE_SCRIPT rehearsal log
status: Done
assignee:
  - '@qa-engineer'
created_date: '2026-11-29T23:58:00Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:tooling
  - replan-2026-11
  - ep-1
milestone: m-10
dependencies: []
priority: high
ordinal: 359000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Parent INF-107. Product Manager reviews checklist rows. Scenario A: docs/playtests/scenarios/r1-runthrough-reed-camp.md (seed greyhollow-ford-reed-camp, solo). Scenario B: seed apps/server/seeds/greyhollow-ford-last-stand.json, optional apps/server/dm-scripts/r1-last-stand.json, checklist docs/playtests/scenarios/r1-runthrough-last-stand.md. Commit a local DM_FAKE_SCRIPT rehearsal log of B. Ceiling see TASK-0278.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Scenario A checklist committed (PM reviewed)
- [x] #2 Scenario B seed, optional dm-script and checklist committed (PM reviewed)
- [x] #3 DM_FAKE_SCRIPT rehearsal log of Scenario B committed
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=sonnet pinned=claude-sonnet-5-5 served=claude-sonnet-5-5 (QA Engineer, direct; no sub-agent dispatch). Rehearsal log: docs/playtests/2026-11-30-r1-last-stand-scenario-rehearsal.md

Merged via PR #240, merge commit a3518fa09ec557ca49901c3c422af16cfad4db84. CI run 46332201954 success, Gates 46332201888 success, Deploy dev run 46333228477 success (INF-110). Dispatch: tier=sonnet pinned=claude-sonnet-5-5 served=claude-sonnet-5-5 (QA Engineer, direct).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Board status caught up by the 2026-12 rework (TASK-0396): the work landed in PR #240, merged 2026-11-30; all criteria ticked. Criteria left unticked were not re-verified here.
<!-- SECTION:FINAL_SUMMARY:END -->
