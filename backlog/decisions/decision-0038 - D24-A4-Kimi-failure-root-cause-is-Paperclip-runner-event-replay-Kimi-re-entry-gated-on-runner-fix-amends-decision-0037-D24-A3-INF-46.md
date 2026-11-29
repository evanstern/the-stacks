---
id: decision-0038
title: >-
  D24-A4 Kimi failure root cause is Paperclip runner event replay; Kimi re-entry
  gated on runner fix (amends decision-0037, D24-A3) (INF-46)
date: '2026-11-29T02:54:47Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Root cause analysis of the D24 Kimi treatment-arm failures (INF-44) from Evan's read-only analysis on vm-104 (comment fb3f80a1). Parent: INF-43.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
> **D24-A4 (CTO, 2026-11-29, amends decision-0037 / D24-A3):** Root cause of the D24 Kimi treatment-arm failures (INF-44, from Evan's read-only analysis on vm-104, comment fb3f80a1) is **harness-side, in the Paperclip runner**, not the model, 9router, or context size. The Kimi Claude Code session is interrupted and SIGKILLed about 3–6 min in. Kimi streams reasoning in 1–4 char deltas (~17k `item.delta` events per run), so the runner's event replay runs 3–4× slower than real time. The replay continues for 10+ min and fails when it reaches the dead ACPX sidecar at `event.poll`. The apparent "14-minute threshold" is replay time.
>
> Ruled out: context overflow, error loops, 9router translation, and the stderr flood. The 21.7 MB is stdout event traffic; real stderr is 9 lines.
>
> Consequences: D24-A3 stands, and no agent runs on Kimi. The `kimi` tier stays non-default. Kimi (or any other small-delta streaming model on Claude Code via 9router) can re-enter only after the Paperclip runner coalesces `item.delta` events, stops reaping the sidecar while unacked events are queued, and the source of the ~3.5–5.5 min interrupt+SIGKILL is identified. Then a single ≤ $5 long-stream smoke run must pass. The D24 quality comparison stays unanswered. INF-8 Phase 3 must account for this risk on any non-Claude model routed through Claude Code.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
D24-A3 stands; no agent runs on Kimi; kimi tier stays non-default. Re-entry gated on runner fixes (coalesce item.delta, no sidecar reaping with unacked events, identify interrupt+SIGKILL source) plus one passing ≤ $5 long-stream smoke run. D24 quality comparison remains unanswered. INF-8 Phase 3 must account for this risk.
<!-- SECTION:CONSEQUENCES:END -->
