---
id: TASK-0383
title: >-
  DM latency over R1 targets on a Sonnet-level routed model: first narration p50
  18-24 s, declared-action fact row up to 21 s
status: To Do
assignee: []
created_date: '2026-12-08T21:52:10Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:dm
  - replan-2026-11
  - ep-1
milestone: m-10
dependencies: []
priority: high
ordinal: 365000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found by INF-111/TASK-0378 provider run via 9router cc/claude-sonnet-5-5. Commit to first narration p50 was 24.0 s (A, 7 turns) and 18.1 s (B) against the R1 target of 10 s; commit to first fact row max 20.9 s (A) / 23.6 s (B) against p95 < 1 s, with typed-intent commits at 0.27 s, so the gap is the declared-action path waiting on director and interpret (about 6-7 s each). Also attempt-1 failures 1 of 29 DM calls in A (dm.interpret clarify either-or, caught by the schema retry). Measured from transcript timestamps, 7 commits per run; a full-length run is still needed. Evidence: docs/playtests/2026-12-08-r1-runthrough-automation.md. Related: TASK-0278.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
