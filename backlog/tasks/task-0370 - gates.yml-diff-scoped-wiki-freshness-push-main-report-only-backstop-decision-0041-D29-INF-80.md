---
id: TASK-0370
title: >-
  gates.yml: diff-scoped wiki-freshness + push:main report-only backstop
  (decision-0041 D29, INF-80)
status: To Do
assignee: []
created_date: '2026-11-29T06:29:26Z'
updated_date: '2026-11-29T06:34:53Z'
labels:
  - ci
  - wiki
dependencies: []
priority: medium
ordinal: 352000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
After the praxisflux release that ships the diff-scoped and report modes: bump evanstern/praxisflux@v1.0.2 in gates.yml (both the action and the tiers clone). Add a push:main job that runs the full gate in report mode, always exits 0, writes a job summary, and opens or updates a single 'main wiki stale' tracker. Blocked on the praxisflux release (operator session owns it).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 PR gate blocks only on the PR's own drift; inherited drift is a notice
- [ ] #2 push:main job reports stale notes and maintains one tracker without failing
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
INF-81: routed to Ops as INF-84, held in backlog until praxisflux release with diff-scoped/report modes ships (operator session owns). Bump to release tag then.

INF-80: depends on the release tag from praxisflux TASK-0148, a single task covering scope:pr, mode:report with the stale list as a step output, the fan-out warn, the sweep re-ground step, and the tag. Bump gates.yml to that tag. Implement the tracker upsert in gates.yml from the step output.

INF-81: still held; depends on praxisflux TASK-0148 release tag (scope:pr, mode:report with stale-list step output, fan-out warn, re-ground step). Tracker upsert is implemented in gates.yml from the step output.
<!-- SECTION:NOTES:END -->
