---
id: TASK-0395
title: 'Tier pins: switch model-tiers.json to bare IDs for the direct Anthropic API'
status: In Progress
assignee: []
created_date: '2026-12-10T04:52:00Z'
updated_date: '2026-12-10T05:03:00Z'
labels: []
dependencies: []
ordinal: 376000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The host now routes to https://api.anthropic.com (ANTHROPIC_BASE_URL), not 9router. The cc/ pin form is wrong here: on 2026-12-09 a haiku dispatch pinned cc/claude-haiku-5-5 failed with model_not_found (HTTP 404, model sent: cc/claude-haiku-5-5), and two sonnet dispatches pinned cc/claude-sonnet-5-5[1m] were silently served by claude-sonnet-5 after a harness fallback. Fix: pin bare IDs, regenerate .claude/agents, and prove each tier with one dispatch after merge and session restart.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 model-tiers.json pins bare IDs for haiku, sonnet, opus and the opus fallback
- [x] #2 Agent definitions regenerated; tiers --check exits 0
- [ ] #3 After merge and restart, one probe dispatch per tier records served= the pinned model
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5
Commit ec8aa31d: four pins switched to bare IDs; tiers.mjs regenerated all four agents (status replaced; the generator also added its current implementer-stuck checkpoint paragraph); --check exits 0. Kimi pin unchanged (kimi/kimi-for-coding), likely dead on a direct-API host. AC 3 waits on merge, root fast-forward and a session restart.

Merged: PR #246 as merge commit c62db15e (2026-12-10). Root fast-forwarded. AC 3 waits on a session restart and one probe dispatch per tier.
<!-- SECTION:NOTES:END -->
