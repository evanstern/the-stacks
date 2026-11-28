# Implementation Plan: Spell roll riders

**Spec**: `specs/126-spell-roll-riders-guiding-bolt-shocking-grasp/spec.md` | **Card**: TASK-0229

## Design
- `schema/state.ts`: new `AssistSchema` kind `spell-advantage { helperId (caster), spellId, expiresAt }`; assist uniqueness is per kind + helper.
- `derive.ts` `attackAssists`: a `spell-advantage` assist serves every attacker, caster included. `evolve.ts` `assist.ended` matches on kind + helper; `help.ts` replaces only Help assists.
- `spells.ts`: `SpellMechanics.rider` (`advantage-next-attack` | `no-reactions`); entries `guiding-bolt`, `shocking-grasp`.
- `commands/spells.ts`: `riderEvents` after a hit. Marker expiry reuses `nextTurnEnd` (turn-end of the caster's next turn) and the existing assist expiry in `encounter.ts`; no-reactions pushes the target onto `reactionsSpent`, which the turn start already clears.

## Constitution check
VI: engine owns numbers; scripted dice in tests. III: only existing events (`assist.*`, `encounter.changed`) replay. No contract change.
