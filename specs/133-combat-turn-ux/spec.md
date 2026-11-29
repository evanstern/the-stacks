# Spec 133 — Combat turn UX (TASK-0275)

## Problem
In turn mode the table shows only "Turn: <name>" and a name strip. A player cannot see the round, what
they have left this turn, or which verbs make sense, and an off-turn deed reaches the gate before it is
refused. R1 needs a table that reads at a glance (P-04).

## Requirements
- **FR-001 Turn banner.** In turn mode with an encounter, a banner above the composer shows the round,
  the active combatant, and two economy pips, Action and Bonus. A pip is filled while unspent and drains
  as the engine's `encounter.economy` (spec 117) records the spend. A record for another combatant or
  round reads as nothing spent.
- **FR-002 Action bar.** On the viewer's own turn an action bar offers only what is legal now: the Action
  verbs (Attack, Cast, Dash, Dodge, Disengage, Hide, Help, Search) only while the Action is unspent;
  Move and End turn always. Off turn, or in free mode, there is no bar. A button drafts its verb into the
  composer through `draft(seed)` (spec 091 FR-019a, OQ-A9); it never sends and adds no second draft path.
- **FR-003 Off-turn refusal.** A human player's deed, check, combat, movement or turn-control line while
  it is another's turn is refused in the composer with the visible reason "It is not your turn." Speech,
  meta and out-of-character lines are not refused. The server gate (`NOT_YOUR_TURN`) stays the authority.
- **FR-004** The Enter-commit rule is spec 066's (TASK-0199); this spec only builds on it.

## Out of scope
Targeting, life state and zone chips (TASK-0277, spec 134). No server or contract change.

## AC
TASK-0275 #1 pips drain as Intents resolve; #2 the bar shows only legal actions; #3 an off-turn human
action is refused with a visible reason.
