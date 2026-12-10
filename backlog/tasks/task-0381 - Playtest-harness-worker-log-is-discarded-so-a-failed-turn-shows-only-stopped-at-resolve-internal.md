---
id: TASK-0381
title: >-
  Playtest harness: worker log is discarded, so a failed turn shows only
  'stopped at resolve: internal'
status: To Do
assignee: []
created_date: '2026-12-08T21:51:58Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:tooling
  - replan-2026-11
milestone: m-10
dependencies: []
priority: medium
ordinal: 363000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found by INF-111/TASK-0378. harness.ts passes log: () => {} to createDmWorker, and dm.turn.failed omits the node error message, so a provider-mode scene-start failure (cause: 'scene start has no seat for kestrel') was invisible; I had to patch dist to see it. Also: the harness seats only one human, so seeds with two human seats (greyhollow-ford-reed-camp) fail at scene start; and PLAYTEST DB must be loopback, which breaks when the docker host is remote (dind). Fix: log to stderr (or write worker.log into the run dir) including the message; fail fast with a clear message on extra human seats. Evidence: docs/playtests/2026-12-08-r1-runthrough-automation.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Strict script brittle when a second seat is connected (act-rush fails at interpret) (from TASK-0367)
- [ ] #2 dm.companion logs errorKind config under DM_FAKE_SCRIPT (from TASK-0368)
- [ ] #3 Playtest scenario schema cannot script per-turn combat moves (off-turn /attack, spell casts unreachable in provider mode) (from TASK-0386)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0367 (Strict script brittle when a second seat is connected (act-rush fails at interpret)); TASK-0368 (dm.companion logs errorKind config under DM_FAKE_SCRIPT); TASK-0386 (Playtest scenario schema cannot script per-turn combat moves (off-turn /attack, spell casts unreachable in provider mode)). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
