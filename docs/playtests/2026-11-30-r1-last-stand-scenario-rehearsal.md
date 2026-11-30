# R1 Scenario B (last stand) scripted rehearsal — 2026-11-30 (INF-109 / TASK-0377)

- **Environment:** local stack from `pnpm env:up`, `http://dind:9084`, branch `INF-109-…`, base `38834bc6`. Never vm-104. No paid model ran: cost $0.
- **Seed:** `greyhollow-ford-last-stand` (new). Level 3 PCs: Tamsin 6/28 HP, Odo 5/24, Kestrel 4/21; one `bugbear-warrior` (AC 14, 33 HP).
- **Script:** `DM_FAKE_SCRIPT=r1-last-stand`. Boot line: `DM script mode: r1-last-stand (54 calls, 35 dice)`.
- **Driver:** `local-table.mjs seed|act` for the scene start and Tamsin's rush, and a one-off WS driver for typed Intents (`/attack`, `/end`; not committed, the same shape as `r1-intent-reed-camp`). Companion turns come from the script's `dm.companion` replies. Credentials stayed in `/tmp`.
- **Checklist:** `docs/playtests/scenarios/r1-runthrough-last-stand.md`. Regression test: `apps/server/test/dm/r1-last-stand.integration.test.ts` (same script, in-process).

## What happened (event ledger, seq from the live stack)

| Round | Turn | Result |
|-------|------|--------|
| 1 | Tamsin `/attack @bugbear with Longsword` | hit 15+5=20 vs AC 14, 6 slashing (33→27). `/end`. |
| 1 | Odo `/cast guiding-bolt` slot 1 | `spell-slots.changed`, hit, 12 radiant (27→15), `assist.granted` spell-advantage on the bugbear. |
| 1 | Kestrel shortbow | roll mode `advantage` (14,9), `assist.ended` cause `used`, 5 piercing (15→10). |
| 1 | Bugbear Grab on Tamsin | hit 22 vs AC 16, 10 bludgeoning (6→0), `life-state.changed` unconscious. |
| 2 | Tamsin (down) | death save 12, 1 success, turn passes. |
| 2 | Odo `/cast hold-person` slot 2 | bugbear Wisdom save 4 vs DC 13 fails: `condition.applied` paralyzed, `concentration.changed` on Odo. |
| 2 | Kestrel shortbow | hit, 6 piercing (10→4). |
| 2 | Bugbear turn (paralyzed) | turn passed; repeat save 15 vs DC 13 succeeds: `condition.removed`, concentration `expired`. |
| 3 | Tamsin (down) | death save 3, 1 failure. |
| 3 | Odo `/cast shocking-grasp` | hit, 1 lightning (4→3). |
| 3 | Kestrel shortbow | miss (2+5=7). |
| 3 | Bugbear Grab on Odo | hit 20 vs AC 16, 12 (5→0), Odo unconscious. |
| 4 | Tamsin, Odo death saves | Tamsin 2 failures; Odo 1 failure. |
| 4 | Kestrel `/dash` | no attack. |
| 4 | Bugbear Grab on Kestrel | hit 20 vs AC 14, 12 (4→0). All three PCs down. |
| — | `encounter.ended` (seq 200), `table-mode.changed` to `free` reason "The party is down." (seq 201), final narration (seq 202) | No `attack.resolved` after seq 200. |

Totals on the stack: model calls dm.narrate 14, dm.companion 7, dm.director 2, dm.interpret 1, dm.chronicle 5, all `ok`. Jobs: 14 turn, 7 companion, 5 chronicle, 1 floor, all `succeeded`; none failed or queued after the wipe.

## Rows

| Row | Rehearsal result |
|-----|------------------|
| R1B-guiding-bolt | pass (engine): advantage granted, used by the next attack, ended. |
| R1B-shocking-grasp | not proven: the cast hit and applied, but the bugbear never had a reaction to refuse. Rider is unit-tested in the engine; the live block needs a hosted run with a reaction offered. |
| R1B-hold-person-repeat | pass (engine): paralyzed on a failed save, end-of-turn repeat save removed it. Note the save rolled as the bugbear's turn passed ("The turn passes a downed combatant"), not through an action. |
| R1B-party-wipe | pass (engine): `encounter.ended`, free mode, reason "The party is down.". |
| R1B-no-npc-turn | pass: no attack row and no turn job after seq 200. |
| R1B-stop | partly: `POST /dm/sessions/:id/stop` as operator returned `{"cancelled":0}` on the idle finished session (route reachable, auth ok). The scripted jobs finish too fast to catch a queued job mid-run; cancel behaviour is covered by `stop-route.integration.test.ts`. A hosted run is needed to stop a live queue. |
| R1B-m-* latency rows | not measurable: a scripted DM answers in 0 ms. Hosted only. |

## Defects and notes found while rehearsing

- A seed's `seat` must be `human` or `companion`; a seed with a `human` seat that the scene start does not seat fails the whole start with `scene start has no seat for kestrel`. Kestrel is a `companion` in this seed so a solo run needs no second account.
- A companion `dm.companion` reply with an unprepared spell is refused `SPELL_NOT_PREPARED`, and an attack with a weapon not on the sheet `STAT_UNDEFINED`. The script keeps each companion to its own sheet.
- The scripted `dm.narrate` text is posted after the engine rows, so a scripted narration often describes the previous turn's text; a hosted run does not have this.
- Death-save turn passes consume dice from the script: add one die per downed PC per round.

## Not exercised locally

Shocking Grasp reaction block; operator stop of a live queue; latency metrics (commit to first fact row, first narration token, round time); fallback count and attempt-1 failures (scripted audits always pass); anything in Scenario A (needs the real model and a browser).
