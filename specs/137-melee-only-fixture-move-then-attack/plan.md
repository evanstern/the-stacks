# Implementation Plan: Melee-only fixture monster

**Spec**: `specs/137-melee-only-fixture-move-then-attack/spec.md` | **Card**: TASK-0322

## Design
- New integration test builds the default seed with Snag's `srdMonsterId` swapped to `zombie`, places Snag in `camp-post`, 5 ft from the party zone (a zombie walks 20 ft), runs one npc turn, asserts move+attack settle.
- 4v4 fixture: `goblin-4` becomes a `wolf` (SRD, Bite only, speed 40 ft, covers the 30 ft edge); the bench keeps its assertions.

## Constitution check
VI: engine owns numbers; scripted dice. No production change.
