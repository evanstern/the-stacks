---
updated_date: '2026-12-08T22:13:17Z'
id: decision-0046
title: >-
  D34 Playtest cost guard: the run-time spend ceiling is the gate; the
  upper-bound estimate is advisory (INF-107)
date: '2026-12-08T22:13:06Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
2026-12-08, INF-111 (TASK-0378): the automated R1 run-through ran Scenarios A and B in provider mode under Evan's ceiling "$15, same as last". requireCeiling() in apps/server/src/playtest/cli.ts refuses any --spend-ceiling-usd below the cost-guard upper-bound estimate (ESTIMATE_TABLE in budget.ts: 3x narrate, 2x companion, 2x audit per max move). At $6 per scenario only maxMoves 3 passed, so both runs stalled at 3 moves, $3.67 spent, and no encounter ended; R1 exit 6 and round time were unmeasurable (TASK-0382). The run-time budget wrapper in budget.ts already hard-stops every provider call once spend reaches the ceiling, so the pre-flight refusal adds no safety, only truncation.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
1. The spend ceiling enforced at run time (budget wrapper: chat cancelled, embed throws at or over the ceiling) is the only gate on paid playtest spend.
2. The upper-bound estimate stays as a printed warning. A ceiling below it is allowed when the operator's ceiling is stated; the CLI warns and proceeds instead of exiting unconfirmed. No --spend-ceiling-usd still exits unconfirmed (unchanged).
3. Scenario maxMoves is sized to reach an encounter end (the scenario's own limit), not to fit the upper bound.
4. A run that stops on the ceiling records outcome and spend in the manifest; the log reports which checklist rows were reached before the stop.
5. Implementation rides TASK-0382 (QA Engineer owner, sonnet tier). Gate amendment ruled by CTO under delegated authority.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Automated runs can reach an encounter end under a $6 per-scenario ceiling; overshoot stays bounded by in-flight calls (budget.ts). The cost-guard contract specs/032-playtest-harness/contracts/cost-guard.md needs a one-line amendment in the TASK-0382 PR.
<!-- SECTION:CONSEQUENCES:END -->
