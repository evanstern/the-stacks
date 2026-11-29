# Plan — spec 129

Constitution check: no game state or doctrine touched (D22 Intent contract unchanged).
Cost and latency: none; both checks are deterministic string code, no model calls.

1. Move the gap, negation and passive-auxiliary logic from `lifeStateHits` into
   `lifeWordAttaches` in `narration-words.ts`.
2. `lifeStateHits` calls it. Behaviour is unchanged.
3. `checkLifeStates` finds each alias occurrence, then the next death or unconscious word, and
   asks `lifeWordAttaches`.
4. Tests in `test/playtest/checks.test.ts`; `pnpm ci:check`; wiki re-pin for pinned sources.
