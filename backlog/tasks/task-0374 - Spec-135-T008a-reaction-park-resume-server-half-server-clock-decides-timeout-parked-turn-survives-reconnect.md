---
id: TASK-0374
title: >-
  Spec 135 T008a: reaction park/resume server half (server clock decides
  timeout; parked turn survives reconnect)
status: To Do
assignee:
  - '@platform-backend-engineer'
created_date: '2026-11-29T23:57:36Z'
labels:
  - ws:platform
  - replan-2026-11
  - ep-1
  - post-r1-runthrough
milestone: m-10
dependencies:
  - TASK-0276
priority: medium
ordinal: 356000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Spec specs/135-reactions-and-roll-requests T008 (Platform/Backend half). Per decision-0044 (D32), park the turn on reaction.offered.v1; resume on reaction.answered.v1 or on server-clock expiry (reaction.extended.v1 for extensions). The server clock decides timeout; a parked turn survives client reconnect. Sequenced for a LATER run: must not hold the current R1 human run-through (Evan's ruling, INF-107/INF-108).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Server parks the turn on reaction.offered.v1 and resumes on reaction.answered.v1 or server-clock expiry
- [ ] #2 A parked turn survives player reconnect, covered by a test
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
