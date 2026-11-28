# Feature Specification: Spell roll riders (Guiding Bolt, Shocking Grasp)

**Card**: TASK-0229 (milestone m-12). Depends on TASK-0105 (spec 083, Done) and spec 124.
**Status**: Implemented
Source: `specs/083-*` OQ-2 — spells whose hit adds a rider are refused `SPELL_UNRESOLVED`.
Scope: `packages/dnd5e-engine` only. No Intent, planner, seed or web change.

## SRD 5.2.1 sources

- `spell.json` `guiding-bolt` (p. 138, level 1): "Make a ranged spell attack... On a hit, it takes 4d6 Radiant damage, and the next attack roll made against it before the end of your next turn has Advantage." Higher level: +1d6 per slot level above 1.
- `spell.json` `shocking-grasp` (p. 162, cantrip): "Make a melee spell attack... On a hit, the target takes 1d8 Lightning damage, and it can't make Opportunity Attacks until the start of its next turn." (cantrip scaling at levels 5, 11, 17). The card calls this "can't take reactions"; the SRD text restricts only Opportunity Attacks, the engine's only reaction.
- `spell.json` `ray-of-frost` (p. 157): Speed reduced by 10 ft until the start of the caster's next turn.

## Requirements

- **FR-001** `spell.cast` resolves `guiding-bolt` and `shocking-grasp` (new `SpellMechanics.rider`). `SPELL_UNRESOLVED` no longer fires for them.
- **FR-002** Guiding Bolt: on a hit (or critical hit) inside an encounter, the target gains an `assist` of kind `spell-advantage` held until the end of the caster's next turn. The next attack roll against the target by anyone (the caster included) has advantage and consumes it (`assist.ended` cause `used`). A repeat bolt from the same caster replaces the marker. A miss, or a cast outside an encounter, sets none.
- **FR-003** Shocking Grasp: on a hit inside an encounter, the target's Reaction is spent (`encounter.reactionsSpent`), so it can't make a reaction attack (`REACTION_SPENT`) or provoke-trigger an Opportunity Attack; the Reaction returns at the start of its next turn, matching the SRD wording.
- **FR-004** Existing Help assists are unchanged; a `spell-advantage` marker never counts as a Help assist.

## Out of scope (recorded)

- **Ray of Frost** (speed reduction) is deferred: it needs a temporary Speed modifier on `Combatant.speed`, which no spec has modelled. Follow-up card to be raised by the PM.
- Spell range is not modelled (same as spec 083).

## Acceptance

- AC #1 (card): Guiding Bolt's advantage rider and Shocking Grasp's no-reactions rider apply through the engine, with tests (`test/commands/spell-riders.test.ts`).
