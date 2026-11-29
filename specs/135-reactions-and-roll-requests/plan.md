# Plan: Reactions and roll requests (spec 135, TASK-0276)

Phases run in order, one sonnet dispatch each, each ends `pnpm ci:check` green.

1. **Contract (blocked on OQ-1 CTO ruling).** session-model events `reaction.offered`,
   `reaction.answered`, `reaction.extended`; `reactions` projection owner-only; gate owner check for
   answers and roll requests. Platform/Backend reviews.
2. **Stream kinds.** Extend `stream.ts` with `reaction` and `rollRequest` items (category rules,
   pinned while open for the addressee); derive roll requests from `needs_ruling` intents.
3. **Rows.** `components/reaction-row.tsx` (countdown, Extend, Take/Let go, timeout = let go) and
   `components/roll-request-row.tsx`; wire into `transcript.tsx`. Policy control (ask/auto/off).
4. **Server park/resume** (Platform/Backend): OA offer parks the turn until answer or `expiresAt`.
5. **Wiki + gates**: re-pin `chat-ui`, `play-route`, `ws-protocol`; run ci:check, wiki freshness,
   `tiers.mjs --check`, bridge gate.

Phase 2 and 3 can build on fixture data before phase 1 lands.
