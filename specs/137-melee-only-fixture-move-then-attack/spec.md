# Feature Specification: Melee-only fixture monster, move then attack end to end

**Card**: TASK-0322 (milestone m-10). Depends on TASK-0299 (spec 107, Done).
**Status**: Implemented
Scope: tests and the 4v4 bench fixture only. No production code, Intent contract or seed-schema change.

## Context

`monsterStages()` (`apps/server/src/dm/monster-policy.ts`) plans `move` then `attack` when the target is in another zone and the monster has no ranged attack (spec 107 D3). Every seed monster had a ranged entry, so the path was unit-tested only.

## SRD 5.2.1 sources

- `monster.json` `zombie` (p. 343): one action, Slam, a Melee Attack Roll, reach 5 ft. No ranged entry, so it must close the distance.

## Requirements

- **FR-001** An integration test (database) puts a melee-only monster (`zombie` stat block) one zone from the party; its npc turn plans `move` then `attack` and both stages settle through the real gate (two `intent.recorded` carriers, outcome `settled`, kinds `move`, `attack`, actor kind `npc`), with no interpret call.
- **FR-002** The 4v4 bench fixture's far monster (`goblin-4`, already placed one edge away) uses a melee-only stat block (`wolf`, Bite only), so the bench exercises a move.

## Acceptance

- AC #1 (card): `apps/server/test/dm/melee-only-monster.integration.test.ts`.
- AC #2 (card): `apps/server/test/dm/fixtures/greyhollow-ford-4v4.json` and `test/ai-round.bench-test.ts`.
