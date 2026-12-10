---
id: TASK-0080
title: >-
  Self-host docs and compose quickstart, with a database that migrates on first
  up
status: To Do
assignee: []
created_date: 2026-10-25 20:18
updated_date: '2026-12-10T05:02:00Z'
labels:
  - release
  - docs
  - infra
  - ws:platform
milestone: m-17
dependencies:
  - TASK-0076
priority: medium
ordinal: 70000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Outcome: a self-hoster goes from a clean clone to a first played scene by following the public docs.

Why: constitution IX and the vision's audience (public self-hosters). A setup only the author can reproduce has not shipped.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 docker compose up from a clean clone produces a working install, verified on a clean machine.
- [ ] #2 The quickstart covers the first operator, model provider config, the first import and the first scene.
- [ ] #3 The docs show the SRD 5.2.1 attribution and the licensing posture.
- [ ] #4 Every environment variable is documented in .env.example.
- [ ] #5 Self-hoster docker compose up migrates the database (from TASK-0301)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0301 (Self-hoster docker compose up migrates the database). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
