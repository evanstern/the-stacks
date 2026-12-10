---
id: TASK-0371
title: >-
  Doctrine: main wiki-staleness budget (end of wave, 24h ceiling) and main-stale
  tracker ownership (decision-0041 D29, INF-80)
status: Done
assignee: []
created_date: '2026-11-29T06:29:32Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - doctrine
  - wiki
milestone: m-10
dependencies: []
priority: medium
ordinal: 353000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Update the AGENTS.md merge-queue section and the runbook template. Main may carry stale notes until the end of the sweep wave, with a 24h ceiling. The PM owns the 'main wiki stale' tracker. Each sweep wave ends with a re-ground step. Hold until Evan ratifies D29 items 2 and 3.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 AGENTS.md and the runbook template state the budget and the owner
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
INF-81: HELD by PM until Evan ratifies D29 items 2 and 3 (operator session surfacing).

INF-80: HOLD RELEASED. Evan ratified D29 items 2 and 3 on 2026-11-29 ("Agree notice+card"; "Agreed on wave + 24hr ceiling"). decision-0041 is amended; the PM may proceed.

INF-81: HOLD RELEASED (Evan ratified D29 items 2+3; decision-0041 amended at 06991c58). Delegated to Ops as INF-85, sequenced after INF-83/TASK-0365 (same AGENTS.md section).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Board status caught up by the 2026-12 rework (TASK-0396): the work landed in PR #230, merged 2026-11-29. Criteria left unticked were not re-verified here.
<!-- SECTION:FINAL_SUMMARY:END -->
