---
id: TASK-0063
title: 'R4 gate: a co-authored adventure played by the AI DM (CP-12, MVP complete)'
status: To Do
assignee: []
created_date: 2026-10-25 20:16
updated_date: '2026-12-10T05:02:00Z'
labels:
  - codex
  - acceptance
  - ws:notebook
  - gate
milestone: m-13
dependencies:
  - TASK-0058
  - TASK-0059
  - TASK-0060
  - TASK-0287
  - TASK-0288
  - TASK-0289
  - TASK-0290
priority: medium
ordinal: 53000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
REWRITTEN by replan-2026-11: R4 demo: co-authored 5-location adventure played by the AI DM.

Source: docs/design/replan-2026-11/board-rework-map.md. Acceptance criteria are refined at the milestone's planning (P-16).

--- Previous description (superseded where it conflicts) ---
Outcome: the M4 milestone demo, recorded under docs/.

Demo: create a campaign; ask for a corrupt harbormaster with a debt; get a complete, linked, editable NPC; the AI DM then runs a scene in which he appears and plays him in voice.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The operator creates a campaign and generates the harbormaster through the NPC-smith.
- [ ] #2 The operator edits the NPC in the codex browser.
- [ ] #3 The AI DM runs a scene from codex entities in which the NPC appears and speaks in voice.
- [ ] #4 The scene passes the playtest auditor, or the demo record lists each failure and its resolution.
- [ ] #5 The demo record is committed under docs/.
- [ ] #6 Every MVP entity kind has an editor and a readiness lint
- [ ] #7 Every AI-authored version shows its author, source and status
- [ ] #8 Backup and restore round-trip one campaign
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rewritten by replan-2026-11. R4 demo: co-authored 5-location adventure played by the AI DM.

Rework 2026-12 (TASK-0396): absorbs TASK-0261 (EP-4 R4 Notebook). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
