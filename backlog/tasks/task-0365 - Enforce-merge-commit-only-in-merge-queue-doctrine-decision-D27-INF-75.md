---
id: TASK-0365
title: Enforce merge-commit-only in merge-queue doctrine (decision D27, INF-75)
status: To Do
assignee: []
created_date: '2026-11-29T06:04:40Z'
labels: []
dependencies: []
priority: medium
ordinal: 348000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement decision D27: state merge_method=merge in AGENTS.md merge-queue section and dispatch-rules/runbook template; add checklist item to verify merge method; confirm GitHub repo settings allow merge commits. Doc-only; dispatch, don't implement inline.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 AGENTS.md and runbook template name merge_method=merge and forbid squash for wiki-pinned PRs
- [ ] #2 Repo merge settings verified to allow merge commits
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
