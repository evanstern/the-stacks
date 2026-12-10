---
id: TASK-0380
title: >-
  Playtest auditor (playtest.audit on a Sonnet-level routed model) returns
  'error: parse' on most segments, so verdict is incomplete
status: To Do
assignee: []
created_date: '2026-12-08T21:51:52Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:tooling
  - replan-2026-11
milestone: m-10
dependencies: []
priority: medium
ordinal: 362000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found by INF-111/TASK-0378 provider run (2026-12-08, 9router cc/claude-sonnet-5-5, maxTokens 700). Scenario A: 7 of 10 segments 'error: parse', Scenario B: 8 of 8, verdict incomplete in both; deterministic checks clean. Likely the model wraps JSON or exceeds the 700 cap; the auditor has no structured mode. Repro: pnpm playtest run --scenario apps/server/playtests/scenarios/r1-last-stand.json --mode provider --spend-ceiling-usd 6 with AI_PURPOSES playtest.audit on a routed Sonnet model. Evidence: docs/playtests/2026-12-08-r1-runthrough-automation.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Auditor dice-lines check reports 'expected N, found N' differences (likely false positive) in R1 Scenario B (from TASK-0385)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0385 (Auditor dice-lines check reports 'expected N, found N' differences (likely false positive) in R1 Scenario B). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
