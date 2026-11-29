# Tasks — spec 128

## Phase 1 — Engine and Director (FR-001..FR-003)

- [x] T001 `partyDown` in sides.ts, exported, with unit tests
- [x] T002 directorClosing ends the encounter when the party is down
- [x] T003 Integration replay test for the party-down state

## Phase 2 — Operator stop (FR-004)

- [x] T004 `cancelDmJobs` and `POST /dm/sessions/:sessionId/stop`, with tests

## Phase 3 — Gates and docs (FR-005)

- [x] T005 `pnpm ci:check` green; wiki re-pinned

## Phase 4 — Resume and drop-fled (FR-006, FR-007)

- [ ] T006 Regression: resume after party-down does not restart the loop
- [ ] T007 Confirm fled-combatant coverage still green on merged main
