# Plan — spec 139

Constitution check: tests and tooling only; no game-state or engine change, so the principles on
rules and the log do not apply. The script rides the existing strict fake gateway.

1. Script: reuse the b2 scene-start and rush calls, then one `dm.narrate` per typed Intent. Dice
   are `[20, 1×6]` for initiative (Tamsin first), then `15, 4` for the one attack, then 4s for the
   monster turns the `/end` triggers (valid on d6 and d20).
2. Order matters: `/attack` before `/move #camp-post`, because the move leaves melee reach
   (`OUT_OF_REACH`).
3. Test `apps/server/test/dm/r1-intent-reed-camp.integration.test.ts` loads the shipped JSON, so
   a script edit that breaks the path fails CI.
4. SKILL.md section 3 and `local-table.mjs` header and commands.
