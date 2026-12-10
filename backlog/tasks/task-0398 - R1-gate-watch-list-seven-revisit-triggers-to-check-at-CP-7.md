---
id: TASK-0398
title: 'R1 gate watch list: seven revisit triggers to check at CP-7'
status: To Do
assignee: []
created_date: '2026-12-10T04:59:00Z'
labels:
  - ws:tooling
  - revisit
  - register
  - replan-2026-12
milestone: m-10
dependencies: []
type: chore
ordinal: 378000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Seven revisit cards sat in R1 and R2 with a trigger that reads 'the CP-7 playtest shows X'. No card owned the check, so each trigger could pass unseen. The 2026-12 rework (TASK-0396) merged them here. Each criterion names one archived card and its trigger. At CP-7, record 'fired' or 'not fired' for each one in the notes. When a trigger fired, restore the archived card with backlog task restore and give it a milestone.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 TASK-0323 durable fact rows: a viewer misses fact rows at CP-7 after a reconnect or a late join
- [ ] #2 TASK-0324 streamed talk replies: a talk reply takes over 10 s to first visible text at CP-7
- [ ] #3 TASK-0316 quietRing table setting: a table wants the quiet ring off without a human DM, or on under one
- [ ] #4 TASK-0317 withdraw a declared Intent: a player tries to take back a declared action before the ring ends, or a stale suggestion confuses play
- [ ] #5 TASK-0313 stakes on Intents: the model-written band-effect path blocks a card, or a companion turn needs stakes
- [ ] #6 TASK-0319 timed attack hits in the CI latency gate: a hosted run shows damage resolution near the 1 s budget
- [ ] #7 TASK-0343 speech naming the speaker's own fogged zone: a playtest shows the fog rule over-correcting speech
<!-- AC:END -->
