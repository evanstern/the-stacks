# R1 Fast Table (EP-1 / TASK-0258, m-10) — sweep runbook, second pass (2026-11-29)

Continues `docs/design/r1-fast-table-runbook.md` (2026-11-08 runbook, sign-offs, F1–F5 rulings, execution log — untouched audit trail).

**Status:** signed-off (CTO, 2026-11-29, INF-51)
> Ruling: "Lanes, owners, sonnet tier and specs 128–142 approved; OUT list approved with the 0311 tripwire; 0278 is not gated on 0272 Done — the 0278 run closes 0272."

CTO amendments: (A1) separate file, pointer in old runbook. (A2) Lane 4 starts when Lanes 1–3 merged and TASK-0101 hosted steps done; TASK-0272 is NOT a gate (work merged in PR #167; its AC#3 ticks at the TASK-0278 run; PM closes 0272 then TASK-0258 from that report). (A3) TASK-0311 tripwire: if any sweep task ships a migration on the jobs table (watch TASK-0351), fold 0311 into that PR. TASK-0357 may start now.

Orchestrator: Project Manager. Direction: `docs/design/replan-2026-11/`, TASK-0258 exit criteria. Plan of record = Backlog board; this file = ordering, doctrine, log.

## State (main @ 4ae8e926)
- All 21 cards below are To Do. Spec dirs up to `specs/127` exist on main; allocation starts at **128** (re-check vs `origin/main` at each claim).
- TASK-0272 work is merged (PR #167); only AC#3 open, checked by the 0278 run. Not a gate (see A2).
- Tiers (`.claude/model-tiers.json`): default **sonnet = cc/claude-sonnet-5-5[1m]** for every task. No opus/kimi. Dispatch lines `Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=<from transcript>` per dispatch. `tiers.mjs --check` to be run before first dispatch.
- Merge-drift gate (`scripts/check-merge-drift.mjs`): **absent** (probed) → raw git: fetch + `--ff-only`, spec-number check against `origin/main`.

## Triage of Revisit / doctrine cards
| Card | Call | Reason |
|---|---|---|
| TASK-0352 | OUT (defer) | Revisit; trigger (a real dm.interpret/companion invented-key failure) not observed; not an exit criterion. |
| TASK-0353 | OUT (defer) | Low; debug-page display only; no exit criterion. |
| TASK-0330 | OUT (conditional) | Trigger = CP-7/0278 playtest shows `why` arriving late. Re-open from the 0278 report if so. |
| TASK-0311 | OUT (conditional) | Stage-value cosmetics; folded into the TASK-0351 PR (or any sweep PR) if it ships a jobs-table migration (A3); else deferred. |
| TASK-0130 | OUT (descope) | Marked droppable; doctrine rewrite; no exit metric moves. Descope with recorded reason at close. |
| TASK-0309 | IN (tail, droppable) | Low playtest bug, one-AC fix in narration slot rules; cheap. |
| TASK-0101 | IN | Hosted-dev AI + embeddings needed for the latency exit metrics. |
In: 16 cards + TASK-0278. Out: 5 (0352, 0353, 0330, 0311, 0130).

## Lanes (develop parallel, merge serially, smallest first within a hotspot)
Owners per ws label. Spec numbers provisional.

**Lane 1 — bugs that break the demo (parallel; distinct footprints)**
- TASK-0354 encounter never ends when party down — Rules Engine — spec 128. Also covers "end / resume / drop fled combatant" criterion; PM to confirm coverage against card ACs at spec time.
- TASK-0357 narration says monsters dead vs ledger — AI/DM — spec 129. May start now (CTO).
- TASK-0345 failed commit/intent/ruling turns silent — AI/DM — spec 130 (shares `apps/server/src/dm/` with 0357: same sub-lane, 0345 merges first).
- TASK-0356 auditor dice-lines ordering — QA (tooling) — spec 131.
- TASK-0309 clarify either-or — AI/DM — spec 132 (tail of lane, droppable).

**Lane 2 — features, web (serial inside lane: shared `apps/web` composer/table files)**
- TASK-0329 Intent pills (spec 091 part 2; amends existing spec dir, **no new number** — plan/tasks addendum) — Frontend. Contract first: unblocks 0275/0277.
- TASK-0275 combat turn UX — Frontend — spec 133 (after 0329).
- TASK-0277 targeting, life state, zone chips — Frontend — spec 134 (after 0329; merges after 0275).
- TASK-0276 reactions and roll requests — Frontend + server touch — spec 135 (depends only on done TASK-0247; may develop parallel, merges last).

**Lane 3 — tests/harness (parallel with Lane 2; test-only footprints)**
- TASK-0310 (end_turn ai:dm), TASK-0322 (melee-only fixture), TASK-0328 (NPC pull-in integration) — Rules Engine — specs 136–138.
- TASK-0349 scripted-DM rehearsal Intent coverage — QA — spec 139. TASK-0351 keep failing model replies — QA — spec 140 (watch: a jobs-table migration triggers A3).

**Lane 0 (ops, parallel from start) — TASK-0101** — Ops — spec 141. Every vm-104 command = Evan approval card naming exact text; secrets set by Evan. Compose edits go by PR; AC#1/#3/#4/#5 need the hosted steps.

**Lane 4 — exit gate (last; blocked on Lanes 1–3 merged AND TASK-0101 hosted steps done)**
- TASK-0278 R1 playtest scenario + latency metrics — QA — spec 142. Hosted run on vm-104 → Evan approval card with exact command; paid-run ceiling stated on the card.
- Then QA reports metrics vs thresholds; PM closes TASK-0272, then TASK-0258.

## Per-PR gates
`pnpm ci:check`; wiki freshness (`/grounding-wiki:wiki-update` when pinned sources touched); `tiers.mjs --check`; spec-bridge gate; `check-spec-scope`, `check-boundaries`. Dispatch evidence on card before merge. Pushes/PRs/merges via GitHub connector only (rule 13) — put in every dispatch brief.

## Per-task artifacts before PR
- [ ] `specs/NNN-*/{spec,plan,tasks}.md` real; card linked via spec-bridge (claim flip rides branch's first commit).
- [ ] `Dispatch:` line(s) on card; tier sonnet unless CTO-signed escalation.
- [ ] Gates green; `.merged` verified; `spec-bridge sync` is the only route to Done.

## Concurrency hotspots
`apps/server/src/dm/` (0357/0345/0309), `apps/web` composer/table (0329/0275/0277/0276), `packages/planner` & intent-runner tests (0310/0322/0328), `docs/wiki` pins. Merge smallest first; one merge per re-ground cycle in a hotspot.

## Checkpoints
CTO: any opus escalation. Evan: every vm-104 command (0101, 0278), paid-run spend ceiling.

## Done means
Every in-scope card Done via spec-bridge sync or descoped with reason (5 above); 0278 metrics reported against: p95 Intent→fact-rows <1 s, p50 first narration token <10 s, 4v4 round <60 s, 0 regenerate fallbacks, attempt-1 schema failures <1%, encounter end/resume/drop-fled, N-13 auditor pass; TASK-0272 and TASK-0258 closed; no stale worktrees.

## Execution log
| Task | Child issue | PR | Merge sha | Date |
|---|---|---|---|---|
