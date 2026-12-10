# Board rework map — 2026-12

**Card:** TASK-0396. **Decision:** D36 (decision-0048), proposed; the operator ratifies it by merging this pull request.
**Amends:** D21 (decision-0029) and [../replan-2026-11/plan-of-action.md](../replan-2026-11/plan-of-action.md) §5. The 2026-11 [rework map](../replan-2026-11/board-rework-map.md) stays the record of the first rework.
**Applied:** 2026-12-10, on branch `task-0396-board-rework-2026-12` only, through the `backlog` CLI.
**Operator rulings (2026-12-09, question card):** paring depth "Merge, defer, flag cuts"; ladder "Amend R1–R8 as needed".

No wanted feature leaves the plan. Merged cards keep their records in the archive.

## 1. What changed

| | Before | After |
|---|---|---|
| Open cards | 156 | 101, plus 4 created by this rework |
| Open cards with no milestone | 33 | 0 |
| Dependencies on a card in a later milestone | 17 | 0 |
| Cards that depend on themselves | 4 | 0 |
| To Do cards whose pull request had merged | 6 | 0 (closed) |
| Milestones | R1–R8, Later | R1, **RP**, R2–R8, Later |

| Milestone | Open before | Open after |
|---|---|---|
| R1 Fast Table | 17 | 19 |
| RP Polish Pass (new) | — | 7 |
| R2 Living Codex | 21 | 13 |
| R3 Human Table | 24 | 19 |
| R4 Notebook | 8 | 7 |
| R5 The Board | 7 | 6 |
| R6 Generators | 12 | 11 |
| R7 Campaign Memory | 10 | 10 |
| R8 Release 1.0 | 9 | 6 |
| Later | 15 | 7 |
| No milestone | 33 | 0 |

The five changes behind the numbers:

1. **Findings merge by defect family.** Six unmet-actor leaks are one card (TASK-0340). Four harness defects are one card (TASK-0381). Three roll-row revisits join the roll-row feature (TASK-0393).
2. **Revisit cards move into two registers.** TASK-0398 holds the seven triggers that the CP-7 playtest decides. TASK-0399 holds ten trigger-gated maybes in Later. Each trigger is one criterion, so D12 still holds: a maybe has a task and a trigger.
3. **Each milestone has one gate card.** The gate carries the demo, the exit criteria and the playtest log. Six epics repeated their gates and fold into them. EP-2 and EP-6 had no gate card and become the R2 and R6 gates.
4. **Research joins the card it feeds** where one card is the only consumer (TASK-0121 into TASK-0286, TASK-0122 into TASK-0320).
5. **Titles drop the old M-ladder names.** "The Dial: backup, restore…" sat in R4 Notebook; it now reads "Backup, restore and upgrade migrations".

## 2. The ladder as amended

One ladder stands: R1, RP, R2–R8, Later. `docs/design/milestones.md` (M0–M9) is history and now says so.

**RP Polish Pass is new.** It holds the UI and UX work that the TASK-0397 design round proposes, plus the web-only debt that sat without a milestone. It runs beside R2, because web polish and the codex share no files (plan-of-action §4, "WS-COD ∥ WS-TBL").

