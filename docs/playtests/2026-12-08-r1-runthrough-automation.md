# R1 run-through automation — 2026-12-08 (INF-111 / TASK-0378)

- **Environment:** local stack from `pnpm env:up` (`http://dind:9177`), branch `INF-111-…`, base `dec08fe0` (main) plus this branch. Never vm-104. Browser: Brave headless via the Playwright driver `.claude/skills/playtest-run/scripts/r1-ui-driver.mjs`.
- **Part 2 scripts:** `DM_FAKE_SCRIPT=r1-intent-reed-camp` (Scenario A UI rows) and `r1-last-stand` (life-state row); seeds `greyhollow-ford-reed-camp` and `greyhollow-ford-last-stand`.
- **Spend:** $3.67 of the $15 ceiling (TASK-0278): A $1.97 (52 calls) + B $1.70 (44 calls), through 9router `cc/claude-sonnet-5-5` priced at $3/$15 per MTok, plus $0.04 on a failed first attempt (TASK-0381). Evan authorized 9router with a Sonnet-level model on this task (comment 660e74c2).
- **Part 1 (provider mode, no `DM_FAKE_SCRIPT`): RAN, but short.** The cost guard refuses a ceiling below its upper-bound estimate, so with $6 per scenario only `maxMoves: 3` passes (upper bound $4.72; TASK-0382). Each run played 3 committed moves and ended `stalled` at that cap, not at an encounter end. The harness plays in-process against its own `_playtest` database.
- **Seed note:** `greyhollow-ford-reed-camp` has Kestrel as a second human seat and the harness seats one human (scene start refuses: "no seat for kestrel"). Scenario A ran on a new solo variant, `greyhollow-ford-reed-camp-solo` (Kestrel companion, otherwise identical). Scenario B used `greyhollow-ford-last-stand` unchanged.
- **Auditor verdict:** `incomplete` for both. Deterministic checks: 0 fail, 0 warn (A: 1 note, `leak/absent-actor` on segment 3). The model auditor (`playtest.audit`, Sonnet, maxTokens 700) returned `error: parse` on 7 of 10 segments in A and 8 of 8 in B (TASK-0380).
- **Moves driven:** prose declarations only (an opening rush, then one attack line per turn). The brief's `/cast hold-person`, ambiguous "I attack", Bless refusal and off-turn `/attack` moves were not driven in Part 1: the harness has no cast verb and the 3-move cap left no room. Those rows stay not-reached. The off-turn refusal was covered in Part 2.
- **Evidence:** run artifacts (`report.md`, `ledger.json`, `usage.json`, `transcript.jsonl`) were written under `/tmp/r1/runA5` and `/tmp/r1/runB` on the runner and are not committed (large, model-generated prose); UI screenshots likewise (binaries cannot go through the connector push). Metrics come from `.claude/skills/playtest-run/scripts/run-metrics.py <runDir>`. Rerun: `pnpm playtest run --scenario apps/server/playtests/scenarios/r1-reed-camp.json --mode provider --spend-ceiling-usd 6` (and `r1-last-stand.json`), with `AI_PROVIDERS`/`AI_PURPOSES`/`AI_PRICES` pointing at 9router and `TEST_DATABASE_URL` on a loopback host.

Classes: bug, rough edge, missing feature, rules/DM quality, positive.

## TASK-0278 metrics (from `transcript.jsonl` timestamps, 7 commits per run)

| Metric | Target | Scenario A | Scenario B | Result |
|---|---|---|---|---|
| Commit to first fact row | p95 < 1 s | declared 3.7 to 20.9 s; typed intent 0.27 s | declared 4.7 to 23.6 s; typed 0.27 s | **fail** (declared path waits on director + interpret, about 6 to 7 s each) |
| Commit to first narration | p50 < 10 s | p50 24.0 s (4.1 to 35.2) | p50 18.1 s (7.3 to 43.0) | **fail** |
| Full round | < 60 s | not isolated (session 191 s) | not isolated (2 rounds, 174 s) | not measured |
| Fallbacks | 0 | 0 | 0 | **pass** |
| Attempt-1 failures | < 1% | 1 of 29 = 3.4% | 0 of 25 | **fail** in A; tiny sample |
| Encounter ends | yes | no (stalled; goblin at 0 HP) | no (stalled; Kestrel unconscious) | **not reached** |

