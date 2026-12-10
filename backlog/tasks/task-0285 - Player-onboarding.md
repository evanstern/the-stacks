---
id: TASK-0285
title: Player onboarding and account recovery
status: To Do
assignee: []
created_date: 2026-11-07 05:13
updated_date: '2026-12-10T05:02:00Z'
labels:
  - ws:platform
  - replan-2026-11
  - ep-3
milestone: m-12
dependencies:
  - TASK-0279
  - TASK-0283
ordinal: 269000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Invite link -> account -> create or pick a character -> lobby -> table.

Parent epic: TASK-0260.

Source: docs/design/replan-2026-11/board-rework-map.md (N-20).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A new player reaches a seated character with no operator help.
- [ ] #2 Reset-password CLI for any account, shipped in the runtime image (from TASK-0103)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0103 (Reset-password CLI for any account, shipped in the runtime image). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
