---
id: TASK-0388
title: >-
  Flaky: companion-turn-intents.integration 'companion killing blow ends the
  fight in code' got 0 encounter.ended rows (CI run 48182362385)
status: Done
assignee: []
created_date: '2026-12-09T01:44:58Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - playtest
  - flaky-test
  - ws:dm
milestone: m-10
dependencies: []
priority: medium
ordinal: 370000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
First CI attempt of PR #242 (run 48182362385, job 147893347205 passed on rerun) failed test/dm/companion-turn-intents.integration.test.ts: 'a companion's killing blow ends the fight in code…' expected 1 encounter.ended row, got 0. PR #242 does not touch DM code, so flaky. Owner: AI/DM Systems.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Board status caught up by the 2026-12 rework (TASK-0396): the work landed in PR #243, merged 2026-12-10. Criteria left unticked were not re-verified here.
<!-- SECTION:FINAL_SUMMARY:END -->
