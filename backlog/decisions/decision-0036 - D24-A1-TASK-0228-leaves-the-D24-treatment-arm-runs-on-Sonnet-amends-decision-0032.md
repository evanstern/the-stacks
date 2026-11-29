---
id: decision-0036
title: >-
  D24-A1 TASK-0228 leaves the D24 treatment arm, runs on Sonnet (amends
  decision-0032)
date: '2026-11-29T02:25:59Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
INF-14 (TASK-0228 under the Kimi agent) failed repeatedly with ACPX sidecar exits at event.poll (run a2b5cb45, provider_effect_inventory_unavailable). Evan asked in INF-6 (2026-11-28) for a non-Kimi re-run.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
CTO, 2026-11-28, amends decision-0032: TASK-0228 leaves the D24 treatment arm and runs as ordinary Sonnet work (cc/claude-sonnet-5-5[1m]) via INF-40, replacing INF-14. The Kimi arm continues with TASK-0229 only (INF-32).
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Repeated harness failures on Kimi are themselves a D24 data point. Later amended by D24-A2 (decision-0035) and D24-A3.
<!-- SECTION:CONSEQUENCES:END -->
