# Plan
`apps/server/src/dm/worker.ts`: replace the talk-only `submitReadFailureNotice` block with `readNotice(job)` gated by `PUBLIC_NOTICE_TRIGGERS`; call it after `notice()` on the presence, seed and node-failure exits. Test: `apps/server/test/dm/failed-turn-notice.integration.test.ts` (one per trigger, plus no-duplicate assertion).
