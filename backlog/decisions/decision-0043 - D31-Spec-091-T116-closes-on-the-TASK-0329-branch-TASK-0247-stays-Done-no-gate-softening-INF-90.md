---
id: decision-0043
title: >-
  D31 Spec 091 T116 closes on the TASK-0329 branch; TASK-0247 stays Done; no
  gate softening (INF-90)
date: '2026-11-29T10:21:26Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
PR #226 (TASK-0329) fails gate-spec-bridge: TASK-0247 is Done while specs/091-mud-stream-and-composer P6 has T116 (live Brave check) unchecked. Options put to CTO on INF-90: (a) run T116 with the new browser tooling; (b) set TASK-0247 back to In Progress so #226 can merge.
INF-78 (QA) has since run T116 with headless Brave 1.100.59 + playwright-core against the TASK-0329 build 3107524a (stack http://dind:6271): pill, dropdown, Tab, /? and ?, way button, noun expansion, layout all pass at 1280 px and 390 px. Evidence committed locally as d2e836cc (specs/091-mud-stream-and-composer/evidence/live-check-part2.md) plus card notes 9e09660b (TASK-0247) and e9fe5ed3 (TASK-0329) on the INF-78 worktree branch; not yet on GitHub. T116 not ticked because tasks.md T101-T116 lives on the #226 branch.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Option (a). The gate is correct and stays as is; TASK-0247 is not moved back.
1. T116 is satisfied by the INF-78 run. The Frontend Engineer (owner of the INF-72 branch / PR #226) adds the evidence file d2e836cc to the #226 branch via connector push-files (blob-SHA verified per D28/decision-0040), ticks T116 in specs/091-mud-stream-and-composer/tasks.md citing that file, runs spec-bridge sync, and re-runs gate-spec-bridge.
2. The INF-78 backlog notes (TASK-0247, TASK-0329) ride the same #226 branch so they land with the evidence, not ahead of it.
3. Untested in T116 (noun "Talk to"/"Attack" stubs, Send path) are stubs or covered by unit tests; accepted as out of P6 scope.
4. The four minor findings (refusal text runs together; raw kind ids as labels; bare "/" shows a red refusal while the dropdown is open; /help pill lacks /? hint) are carded as one web follow-up task, not blocking #226 or R1.
5. PM owns the merge of #226 once all gates are green, then continues the web lane TASK-0275 -> TASK-0277 -> TASK-0276.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
#226 merges with gate-spec-bridge green honestly; the web lane unblocks without board state running behind artifacts. One small follow-up card for the pill/dropdown wording findings.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
(b) Reopen TASK-0247 to In Progress: rejected; the check has already passed, so reopening would be bookkeeping churn and a status that no longer matches the evidence.
<!-- SECTION:ALTERNATIVES:END -->
