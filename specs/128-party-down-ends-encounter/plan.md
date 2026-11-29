# Plan — spec 128

Constitution check: no contract change (Intent v1 untouched); the rule is code-owned in the engine
and Director, matching spec 099's code-owned end.

1. Engine: `partyDown` in `sides.ts` + export + tests in `sides.test.ts`.
2. Server: `directorClosing` branch after the `encounterOver` branch; replace the OQ-6 comment.
3. Server: `cancelDmJobs(db, sessionId)` in `apps/server/src/dm/jobs.ts` and the operator route.
4. Tests: party-down replay in `encounter-auto-end.integration.test.ts` and `npc-turn-intents.integration.test.ts`; `stop-route.integration.test.ts`.
5. `pnpm ci:check`, wiki re-pin, tiers.mjs --check, bridge gate.

6. Phase 4 (FR-006, FR-007): resume regression in `encounter-resume.integration.test.ts` (needs the test database; not run in the authoring sandbox) and a green re-run of the fled-combatant tests.
