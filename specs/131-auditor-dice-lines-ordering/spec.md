# Spec 131 — Dice-line order: settle saves ship before the NPC turn (TASK-0356)

**Card**: TASK-0356 (bug, ws:tooling). **Status**: Implemented

## Problem
TASK-0338 retest (session 6031b671): `dice-lines` fails at seq 158, 206, 248 ("expected N, found N; first difference at line 1"). At seq 158 the ledger has the settle death saves (seq 143, 146) before the goblin attack (seq 152). `renderRows` (`apps/server/src/dm/fact-sheet.ts`) shipped `npcTurn` rows before `settled` rows; the auditor (`expectedDiceLines`) orders the null-action group by ledger seq.

## Cause (AC #1)
The shipped order is wrong, not the check. Settling happens as the turn passes, before the NPC acts, so the ledger and the narration should agree.

## Requirements
- **FR-001** `renderRows` emits `pulled`, then `settled`, then `npcTurn`, then `direct`. Action rows stay first.
- **FR-002** The auditor is unchanged.

## Acceptance
- AC #1: cause named (above).
- AC #2: a replay-style test with settle saves (seq 143, 146) and an NPC attack (seq 152) passes the order expected by the ledger: `fact-sheet.test.ts`.
