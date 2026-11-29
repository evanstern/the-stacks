---
id: decision-0037
title: >-
  D24-A3 Kimi agents moved to Sonnet; D24 closed with no model verdict (amends
  decision-0032, D24-A1, D24-A2)
date: '2026-11-29T02:26:00Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Evan (INF-43) directed that no the-stacks agent run on a Kimi model after repeated Kimi harness failures.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
CTO, 2026-11-29, amends decision-0032 / D24-A1 / D24-A2: Per Evan (INF-43), no the-stacks agent runs on a Kimi model.

The ex-Kimi agent 5cb4895e is renamed "Rules Engine Engineer (2)" and moved to cc/claude-sonnet-5-5[1m], as a second Rules Engine seat.

D24 is closed (INF-11 done). Control and both treatment cards (TASK-0226/0228/0229) merged on Sonnet. The treatment arm recorded 0/3 Kimi task runs completed, all due to harness failure (ACPX sidecar exit at event.poll). There is no Kimi-vs-Sonnet quality verdict.

Re-entry for Kimi requires the INF-43 root-cause spike (Ops) plus a new CTO ruling. The kimi tier in .claude/model-tiers.json stays, but is not dispatchable by default.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
No Kimi-vs-Sonnet comparison exists; D24 yields no model verdict. Kimi tier remains defined but not dispatchable by default.
<!-- SECTION:CONSEQUENCES:END -->
