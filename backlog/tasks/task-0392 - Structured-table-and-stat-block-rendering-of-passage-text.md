---
id: TASK-0392
title: >-
  Structured table and stat-block rendering of passage text, with the SRD Cover
  table fixed
status: To Do
assignee: []
created_date: '2026-12-09T23:20:00Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - design-system
  - ui
milestone: m-19
dependencies: []
ordinal: 374000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Ask source cards render passage text as styled plain text; the B5b mockup shows tables as real tables and stat blocks as structured blocks (research R12). Needs ingest to keep structure. Revisit trigger: the ingest stores table or stat-block structure for a passage.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A table passage renders as an HTML table and a stat-block passage as a structured stat block on its material
- [ ] #2 SRD Cover table: Three-Quarters row split in two (from TASK-0390)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0390 (SRD Cover table: Three-Quarters row split in two). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
