---
id: TASK-0376
title: >-
  Web operator Stop button (spec 128 FR-004 follow-up; POST
  /dm/sessions/:id/stop)
status: To Do
assignee:
  - '@frontend-engineer'
created_date: '2026-11-29T23:57:52Z'
labels:
  - ws:table-ux
  - replan-2026-11
  - ep-1
milestone: m-10
dependencies:
  - TASK-0354
priority: high
ordinal: 358000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Server POST /dm/sessions/:id/stop exists via TASK-0354 (spec 128 FR-004). No card covers the web control (checked board 2026-11-29). Add an operator Stop button in apps/web so a runaway AI-DM session can be stopped without a DB write.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Operator sees a Stop control that calls POST /dm/sessions/:id/stop and shows the result
- [ ] #2 Component test covers the control
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
