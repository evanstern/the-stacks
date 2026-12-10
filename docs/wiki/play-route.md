---
name: play-route
description: The play route (TASK-0047, specs/030-play-route) - one shared TableView over live or fixture sources, pure modules, gate-request writes, DM approvals and ledger slide-outs, presence strip, the one composer, send router, read ring, confirm row, in-flight narration (spec 108), floor controls, turn banner, action bar and off-turn refusal (spec 133), turn order, table margin with life state and zone chips (spec 134), scene panels, Table mode and DM seat slide-outs.
kind: component
sources:
  - apps/web/app/routes/play.tsx
  - apps/web/app/routes/play-fixtures.tsx
  - apps/web/app/routes/play-fixture.tsx
  - apps/web/app/play/table-view.tsx
  - apps/web/app/play/source.ts
  - apps/web/app/play/use-live-table.ts
  - apps/web/app/play/viewer.ts
  - apps/web/app/play/use-fixture-table.ts
  - apps/web/app/play/view-model.ts
  - apps/web/app/play/authority.ts
  - apps/web/app/play/frames.ts
  - apps/web/app/play/reduce-frame.ts
  - apps/web/app/play/proposals.ts
  - apps/web/app/play/ledger-format.ts
  - apps/web/app/play/local-log.ts
  - apps/web/app/play/labels.ts
  - apps/web/app/play/presence.ts
  - apps/web/app/play/send.ts
  - apps/web/app/play/read-ring.ts
  - apps/web/app/play/table-mode.ts
  - apps/web/app/play/dm-seat.ts
  - apps/web/app/play/components/action-card.tsx
  - apps/web/app/play/components/composer.tsx
  - apps/web/app/play/life-state.ts
  - apps/web/app/play/glossary.ts
  - apps/web/app/play/components/intent-pill.tsx
  - apps/web/app/play/components/noun-text.tsx
  - apps/web/app/play/pill.ts
  - apps/web/app/play/components/transcript.tsx
  - apps/web/app/play/components/confirm-row.tsx
  - apps/web/app/play/components/confirm-editor.tsx
  - apps/web/app/play/components/read-ring.tsx
  - apps/web/app/play/components/presence-strip.tsx
  - apps/web/app/play/components/table-header.tsx
  - apps/web/app/play/components/floor-controls.tsx
  - apps/web/app/play/components/turn-order.tsx
  - apps/web/app/play/components/turn-banner.tsx
  - apps/web/app/play/components/action-bar.tsx
  - apps/web/app/play/components/margin.tsx
  - apps/web/app/play/components/mini-strip.tsx
  - apps/web/app/play/components/status-strip.tsx
  - apps/web/app/play/conditions.ts
  - apps/web/app/play/components/mode-badge.tsx
  - apps/web/app/play/components/commit-control.tsx
  - apps/web/app/play/components/table-mode-panel.tsx
  - apps/web/app/play/components/dm-seat-panel.tsx
verified_against: a3c2ae21c65360f59d82d1525ba9bc21ee9cba97
size_budget_exempt: spec 105 (TASK-0315) replaces the sign-off paragraph with the composer, send router, read ring and confirm row in the one play-route note; the note sat 806 chars over budget already and the table view does not split without a TASK of its own
---

# Play route

TASK-0047 (specs/030-play-route) replaces the M0 echo page at `play/:sessionId` with the
table: a transcript, one composer, action cards with a DM commit control and a Withdraw control, a table-mode badge, a
ledger slide-out, and a DM approvals slide-out. Everything lives in `apps/web/app/play/`;
`routes/play.tsx` is a thin wrapper. Routes are client-only (`clientLoader`, `HydrateFallback`, no server `loader`; [[react-router-app]]).

## One view, two sources

