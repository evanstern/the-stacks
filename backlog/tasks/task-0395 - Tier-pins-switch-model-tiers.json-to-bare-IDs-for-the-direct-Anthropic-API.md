---
id: TASK-0395
title: 'Tier pins: switch model-tiers.json to bare IDs for the direct Anthropic API'
status: In Progress
assignee: []
created_date: '2026-12-10T04:52:00Z'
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
- [ ] #1 model-tiers.json pins bare IDs for haiku, sonnet, opus and the opus fallback
- [ ] #2 Agent definitions regenerated; tiers --check exits 0
- [ ] #3 After merge and restart, one probe dispatch per tier records served= the pinned model
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
