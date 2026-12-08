# R1 run-through automation — 2026-12-08 (INF-111 / TASK-0378)

- **Environment:** local stack from `pnpm env:up` (`http://dind:9177`), branch `INF-111-…`, base `dec08fe0` (main). Never vm-104. Browser: Brave headless via the Playwright driver `.claude/skills/playtest-run/scripts/r1-ui-driver.mjs`.
- **Scripts:** `DM_FAKE_SCRIPT=r1-intent-reed-camp` (Scenario A rows) and `r1-last-stand` (life-state row). Seeds `greyhollow-ford-reed-camp` (tamsin,kestrel seated to the operator) and `greyhollow-ford-last-stand`.
- **Spend:** $0 of the $15 ceiling (TASK-0278). No paid model ran.
- **Part 1 (provider-mode run, metrics and rules rows): NOT RUN.** This runner has no model provider configured: no `.env`, no `AI_PROVIDERS`/`HOSTED_API_KEY`, no Ollama on 11434. Only the agent's own runtime key exists and was not repurposed. Harness scenario files are committed and load (`apps/server/playtests/scenarios/r1-reed-camp.json`, `r1-last-stand.json`, test `apps/server/test/playtest/r1-scenarios.test.ts`); the run is one command once a provider is configured: `pnpm playtest run apps/server/playtests/scenarios/r1-reed-camp.json --mode provider --spend-ceiling-usd 6` (and B at 6, auditor headroom 3). Metric emission extension (watch.mjs) not started: nothing to measure without a model.
- **Auditor verdict:** none (no provider run).
- **Evidence:** driver `results.json` and PNGs were produced under /tmp on the runner (not committed: binary files cannot go through the connector push); rerun the driver to regenerate.

Classes: bug, rough edge, missing feature, rules/DM quality, positive.

## Scenario A (reed-camp), 19 rows

| id | item | status | note |
|----|------|--------|------|
| R1A-pills | Intent pill per verb (/attack, /move, /cast, /end) renders, editable before send. | pass | {"/attack @goblin-2 with Longsword":"Attack → Goblin with a pot-helm","/move #camp-post":"Move → camp-post","/cast guiding-bolt @goblin-2":"Cast → Goblin with a pot-helm","/end":"End turn"} |
| R1A-pips-bar | Banner pips drain on an action; action bar. | pass | before: Action available, Bonus available; after attack: Action used, Bonus available |
| R1A-offturn-refusal | Off-turn /attack refuses with "It is not your turn."; speech still posts. | pass | refusal text shown: true; speech posted: true |
| R1A-at-targets | `@` list: range order, HP words, out-of-reach marks. | pass | entries: Brother Odo odo(unhurt) / Goblin by the fire goblin-4(unhurt) / Goblin lookout goblin-3(unhurt) / Goblin with a pot-helm goblin-2(unhurt) / Kestrel kestrel(unhurt) / Tamsin Vale tamsin(unhurt) / Pell Marsh pell / Snag snag / Snag snag / Wenna Marsh wenna / DM. Out-of-reach marks not asserted by the driver. |
| R1A-zone-chip | Zone chip drafts a /move pill and sends nothing. | pass | chip causeway drafted "/move #causeway", pill "Move → causeway", page text delta 18 chars |
| R1A-roll-request | Roll-request answer control. | not-reached | No script in r1-intent-reed-camp asks Tamsin for a roll; needs the real model. Non-owner refusal is SOLO-NA. |
| R1A-life-state | A downed PC shows a word and a colour. | pass | (Scenario B script) roster: Tamsin Vale · HP 0/28 · AC 16 · Conditions: unconscious · Turn: free play; Tamsin Vale: unconscious; Brother Odo: unconscious; Kestrel: unconscious; tones: Tamsin Vale: down (saves 1/3, fails 2/3)=>down; Brother Odo: down=>down; Kestrel: down=>down |
| R1A-clarify | Ambiguous "I attack" yields exactly one open question. | not-reached | Needs dm.interpret to ask; scripted run has no clarify reading. Real model only. |
| R1A-failed-turn-notice | Failed turn posts a public notice. | not-reached | No turn failed in the scripted run; not forced. |
| R1A-party-down | Party down ends the fight. | not-reached | Needs the real model; Scenario B rehearsal (2026-11-30) covers it on a script. |
| R1A-stop | Operator stop cancels queued DM jobs. | not-reached | Covered by Scenario B rehearsal (2026-11-30): route reachable, cancelled 0 on idle session. |
| S-sneak-attack | Sneak Attack is off. | not-reached | SOLO-NA / needs a rogue attack under the real model. |
| S-spells-refused | Unresolvable spell is refused clearly. | not-reached | Needs the real model (no model key in this runner). |
| R1A-fact-latency | Commit to first fact row p95 < 1 s. | not-reached | Needs the real model (no model key in this runner). |
| R1A-first-narration | First narration p50 < 10 s. | not-reached | Needs the real model (no model key in this runner). |
| R1A-round-time | Full round < 60 s. | not-reached | Needs the real model (no model key in this runner). |
| R1A-fallbacks | Fallback lines = 0. | not-reached | Needs the real model (no model key in this runner). |
| R1A-schema-attempt1 | Attempt-1 failures < 1%. | not-reached | Needs the real model (no model key in this runner). |
| R1A-encounter-end | Encounter ends, free mode. | not-reached | Needs the real model (no model key in this runner). |

## Scenario B (last-stand), 12 rows

All 12 rows (R1B-guiding-bolt, R1B-shocking-grasp, R1B-hold-person-repeat, R1B-party-wipe, R1B-no-npc-turn, R1B-stop, R1B-m-fact-latency, R1B-m-first-narration, R1B-m-round-time, R1B-m-fallbacks, R1B-m-schema-attempt1, R1B-m-encounter-end) are **not-reached**: they need the real model (no model key in this runner). The engine rows have scripted-rehearsal evidence in `2026-11-30-r1-last-stand-scenario-rehearsal.md`; this run drove only the browser rows.

## Findings

| # | Class | Observation | Existing card | Card |
|---|-------|-------------|---------------|------|
| 1 | bug | On a plain-HTTP, non-localhost origin (any local stack reached by hostname, e.g. `http://dind:9177`) the composer's Send does nothing: `crypto.randomUUID is not a function` is thrown (secure-context only API), no refusal or notice shows, and the typed line stays. Hosted dev uses HTTPS so it is not affected. The driver works around it with `--unsafely-treat-insecure-origin-as-secure`. | none found | TASK-0379 |
| 2 | positive | Pills, `@` list (nearest first, HP words), zone chip (drafts `/move #zone`, no event sent), pips (Action used after an attack), off-turn refusal ("It is not your turn." with speech still posting) and the downed life state (word `unconscious`/`down` with `down` tone) all behave as specified. | n/a | n/a |