`play/table-view.tsx`'s `TableView({ source })` is the only view. A `TableSource`
(`play/source.ts`) carries the `viewer`, the `actor` id writes are recorded as, `events`,
`status`, `caughtUp`, `notice`, pending `proposals`, `presence` (the humans at the table, or
`null` when unknown) and `commands` (`sendTalk`,
`declareAction`, `sendIntent`, `accept`, `suggest`, `commit`, `withdraw`, `floor`, `changeScene`, `endEncounter`, `setTableMode`, `approve`, `reject`, `seatDm?` (TASK-0177, live operator sources only) and live-only `startScene`), `role` (the account role; absent on fixtures) and `sceneStart` (TASK-0167, specs/059: the operator's scene start state, fetched by `useLiveTable`; absent for a fixture or a non-operator). The view runs
`project(events, viewer)` from [[session-model]] and `toTableViewModel` (`view-model.ts`);
it holds only UI state (which panel is open). Two hooks build a source:

- **`useLiveTable(sessionId, user)`** (`use-live-table.ts`, used by `play.tsx`) wraps
  [[client-session-hook]]'s `useSession`. The viewer comes from `viewer.ts`'s
  `viewerFor(user, projections)`, re-derived as seat events arrive: a user holding the human DM
  seat views as `{ role: "dm" }`; every other user, operator included, views as a player with
  their own id. This matches the server's rule in `ws/registry.ts` (TASK-0045, TASK-0118). An
  operator reads DM-only data on the debug page ([[debug-view]], TASK-0117), not on `/play`.
  Nothing renders until the server sends the event back (no optimistic append).
- **`useFixtureTable(fixture, viewerKey, through, dmActor)`** (`use-fixture-table.ts`)
  replays a committed session-model fixture up to a step. Commands append to a page-local copy
  via `local-log.ts`'s `appendLocal` (seq = last + 1); the copy resets when the fixture, viewer
  or step changes.

## The Debug link

`play.tsx`'s `LiveTable` passes `TableView` a `debugHref` of `/play/<sessionId>/debug` only when
`user.role === "operator"`. `TableHeader` (`components/table-header.tsx`) then renders a "Debug"
anchor (new tab); the fixture routes pass none. The page is `play/:sessionId/debug` ([[debug-view]]).

## Narration in flight

Spec 108 (TASK-0298). `TableSource.narrationStream` carries the in-flight DM narration (`useSession`'s `stream`, [[client-session-hook]]; `null` in fixtures). `toTableViewModel` appends a `narration-stream` transcript item (`rows`, `prose`: restate, describe and ask joined) after the sorted transcript. `Transcript` renders it as a block with the words "The DM is narrating", the code rows first, then the prose, inside `aria-live="polite"` and `aria-busy="true"`, wrapped with `break-words`. It is inline, not a modal. When the settled `narration` row lands, the reducer clears the stream and the row replaces the block.

## Start scene

The operator's Start scene slide-out (TASK-0163, TASK-0167): the button gate, the poll and the notes are in [[scene-panels]].

## Scene panels

The Start scene and Change scene slide-outs are in [[scene-panels]]. `toTableViewModel` sets `sceneChange` only when `isDm`.

Table margin (TASK-0236, specs/090-table-margin). `table-view.tsx` puts the stream and `Margin` (`components/margin.tsx`, an `aside` named "Table state", hidden at the `narrow:` breakpoint) in one flex row: party vitals (`vitals` from `party.ts`, [[party-panel]]), the "Turn order" list in turn mode (otherwise "Not in combat.") conditions (`conditions.ts`), a "Life state" list and zone chips (spec 134, `life-state.ts`: `lifeRows` shows dead, down, stable or an HP word in words plus colour, with death-save slots for a downed character; `zoneChips` lists revealed, non-hidden zones and a click calls `draft("/move #<zoneId>")`). The turn-order strip no longer sits under the header ([[turn-floor]]). Between the stream and the composer, `MiniStrip` (only at `narrow:`: other members' HP and the first three in order) and `StatusStrip` (the viewer's character, HP, AC, conditions and whose turn it is) carry the same facts. All three hold no state. Spec 142: each margin section is a `stone` surface with a `section-heading` title, vitals and the strips use `font-mono tabular-nums`, `MiniStrip` and `StatusStrip` are themselves `stone` (no `border-t`/`bg-card`), and the margin `aside` has no border or background of its own. `TurnOrder` takes `embedded` (no `stone` of its own inside a stone section; [[turn-floor]]). The stream column in `table-view.tsx` has a 10 px (`gap-2.5`) gap.

Materials on the stream (spec 142, [[design-system]]). `Transcript` sets narration (`data-kind="narration"`), the in-flight narration block and an NPC `say` line (`TranscriptItem` `talk` gains `npcSay`, true when `view-model.ts` resolved an NPC; not for Ask-the-DM) on `parchment-fibre max-w-[68ch]`. IC prose and narration are `font-serif` (a player's IC line italic, an NPC line not), speaker names and rules lines `font-sans`. `noun-text.tsx` renders a monster noun as `EntityLink kind="monster"` (other kinds stay dotted-underline buttons), keeps a trailing possessive (`'s`, `’s`, bare `'` after s; `suffixLength`) inside the nowrap noun span, shows the expansion as a `stone end-caps` block with one line per fact, and takes `defaultOpen` (the /design specimen). The `reactions` prop is described below.

With a human DM, a check's roll approval re-proposes the same roll instead of narrating
(TASK-0168, found in the TASK-0159 live check).

The composer, ledger
  and proposal lists, `hiddenCount`, `isDm`. An action card carries `canWithdraw` (open, and the
  viewer is its declarer or the DM); a `withdrawn` card is closed and shows "Withdrawn". Floor controls, the turn-order strip and floor lines: [[turn-floor]].
  The composer view carries `speakers` (the viewer's characters, or "DM", then "You (out of character)"; no "The party" entry, contract C-7), `mentions`, `mode`, `active`, `dm`, `canSend` and `hint`. Transcript items add `aside`, `confirm` and `intent` kinds (below).
- `authority.ts` - `commitAuthorityFor` decides what the commit control shows. A DM viewer
  can always commit; a player goes through `commitAuthority` ([[proposal-gate]]), but `view-model.ts` shows the Commit control to a DM viewer only. The gate enforces; this only decides the display.
- Sign-off and comment UI is removed (spec 105): no `signoff.ts`, no Comment, Approve or Object controls. Only the DM keeps the Commit control; a player's commit goes through Enter (below).
- `frames.ts` - builds gate requests (`talkFrame`, `declareFrame`, `intentFrame`, `acceptFrame`, `suggestFrame`,
  `commitFrame`, `withdrawFrame`, `floorFrame`, `sceneFrame`, `encounterEndFrame` (a `mechanics` request), `tableModeFrame`, `dmSeatFrame`, `approveFrame`, `rejectFrame`), schema-validated,
  each with `GATE_REQUEST_VERSION`. `localEventOf` maps a frame to its catalog event for fixtures.
- `reduce-frame.ts` - `reduceFrame` folds each inbound frame into `FrameState` (`events`,
  `highestSeq` as a max, `caughtUp`, `notice`, `present`); a `presence` frame replaces `present`,
  and an unknown frame type is ignored.
- `presence.ts` - `presenceRows(present, projections)`: one row per user, marked `dm`, `player`
  or `observer`. The AI DM row shows whenever the seat is AI; a human DM seat holder is always
  listed, absent when not in `present`. A user who controls a party member is `player`, any other
  `observer`. A `null` list yields only the DM row. See [[presence]].
- `proposals.ts` - `selectPendingProposals` lists pending `proposal.*` rows for a DM viewer,
  oldest first; a player always gets `[]`. Each `PendingProposalView` carries `policy` (`ask` or
  `suggest`) from the `proposal.created` row. An `intent` proposal shows its kind and `toText` text ([[intent-contract]]).
- `ledger-format.ts` formats roll, outcome and change rows (`Reaction: `); `labels.ts` names, with `KIND_LABEL` and `kindLabel` for intent kinds. `detailsOf` in `proposals.ts` renders real rows for each proposal kind.

**The table stream** (spec 091, TASK-0247). `play/stream.ts`'s `streamItems` merges the transcript, ledger roll rows and the scene into one "Table stream" `role=log`. It builds roll rows from ledger rows, and it emits each rules line (DM ruling, Difficulty, `why`, refusal, `State:`) from a settled `ai:dm` narration as its own Rules-category item, placed after the prose. `play/narration-rows.ts` splits narration into prose and dialogue segments, hides the dice and change lines and treats a `Deed: ` line (spec 111) as a rules line like `State:` and `why` rows, and strips the period the server restate puts after a closing quote. Filter chips "All", "In character", "Table talk" and "Rules" each show one category. `components/` holds the roll row, the room block and the filter chips; dialogue renders as rows, the column is 1024 px, and the streaming block carries `aria-busy` with no `aria-live`. `view-model.ts` names an `npc_say` row from `scene.cast`, falling back to the NPC id.

Reactions and roll requests (spec 135, TASK-0276). `streamItems` adds two Rules-category kinds: `reaction` (only for the owning player, from the `reactions` projection, pinned while open) and `rollRequest` (from a `needs_ruling` intent with `request.roll`; every viewer gets the line, pinned only when `canAnswer`). `components/reaction-row.tsx` shows the trigger, "Take it", "Let it go", a countdown and "Extend +15s" (capped at 60 s from the offer, `reactions.ts`); a client timeout sends let-go as a hint and the server clock decides. `components/roll-request-row.tsx` shows the answer button only to the addressee. `ReactionPolicyControl` is an ask/auto/off radio group; `TableView` takes an optional `reactions` prop (commands, policy, callbacks) and no route passes it yet, because the server park, answer and extend transport is a later task. Nothing is stored in the browser.

## The one composer

`components/composer.tsx` is one composer with one Send (TASK-0315, specs/105-one-composer-web). A Speaker listbox and a Mention listbox are inline, not modals. `send.ts`'s `routeSend` parses each line with the intent grammar (every slash verb) and sends an `intent` request through `intentFrame`: `commit` is `declared` in free mode and `confirmed` in turn mode. In turn mode the active player's plain prose sends `action.declare` then `action.commit` back to back, under the hint "Enter commits your turn". A parse refusal sends nothing. Off turn (spec 133, TASK-0275), `routeSend` also refuses a non-DM player's deed, check, combat, movement or turn-control line with "It is not your turn." (reactions, speech and out-of-character lines pass; the gate's `NOT_YOUR_TURN` stays the authority). Fixture mode appends carrier rows only (`local-log.ts`: `localIntentEvents`, `localAcceptEvents`).

Intent pills (TASK-0329, spec 091 part 2). `pill.ts`'s `pillOf` parses the line at commit `draft` and `components/intent-pill.tsx` shows it in an always-mounted `role="status"` region named "Intent preview", with PARSE_* wording from `labels.ts` on a refusal. The composer has one shared listbox for `/` verbs, `@` and Tab; `/?` or `?` on an empty line toggles help; an unknown `/word` is refused inline. Focus returns to the input after a keyboard pick or Escape. A sent line stays read-only (`pending`) until its id echoes in `p.intents` or `p.actions`. `@` completions in that listbox sort by distance band from the viewer's combatant (`bandsFrom`: engaged, near, far, out; alphabetical when there is no placement), carry the HP word, and mark "out of reach" without hiding the target (spec 134, `glossary.ts`). The composer exposes `ComposerHandle.draft(seed: Intent | string)`; `TableView` owns the one `draft` function, which `components/noun-text.tsx` (glossary names as buttons with inline expansions and "Talk to"/"Attack" stubs) and the room block's way buttons call. A draft sends nothing.

`read-ring.ts`'s `readIndicator` is hidden for 2 s, then an 8-segment ring, then "The DM is reading the table…" from the `read` marker, capped at 30 s from the marker's `ts` (`markerTs`). It is hidden in turn mode, under a human seat and for a DM viewer. While Thinking, Send becomes an interrupt strip in a `<fieldset>` (`components/read-ring.tsx`).

`components/transcript.tsx` adds the chips "Asks the DM" (an `ask_dm` line), "DM aside" and "Table talk". The `confirm` item renders `components/confirm-row.tsx`: each line has "👍 Yes" and "Not quite" (focuses the composer) or one of "Waiting on ...", "Confirmed" and "Superseded". The human DM gets "Confirm as action..." (`components/confirm-editor.tsx`, sends `action.suggest`) on a player's say line, and a Confirm control on a declared deed (kind `intent`).

## Turn banner and action bar

Spec 133 (TASK-0275). In turn mode with an encounter, `toTableViewModel` adds `banner` (round, active label, Action and Bonus pips) and, only on the viewer's own turn, `actionBar` (the verbs legal now). Pips read `engine.encounter.economy` (spec 117) structurally, since web does not import the engine; a record for another combatant or round reads as unspent. The bar drops the Action verbs once the Action is spent and always keeps Move and End turn. `components/turn-banner.tsx` sits above the mini strip; `components/action-bar.tsx` sits above the composer and its buttons call the one `draft` function: nothing is sent on click.

## DM seat

TASK-0177 (specs/062). An operator-only "DM seat" header button opens `components/dm-seat-panel.tsx`'s
`DmSeatPanel` slide-out. `dm-seat.ts`'s `dmSeatView` gives the holder, the candidates (present users with
no party member), `canReturn` and `pendingCount`. `commands.seatDm` sends `dmSeatFrame` ([[proposal-gate]]).
`viewer.ts`'s `shouldResync` fires once when this user gains the seat; `useLiveTable` then calls `resync()`
([[client-session-hook]]).

## Presence strip

`TableView` derives rows with `presenceRows` and passes them to `TableHeader`, which renders
`components/presence-strip.tsx`: a list labelled "At the table" with one chip per row, role text
(DM, Player or Observer) and a dimmed "absent" mark. It renders nothing with no rows.
`useLiveTable` takes `presence` from `useSession`; `useFixtureTable` uses `fixturePresence`. The
strip is inline, not a panel.

## Live writes and refusals

Live writes are [[proposal-gate]] requests sent over [[ws-protocol]]'s `send` frame:
`eventType` is the request kind (`talk`, `action.declare`, `intent`, `action.accept`, `action.suggest`, `action.commit`,
`action.withdraw`, `floor`, `scene`, `mechanics`, `table-mode`, `dm.seat`, `proposal.approve`, `proposal.reject`) and `payload` is the request without its `kind`.
`useSession.sendEvent` adds only permitted fields (never actor, seq or ts). A refusal arrives
as the error frame; `reduceFrame` stores `message (code)` in `notice`, which the composer shows
inline. `refusalLabel` in `labels.ts` words the floor codes and `CONFLICT` ("Send it again.");
any other code shows the server message. A refusal does not close the socket.

## Surfaces

Proposals made by the AI DM ([[dm-runtime]]) appear in the same approvals list for the human DM. The ledger, [[party-panel]] and DM approvals open in `components/panel.tsx`'s `Panel` ([[chat-ui]]);
the project uses no modals. The approvals panel mounts only for the DM. A `suggest` row
(TASK-0100, specs/047) shows a Suggestion label and a Dismiss button, never Approve: Dismiss sends
`proposal.reject`, because the gate refuses Approve on a suggestion. An `ask` row keeps Approve and Reject; that includes `scene-presence` (policy `ask`), whose details are Actor, Reason, New value (from `REASON_TO_PRESENCE`) and Visibility `Everyone`.

## Fixture routes

`play/fixtures` (`play-fixtures.tsx`) lists fixtures; `play/fixtures/:fixtureName`
(`play-fixture.tsx`) renders one through `TableView` with a viewer and step toolbar. Both render
`OperatorOnly` for non-operators; `routes/table.tsx` links to them for operators only. The landing lists your tables (TASK-0175).

## Tests

Markup tests in `apps/web/test/play/` cover the pure modules and `TableView`.
