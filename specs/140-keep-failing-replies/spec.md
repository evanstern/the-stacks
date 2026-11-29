# Spec 140 — Keep failing model replies (TASK-0351)

**Card**: TASK-0351 (m-10). Runbook: `docs/design/r1-fast-table-runbook-2026-11-29.md`, Lane 3.
**Origin**: spec 116 (TASK-0347). Two hosted `dm.react` failures could not be recovered because `dm_model_calls` stores no reply text and the log lines were lost on restart. Operator ruling: "Approved, but automate the tests".

## Requirements

- **FR-001** A model call whose outcome is not `ok` (`invalid-json`, `schema-mismatch`, `truncated`) stores its reply text in `dm_model_calls.reply_excerpt`.
- **FR-002** The excerpt is bounded (`excerptOf`: 8000 chars whole, else 6000 head + 2000 tail) and redacted of secrets (bearer tokens, `sk-`/GitHub/AWS keys, JWTs, `api_key`/`token`/`password`-style values) before storage. Redaction runs first, then bounding.
- **FR-003** `ok` calls, and `error`/`aborted` calls (no reply), store null.
- **FR-004** `GET /dm/sessions/:id/calls` returns `replyExcerpt` per call.
- **FR-005** The playtest export writes `failed-calls.json` (every call with an excerpt) so a replay fixture can be built from a hosted failure.

## Migration note (CTO tripwire A3)

The migration `0010` adds one nullable column to **`dm_model_calls`**. It does not touch the `jobs` table, so A3 is not triggered and TASK-0311 is not folded in.

## Privacy

The ledger previously held no completion text. Excerpts are operator-only (same route rule as `/library`) and redacted as above.
