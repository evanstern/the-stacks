# Spec 134 — Targeting, life state and zone chips (TASK-0277)

Source: spec 091 OQ-A10 (C-AMD 2026-11-13); absorbs TASK-0252. Web only (`apps/web`); no server or contract change.

## Problem
`@` completion lists targets alphabetically with no range data, the margin shows no life state
(players cannot tell which foes are dead or down), and moving needs typing a zone name.

## Requirements
- **FR-001 Range order.** In the shared composer listbox, `@` actor completions sort by band from
  the viewer's own combatant (engaged, near, far, out), ties alphabetical. With no spatial data
  or no placement for the viewer the order stays alphabetical (today's behaviour).
- **FR-002 HP word.** Each combatant `@` option shows an HP word (unhurt, hurt, bloodied, down, dead)
  derived from HP and life state; never raw monster HP numbers.
- **FR-003 Out-of-reach mark.** A target out of reach of the viewer is marked ("out of reach"),
  never hidden, and still selectable.
- **FR-004 Life state.** The margin lists combatants with the life state as a word and a colour
  (dead, down, stable), plus conditions with duration and death-save slots for a downed character.
  Colour never carries the state alone.
- **FR-005 Zone chips.** The margin shows a chip per revealed zone; clicking one calls the existing
  `draft(seed)` with a `move` seed. No second draft path (OQ-A9); nothing is sent on click.

## Out of scope
Server changes, new events, Pixi board (R5), fog rules (spec 100 owns visibility).

## AC (TASK-0277)
1. Dead, down and stable are visible as words and colour. 2. A zone chip click drafts a `move`
pill. 3. Targets out of reach are marked, not hidden.