## Scenario A (reed-camp), 19 rows

| id | item | status | note |
|----|------|--------|------|
| R1A-pills | Open the composer in turn mode. Type /attack, /move, /cast, /end. Each Intent pill renders with its verb, targets and params, and is editabl… | pass | Verbs rendered pills: "Attack → Goblin with a pot-helm", "Move → camp-post", "Cast → Goblin with a pot-helm", "End turn". UI driver, scripted stack. |
| R1A-pips-bar | On Tamsin's turn the banner shows pips. Take an action: the action pip drains. Take a move: the move pip drains. The action bar drops each s… | pass | Before: Action available, Bonus available; after an attack: Action used, Bonus available. UI driver. |
| R1A-offturn-refusal | While a monster or companion holds the turn, type /attack @goblin-2. The refusal reads "It is not your turn." Then post a speech line in the… | pass | "It is not your turn." shown for an off-turn /attack; speech line still posted. UI driver. |
| R1A-at-targets | Type @ in the composer. The list shows range order (nearest first), HP words (not numbers), out-of-reach marks, and life-state margin. Evide… | pass | Entries listed with HP words (unhurt etc.): Brother Odo, Goblin by the fire, Goblin lookout, Goblin with a pot-helm, Kestrel, Tamsin Vale, Pell, Snag, Wenna. Out-of-reach marks not asserted. UI driver. |
| R1A-zone-chip | Click a zone chip. It drafts a /move pill in the composer and sends nothing (no event in the ledger until Send). Evidence: screenshot of the… | pass | Chip "causeway" drafted "/move #causeway", pill "Move → causeway", nothing sent. UI driver. |
| R1A-roll-request | Get the DM to address a roll request to Tamsin (for example "Tamsin, roll Perception"). The roll row shows the answer control. Non-owner ref… | not-reached | No script in r1-intent-reed-camp asks Tamsin for a roll, and the real runs never asked. Non-owner refusal is SOLO-NA. |
| R1A-life-state | Let a PC drop. The life state shows as a word and a colour, and the narration agrees (unconscious, dying, stable, dead). Evidence: screensho… | pass | Scenario B script: Tamsin "unconscious" with tone `down` (saves/fails shown); real run B also produced Kestrel unconscious + death-save row. UI driver. |
| R1A-clarify | Type an ambiguous action ("I attack"). Exactly one open question appears, not two or more. Answer it and the turn proceeds. Evidence: screen… | not-reached | Not driven. Side observation: the real model proposed an either-or clarify once; the schema rejected it on attempt 1 and it fixed it on retry (TASK-0309 guard working). |
| R1A-failed-turn-notice | If any turn fails (provider error, schema failure), a public notice posts to the table. If none fails, record not-reached; do not force a fa… | not-reached | No turn failed in either real run; not forced. |
| R1A-party-down | If the party goes down, the fight ends with "The party is down." and free mode (Scenario B proves this on a script). Record reached or not-r… | not-reached | Not reached in 3 moves; Scenario B rehearsal (2026-11-30) covers it on a script. |
| R1A-stop | Operator stop (POST /dm/sessions/:id/stop) cancels queued DM jobs. Not-reached unless a runaway happens; Scenario B covers it. | not-reached | Covered by the Scenario B rehearsal (2026-11-30): route reachable, cancelled 0 on an idle session. |
| S-sneak-attack | Sneak Attack is off (attack damage from the attack entry only). Record whether a rogue (Kestrel) attack would have qualified, and TASK-0225 … | not-reached | SOLO-NA / needs a rogue attack; Kestrel never attacked in 3 moves. |
| S-spells-refused | Cast a spell the engine cannot resolve. It is refused with a clear message. Record which spells were tried and refused. Hold Person, Guiding… | not-reached | No cast move driven (the harness has no cast verb). |
| R1A-fact-latency | Per committed combat action, record commit to first engine fact row from the debug ledger. Target p95 under 1 s (R1 exit 1). | fail | Declared actions 3.7 to 20.9 s; typed-intent commits 0.27 s (7 samples, max 20.9 s). See metrics table. |
| R1A-first-narration | Per turn, record commit to the first narration token (or full narration if no streaming shows). Target p50 under 10 s (R1 exit 2). | fail | p50 24.0 s (range 4.1 to 35.2 s), 7 turns. |
| R1A-round-time | Play one full round with every PC, companion and monster acting. Record wall time. Target under 60 s (R1 exit 3). | not-reached | A single full round was not isolated; the whole 3-move session took 191 s. |
| R1A-fallbacks | Count audit-regenerate fallback lines in the narration. Target zero (R1 exit 4). | pass | 0 audit-regenerate lines in 10 narrations. |
| R1A-schema-attempt1 | Count attempt-1 invalid-json, schema-mismatch and truncated outcomes in the debug ledger. Target under 1% (R1 exit 5). | fail | 1 of 29 DM calls (3.4%): dm.interpret clarify either-or. Sample too small to be a rate. |
| R1A-encounter-end | The encounter ends (foes down or party down) and the table returns to free mode (R1 exit 6). | not-reached | Not reached: stalled at the 3-move cap before the fight ended. |

