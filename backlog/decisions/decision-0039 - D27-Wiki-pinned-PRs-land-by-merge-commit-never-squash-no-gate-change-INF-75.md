---
id: decision-0039
title: >-
  D27 Wiki-pinned PRs land by merge commit, never squash; no gate change
  (INF-75)
date: '2026-11-29T06:04:39Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
INF-55: wiki-freshness broke on main twice in a day. #214 merged without re-pinning; #213's notes were pinned to branch commits (6a012514, bee4a861) and the squash merge dropped them, giving 'pin X is not a known commit' (fixed by #218, re-pin to f9acf511). Repo doctrine already says squash merges are forbidden (runbooks m0..m3, ci-rootguard) but the merge-pull-request connector call does not enforce it.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
PM ruling (INF-75), chosen option (b): every PR is merged with merge_method=merge via the connector merge-pull-request tool; squash/rebase are forbidden, and any PR touching docs/wiki or carrying wiki pins must never be squashed. Branch commits stay reachable from main so pins stay valid. No gate change, so no CTO gate ruling is needed; CTO is informed. Rejected: (a) follow-up bookkeeping PR per merge doubles the PRs and leaves main red between the two; (c) changes the gate semantics (needs CTO ruling) and pins go stale vs the branch's sources.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Merge runbook/AGENTS.md merge-queue section must state merge_method=merge explicitly and the PM merge checklist must verify the method. Check repo settings allow merge commits. Follow-up card for the doc edit. Residual risk: a pin on a branch commit still fails if someone squashes by mistake; recovery is a re-pin PR as in #218.
<!-- SECTION:CONSEQUENCES:END -->

