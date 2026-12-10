---
id: TASK-0394
title: 'D35: amend D26 so desktop sessions may push and open PRs with git and gh'
status: Done
assignee: []
created_date: '2026-12-10T01:22:00Z'
updated_date: '2026-12-10T04:38:00Z'
labels: []
dependencies: []
ordinal: 371000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Operator ruling 2026-12-09 (chat): amend D26 to allow gh from Claude Desktop sessions. Desktop sessions have no Paperclip GitHub connector, so D26 left them no allowed way to push or open a PR. Paperclip agents keep the connector-only rule.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Decision D35 recorded via the backlog CLI, amending D26
- [x] #2 AGENTS.md D26 section carries the desktop carve-out
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5
A first dispatch at tier=haiku (pinned cc/claude-haiku-5-5) failed with model_not_found (HTTP 404) before doing any work; the haiku pin is broken on this host. The sonnet dispatch fell back from claude-sonnet-5-5 to claude-sonnet-5 (harness notice). Decision: decision-0047 (D35). Commit d3daf0d5.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5
Hook patch for the D35 carve-out: docs/design/d35-hook-patch.diff (4510b755, revised bd0bf58b to deny abbreviated long options). The operator applies it; the orchestrator does not edit its own safety hooks. Verified: git apply --check clean; 79/79 tests pass on a fresh copy with the patch applied. Not yet applied or pushed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
D35 (decision-0047) amends D26: Claude Desktop sessions without the Paperclip connector may push their own branch, fast-forward board commits to main, and use gh pr create|edit|comment and gh pr merge --merge. AGENTS.md carries the carve-out; the no-shell-push PreToolUse hook and .githooks/pre-push enforce it (79 tests). Paperclip agents stay connector-only. Merged: PR #244 as merge commit 77b121d6.
<!-- SECTION:FINAL_SUMMARY:END -->