| Milestone | When | How | Done means |
|---|---|---|---|
| **R1 Fast Table** (19) | Now. | One fix sweep, serial merges. Fix latency first (TASK-0383), because it decides exit criteria 1–3. Then reactions (TASK-0374, TASK-0375), narration against the ledger (TASK-0357), the Stop button (TASK-0376). Land the auditor and harness fixes (TASK-0380, TASK-0381) before the gate run. | TASK-0278: the seven exit criteria pass at CP-7. TASK-0398 records each watch-list trigger as fired or not fired. |
| **RP Polish Pass** (7) | Design is open now (TASK-0397). Build starts after the operator selects. Runs beside R2. | Design round, operator selection, one card per accepted proposal, then one web-only sweep built on the play fixtures and the `/design` specimen. A proposal that needs a server contract moves to the milestone that owns the contract. | Each accepted proposal is built or re-homed. Gate 4 (`design:states`) passes at 1280px and 390px, light and dark. |
| **R2 Living Codex** (13) | After CP-7. CP-6 freezes the codex model (TASK-0056) first. | Two lanes. Codex: TASK-0056, 0057, then 0058, 0060 and 0279, then 0280. Knowledge: TASK-0148, 0172, 0173, with 0149, 0340 and 0152. | TASK-0259: seeds deleted, records exist, snapshots flat, two-session run passes the auditor. |
| **R3 Human Table** (19) | After the R2 gate. The CP-8 design rounds (sheet drawer, DM console) may start during R2, seeded by the TASK-0397 prototypes. | Three lanes. Sheet: TASK-0093, 0283, 0282, 0285. Console: TASK-0284, 0078, 0077, 0178. Table: TASK-0281, 0286. Engine cards (TASK-0217, 0219, 0225, 0227, 0230, 0364, 0150, 0320) run at any time, one per PR, because the engine is pure. | TASK-0053: three humans play one adventure twice; both runs pass the auditor. |
| **R4 Notebook** (7) | After TASK-0057 merges; beside the R3 tail. Notebook design round first (CP-8). | Two lanes. Shell and editors: TASK-0059, 0287, 0288. Versions and co-author: TASK-0289, 0290. TASK-0081 runs beside either. | TASK-0063: a co-authored adventure plays to its end. **MVP complete.** |
| **R5 The Board** (6) | Beside the R4 tail. Board design round first (CP-13). | One lane: TASK-0068, 0069, 0070, then 0291 and 0292. | TASK-0076: one combat played board-first by three humans. |
| **R6 Generators** (11) | After TASK-0290 (R4) and TASK-0068 (R5). | Framework first (TASK-0293). Then generators in parallel: TASK-0061, 0062, 0294, 0295. Then mid-session use: TASK-0079, 0071. Research (TASK-0124) and data (TASK-0092) run ahead. | TASK-0263: a generated five-room dungeon plays on the board. |
| **R7 Campaign Memory** (10) | Beside R6. Needs TASK-0280. | One lane: TASK-0083, 0084, then 0085 and 0296. TASK-0090 (the multi-session auditor) lands before the gate. | TASK-0086: three sessions with accurate recaps inside the token budget. |
| **R8 Release 1.0** (6) | Last. | Docs and packages in parallel (TASK-0080, 0297, 0073, 0074), then the tag (TASK-0082). | TASK-0091: a stranger self-hosts and plays a solo campaign. |
| **Later** (7) | On a trigger. | Review TASK-0399 at every gate. A deferred feature (TASK-0038, 0039, 0064, 0072, 0075, 0094) returns to the ladder by decision record. | — |

## 3. Flagged for the operator's ruling

| Card | Question | Recommendation |
|---|---|---|
| TASK-0130 Doctrine pass against D14 | Cut it? It has carried `droppable` since 2026-11-08, and the planner and prose slots shipped without it. | Cut. Archive under D36. |
| Six In Progress cards with a merged PR (TASK-0101, 0186, 0276, 0349, 0357, 0369) | This rework did not touch them. Their owners close them or state what remains. | Ask the Project Manager agent to sync them. |
| 176 Done cards still on the board | Archive the Done cards of the closed M0–M3 milestones? | Yes, as a separate bookkeeping pass after this merges. |

## 4. Actions

| Action | Meaning |
|---|---|
| keep | Card stands. Its title may have lost an old prefix. |
| keep (absorbs) | Card stands and takes the scope of the cards named. |
| merge-into-X | Scope moved to card X as a note and a criterion. Card archived. |
| re-home | Only the milestone changed. |
| gate | The milestone's gate card. |
| close-merged | The work had merged. Card set to Done with the pull request named. |
| owner-closes | In Progress with a merged pull request. Not touched. |
| flag-cut | Stays open, labelled `cut-candidate`, until the operator rules. |
| new | Created by this rework. |

## 5. Every open card

Milestone column: `was → now` when it changed.

