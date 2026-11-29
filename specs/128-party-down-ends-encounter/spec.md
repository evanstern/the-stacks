# Spec 128 — A downed party ends the encounter (TASK-0354)

## Problem

TASK-0338 retest (2026-11-15, session 6031b671): all three PCs reached 0 HP (two dead, one stable).
The encounter never ended. The AI DM passed monster turns with an empty narrate call about every 6 s
for over an hour and 500+ rounds, until an operator cancelled the jobs in the DB. Cost about $8.
`/pause` is a DM-seat-only Intent (`packages/intent/src/kinds.ts`, `pause: rule("dm", …)`), so with no
DM seat it was refused `DM_SEAT_REQUIRED` and the app had no way to stop the loop.

Cause: `directorClosing` (`apps/server/src/dm/nodes/resolve.ts`) ends an encounter only when
`encounterOver` says no hostile stands. Spec 099 OQ-6 chose "a party wipe does not end it". With
the party down nothing ever acts but monsters, and each `npc-turn` queues the next.

## Requirements

- **FR-001 Party-down predicate.** Add a pure `partyDown(state)` to `packages/dnd5e-engine/src/sides.ts`
  (exported from the package): true when an encounter is active, at least one `party`-side combatant
  is in the order, and none has `lifeState` "conscious" (so dead, dying, stable and unconscious all
  count as down). Hostiles standing is irrelevant. Unit tests beside `encounterOver`.
- **FR-002 Code ends the fight.** In `directorClosing`, when the encounter is active and
  `partyDown`, call `endEncounter("The party is down.")` and set free mode, exactly as the
  no-foe branch does. The `encounter.ended` row carries the reason. No `npc-turn` job is queued
  after it (`nextJob` is null because the turn set free mode). Update the OQ-6 comment.
- **FR-003 Replay test.** A server integration test (pattern: `encounter-auto-end.integration.test.ts`)
  downs every PC with hostiles standing, runs the turn job, and asserts one `encounter.ended` row,
  free table mode, `projections().encounter === null`, and that the run returns no next job.
- **FR-004 Operator stop.** `POST /dm/sessions/:sessionId/stop` in `apps/server/src/routes/dm.ts`
  (operator role, like the sibling routes) cancels every queued or running DM job of the session
  and returns the count. No Intent contract change (decision-0030 stays frozen). A cancelled
  running job's fenced writes fail harmlessly. Integration test: seed a running and a queued job,
  call the route, assert both end and no job follows. Web UI control is a Frontend follow-up
  (child task), not part of this PR.
- **FR-005 Docs.** Re-pin `docs/wiki` notes whose sources change (`dnd5e-engine*`, DM runtime).

- **FR-006 Resume.** A `turn` decision on an ended encounter resumes it only when a monster is eligible (spec 099) and a party member is alive. `directorOpening` rolls nothing when no party member is alive: a monster-only order has no PC for `partyDown` to find and would restart the monster-turn loop. Regression in `encounter-resume.integration.test.ts`.
- **FR-007 Drop fled combatant.** A fled or departed combatant neither blocks the end check nor gets a turn. Existing coverage: `fled-combatant.integration.test.ts`, `resolve.integration.test.ts` ("fled active NPC ... downed party member still settles").

## Out of scope / flagged

- A `pause` for operators without a DM seat would need an Intent-contract change (CTO ruling).
