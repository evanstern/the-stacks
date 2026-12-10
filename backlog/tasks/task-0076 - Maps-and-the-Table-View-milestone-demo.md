---
id: TASK-0076
title: 'Maps and the Table View: milestone demo'
status: To Do
assignee: []
created_date: 2026-10-25 20:18
updated_date: '2026-12-10T05:01:00Z'
labels:
  - maps
  - table-view
  - acceptance
  - ws:board
  - gate
milestone: m-14
dependencies:
  - TASK-0071
  - TASK-0072
  - TASK-0073
  - TASK-0074
  - TASK-0075
priority: medium
ordinal: 66000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
REWRITTEN by replan-2026-11: R5 demo: cave fight on board and in text at once.

Source: docs/design/replan-2026-11/board-rework-map.md. Acceptance criteria are refined at the milestone's planning (P-16).

--- Previous description (superseded where it conflicts) ---
Outcome: the M6 milestone demo, recorded under docs/.

Demo: a smugglers' cave, 30 by 40, becomes a playable map in the session; the AI DM moves monster tokens and reveals fog; the same session shows in the chosen external VTT; the campaign exports to an Obsidian vault; an NPC gets a portrait.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A plain-words request produces a playable map in the session.
- [ ] #2 The AI DM moves monster tokens and reveals fog during a fight.
- [ ] #3 The same session shows in the chosen external VTT.
- [ ] #4 The campaign exports to an Obsidian vault and opens with working links.
- [ ] #5 An NPC gets a portrait with its prompt, provider and seed stored.
- [ ] #6 The demo record is committed under docs/.
- [ ] #7 No player client receives an unrevealed token (network inspection test)
- [ ] #8 Every board fact also appears as stream text
- [ ] #9 The board works docked at 1440 px and as a slide-out at 1280 px
- [ ] #10 Three humans play one combat board-first
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rewritten by replan-2026-11. R5 demo: cave fight on board and in text at once.

Rework 2026-12 (TASK-0396): absorbs TASK-0262 (EP-5 R5 The Board). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
