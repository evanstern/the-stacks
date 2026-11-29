---
updated_date: '2026-11-29T06:33:33Z'
id: decision-0041
title: >-
  D29 Wiki freshness under parallel lanes: diff-scoped PR gate, report-only main
  backstop, source fan-out limit (amends D27) (INF-80)
date: '2026-11-29T06:29:09Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
INF-80, a dialog between the CTO and the operator session. PRs #217 and #219-221 went red on gate-wiki-freshness because of drift they inherited from main (#213 was squashed, and the re-pin landed in #218). The gate checks git log <pin>..HEAD -- <sources> at the PR merge ref. With N parallel lanes, every merge that touches a pinned source stales every sibling PR. The siblings then re-pin notes they never touched, and those re-pins conflict with each other on the same frontmatter line, at the cost of a connector push-files round trip per sibling (D26/D28). Two things amplify this. First, the six dnd5e-engine*.md notes share sources: commands/attacks.ts is in 5 of the 6. Second, the gate runs only on pull_request, so main is never checked. A plain re-run reuses the old merge ref, so update-pull-request-branch is the unblock. D27 banned squash merges but nothing enforces the ban.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
1. PR gate is diff-scoped (praxisflux). A STALE note blocks only when this PR's own non-merge commits touch its sources and the note is still stale at head. This is the inside verdict from repin-window.mjs (git log <pin>..HEAD --not <base> --no-merges -- <sources>), with base=origin/$GITHUB_BASE_REF. Fail closed: if base does not resolve, block. Drift inherited from base (outside) is a notice, not a failure. A pin-only PR passes. Per-PR re-pins stay required for the PR's own drift.
2. Main backstop in report mode (praxisflux mode plus a job in the-stacks gates.yml). A push:main job runs the full gate, always exits 0 and writes a job summary. On any STALE note it opens or updates exactly one tracker, 'main wiki stale: <notes>'. It reuses the open tracker rather than creating one per merge. The Project Manager owns clearing it.
3. Staleness budget: a note may be stale on main until the end of the current sweep wave, with a 24h ceiling. pdlc:sweep gains a re-ground step after the wave's last merge. Items 2 and 3 were ratified by Evan on 2026-11-29 via the operator session (INF-80): "Agree notice+card"; "Agreed on wave + 24hr ceiling".
4. Merge-commit only is enforced mechanically: the GitHub repo settings disable squash and rebase merges. This completes D27, which remains in force.
5. Source fan-out limit. dnd5e-engine notes are narrowed so that each cross-cutting source file belongs to one owning note, and the other notes link to that note. The gate gains a soft warn when one source file is listed in more than 2 notes (praxisflux), with a per-note exemption key in the same style as size_budget_exempt.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
the-stacks cards:
- narrow the engine-note sources (Rules Engine, first)
- gates.yml bump plus main backstop (Ops, blocked on the praxisflux release)
- merge-runbook and AGENTS.md doctrine for the wave/24h budget and main-stale ownership (PM)
- TASK-0365 extended to disable squash and rebase in repo settings (Ops, or Evan if the connector lacks admin scope)
The praxisflux cards are created by the operator session on the praxisflux board: diff-scoped CI mode with the three edges above, report mode for main, the fan-out warn, the pdlc:sweep re-ground step, and a release tag. Residual: two concurrent PRs on the same note's sources can still leave main stale after merge. The backstop catches that, and narrowing makes it rare. Immediate: the PM runs update-pull-request-branch on #217 and #219-221.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Rejected:
- Batch-only re-grounding with no per-PR re-pin. It turns review into arithmetic (praxisflux TASK-105) and loses the author's context.
- A red-failing main job. It blocks the serial merge queue, and a red nobody may act on gets ignored.
- Dropping pins for hot modules. The engine is where drift hurts most.
- Merge-count budget. It is noisy under burst merging.
Deferred, not carded: source-digest pins. They survive squash, but they do not fix sibling-merge staleness, and with merge-commit only enforced they buy nothing here. Revisit only if an independent need appears.
<!-- SECTION:ALTERNATIVES:END -->
