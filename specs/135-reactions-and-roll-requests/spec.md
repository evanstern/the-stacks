# Feature Specification: Reactions and roll requests

**Feature Branch**: `INF-94-task-0276-reactions-and-roll-requests-spec-135`
**Created**: 2026-11-29
**Status**: Draft. R1 Fast Table, Lane 2, merges last.
**Input**: TASK-0276 (absorbs TASK-0218). Spec 091 OQ-A11 (C-AMD 2026-11-13, "Approve all"): the
rows are `StreamItem` kinds in category Rules, pinned for the addressed player (091 FR-010).

## Background

- The stream (`apps/web/app/play/stream.ts`) has kinds `transcript | room | roll | rules`. Confirm
  rows ride `transcript` and are pinned when `canAccept`.
- A roll request already exists as data: an `IntentView` with `status: "needs_ruling"` carries a
  `RulingRequest` whose `roll.combatantId` names the roller (`packages/planner/src/types.ts`).
- A reaction has engine state only (`reactionsSpent`, spec 079). Nothing pauses the turn and
  nothing offers an opportunity attack to its player; the engine decides it itself.

## User stories

1. **US1 (P1)** As a player, when my character can take an opportunity attack, I see an inline
   reaction row, and only I see it. The turn waits for my answer.
2. **US2 (P1)** As a player I can answer Take it / Let it go, or let the timer run out, which means
   "let it go". I can extend my own timer.
3. **US3 (P1)** As a player I see a roll request addressed to my character and can answer it.
   Others see no answer control.
4. **US4 (P2)** I set a policy per reaction: Ask, Auto, Off.

## Requirements

- **FR-001** `StreamItem` gains `{kind: "reaction"}` and `{kind: "rollRequest"}`, category `rules`,
  `pinned: true` for the addressed viewer while open (shows under every chip, 091 FR-010).
- **FR-002** A reaction row renders only for the owner of the reacting combatant. Viewers get no
  row, no placeholder text that leaks the trigger.
- **FR-003** The row shows the trigger, Take it / Let it go, a countdown, and an Extend control.
  Extend is per user and adds a fixed step up to a cap. Timeout resolves as "let it go".
- **FR-004** Reaction policy per reaction: `ask` (default), `auto`, `off`. `auto` answers yes,
  `off` answers no, with no row.
- **FR-005** A roll-request row shows for every viewer as a rules line, with the answer control
  only when the viewer's seat owns `roll.combatantId`. Anyone else's answer is refused server side.
- **FR-006** Every surface works at 1280 px and 390 px, no modals, Daylight tokens only, roles and
  accessible names tested (091 UI rules).

## Acceptance (card)

- AC1: an OA trigger pauses the turn and shows the row to that player only (FR-001..003).
- AC2: timeout defaults to "let it go"; the timer extends per user (FR-003).
- AC3: only the addressed player can answer a roll request (FR-005).

## Rulings (CTO, decision-0044 / D32, INF-96, 2026-11-29)

OQ-1 approved as an additive, versioned session-model amendment: `reaction.offered.v1`
{reactionId, combatantId, actorUserId, reaction, trigger, expiresAt}, `reaction.answered.v1`
{answer: take|let_go, by: owner|policy|timeout}, `reaction.extended.v1` {expiresAt}. Visibility is
the owner's userId via the existing `canSee`. A `reactions` projection, like `trackers`, is empty
for non-owners. The PR amends `session-events.md` and adds replay fixtures (offer, answer; offer,
extend, timeout; non-owner empty). OQ-2..OQ-5 take the recommended defaults below, with the server
clock deciding timeout and a parked turn surviving reconnect. Platform/Backend owns park/resume;
Rules Engine owns the OA offer hook.

## Open questions (resolved by the ruling above; kept for the record)

- **OQ-1 Reaction offer event.** No `reaction.offered` / `reaction.answered` row exists. Adding
  session-model event kinds touches a frozen contract: needs a CTO ruling (rule 10). Recommended:
  two new rows in session-model with `actorId`, `trigger`, `expiresAt`, answered by the owner only,
  folded into a `reactions` projection that is empty for non-owners (like `trackers`).
- **OQ-2 Pause semantics.** Recommended: the engine's OA path emits the offer and the resolve node
  parks until answered or `expiresAt`; Platform/Backend owns the server half (Paperclip comment to
  Platform/Backend, rule 11).
- **OQ-3 Extend step.** Recommended 15 s per press, cap 60 s total, client sends `reaction.extend`
  that moves `expiresAt` for the owner.
- **OQ-4 Policy storage.** Recommended: per seat, in session config, not `localStorage`.
- **OQ-5 Roll-request answer path.** Recommended: reuse the existing `needs_ruling` answer flow;
  add only the owner check in the gate and the web row.

## Scope split

Web (this lane): stream kinds, rows, countdown, policy UI, tests against fixtures. Server
(Platform/Backend, after OQ-1): events, projection, park/resume, extend, owner gate.
