---
id: decision-0044
title: >-
  D32 Spec 135 reactions: additive reaction.offered/answered/extended
  session-model events and owner-scoped reactions projection; OQ-2..OQ-5
  defaults confirmed (INF-96)
date: '2026-11-29T10:43:02Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
TASK-0276 (INF-94, spec 135 reactions and roll requests) needs session-model event kinds for an opportunity-attack offer. Session-model events are a frozen contract (constitution III; specs/028-session-model/contracts/session-events.md); rule 10 requires a CTO ruling. Spec 135 OQ-1..OQ-5 (branch INF-94-task-0276-reactions-and-roll-requests-spec-135, commit 40d96a7f) recommend defaults. Grounding: every event already carries a visibility field filtered per viewer by canSee (packages/session-model/src/visibility.ts); projections tolerate unknown types; trackers projection is the precedent for a folded per-session list.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
OQ-1 APPROVED as an additive, versioned amendment to the session-model contract:
- New events reaction.offered.v1 {reactionId, combatantId, actorUserId, reaction (e.g. opportunity_attack), trigger, expiresAt}, reaction.answered.v1 {reactionId, answer: take|let_go, by: owner|policy|timeout}, reaction.extended.v1 {reactionId, expiresAt}.
- All three are written with visibility = owning player's userId (DM sees via canSee, as for every hidden row). No new visibility mechanism. Non-owners receive no row, so their reactions projection is empty and nothing about the trigger leaks (FR-002).
- New projection field reactions: open + recently answered offers, folded like trackers. Existing event schemas are unchanged; no version bump to existing kinds.
- session-events.md and the catalog are amended in the same PR that adds the schemas; replay fixtures cover offer->answer, offer->extend->timeout, and non-owner projection empty.
OQ-2 CONFIRMED: the engine OA path emits the offer; the server resolve node parks the turn until an answer or expiresAt; timeout appends reaction.answered {answer: let_go, by: timeout} from the server clock only. Platform/Backend owns park/resume; Rules Engine owns the OA offer hook in dnd5e-engine. Park must survive reconnect (state rebuilt from the log).
OQ-3 CONFIRMED: extend +15 s per press, total offer window capped at 60 s from offer; only the owner may extend; server clamps, client value is advisory.
OQ-4 CONFIRMED: policy (ask|auto|off per reaction) stored per seat in session config, server side, not localStorage. auto/off answer immediately with by: policy and no visible row.
OQ-5 CONFIRMED: roll requests reuse the existing needs_ruling answer flow; add only the owner check (viewer seat owns roll.combatantId) in the gate, refusing others server side, plus the web row. No new event kind.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Spec 135 server half is unblocked: Platform/Backend (events, projection, park/resume, extend, owner gate) and Rules Engine (OA offer hook) can be carded and dispatched at sonnet tier. Web lane continues against fixtures. Contract amendment is additive, so existing replays stay valid. Wiki notes pinned to session-model sources must be re-pinned in the server PR.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Client-only pause (rejected: server authority, constitution III). Overloading needs_ruling for reactions (rejected: wrong owner and no timer semantics). Broadcast offers with client-side hiding (rejected: leaks hidden info).
<!-- SECTION:ALTERNATIVES:END -->
