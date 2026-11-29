# Implementation Plan: NPC pull-in integration test

**Spec**: `specs/138-npc-pull-in-integration-test/spec.md` | **Card**: TASK-0328

## Design
Add one case to the "combat action group" in `intent-runner.integration.test.ts`: `inTurnMode` with dice `[...initDice(0), 12, 15, 4]` (seven initiative, Pell's join d20, attack d20, damage), attack stage targeting `pell`. Assert order, `combatant.added` then initiative `dice.rolled`, and the `pull-in` fact on the settled carrier.

## Constitution check
VI: scripted dice. No contract or source change.
