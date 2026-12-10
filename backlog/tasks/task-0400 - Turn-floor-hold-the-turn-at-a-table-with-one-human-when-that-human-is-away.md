---
id: TASK-0400
title: 'Turn floor: hold the turn at a table with one human when that human is away'
status: To Do
assignee: []
created_date: '2026-12-10T05:47:00Z'
labels:
  - engine
  - ws:engine
  - presence
  - cost
milestone: m-12
dependencies: []
references:
  - docs/wiki/turn-floor.md
  - docs/wiki/presence.md
  - specs/049-turn-floor/spec.md
  - docs/design/ux-review-2026-12/findings.md
priority: medium
type: enhancement
ordinal: 380000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Under an AI DM seat the floor job passes an absent human's turn after 30 s (spec 049). At a table with one human player this lets the AI play whole rounds alone and spend model money while nobody watches. Observed 2026-12-10 on vm-104, table 5ab0b173, build 77b121d6: the only human's tab left the table route, and the AI played two rounds, up to $0.26. The stream showed 'TAMSIN VALE IS AWAY; THE TURN PASSES TO DM.' twice.

Operator ruling 2026-12-10: card this hold on its own. The Debug link already opens a new tab (table-header.tsx, since TASK-0117), so no web fix is needed. Any other way of leaving still triggers the pass: a closed tab, a sleeping phone, a dropped network, or a tool that navigates the tab.

This changes the spec 049 turn-floor contract. Decide the rule first: hold only when one human is seated, or when no human is present at all. Decide what the stream and the returning player see.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A turn-mode table with one human player does not pass that player's turn while the player is away
- [ ] #2 No DM turn job, companion job or npc-turn job runs for that table while its only human is away
- [ ] #3 The stream shows one line that says the table is waiting for the player, and the player sees where the fight stands on return
- [ ] #4 A table with two or more human players keeps the 30 s absence pass of spec 049
- [ ] #5 The turn-floor and presence wiki notes and spec 049 state the new rule
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
