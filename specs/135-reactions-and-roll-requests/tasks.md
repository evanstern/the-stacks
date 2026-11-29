# Tasks: Reactions and roll requests (spec 135, TASK-0276)

## Phase 1: Contract
- [x] T001 [US1] CTO ruling on OQ-1 recorded on the card; session-model reaction events and owner-only projection
- [x] T002 [US3] Gate: only the `roll.combatantId` owner may answer a roll request

## Phase 2: Stream kinds
- [x] T003 [US1] `StreamItem` `reaction` and `rollRequest` kinds, pinned for the addressee (stream.ts)
- [x] T004 [US1] Tests: other viewers get no reaction item (AC1)

## Phase 3: Rows
- [x] T005 [US2] Reaction row: countdown, Extend per user, timeout = let it go (AC2)
- [x] T006 [US3] Roll-request row, answer control for the addressee only (AC3)
- [x] T007 [US4] Policy ask/auto/off per reaction

## Phase 4: Server
- [ ] T008 [US1] OA offer parks the turn; resume on answer or expiry (Platform/Backend)

## Phase 5: Close
- [x] T009 Wiki re-pin, `pnpm ci:check`, tiers check, bridge gate; Dispatch lines on the card
