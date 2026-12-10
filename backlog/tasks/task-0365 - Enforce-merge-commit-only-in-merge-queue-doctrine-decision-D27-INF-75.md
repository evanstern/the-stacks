---
id: TASK-0365
title: Enforce merge-commit-only in merge-queue doctrine (decision D27, INF-75)
status: Done
assignee: []
created_date: '2026-11-29T06:04:40Z'
updated_date: '2026-12-10T05:02:00Z'
labels: []
milestone: m-10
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
INF-80 / decision-0041 D29: extended. AC #2 now means disabling squash and rebase merges in the GitHub repo settings (enforced, not just allowed), not only verifying that merge commits are allowed. Ops does this via the connector if it has admin scope; otherwise it goes to Evan as a settings click.

INF-81: routed to Ops Engineer as INF-83 (todo). Dispatch: n/a (routing only; Ops dispatches implementation).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Board status caught up by the 2026-12 rework (TASK-0396): the work landed in PR #228, merged 2026-11-29. Criteria left unticked were not re-verified here.
<!-- SECTION:FINAL_SUMMARY:END -->
