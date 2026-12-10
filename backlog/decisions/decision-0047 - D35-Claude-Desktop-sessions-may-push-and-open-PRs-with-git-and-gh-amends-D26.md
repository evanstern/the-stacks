---
id: decision-0047
title: D35 Claude Desktop sessions may push and open PRs with git and gh (amends D26)
date: '2026-12-10T01:23:00Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
D26 (decision-0034) made the Paperclip GitHub connector the only path for GitHub writes.
Claude Desktop (Claude Code desktop app) sessions have no Paperclip connector, so D26 left
them no allowed way to push a branch or open a PR. Evan ruled 2026-12-09 to allow gh from
desktop sessions.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Paperclip agents: unchanged, connector only, D26 holds in full. Claude Desktop sessions (no
Paperclip connector in the session) may: push their own task branch with
`git push -u origin <branch>` (never --force or --force-with-lease); push board-bookkeeping
commits to main with a plain fast-forward `git push origin main`; use `gh` for PR writes —
`gh pr create`, `gh pr edit`, `gh pr comment`, and `gh pr merge <n> --merge` (merge commits
only, D27/D29). Never squash or rebase merges, never force-push, never push another owner's
branch. A desktop session that does have the Paperclip connector uses the connector. —
Source: Evan (2026-12-09, desktop session chat). Amends D26.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
AGENTS.md D26 section gains the desktop carve-out. Paperclip agent instructions (rule 13)
are unchanged. Dispatch briefs from desktop sessions may name git push / gh for those
operations.
<!-- SECTION:CONSEQUENCES:END -->
