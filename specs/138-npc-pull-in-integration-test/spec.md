# Feature Specification: NPC pull-in integration test (TASK-0328)

**Card**: TASK-0328 (milestone m-10). Depends on TASK-0312 (Done).
**Status**: Implemented
Scope: test only, `apps/server/test/dm/intent-runner.integration.test.ts`. No source change.

## Problem

TASK-0312 phase 4 deleted `resolve.ts` pullIn and its TASK-0213 integration tests. Planner unit tests
cover pull-in (`packages/planner/test`), but nothing asserts end to end through the intent runner that
a pulled-in NPC joins initiative with its dice line.

## Requirements

- **FR-001** An intent-runner integration test attacks a present NPC that is not a combatant (Pell) from inside an encounter and asserts it joins the initiative order (AC #1).
- **FR-002** The same test asserts Pell's `initiative` dice line (`dice.rolled`, purpose `initiative`) lands after `combatant.added`, and the settled carrier's facts include the `pull-in` fact (AC #2).
- **FR-003** Scripted dice only; no wall-clock.

## Acceptance

- AC #1, AC #2 from the card.