## Scenario B (last-stand), 12 rows

| id | status | note |
|----|--------|------|
| R1B-guiding-bolt, R1B-shocking-grasp, R1B-hold-person-repeat | not-reached | Odo's spell casts did not occur in 3 moves (no `assist.*` or `concentration.*` rows). Scripted-rehearsal evidence: `2026-11-30-r1-last-stand-scenario-rehearsal.md`. |
| R1B-party-wipe, R1B-no-npc-turn | not-reached | Only Kestrel dropped (`life-state.changed` unconscious, `condition.applied` hp-zero, one death-save row) in 2 rounds. |
| R1B-stop | not-reached | Not driven. |
| R1B-m-fact-latency | fail | 4.7 to 23.6 s on declared actions, 0.27 s typed. |
| R1B-m-first-narration | fail | p50 18.1 s (7.3 to 43.0 s). |
| R1B-m-round-time | not-reached | 2 rounds in 174 s wall; one round not isolated. |
| R1B-m-fallbacks | pass | 0. |
| R1B-m-schema-attempt1 | pass | 0 of 25 DM calls (small sample). |
| R1B-m-encounter-end | not-reached | Stalled at the 3-move cap. |

One `dm.companion.refused` event (Kestrel, `action.comment`, `ACTION_NOT_OPEN`) was logged in B: a companion tried to comment on an action no longer open. No turn failed.

## Findings

| # | Class | Observation | Existing card | Card |
|---|-------|-------------|---------------|------|
| 1 | bug | On a plain-HTTP, non-localhost origin the composer's Send does nothing: `crypto.randomUUID is not a function` (secure-context only), no refusal shown. Hosted dev is HTTPS so it is not affected. | none found | TASK-0379 |
| 2 | positive | Pills, `@` list, zone chip, pips, off-turn refusal and the downed life state all behave as specified. | n/a | n/a |
| 3 | rough edge | Auditor returns `error: parse` on most segments on a Sonnet-level routed model; verdict `incomplete` in both runs. | none found | TASK-0380 |
| 4 | rough edge | Harness discards the worker log, so a failed scene start shows only `stopped at resolve: internal`; extra human seats and a non-loopback playtest DB host also fail unhelpfully. | none found | TASK-0381 |
| 5 | rough edge | Cost guard upper bound (maxMoves x 2 turns) forces `maxMoves: 3` under a $6 ceiling, so no real run reaches an encounter end. | none found | TASK-0382 |
| 6 | rules/DM quality | First narration p50 18 to 24 s and declared-action fact row up to 21 s over the R1 targets (10 s / 1 s). Typed intents are 0.27 s. | TASK-0278 | TASK-0383 |
| 7 | rough edge | One `dm.companion.refused` (`ACTION_NOT_OPEN`) for Kestrel in B; no turn failed. | none found | not carded (single occurrence, no impact) |

## Second pass: D34 and runs to an encounter end (INF-113 / TASK-0382)

