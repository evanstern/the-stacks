---
id: TASK-0391
title: Entity links for spells, conditions, actions, rules and items
status: To Do
assignee: []
created_date: '2026-12-09T23:20:00Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - design-system
  - ui
milestone: m-19
dependencies: []
ordinal: 373000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
EntityLink (TASK-0389, spec 142) supports six kinds; only monster is wired, because the glossary has data only for character, monster and npc (research R11). Wire the other five once stream rows name them as data. Revisit trigger: the first stream row type that carries a spell, condition, action, rule or item reference.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each of the five kinds renders as EntityLink with its glyph and hue where the stream names it
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
