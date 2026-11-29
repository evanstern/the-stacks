# Spec 139 — Scripted-DM rehearsal: Intent path coverage (TASK-0349)

## Problem

TASK-0338's rehearsal (`docs/playtests/2026-11-14-combat-smoke-rehearsal.md`) and the hosted log
(`2026-11-14-combat-smoke-hosted.md`, findings 7 and 9) found that no shipped DM script plays the
Intent path. Typed `/move`, `/attack` and `/end` settle in code with no `dm.interpret` call, but the
only scripts that reach a fight (`runbook-*-reed-camp`) drive it through prose declare/commit.
Two more rehearsal gaps surfaced: a strict script desyncs on leftover or retried jobs, and
`local-table.mjs` cannot post a party-scope declare or an action comment, so the b2 held-cast step
(`act-cast`) could not be posted.

## Requirements

- **FR-001 Script.** `apps/server/dm-scripts/r1-intent-reed-camp.json` plays a reed-camp fight
  through typed `/attack`, `/move` and `/end` Intents on the `greyhollow-ford-reed-camp` seed.
- **FR-002 Replay test.** An integration test types the three Intents through `parse` and the gate,
  drains the worker, and asserts: carriers recorded, `attack.resolved`, `turn.advanced`, no failed
  job, exactly one `dm.interpret` call (the rush that starts the fight), and every scripted
  `dm.narrate` consumed (no leftover call).
- **FR-003 Fresh stack.** `playtest-run` SKILL section 3 states a strict script needs a fresh stack
  per rehearsal, and that `PW_ACTION_ID` must match the script's action ids.
- **FR-004 Tooling.** `local-table.mjs act` accepts character `party` (party-scope declare,
  `characterId` null) and a new `comment` command posts an `action.comment` stance.

## Out of scope

The second-seat presence brittleness (finding 5) and the `dm.companion` `errorKind config` under
`DM_FAKE_SCRIPT` (finding 6) stay as their own cards.