| id | title | action | milestone | reason |
|---|---|---|---|---|
| 0035 | Gateway: accept sub-1024 embedding models by padding to the schema width | merge-into-0399 | Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0038 | Library management UI: book list, delete, re-import | keep | Later |  |
| 0039 | Chat sessions: persisted, switchable conversation history | keep | Later |  |
| 0053 | R3 gate: three humans play one adventure with the AI DM, then with a human DM  | gate | R3 | Carries the milestone demo, exit criteria and playtest log. Absorbs 0260. |
| 0056 | Content contracts for NPC, PC, location, encounter and item | keep | R2 |  |
| 0057 | Campaign storage, versioning, typed links and CRUD API | keep | R2 |  |
| 0058 | PC sheets over the 5e engine | keep | R2 |  |
| 0059 | Codex browser UI | keep | R4 |  |
| 0060 | DM runtime reads and writes the codex | keep (absorbs) | R2 | Absorbs 0327. |
| 0061 | NPC-smith agent | keep | R6 |  |
| 0062 | Encounter builder agent | keep | R6 |  |
| 0063 | R4 gate: a co-authored adventure played by the AI DM (CP-12, MVP complete) | gate | R4 | Carries the milestone demo, exit criteria and playtest log. Absorbs 0261. |
| 0064 | Imported mechanics from D&D Beyond exports: layered records, stat-block and sp | keep (absorbs) | Later | Absorbs 0065, 0066, 0067. |
| 0065 | Imported Mechanics: stat block extraction from D&D Beyond imports | merge-into-0064 | Later | One deferred feature with one trigger (P-21); split again when it fires. |
| 0066 | Imported Mechanics: spell extraction from D&D Beyond imports | merge-into-0064 | Later | One deferred feature with one trigger (P-21); split again when it fires. |
| 0067 | Imported Mechanics: extraction review panel and milestone demo | merge-into-0064 | Later | One deferred feature with one trigger (P-21); split again when it fires. |
| 0068 | MapPlan contract and map-planner agent | keep | R5 |  |
| 0069 | Deterministic tile renderer with a bundled CC0 asset pack | keep | R5 |  |
| 0070 | PixiJS table with grid, tokens, fog and walls | keep | R5 |  |
| 0071 | AI DM drives tokens and fog | keep | R6 |  |
| 0072 | VTT adapter port and the first live adapter | keep | Later |  |
| 0073 | Universal VTT export | keep | R8 |  |
| 0074 | Obsidian vault export of the codex | keep | R8 |  |
| 0075 | Portraits through the image-provider seam | keep | Later |  |
| 0076 | R5 gate: the cave fight on the board and in text at once | gate | R5 | Carries the milestone demo, exit criteria and playtest log. Absorbs 0262. |
| 0077 | Per-kind autonomy policy settings | keep | R3 |  |
| 0078 | Assisted-DM panel — in-session rules lookups and NPC improvisation | keep | R3 |  |
| 0079 | Mid-session generation of NPCs, encounters and maps | keep | R6 |  |
| 0080 | Self-host docs and compose quickstart, with a database that migrates on first  | keep (absorbs) | R8 | Absorbs 0301. |
| 0081 | Backup, restore and upgrade migrations | keep | R4 |  |
| 0082 | Tag, public README and demo video | keep | R8 |  |
| 0083 | Campaign memory projections | keep | R7 |  |
| 0084 | Session-to-session continuity | keep | R7 |  |
| 0085 | Director scene framing and campaign pacing | keep | R7 |  |
| 0086 | R7 gate: a three-session solo run with accurate recaps | gate | R7 | Carries the milestone demo, exit criteria and playtest log. Absorbs 0264. |
| 0088 | Campaign start from a premise | keep | R7 |  |
| 0089 | Assisted fallback when the AI is out of its depth | keep | R7 |  |
| 0090 | Multi-session playtest and auditor | re-home | R8 → R7 | R7 exit criterion 1 needs the multi-session auditor. |
| 0091 | R8 gate: a stranger self-hosts and plays a solo campaign end to end (CP-16) | gate | R8 | Carries the milestone demo, exit criteria and playtest log. Absorbs 0265. |
| 0092 | SRD 5.2.1 data: magic items | keep | R6 |  |
| 0093 | SRD 5.2.1 data: species, backgrounds and feats | keep | R3 |  |
| 0094 | SRD 5.2.1 data: rules glossary entries | keep | Later |  |
| 0097 | Narrow screens: About and Settings links are unreachable | re-home | R3 → RP | A shell defect on narrow screens; the polish pass owns the shell. |
| 0101 | Hosted dev: 9router and ollama bge-m3 on vm-104, dev wired to them | owner-closes | R1 | PR #217 merged; hosted criteria remain. |
| 0103 | Reset-password CLI for any account, shipped in the runtime image | merge-into-0285 | R3 | Account recovery is part of onboarding (W-1102). |
| 0120 | Research branch 3: exploration, awareness and time | keep | R7 |  |
| 0121 | Research branch 4: the table contract (session zero, safety, spotlight) | merge-into-0286 | R3 | The research exists to feed this card; it becomes the first criterion. |
| 0122 | Research branch 5: running combat | merge-into-0320 | R3 | The research exists to feed this card; it becomes the first criterion. |
| 0124 | Research: encounter, adventure, reward and house-rule design | keep (absorbs) | R6 | Absorbs 0126. |
| 0125 | Revisit: research world, tone and horror doctrine | keep | R7 |  |
| 0126 | Revisit: research rewards and house rules | merge-into-0124 | R6 | Both are R6 generator research. |
| 0130 | Doctrine pass: rewrite resolution doctrine against D14 | flag-cut | R1 | Labelled droppable since 2026-11-08; the planner and prose slots shipped without it. |
| 0136 | Revisit: shared presence store for more than one server process | merge-into-0399 | Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0148 | Seed information ids and the reveal fact | keep | R2 |  |
| 0149 | NPC attitude as tracked state (per character) | keep | R2 |  |
| 0150 | Influence as an engine shape | keep | R3 |  |
| 0151 | Conclusions and the clue economy in the seed | keep | R6 |  |
| 0152 | NPC doctrine pass (doctrine text) | keep | R2 |  |
| 0155 | Revisit: windowed event fetch on the debug page for long sessions | merge-into-0399 | Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0160 | Revisit: events.integration T018 (50 concurrent appends, gapless) flaked once | merge-into-0399 | Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0172 | Knowledge ledger: who has met whom and what each character knows | keep | R2 |  |
| 0173 | NPCs learn what the party tells and shows them during play | keep | R2 |  |
| 0178 | DM seat handover: settle pending ai:dm proposals on return, and seat an absent | keep (absorbs) | R3 | Absorbs 0179. |
| 0179 | Revisit: operator seats an absent account as DM | merge-into-0178 | R3 | Both are DM seat handover edge cases. |
| 0186 | Playtest-run skill: stand up, verify, checklist, watch turns, triage to the bo | owner-closes | R1 | PR #96 merged; last criterion ticks at CP-7. |
| 0217 | Engine tracks Hide; a failed Stealth check or a noisy act ends it | keep | R3 |  |
| 0219 | Spell and trait reactions (Shield, Hellish Rebuke, monster reactions) | keep | R3 |  |
| 0225 | Class features that add damage resolve through the engine (Sneak Attack first) | keep | R3 |  |
| 0227 | Area and multi-target spells (Burning Hands, Color Spray, Magic Missile) | keep | R3 |  |
| 0230 | Monster spellcasting through the engine | keep | R3 |  |
| 0232 | House-rule group checks behind tableRules.groupChecks | merge-into-0399 | Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0258 | EP-1 R1 Fast Table | merge-into-0278 | R1 | The gate card carries the demo and the exit criteria; the epic repeats them. |
| 0259 | R2 gate: two-session solo run with the knowledge check (CP-10) | gate | R2 | Carries the milestone demo, exit criteria and playtest log. |
| 0260 | EP-3 R3 Human Table | merge-into-0053 | R3 | The gate card carries the demo and the exit criteria; the epic repeats them. |
| 0261 | EP-4 R4 Notebook | merge-into-0063 | R4 | The gate card carries the demo and the exit criteria; the epic repeats them. |
| 0262 | EP-5 R5 The Board | merge-into-0076 | R5 | The gate card carries the demo and the exit criteria; the epic repeats them. |
| 0263 | R6 gate: a generated five-room dungeon played on the board | gate | R6 | Carries the milestone demo, exit criteria and playtest log. |
| 0264 | EP-7 R7 Campaign Memory | merge-into-0086 | R7 | The gate card carries the demo and the exit criteria; the epic repeats them. |
| 0265 | EP-8 R8 Release 1.0 | merge-into-0091 | R8 | The gate card carries the demo and the exit criteria; the epic repeats them. |
| 0276 | Reactions and roll requests | owner-closes | R1 | PR #239 merged; TASK-0374 and TASK-0375 hold the rest. |
| 0278 | R1 gate: combat scenario, latency metrics and the seven exit criteria (CP-7) | gate | R1 | Carries the milestone demo, exit criteria and playtest log. Absorbs 0258. |
| 0279 | Campaign, table and session records | keep | R2 |  |
| 0280 | Projection snapshots | keep | R2 |  |
| 0281 | Communication channels | keep | R3 |  |
| 0282 | Sheet drawer | keep | R3 |  |
| 0283 | Character creation | keep | R3 |  |
| 0284 | DM console | keep | R3 |  |
| 0285 | Player onboarding and account recovery | keep (absorbs) | R3 | Absorbs 0103. |
| 0286 | Session zero and safety tools, with the table-contract research first | keep (absorbs) | R3 | Absorbs 0121. |
| 0287 | Schema-driven editors and readiness lint | keep | R4 |  |
| 0288 | Block visibility and reveal from the notebook | keep | R4 |  |
| 0289 | Versions and curation | keep | R4 |  |
| 0290 | AI co-author drafts and session prep | keep | R4 |  |
| 0291 | Line of sight, vision and light | keep | R5 |  |
| 0292 | AoE on the grid | keep | R5 |  |
| 0293 | Generator framework and desk | keep | R6 |  |
| 0294 | Dungeon generator | keep | R6 |  |
| 0295 | Treasure and loot generator | keep | R6 |  |
| 0296 | Retrieval over chronicle and notebook | keep | R7 |  |
| 0297 | Publish engine and SRD packages | keep | R8 |  |
| 0301 | Self-hoster docker compose up migrates the database | merge-into-0080 | R8 | A quickstart needs a database that migrates on first up. |
| 0305 | Revisit: encounter and fog edge rules from specs 099 and 100 | merge-into-0399 | Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0310 | Test end_turn Intent with ai:dm as the actor | keep | R1 |  |
| 0311 | Revisit: add a check stage to jobs_stage_valid | merge-into-0399 | R1 → Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0313 | Revisit: stakes on Intents | merge-into-0398 | R2 → R1 | Trigger reads 'the playtest shows X'; CP-7 is where it gets checked. |
| 0316 | Revisit: quietRing table setting | merge-into-0398 | R2 → R1 | Trigger reads 'the playtest shows X'; CP-7 is where it gets checked. |
| 0317 | Revisit: withdraw a declared Intent | merge-into-0398 | R2 → R1 | Trigger reads 'the playtest shows X'; CP-7 is where it gets checked. |
| 0319 | Revisit: time attack hits in the CI latency gate | merge-into-0398 | R2 → R1 | Trigger reads 'the playtest shows X'; CP-7 is where it gets checked. |
| 0320 | Monster policy: multiattack, spells and morale, with the running-combat resear | re-home | R2 → R3 | It needs monster spellcasting (TASK-0230), which is R3. Absorbs 0122. |
| 0323 | Revisit: durable fact-rows row before narration | merge-into-0398 | R2 → R1 | Trigger reads 'the playtest shows X'; CP-7 is where it gets checked. |
| 0324 | Revisit: stream talk replies (dm.react) | merge-into-0398 | R2 → R1 | Trigger reads 'the playtest shows X'; CP-7 is where it gets checked. |
| 0326 | Revisit: unarmed opportunity attacks for weaponless creatures | merge-into-0375 | R2 → R1 | Unarmed opportunity attacks belong to the opportunity-attack hook. |
| 0327 | Remove encounter-start gathering once seeds support an approach | merge-into-0060 | R2 | The codex scene replaces the seed, which is this card's trigger. |
| 0330 | Revisit: render why rows at resolve time | merge-into-0393 | R1 → RP | One roll-row feature: the why comes from Intent facts. |
| 0331 | Revisit: move FactRow and the row renderer to session-model | merge-into-0393 | none → RP | One roll-row feature: one shared renderer. |
| 0332 | Revisit: server dice line shows both d20s | merge-into-0393 | none → RP | One roll-row feature: the dice line shows both d20s. |
| 0339 | A present NPC in a fogged zone is placed in the open | merge-into-0340 | none → R2 | One leak family: fog and unmet actors. |
| 0340 | Unmet and fogged actors: close the remaining leaks (cast list, chronicle, comp | re-home | none → R2 | The knowledge ledger (TASK-0172) is the proper base for it. Absorbs 0339, 0341, 0342, 0346. |
| 0341 | Chronicle output can name unmet actors | merge-into-0340 | none → R2 | One leak family: fog and unmet actors. |
| 0342 | Player posts naming unmet actors reach companion transcripts | merge-into-0340 | none → R2 | One leak family: fog and unmet actors. |
| 0343 | Speech cannot name the fogged zone its speaker stands in | merge-into-0398 | none → R1 | Trigger reads 'the playtest shows X'; CP-7 is where it gets checked. |
| 0344 | Revisit: web node --test failed 1 of 341 once on the TASK-0337 branch, name no | merge-into-0399 | none → Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0346 | Present-NPC portrayal text names unmet actors in the react prompt | merge-into-0340 | none → R2 | One leak family: fog and unmet actors. |
| 0349 | Scripted-DM rehearsal: Intent path coverage and fresh-stack rule | owner-closes | R1 | PR #222 merged; 4 criteria remain. |
| 0352 | Strip invented params keys on dm.interpret and dm.companion bodies | merge-into-0399 | R1 → Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0353 | Show params strips on the web debug page | merge-into-0399 | R1 → Later | Trigger-gated maybe; the register keeps the trigger under D12. |
| 0357 | Narration says monsters are dead when the ledger shows them alive | owner-closes | R1 | PR #235 merged; the 2026-12-08 run shows the defect again (TASK-0384). Absorbs 0384. |
| 0360 | Add kimi tier to .claude/model-tiers.json (D24 prerequisite) | close-merged | none → R1 | PR #199, merged 2026-11-27. |
| 0361 | Replace non-existent opus fallback in .claude/model-tiers.json (D25 follow-up) | close-merged | none → R1 | PR #203, merged 2026-11-27. |
| 0364 | Ray of Frost speed-reduction rider | keep | R3 |  |
| 0365 | Enforce merge-commit-only in merge-queue doctrine (decision D27, INF-75) | close-merged | none → R1 | PR #228, merged 2026-11-29. |
| 0366 | bench/load integration tests fail on a DinD agent stack (non-loopback DB host) | re-home | none → R1 | Agent CI runs hit it now. |
| 0367 | Strict script brittle when a second seat is connected (act-rush fails at inter | merge-into-0381 | none → R1 | Scripted-DM harness defect from the same rehearsal. |
| 0368 | dm.companion logs errorKind config under DM_FAKE_SCRIPT | merge-into-0381 | none → R1 | Scripted-DM harness defect from the same rehearsal. |
| 0369 | Narrow dnd5e-engine wiki note sources: one owning note per cross-cutting file  | owner-closes | none → R1 | PR #238 merged; owner closes. |
| 0370 | gates.yml: diff-scoped wiki-freshness + push:main report-only backstop (decisi | close-merged | none → R1 | PR #236, merged 2026-11-29. |
| 0371 | Doctrine: main wiki-staleness budget (end of wave, 24h ceiling) and main-stale | close-merged | none → R1 | PR #230, merged 2026-11-29. |
| 0372 | Polish intent pill wording and labels (T116 minor findings, spec 091 part 2) | re-home | none → RP | Web-only wording polish. |
| 0374 | Spec 135 T008a: reaction park/resume server half (server clock decides timeout | keep | R1 |  |
| 0375 | Spec 135 T008b: opportunity-attack offer hook, including Unarmed Strike for we | keep (absorbs) | R1 | Absorbs 0326. |
| 0376 | Web operator Stop button (spec 128 FR-004 follow-up; POST /dm/sessions/:id/sto | keep | R1 |  |
| 0377 | R1 run-through scenario prep: Scenario A checklist, Scenario B seed/script/che | close-merged | R1 | PR #240, merged 2026-11-30; all criteria ticked. |
| 0378 | R1 run-through automation: Playwright UI-row driver (Part 2) and provider-mode | close-merged | none → R1 | PR #241, merged 2026-12-08; all criteria ticked. |
| 0379 | Composer Send silently fails on plain-HTTP non-localhost origins (crypto.rando | re-home | none → RP | Web-only composer defect. |
| 0380 | Playtest auditor: structured output and a correct dice-lines check | re-home | none → R1 | The auditor verdict gates CP-7. Absorbs 0385. |
| 0381 | Playtest harness: worker log, several human seats and per-turn combat scripts | re-home | none → R1 | The R1 run-through needs it. Absorbs 0367, 0368, 0386. |
| 0383 | DM latency over R1 targets on a Sonnet-level routed model: first narration p50 | re-home | none → R1 | R1 exit criteria 1 and 2. |
| 0384 | Narration declares foes dead that the ledger never recorded (R1 Scenario A, 4  | merge-into-0357 | none → R1 | Same defect, seen again on 2026-12-08 after the spec 129 fix merged. |
| 0385 | Auditor dice-lines check reports 'expected N, found N' differences (likely fal | merge-into-0380 | none → R1 | Both are auditor check defects from the same run. |
| 0386 | Playtest scenario schema cannot script per-turn combat moves (off-turn /attack | merge-into-0381 | none → R1 | Harness scriptability gap from the same run. |
| 0387 | Narration ends on a generic turn prompt (auditor end-on-demand warn) in R1 Sce | re-home | none → R1 | R1 narration finding. |
| 0388 | Flaky: companion-turn-intents.integration 'companion killing blow ends the fig | close-merged | none → R1 | PR #243, merged 2026-12-10. |
| 0390 | SRD Cover table: Three-Quarters row split in two | merge-into-0392 | none → RP | The Cover table renders right only when both land. |
| 0391 | Entity links for spells, conditions, actions, rules and items | re-home | none → RP | Design-system follow-up from TASK-0389. |
| 0392 | Structured table and stat-block rendering of passage text, with the SRD Cover  | re-home | none → RP | Design-system follow-up from TASK-0389. Absorbs 0390. |
| 0393 | Roll rows v2: why grid with a rule citation, rendered from Intent facts by one | re-home | none → RP | Design-system follow-up from TASK-0389. Absorbs 0330, 0331, 0332. |
| 0396 | Board rework 2026-12: merge, defer and re-ladder the open cards (amends D21) | new | R1 | Created by this rework. |
| 0397 | Design round: UI and UX review of the hosted app, with prototype proposals | re-home | none → RP | The design round opens the polish pass. |
| 0398 | R1 gate watch list: seven revisit triggers to check at CP-7 | new | R1 | Created by this rework. |
| 0399 | Trigger register: deferred maybes, each with a named trigger | new | Later | Created by this rework. |

## 6. Undo

Restore a merged card with `backlog task restore TASK-n`. Then remove its criterion from the survivor. Each step of the rework is one commit on the branch, so `git revert` undoes a whole step.