- **Code:** decision-0046 (D34). `requireCeiling()` in `apps/server/src/playtest/cli.ts` now prints `warning: ceiling below upper-bound estimate (... ); proceeding, the run-time ceiling stops the run (D34)` and proceeds; no ceiling still exits 3. `contracts/cost-guard.md` step 6 amended. `cli.test.ts` now asserts the warning and that the run starts. The run-time `budgetGateway` is unchanged and is the only spend gate. Scenario `maxMoves` restored to 12 on both R1 scenarios.
- **Environment:** worktree stack from `pnpm env:up` (commit `2538912c` plus this branch), 9router `cc/claude-sonnet-5-5` at $3/$15 per MTok (keys only in the gitignored worktree `.env`), `--mode provider`, ceiling `$5.50` per run. Run dirs `/tmp/r1b/runA`, `/tmp/r1b/runB` (not committed).
- **Spend:** A $4.65 (119 calls, 12 moves), B $2.47 (69 calls, 3 moves). Pass total $7.12. Cumulative with the first pass ($3.67): **$10.79 of $15**, under the $11.33 cap.
- **Outcomes:** A (`greyhollow-ford-reed-camp-solo`) `stalled` at the 12-move cap, 3 rounds, two goblins killed, no encounter end. B (`greyhollow-ford-last-stand`) `stalled` with `seat-downed`; the table fell back to free mode with "The party is down." (7 rounds, Tamsin and Kestrel down, one death-save sequence ending stable, one dead), so **B reached an encounter end**.
- **Moves driven in B:** `/cast bless` (intent) was refused `SPELL_UNKNOWN` (expected refusal). Off-turn `/attack`, `/cast guiding-bolt`, `/cast hold-person`, `/cast shocking-grasp` were **not driven**: the scenario schema only supports one `moves.combat` text per turn and the seat was downed on round 2. Adding a per-turn move list is a harness gap (new card below).

### TASK-0278 metrics (`run-metrics.py`)

| Metric | Target | Scenario A | Scenario B | Result |
|---|---|---|---|---|
| Commit to first fact row | p95 < 1 s | declared 4.3 to 27.0 s, typed 0.19 to 0.28 s (19 commits) | declared 4.5 to 16.3 s, typed 0.27 to 0.52 s (10 commits) | **fail** (declared path) |
| Commit to first narration | p50 < 10 s | p50 11.9 s (3.2 to 41.2) | p50 4.1 s (3.5 to 27.2) | A **fail** (marginal), B pass |
| Full round | < 60 s | 50.2 s and 55.4 s between the seat's turns (2 full rounds) | not isolated (seat downed round 2) | **pass** (A) |
| Fallbacks | 0 | 0 | 0 | **pass** |
| Attempt-1 failures | < 1% | 0 multi-attempt of 73 DM calls | 0 of 40 | **pass** |
| Encounter ends | yes | no (12-move cap, goblins not all down) | yes ("The party is down.") | B pass, A not reached |

Round time is the interval between the seat's consecutive turn grants in `table-mode.changed` rows, so it includes companions, monster turns and the DM narration for each.

### Auditor

- Verdict `incomplete` for both. Model auditor `playtest.audit` returned `error: parse` on 19 of 23 segments in A and 9 of 18 in B (TASK-0380 still open; not fixed here), so the model verdict is incomplete.
- Deterministic checks: A has 4 fail (`ledger-contradiction`: narration says a goblin is dead and the ledger records no change, F1 to F4) and 1 warn (F5 `end-on-demand`, generic closing prompt). B has 5 fail (`ledger-contradiction`, dice lines differ from the ledger: expected N, found N, first difference at line 1, F2 to F6) and 1 note.

### New findings

| # | Class | Observation | Card |
|---|-------|-------------|------|
| 8 | bug / rules/DM quality | A: narration declared goblins dead that the ledger did not record (4 findings). | TASK-0384 |
| 9 | bug (auditor check) | B: the `dice-lines` check reports "expected 7, found 7; first difference at line 1" on five segments: equal counts with a text difference, probably formatting, so likely a false positive. | TASK-0385 |
| 10 | missing feature | Scenario schema cannot script per-turn combat moves, so off-turn `/attack` and the three spell casts cannot be driven in provider mode. | TASK-0386 |
| 11 | rules/DM quality | Narration still closes on a generic prompt (`end-on-demand`). | TASK-0387 |
