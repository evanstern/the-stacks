# Spec 129 — Life-state claims attach to their subject (TASK-0357)

## Problem

The TASK-0338 retest of session 6031b671 reported 31 `life-states` fails. The card said the prose
called the goblins dead at seq 266, 277 and 292. The prose does not. It uses "dies" figuratively
("the plan dies unspoken", "the stroke dies unmade"). The runtime check (`lifeStateHits`) correctly
passed those lines, because it needs a unique alias right before the death word. The auditor's
`checkLifeStates` flags any sentence that holds both a death word and a combatant name.

Classification of the session's remaining fails (narration seq 300–2569, 69 rows with a death or
unconscious word): 0 genuine narration errors. About 55 are figurative "dies"; about 13 are
"clapper-strap dead still" or "dead ash"; seq 331 is the engine state line "unconscious → stable",
which matches the ledger. No hostile ever changed life state, and no prose says one did.

## Requirements

- **FR-001** A shared `lifeWordAttaches(between, word)` in `dm/narration-words.ts` decides whether a
  death or down word attaches to the name before it. `lifeStateHits` and `checkLifeStates` both use
  it. There is one copy of the rule.
- **FR-002** The auditor flags "Snag dies." against a ledger with no death, and passes
  "the plan dies unspoken" in a sentence that names an actor.
- **FR-003** Replay test over the prose of seq 266, 277 and 292 passes `life-states`.
- **FR-004** No runtime change. The correction-line behaviour stays (CTO ruling, INF-79).
