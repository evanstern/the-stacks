---
id: TASK-0366
title: bench/load integration tests fail on a DinD agent stack (non-loopback DB host)
status: To Do
assignee: []
created_date: '2026-11-29T06:05:10Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:tooling
  - playtest
milestone: m-10
dependencies: []
ordinal: 348000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
resolveLoadUrl refuses a non-loopback DB host. On a Paperclip agent run DOCKER_HOST points at the dind sidecar, so TEST_DATABASE_URL names host dind and test/bench/load.integration.test.ts and test/bench/load-db.integration.test.ts fail under pnpm ci:check. Environmental, found during TASK-0349 (INF-70). Decide: allow the DinD publish host (spec 127 publishedHost) in resolveLoadUrl, or skip the load bench on a remote daemon.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
