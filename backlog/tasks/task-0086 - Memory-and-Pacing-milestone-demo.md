---
id: TASK-0086
title: 'R7 gate: a three-session solo run with accurate recaps'
status: To Do
assignee: []
created_date: 2026-10-25 20:19
updated_date: '2026-12-10T05:02:00Z'
labels:
  - memory
  - acceptance
  - ws:memory
  - gate
milestone: m-16
dependencies:
  - TASK-0084
  - TASK-0085
priority: medium
ordinal: 76000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Outcome: the M8 milestone demo, recorded under docs/.

Demo: a second session opens with the AI DM recapping the first accurately, from the log, and frames a scene that follows an open thread.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A second session opens with an accurate recap of the first, checked by audit.
- [ ] #2 The first scene of the second session follows an open thread from the first.
- [ ] #3 The demo record is committed under docs/.
- [ ] #4 Recap accuracy is checked by the multi-session auditor
- [ ] #5 Turn context stays inside its token budget at session 3
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0264 (EP-7 R7 Campaign Memory). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
