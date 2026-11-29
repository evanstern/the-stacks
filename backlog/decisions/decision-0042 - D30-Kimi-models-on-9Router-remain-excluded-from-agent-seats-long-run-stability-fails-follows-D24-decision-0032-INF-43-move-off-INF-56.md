---
id: decision-0042
title: >-
  D30 Kimi models on 9Router remain excluded from agent seats; long-run
  stability fails (follows D24 / decision-0032, INF-43 move-off) (INF-56)
date: '2026-11-29T07:17:17Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
INF-56 spike: test Kimi models on 9Router for long-run stability. Harness acpx/claude, connection d46a82e0 '9Router (2026-11-29)'.
- INF-57: short runs (4-7 min) of kimi-for-coding, -highspeed and k3 all passed provisionally. They were too short to reach the D24 failure window.
- INF-74, run 8833af1a, kimi/kimi-for-coding: the stream stalled at about 15 min. Last delta 06:15:01, then 39 min of silence. Mean delta 3.9 chars; context 164k/200k at stall. Same failure as D24.
- INF-86, run 7bcfa5fc, kimi/k3: streamed until 07:12:34 (about 13.5 min). After 2m15s of silence, runnerd exited with 'redacted display activity exceeds its schema bounds' at 3.9 MB of output. The run never completed.
- Cost and served= could not be verified from Paperclip, which recorded $0 and 0 tokens. The authorized cap was $5.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
CTO ruling, 2026-11-29: No Kimi model is approved for any agent seat or card class. The tier map (.claude/model-tiers.json) is unchanged. Follows D24 / decision-0032 and its INF-43 move-off (see also decision-0037, decision-0038).
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Kimi stays out of all seats. Re-entry: retest only if (a) Paperclip runnerd fixes the display-activity bounds crash, or (b) 9Router/Kimi changes its streaming chunking. Retest must use the INF-73 protocol: >=15 min, a 5-min stall abort, and served= verified.
<!-- SECTION:CONSEQUENCES:END -->
