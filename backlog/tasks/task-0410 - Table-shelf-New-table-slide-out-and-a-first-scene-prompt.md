---
id: TASK-0410
title: Table shelf, New table slide-out, and a first-scene prompt
status: To Do
assignee: []
created_date: '2026-12-10T07:13:00Z'
labels:
  - web
  - ws:web
  - ws:server
  - ux
  - design-round
milestone: m-19
dependencies: []
ordinal: 390000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Proposal 4. The table list becomes a shelf of cards: scene, state, party, last line, when. Older tables fold to rows. Run-throughs and test seeds sit in their own folded group (operator, 2026-12-10: grouped, not hidden). One slide-out picks an adventure, picks who plays, and starts the scene. An empty table says what to do next.
The list route returns title, role and date today. The card fields need the records of TASK-0279; until then this card may add the fields to the list route itself.
Decision: docs/design/ux-review-2026-12/decision.md. Prototype: docs/design/ux-review-2026-12/round-1/p4-shelf.html (branch task-0397-ux-design-round until its PR merges). Binding constraints: decision.md section 6.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The list route returns scene name, table state, party vitals and the last narration line for each table
- [ ] #2 A live table renders as a card, and a table that waits on you says so in words
- [ ] #3 Run-through and test seeds sit in their own folded group, in the list and in the New table slide-out
- [ ] #4 One slide-out creates a table and starts its first scene, with no modal
- [ ] #5 An empty table tells a DM how to start, and tells a player who can
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->
