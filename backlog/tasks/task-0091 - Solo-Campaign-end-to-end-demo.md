---
id: TASK-0091
title: 'R8 gate: a stranger self-hosts and plays a solo campaign end to end (CP-16)'
status: To Do
assignee: []
created_date: 2026-10-25 20:19
updated_date: '2026-12-10T05:02:00Z'
labels:
  - solo
  - acceptance
  - ws:memory
  - gate
milestone: m-17
dependencies:
  - TASK-0088
  - TASK-0089
  - TASK-0090
priority: medium
ordinal: 81000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Outcome: the end goal demonstrated. A player sits down alone and an AI DM runs a campaign from premise to conclusion.

Why: vision end goal. Scope is set by the re-plan (TASK-0087).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A player runs a campaign from premise to a concluded arc with an AI DM and AI companions.
- [ ] #2 The multi-session auditor passes, or the demo record lists each failure and its resolution.
- [ ] #3 The demo record is committed under docs/.
- [ ] #4 A clean clone reaches a first scene by public docs only
- [ ] #5 dnd5e-engine and srd are published with attribution
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0265 (EP-8 R8 Release 1.0). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
