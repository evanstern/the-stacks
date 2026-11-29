# Plan — spec 131
Constitution check: tooling/narration row order only; no game state or rules change.
1. `fact-sheet.ts` `renderRows`: move the `settled` loop above the `npcTurn` push.
2. Add a test in `test/dm/fact-sheet.test.ts` with settled + npcTurn rows, asserting settled first (matches ledger seq order).
3. `pnpm ci:check`; re-pin wiki if `fact-sheet.ts` is pinned.
