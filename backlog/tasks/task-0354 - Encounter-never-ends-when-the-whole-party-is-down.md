---
id: TASK-0354
title: Encounter never ends when the whole party is down
status: Done
assignee:
  - '@rules-engine'
created_date: '2026-11-15T13:36:00Z'
updated_date: '2026-11-30T00:00:19Z'
labels:
  - bug
  - ws:engine
milestone: m-10
dependencies: []
priority: high
ordinal: 338000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-0338 retest (2026-11-15, session 6031b671, vm-104 at 058f831c). By round 3 all three PCs were at 0 HP: Kestrel and Odo dead, Tamsin stable. The encounter did not end. The AI DM kept passing monster turns with an empty narrate call, about one every 6 s, for over an hour and through 500+ rounds, until an operator stopped the jobs in the DB (C9). Cost about $8 of the $15 ceiling. /pause returned DM_SEAT_REQUIRED, and no seat could take the DM, so the app offered no way to stop the loop.

Spec: specs/128-party-down-ends-encounter
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 When no PC can act (all dead, dying, stable or unconscious), the encounter ends in code with a reason, and no further monster turns are queued.
- [x] #2 A test replays the party-down state and asserts that encounter.ended lands and no turn job follows.
- [x] #3 The operator can stop a runaway AI-DM session from the app without a DB write.
- [x] #4 Spec phase: Phase 1 — Engine and Director (FR-001..FR-003)
- [x] #5 Spec phase: Phase 2 — Operator stop (FR-004)
- [x] #6 Spec phase: Phase 3 — Gates and docs (FR-005)
- [x] #7 Drop fled combatant: a fled or departed combatant does not block the end check and gets no turn; covered by fled-combatant.integration.test.ts and resolve.integration.test.ts
- [x] #8 Resume: after a party-down end, a later turn decision on the ended encounter resumes it only when an eligible monster remains and a party member is alive; covered by encounter-resume.integration.test.ts (party-down regression, T006)
- [x] #9 Spec phase: Phase 4 — Resume and drop-fled (FR-006, FR-007)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Claimed 2026-11-29 by Rules Engine Engineer (INF-62). Spec: specs/128-party-down-ends-encounter. Gap flagged to PM: card ACs lack runbook's 'resume' and 'drop fled combatant' exit criteria. AC3 implemented as operator route (no Intent v1 change).

2026-11-29 (INF-62): T006 written (encounter-resume.integration.test.ts); it found a monster-only resume order in directorOpening, fixed in resolve.ts. Evidence: resume, fled-combatant, auto-end, npc-turn-intents, stop-route, resolve, mid-fight-arrival integration tests 72/72 pass against the worktree test DB. Full ci:check: 1925 pass, 3 fail in test/bench/load*.integration.test.ts (load DB host 'dind' is not loopback), failing identically on a clean origin/main, so not from this change; DoD #1 stays open until the PR check job is green on CI.

spec-bridge sync: Phase 1 — Engine and Director (FR-001..FR-003): 3/3 · Phase 2 — Operator stop (FR-004): 1/1 · Phase 3 — Gates and docs (FR-005): 1/1 · Phase 4 — Resume and drop-fled (FR-006, FR-007): 2/2 — status In Progress → Done
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T05:59:03Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m]

Implemented directly by the lead on Sonnet (no sub-dispatch); model id read from the run banner.

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Phase 1 — Engine and Director (FR-001..FR-003): 3/3 · Phase 2 — Operator stop (FR-004): 1/1 · Phase 3 — Gates and docs (FR-005): 1/1 · Phase 4 — Resume and drop-fled (FR-006, FR-007): 2/2). Derived Done by spec-bridge sync.
<!-- SECTION:FINAL_SUMMARY:END -->
