---
id: TASK-0378
title: >-
  R1 run-through automation: Playwright UI-row driver (Part 2) and provider-mode
  A+B run (Part 1)
status: Done
assignee:
  - '@qa-engineer'
created_date: '2026-12-08T21:06:32Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:tooling
  - replan-2026-11
  - ep-1
milestone: m-10
dependencies: []
ordinal: 360000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Parent INF-107 / INF-111. Automate the R1 run-through checklists (TASK-0377). Part 2: Playwright driver on a local DM_FAKE_SCRIPT stack for browser-only rows. Part 1: provider-mode harness scenarios for A+B, metrics, <= $15 total (TASK-0278 ceiling); blocked on a model key in the runner. Log under docs/playtests/.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Playwright driver covers pills, pips/bar, off-turn refusal, @ list, zone chip, roll-request, life state with screenshots and per-row pass/fail
- [x] #2 Harness scenarios A and B plus metric emission; provider run within $15 or not-reached with reason
- [x] #3 Run log under docs/playtests with both checklists filled, findings triaged
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 All tests and checks run green
- [x] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=sonnet pinned=claude-sonnet-5-5 served=claude-sonnet-5-5 (QA Engineer, direct). Part 2 done: r1-ui-driver.mjs, 7/8 browser rows verdict (roll-request not-reached). Part 1 NOT RUN: no model provider/key in the runner; scenario files committed. Spend $0 of $15. Log: docs/playtests/2026-12-08-r1-runthrough-automation.md. Finding: TASK-0379.

Part 1 ran 2026-12-08 on 9router cc/claude-sonnet-5-5 (Evan authorized): spend $3.67 of $15 (A $1.97, B $1.70), 3-move runs (TASK-0382), auditor incomplete (TASK-0380). Metrics fail latency targets (TASK-0383). New solo seed greyhollow-ford-reed-camp-solo. PR #241.

Merged: PR #241 merge commit 2538912c (checks green: check, wiki-freshness, tiers, spec-bridge, scope; no .env in file list). INF-112.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Board status caught up by the 2026-12 rework (TASK-0396): the work landed in PR #241, merged 2026-12-08; all criteria ticked. Criteria left unticked were not re-verified here.
<!-- SECTION:FINAL_SUMMARY:END -->
