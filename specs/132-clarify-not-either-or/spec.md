# Spec 132 — Clarify is never an either-or (TASK-0309)

## Problem
A clarify reply shipped "…do you head back there to ask her, or call out from here?" as the
code-settled ask (session 86abad65 seq 203). Contract §5.1 forbids an either-or for a model-written
ask (`EITHER_OR_END`), but `parseSlots` copies `sheet.ask` verbatim, so the interpret node's
`clarify` field bypassed the rule.

## Requirements
- **FR-001** `InterpretReadingSchema.clarify` rejects text matching `EITHER_OR_END`, so the
  interpret node fails validation (and retries) at the point the clarify text is produced.
- **FR-002** The interpret prompt tells the model the clarify is one open question, never an either-or.

## Cost/latency
Prompt grows ~6 tokens; no model change. A rejected output costs one retry, only in the rare bad case.

## AC
One open question, never an either-or, enforced where produced, with a test (TASK-0309 #1).
