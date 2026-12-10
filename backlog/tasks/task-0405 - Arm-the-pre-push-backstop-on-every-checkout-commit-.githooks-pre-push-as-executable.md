---
id: TASK-0405
title: >-
  Arm the pre-push backstop on every checkout: commit .githooks/pre-push as
  executable
status: To Do
assignee: []
created_date: '2026-12-10T07:07:00Z'
updated_date: '2026-12-10T07:14:00Z'
labels:
  - ops
  - gates
  - defect
milestone: m-19
dependencies: []
priority: high
ordinal: 385000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The rule-13 backstop at .githooks/pre-push is tracked with mode 100644. Only 'pnpm env:up' sets the executable bit (scripts/env.mjs, chmodSync). A checkout that rewrites the file resets it to 644, and a fresh clone or worktree starts at 644.
Seen 2026-12-10: every push from the root checkout and from a worktree printed 'hint: The .githooks/pre-push hook was ignored because it's not set as executable', and the push went through with the backstop skipped. The PreToolUse no-shell-push hook still ran, so rule 13 held in this session; a harness without that hook has no backstop.
Fix: git update-index --chmod=+x .githooks/pre-push, and commit.
Reported upstream as praxisflux TASK-0153.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 git ls-files -s .githooks/pre-push shows mode 100755
- [ ] #2 A push from a fresh worktree prints no 'hook was ignored' hint
- [ ] #3 A non-fast-forward push to a local bare test remote, run with CLAUDE_CODE_ENTRYPOINT=claude-desktop, is refused by the hook. No real remote is force-pushed
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
