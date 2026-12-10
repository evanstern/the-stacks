---
id: TASK-0379
title: >-
  Composer Send silently fails on plain-HTTP non-localhost origins
  (crypto.randomUUID needs a secure context)
status: To Do
assignee: []
created_date: '2026-12-08T21:24:10Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - replan-2026-11
milestone: m-19
dependencies: []
priority: low
ordinal: 361000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found by INF-111/TASK-0378 UI driver. On http://host:port (non-localhost, no TLS) crypto.randomUUID is undefined, so composer Send throws and does nothing, with no refusal shown. Hosted dev is HTTPS; localhost is secure, so only remote local stacks are hit. Fix: uuid helper with getRandomValues fallback. Repro: open /play/<id> on such an origin, type text, click Send. Evidence: docs/playtests/2026-12-08-r1-runthrough-automation.md finding 1.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
