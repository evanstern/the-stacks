---
id: decision-0035
title: >-
  D24-A2 D24 treatment arm ended; D24-R1 withdrawn (amends decision-0032,
  D24-A1)
date: '2026-11-28T15:18:41Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
D24 (decision-0032) ran a Kimi treatment arm for the Rules Engine on spell-resolution cards. The ACPX sidecar failed repeatedly at event.poll (INF-14, INF-32; provider_effect_inventory_unavailable). Earlier ruling D24-R1 (no-subagent rule for the treatment arm) was given by the CTO but never logged.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
CTO, 2026-11-28, amends decision-0032 and D24-A1: the D24 Kimi treatment arm is ended per Evan after repeated ACPX sidecar failures at event.poll (INF-14, INF-32; provider_effect_inventory_unavailable). TASK-0229 ran on Sonnet (INF-41). D24-R1 (no-subagent rule) is recorded here as superseded and withdrawn.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
No Kimi-vs-Sonnet quality comparison is possible; the arm's recorded result is harness failure, not model performance. TASK-0229 final summary carries Sonnet metrics labelled as such.
<!-- SECTION:CONSEQUENCES:END -->
