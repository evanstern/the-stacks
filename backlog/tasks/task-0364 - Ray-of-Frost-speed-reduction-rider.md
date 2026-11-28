---
id: TASK-0364
title: Ray of Frost speed-reduction rider
status: To Do
assignee: []
created_date: '2026-11-28T15:18:45Z'
labels:
  - engine
  - rules
  - ws:engine
milestone: m-12
dependencies:
  - TASK-0229
priority: medium
ordinal: 347000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
SRD 5.2.1 p.157: Ray of Frost reduces the target's Speed by 10 ft until the start of the caster's next turn. Needs a temporary Speed modifier on Combatant that no spec models yet; deferred explicitly in specs/126 spec.md 'Out of scope' (TASK-0229, PR #214). Scope: packages/dnd5e-engine. Owner: Rules Engine Engineer.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Ray of Frost's Speed -10 ft rider applies through the engine until the start of the caster's next turn, with tests
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
